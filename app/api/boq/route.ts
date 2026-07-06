import { boqPatchSchema } from "@/lib/server/validation";
import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { getBoq, updateBoqLineQuantity } from "@/lib/server/repositories";

export async function GET() {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    return ok(await getBoq(projectId));
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    const input = boqPatchSchema.parse(await request.json());
    return ok(await updateBoqLineQuantity(projectId, input.id, input.quantity));
  } catch (error) {
    return handleApiError(error);
  }
}
