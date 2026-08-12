import { createUploadthing, type FileRouter } from "uploadthing/next";
import { auth } from "@/lib/auth";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

async function adminMiddleware() {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    throw new UploadThingError("Admin access required");
  }
  return { userId: session.user.id };
}

export const ourFileRouter = {
  productImage: f({
    image: { maxFileSize: "8MB", maxFileCount: 8 },
  })
    .middleware(adminMiddleware)
    .onUploadComplete(async ({ file }) => ({ url: file.url })),

  paymentQr: f({
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  })
    .middleware(adminMiddleware)
    .onUploadComplete(async ({ file }) => ({ url: file.url })),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
