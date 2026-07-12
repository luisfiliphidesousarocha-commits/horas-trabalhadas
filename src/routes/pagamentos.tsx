import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useAppData } from "@/hooks/useAppData";
import { fmtData, fmtEuro, newId, pagamentosStore, totalDia } from "@/lib/storage";
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/pagamentos")({
  component: Pagamentos,
});

function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function Pagamentos() {
  const { trabalhos, pagamentos } = useAppData();
  const [data, setData] = useState(todayIso());
  const [valor, setValor] = useState("");

  const total = trabalhos.reduce((s, t) => s + totalDia(t), 0);
  const pago = pagamentos.reduce((s, p) => s + p.valor, 0);
  const pendente = total - pago;

  function adicionar() {
    const v = parseFloat(valor);
    if (!data || !v || v <= 0) {
      alert("Rellena la fecha y el valor recibido.");
      return;
    }
    pagamentosStore.save({ id: newId(), data, valor: v });
    setValor("");
  }

  function remover(id: string) {
    if (confirm("¿Eliminar este pago?")) pagamentosStore.remove(id);
  }

  return (
    <div className="min-h-dvh">
      <PageHeader title="Pagos" />
      <div className="mx-auto max-w-2xl px-4 py-5 space-y-4 pb-24">
        <div className="rounded-2xl bg-card border border-border p-5">
          <div className="text-lg text-muted-foreground">Aún por cobrar</div>
          <div className={`text-4xl font-black ${pendente > 0 ? "text-warning" : "text-success"}`}>
            {fmtEuro(pendente)}
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-5 space-y-3">
          <h2 className="text-xl font-bold">Registrar pago</h2>
          <label className="block">
            <span className="block text-lg font-semibold mb-1">Fecha</span>
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-xl min-h-14 focus:outline-none focus:border-primary"
            />
          </label>
          <label className="block">
            <span className="block text-lg font-semibold mb-1">Valor recibido (€)</span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              min="0"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              className="w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-xl min-h-14 focus:outline-none focus:border-primary"
            />
          </label>
          <button
            onClick={adicionar}
            className="w-full rounded-2xl bg-success text-success-foreground min-h-14 font-bold text-xl shadow-md"
          >
            Añadir pago
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold px-1">Pagos recibidos</h2>
          {pagamentos.length === 0 && (
            <div className="text-muted-foreground text-lg py-6 text-center">Ningún pago aún.</div>
          )}
          {pagamentos.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-2xl bg-card border border-border p-4">
              <div>
                <div className="text-lg font-bold">{fmtData(p.data)}</div>
                <div className="text-2xl font-black text-success">{fmtEuro(p.valor)}</div>
              </div>
              <button
                onClick={() => remover(p.id)}
                className="rounded-xl bg-destructive text-destructive-foreground p-3 min-h-12 min-w-12 flex items-center justify-center"
                aria-label="Eliminar pago"
              >
                <Trash2 className="size-6" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
