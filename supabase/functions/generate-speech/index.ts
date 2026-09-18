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

    // Using a default ElevenLabs voice ID (Rachel)
    const voiceId = '21m00Tcm4TlvDq8ikWAM';
    const apiKey = Deno.env.get('ELEVENLABS_API_KEY') ?? 'sk_5692caf33c9b9b88c60ed93902646eaa6e111030d6c251e9';
    
    // Call ElevenLabs TTS API
    const elRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: { 
        'Accept': 'audio/mpeg',
        'xi-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: text,
        model_id: 'eleven_multilingual_v2', // Supports Hindi, English, and other regional languages
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75
        }
      })
    })

    if (!elRes.ok) {
      const errorText = await elRes.text()
      throw new Error(`ElevenLabs API Error: ${errorText}`)
    }

    // Convert audio buffer to base64
    const arrayBuffer = await elRes.arrayBuffer()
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
