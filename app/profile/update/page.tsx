import React from "react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ensureAuthTables, getAuth } from "@/lib/auth";
import { ProfileUpdateClient } from "@/components/ProfileUpdateClient";

export const metadata: Metadata = {
  title: "Update Profile Information",
  description: "Update your SunCart display name and profile photo URL.",
};

export const dynamic = "force-dynamic";

export default async function UpdateProfilePage() {
  await ensureAuthTables();
  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/profile/update");
  }

  return (
    <div className="bg-cream py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      <ProfileUpdateClient
        initialName={session.user.name || ""}
        initialImage={session.user.image || ""}
        email={session.user.email}
      />
    </div>
  );
}
