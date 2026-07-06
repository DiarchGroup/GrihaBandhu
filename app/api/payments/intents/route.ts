import { requireUser } from "@/lib/server/auth";
import { ok, handleApiError } from "@/lib/server/http";
import { resolveProjectId } from "@/lib/server/project-context";
import { createPaymentIntent } from "@/lib/server/repositories";
import { paymentIntentSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const session = await requireUser();
    const projectId = await resolveProjectId(session.organizationId);
    const input = paymentIntentSchema.parse(await request.json());
    return ok(await createPaymentIntent(projectId, input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
