export type Trabalho = {
  id: string;
  data: string; // YYYY-MM-DD
  valorHora: number;
  pessoas: number;
  horas: number;
  deslocamento: number;
  produtos: number;
  observacoes: string;
};

export type Pagamento = {
  id: string;
  data: string;
  valor: number;
};

const KEY_T = "app_trabalhos";
const KEY_P = "app_pagamentos";

function read<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function write<T>(key: string, val: T[]) {
  localStorage.setItem(key, JSON.stringify(val));
  window.dispatchEvent(new Event("app-data-change"));
}

export const trabalhosStore = {
  list: () => read<Trabalho>(KEY_T).sort((a, b) => b.data.localeCompare(a.data)),
  get: (id: string) => read<Trabalho>(KEY_T).find((t) => t.id === id),
  save: (t: Trabalho) => {
    const all = read<Trabalho>(KEY_T);
    const idx = all.findIndex((x) => x.id === t.id);
    if (idx >= 0) all[idx] = t;
    else all.push(t);
    write(KEY_T, all);
  },
  remove: (id: string) => {
    write(KEY_T, read<Trabalho>(KEY_T).filter((t) => t.id !== id));
  },
};

export const pagamentosStore = {
  list: () => read<Pagamento>(KEY_P).sort((a, b) => b.data.localeCompare(a.data)),
  save: (p: Pagamento) => {
    const all = read<Pagamento>(KEY_P);
    const idx = all.findIndex((x) => x.id === p.id);
    if (idx >= 0) all[idx] = p;
    else all.push(p);
    write(KEY_P, all);
  },
  remove: (id: string) => {
    write(KEY_P, read<Pagamento>(KEY_P).filter((p) => p.id !== id));
  },
};

export function totalHoras(t: Trabalho) {
  return t.valorHora * t.horas;
}
export function totalDia(t: Trabalho) {
  return totalHoras(t) + t.deslocamento + t.produtos;
}

export function fmtEuro(n: number) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
}

export function fmtData(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
