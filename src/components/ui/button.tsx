import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "success";
  href?: string;
  target?: string;
  rel?: string;
};

const styles = {
  primary: "bg-brand-600 text-white shadow-sm shadow-brand-600/20 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md hover:shadow-brand-600/20",
  secondary: "border border-slate-200 bg-white text-ink-800 shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md",
  ghost: "text-ink-600 hover:bg-slate-100 hover:text-ink-950",
  success: "bg-profit-500 text-white shadow-sm shadow-profit-500/20 hover:-translate-y-0.5 hover:bg-profit-700",
};

export function Button({
  className,
  variant = "primary",
  href,
  target,
  rel,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-4 focus:ring-brand-100 disabled:opacity-50 sm:min-w-0",
    styles[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
