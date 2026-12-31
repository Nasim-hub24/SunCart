"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { sanitizeCallbackUrl } from "@/lib/utils";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.signIn.email({
        email: trimmedEmail,
        password,
      });

      if (result.error) {
        const msg =
          result.error.message || "Invalid email or password. Please try again.";
        setError(msg);
        toast.error(msg);
        return;
      }

      window.dispatchEvent(new Event("suncart:auth-changed"));
      toast.success("Welcome back to SunCart!");
      router.push(callbackUrl);
      router.refresh();
    } catch {
      const msg = "Unable to sign in right now. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 overflow-hidden rounded-[2rem] bg-cream-soft border border-forest/10 shadow-[0_30px_70px_-34px_rgba(23,59,53,0.28)] lg:grid-cols-12">
      {/* Left editorial panel */}
      <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between bg-forest p-10 text-cream overflow-hidden">
        <img
          src="/images/prod-sun-hat.jpg"
          alt="SunCart wide-brim sun hat"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest/75 to-forest/65"
        />
        <div className="relative z-10 space-y-2">
          <span className="inline-block rounded-full bg-sunshine px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
            Member Access
          </span>
        </div>
        <div className="relative z-10 space-y-3">
          <h2 className="font-display text-3xl font-semibold leading-snug">
            Endless sunshine awaits inside.
          </h2>
          <p className="text-sm leading-relaxed text-cream/80">
            Sign in to explore full product specifications, manage your member
            profile, and curate your summer essentials bag.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="lg:col-span-7 p-7 sm:p-11">
        <div className="max-w-md mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest/70">
            Welcome Back
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-forest">
            Sign in to SunCart
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            {callbackUrl !== "/"
              ? "Please sign in to view the protected page you requested."
              : "Enter your email and password to access your account."}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-coral bg-coral-soft/45 px-4 py-3 text-sm font-medium text-forest"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-4 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-11 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-forest cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream shadow-sm hover:bg-forest-light transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Login</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
            <span className="h-px flex-1 bg-forest/12" />
            <span>OR</span>
            <span className="h-px flex-1 bg-forest/12" />
          </div>

          <GoogleSignInButton callbackUrl={callbackUrl} label="Sign in with Google" />

          <p className="mt-6 text-center text-sm text-ink-muted">
            New to SunCart?{" "}
            <Link
              href={`/register${callbackUrl !== "/" ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ""}`}
              className="font-semibold text-forest underline underline-offset-4 hover:text-forest-light"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="bg-cream py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl h-[540px] rounded-[2rem] bg-cream-deep/60 animate-pulse" />
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
