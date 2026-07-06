import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { confirmMockPayment } from "@/lib/server/repositories";
import { paymentConfirmSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    const input = paymentConfirmSchema.parse(await request.json());
    return ok(await confirmMockPayment(projectId, input));
  } catch (error) {
    return handleApiError(error);
  }
}
