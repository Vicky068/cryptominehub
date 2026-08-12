import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/validations/auth";
import { authEdgeConfig } from "@/lib/auth.edge.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authEdgeConfig,
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  providers: [
    ...(authEdgeConfig.providers ?? []),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.toLowerCase() },
        });

        if (!user?.passwordHash) return null;

        const valid = await compare(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    ...authEdgeConfig.callbacks,
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id!;
        token.email = user.email ?? token.email;
        const role = (user as { role?: string }).role;
        if (role) token.role = role;
      }

      if (trigger === "update" && session?.role) {
        token.role = session.role;
      }

      if (token.id || token.email) {
        let dbUser =
          token.id != null
            ? await prisma.user.findUnique({
                where: { id: token.id as string },
                select: { id: true, role: true, email: true },
              })
            : null;

        if (!dbUser && typeof token.email === "string") {
          dbUser = await prisma.user.findUnique({
            where: { email: token.email.toLowerCase() },
            select: { id: true, role: true, email: true },
          });
        }

        if (dbUser) {
          token.id = dbUser.id;
          token.email = dbUser.email;
          token.role = dbUser.role;
        }
      }

      return token;
    },
  },
});

export type SessionUser = {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
  role: string;
};
