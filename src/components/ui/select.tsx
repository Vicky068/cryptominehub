import { cn } from "@/lib/utils";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: string[];
};

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink-700">
      {label}
      <select className={cn("h-11 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-50", className)} {...props}>
        {options.map((option, index) => (
          <option key={`${index}-${option}`} value={option}>
            {option || "—"}
          </option>
        ))}
      </select>
    </label>
  );
}
