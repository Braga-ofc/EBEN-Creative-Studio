import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageEvents } from "@/components/analytics/PageEvents";
import { Lockup } from "@/components/brand/Lockup";
import { DeveloperCredit } from "@/components/layout/DeveloperCredit";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Liquido, Onda } from "@/components/parceria/Fundo";
import { ParceriaCta } from "@/components/parceria/ParceriaCta";
import { ParceriaScripts } from "@/components/parceria/ParceriaScripts";
import { legalLinks } from "@/content/privacy";
import { parceria as p } from "@/content/parceria";
import { brand, navigation } from "@/content/site";
import { trackLink } from "@/lib/analytics";
import { absoluteUrl, hasTracking } from "@/lib/env";
import { whatsappLink } from "@/lib/whatsapp";
import { contact } from "@/content/site";
import "@/styles/iso.css";
import "@/styles/parceria.css";

const pageUrl = absoluteUrl("/parceria");

export const metadata: Metadata = {
  title: p.seo.titulo,
  description: p.seo.descricao,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: brand.locale,
    url: pageUrl,
    siteName: brand.name,
    title: p.seo.titulo,
    description: p.seo.descricao,
    // O openGraph desta página substitui o da raiz: a imagem de compartilhamento precisa ser repetida.
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: brand.name }],
  },
};

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), "utf8");
const aria = (svg: string) => svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ');

// Selos das agências: o da EBEN troca o vinho por currentColor (marfim sobre fundo vinho); o da BRAGA já tem as cores dela.
const selos = {
  braga: aria(read("src/assets/parceria/simbolo-braga.svg").replace(/<title>.*?<\/title>/, "")),
  eben: aria(read("public/brand/eben-logo.svg").replace(/fill="#8F0012"/i, 'fill="currentColor"')),
};

// Metáforas de "Como começa" (decoração, fora do texto lido)
const svgE = (cls: string, inner: string) =>
  `<svg class="pc-mt ${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${inner}</svg>`;
const metaforas = [
  svgE("pc-mt--conversa", '<path d="M8 10h32a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3Z"/><circle class="pc-mt-p" cx="17" cy="21" r="1.7"/><circle class="pc-mt-p" cx="24" cy="21" r="1.7"/><circle class="pc-mt-p" cx="31" cy="21" r="1.7"/>'),
  svgE("pc-mt--lupa", '<path d="M8 8h18M8 14h12M8 20h8" opacity=".5"/><g class="pc-mt-lupa"><circle cx="26" cy="26" r="10"/><path d="m33.5 33.5 9 9"/></g>'),
  svgE("pc-mt--proposta", '<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M16 14h16M16 20h16"/><path class="pc-mt-assina" pathLength="1" d="M15 33c3-7 5 3 8-3s5 3 9-2"/>'),
  svgE("pc-mt--ponte", '<path d="M3 30h42"/><path d="M9 30Q24 6 39 30"/><path d="M16 20v10M24 16v14M32 20v10"/><path class="pc-mt-onda" d="M4 38q4-3 8 0t8 0t8 0t8 0t8 0"/><circle class="pc-mt-passa" cx="6" cy="27.5" r="2"/>'),
];
const etiqueta = svgE("pc-mt--etiqueta", '<g class="pc-mt-balanco"><path d="M24 2v9"/><path d="M16 11h16l4 6v23a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V17Z"/><circle cx="24" cy="18" r="2.2"/><path d="M18 28h12M18 34h8"/></g>');
const ampulheta = svgE("pc-mt--ampulheta", '<g class="pc-mt-gira"><path d="M12 5h24M12 43h24"/><path d="M15 5c0 10 9 12 9 19s-9 9-9 19M33 5c0 10-9 12-9 19s9 9 9 19"/><path class="pc-mt-topo" d="M19 9h10l-5 11Z"/><path class="pc-mt-fio" d="M24 22v12"/><path class="pc-mt-base" d="M18 41h12l-6-10Z"/></g>');

// WhatsApp da EBEN (o site é dela): a mensagem diz de onde a pessoa veio, e o utm marca a origem.
const zapBraga = `${whatsappLink(p.bragaWhatsapp.numero, p.bragaWhatsapp.mensagem)}&utm_source=parceria&utm_medium=pagina&utm_campaign=braga`;
const zapEben = `${whatsappLink(contact.whatsapp.number, p.ebenWhatsapp.mensagem)}&utm_source=parceria&utm_medium=pagina&utm_campaign=eben`;

