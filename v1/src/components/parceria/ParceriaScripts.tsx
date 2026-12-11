"use client";

import { useEffect } from "react";
import { iniciarCena } from "@/lib/parceria/cena";
import { iniciarEfeitos } from "@/lib/parceria/efeitos";
import { iniciarMarcaTexto } from "@/lib/parceria/marca-texto";
import { iniciarMetades } from "@/lib/parceria/metades";
import { iniciarOrcamento } from "@/lib/parceria/orcamento";
import { iniciarPalcos } from "@/lib/parceria/palco";
import { iniciarAbertura, iniciarPausa } from "@/lib/parceria/pausa";
import { iniciarSelos } from "@/lib/parceria/selos";

/**
 * Liga os efeitos da página /parceria (os mesmos arquivos do site da BRAGA, em lib/parceria).
 * Sem JavaScript a página continua inteira e legível: os efeitos só acrescentam movimento.
 */
export function ParceriaScripts() {
  useEffect(() => {
    iniciarPausa();
    iniciarAbertura();
    iniciarMetades();
    iniciarEfeitos();
    iniciarCena();
    iniciarSelos();
    iniciarPalcos();
    iniciarMarcaTexto();
    iniciarOrcamento();
  }, []);
  return null;
}
