import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { symptoms, isLightweight } = await req.json();

        if (!symptoms) {
            return NextResponse.json({ error: "Missing crop data" }, { status: 400 });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            response_format: { type: "json_object" },
            messages: [
                {
                    role: "system",
                    content: `You are Aegis Harvest, a highly advanced Agritech AI. 
Analyze the provided crop symptoms (or image description). 
Respond ONLY with a JSON object in this exact format:
{
  "disease": "Name of the likely disease or pest",
  "treatment": [
    "String of specific chemical or organic treatment",
    "String of environmental control advice",
    "String of preventative measure"
  ]
}
Ensure the advice is tailored to Indian agriculture (e.g., specific pesticide names).`
                },
                { role: "user", content: `Symptoms/Data Provided: ${symptoms.join(", ")}. Mode: ${isLightweight ? 'Text Triage' : 'Image Scan'}` }
            ],
        });

        const result = JSON.parse(completion.choices[0].message.content || "{}");
        return NextResponse.json(result);

    } catch (error) {
        console.error("Harvest API Error:", error);
        return NextResponse.json({ error: "Failed to process crop analysis" }, { status: 500 });
    }
}
