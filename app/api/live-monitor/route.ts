import { ok, handleApiError } from "@/lib/server/http";
import { getLiveMonitor, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { getAuthenticatedUser } from "@/lib/server/auth";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    return ok(getLiveMonitor(projectId));
  } catch (error) {
    return handleApiError(error);
  }
}
