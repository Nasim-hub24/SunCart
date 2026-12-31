"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  User,
  Mail,
  Lock,
  Image as ImageIcon,
  Eye,
  EyeOff,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { isValidImageUrl, sanitizeCallbackUrl, getInitials } from "@/lib/utils";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = sanitizeCallbackUrl(searchParams.get("callbackUrl"));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const trimmedPhoto = photoUrl.trim();
  const showAvatarPreview =
    Boolean(trimmedPhoto) && isValidImageUrl(trimmedPhoto) && !previewFailed;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmedPhoto && !isValidImageUrl(trimmedPhoto)) {
      setError("Photo URL must start with http://, https://, or /.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
        image: trimmedPhoto || undefined,
      });

      if (result.error) {
        const msg =
          result.error.message || "Could not create account. Please try again.";
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success("Account created! Please sign in with your new account.");
      router.push(
        callbackUrl !== "/"
          ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
          : "/login"
      );
    } catch {
      const msg = "Something went wrong during registration. Please try again.";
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
          src="/images/prod-aftersun.jpg"
          alt="SunCart botanical after-sun skincare"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest/75 to-forest/65"
        />
        <div className="relative z-10">
          <span className="inline-block rounded-full bg-sunshine px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
            Join SunCart
          </span>
        </div>
        <div className="relative z-10 space-y-3">
          <h2 className="font-display text-3xl font-semibold leading-snug">
            Create your sunlit wardrobe account.
          </h2>
          <p className="text-sm leading-relaxed text-cream/80">
            Unlock protected product details, save your profile avatar, and
            enjoy effortless browsing across every summer essential.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="lg:col-span-7 p-7 sm:p-11">
        <div className="max-w-md mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest/70">
            Get Started
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-forest">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Fill in your details below. After registration, you&apos;ll be
            directed to Login.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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
                htmlFor="reg-name"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Name
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  id="reg-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Amina Rahman"
                  required
                  className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-4 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  id="reg-email"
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
                htmlFor="reg-photo"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Photo URL{" "}
                <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <ImageIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    id="reg-photo"
                    type="url"
                    value={photoUrl}
                    onChange={(e) => {
                      setPhotoUrl(e.target.value);
                      setPreviewFailed(false);
                    }}
                    placeholder="https://example.com/photo.jpg"
                    className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-4 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
                  />
                </div>
                {showAvatarPreview ? (
                  <img
                    src={trimmedPhoto}
                    alt="Avatar preview"
                    onError={() => setPreviewFailed(true)}
                    className="h-11 w-11 rounded-full object-cover border border-forest/20 bg-cream-deep shrink-0"
                  />
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest/10 text-xs font-semibold text-forest">
                    {getInitials(name)}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-semibold text-forest mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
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
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Register</span>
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

          <GoogleSignInButton callbackUrl={callbackUrl} label="Sign up with Google" />

          <p className="mt-6 text-center text-sm text-ink-muted">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-forest underline underline-offset-4 hover:text-forest-light"
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="bg-cream py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl h-[620px] rounded-[2rem] bg-cream-deep/60 animate-pulse" />
        }
      >
        <RegisterForm />
      </Suspense>
    </div>
  );
}