// Cada palavra do título entra sozinha (máscara que sobe); o texto continua sendo o aprovado
const pal = (t: string, de = 0) =>
  t.split(" ").map((w, i) => `<span class="pc-p" style="--w:${i + de}"><span>${w}</span></span>`).join(" ");
// Destaque de palavras: em cada mundo, o marca-texto dele. O texto não muda, só ganha o grifo.
const dest = (t: string, frases: readonly string[], mundo: "eben" | "braga" = "eben") =>
  frases.reduce((s, f) => s.replace(f, mundo === "braga" ? `<mark data-marca>${f}</mark>` : `<mark class="pc-eb">${f}</mark>`), t);
const sub = p.hero.sub
  .replace("BRAGA SYSTEMS", `<mark class="pc-gr pc-gr--braga">BRAGA SYSTEMS</mark>`)
  .replace("EBEN", `<mark class="pc-gr pc-gr--eben">EBEN</mark>`);
const [, titB] = p.hero.titulo.split(": ");
const icones: Record<string, string> = {
  marca: '<svg class="pc-ic pc-ic--ouro" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M24 4 44 24 24 44 4 24Z"/><circle pathLength="1" cx="24" cy="24" r="7"/></svg>',
  site: '<svg class="pc-ic pc-ic--ciano" viewBox="0 0 48 48" aria-hidden="true"><rect pathLength="1" x="4" y="8" width="40" height="32" rx="3"/><path pathLength="1" d="M4 18H44M10 13h.01M16 13h.01M12 26h14M12 32h24"/></svg>',
  conteudo: '<svg class="pc-ic pc-ic--ouro" viewBox="0 0 48 48" aria-hidden="true"><rect pathLength="1" x="7" y="4" width="34" height="40" rx="4"/><circle pathLength="1" cx="15" cy="14" r="4"/><path pathLength="1" d="M23 12h12M11 25h26v10H11ZM11 40h10"/></svg>',
};
const comIcone = (palavra: string, i: number, ic: string) =>
  `<span class="pc-ic-host">${pal(palavra, i)}${icones[ic]}</span>`;
const metodoTit = `<span class="pc-lin pc-lin--a">${comIcone("Marca,", 0, "marca")}</span> <span class="pc-lin pc-lin--b">${pal("depois", 1)} ${comIcone("site,", 2, "site")}</span> <span class="pc-lin pc-lin--c">${pal("depois", 3)} ${comIcone("conteúdo.", 4, "conteudo")}</span>`;
const gradiente = (id: string) =>
  `<defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#c6a36a"/><stop offset="1" stop-color="#35d5e8"/></linearGradient></defs><path pathLength="1" d="M3 9C55 3 120 13 237 5" stroke="url(#${id})"/>`;
const manchete = `<span class="pc-lin pc-lin--1">${comIcone("Marca,", 0, "marca")} ${comIcone("site", 1, "site")}</span> <span class="pc-lin pc-lin--2">${pal("e", 2)} ${comIcone("conteúdo:", 3, "conteudo")}</span> <span class="pc-nm"><span class="pc-nm__txt">${titB}</span><svg class="pc-nm__sub" viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true">${gradiente("pc-nm-g")}</svg></span>`;
const faixa = ["Marca", "Site", "Conteúdo"];
const fotos = ["/images/parceria/geovana-eben.webp", "/images/parceria/gustavo-braga.webp"];
const html = (value: string) => ({ __html: value });

