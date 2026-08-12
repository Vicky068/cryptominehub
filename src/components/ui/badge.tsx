import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "blue" | "green" | "gray" | "amber";
};

const tones = {
  blue: "bg-brand-50 text-brand-700 ring-brand-100",
  green: "bg-profit-50 text-profit-700 ring-green-100",
  gray: "bg-slate-100 text-ink-600 ring-slate-200",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
};

export function Badge({ children, tone = "gray" }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1", tones[tone])}>{children}</span>;
}
