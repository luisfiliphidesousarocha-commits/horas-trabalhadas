import { createFileRoute, Link } from "@tanstack/react-router";
import { Briefcase, ClipboardList, Calculator, Wallet, FileDown } from "lucide-react";
import { BigButton } from "@/components/BigButton";
import { useAppData } from "@/hooks/useAppData";
import { fmtEuro, totalDia } from "@/lib/storage";
import { exportarPDF } from "@/lib/pdf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Control de Horas y Pagos" },
      { name: "description", content: "Aplicación simple para registrar horas trabajadas, calcular ganancias y controlar pagos." },
      { property: "og:title", content: "Control de Horas y Pagos" },
      { property: "og:description", content: "Aplicación simple para registrar horas trabajadas y controlar pagos." },
    ],
  }),
  component: Home,
});

function Home() {
  const { trabalhos, pagamentos } = useAppData();
  const totalGanho = trabalhos.reduce((s, t) => s + totalDia(t), 0);
  const totalPago = pagamentos.reduce((s, p) => s + p.valor, 0);
  const pendente = totalGanho - totalPago;

  return (
    <div className="min-h-dvh">
      <div className="mx-auto max-w-2xl px-4 py-6">
        <h1 className="text-3xl font-black text-center mb-2">Mi Trabajo</h1>
        <p className="text-center text-muted-foreground mb-6 text-lg">Control simple de horas y pagos</p>

        <div className="rounded-2xl bg-card border border-border p-5 mb-6 shadow-sm">
          <div className="text-lg text-muted-foreground">Por cobrar</div>
          <div className={`text-4xl font-black ${pendente > 0 ? "text-warning" : "text-success"}`}>
            {fmtEuro(pendente)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <BigButton to="/novo" icon={<Briefcase />} label="Nuevo Trabajo" tone="primary" />
          <BigButton to="/historico" icon={<ClipboardList />} label="Historial" tone="accent" />
          <BigButton to="/resumo" icon={<Calculator />} label="Resumen" tone="accent" />
          <BigButton to="/pagamentos" icon={<Wallet />} label="Pagos" tone="success" />
        </div>

        <button
          onClick={() => exportarPDF(trabalhos, pagamentos)}
          className="mt-6 w-full flex items-center justify-center gap-3 rounded-2xl bg-secondary text-secondary-foreground min-h-14 px-4 font-bold text-xl border border-border"
        >
          <FileDown className="size-6" />
          Exportar Informe PDF
        </button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Los datos se guardan en este dispositivo.
        </p>
      </div>
    </div>
  );
}
