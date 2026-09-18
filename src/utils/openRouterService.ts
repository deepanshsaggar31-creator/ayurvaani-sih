export type VoiceCommandIntent = 
  | { action: 'navigate'; target: 'next' | 'back' | 'emergency' }
  | { action: 'extract_symptoms'; data: { symptoms: string[], description: string, severity?: number, duration?: string } }
  | { action: 'fill_patient_info'; data: { name?: string, age?: string, gender?: string, phone?: string } }
  | { action: 'select_option'; target: string }
  | { action: 'unknown' };

export async function processVoiceCommand(transcript: string, currentStep: number): Promise<VoiceCommandIntent> {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
  if (!apiKey) {
    console.warn("OPENROUTER_API_KEY is missing. Defaulting to 'unknown' intent.");
    return { action: 'unknown' };
  }

  const systemPrompt = `
You are an AI assistant for a patient kiosk (Ayurvaani). 
Your job is to parse the patient's voice transcript and output a JSON indicating their intent.
The patient is currently on Step ${currentStep} of the kiosk flow.
- If they want to go to the next step, output: {"action": "navigate", "target": "next"}
- If they want to go back, output: {"action": "navigate", "target": "back"}
- If they are in an emergency or need urgent help, output: {"action": "navigate", "target": "emergency"}
- If they want to select an option on the screen (e.g. "Select Hindi", "I prefer Ayurveda", "English please"), output: {"action": "select_option", "target": "<normalized_choice>"} where <normalized_choice> is "hindi", "english", "marathi", "ayurveda", "allopathy", etc.
- If they are providing personal details (especially on Step 2) like name, age, phone number, or gender, output: {"action": "fill_patient_info", "data": {"name": "John Doe", "age": "45", "gender": "Male", "phone": "9876543210"}}
- If they are describing symptoms (especially if on Step 4), output: {"action": "extract_symptoms", "data": {"symptoms": ["headache", "fever", ...], "description": "brief summary", "severity": 1-10, "duration": "e.g., 2 days"}}
- If it's something else entirely, output: {"action": "unknown"}

Return ONLY valid JSON without any markdown formatting or extra text.
`;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-4o-mini",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: transcript }
        ]
      })
    });

    if (!response.ok) {
      console.error("OpenRouter API error:", await response.text());
      return { action: 'unknown' };
    }

    const data = await response.json();
    let content = data.choices[0].message.content.trim();
    
    // Remove markdown code blocks if the model ignored instructions
    if (content.startsWith("\`\`\`json")) {
        content = content.replace(/^\`\`\`json\n?/, '').replace(/\n?\`\`\`$/, '');
    }

    const intent = JSON.parse(content) as VoiceCommandIntent;
    return intent;
  } catch (err) {
    console.error("Failed to parse voice command with OpenRouter:", err);
    return { action: 'unknown' };
  }
}
