"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  apiGet,
  clearToken,
  getToken,
  type StatePayload,
} from "../lib/api";
import { LoadingScreen } from "./LoadingScreen";

/**
 * Keeps signed-in learners out of the login/signup screens.
 * Validates the saved token before redirecting, and silently clears
 * an expired one so the form can be used normally.
 */
export function GuestOnly({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      setReady(true);
      return;
    }

    let active = true;

    apiGet<StatePayload>("/api/auth/me")
      .then(() => {
        if (active) router.replace("/learn");
      })
      .catch(() => {
        clearToken();
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, [router]);

  if (!ready) {
    return <LoadingScreen message="Checking your account..." />;
  }

  return <>{children}</>;
}
