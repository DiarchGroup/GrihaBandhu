import { withAuth } from "@workos-inc/authkit-nextjs";

export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends Error {
  constructor(message = "Forbidden") {
    super(message);
    this.name = "ForbiddenError";
  }
}

export async function requireUser() {
  const session = await withAuth();
  if (!session.user) {
    throw new UnauthorizedError();
  }
  return session;
}
