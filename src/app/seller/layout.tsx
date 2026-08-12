import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <DashboardNav />
        {children}
      </div>
    </div>
  );
}
