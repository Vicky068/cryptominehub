import { createMarketingRoute } from "@/features/marketing/create-marketing-route";

const route = createMarketingRoute("what-to-mine");
export const metadata = route.metadata;
export default route.Page;
