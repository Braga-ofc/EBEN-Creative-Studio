/*
  Detalhes vivos do resto da página, só no computador com mouse:
  - brilho que segue o mouse dentro de cada seção marcada com data-luz;
  - fio que acompanha o cursor (uma linha fina de pontos que se arrastam);
  - botão do WhatsApp (data-iman) que puxa o mouse quando ele chega perto.
  No celular o CSS troca isso por movimento de rolagem. Movimento reduzido ou modo leve (html[data-leve]) desligam tudo.
*/
const NS = "http://www.w3.org/2000/svg";
const PONTOS = 14;

export function iniciarEfeitos() {
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  if (!mouse.matches) return;
  const raiz = document.documentElement;
  // Desliga no modo leve e quando a pessoa aperta "Pausar animações"
  const ligado = () => !raiz.hasAttribute("data-leve") && !raiz.hasAttribute("data-pc-pausa");

  /* ---------- Brilho em cada seção ---------- */
  const secoes = [...document.querySelectorAll<HTMLElement>("[data-luz]")];
  let atual: HTMLElement | null = null;
  const luzDe = (s: HTMLElement) => s.querySelector<HTMLElement>(":scope > .pc-luz");

  /* ---------- Fio que acompanha o cursor ---------- */
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  Object.assign(svg.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "40", opacity: "0", transition: "opacity 400ms" });
  const linha = document.createElementNS(NS, "polyline");
  linha.setAttribute("fill", "none");
  linha.setAttribute("stroke", "#c6a36a");
  linha.setAttribute("stroke-width", "1.5");
  linha.setAttribute("stroke-linecap", "round");
  linha.setAttribute("stroke-linejoin", "round");
  linha.setAttribute("stroke-opacity", "0.7");
  svg.append(linha);
  document.body.append(svg);

  const alvo = { x: -100, y: -100 };
  const pts = Array.from({ length: PONTOS }, () => ({ x: -100, y: -100 }));
  let rodando = false;
  let parado = 0;

  function quadro() {
    let mexeu = false;
    let px = alvo.x, py = alvo.y;
    for (const p of pts) {
      const nx = p.x + (px - p.x) * 0.38;
      const ny = p.y + (py - p.y) * 0.38;
      if (Math.abs(nx - p.x) > 0.1 || Math.abs(ny - p.y) > 0.1) mexeu = true;
      p.x = nx; p.y = ny; px = nx; py = ny;
    }
    linha.setAttribute("points", pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "));
    rodando = mexeu;
    if (mexeu) requestAnimationFrame(quadro);
  }
  const acordar = () => { if (!rodando) { rodando = true; requestAnimationFrame(quadro); } };

  /* ---------- Botão que puxa o mouse ---------- */
  const imas = [...document.querySelectorAll<HTMLElement>("[data-iman]")];
  const ALCANCE = 110;

  let esperando = false;
  let mx = 0, my = 0;
  function aplicar() {
    esperando = false;
    if (!ligado()) return;
    // Brilho: a seção sob o cursor
    const s = secoes.find((el) => { const r = el.getBoundingClientRect(); return my >= r.top && my <= r.bottom; }) ?? null;
    if (s !== atual) {
      if (atual) luzDe(atual)?.removeAttribute("data-viva");
      atual = s;
    }
    if (s) {
      const r = s.getBoundingClientRect();
      const luz = luzDe(s);
      if (luz) { luz.style.transform = `translate3d(${mx - r.left}px, ${my - r.top}px, 0)`; luz.setAttribute("data-viva", ""); }
    }
    // Ímãs
    for (const b of imas) {
      const r = b.getBoundingClientRect();
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
      const perto = Math.hypot(dx - 0, dy - 0) < ALCANCE + r.width / 2;
      b.style.translate = perto ? `${(dx * 0.22).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px` : "";
    }
  }

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !ligado()) return;
    mx = e.clientX; my = e.clientY;
    alvo.x = mx; alvo.y = my;
    svg.style.opacity = "1";
    clearTimeout(parado);
    parado = window.setTimeout(() => { svg.style.opacity = "0"; }, 1800);
    acordar();
    if (!esperando) { esperando = true; requestAnimationFrame(aplicar); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    svg.style.opacity = "0";
    if (atual) luzDe(atual)?.removeAttribute("data-viva");
    atual = null;
    for (const b of imas) b.style.translate = "";
  });
}
