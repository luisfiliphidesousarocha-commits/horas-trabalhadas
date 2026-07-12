import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function PageHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 bg-background border-b border-border">
      <div className="mx-auto max-w-2xl px-4 py-3 flex items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl bg-secondary text-secondary-foreground px-4 py-2 font-semibold min-h-12"
          aria-label="Volver al inicio"
        >
          <ArrowLeft className="size-6" />
          <span>Inicio</span>
        </Link>
        <h1 className="text-2xl font-bold truncate">{title}</h1>
      </div>
    </header>
  );
}
