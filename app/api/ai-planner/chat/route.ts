import { chatWithPlanner } from "@/lib/server/ai";
import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { plannerChatSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    const input = plannerChatSchema.parse(await request.json());
    return ok(await chatWithPlanner(projectId, input));
  } catch (error) {
    return handleApiError(error);
  }
}
