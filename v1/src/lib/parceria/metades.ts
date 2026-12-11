/*
  As duas metades de "Como funciona". Computador: a metade sob o mouse cresce e mostra os serviços um a um
  (a outra recua e continua legível). Celular: empilhadas, o toque abre uma de cada vez.
  Com movimento reduzido, nada é escondido: o script não liga data-pronto e tudo fica aberto.
*/
export function iniciarMetades(raiz: ParentNode = document) {
  const caixa = raiz.querySelector<HTMLElement>("[data-metades]");
  if (!caixa) return;
  const metades = [...caixa.querySelectorAll<HTMLElement>(".pc-metade")];
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");

  function ativar(alvo: HTMLElement | null) {
    caixa!.toggleAttribute("data-alguma", !!alvo);
    for (const m of metades) {
      const ligada = m === alvo;
      m.toggleAttribute("data-on", ligada);
      m.querySelector("button")?.setAttribute("aria-expanded", String(ligada));
    }
  }

  for (const m of metades) {
    m.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && mouse.matches) ativar(m); });
    // Só teclado: no toque o foco chega antes do clique e o clique fechava o que o foco acabara de abrir (2 toques)
    m.addEventListener("focusin", (e) => { if ((e.target as HTMLElement).matches(":focus-visible")) ativar(m); });
    m.querySelector("button")?.addEventListener("click", () => ativar(m.hasAttribute("data-on") ? null : m));
  }
  caixa.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") ativar(null); });
  // Pausado: tudo aberto e parado (sem data-pronto), como antes de o script ligar
  const ligar = () => {
    if (document.documentElement.hasAttribute("data-pc-pausa")) { caixa.removeAttribute("data-pronto"); ativar(null); }
    else caixa.setAttribute("data-pronto", "");
  };
  document.addEventListener("pc-pausa", ligar);
  ligar();
}
