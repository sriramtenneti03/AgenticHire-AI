import { cn } from "@/lib/utils";

export function Button({ className, variant = "primary", ...props }) {
  const variants = {
    primary: "bg-teal-700 text-white hover:bg-teal-800",
    secondary: "bg-slate-900 text-white hover:bg-slate-800",
    ghost: "bg-transparent text-slate-700 hover:bg-slate-100",
    danger: "bg-red-600 text-white hover:bg-red-700"
  };

  return (
    <button
      className={cn("inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium", variants[variant], className)}
      {...props}
    />
  );
}
