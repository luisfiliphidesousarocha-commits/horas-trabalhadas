import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { trabalhosStore, fmtEuro, newId, totalDia, totalHoras, type Trabalho } from "@/lib/storage";
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/novo")({
  validateSearch: (s: Record<string, unknown>) => ({ id: typeof s.id === "string" ? s.id : undefined }),
  component: NovoTrabalho,
});

function todayIso() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function NumInput({
  label,
  value,
  onChange,
  step = "0.01",
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  step?: string;
  suffix?: string;
}) {
  return (
    <label className="block">
      <span className="block text-lg font-semibold mb-1">{label}</span>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          step={step}
          min="0"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-xl min-h-14 focus:outline-none focus:border-primary"
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-lg">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}

function NovoTrabalho() {
  const { id } = useSearch({ from: "/novo" });
  const navigate = useNavigate();
  const existing = id ? trabalhosStore.get(id) : undefined;

  const [data, setData] = useState(existing?.data || todayIso());
  const [valorHora, setValorHora] = useState(existing ? String(existing.valorHora) : "");
  const [pessoas, setPessoas] = useState(existing ? String(existing.pessoas) : "1");
  const [horas, setHoras] = useState(existing ? String(existing.horas) : "");
  const [deslocamento, setDeslocamento] = useState(existing ? String(existing.deslocamento) : "0");
  const [produtos, setProdutos] = useState(existing ? String(existing.produtos) : "0");
  const [observacoes, setObservacoes] = useState(existing?.observacoes || "");

  const preview = useMemo<Trabalho>(
    () => ({
      id: existing?.id || "preview",
      data,
      valorHora: parseFloat(valorHora) || 0,
      pessoas: parseInt(pessoas) || 1,
      horas: parseFloat(horas) || 0,
      deslocamento: parseFloat(deslocamento) || 0,
      produtos: parseFloat(produtos) || 0,
      observacoes,
    }),
    [data, valorHora, pessoas, horas, deslocamento, produtos, observacoes, existing?.id],
  );

  useEffect(() => {
    document.title = existing ? "Editar Trabajo" : "Nuevo Trabajo";
  }, [existing]);

  function salvar() {
    if (!data || !valorHora || !horas) {
      alert("Rellena la fecha, el valor por hora y las horas trabajadas.");
      return;
    }
    trabalhosStore.save({ ...preview, id: existing?.id || newId() });
    navigate({ to: "/historico" });
  }

  function excluir() {
    if (!existing) return;
    if (confirm("¿Seguro que quieres eliminar este registro?")) {
      trabalhosStore.remove(existing.id);
      navigate({ to: "/historico" });
    }
  }

  return (
    <div className="min-h-dvh">
      <PageHeader title={existing ? "Editar Trabajo" : "Nuevo Trabajo"} />
      <div className="mx-auto max-w-2xl px-4 py-5 space-y-4 pb-32">
        <label className="block">
          <span className="block text-lg font-semibold mb-1">Fecha</span>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            className="w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-xl min-h-14 focus:outline-none focus:border-primary"
          />
        </label>

        <NumInput label="Valor por hora" value={valorHora} onChange={setValorHora} suffix="€" />
        <NumInput label="Cantidad de personas" value={pessoas} onChange={setPessoas} step="1" />
        <NumInput label="Horas trabajadas" value={horas} onChange={setHoras} />
        <NumInput label="Valor del desplazamiento" value={deslocamento} onChange={setDeslocamento} suffix="€" />
        <NumInput label="Valor de los productos" value={produtos} onChange={setProdutos} suffix="€" />

        <label className="block">
          <span className="block text-lg font-semibold mb-1">Observaciones (opcional)</span>
          <textarea
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            rows={3}
            className="w-full rounded-xl border-2 border-input bg-card px-4 py-3 text-lg focus:outline-none focus:border-primary"
          />
        </label>

        <div className="rounded-2xl bg-accent text-accent-foreground p-5 space-y-2">
          <div className="flex justify-between text-lg">
            <span>Total de las horas</span>
            <span className="font-bold">{fmtEuro(totalHoras(preview))}</span>
          </div>
          <div className="flex justify-between text-lg">
            <span>Desplazamiento</span>
            <span className="font-bold">{fmtEuro(preview.deslocamento)}</span>
          </div>
          <div className="flex justify-between text-lg">
            <span>Productos</span>
            <span className="font-bold">{fmtEuro(preview.produtos)}</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between text-2xl">
            <span className="font-bold">Total del día</span>
            <span className="font-black">{fmtEuro(totalDia(preview))}</span>
          </div>
        </div>

        <button
          onClick={salvar}
          className="w-full rounded-2xl bg-primary text-primary-foreground min-h-16 font-bold text-2xl shadow-md active:scale-[0.98]"
        >
          Guardar
        </button>

        {existing && (
          <button
            onClick={excluir}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-destructive text-destructive-foreground min-h-14 font-bold text-xl"
          >
            <Trash2 className="size-6" /> Eliminar
          </button>
        )}
      </div>
    </div>
  );
}
