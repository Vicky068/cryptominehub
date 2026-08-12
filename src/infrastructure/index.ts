/**
 * Infrastructure layer — database, external services, and I/O.
 */
export { prisma } from "./database/prisma";
export { productRepository } from "./database/repositories/product-repository";
export { listingRepository } from "./database/repositories/listing-repository";
export { orderRepository } from "./database/repositories/order-repository";
export { userRepository } from "./database/repositories/user-repository";
export { paymentSettingsRepository } from "./database/repositories/payment-settings-repository";
export { wishlistRepository } from "./database/repositories/wishlist-repository";
export { reviewRepository } from "./database/repositories/review-repository";
export { miningSolutionRepository } from "./database/repositories/mining-solution-repository";
