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
    const { consultationId } = await req.json()

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 1. Fetch conversations
    const { data: history } = await supabaseClient
      .from('conversations')
      .select('role, content')
      .eq('consultation_id', consultationId)
      .order('timestamp', { ascending: true })

    const formattedHistory = history?.map(msg => `${msg.role}: ${msg.content}`).join('\n') || 'No conversations found.'

    // 2. Fetch extracted texts from documents
    const { data: documents } = await supabaseClient
      .from('documents')
      .select('document_type, extracted_text')
      .eq('consultation_id', consultationId)

    const formattedDocs = documents?.map(doc => `[${doc.document_type}]: ${doc.extracted_text}`).join('\n') || 'No documents uploaded.'

    // 3. Call OpenRouter API for Summarization
    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')
    const prompt = `You are an expert physician assistant. Your task is to generate a structured clinical summary from the provided patient conversation and uploaded document texts.
    IMPORTANT: Even if the conversation history or uploaded documents are in Hindi or another language, you MUST translate and output the final clinical summary in English.
    Format the summary with the following sections in JSON format:
    {
      "chief_complaint": "...",
      "history_of_present_illness": "...",
      "past_medical_surgical": "...",
      "medications_and_allergies": "...",
      "review_of_systems": "...",
      "investigations": "..."
    }
    
    Conversation history:
    ${formattedHistory}
    
    Uploaded Documents:
    ${formattedDocs}
    
    Return ONLY valid JSON.`

    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: "json_object" }
      })
    })
    
    const orData = await orRes.json()
    const summaryText = orData.choices?.[0]?.message?.content || "{}"
    let structuredSummary;
    try {
        structuredSummary = JSON.parse(summaryText);
    } catch(e) {
        structuredSummary = { raw: summaryText };
    }

    // 4. Save to summaries table
    const { error: summaryError } = await supabaseClient
      .from('summaries')
      .upsert({ consultation_id: consultationId, structured_summary: structuredSummary }, { onConflict: 'consultation_id' })

    if (summaryError) throw summaryError;

    return new Response(JSON.stringify({ success: true, summary: structuredSummary }), {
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
