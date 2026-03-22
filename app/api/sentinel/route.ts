import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { inputData } = await req.json();

        if (!inputData) {
            return NextResponse.json({ error: "No input provided" }, { status: 400 });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            response_format: { type: "json_object" },
            messages: [
                {
                    role: "system",
                    content: `You are Aegis Sentinel, an elite cybersecurity heuristics engine. 
Analyze the user's input string or URL for phishing, urgency, and impersonation. 
Respond ONLY with a JSON object in this exact format:
{
  "score": (integer 0-100, >50 means suspicious),
  "metrics": [
    { "subject": "Urgency", "A": (integer 0-100), "fullMark": 100 },
    { "subject": "Tech Suspicion", "A": (integer 0-100), "fullMark": 100 },
    { "subject": "Social Engineering", "A": (integer 0-100), "fullMark": 100 },
    { "subject": "Impersonation", "A": (integer 0-100), "fullMark": 100 },
    { "subject": "Link Integrity", "A": (integer 0-100), "fullMark": 100 }
  ],
  "threats": ["array of 2-3 specific threat descriptions found, or 'Standard communication' if none"],
  "headerScan": "A simulated technical header scan string like 'FAIL: DMARC verification failed' or 'PASS: TLS 1.3 encrypted'"
}`
                },
                { role: "user", content: `Analyze this: "${inputData}"` }
            ],
        });

        const result = JSON.parse(completion.choices[0].message.content || "{}");
        return NextResponse.json(result);

    } catch (error) {
        console.error("Sentinel API Error:", error);
        return NextResponse.json({ error: "Failed to process heuristic scan" }, { status: 500 });
    }
}
