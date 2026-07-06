"use server";

import { signOut } from "@workos-inc/authkit-nextjs";

export async function signOutAction(returnTo?: string) {
  await signOut(returnTo ? { returnTo } : undefined);
}
