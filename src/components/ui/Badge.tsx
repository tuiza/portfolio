import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "violet" | "blue" | "green" | "subtle";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    default: "bg-white/8 text-slate-300 border border-white/10",
    violet: "bg-violet-500/15 text-violet-300 border border-violet-500/25",
    blue: "bg-brand-500/15 text-brand-300 border border-brand-500/25",
    green: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
    subtle: "bg-transparent text-slate-400 border border-white/8",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
