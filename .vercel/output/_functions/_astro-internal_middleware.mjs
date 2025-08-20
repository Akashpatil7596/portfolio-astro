import { d as defineMiddleware, s as sequence } from './chunks/index_BYVtJ9ki.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_NtkQcIoZ.mjs';
import 'kleur/colors';
import './chunks/astro/server_D7mwM5eH.mjs';
import 'clsx';
import 'cookie';

const rateLimitStore = /* @__PURE__ */ new Map();
const securityHeaders = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()"
};
const onRequest$1 = defineMiddleware(async (context, next) => {
  const { request, url } = context;
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  console.log(`[${(/* @__PURE__ */ new Date()).toISOString()}] ${request.method} ${url.pathname} - IP: ${ip}`);
  const now = Date.now();
  const windowMs = 60 * 1e3;
  const maxRequests = 100;
  if (rateLimitStore.has(ip)) {
    const limit = rateLimitStore.get(ip);
    if (now < limit.resetTime) {
      limit.count++;
      if (limit.count > maxRequests) {
        return new Response("Too Many Requests", {
          status: 429,
          headers: {
            "Retry-After": String(Math.ceil((limit.resetTime - now) / 1e3))
          }
        });
      }
    } else {
      rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    }
  } else {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
  }
  const start = performance.now();
  const response = await next();
  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://api.github.com;"
  );
  const duration = performance.now() - start;
  response.headers.set("X-Response-Time", `${duration.toFixed(2)}ms`);
  if (Math.random() < 0.01) {
    const cutoff = now - windowMs;
    for (const [key, value] of rateLimitStore.entries()) {
      if (value.resetTime < cutoff) {
        rateLimitStore.delete(key);
      }
    }
  }
  return response;
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
