import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { currentSkills, targetRole } = await req.json();

        if (!currentSkills || !targetRole) {
            return NextResponse.json({ error: "Missing skills or role" }, { status: 400 });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4-turbo",
            response_format: { type: "json_object" },
            messages: [
                {
                    role: "system",
                    content: `You are Aegis Architect, a highly advanced Career Vectoring AI.
Analyze the user's 'currentSkills' and their 'targetRole' in the 2026 tech landscape. 
Respond ONLY with a JSON object in this exact format representing a learning roadmap timeline:
{
  "timeEstimate": "e.g., 6-8 Months to Job-Ready",
  "timeline": [
    {
      "id": (integer 1-5),
      "title": "Short title of skill/project",
      "type": "skill" OR "project",
      "description": "1 sentence detail",
      "status": "completed" OR "current" OR "pending"
    }
  ]
}
Make exactly 5 steps. Start with 1 completed, 1 current, and 3 pending based on their current skills.`
                },
                { role: "user", content: `Current Skills: ${currentSkills}. Target Role: ${targetRole}.` }
            ],
        });

        const result = JSON.parse(completion.choices[0].message.content || "{}");
        return NextResponse.json(result);

    } catch (error) {
        console.error("Architect API Error:", error);
        return NextResponse.json({ error: "Failed to generate roadmap vector" }, { status: 500 });
    }
}
