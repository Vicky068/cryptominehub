import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

/** Auth.js v5 also reads AUTH_GOOGLE_*; we accept both naming styles. */
const googleClientId =
  process.env.AUTH_GOOGLE_ID?.trim() || process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret =
  process.env.AUTH_GOOGLE_SECRET?.trim() || process.env.GOOGLE_CLIENT_SECRET?.trim();

export const isGoogleAuthConfigured = Boolean(googleClientId && googleClientSecret);

/**
 * Edge-safe auth config (no Prisma, bcrypt, or Credentials).
 * Used only by `src/middleware.ts` to keep the Edge bundle under platform limits.
 */
export const authEdgeConfig = {
  trustHost: true,
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
  providers: [
    ...(isGoogleAuthConfigured
      ? [
          Google({
            clientId: googleClientId!,
            clientSecret: googleClientSecret!,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id!;
        const role = (user as { role?: string }).role;
        if (role) token.role = role;
      }

      if (trigger === "update" && session?.role) {
        token.role = session.role;
      }

      if (token.id && !token.role) {
        token.role = "USER";
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) ?? "USER";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
