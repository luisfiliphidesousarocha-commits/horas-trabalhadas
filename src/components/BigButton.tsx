import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function BigButton({
  to,
  icon,
  label,
  tone = "primary",
}: {
  to: string;
  icon: ReactNode;
  label: string;
  tone?: "primary" | "success" | "warning" | "accent";
}) {
  const tones: Record<string, string> = {
    primary: "bg-primary text-primary-foreground",
    success: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    accent: "bg-accent text-accent-foreground",
  };
  return (
    <Link
      to={to}
      className={`${tones[tone]} flex flex-col items-center justify-center gap-3 rounded-2xl p-8 min-h-40 shadow-md active:scale-[0.98] transition-transform`}
    >
      <div className="text-5xl">{icon}</div>
      <div className="text-2xl font-bold text-center">{label}</div>
    </Link>
  );
}
