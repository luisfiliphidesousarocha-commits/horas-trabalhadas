import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useAppData } from "@/hooks/useAppData";
import { fmtData, fmtEuro, totalDia } from "@/lib/storage";
import { ChevronRight, Plus } from "lucide-react";

export const Route = createFileRoute("/historico")({
  component: Historico,
});

function Historico() {
  const { trabalhos } = useAppData();

  return (
    <div className="min-h-dvh">
      <PageHeader title="Historial" />
      <div className="mx-auto max-w-2xl px-4 py-5 space-y-3 pb-32">
        {trabalhos.length === 0 && (
          <div className="text-center py-16 text-muted-foreground text-xl">
            Aún no hay trabajos registrados.
          </div>
        )}
        {trabalhos.map((t) => (
          <Link
            key={t.id}
            to="/novo"
            search={{ id: t.id }}
            className="flex items-center justify-between rounded-2xl bg-card border border-border p-5 shadow-sm active:scale-[0.99]"
          >
            <div className="min-w-0">
              <div className="text-xl font-bold">{fmtData(t.data)}</div>
              <div className="text-lg text-muted-foreground">{t.horas} h trabajadas</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-2xl font-black text-primary">{fmtEuro(totalDia(t))}</span>
              <ChevronRight className="size-6 text-muted-foreground" />
            </div>
          </Link>
        ))}

        <Link
          to="/novo"
          className="fixed bottom-6 right-6 flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-4 shadow-lg font-bold text-lg"
        >
          <Plus className="size-6" /> Nuevo
        </Link>
      </div>
    </div>
  );
}
