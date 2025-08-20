import { defineMiddleware } from 'astro:middleware';

// Rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

// Security headers
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const { request, url } = context;
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  
  // Log request
  console.log(`[${new Date().toISOString()}] ${request.method} ${url.pathname} - IP: ${ip}`);
  
  // Rate limiting (100 requests per minute)
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 100;
  
  if (rateLimitStore.has(ip)) {
    const limit = rateLimitStore.get(ip)!;
    
    if (now < limit.resetTime) {
      limit.count++;
      
      if (limit.count > maxRequests) {
        return new Response('Too Many Requests', {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil((limit.resetTime - now) / 1000)),
          },
        });
      }
    } else {
      rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    }
  } else {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
  }
  
  // Add performance timing
  const start = performance.now();
  
  // Get response
  const response = await next();
  
  // Add security headers
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  
  // Add CSP header
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'; " +
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
    "font-src 'self' https://fonts.gstatic.com; " +
    "img-src 'self' data: https:; " +
    "connect-src 'self' https://api.github.com;"
  );
  
  // Add performance header
  const duration = performance.now() - start;
  response.headers.set('X-Response-Time', `${duration.toFixed(2)}ms`);
  
  // Clean up old rate limit entries
  if (Math.random() < 0.01) { // 1% chance to clean up
    const cutoff = now - windowMs;
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetTime < cutoff) {
        rateLimitStore.delete(key);
      }
    }
  }
  
  return response;
});