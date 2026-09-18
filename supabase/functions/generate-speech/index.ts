import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { encode } from "https://deno.land/std@0.168.0/encoding/base64.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { text, language } = await req.json()

    // Using Deepgram TTS API
    const apiKey = Deno.env.get('DEEPGRAM_API_KEY') ?? '8bc302c7d8eff58942d125a13cb8d6b0ed359f9e';
    
    // Call Deepgram TTS API (using Aura Orion - Male voice, Linear16 WAV for maximum clarity)
    const dgRes = await fetch('https://api.deepgram.com/v1/speak?model=aura-orion-en&encoding=linear16&sample_rate=48000', {
      method: 'POST',
      headers: { 
        'Authorization': `Token ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: text
      })
    })

    if (!dgRes.ok) {
      const errorText = await dgRes.text()
      throw new Error(`Deepgram API Error: ${errorText}`)
    }

    // Convert audio buffer to base64
    const arrayBuffer = await dgRes.arrayBuffer()
    const uint8Array = new Uint8Array(arrayBuffer)
    const base64 = encode(uint8Array)

    return new Response(JSON.stringify({ audioBase64: base64 }), {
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
