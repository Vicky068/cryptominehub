import { SellMinerForm } from "@/features/sell-miner/sell-miner-form";
import { DashboardPageHeader } from "@/components/dashboard/dashboard-page-header";

export default function SellerListPage() {
  return (
    <>
      <DashboardPageHeader
        eyebrow="Used miners marketplace"
        title="List your used ASIC miner"
        description="Complete all hardware details and submit for verification. Approved listings appear on the used miners marketplace."
      />
      <SellMinerForm />
    </>
  );
}
