import "server-only";

import type { SolutionType } from "@prisma/client";
import { prisma } from "@/infrastructure/database/prisma";

export const miningSolutionRepository = {
  findAllActive() {
    return prisma.miningSolution.findMany({
      where: { isActive: true },
      orderBy: [{ solutionType: "asc" }, { series: "asc" }, { scale: "asc" }, { name: "asc" }],
    });
  },

  findActiveByType(type: SolutionType) {
    return prisma.miningSolution.findMany({
      where: { isActive: true, solutionType: type },
      orderBy: [{ series: "asc" }, { scale: "asc" }, { name: "asc" }],
    });
  },

  findActiveBySlug(slug: string) {
    return prisma.miningSolution.findFirst({
      where: { slug, isActive: true },
    });
  },

  findRelated(params: {
    solutionType: SolutionType;
    slug: string;
    series?: string | null;
    limit?: number;
  }) {
    return prisma.miningSolution.findMany({
      where: {
        isActive: true,
        solutionType: params.solutionType,
        slug: { not: params.slug },
        ...(params.series ? { series: params.series } : {}),
      },
      take: params.limit ?? 6,
      orderBy: { name: "asc" },
    });
  },

  findActiveSlugs() {
    return prisma.miningSolution.findMany({
      where: { isActive: true },
      select: { slug: true },
    });
  },
};
