"use client";

import { usePathname, useSearchParams } from "next/navigation";
import NextTopLoader, { useTopLoader } from "nextjs-toploader";
import { Suspense, useEffect, useRef } from "react";

function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const loader = useTopLoader();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      loader.done(true);
      return;
    }
    loader.done(true);
  }, [pathname, searchParams, loader]);

  return null;
}

/** Top-of-page progress bar on route changes (Next.js App Router). */
export function TopRouteLoader() {
  return (
    <>
      <NextTopLoader
        color="#2563eb"
        height={4}
        showSpinner={false}
        crawl
        crawlSpeed={200}
        speed={300}
        easing="ease"
        zIndex={99999}
        shadow="0 0 14px rgba(37,99,235,0.6)"
      />
      <Suspense fallback={null}>
        <NavigationProgress />
      </Suspense>
    </>
  );
}
