import { ok, handleApiError } from "@/lib/server/http";
import { createDesignRevision } from "@/lib/server/repositories";
import { designRevisionSchema } from "@/lib/server/validation";

export async function POST(request: Request) {
  try {
    const input = designRevisionSchema.parse(await request.json());
    return ok(createDesignRevision(input), { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
