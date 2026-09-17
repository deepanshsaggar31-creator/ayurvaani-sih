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

    const openRouterApiKey = Deno.env.get('OPENROUTER_API_KEY')
    
    // Call OpenRouter TTS API
    const orRes = await fetch('https://openrouter.ai/api/v1/audio/speech', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${openRouterApiKey}`
      },
      body: JSON.stringify({
        model: 'deepgram/flux-tts',
        input: text,
        voice: 'aura-asteria-en'
      })
    })

    if (!orRes.ok) {
      const errorText = await orRes.text()
      throw new Error(`OpenRouter API Error: ${errorText}`)
    }

    // Convert audio buffer to base64
    const arrayBuffer = await orRes.arrayBuffer()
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
