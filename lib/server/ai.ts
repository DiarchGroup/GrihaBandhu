import OpenAI from "openai";

import { getPlannerMessages, savePlannerMessage, savePlannerSession } from "@/lib/server/repositories";

type PlannerPreferences = {
  bhk: string;
  kitchen: string;
  specials: string[];
  features: string[];
  vastu: string;
  plotSize?: string;
  budget?: string;
};

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is not configured. Add it to .env.local to use the AI planner.");
  }

  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generateHomePlan(project_id: string, preferences: PlannerPreferences) {
  const client = getClient();
  const prompt = `Create a practical home concept for this Indian construction project. Return compact JSON with keys: summary, rooms [{name,size}], extraInfo, estimatedCost, vastuScore, nextStep. Preferences: ${JSON.stringify(preferences)}`;
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-5.2",
    input: prompt,
  });

  const rawText = response.output_text;
  const result = parsePlan(rawText);
  const sessionId = savePlannerSession(project_id, preferences, result);
  savePlannerMessage(project_id, sessionId, "bot", result.summary);

  return { sessionId, result };
}

export async function chatWithPlanner(project_id: string, input: { sessionId?: string; message: string }) {
  const client = getClient();
  const sessionId = input.sessionId ?? savePlannerSession(project_id, {}, { summary: "Ad-hoc planner chat" });
  savePlannerMessage(project_id, sessionId, "user", input.message);
  const history = getPlannerMessages(project_id, sessionId);
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-5.2",
    input: [
      {
        role: "system",
        content: "You are the Grihabandhu construction planning assistant. Give practical, concise advice for Indian home construction. No HTML.",
      },
      ...history.map((entry) => ({
        role: entry.sender === "user" ? "user" as const : "assistant" as const,
        content: entry.message as string,
      })),
    ],
  });
  const reply = response.output_text.trim();
  savePlannerMessage(project_id, sessionId, "bot", reply);
  return { sessionId, reply };
}

function parsePlan(rawText: string) {
  try {
    const parsed = JSON.parse(rawText) as {
      summary?: string;
      rooms?: Array<{ name: string; size: string }>;
      extraInfo?: string;
      estimatedCost?: string;
      vastuScore?: string;
      nextStep?: string;
    };

    return {
      summary: parsed.summary ?? "Here is your AI home concept.",
      rooms: parsed.rooms?.length ? parsed.rooms : [{ name: "Living room", size: "18x14 ft" }],
      extraInfo: parsed.extraInfo ?? "",
      estimatedCost: parsed.estimatedCost ?? "Estimate pending architect review",
      vastuScore: parsed.vastuScore ?? "Preliminary",
      nextStep: parsed.nextStep ?? "Assign an architect for refinement.",
    };
  } catch {
    return {
      summary: rawText,
      rooms: [],
      extraInfo: "",
      estimatedCost: "Estimate pending architect review",
      vastuScore: "Preliminary",
      nextStep: "Assign an architect for refinement.",
    };
  }
}
