import type {
  CoolingType,
  OrderStatus,
  ProductCategory,
  ProductCondition,
  ProductStockStatus,
  ProductType,
  Role,
} from "@prisma/client";

export type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export type PaginationMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type ProductListItem = {
  id: string;
  name: string;
  slug: string;
  brand: string;
  productType: ProductType;
  category: ProductCategory;
  shortDescription: string | null;
  image: string | null;
  images: string[];
  price: number | null;
  discountedPrice: number | null;
  currency: string;
  stock: number;
  stockStatus: ProductStockStatus;
  isActive: boolean;
  isFeatured: boolean;
  minerSpec: MinerSpecPayload | null;
};

export type MinerSpecPayload = {
  algorithm: string | null;
  supportedCoins: string[];
  hashrate: number | null;
  hashrateUnit: string | null;
  hashrateValue: number | null;
  power: string | null;
  efficiency: string | null;
  coolingType: CoolingType | null;
  profitability: string | null;
  profitabilityINR: number | null;
  releaseDate: string | null;
  noiseLevel: string | null;
};

export type ProductDetail = ProductListItem & {
  description: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  source: string | null;
  externalProductId: string | null;
  reviews: {
    id: string;
    rating: number;
    comment: string | null;
    user: { id: string; name: string | null; image: string | null };
    createdAt: string;
  }[];
  averageRating: number | null;
};

export type ListingPayload = {
  id: string;
  title: string;
  description: string | null;
  condition: ProductCondition;
  price: number;
  images: string[];
  isSold: boolean;
  isApproved: boolean;
  location: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
    company: string | null;
  };
  product: ProductListItem;
};

export type OrderPayload = {
  id: string;
  status: OrderStatus;
  totalAmount: number;
  currency: string;
  createdAt: string;
  orderItems: {
    id: string;
    quantity: number;
    price: number;
    product: Pick<ProductListItem, "id" | "name" | "slug" | "image">;
  }[];
};

export type UserPayload = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: Role;
  phone: string | null;
  company: string | null;
  orderCount: number;
  listingCount: number;
  createdAt: string;
};

export type AdminStats = {
  products: number;
  activeProducts: number;
  listings: number;
  pendingListings: number;
  users: number;
  buyers: number;
  sellers: number;
  orders: number;
  revenue: number;
};

export type PaymentSettingsPayload = {
  isEnabled: boolean;
  instructions: string | null;
  upiId: string | null;
  qrCodeUrl: string | null;
  bankName: string | null;
  accountName: string | null;
  accountNumber: string | null;
  ifscCode: string | null;
  swiftCode: string | null;
  supportEmail: string | null;
  supportPhone: string | null;
};

export type AdminOrderPayload = OrderPayload & {
  paymentProvider: string | null;
  user: { id: string; email: string; name: string | null };
};
