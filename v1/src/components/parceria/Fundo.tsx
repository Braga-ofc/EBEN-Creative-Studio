/** Três manchas de cor que derivam devagar (só transform): o "líquido" do fundo. A cor vem do mundo da seção (--pc-luz). */
export function Liquido() {
  return (
    <div className="pc-liq" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

const d =
  "M0 26Q150 62 300 26" + "T600 26T900 26T1200 26T1500 26T1800 26T2100 26T2400 26T2700 26T3000 26T3300 26T3600 26V0H0Z";

/** Borda ondulada no topo de uma seção, na cor da seção de cima. Duas camadas andando em velocidades diferentes. */
export function Onda({ de }: { de: "vinho" | "marfim" | "areia" | "braga" }) {
  return (
    <div className={`pc-onda pc-onda--${de}`} aria-hidden="true">
      <svg className="pc-onda__a" viewBox="0 0 3600 60" preserveAspectRatio="none">
        <path d={d} />
      </svg>
      <svg className="pc-onda__b" viewBox="0 0 3600 60" preserveAspectRatio="none">
        <path d={d} />
      </svg>
    </div>
  );
}
