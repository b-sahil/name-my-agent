export interface GenerateInput {
  description: string;
  personality: string;
  language: string;
}

export interface NameResult {
  name: string;
  meaning: string;
}

export function buildSystemPrompt(): string {
  return `You are a creative naming expert specializing in AI agents, bots, and tech products. You craft short, memorable, punchy names that are easy to say and remember. You always explain the meaning and inspiration behind each name.

Respond ONLY with valid JSON in this exact format:
{
  "names": [
    { "name": "ExampleName", "meaning": "A short explanation of the name." },
    { "name": "AnotherName", "meaning": "A short explanation of the name." },
    { "name": "ThirdName", "meaning": "A short explanation of the name." }
  ]
}

Do not include any text outside the JSON.`;
}

export function buildUserPrompt(input: GenerateInput): string {
  return `Generate exactly 3 short, memorable names (1-2 words max, preferably one word) for an AI agent or service with the following details:

**What it does:** ${input.description}

**Personality / Vibe:** ${input.personality}

**Language / Cultural flavor:** ${input.language}

Requirements:
- Names should be short (ideally 4-8 characters), catchy, and easy to pronounce
- Each name should reflect the personality and cultural flavor requested
- Provide a 1-2 sentence meaning/rationale for each name explaining the inspiration
- Make the names distinct from each other — offer variety`;
}
