"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, CheckCircle2, Image as ImageIcon, User } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { getInitials, isValidImageUrl } from "@/lib/utils";

interface ProfileUpdateClientProps {
  initialName: string;
  initialImage: string;
  email: string;
}

export function ProfileUpdateClient({
  initialName,
  initialImage,
  email,
}: ProfileUpdateClientProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [imageUrl, setImageUrl] = useState(initialImage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);

  const trimmedImage = imageUrl.trim();
  const showPreview = Boolean(trimmedImage) && isValidImageUrl(trimmedImage) && !previewFailed;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Please enter a name with at least 2 characters.");
      return;
    }

    if (trimmedImage && !isValidImageUrl(trimmedImage)) {
      setError("Please enter a valid http://, https://, or / image URL.");
      return;
    }

    setLoading(true);
    try {
      const result = await authClient.updateUser({
        name: trimmedName,
        image: trimmedImage || undefined,
      });

      if (result.error) {
        const msg =
          result.error.message || "Could not update your profile. Please try again.";
        setError(msg);
        toast.error(msg);
        return;
      }

      window.dispatchEvent(new Event("suncart:auth-changed"));
      toast.success("Profile updated successfully!");
      router.push("/profile");
      router.refresh();
    } catch {
      const msg = "Something went wrong while updating your profile.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/profile"
        className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:text-forest-light transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to My Profile</span>
      </Link>

      <div className="rounded-[2rem] bg-cream-soft border border-forest/10 p-7 sm:p-10 shadow-[0_24px_55px_-30px_rgba(23,59,53,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-forest/10 pb-7">
          {showPreview ? (
            <img
              src={trimmedImage}
              alt={name || "Profile preview"}
              onError={() => setPreviewFailed(true)}
              className="h-20 w-20 rounded-full object-cover border-2 border-sunshine shadow-sm bg-cream-deep shrink-0"
            />
          ) : (
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-forest text-2xl font-display font-semibold text-sunshine border-2 border-sunshine/60">
              {getInitials(name)}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-forest">
              Update Information
            </h1>
            <p className="mt-1 text-sm text-ink-muted truncate">{email}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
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
              htmlFor="update-name"
              className="block text-sm font-semibold text-forest mb-1.5"
            >
              Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="update-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                required
                className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-4 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="update-image-url"
              className="block text-sm font-semibold text-forest mb-1.5"
            >
              Image URL
            </label>
            <div className="relative">
              <ImageIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="update-image-url"
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  setPreviewFailed(false);
                }}
                placeholder="https://example.com/your-photo.jpg"
                className="w-full rounded-2xl border border-forest/18 bg-white pl-11 pr-4 py-3 text-sm text-forest placeholder:text-ink-muted/65 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/10"
              />
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">
              Paste a direct public image URL to update your avatar across
              SunCart.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-semibold text-cream shadow-sm hover:bg-forest-light transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Update Information</span>
                </>
              )}
            </button>

            <Link
              href="/profile"
              className="rounded-full border border-forest/20 bg-white px-6 py-3 text-sm font-semibold text-forest hover:bg-cream-deep/70 transition-colors"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
