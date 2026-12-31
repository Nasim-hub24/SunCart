"use client";

import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { sanitizeCallbackUrl } from "@/lib/utils";

interface GoogleSignInButtonProps {
  callbackUrl?: string;
  label?: string;
}

export function GoogleSignInButton({
  callbackUrl = "/",
  label = "Continue with Google",
}: GoogleSignInButtonProps) {
  const [loading, setLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/status")
      .then((res) => res.json())
      .then((data) => setGoogleEnabled(Boolean(data.googleEnabled)))
      .catch(() => setGoogleEnabled(false));
  }, []);

  async function handleGoogleLogin() {
    if (googleEnabled === false) {
      toast.info(
        "Google sign-in requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env.local. Use email & password to sign in now!"
      );
      return;
    }

    setLoading(true);
    try {
      const safeTarget = sanitizeCallbackUrl(callbackUrl);
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: safeTarget,
      });
      if (error) {
        toast.error(
          error.message || "Google sign-in failed. Please try email & password."
        );
      }
    } catch {
      toast.error("Unable to start Google sign-in right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      disabled={loading}
      className="w-full inline-flex items-center justify-center gap-3 rounded-full border border-forest/20 bg-white px-5 py-3 text-sm font-semibold text-forest shadow-xs hover:bg-cream-deep/60 hover:border-forest/35 transition-colors cursor-pointer disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84Z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
            fill="#EA4335"
          />
        </svg>
      )}
      <span>{label}</span>
    </button>
  );
}
