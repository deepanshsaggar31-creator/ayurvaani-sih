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
    const { fileUrl, base64Data, documentType, consultationId } = await req.json()

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')
    const prompt = `You are an OCR and Document AI extractor for medical documents.
    Extract all text, diagnoses, medications, dosages, and lab values from the attached document.
    Document Type: ${documentType}`

    // Ensure we have base64Data to process via Vision API
    if (!base64Data) {
      throw new Error("No base64 document data provided for extraction.");
    }

    const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            { type: 'image_url', image_url: { url: base64Data } }
          ]
        }]
      })
    })
    
    if (!orRes.ok) {
      const errText = await orRes.text();
      console.error("OpenRouter Error:", errText);
      throw new Error("Failed to process document with Gemini.");
    }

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
