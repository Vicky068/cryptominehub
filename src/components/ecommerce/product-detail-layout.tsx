import { Section } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export const productPageContainerClass = "max-w-screen-2xl";

export const productHeroGridClass =
  "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-14";

export const productTwoColumnGridClass = "grid gap-6 lg:grid-cols-2 lg:items-start";

export const productSpecGridClass = "grid gap-3 sm:grid-cols-2 xl:grid-cols-4";

type ProductDetailSectionProps = React.ComponentProps<typeof Section>;

export function ProductDetailSection({ className, containerClassName, ...props }: ProductDetailSectionProps) {
  return (
    <Section
      className={className}
      containerClassName={cn(productPageContainerClass, containerClassName)}
      {...props}
    />
  );
}
