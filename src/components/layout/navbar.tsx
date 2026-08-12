"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/ecommerce/cart-drawer";
import { SearchDialog } from "@/components/layout/search-dialog";
import {
  NavMenuTrigger,
  NavMegaMenuPanel,
  NavMobileSection,
  type NavMenuKey,
  type NavMenuLink,
} from "@/components/layout/nav-mega-menu";
import { MarketplaceMegaMenu, MarketplaceMobileSection } from "@/components/layout/marketplace-mega-menu";
import { MobileNavRow } from "@/components/layout/mobile-nav";
import { getHeaderDashboardLinks } from "@/components/layout/header-dashboard-links";
import { useCartStore } from "@/store/cart-store";
import { motion, AnimatePresence } from "framer-motion";

const marketplaceLinks: NavMenuLink[] = [
  { label: "Buy New Miners", href: "/buy-asic-miners", description: "Factory-new inventory with warranty options." },
  { label: "Used Marketplace", href: "/used-asic-miners", description: "Verified pre-owned hardware listings." },
  { label: "Sell Your Miner", href: "/sell-asic-miner-india", description: "List equipment for verified buyers." },
  { label: "Parts & Accessories", href: "/mining-hardware-india", description: "PSUs, fans, hashboards, and cables." },
];

const miningLinks: NavMenuLink[] = [
  { label: "ASIC Profitability", href: "/asic-miner-profitability", description: "Compare revenue, power cost and ROI." },
  { label: "Mining Calculator", href: "/mining/calculator", description: "Estimate daily and monthly profit." },
  { label: "What to Mine", href: "/what-to-mine", description: "Find profitable coins by hardware." },
  { label: "Farm Planning", href: "/mining/farm-planning", description: "Electrical load, airflow and setup." },
  { label: "Cooling & Noise", href: "/asic-miner-cooling-noise", description: "Ducting, shroud, blower and silencer." },
  { label: "Remote Monitoring", href: "/remote-monitoring", description: "Monthly miner health and uptime check." },
  { label: "Repair Support", href: "/asic-miner-repair-india", description: "Hashboard, PSU, fan and firmware." },
  { label: "ROI Consultation", href: "/mining/roi-consultation", description: "Expert profitability analysis before you buy." },
];

const cryptoLinks: NavMenuLink[] = [
  { label: "Buy / Sell Crypto", href: "/crypto/buy-sell", description: "OTC desk with ID and bank verification." },
  { label: "Live Market Prices", href: "/crypto/prices", description: "Real-time coin valuations." },
  { label: "Region Coverage", href: "/regions", description: "India, Nepal, Bhutan, Bangladesh & Sri Lanka." },
  { label: "Mining Services", href: "/mining/services", description: "Hosting, logistics, and maintenance." },
];

