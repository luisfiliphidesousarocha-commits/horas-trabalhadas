import { useEffect, useState } from "react";
import { trabalhosStore, pagamentosStore, type Trabalho, type Pagamento } from "@/lib/storage";

export function useAppData() {
  const [trabalhos, setTrabalhos] = useState<Trabalho[]>([]);
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([]);

  useEffect(() => {
    const refresh = () => {
      setTrabalhos(trabalhosStore.list());
      setPagamentos(pagamentosStore.list());
    };
    refresh();
    window.addEventListener("app-data-change", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("app-data-change", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return { trabalhos, pagamentos };
}
