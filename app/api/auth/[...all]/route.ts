import { toNextJsHandler } from "better-auth/next-js";
import { ensureAuthTables, getAuth } from "@/lib/auth";
import type { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  await ensureAuthTables();
  return toNextJsHandler(getAuth()).GET(request);
}

export async function POST(request: NextRequest) {
  await ensureAuthTables();
  return toNextJsHandler(getAuth()).POST(request);
}
