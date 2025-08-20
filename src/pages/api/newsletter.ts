import type { APIRoute } from 'astro';

// Simple in-memory store (in production, use a database)
const subscribers = new Set<string>();

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { email } = data;

    // Validate email
    if (!email) {
      return new Response(
        JSON.stringify({ error: 'Email is required' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: 'Invalid email format' }),
        { 
          status: 400,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    // Check if already subscribed
    if (subscribers.has(email)) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          message: 'This email is already subscribed' 
        }),
        { 
          status: 409,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
    }

    // Add to subscribers
    subscribers.add(email);

    // In production, you would:
    // 1. Save to database
    // 2. Send confirmation email
    // 3. Add to email service (Mailchimp, ConvertKit, etc.)

    console.log('New newsletter subscription:', {
      email,
      timestamp: new Date().toISOString(),
      totalSubscribers: subscribers.size
    });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Successfully subscribed to the newsletter!' 
      }),
      { 
        status: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { 
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }
};

export const GET: APIRoute = async () => {
  // Admin endpoint to get subscriber count (protect this in production)
  return new Response(
    JSON.stringify({ 
      count: subscribers.size,
      // Don't expose actual emails in production
    }),
    { 
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
};