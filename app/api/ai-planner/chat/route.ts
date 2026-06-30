import { chatWithPlanner } from "@/lib/server/ai";
import { ok, handleApiError } from "@/lib/server/http";
import { plannerChatSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = plannerChatSchema.parse(await request.json());
    return ok(await chatWithPlanner(input));
  } catch (error) {
    return handleApiError(error);
  }
}
