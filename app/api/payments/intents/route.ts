import { ok, handleApiError } from "@/lib/server/http";
import { createPaymentIntent } from "@/lib/server/repositories";
import { paymentIntentSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = paymentIntentSchema.parse(await request.json());
    return ok(createPaymentIntent(input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
