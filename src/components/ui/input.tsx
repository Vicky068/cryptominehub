import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, className, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink-700">
      {label}
      <input
        className={cn("h-11 rounded-lg border border-line bg-white px-3 text-sm text-ink-800 outline-none transition placeholder:text-ink-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-50", className)}
        {...props}
      />
    </label>
  );
}
