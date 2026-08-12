import { hash } from "bcryptjs";
import type { PrismaClient } from "@prisma/client";

export const MOCK_BUYER = {
  email: (process.env.SEED_BUYER_EMAIL ?? "buyer@cryptominehub.com").toLowerCase(),
  password: process.env.SEED_BUYER_PASSWORD ?? "Buyer123!",
  name: "Rajesh Kumar",
  phone: "+91 98765 43210",
  company: "Kumar Mining Ops",
  role: "USER" as const,
};

export const MOCK_SELLER = {
  email: (process.env.SEED_SELLER_EMAIL ?? "seller@cryptominehub.com").toLowerCase(),
  password: process.env.SEED_SELLER_PASSWORD ?? "Seller123!",
  name: "Priya Sharma",
  phone: "+91 91234 56789",
  company: "Sharma ASIC Trading",
  role: "SELLER" as const,
};

async function upsertMockUser(
  prisma: PrismaClient,
  user: typeof MOCK_BUYER | typeof MOCK_SELLER,
) {
  const passwordHash = await hash(user.password, 12);

  return prisma.user.upsert({
    where: { email: user.email },
    update: {
      name: user.name,
      phone: user.phone,
      company: user.company,
      role: user.role,
      passwordHash,
    },
    create: {
      email: user.email,
      name: user.name,
      phone: user.phone,
      company: user.company,
      role: user.role,
      passwordHash,
    },
  });
}

async function seedSampleBuyerOrder(prisma: PrismaClient, buyerId: string) {
  const existing = await prisma.order.count({ where: { userId: buyerId } });
  if (existing > 0) return;

  const product = await prisma.product.findFirst({
    where: { category: "MINER", isActive: true },
    orderBy: { createdAt: "desc" },
  });
  if (!product) return;

  const price = Number(product.price);
  await prisma.order.create({
    data: {
      userId: buyerId,
      totalAmount: price,
      currency: "INR",
      status: "PENDING",
      shippingAddress: {
        line1: "42 Industrial Estate, Sector 18",
        city: "Noida",
        postalCode: "201301",
        country: "India",
      },
      orderItems: {
        create: {
          productId: product.id,
          quantity: 1,
          price,
        },
      },
    },
  });
}

async function seedSampleSellerListing(prisma: PrismaClient, sellerId: string) {
  const existing = await prisma.listing.count({ where: { userId: sellerId } });
  if (existing > 0) return;

  const product = await prisma.product.findFirst({
    where: { category: "MINER", isActive: true },
    orderBy: { createdAt: "desc" },
    skip: 1,
  });
  if (!product) return;

  await prisma.listing.create({
    data: {
      title: `Used ${product.name}`,
      description: [
        "Quantity: 2",
        "Hashboards: All boards hashing at rated speed",
        "PSU: Included, tested",
        "Runtime: 8 months in cooled facility",
      ].join("\n"),
      condition: "USED",
      price: 385000,
      images: product.image ? [product.image] : [],
      location: "Mumbai, Maharashtra",
      isApproved: true,
      isSold: false,
      userId: sellerId,
      productId: product.id,
    },
  });
}

export async function seedMockUsers(prisma: PrismaClient, options?: { withSamples?: boolean }) {
  const withSamples = options?.withSamples ?? true;

  const buyer = await upsertMockUser(prisma, MOCK_BUYER);
  const seller = await upsertMockUser(prisma, MOCK_SELLER);

  if (withSamples) {
    await seedSampleBuyerOrder(prisma, buyer.id);
    await seedSampleSellerListing(prisma, seller.id);
  }

  return { buyer, seller };
}

export function printMockUserCredentials() {
  console.info("Mock buyer account:");
  console.info(`  Email:    ${MOCK_BUYER.email}`);
  console.info(`  Password: ${MOCK_BUYER.password}`);
  console.info(`  Name:     ${MOCK_BUYER.name}`);
  console.info(`  Phone:    ${MOCK_BUYER.phone}`);
  console.info("");
  console.info("Mock seller account:");
  console.info(`  Email:    ${MOCK_SELLER.email}`);
  console.info(`  Password: ${MOCK_SELLER.password}`);
  console.info(`  Name:     ${MOCK_SELLER.name}`);
  console.info(`  Phone:    ${MOCK_SELLER.phone}`);
  console.info(`  Company:  ${MOCK_SELLER.company}`);
  console.info("");
  console.info("Sign in at /login (email + password).");
}
