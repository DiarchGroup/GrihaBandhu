import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

declare global {
  var __prisma: PrismaClient | undefined;
}

function createAdapter() {
  return new PrismaPg({ connectionString: process.env.DATABASE_URL });
}

export const prisma = globalThis.__prisma ?? new PrismaClient({ adapter: createAdapter() });

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}
