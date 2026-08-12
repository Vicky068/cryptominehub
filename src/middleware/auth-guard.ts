import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AppError, ErrorCodes } from "@/lib/errors";
import type { Role } from "@prisma/client";

/** Resolve the signed-in user against the database (JWT id can be stale after DB resets). */
export async function requireAuth() {
  const session = await auth();
  if (!session?.user) {
    throw new AppError(ErrorCodes.UNAUTHORIZED, "Authentication required", 401);
  }

  const sessionId = session.user.id;
  const sessionEmail = session.user.email?.toLowerCase();

  let dbUser =
    sessionId != null
      ? await prisma.user.findUnique({
          where: { id: sessionId },
          select: { id: true, email: true, name: true, role: true },
        })
      : null;

  if (!dbUser && sessionEmail) {
    dbUser = await prisma.user.findUnique({
      where: { email: sessionEmail },
      select: { id: true, email: true, name: true, role: true },
    });
  }

  if (!dbUser) {
    throw new AppError(
      ErrorCodes.UNAUTHORIZED,
      "Your session is out of date. Sign out, then sign in again.",
      401,
    );
  }

  return {
    id: dbUser.id,
    email: dbUser.email,
    name: dbUser.name,
    role: dbUser.role,
  };
}

export async function requireRole(...roles: Role[]) {
  const user = await requireAuth();
  if (!roles.includes(user.role as Role)) {
    throw new AppError(ErrorCodes.FORBIDDEN, "Insufficient permissions", 403);
  }
  return user;
}

export async function requireAdmin() {
  return requireRole("ADMIN");
}

export async function requireSellerOrAdmin() {
  return requireRole("SELLER", "ADMIN");
}
