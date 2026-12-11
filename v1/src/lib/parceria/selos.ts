// Selo de cada agência (na frente do nome em "O que cada uma entrega"): chega grande e bate quando a metade aparece, uma vez.
export function iniciarSelos() {
  const metades = [...document.querySelectorAll<HTMLElement>(".pc-metade")];
  if (!metades.length || !("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.selo = "bate";
        obs.unobserve(e.target);
      }
    },
    { threshold: 0.35 },
  );
  for (const m of metades) {
    m.dataset.selo = "espera";
    obs.observe(m);
  }
}
