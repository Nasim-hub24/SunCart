import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import { nextCookies } from "better-auth/next-js";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const globalForAuth = globalThis as unknown as {
  suncartDb?: DatabaseSync;
  suncartAuth?: ReturnType<typeof createAuthInstance>;
  suncartMigrationsPromise?: Promise<void>;
};

export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() &&
      process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

function getDatabase(): DatabaseSync {
  if (!globalForAuth.suncartDb) {
    const dbPath = process.env.DATABASE_PATH
      ? path.resolve(process.cwd(), process.env.DATABASE_PATH)
      : path.resolve(process.cwd(), "suncart-auth.sqlite");
    const db = new DatabaseSync(dbPath);
    db.exec("PRAGMA busy_timeout = 5000;");
    globalForAuth.suncartDb = db;
  }
  return globalForAuth.suncartDb;
}

function createAuthInstance() {
  const appBaseUrl =
    process.env.BETTER_AUTH_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    "http://localhost:3000";

  const googleEnabled = isGoogleOAuthConfigured();
  const db = getDatabase();

  return betterAuth({
    database: db,
    baseURL: appBaseUrl,
    secret:
      process.env.BETTER_AUTH_SECRET ||
      "suncart-dev-fallback-secret-change-in-production-32chars",
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      minPasswordLength: 6,
    },
    socialProviders: googleEnabled
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          },
        }
      : {},
    trustedOrigins: [
      appBaseUrl,
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ],
    user: {
      changeEmail: {
        enabled: false,
      },
    },
    plugins: [nextCookies()],
  });
}

export function getAuth() {
  if (!globalForAuth.suncartAuth) {
    globalForAuth.suncartAuth = createAuthInstance();
  }
  return globalForAuth.suncartAuth;
}

export async function ensureAuthTables(): Promise<void> {
  const instance = getAuth();
  if (!globalForAuth.suncartMigrationsPromise) {
    globalForAuth.suncartMigrationsPromise = (async () => {
      try {
        getDatabase().exec("PRAGMA journal_mode = WAL;");
        const { runMigrations } = await getMigrations(instance.options);
        await runMigrations();
      } catch (err) {
        globalForAuth.suncartMigrationsPromise = undefined;
        console.error("BetterAuth migration error:", err);
      }
    })();
  }
  await globalForAuth.suncartMigrationsPromise;
}
