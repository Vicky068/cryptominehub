import "server-only";

import type { Prisma, Role } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";

export const userRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  },

  findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  },

  create(data: Prisma.UserCreateInput) {
    return prisma.user.create({ data });
  },

  update(id: string, data: Prisma.UserUpdateInput) {
    return prisma.user.update({ where: { id }, data });
  },

  findMany(options: { page: number; limit: number; role?: Role }) {
    const skip = (options.page - 1) * options.limit;
    const where = options.role ? { role: options.role } : {};

    return prisma.$transaction([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: options.limit,
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
          role: true,
          company: true,
          createdAt: true,
        },
      }),
      prisma.user.count({ where }),
    ]);
  },
};
