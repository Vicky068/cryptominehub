/**
 * Create or update a platform admin (email + password).
 *
 * Usage:
 *   npm run create-admin
 *   SEED_ADMIN_EMAIL=you@example.com SEED_ADMIN_PASSWORD='YourSecurePass' npm run create-admin
 */
import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.SEED_ADMIN_EMAIL ?? "admin@cryptominehub.com").toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ChangeMe123!";

  const passwordHash = await hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: { role: "ADMIN", passwordHash, name: "Platform Admin" },
    create: {
      email,
      name: "Platform Admin",
      role: "ADMIN",
      passwordHash,
    },
  });

  console.info("Admin account ready.");
  console.info(`  Email:    ${email}`);
  console.info(`  Password: ${password}`);
  console.info("  Sign in at /login (use email + password, not Google).");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
