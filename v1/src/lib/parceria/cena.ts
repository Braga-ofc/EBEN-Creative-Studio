// Cena presa do método (EBEN → BRAGA → EBEN), só no computador. O CSS prende cada passo no topo (position: sticky)
// e o passo seguinte sobe cobrindo o anterior. Aqui só medimos o quanto cada passo já foi coberto (--q, 0 a 1)
// para o anterior escurecer e recuar. Sem JS a cena continua funcionando, só sem o recuo.
export function iniciarCena() {
  const lista = document.querySelector<HTMLElement>(".pc-passos");
  if (!lista) return;
  const cena = lista.parentElement as HTMLElement;
  // A máquina só existe no computador (o celular a esconde): vem num pedaço de código à parte, que o celular nem baixa
  const maq = cena.querySelector<HTMLElement>(".pc-maquina");
  if (maq && matchMedia("(min-width: 900px)").matches) {
    import("./maquina").then(({ maquinaSvg, MAQUINA_CSS }) => { maq.innerHTML = maquinaSvg() + `<style>${MAQUINA_CSS}</style>`; });
  }
  const passos = [...lista.querySelectorAll<HTMLElement>(".pc-passo")];
  const raiz = document.documentElement;
  let quadro = 0;
  let visivel = false;
  const medir = () => {
    quadro = 0;
    const alto = innerHeight;
    const r = cena.getBoundingClientRect();
    cena.style.setProperty("--p", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - alto))).toFixed(4));
    passos.forEach((p, i) => {
      const prox = passos[i + 1];
      const q = prox ? Math.min(1, Math.max(0, 1 - prox.getBoundingClientRect().top / alto)) : 0;
      p.style.setProperty("--q", q.toFixed(3));
    });
  };
  const agendar = () => { if (visivel && !quadro && !raiz.hasAttribute("data-pc-pausa")) quadro = requestAnimationFrame(medir); };
  new IntersectionObserver((e) => { visivel = e[0].isIntersecting; agendar(); }, { rootMargin: "20% 0px" }).observe(lista);
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar, { passive: true });
}
