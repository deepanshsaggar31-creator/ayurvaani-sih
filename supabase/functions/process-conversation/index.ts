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
    Identify any red-flag emergency symptoms (like severe chest pain, stroke signs, severe bleeding). Keep responses concise and empathetic.
    `;
    
    if (clinicalMode === 'ayush') {
      prompt += `
      Use the Ayurvedic Dashavidha Pariksha framework. Inquire about Prakriti (constitution), Vikriti (morbidity), Agni (digestive fire), and Koshtha (bowel habits) based on the patient's complaints.`;
    } else {
      prompt += `
      Use the allopathic SOCRATES framework to ask the patient relevant questions based on their chief complaint.`;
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