const Zap = () => (
  <svg className="icone" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true" focusable="false">
    <path d="M4 4.5h16v11.5H11l-5 4v-4H4z M8 8.75h8 M8 11.75h5" />
  </svg>
);
const Externo = () => (
  <svg className="icone" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true" focusable="false">
    <path d="M8 6.5h9.5V16 M17.5 6.5L6.5 17.5" />
  </svg>
);
const Mais = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const Check = () => (
  <svg className="pc-beneficio__marca" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M4 12.5 9.5 18 20 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function ZapButton({ className, label, extra, agencia = "eben" }: { className: string; label: string; extra?: string; agencia?: "eben" | "braga" }) {
  return (
    <a
      className={`pc-botao pc-iman ${className}`}
      href={agencia === "braga" ? zapBraga : zapEben}
      target="_blank"
      rel="noopener noreferrer"
      data-iman
      data-origem="parceria"
      data-agencia={agencia}
      {...trackLink("whatsapp_click", "parceria")}
    >
      <Zap />
      <span>{label}</span>
      <span className="sr-only"> (abre o WhatsApp em uma nova aba){extra}</span>
    </a>
  );
}

const CTA_SECTIONS = ["parceria-topo", "fale"];

/** A página imersiva da parceria BRAGA SYSTEMS × EBEN. Texto e efeitos vêm do site da BRAGA (content/parceria.ts, lib/parceria, styles/parceria.css). */
export default function ParceriaPage() {
  return (
    <>
      {/* Antes da primeira pintura: lembra a escolha de pausar e marca o modo leve em celular fraco */}
      <script
        dangerouslySetInnerHTML={html(
          `try{var d=document.documentElement;if(localStorage.getItem("pc-pausa")==="1")d.setAttribute("data-pc-pausa","");var vis=false;try{vis=sessionStorage.getItem("pc-abertura")==="1"}catch(e){}if(vis||d.hasAttribute("data-pc-pausa")||location.hash){d.setAttribute("data-pc-visto","")}else{d.setAttribute("data-pc-abertura","");setTimeout(function(){d.removeAttribute("data-pc-abertura")},5500)}var n=navigator,c=n.connection||{};if(c.saveData||(n.deviceMemory||8)<=2||(n.hardwareConcurrency||8)<=2)d.setAttribute("data-leve","fraco")}catch(e){}`,
        )}
      />

      <a
        href="#conteudo"
        className="sr-only z-[80] bg-ivory px-4 py-3 font-semibold text-burgundy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>

      <header className="site-header sticky top-0 z-50 border-b border-ivory/15 bg-burgundy">
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link href="/" aria-label={`${brand.name}, voltar para a página inicial`} className="text-[13px] text-ivory sm:text-[15px]">
            <Lockup />
          </Link>
          <nav aria-label="Seções do site" className="hidden lg:block">
            <ul className="flex items-center gap-6 xl:gap-9">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className="type-small font-medium whitespace-nowrap text-mist decoration-gold transition-colors hover:text-ivory hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <span aria-current="page" className="type-small font-semibold whitespace-nowrap text-ivory underline decoration-gold">
                  Parceria
                </span>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <ParceriaCta href={zapEben} size="sm" className="hidden md:inline-flex" label={p.hero.botao} />
            <MobileMenu base="/" action={<ParceriaCta href={zapEben} className="w-full" label={p.hero.botao} />} />
          </div>
        </div>
      </header>

      <div className="pc-abertura" data-pc-abertura role="dialog" aria-label="Abertura da página">
        <svg viewBox="0 0 900 200" aria-hidden="true">
          <path className="pc-abertura__fio pc-abertura__fio--e" pathLength={1} d="M0 30 C200 30 250 170 450 100" />
          <path className="pc-abertura__fio pc-abertura__fio--b" pathLength={1} d="M900 170 C700 170 650 30 450 100" />
        </svg>
        <p className="pc-abertura__nome">BRAGA × EBEN</p>
        <button className="pc-abertura__pular" type="button" data-pc-pular>
          Pular abertura
        </button>
      </div>
      <button className="pc-pausa" type="button" aria-pressed="false" data-pc-pausa-btn>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="pc-pausa__pausar">Pausar animações</span>
        <span className="pc-pausa__tocar">Ligar animações</span>
      </button>

      <main id="conteudo" tabIndex={-1} className="pc overflow-x-clip outline-none" data-parceria>
        {/* 1. Primeira tela: mundo EBEN, vinho */}
        <section id="parceria-topo" data-section="parceria-topo" className="pc-secao pc-hero pc-eben-vinho" data-luz>
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          <div className="pc-cont">
            <p className="pc-rotulo pc-ld" style={{ "--d": 0 } as React.CSSProperties}>{p.hero.rotulo}</p>
            <h1 className="pc-h1 pc-h1--ld" aria-label={p.hero.titulo} dangerouslySetInnerHTML={html(manchete)} />
            <p className="pc-lead pc-ld" style={{ "--d": 5 } as React.CSSProperties} dangerouslySetInnerHTML={html(sub)} />
            <div className="pc-acao pc-ld" style={{ "--d": 6 } as React.CSSProperties}>
              <ZapButton className="" label={p.hero.botao} />
              <p className="pc-micro">{p.hero.micro}</p>
            </div>
            <ul className="pc-pessoas" role="list">
              {p.hero.pessoas.map((x, i) => (
                <li key={x.nome} className="pc-pessoa pc-ld" style={{ "--d": 8 + i } as React.CSSProperties}>
                  <Image className="pc-pessoa__foto" src={fotos[i]} alt={x.alt} width={144} height={180} sizes="72px" priority />
                  <span className="pc-pessoa__texto">
                    <strong className="pc-pessoa__nome">{x.nome}</strong>
                    <span className="pc-pessoa__funcao">{x.funcao}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Faixa: as três palavras do método, andando */}
        <div className="pc-faixa" aria-hidden="true">
          <div className="pc-faixa__trilho">
            {[0, 1, 2, 3].map((n) => faixa.map((t) => <span key={`${n}-${t}`}>{t}<i /></span>))}
          </div>
        </div>

        {/* 2. Abertura: marfim */}
        <section className="defer-render pc-secao pc-eben-marfim" id="abertura" data-section="parceria-abertura">
          <Onda de="braga" />
          <div className="pc-cont pc-estreita">
            {p.abertura.paragrafos.map((t, i) => (
              <p key={t} className="pc-corpo-grande pc-rev pc-rev--l" dangerouslySetInnerHTML={html(dest(t, [["em pedaços"], ["quem acaba coordenando tudo é você"]][i]))} />
            ))}
            <p className="pc-destaque pc-rev" dangerouslySetInnerHTML={html(dest(p.abertura.fecho, ["problema seu"]))} />
          </div>
        </section>

        {/* 3. Dor */}
        <section className="defer-render pc-secao pc-eben-areia" id="dor" data-section="parceria-dor">
          <Onda de="marfim" />
          <div className="pc-cont">
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.dor.titulo))} />
            <div className="pc-dores-palco">
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <ul className="pc-dores" role="list">
                {p.dor.itens.map((t, i) => (
                  <li key={t} className={`pc-dor pc-rev ${i % 2 ? "pc-rev--r" : "pc-rev--l"}`} style={{ "--i": i % 3 } as React.CSSProperties}>
                    <span className="pc-dor__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    <span dangerouslySetInnerHTML={html(dest(t, [["três vezes"], ["ninguém combinou"], ["material genérico"]].find((f) => t.includes(f[0])) ?? []))} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. A solução: EBEN, BRAGA, EBEN (marca, site, conteúdo) */}
        <section className="pc-solucao" id="metodo" data-section="parceria-metodo" aria-labelledby="pc-metodo-t">
          <div className="pc-secao pc-eben-vinho pc-solucao__topo" data-luz>
            <Onda de="areia" />
            <Liquido />
            <i className="pc-luz" aria-hidden="true" />
            <div className="pc-cont">
              <p className="pc-rotulo pc-rev">{p.solucao.rotulo}</p>
              <div className="pc-ms-cab">
                <h2 className="pc-ms" id="pc-metodo-t" aria-label={p.solucao.titulo} dangerouslySetInnerHTML={html(metodoTit)} />
                <p className="pc-ms-nota">
                  <span className="pc-ms-nota__txt">{p.solucao.lead}</span>
                  <svg className="pc-nm__sub" viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true" dangerouslySetInnerHTML={html(gradiente("pc-ms-g"))} />
                </p>
              </div>
            </div>
          </div>
          <div className="pc-cena">
            <div className="pc-maquina iso" aria-hidden="true" />
            <ol className="pc-passos" role="list">
              {p.solucao.passos.map((x, i) => (
                <li key={x.titulo} className={`pc-passo ${x.quem === "BRAGA" ? "pc-braga" : "pc-eben-vinho"}`} data-luz style={{ "--n": i } as React.CSSProperties}>
                  <span className="pc-trilho" aria-hidden="true"><i /><i /><i /></span>
                  {i > 0 && <Onda de={x.quem === "BRAGA" ? "vinho" : "braga"} />}
                  <Liquido />
                  <i className="pc-luz" aria-hidden="true" />
                  <div className="pc-cont pc-passo__grade">
                    <span className="pc-passo__n" aria-hidden="true">{i + 1}</span>
                    <div className="pc-passo__texto pc-rev">
                      <p className="pc-rotulo">{x.quem === "BRAGA" ? "BRAGA SYSTEMS" : "EBEN Creative Studio"}</p>
                      <h3 className="pc-h3">{x.titulo}</h3>
                      <p className="pc-corpo-grande" dangerouslySetInnerHTML={html(dest(x.texto, [["identidade visual"], ["sem refazer"], ["aparece no que você publica"]][i], x.quem === "BRAGA" ? "braga" : "eben"))} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="pc-secao pc-eben-marfim pc-solucao__fecho">
            <Onda de="vinho" />
            <div className="pc-cont pc-estreita">
              <p className="pc-destaque pc-rev" dangerouslySetInnerHTML={html(dest(p.solucao.fecho, ["você não precisa repetir tudo"]))} />
            </div>
          </div>
        </section>

        {/* 5. Benefícios */}
        <section className="defer-render pc-secao pc-eben-marfim" id="beneficios" data-section="parceria-beneficios">
          <div className="pc-cont">
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.beneficios.titulo))} />
            <ul className="pc-beneficios" role="list">
              {p.beneficios.itens.map((t, i) => (
                <li key={t} className={`pc-beneficio pc-rev ${i % 2 ? "pc-rev--r" : "pc-rev--l"}`} style={{ "--i": i % 3 } as React.CSSProperties}>
                  <Check />
                  <span dangerouslySetInnerHTML={html(dest(t, [["uma vez"], ["mesma cara"], [], [], ["só o que precisa"], ["Nada vai ao ar sem a sua aprovação"]][i]))} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Prova social: um cartão de cada mundo */}
        <section className="defer-render pc-secao pc-eben-areia" id="prova" data-section="parceria-prova">
          <Onda de="marfim" />
          <div className="pc-cont">
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.prova.titulo))} />
            <div className="pc-prova">
              <div className="pc-cartao pc-eben-vinho pc-rev pc-rev--l">
                <p className="pc-rotulo">{p.prova.eben.rotulo}</p>
                <ul className="pc-casos" role="list">
                  {p.prova.eben.casos.map((c) => (
                    <li key={c.nome} className="pc-caso">
                      <strong className="pc-caso__nome">{c.nome}, {c.papel}:</strong>{" "}
                      <span dangerouslySetInnerHTML={html(dest(c.texto, ["1,2 milhão", "507 mil visualizações"]))} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pc-cartao pc-braga pc-rev pc-rev--r">
                <p className="pc-rotulo">{p.prova.braga.rotulo}</p>
                <p className="pc-corpo-grande">{p.prova.braga.intro}</p>
                <figure className="pc-citacao">
                  <blockquote dangerouslySetInnerHTML={html(`“${dest(p.prova.braga.citacao, ["muito alinhado"], "braga")}”`)} />
                  <figcaption>{p.prova.braga.autor}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Como funciona: duas metades (computador) ou empilhadas (celular) */}
        <section className="defer-render pc-secao pc-metades-secao pc-braga" id="como-funciona" data-section="parceria-funciona" data-luz>
          <Onda de="areia" />
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          <div className="pc-cont">
            <p className="pc-rotulo pc-rev">{p.funciona.rotulo}</p>
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.funciona.titulo).replace("<span>entrega</span>", `<span>${dest("entrega", ["entrega"], "braga")}</span>`))} />
            <p className="pc-dica pc-rev">{p.funciona.metades.dica}</p>
            <div className="pc-metades pc-rev pc-rev--z" data-metades>
              {(["braga", "eben"] as const).map((lado) => {
                const m = p.funciona.metades[lado];
                return (
                  <div key={lado} className={`pc-metade ${lado === "braga" ? "pc-braga" : "pc-eben-vinho"}`} data-lado={lado}>
                    <button className="pc-metade__cab" type="button" aria-expanded="false" aria-controls={`pc-serv-${lado}`}>
                      <span className="pc-metade__nome">
                        <span className={`pc-selo pc-selo--${lado}`} dangerouslySetInnerHTML={html(selos[lado])} />
                        <span>{m.nome}</span>
                      </span>
                      <span className="pc-metade__resumo">{m.resumo}</span>
                      <svg className="pc-metade__mais" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                    <div className="pc-servicos-caixa" id={`pc-serv-${lado}`}>
                      <ul className="pc-servicos" role="list">
                        {m.servicos.map((s, i) => (
                          <li key={s.nome} className="pc-servico" style={{ "--i": i } as React.CSSProperties}>
                            <span className="pc-servico__nome">{s.nome}</span>
                            {"texto" in s && <span className="pc-servico__texto">{s.texto}</span>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="defer-render pc-secao pc-eben-marfim" id="como-comeca" data-section="parceria-comeca">
          <Onda de="braga" />
          <div className="pc-cont pc-comeca">
            <div>
              <h3 className="pc-h3 pc-rev">{p.funciona.comecaTitulo}</h3>
              <ol className="pc-etapas" role="list">
                {p.funciona.comeca.map((t, i) => (
                  <li key={t} className="pc-etapa pc-rev" style={{ "--i": i } as React.CSSProperties}>
                    <span className="pc-etapa__n" aria-hidden="true">{i + 1}</span>
                    <span>{t}</span>
                    <span className="pc-etapa__ico" aria-hidden="true" dangerouslySetInnerHTML={html(metaforas[i])} />
                  </li>
                ))}
              </ol>
            </div>
            <div className="pc-notas">
              <div className="pc-nota pc-rev pc-rev--z">
                <span className="pc-nota__ico" aria-hidden="true" dangerouslySetInnerHTML={html(etiqueta)} />
                <h3 className="pc-h3">{p.funciona.custa.titulo}</h3>
                <p>{p.funciona.custa.texto}</p>
              </div>
              <div className="pc-nota pc-rev pc-rev--z" style={{ "--i": 1 } as React.CSSProperties}>
                <span className="pc-nota__ico" aria-hidden="true" dangerouslySetInnerHTML={html(ampulheta)} />
                <h3 className="pc-h3">{p.funciona.seguir.titulo}</h3>
                <p>{p.funciona.seguir.texto}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Objeções */}
        <section className="defer-render pc-secao pc-eben-areia" id="objecoes" data-section="parceria-objecoes" data-luz>
          <Onda de="marfim" />
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          <div className="pc-cont pc-estreita">
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.objecoes.titulo))} />
            <div className="pc-lista-acordeao">
              {p.objecoes.itens.map((o, i) => (
                <details key={o.pergunta} className={`pc-det pc-rev ${i % 2 ? "pc-rev--r" : "pc-rev--l"}`} style={{ "--i": i } as React.CSSProperties}>
                  <summary>
                    <span className="pc-det__ico" aria-hidden="true">
                      <svg viewBox="0 0 48 48" focusable="false"><path className="pc-cn-poste" d="M6 43V19h9v24Z" /><circle className="pc-cn-luz" cx="10.5" cy="14" r="2.6" /><g className="pc-cn-braco"><path d="M13 21h31v7H13Z" /><path d="M22 21l-4 7M31 21l-4 7M40 21l-4 7" /></g></svg>
                    </span>
                    <span className="pc-det__q">{o.pergunta}</span>
                    <Mais />
                  </summary>
                  <div className="pc-det__r">
                    <p>{o.resposta}</p>
                    <svg className="pc-det__ok" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle pathLength={1} cx="24" cy="24" r="19" /><path pathLength={1} d="M14 25l7 7 14-15" /></svg>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Garantia e escassez */}
        <section className="pc-secao pc-eben-vinho" id="garantia" data-section="parceria-garantia" data-luz data-palco>
          <Onda de="areia" />
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          <div className="pc-cont pc-garantia">
            <header>
              <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.garantia.titulo))} />
              <p className="pc-corpo-grande pc-rev">{p.garantia.sub}</p>
            </header>
            <div>
              <ul className="pc-garantias" role="list">
                {p.garantia.itens.map((t, i) => (
                  <li key={t} className="pc-garantia__item pc-rev pc-rev--r" style={{ "--i": i % 3, "--k": i } as React.CSSProperties}>
                    <Check />
                    <span dangerouslySetInnerHTML={html(dest(t, t.startsWith("Nada") ? ["sem a sua aprovação"] : t.startsWith("Atendimento") ? ["sem atendente no meio"] : []))} />
                  </li>
                ))}
              </ul>
              <ul className="pc-escassez" role="list" style={{ "--k": p.garantia.itens.length + 1 } as React.CSSProperties}>
                {p.garantia.escassez.map((t) => (
                  <li key={t} className="pc-rev">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 10. Perguntas frequentes */}
        <section className="defer-render pc-secao pc-eben-marfim pc-faq" id="duvidas" data-section="parceria-duvidas" data-luz>
          <Onda de="vinho" />
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          {[1, 2, 3, 4].map((n) => (
            <span key={n} className={`pc-faq__balao pc-faq__balao--${n}`} aria-hidden="true">?</span>
          ))}
          <div className="pc-cont pc-estreita">
            <h2 className="pc-h2" dangerouslySetInnerHTML={html(pal(p.faq.titulo))} />
            <div className="pc-lista-acordeao">
              {p.faq.itens.map((o, i) => (
                <details key={o.pergunta} data-faq-question={o.pergunta} className={`pc-det pc-det--faq pc-rev ${i % 2 ? "pc-rev--r" : "pc-rev--l"}`} style={{ "--i": i } as React.CSSProperties}>
                  <summary>
                    <span className="pc-moeda" aria-hidden="true"><span className="pc-moeda__i"><span className="pc-moeda__f">?</span><span className="pc-moeda__v">✓</span></span></span>
                    <span className="pc-det__q">{o.pergunta}</span>
                    <Mais />
                  </summary>
                  <div className="pc-faq__r">
                    <span className="pc-faq__digita" aria-hidden="true"><i /><i /><i /></span>
                    <p className="pc-faq__bal">{o.resposta}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Fim: as duas marcas fundidas, fechando no botão do WhatsApp */}
        <section className="pc-secao pc-fundido" id="fale" data-section="parceria-final" data-luz>
          <Onda de="marfim" />
          <Liquido />
          <i className="pc-luz" aria-hidden="true" />
          <div className="pc-cont pc-estreita pc-fim">
            <h2 className="pc-h2 pc-h2--grande" dangerouslySetInnerHTML={html(pal(p.final.titulo).replace("<span>você.</span>", `<span>${dest("você.", ["você."])}</span>`))} />
            <p className="pc-lead pc-rev">{p.final.texto}</p>
            <div className="pc-botoes pc-rev">
              <ZapButton className="pc-botao--eben" label={p.final.botoes.eben} />
              <ZapButton className="pc-botao--braga" label={p.final.botoes.braga} agencia="braga" />
            </div>
            <p className="pc-micro pc-rev">{p.hero.micro}</p>
            <p className="pc-ps pc-rev">
              <strong>PS:</strong> <span dangerouslySetInnerHTML={html(dest(p.final.ps, ["sem compromisso"]))} />
            </p>
            <a className="pc-outra pc-rev" href={p.outraAgencia.href} target="_blank" rel="noopener noreferrer">
              {p.outraAgencia.texto}
              <Externo />
              <span className="sr-only"> (abre em uma nova aba)</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="overflow-x-clip border-t border-ivory/10 bg-charcoal">
        <div className="shell flex flex-col items-center gap-6 pt-8 pb-32 text-center md:flex-row md:justify-between md:pb-8 md:text-left">
          <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
            <p className="type-small text-ash">
              © 2026 {brand.name} · CNPJ {brand.cnpj}
            </p>
            <Link href="/privacidade" className="type-small text-ash underline decoration-gold/60 hover:text-ivory">
              {legalLinks.privacy}
            </Link>
            <Link href="/termos" className="type-small text-ash underline decoration-gold/60 hover:text-ivory">
              {legalLinks.terms}
            </Link>
            <a href={p.outraAgencia.href} target="_blank" rel="noopener noreferrer" className="type-small text-ash underline decoration-gold/60 hover:text-ivory">
              {p.outraAgencia.texto}
              <span className="sr-only"> (abre em uma nova aba)</span>
            </a>
          </div>
          <DeveloperCredit />
        </div>
      </footer>

      <MobileCtaBar sections={CTA_SECTIONS} action={<ParceriaCta href={zapEben} className="w-full" label={p.hero.botao} />} />
      {hasTracking ? <PageEvents /> : null}
      <ParceriaScripts />
    </>
  );
}
