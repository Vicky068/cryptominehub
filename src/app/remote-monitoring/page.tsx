import { createMarketingRoute } from "@/features/marketing/create-marketing-route";

const route = createMarketingRoute("remote-monitoring");
export const metadata = route.metadata;
export default route.Page;
