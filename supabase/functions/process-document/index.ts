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
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY')
    const prompt = `You are an OCR and Document AI extractor for medical documents.
    Extract all text, diagnoses, medications, dosages, and lab values from the document provided at this URL: ${fileUrl}.
    Document Type: ${documentType}`

    const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    })
    
    const geminiData = await geminiRes.json()
    const extractedText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to extract text."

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
