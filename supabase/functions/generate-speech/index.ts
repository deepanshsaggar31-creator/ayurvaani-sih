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

    // Map language code to Google TTS format
    const langMap: Record<string, string> = {
      en: 'en', hi: 'hi', ta: 'ta', te: 'te', bn: 'bn', mr: 'mr', kn: 'kn', gu: 'gu'
    }
    const gLang = langMap[language] || 'en'

    // Google TTS has a ~200 character limit per request, so we chunk it safely
    const chunks: string[] = []
    const words = text.split(' ')
    let currentChunk = ''
    for (const word of words) {
      if ((currentChunk + ' ' + word).length > 150) {
        chunks.push(currentChunk.trim())
        currentChunk = word
      } else {
        currentChunk += (currentChunk ? ' ' : '') + word
      }
    }
    if (currentChunk) chunks.push(currentChunk.trim())

    // Fetch MP3 chunks from Google Translate TTS in sequence
    const audioBuffers: Uint8Array[] = []
    for (const chunk of chunks) {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${gLang}&client=tw-ob&q=${encodeURIComponent(chunk)}`
      const res = await fetch(url)
      if (!res.ok) {
        throw new Error(`Google TTS failed for chunk: ${res.statusText}`)
      }
      audioBuffers.push(new Uint8Array(await res.arrayBuffer()))
    }

    // Concatenate all Uint8Arrays (MP3 format supports direct binary concatenation)
    const totalLength = audioBuffers.reduce((acc, curr) => acc + curr.length, 0)
    const finalArray = new Uint8Array(totalLength)
    let offset = 0
    for (const buf of audioBuffers) {
      finalArray.set(buf, offset)
      offset += buf.length
    }

    // Convert to base64
    const base64 = encode(finalArray)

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
