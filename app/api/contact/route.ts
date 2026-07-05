import { ok, handleApiError } from "@/lib/server/http";
import { saveContactMessage, DEFAULT_PROJECT_ID } from "@/lib/server/repositories";
import { contactSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = contactSchema.parse(await request.json());
    return ok(saveContactMessage(DEFAULT_PROJECT_ID, input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
