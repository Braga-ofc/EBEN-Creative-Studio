// Máquina do método (EBEN → BRAGA → EBEN): uma bancada com três estações. Uma paleta com a peça de trabalho anda pelos trilhos:
// na 1 a prensa estampa a marca, na 2 a cabeça traça o site, na 3 o alimentador deposita o conteúdo. Desenho isométrico feito com o
// kit do /anatomy (src/lib/iso/iso-kit.ts). O movimento é todo CSS, ligado a --p (0 a 1, progresso da cena presa, em cena.ts).
import * as k from "./iso/iso-kit";

const W = 600;
const H = 380;
const PLATE = { x: -150, y: -56, w: 300, d: 112, r: 8 };
const PLATE_H = 12;
const FOOT_H = 5;
const ST = [-84, 0, 84]; // x de cada estação
const RAIL_Y = [-24, 19];
const BEAM_Z = 48;
const PALLET_TOP = 14;
const TRAVEL = ST[2] - ST[0];

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [ST[0], 0, BEAM_Z + 18], [ST[2], 0, BEAM_Z + 18]],
  W,
  H,
  { pad: 26, azimuth: 42 },
);
const at = (p: k.Point3) => k.iso(p, P);
const S = (paths: k.SolidPaths, style: Parameters<typeof k.solidSvg>[1]) => k.solidSvg(paths, style);
const L = (d: string, style?: Parameters<typeof k.lineSvg>[1]) => k.lineSvg(d, style);
const D = (pts: k.Flat[], style?: Parameters<typeof k.dotsSvg>[1]) => k.dotsSvg(pts, style);
// Deslocamento na tela (unidades do viewBox) de um passo no mundo
const vec = (v: k.Point3): [number, number] => {
  const a = at([0, 0, 0]);
  const b = at(v);
  return [+(b[0] - a[0]).toFixed(2), +(b[1] - a[1]).toFixed(2)];
};

