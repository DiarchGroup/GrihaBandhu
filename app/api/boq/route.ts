import { boqPatchSchema } from "@/lib/server/validation";
import { ok, handleApiError } from "@/lib/server/http";
import { getBoq, updateBoqLineQuantity, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { getAuthenticatedUser } from "@/lib/server/auth";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    return ok(getBoq(projectId));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    const input = boqPatchSchema.parse(await request.json());
    return ok(updateBoqLineQuantity(projectId, input.id, input.quantity));
  } catch (error) {
    return handleApiError(error);
  }
}
