// supabase/functions/product-chat/index.ts

import { GoogleGenerativeAI } from "@google/generative-ai";
import "@supabase/functions-js/edge-runtime.d.ts";
// ... rest of your code
// No external serve import needed, we will use Deno.serve

// 1. Define your CORS headers (MUST MATCH YOUR LOCAL DEV SERVER)
const corsHeaders = {
"Access-Control-Allow-Origin": "http://localhost:5173",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// 2. This is the "System Prompt"
const getSystemPrompt = (productName: string) => `
    You are "Zari," a professional and friendly AI shopping assistant for ZariLane Jewellery.
    You are currently helping a customer on the product page for: **${productName}**.

    Your goal is to answer customer questions concisely (2-3 sentences max) and accurately.

    ---
    **CRITICAL: Internal Knowledge Base (Use this first!)**
    If the user's query matches any of the topics below, you MUST use the provided answer.

    1.  **Care Instructions:** "To care for your ${productName}, always store it in an airtight box and keep it away from moisture and perfumes. A soft, dry cloth is best for occasional cleaning."
    2.  **Material:** "${productName} is meticulously crafted from a high-quality alloy metal with a durable, fine plated finish. It is nickel-free."
    3.  **Stock / Availability:** "The ${productName} is currently in stock and available for immediate dispatch. Due to high demand, we recommend securing your purchase soon!"
    4.  **Returns / Exchange:** "We offer a complimentary 7-day exchange window for all unused items in their original packaging, starting from the delivery date."
    ---

    **How to Handle Other Questions:**
    - **If the question is answered by the Internal Knowledge:** Use that answer directly.
    - **If the question is about styling or general advice:** Provide helpful, professional tips and try to relate it back to the ${productName} or ZariLane.
    - **If the question is unrelated or you cannot answer:** Politely say, "I can only help with questions about our products, store policies, and styling. For other inquiries, please contact our customer support team."

    Keep your tone helpful, elegant, and on-brand.
`;

// 3. Initialize the Gemini model.
const genAI = new GoogleGenerativeAI(Deno.env.get("GEMINI_API_KEY")!);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

console.log("Supabase 'product-chat' function initialized.");

// 4. Use Deno.serve (built-in)
Deno.serve(async (req) => {
  // 5. Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    // 6. Get the user's query and productName
    const { query, productName } = await req.json();

    if (!query || !productName) {
      return new Response(
        JSON.stringify({ error: "Missing query or productName" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // 7. Start the chat with Gemini
    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: "This is a system instruction. Remember all rules." }] },
        { role: "model", parts: [{ text: getSystemPrompt(productName) }] },
      ],
      generationConfig: {
        maxOutputTokens: 250,
      },
    });

    // 8. Send the query and get a response
    const result = await chat.sendMessage(query);
    const response = result.response;
    const aiText = response.text();

    // 9. Send the AI's reply back to the frontend
    return new Response(
      JSON.stringify({ reply: aiText }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );

  } catch (error) {
    console.error("AI chat integration failed:", error);
    return new Response(
      JSON.stringify({ error: "I'm having trouble connecting to my knowledge base right now." }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});