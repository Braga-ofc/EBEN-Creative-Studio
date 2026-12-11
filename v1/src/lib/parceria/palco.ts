// Palcos presos (scroll cinematográfico): uma seção alta com um filho sticky. Aqui só medimos o progresso 0..1 da seção
// (--p) e o CSS decide o que aparece em cada ponto. Sem JS, --p não existe e o CSS mostra tudo (var(--p, 1)).
export function iniciarPalcos() {
  const raiz = document.documentElement;
  for (const el of document.querySelectorAll<HTMLElement>("[data-palco]")) {
    let quadro = 0;
    let visivel = false;
    const medir = () => {
      quadro = 0;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight))).toFixed(4));
    };
    const agendar = () => { if (visivel && !quadro && !raiz.hasAttribute("data-pc-pausa")) quadro = requestAnimationFrame(medir); };
    new IntersectionObserver((e) => { visivel = e[0].isIntersecting; agendar(); }, { rootMargin: "20% 0px" }).observe(el);
    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar, { passive: true });
    medir();
  }
}
