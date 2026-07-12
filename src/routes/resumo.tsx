import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { useAppData } from "@/hooks/useAppData";
import { fmtEuro, totalDia, totalHoras } from "@/lib/storage";

export const Route = createFileRoute("/resumo")({
  component: Resumo,
});

function Row({ label, value, big, tone }: { label: string; value: string; big?: boolean; tone?: string }) {
  return (
    <div className="flex justify-between items-center rounded-2xl bg-card border border-border p-5">
      <span className={`${big ? "text-xl" : "text-lg"} font-semibold`}>{label}</span>
      <span className={`${big ? "text-3xl font-black" : "text-2xl font-bold"} ${tone || ""}`}>{value}</span>
    </div>
  );
}

function Resumo() {
  const { trabalhos, pagamentos } = useAppData();
  const horas = trabalhos.reduce((s, t) => s + t.horas, 0);
  const ganhoHoras = trabalhos.reduce((s, t) => s + totalHoras(t), 0);
  const desloc = trabalhos.reduce((s, t) => s + t.deslocamento, 0);
  const prod = trabalhos.reduce((s, t) => s + t.produtos, 0);
  const total = trabalhos.reduce((s, t) => s + totalDia(t), 0);
  const pago = pagamentos.reduce((s, p) => s + p.valor, 0);
  const pendente = total - pago;

  return (
    <div className="min-h-dvh">
      <PageHeader title="Resumen" />
      <div className="mx-auto max-w-2xl px-4 py-5 space-y-3">
        <Row label="Horas trabajadas" value={`${horas} h`} />
        <Row label="Ganado con horas" value={fmtEuro(ganhoHoras)} />
        <Row label="Desplazamiento" value={fmtEuro(desloc)} />
        <Row label="Productos" value={fmtEuro(prod)} />
        <Row label="Total general" value={fmtEuro(total)} big tone="text-primary" />
        <Row label="Ya recibido" value={fmtEuro(pago)} tone="text-success" />
        <Row label="Pendiente" value={fmtEuro(pendente)} big tone={pendente > 0 ? "text-warning" : "text-success"} />
      </div>
    </div>
  );
}
