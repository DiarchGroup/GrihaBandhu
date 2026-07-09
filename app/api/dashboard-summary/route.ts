import { getAuthenticatedUser } from "@/lib/server/auth";
import { getProjectSummary, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { ok, handleApiError } from "@/lib/server/http";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    return ok(await getProjectSummary(projectId));
  } catch (error) {
    return handleApiError(error);
  }
}
