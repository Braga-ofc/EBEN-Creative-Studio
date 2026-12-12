"use client";

import { useEffect } from "react";
import { iniciarOrcamento } from "@/lib/orcamento";

/** Liga o orçamento de desempenho (pausa fora da tela, modo leve) em todas as páginas. */
export function Orcamento() {
  useEffect(() => iniciarOrcamento(), []);
  return null;
}
