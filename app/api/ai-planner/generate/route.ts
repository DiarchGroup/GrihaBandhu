import { generateHomePlan } from "@/lib/server/ai";
import { ok, handleApiError } from "@/lib/server/http";
import { plannerPreferencesSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = plannerPreferencesSchema.parse(await request.json());
    return ok(await generateHomePlan(input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
