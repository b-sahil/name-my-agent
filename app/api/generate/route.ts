import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildSystemPrompt, buildUserPrompt, type NameResult } from "@/lib/prompt";

function getClient() {
  return new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { description, personality, language } = body;

  if (!description || !personality || !language) {
    return NextResponse.json(
      { error: "Missing required fields: description, personality, language" },
      { status: 400 }
    );
  }

  if (description.length > 500) {
    return NextResponse.json(
      { error: "Description must be 500 characters or less" },
      { status: 400 }
    );
  }

  try {
    const completion = await getClient().chat.completions.create({
      model: "anthropic/claude-sonnet-4",
      max_tokens: 1024,
      messages: [
        { role: "system", content: buildSystemPrompt() },
        { role: "user", content: buildUserPrompt({ description, personality, language }) },
      ],
    });

    const text = completion.choices[0]?.message?.content;
    if (!text) {
      return NextResponse.json(
        { error: "No text response from AI" },
        { status: 500 }
      );
    }

    const parsed: { names: NameResult[] } = JSON.parse(text);

    if (!parsed.names || parsed.names.length !== 3) {
      return NextResponse.json(
        { error: "Unexpected response format" },
        { status: 500 }
      );
    }

    return NextResponse.json({ names: parsed.names });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate names. Please try again." },
      { status: 500 }
    );
  }
}