export function Navbar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<NavMenuKey | null>(null);
  const [marketplaceView, setMarketplaceView] = useState<"main" | "solutions">("main");
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const dashboardLinks = getHeaderDashboardLinks(session?.user?.role);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMenuOpen = (menu: NavMenuKey) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (menu !== "marketplace") setMarketplaceView("main");
    setActiveMenu(menu);
  };

  const activeLinks =
    activeMenu === "mining" ? miningLinks : activeMenu === "crypto" ? cryptoLinks : null;

  const activeColumns: 2 | 4 = activeMenu === "mining" ? 4 : 2;
  const showMarketplaceMenu = activeMenu === "marketplace";

  const handleMenuClose = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
      setMarketplaceView("main");
    }, 150);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div
          className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          onMouseLeave={handleMenuClose}
        >
          <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-950 text-sm font-bold text-white shadow-sm">
              CM
            </span>
            <span className="max-w-[9.5rem] truncate text-base font-semibold tracking-tight text-ink-950 sm:max-w-none sm:text-lg">
              CryptoMineHub
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition hover:text-ink-950"
            >
              Home
            </Link>
            <Link
              href="/about-us"
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition hover:text-ink-950"
            >
              About Us
            </Link>
            <NavMenuTrigger
              label="Marketplace"
              menuKey="marketplace"
              activeMenu={activeMenu}
              onOpen={handleMenuOpen}
            />
            <NavMenuTrigger label="Mining" menuKey="mining" activeMenu={activeMenu} onOpen={handleMenuOpen} />
            <NavMenuTrigger label="Crypto" menuKey="crypto" activeMenu={activeMenu} onOpen={handleMenuOpen} />
            <Link
              href="/guides"
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition hover:text-ink-950"
            >
              Guides
            </Link>
            <Link
              href="/contact"
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-600 transition hover:text-ink-950"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden shrink-0 items-center gap-1 lg:flex">
            <Button variant="ghost" className="h-10 w-10 px-0" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="h-4 w-4" />
            </Button>
            <button
              className="relative grid h-10 w-10 place-items-center rounded-lg text-ink-600 transition hover:bg-slate-100 hover:text-ink-950"
              onClick={openCart}
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            {session?.user ? (
              <>
                {dashboardLinks.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    variant="ghost"
                    className="hidden h-10 shrink-0 whitespace-nowrap px-3 lg:inline-flex"
                  >
                    {link.label}
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  className="hidden h-8 min-h-0 min-w-0 shrink-0 whitespace-nowrap rounded-md px-2.5 text-xs font-medium shadow-none hover:translate-y-0 lg:inline-flex"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  Sign out
                </Button>
              </>
            ) : (
              <Button
                href="/login"
                variant="secondary"
                className="hidden h-8 min-h-0 min-w-0 shrink-0 whitespace-nowrap rounded-md px-2.5 text-xs font-medium shadow-none hover:translate-y-0 lg:inline-flex"
              >
                Sign in
              </Button>
            )}
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              className="rounded-lg p-2 text-ink-800"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button className="relative rounded-lg p-2 text-ink-800" onClick={openCart} aria-label="Open cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-brand-600" />}
            </button>
            <button
              className="rounded-lg p-2 text-ink-800"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
          </div>

          <AnimatePresence>
            {(showMarketplaceMenu || activeLinks) && (
              <div
                className="absolute left-1/2 top-full z-50 mt-1 hidden -translate-x-1/2 lg:block"
                onMouseEnter={() => handleMenuOpen(activeMenu!)}
              >
                {showMarketplaceMenu ? (
                  <MarketplaceMegaMenu
                    links={marketplaceLinks}
                    view={marketplaceView}
                    onOpenSolutions={() => setMarketplaceView("solutions")}
                    onBack={() => setMarketplaceView("main")}
                    onNavigate={() => {
                      setActiveMenu(null);
                      setMarketplaceView("main");
                    }}
                  />
                ) : activeLinks ? (
                  <NavMegaMenuPanel links={activeLinks} columns={activeColumns} />
                ) : null}
              </div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.button
                  type="button"
                  aria-label="Close menu overlay"
                  className="fixed inset-0 z-[100] bg-ink-950/40 backdrop-blur-sm lg:hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                />
                <motion.aside
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 28, stiffness: 260 }}
                  className="fixed inset-y-0 right-0 z-[101] flex h-[100dvh] w-3/5 flex-col bg-white shadow-2xl lg:hidden"
                >
                  <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-3 py-3">
                    <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-950 text-xs font-bold text-white">
                        CM
                      </span>
                      <p className="text-sm font-semibold text-ink-950">Home</p>
                    </Link>
                    <button
                      type="button"
                      className="rounded-lg p-2 text-ink-800"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]">
                    <nav className="divide-y divide-slate-100">
                      <MobileNavRow href="/" onNavigate={() => setOpen(false)}>
                        Home
                      </MobileNavRow>
                      <MobileNavRow href="/about-us" onNavigate={() => setOpen(false)}>
                        About Us
                      </MobileNavRow>
                      <MarketplaceMobileSection links={marketplaceLinks} onNavigate={() => setOpen(false)} />
                      <NavMobileSection title="Mining" links={miningLinks} onNavigate={() => setOpen(false)} />
                      <NavMobileSection title="Crypto" links={cryptoLinks} onNavigate={() => setOpen(false)} />
                      <MobileNavRow href="/guides" onNavigate={() => setOpen(false)}>
                        Guides
                      </MobileNavRow>
                      <MobileNavRow href="/contact" onNavigate={() => setOpen(false)}>
                        Contact
                      </MobileNavRow>
                      {session?.user ? (
                        <>
                          {dashboardLinks.map((link) => (
                            <MobileNavRow key={link.href} href={link.href} onNavigate={() => setOpen(false)}>
                              {link.label}
                            </MobileNavRow>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              setOpen(false);
                              signOut({ callbackUrl: "/" });
                            }}
                            className="flex min-h-10 w-full items-center px-3 py-2 text-left text-[13px] font-medium text-ink-700 active:bg-slate-50"
                          >
                            Sign out
                          </button>
                        </>
                      ) : (
                        <MobileNavRow href="/login" onNavigate={() => setOpen(false)} className="text-brand-600">
                          Sign in
                        </MobileNavRow>
                      )}
                    </nav>
                  </div>
                  <div className="shrink-0 border-t border-slate-200 p-3">
                    <Link
                      href="/buy-asic-miners"
                      className="block rounded-lg bg-brand-600 px-3 py-2.5 text-center text-sm font-semibold text-white"
                      onClick={() => setOpen(false)}
                    >
                      Shop miners
                    </Link>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
      <CartDrawer />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
