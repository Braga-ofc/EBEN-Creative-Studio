/*
  Orçamento de desempenho da /parceria (padrão BRAGA, o mesmo do movimento.ts do site-base):
  - seções fora da tela marcam data-fora (o CSS pausa as animações delas);
  - durante a rolagem o <html> ganha data-rolando (o CSS pausa as camadas grandes que andam sem parar);
  - mede os quadros enquanto a pessoa rola: mais de 30% lentos em 45 quadros liga data-leve="lento".
  O modo "fraco" (economia de dados, pouca memória ou poucos núcleos) já é marcado antes da primeira pintura, no <head>.
  Sem este script a página continua inteira e legível.
*/
export function iniciarOrcamento() {
  const raiz = document.documentElement;
  if (!("IntersectionObserver" in window)) return;

  const fora = new IntersectionObserver(
    (es) => { for (const e of es) (e.target as HTMLElement).toggleAttribute("data-fora", !e.isIntersecting); },
    { rootMargin: "15% 0px" },
  );
  document.querySelectorAll(".pc-secao, .pc-passo, .pc-faixa").forEach((el) => fora.observe(el));

  let rolando = false;
  let fim = 0;
  let total = 0;
  let lentos = 0;
  let ultimo = 0;
  const medir = !raiz.hasAttribute("data-leve");
  const quadro = (t: number) => {
    if (ultimo) { total++; if (t - ultimo > 50) lentos++; }
    ultimo = t;
    if (total >= 45) {
      if (lentos / total > 0.3) raiz.setAttribute("data-leve", "lento");
      return;
    }
    if (rolando) requestAnimationFrame(quadro); else ultimo = 0;
  };
  addEventListener("scroll", () => {
    if (!rolando) {
      rolando = true;
      raiz.setAttribute("data-rolando", "");
      if (medir && total < 45) requestAnimationFrame(quadro);
    }
    clearTimeout(fim);
    fim = window.setTimeout(() => { rolando = false; raiz.removeAttribute("data-rolando"); }, 180);
  }, { passive: true });
}
