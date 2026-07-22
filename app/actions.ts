"use server";

import { cookies } from "next/headers";

export async function submitInviteCode(formData: FormData) {
  const code = formData.get("code");
  
  // The accepted invite codes
  if (code === "nextself2026" || code === "NEXTSELF2026") {
    const cookieStore = await cookies();
    cookieStore.set("invite_auth", "true", { path: "/", maxAge: 60 * 60 * 24 * 30 }); // 30 days
  } else {
    return { error: "Invalid invite code." };
  }
}
