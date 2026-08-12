import "server-only";

import { prisma } from "@/infrastructure/database/prisma";
import { decimalToNumber } from "@/lib/decimal";
import type { AdminStats, UserPayload } from "@/types/api";
import type { Role } from "@prisma/client";

export const adminService = {
  async getStats(): Promise<AdminStats> {
    const [
      products,
      activeProducts,
      listings,
      pendingListings,
      users,
      buyers,
      sellers,
      orders,
      revenueAgg,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.listing.count(),
      prisma.listing.count({ where: { isApproved: false, isSold: false } }),
      prisma.user.count(),
      prisma.user.count({ where: { role: "USER" } }),
      prisma.user.count({ where: { role: "SELLER" } }),
      prisma.order.count(),
      prisma.order.aggregate({
        where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } },
        _sum: { totalAmount: true },
      }),
    ]);

    const revenue = decimalToNumber(revenueAgg._sum.totalAmount) ?? 0;

    return {
      products,
      activeProducts,
      listings,
      pendingListings,
      users,
      buyers,
      sellers,
      orders,
      revenue,
    };
  },

  async listUsers(page: number, limit: number, role?: Role): Promise<{
    items: UserPayload[];
    meta: { page: number; limit: number; total: number; totalPages: number };
  }> {
    const [users, total] = await prisma.$transaction([
      prisma.user.findMany({
        where: role ? { role } : undefined,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
          phone: true,
          company: true,
          createdAt: true,
          _count: {
            select: {
              orders: true,
              listings: true,
            },
          },
        },
      }),
      prisma.user.count({ where: role ? { role } : undefined }),
    ]);

    return {
      items: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        image: u.image,
        role: u.role,
        phone: u.phone,
        company: u.company,
        orderCount: u._count.orders,
        listingCount: u._count.listings,
        createdAt: u.createdAt.toISOString(),
      })),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  },

  async updateUserRole(userId: string, role: Role) {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { role },
      select: { id: true, email: true, role: true },
    });
    return user;
  },
};
