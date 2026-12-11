/*
  Botão "Pausar animações" e abertura de ~3 s da /parceria. A escolha de pausar fica no localStorage ("pc-pausa").
  Os efeitos ficam visíveis mesmo com movimento reduzido do sistema: quem manda é este botão (decisão do Gustavo, 10/12/2026).
  Avisa os outros scripts pelo evento "pc-pausa" no document.
*/
const raiz = () => document.documentElement;
const CHAVE = "pc-pausa";

export const pausado = () => raiz().hasAttribute("data-pc-pausa");

export function iniciarPausa() {
  const botao = document.querySelector<HTMLButtonElement>("[data-pc-pausa-btn]");
  if (!botao) return;
  const marcar = () => {
    botao.setAttribute("aria-pressed", String(pausado()));
    document.dispatchEvent(new Event("pc-pausa"));
  };
  botao.addEventListener("click", () => {
    raiz().toggleAttribute("data-pc-pausa");
    try { if (pausado()) localStorage.setItem(CHAVE, "1"); else localStorage.removeItem(CHAVE); } catch { /* sem armazenamento: vale só nesta visita */ }
    marcar();
  });
  marcar();
}

/** Abertura: dois fios se encontram. Uma vez por visita (sessionStorage), com "Pular" e Esc; não toca se estiver pausado ou com âncora. */
export function iniciarAbertura() {
  const caixa = document.querySelector<HTMLElement>("div[data-pc-abertura]");
  if (!caixa) return;
  let visto = false;
  try { visto = sessionStorage.getItem("pc-abertura") === "1"; } catch { /* segue sem guardar */ }
  if (visto || pausado() || location.hash) { caixa.hidden = true; raiz().removeAttribute("data-pc-abertura"); return; }
  caixa.hidden = false;
  raiz().setAttribute("data-pc-abertura", "");
  let fim = false;
  const sair = () => {
    if (fim) return;
    fim = true;
    try { sessionStorage.setItem("pc-abertura", "1"); } catch { /* idem */ }
    caixa.classList.add("is-saindo");
    raiz().removeAttribute("data-pc-abertura");
    // O nó pertence ao React: só se esconde, nunca se remove do DOM
    setTimeout(() => { caixa.hidden = true; }, 700);
    removeEventListener("keydown", tecla);
  };
  const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") sair(); };
  addEventListener("keydown", tecla);
  caixa.querySelector("[data-pc-pular]")?.addEventListener("click", sair);
  document.addEventListener("pc-pausa", () => { if (pausado()) sair(); });
  setTimeout(sair, 3000);
}
