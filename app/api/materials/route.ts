import { ok, handleApiError } from "@/lib/server/http";
import { getMaterials, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { getAuthenticatedUser } from "@/lib/server/auth";

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    const url = new URL(request.url);
    return ok({ materials: getMaterials(projectId, url.searchParams.get("category") ?? "all") });
  } catch (error) {
    return handleApiError(error);
  }
}
