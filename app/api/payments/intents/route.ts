import { ok, handleApiError } from "@/lib/server/http";
import { createPaymentIntent, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { paymentIntentSchema } from "@/lib/server/validation";
import { getAuthenticatedUser } from "@/lib/server/auth";

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    const projectId = user?.project_id || DEFAULT_PROJECT_ID;
    const input = paymentIntentSchema.parse(await request.json());
    return ok(createPaymentIntent(projectId, input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
