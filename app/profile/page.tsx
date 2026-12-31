import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Mail, UserPen, ShoppingBag, ShieldCheck } from "lucide-react";
import { ensureAuthTables, getAuth } from "@/lib/auth";
import { getInitials } from "@/lib/utils";
import { LogoutButton } from "@/components/LogoutButton";

export const metadata: Metadata = {
  title: "My Profile",
  description: "View and manage your SunCart member profile.",
};

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  await ensureAuthTables();
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/profile");
  }

  const user = session.user;

  return (
    <div className="bg-cream py-12 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest/70">
            Member Account
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-forest">
            My Profile
          </h1>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-cream-soft border border-forest/10 shadow-[0_24px_60px_-30px_rgba(23,59,53,0.22)]">
          
          <div className="relative h-32 bg-forest overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,196,81,0.35),transparent_55%)]"
            />
          </div>

          <div className="px-6 pb-8 sm:px-10">
            
            <div className="-mt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || "User profile photo"}
                    className="h-28 w-28 rounded-full object-cover border-4 border-cream-soft bg-cream-deep shadow-md"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-cream-soft bg-forest font-display text-3xl font-semibold text-sunshine shadow-md">
                    {getInitials(user.name)}
                  </div>
                )}
                <div className="pb-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-sunshine/35 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Active Member
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-forest">
                    {user.name || "SunCart Member"}
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href="/profile/update"
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-sm hover:bg-forest-light transition-colors"
                >
                  <UserPen className="h-4 w-4" />
                  <span>Update Information</span>
                </Link>
              </div>
            </div>

            {/* Info grid */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-forest/10 pt-7">
              <div className="rounded-2xl bg-white/80 border border-forest/8 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                  Full Name
                </p>
                <p className="mt-1.5 text-base font-semibold text-forest">
                  {user.name || "Not provided"}
                </p>
              </div>

              <div className="rounded-2xl bg-white/80 border border-forest/8 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  Email Address
                </p>
                <p className="mt-1.5 text-base font-semibold text-forest break-all">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Bottom actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-6">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-light"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Continue Shopping</span>
              </Link>

              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
