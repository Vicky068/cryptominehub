import { NextResponse } from "next/server";
import { getMiningSolutionsCatalog } from "@/lib/mining-solutions-catalog";

export const revalidate = 300;

export async function GET() {
  const catalog = await getMiningSolutionsCatalog();
  return NextResponse.json(catalog, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
