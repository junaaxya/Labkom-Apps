"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

function isExpired(token: string): boolean {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const { exp } = JSON.parse(atob(payload)) as { exp?: number };
    return typeof exp === "number" && exp * 1000 <= Date.now();
  } catch {
    return false;
  }
}

/** Sends signed-in users to the dashboard. An expired session stays on the landing page. */
export function SignedInRedirect() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !isExpired(token)) router.replace("/dashboard");
  }, [router]);

  return null;
}
