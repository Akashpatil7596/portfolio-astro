export { renderers } from '../../renderers.mjs';

const subscribers = /* @__PURE__ */ new Set();
const POST = async ({ request }) => {
  try {
    const data = await request.json();
    const { email } = data;
    if (!email) {
      return new Response(
        JSON.stringify({ error: "Email is required" }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Invalid email format" }),
        {
          status: 400,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
    if (subscribers.has(email)) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "This email is already subscribed"
        }),
        {
          status: 409,
          headers: {
            "Content-Type": "application/json"
          }
        }
      );
    }
    subscribers.add(email);
    console.log("New newsletter subscription:", {
      email,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      totalSubscribers: subscribers.size
    });
    return new Response(
      JSON.stringify({
        success: true,
        message: "Successfully subscribed to the newsletter!"
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
  }
};
const GET = async () => {
  return new Response(
    JSON.stringify({
      count: subscribers.size
      // Don't expose actual emails in production
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    }
  );
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
