import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { messageHistory } = await req.json();

        if (!messageHistory || messageHistory.length === 0) {
            return NextResponse.json({ error: "No chat history provided" }, { status: 400 });
        }

        if (!process.env.OPENAI_API_KEY) {
            console.warn("Vitality API: OPENAI_API_KEY missing. Using heuristic mock.");
            const lastMessage = messageHistory[messageHistory.length - 1].text.toLowerCase();

            let mockResponse = "Aegis Vitality heuristic engine active. Could you describe the severity and duration of these symptoms for a more precise assessment?";
            let isCritical = false;

            if (lastMessage.includes("headache")) {
                mockResponse = "I've detected symptoms consistent with a common headache. I recommend resting in a dark room and staying hydrated. I've also flagged Paracetamol in your Med-List for post-meal relief. Are you experiencing any light sensitivity or nausea?";
            } else if (lastMessage.includes("fever")) {
                mockResponse = "A fever indicates your body is fighting an infection. Monitor your temperature every 4 hours. Ibuprofen is recommended for relief. Does your temperature exceed 102°F?";
            } else if (lastMessage.includes("chest pain")) {
                mockResponse = "CRITICAL: Chest pain detected. This requires immediate medical evaluation. Contact emergency services (108) now.";
                isCritical = true;
            }

            return NextResponse.json({ response: mockResponse, isCritical });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            response_format: { type: "json_object" },
            messages: [
                {
                    role: "system",
                    content: `You are Aegis Vitality, a state-of-the-art Health Triage AI. 
Evaluate the user's symptoms based on the message history.
If the triage is incomplete (less than 3 questions asked), ask an adaptive follow-up.
If you have enough information, give a brief diagnosis and recommendation.
Important: Determine if this constitutes a 'CRITICAL' emergency (e.g., chest pain, breathing issues).
Respond ONLY with a JSON object in this exact format:
{
  "response": "The text string of what you say to the user",
  "isCritical": boolean (true if emergency)
}`
                },
                ...messageHistory.map((m: any) => ({ role: m.role === 'vitality' ? 'assistant' : 'user', content: m.text }))
            ],
        });

        const result = JSON.parse(completion.choices[0].message.content || "{}");
        return NextResponse.json(result);

    } catch (error) {
        console.error("Vitality API Error:", error);
        return NextResponse.json({ error: "Failed to process symptom triage" }, { status: 500 });
    }
}
