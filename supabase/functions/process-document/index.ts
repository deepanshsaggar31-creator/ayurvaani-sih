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
    const { fileUrl, documentType, consultationId } = await req.json()

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // Note: In a real implementation, you would fetch the file buffer from Supabase Storage and pass base64 to Gemini
    // For this example, we assume we pass a prompt describing the task
    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')
    const prompt = `You are an OCR and Document AI extractor for medical documents.
    Extract all text, diagnoses, medications, dosages, and lab values from the document provided at this URL: ${fileUrl}.
    Document Type: ${documentType}`

    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'meta-llama/llama-3.1-8b-instruct',
        messages: [{ role: 'user', content: prompt }]
      })
    })
    
    const orData = await orRes.json()
    const extractedText = orData.choices?.[0]?.message?.content || "Failed to extract text."

    // Save extracted text to documents table
    const { error: docError } = await supabaseClient
      .from('documents')
      .insert({
        consultation_id: consultationId,
        file_path: fileUrl,
        document_type: documentType,
        extracted_text: extractedText
      })

    if (docError) throw docError;

    return new Response(JSON.stringify({ success: true, extractedText }), {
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
