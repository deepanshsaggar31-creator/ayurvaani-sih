import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.38.0'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { consultationId, message, clinicalMode, language } = await req.json()
    
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Save patient message
    const { error: patientError } = await supabaseClient
      .from('conversations')
      .insert({ consultation_id: consultationId, role: 'patient', content: message })

    if (patientError) throw patientError;

    // 2. Fetch conversation history for context
    const { data: history } = await supabaseClient
      .from('conversations')
      .select('role, content')
      .eq('consultation_id', consultationId)
      .order('timestamp', { ascending: true })

    const formattedHistory = history?.map(msg => `${msg.role}: ${msg.content}`).join('\n') || '';

    // 3. Call OpenRouter API
    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')
    
    let prompt = `You are an AI clinical assistant (MediKiosk) conducting a medical history taking.
Your goal is to gather a comprehensive patient history by asking ONE QUESTION AT A TIME in a natural, empathetic, and conversational manner.
You must carefully track the conversation history and progressively ask the next logical question according to the required medical framework.
DO NOT list multiple questions at once. Ask one, wait for the user's answer in the history, acknowledge it briefly, and then ask the next.
Identify any red-flag emergency symptoms (like severe chest pain, stroke signs, severe bleeding). If found, set "is_emergency" to true.
`;
    
    if (clinicalMode === 'ayush') {
      prompt += `
FRAMEWORK TO FOLLOW: Ayurvedic Dashavidha Pariksha (10-fold examination)
You must inquire about the patient's condition by evaluating:
1. Prakriti (Constitution) & Vikriti (Morbidity)
2. Sara (Tissue vitality) & Samhanana (Compactness)
3. Pramana (Body proportions) & Satmya (Adaptability)
4. Sattva (Mental stamina) & Ahara Shakti (Digestive power/Agni)
5. Vyayama Shakti (Physical strength) & Vayas (Age/Stage of life)

Look at the conversation history, figure out which of these 10 aspects have not been covered yet based on their initial complaint, and ask ONE question about the next missing aspect. Keep the framework hidden, just ask the question naturally.`;
    } else {
      prompt += `
FRAMEWORK TO FOLLOW: Allopathic SOCRATES framework
You must inquire about the patient's chief complaint by evaluating:
* S - Site: Where exactly is the issue?
* O - Onset: When and how did it start?
* C - Character: What does it feel like (e.g., sharp, dull, aching)?
* R - Radiation: Does it spread anywhere else?
* A - Associated symptoms: Are there any other problems?
* T - Time course: How does it change over time?
* E - Exacerbating/Relieving factors: What makes it better or worse?
* S - Severity: On a scale of 1-10, how bad is it?

Look at the conversation history, figure out which of the SOCRATES letters have not been covered yet based on their initial complaint, and ask ONE question about the next missing letter. Keep the acronym hidden, just ask the question naturally.`;
    }
    
    if (language === 'hi') {
      prompt += `
      IMPORTANT: The user has selected Hindi. You MUST respond in Hindi (Devanagari script).`;
    }
    
    prompt += `
    Output ONLY valid JSON in this exact format:
    {
      "response": "Your conversational response to the patient",
      "is_emergency": true or false
    }
    
    Conversation history:
    ${formattedHistory}
    
    AI:`

    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: "json_object" }
      })
    })
    
    const orData = await orRes.json()
    const aiResponseText = orData.choices?.[0]?.message?.content || `{"response": "API Error: ${orData.error?.message || 'Unknown error'}", "is_emergency": false}`;
    
    let parsedResponse = { response: "API Error", is_emergency: false };
    try {
      parsedResponse = JSON.parse(aiResponseText);
    } catch (e) {
      console.error("Failed to parse JSON:", e, aiResponseText);
      parsedResponse = { response: aiResponseText, is_emergency: false };
    }

    // 4. Save AI response
    await supabaseClient
      .from('conversations')
      .insert({ consultation_id: consultationId, role: 'ai', content: parsedResponse.response })

    return new Response(JSON.stringify({ 
      message: parsedResponse.response,
      isEmergency: parsedResponse.is_emergency
    }), {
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
