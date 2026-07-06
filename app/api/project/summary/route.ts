import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { getProjectSummary } from "@/lib/server/repositories";

export async function GET() {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    return ok(await getProjectSummary(projectId));
  } catch (error) {
    return handleApiError(error);
  }
}
