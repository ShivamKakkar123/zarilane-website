import "@supabase/functions-js/edge-runtime.d.ts";
import Stripe from "stripe";
// ... rest of your code

// 1. Initialize Stripe with your SECRET KEY
// You must add this in your Supabase project's "Secrets"
const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, {
  apiVersion: "2024-04-10",
  httpClient: Stripe.createFetchHttpClient(),
});

// 2. Define your CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "http://localhost:5173", // For production, change to your website domain
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  // 3. Handle the preflight OPTIONS request (for CORS)
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // 4. Get the amount from the request body
    const { amount } = await req.json();

    // 5. Create the Stripe PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: "inr", // Your checkout shows ₹, so 'inr' is correct
      automatic_payment_methods: { enabled: true },
    });

    // 6. Send the clientSecret back to the frontend
    return new Response(
      JSON.stringify({ clientSecret: paymentIntent.client_secret }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error(error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});