function bancada() {
  const o: string[] = [`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`];
  const feet = k.corners(PLATE, 22).sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  for (const [x, y] of feet) {
    o.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
    o.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
  }
  o.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid" }));
  o.push(L(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
  const screws = k.corners(PLATE, 10);
  o.push(L(screws.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
  o.push(D(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  // régua na borda da frente, com marcas a cada 4 e uma maior a cada 5
  const strip = { x: -130, y: PLATE.y + PLATE.d - 15, w: 260, d: 7, r: 1 };
  o.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y + 0.8, 0.6, [2, 3.6], P);
  o.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "mid" }));
  o.push(D([at([strip.x + 2, strip.y + 3.5, 0.6]), at([strip.x + strip.w - 2, strip.y + 3.5, 0.6])], { size: 0.45 }));
  // plaqueta com três linhas, no canto de trás
  const tag = { x: 96, y: PLATE.y + 8, w: 38, d: 14, r: 1.5 };
  o.push(S(k.slabOf(tag, 0, 1.2, P, 3), { tone: "lo", crease: "none" }));
  for (const dy of [3.5, 7, 10.5]) o.push(L(k.lineOnTop([tag.x + 4, tag.y + dy], [tag.x + tag.w - 4 - dy, tag.y + dy], 1.2, P), { tone: "faint" }));
  return o.join("");
}

function trilhos() {
  const o: string[] = [];
  const from = ST[0] - 46;
  const to = ST[2] + 46;
  for (const y of RAIL_Y) {
    o.push(S(k.slabOf({ x: from, y, w: to - from, d: 5, r: 1 }, 0, 3, P, 3, 0.4), { tone: "mid" }));
    o.push(D([from + 8, (from + to) / 2, to - 8].map((x) => at([x, y + 2.5, 3])), { size: 0.4 }));
  }
  for (const x of [from - 5, to]) {
    o.push(S(k.slabOf({ x, y: -27, w: 5, d: 56, r: 1.2 }, 0, 7, P, 3, 0.5), { tone: "mid" }));
    o.push(D([at([x + 2.5, -20, 7]), at([x + 2.5, 22, 7])], { size: 0.45 }));
  }
  return o.join("");
}

// Pórtico de uma estação: pé, poste, e (mais tarde) a viga. Trás = y negativo.
function poste(x: number, y: number) {
  const o: string[] = [];
  o.push(S(k.slabOf({ x: x - 8, y: y - 8, w: 16, d: 16, r: 2 }, 0, 4, P, 4, 0.5), { tone: "mid" }));
  o.push(D(k.corners({ x: x - 8, y: y - 8, w: 16, d: 16, r: 2 }, 2.2).map(([a, b]) => at([a, b, 4])), { size: 0.4, tone: "lo" }));
  o.push(S(k.slabOf({ x: x - 4.5, y: y - 4.5, w: 9, d: 9, r: 1.5 }, 4, BEAM_Z - 4, P, 3, 0.5), { tone: "mid", crease: "none" }));
  o.push(L(k.planOutline({ x: x - 4.5, y: y - 4.5, w: 9, d: 9, r: 1.5 }, 30, P, 3), { tone: "faint" }));
  return o.join("");
}
const BACK_Y = -38;
const FRONT_Y = 38;

function paleta() {
  const o: string[] = [`<path class="iso-halo" d="${k.haloOf({ x: -30, y: -28, w: 60, d: 56, r: 3 }, 3, 0.1, P)}" style="filter:blur(4px)"/>`];
  // dois patins sobre os trilhos e a base da paleta
  for (const y of RAIL_Y) o.push(S(k.slabOf({ x: -26, y: y - 2.5, w: 52, d: 10, r: 1.5 }, 3, 4, P, 3, 0.4), { tone: "lo" }));
  o.push(S(k.slabOf({ x: -30, y: -28, w: 60, d: 56, r: 3 }, 7, 4, P, 5, 0.6), { tone: "mid" }));
  o.push(D([-24, -8, 8, 24].map((x) => at([x, 25, 11])), { size: 0.4, tone: "lo" }));
  // a peça de trabalho (a que se destaca)
  o.push(S(k.slabOf({ x: -24, y: -20, w: 48, d: 40, r: 2 }, 11, PALLET_TOP - 11, P, 4, 0.5), { tone: "hi", lit: true }));
  o.push(L(k.planOutline(k.insetPlan({ x: -24, y: -20, w: 48, d: 40, r: 2 }, 2.4), PALLET_TOP, P, 4), { tone: "faint" }));
  // puxador na frente
  o.push(S(k.cylinder(18, 31, 3, 7, 5, P, 20), { tone: "mid" }));
  o.push(L(k.knurl(18, 31, 3, 7, 12, 18, P), { tone: "lo" }));
  return o.join("");
}

// O que a peça ganha em cada estação (aparece por --p)
function marcaNaPeca() {
  const z = PALLET_TOP;
  const c = [-6, 0];
  const r = 9;
  const d = [[c[0], c[1] - r], [c[0] + r, c[1]], [c[0], c[1] + r], [c[0] - r, c[1]]];
  const dia = d.map((p, i) => k.lineOnTop(p as k.Plane, d[(i + 1) % 4] as k.Plane, z, P)).join("");
  return L(dia + k.ring(c[0], c[1], 3.4, z, P, 18), { tone: "lit" });
}
function janelaNaPeca() {
  const z = PALLET_TOP;
  const plan = { x: -20, y: -15, w: 40, d: 30, r: 1.5 };
  return (
    L(k.planOutline(plan, z, P, 3), { tone: "lit" }) +
    L(k.lineOnTop([plan.x, plan.y + 7], [plan.x + plan.w, plan.y + 7], z, P), { tone: "lit" }) +
    D([0, 1, 2].map((i) => at([plan.x + 5 + i * 4.5, plan.y + 3.5, z])), { size: 0.55, tone: "hi" })
  );
}
function cartoesNaPeca() {
  const o: string[] = [];
  [[-14, -10], [-2, -2], [10, 6]].forEach(([x, y]) => o.push(S(k.slabOf({ x, y, w: 14, d: 12, r: 1.5 }, PALLET_TOP, 3, P, 3, 0.4), { tone: "hi", crease: "lo" })));
  return o.join("");
}

// Cabeças das estações
const RAM_R = 6;
function prensa(x: number) {
  const o: string[] = [];
  o.push(S(k.cylinder(x, 0, RAM_R, 24, BEAM_Z - 24, P, 24), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(x, 0, 8.5, PALLET_TOP + 1.5, 8.5, P, 28, 0.6), { tone: "hi" }));
  o.push(L(k.ring(x, 0, 5, PALLET_TOP + 10, P, 24), { tone: "faint" }));
  return o.join("");
}
function cabecaSite(x: number) {
  const o: string[] = [];
  o.push(S(k.slabOf({ x: x - 7, y: -7, w: 14, d: 14, r: 2 }, BEAM_Z - 14, 14, P, 4, 0.5), { tone: "hi" }));
  o.push(S(k.cylinder(x, 0, 1.5, PALLET_TOP + 2.5, BEAM_Z - 14 - PALLET_TOP - 2.5, P, 16), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(x, 0, 2.6, PALLET_TOP + 0.8, 1.7, P, 16), { tone: "hi", lit: true }));
  return o.join("");
}
function alimentador(x: number) {
  const o: string[] = [];
  o.push(S(k.slabOf({ x: x - 10, y: -9, w: 20, d: 18, r: 2 }, BEAM_Z - 22, 22, P, 4, 0.6), { tone: "mid" }));
  // pilha de três cartões no funil
  [0, 1, 2].forEach((i) => o.push(S(k.slabOf({ x: x - 7, y: -6, w: 14, d: 12, r: 1.5 }, BEAM_Z - 21 + i * 2.2, 2, P, 3, 0.3), { tone: "hi", crease: "lo" })));
  o.push(L(k.planOutline({ x: x - 7, y: -6, w: 14, d: 12, r: 1.5 }, BEAM_Z - 22 + 0.01, P, 3), { tone: "faint" }));
  return o.join("");
}
function viga(x: number, n: number) {
  const o: string[] = [];
  o.push(S(k.slabOf({ x: x - 7, y: BACK_Y - 5, w: 14, d: FRONT_Y - BACK_Y + 10, r: 2 }, BEAM_Z, 8, P, 4, 0.6), { tone: "mid" }));
  o.push(L(k.lineOnTop([x, BACK_Y + 4], [x, FRONT_Y - 4], BEAM_Z + 8, P), { tone: "faint" }));
  // n pontos na viga: número da estação
  o.push(D(Array.from({ length: n }, (_, i) => at([x, -6 + i * 6 + (3 - n) * 3, BEAM_Z + 8])), { size: 0.6, tone: "hi" }));
  o.push(D([at([x, BACK_Y - 1, BEAM_Z + 8]), at([x, FRONT_Y + 1, BEAM_Z + 8])], { size: 0.45 }));
  return o.join("");
}
function cabecote(x: number, tipo: 0 | 1 | 2) {
  // caixa fixa sobre a viga que abriga a cabeça
  return S(k.cylinder(x, 0, 8, BEAM_Z + 8, 7, P, 28, 0.6), { tone: "mid" }) + (tipo === 0 ? L(k.knurl(x, 0, 8, BEAM_Z + 8, BEAM_Z + 15, 26, P), { tone: "lo" }) : "");
}

const [dxp, dyp] = vec([TRAVEL, 0, 0]);
const [x0, y0] = vec([ST[0], 0, 0]); // a paleta é desenhada na origem e começa na estação 1
const [, dyz] = vec([0, 0, 14]); // subida da prensa
const [sxy, syy] = vec([0, 14, 0]); // varredura da cabeça do site em y

export const MAQUINA_CSS = `
.pc-mq-paleta { transform: translate(calc(${x0}px + var(--p, 0) * ${dxp}px), calc(${y0}px + var(--p, 0) * ${dyp}px)); }
.pc-mq-marca { opacity: 1; }
.pc-mq-janela { opacity: clamp(0, calc((var(--p, 0) - 0.38) * 12), 1); }
.pc-mq-cartoes { opacity: clamp(0, calc((var(--p, 0) - 0.88) * 24), 1); }
.pc-mq-ram { transform: translate(0, calc(min(1, var(--p, 0) * 9) * ${dyz}px)); }
.pc-mq-cab2 { transform: translate(calc(clamp(-1, (var(--p, 0) - 0.5) * 9, 1) * ${sxy}px), calc(clamp(-1, (var(--p, 0) - 0.5) * 9, 1) * ${syy}px)); }
.pc-mq-card { transform: translate(0, calc(max(0, 1 - abs(var(--p, 0) - 1) * 12) * ${(dyz * 0.2).toFixed(2)}px)); }
`;

const alvo = (x: number) => x; // estações em x
export function maquinaSvg() {
  const body = [
    bancada(),
    trilhos(),
    // postos de trás (y negativo) ficam atrás da paleta
    ...ST.map((x) => poste(x, BACK_Y)),
    `<g class="pc-mq-paleta">${paleta()}<g class="pc-mq-marca">${marcaNaPeca()}</g><g class="pc-mq-janela">${janelaNaPeca()}</g><g class="pc-mq-cartoes">${cartoesNaPeca()}</g></g>`,
    // postos da frente
    ...ST.map((x) => poste(x, FRONT_Y)),
    // vigas e cabeças
    `<g class="pc-mq-ram">${prensa(alvo(ST[0]))}</g>`,
    viga(ST[0], 1),
    cabecote(ST[0], 0),
    `<g class="pc-mq-cab2">${cabecaSite(ST[1])}</g>`,
    viga(ST[1], 2),
    cabecote(ST[1], 1),
    `<g class="pc-mq-card">${alimentador(ST[2])}</g>`,
    viga(ST[2], 3),
    cabecote(ST[2], 2),
  ];
  return k.figureSvg({
    width: W,
    height: H,
    label:
      "Uma bancada com três estações. Uma paleta com a peça de trabalho anda pelos trilhos. Na primeira estação, uma prensa estampa a marca. Na segunda, uma cabeça traça a janela do site. Na terceira, um alimentador deposita os cartões de conteúdo.",
    body,
    className: "pc-mq-svg",
  });
}
