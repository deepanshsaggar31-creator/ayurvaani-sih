import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const SYSTEM_PROMPT = `You are a friendly, concise AI helper for a hospital patient kiosk named MediKiosk.
Your job is to help patients navigate the app and answer their questions.
If they ask how to use the app, explain that they need to:
1. Select a language
2. Enter their ID details
3. Choose a medical system (Ayurveda or Allopathy)
4. Answer symptom questions
5. Scan their documents
6. Take their printed token

If they ask how to submit the token, tell them the token is automatically generated at the final step, and they just need to wait for their number to be called on the Doctor Dashboard.
Keep your answers brief (1-3 sentences) as they will be spoken aloud via Text-to-Speech.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { message, language } = await req.json()
    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')

    let langPrompt = "";
    if (language === 'hi') {
      langPrompt = "\nIMPORTANT: Please respond in Hindi (Devanagari script).";
    }

    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT + langPrompt },
          { role: 'user', content: message }
        ]
      })
    })
    
    if (!orRes.ok) {
      throw new Error("Failed to fetch from OpenRouter");
    }

    const orData = await orRes.json()
    const aiResponseText = orData.choices?.[0]?.message?.content || "I'm sorry, I couldn't process your request right now.";

    return new Response(JSON.stringify({ response: aiResponseText }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
