import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";

const groups = [
  { title: "Marketplace", links: [["New ASIC miners", "/buy-asic-miners"], ["Used miners", "/used-asic-miners"], ["Sell your miner", "/sell-asic-miner-india"], ["Profitability", "/asic-miner-profitability"]] },
  { title: "Brands", links: [["Bitmain Antminer", "/brands/bitmain-antminer"], ["IceRiver", "/brands/iceriver"], ["Whatsminer", "/brands/whatsminer"], ["Goldshell", "/brands/goldshell"]] },
  { title: "Company", links: [["About Us", "/about-us"], ["Guides", "/guides"], ["Contact", "/contact"], ["Buyer dashboard", "/buyer"], ["Seller dashboard", "/seller"], ["Admin", "/admin"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white">CM</span>
            <span className="text-lg font-semibold text-ink-950">CryptoMineHub</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-ink-600">
            A professional ASIC miner marketplace for new hardware, verified used inventory, profitability comparison, and seller inquiries.
          </p>
          <div className="mt-5 grid gap-3 text-sm text-ink-600">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-profit-500" aria-hidden />
              Rana Global Traders
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
              <a href="mailto:support@cryptominehub.in" className="hover:text-brand-600">
                support@cryptominehub.in
              </a>
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-brand-600" aria-hidden />
              Lucknow, Uttar Pradesh, India
            </span>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-ink-950">{group.title}</h3>
              <div className="mt-4 grid gap-3">
                {group.links.map(([label, href]) => (
                  <Link key={href} href={href} className="text-sm text-ink-600 hover:text-brand-600">{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-line pt-6 text-xs text-ink-500">
        © 2026 CryptoMineHub. All rights reserved.
      </div>
    </footer>
  );
}
