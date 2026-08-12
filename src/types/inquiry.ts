export type InquiryPayload = {
  id: string;
  type: "CONTACT" | "PRODUCT" | "LISTING";
  status: "PENDING" | "CONTACTED" | "CLOSED";
  name: string;
  email: string;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  subject: string | null;
  message: string | null;
  quantity: number | null;
  destination: string | null;
  contextTitle: string | null;
  productId: string | null;
  listingId: string | null;
  createdAt: string;
};
