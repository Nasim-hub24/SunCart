"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

interface LogoutButtonProps {
  className?: string;
  compact?: boolean;
  onLoggedOut?: () => void;
}

export function LogoutButton({
  className = "",
  compact = false,
  onLoggedOut,
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            window.dispatchEvent(new Event("suncart:auth-changed"));
            toast.success("You have been signed out.");
            onLoggedOut?.();
            router.push("/");
            router.refresh();
          },
          onError: () => {
            toast.error("Could not sign out. Please try again.");
          },
        },
      });
    } catch {
      toast.error("Something went wrong while signing out.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-pointer disabled:opacity-60 ${
        className ||
        "border border-forest/20 bg-white/70 px-4 py-2 text-sm font-medium text-forest hover:bg-forest hover:text-cream"
      }`}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      {!compact && <span>{loading ? "Signing out..." : "Logout"}</span>}
    </button>
  );
}
