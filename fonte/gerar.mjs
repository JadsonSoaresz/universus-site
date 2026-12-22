/**
 * Gera as páginas HTML estáticas do site UniverSUS em ../ (pasta site/).
 * Uso: node fonte/gerar.mjs   (a partir da pasta site/)
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "./conteudo.mjs";

const SAIDA = join(dirname(fileURLToPath(import.meta.url)), "..");

/* ---------- utilidades ---------- */
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const map = (arr, fn) => arr.map(fn).join("");
const pad = (n) => String(n).padStart(2, "0");

const rotas = {
  inicio: "index.html",
  sobre: "sobre.html",
  solucoes: "solucoes.html",
  solucao: (slug) => `solucao-${slug}.html`,
  segmentos: "segmentos.html",
  contato: "contato.html",
};
const linkDemo = (params = {}) => {
  const q = new URLSearchParams(params).toString();
  return `${rotas.contato}${q ? `?${q}` : ""}#formulario-demonstracao`;
};

/* ---------- ícones (traçado no estilo Lucide, ISC) ---------- */
const ICONES = {
  "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  "user-round": '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
  "house": '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "stethoscope": '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  "building-2": '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  "map-pinned": '<path d="M18 8c0 4.5-6 9-6 9s-6-4.5-6-9a6 6 0 0 1 12 0"/><circle cx="12" cy="8" r="2"/><path d="M8.8 14H5a1 1 0 0 0-.9.7l-2 6c0 .1-.1.2-.1.3 0 .6.4 1 1 1h18c.6 0 1-.4 1-1 0-.1 0-.2-.1-.3l-2-6a1 1 0 0 0-.9-.7h-3.8"/>',
  "chart": '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.6 8.6a.5.5 0 0 1-.7 0L9.4 8.4a.5.5 0 0 0-.7 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  "heart-handshake": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/>',
  "map": '<path d="M14.1 5.55a2 2 0 0 0 1.8 0l3.65-1.83A1 1 0 0 1 21 4.62v12.76a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.65 1.83A1 1 0 0 1 3 19.38V6.62a1 1 0 0 1 .55-.9L8.1 3.45a2 2 0 0 1 1.8 0z"/><path d="M15 5.76v15"/><path d="M9 3.24v15"/>',
  "workflow": '<rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/>',
  "activity": '<path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  "history": '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
  "book-open-check": '<path d="M12 21V7"/><path d="m16 12 2 2 4-4"/><path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3"/>',
  "layers": '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  "smartphone": '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  "route": '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-down": '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "circle-check": '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  "info": '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  "menu": '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "grid": '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  "message": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  "calendar": '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "presentation": '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
};
const icone = (nome, tam = 24, cls = "") =>
  `<svg class="icone ${cls}" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONES[nome]}</svg>`;

/** Marcador próprio: o quadrado verde com cruz da logo. */
const cruz = (cls = "") =>
  `<svg class="cruz ${cls}" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect width="16" height="16" rx="3" fill="#00a651"/><path d="M6.5 3.5h3v3h3v3h-3v3h-3v-3h-3v-3h3z" fill="#fff"/></svg>`;

/* ---------- blocos reutilizáveis ---------- */
const logo = (variante = "branco", cls = "") =>
  `<img class="logo ${cls}" src="assets/logo-${variante}.png" width="1262" height="226" alt="UniverSUS">`;

const sobretitulo = (t) => `<p class="sobretitulo">${cruz()}${esc(t)}</p>`;
const marcadores = (itens, cls = "") =>
  `<ul class="marcadores ${cls}">${map(itens, (m) => `<li>${esc(m)}</li>`)}</ul>`;
const botao = (href, texto, variante = "primario", extra = "", ic = "") =>
  `<a class="botao botao--${variante}" href="${esc(href)}"${extra}><span>${esc(texto)}</span>${ic ? icone(ic, 18) : ""}</a>`;
const rev = (i = 0) => ` data-revelar style="--i:${i}"`;

/** Textura de curvas de nível (motivo visual do território). */
function curvasDeNivel({ cx = 250, cy = 230, n = 11, passo = 24, sx = 1.15, sy = 0.9, semente = 0 } = {}) {
  let d = "";
  for (let i = 1; i <= n; i++) {
    const r = i * passo;
    const pts = [];
    for (let a = 0; a <= 360; a += 12) {
      const rad = (a * Math.PI) / 180;
      const ond = 1 + 0.12 * Math.sin(rad * 3 + i * 0.7 + semente) + 0.07 * Math.cos(rad * 5 - i + semente);
      pts.push(`${(cx + Math.cos(rad) * r * ond * sx).toFixed(1)} ${(cy + Math.sin(rad) * r * ond * sy).toFixed(1)}`);
    }
    d += `<path d="M${pts.join(" L")}Z"/>`;
  }
  return d;
}

function texturaFundo(cls = "") {
  return `<svg class="textura ${cls}" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <g class="textura__a">${curvasDeNivel({ cx: 620, cy: 140, n: 14, passo: 34, semente: 1 })}</g>
    <g class="textura__b">${curvasDeNivel({ cx: 120, cy: 560, n: 10, passo: 30, semente: 3 })}</g>
  </svg>`;
}

function cabecalho(ativo) {
  const itens = [
    ["sobre", rotas.sobre, "Sobre"],
    ["solucoes", rotas.solucoes, "Soluções"],
    ["segmentos", rotas.segmentos, "Segmentos"],
    ["contato", rotas.contato, "Contato"],
  ];
  const links = map(
    itens,
    ([id, href, t]) => `<li><a href="${href}"${ativo === id ? ' aria-current="page"' : ""}>${t}</a></li>`,
  );
  return `
<a class="pular" href="#conteudo">Ir para o conteúdo principal</a>
<div class="progresso" aria-hidden="true"><span data-progresso></span></div>
<header class="cabecalho" data-cabecalho>
  <div class="container cabecalho__barra">
    <a class="cabecalho__marca" href="${rotas.inicio}" aria-label="UniverSUS, página inicial">${logo("branco")}</a>
    <nav class="nav" aria-label="Principal"><ul class="nav__lista">${links}</ul></nav>
    ${botao(linkDemo(), C.ctaDemonstracao, "verde", ' data-cta-cabecalho=""')}
    <button class="nav__alternar" type="button" aria-expanded="false" aria-controls="menu-movel">
      <span class="nav__abrir">${icone("menu")}<span class="sr">Abrir menu</span></span>
      <span class="nav__fechar">${icone("x")}<span class="sr">Fechar menu</span></span>
    </button>
  </div>
  <div class="menu-movel" id="menu-movel" hidden>
    <nav class="container" aria-label="Principal (móvel)">
      <ul>${links}</ul>
      ${botao(linkDemo(), C.ctaDemonstracao, "verde")}
    </nav>
  </div>
</header>`;
}

function rodape() {
  const col = (titulo, links) => `
      <nav class="rodape__coluna" aria-label="${esc(titulo)}">
        <h2>${esc(titulo)}</h2>
        <ul>${map(links, ([h, t]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`)}</ul>
      </nav>`;
  return `
<footer class="rodape">
  ${texturaFundo("textura--rodape")}
  <div class="container rodape__topo">
    <p class="rodape__frase">${esc(C.marca.slogan)}</p>
    ${botao(linkDemo(), C.ctaDemonstracao, "verde", "", "arrow-right")}
  </div>
  <div class="container rodape__grade">
    <div>
      <a class="rodape__marca" href="${rotas.inicio}" aria-label="UniverSUS, página inicial">${logo("branco")}</a>
      <p class="rodape__desc">${esc(C.rodape.descricao)}</p>
    </div>
    ${col("Soluções", C.solucoes.map((s) => [rotas.solucao(s.slug), s.nome]))}
    ${col("Conheça o UniverSUS", [[rotas.sobre, "Sobre o UniverSUS"], [rotas.segmentos, "Segmentos de atuação"], [rotas.solucoes, "Todas as soluções"]])}
    ${col("Relacionamento", [[rotas.contato, "Fale conosco"], [linkDemo(), C.ctaDemonstracao]])}
  </div>
  <div class="rodape__base">
    <div class="container rodape__base-grade">
      <div class="rodape__legal">
        <p class="forte">© <span data-ano></span> UniverSUS. Todos os direitos reservados.</p>
        <p>${esc(C.desenvolvedora.razaoSocial)}; CNPJ: ${esc(C.desenvolvedora.cnpj)}</p>
        <p>${esc(C.desenvolvedora.endereco)}; ${esc(C.desenvolvedora.cidadeUfCep)}</p>
      </div>
      <div class="rodape__code">
        <span>${esc(C.rodape.desenvolvidoPor)}</span>
        <img src="assets/code-colorido.svg" alt="${esc(C.rodape.altCode)}" height="64">
      </div>
    </div>
  </div>
</footer>`;
}

function pagina({ arquivo, titulo, descricao, ativo, corpo }) {
  const t = titulo ? `${titulo} | ${C.seo.sufixo}` : C.seo.tituloPadrao;
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(descricao || C.seo.descricaoPadrao)}">
<meta name="theme-color" content="#01262e">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="UniverSUS">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(descricao || C.seo.descricaoPadrao)}">
<meta property="og:image" content="assets/logo-universus.png">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="estilo.css">
<script>document.documentElement.classList.add("js")</script>
<script src="app.js" defer></script>
</head>
<body>
${cabecalho(ativo)}
<main id="conteudo" tabindex="-1">
${corpo}
</main>
${rodape()}
</body>
</html>
`;
  writeFileSync(join(SAIDA, arquivo), html, "utf8");
  console.log("✓", arquivo);
}

/** Composição flutuante: logo sem fundo no centro, anéis em órbita e ícones relacionados à página. */
function orbita(icones = ["users", "house", "map-pinned", "chart"]) {
  const nos = map(
    icones.slice(0, 4),
    (ic, i) => `<span class="orbita__no orbita__no--${i + 1}"><span class="orbita__no-dentro">${icone(ic, 22)}</span></span>`,
  );
  return `
<div class="orbita" aria-hidden="true"${rev(2)}>
  <span class="orbita__brilho"></span>
  <span class="orbita__anel orbita__anel--1"></span>
  <span class="orbita__anel orbita__anel--2"></span>
  <span class="orbita__anel orbita__anel--3"></span>
  <div class="orbita__giro">${nos}</div>
  <div class="orbita__logo"><img src="assets/logo-branco.png" width="1262" height="226" alt=""></div>
  ${cruz("orbita__cruz orbita__cruz--a")}${cruz("orbita__cruz orbita__cruz--b")}${cruz("orbita__cruz orbita__cruz--c")}
</div>`;
}

function cabecalhoPagina({ sob, titulo, texto, extra = "", antes = "", icones }) {
  return `
<section class="cab-pagina escuro holofote" data-holofote>
  ${texturaFundo()}
  <div class="container cab-pagina__grade">
    <div class="cab-pagina__conteudo">
      ${antes}
      <div${rev(0)}>${sobretitulo(sob)}</div>
      <h1${rev(1)}>${esc(titulo)}</h1>
      ${texto ? `<p class="lead"${rev(2)}>${esc(texto)}</p>` : ""}
      ${extra}
    </div>
    ${orbita(icones)}
  </div>
</section>`;
}

/* ---------- hero: mapa vivo do território (ilustração abstrata, sem dados reais) ---------- */
function mapaVivo() {
  const pontos = [
    [150, 120], [262, 182], [380, 80], [395, 262], [120, 330], [300, 390], [440, 380],
  ];
  const rota = "M120 330 C 160 270, 200 240, 262 182 S 360 120, 380 80";
  const rota2 = "M262 182 C 320 210, 360 240, 395 262 S 430 340, 440 380";
  return `
<div class="mapa" data-mapa>
  <svg class="mapa__svg" viewBox="0 0 500 460" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="mapa-brilho" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#0a7383"/><stop offset="1" stop-color="#01262e"/></radialGradient>
      <linearGradient id="mapa-area" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00a651" stop-opacity=".55"/><stop offset="1" stop-color="#00a651" stop-opacity=".08"/></linearGradient>
      <clipPath id="mapa-clip"><rect width="500" height="460" rx="32"/></clipPath>
    </defs>
    <g clip-path="url(#mapa-clip)">
      <rect width="500" height="460" fill="url(#mapa-brilho)"/>
      <g class="mapa__curvas">${curvasDeNivel()}</g>
      <g class="mapa__curvas mapa__curvas--2">${curvasDeNivel({ cx: 420, cy: 400, n: 7, passo: 26, semente: 2 })}</g>
      <path class="mapa__area" d="M220 0 L300 40 L330 170 L300 300 L235 330 L190 220 Z"/>
      <g class="mapa__limites">
        <path d="M0 300 L190 220 L235 330 L210 460"/><path d="M330 170 L500 120"/><path d="M300 300 L420 460"/><path d="M90 0 L190 220"/>
      </g>
      <path class="mapa__rota" d="${rota}"/>
      <path class="mapa__rota mapa__rota--2" d="${rota2}"/>
      <circle class="mapa__viajante" r="5"><animateMotion dur="7s" repeatCount="indefinite" path="${rota}"/></circle>
      <circle class="mapa__viajante" r="4"><animateMotion dur="9s" begin="2s" repeatCount="indefinite" path="${rota2}"/></circle>
      ${map(pontos, ([x, y], i) => `<g class="mapa__ponto" style="--d:${(i * 0.6).toFixed(1)}s"><circle class="mapa__onda" cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="${i === 1 ? 7 : 4.5}"/></g>`)}
      <rect class="mapa__varredura" x="-40" y="0" width="40" height="460"/>
    </g>
  </svg>
  <div class="mapa__chip mapa__chip--a">${icone("users", 18)}<span>Famílias</span></div>
  <div class="mapa__chip mapa__chip--b">${icone("map-pinned", 18)}<span>Territórios</span></div>
  <div class="mapa__chip mapa__chip--c">${icone("route", 18)}<span>Roteirização</span></div>
  <div class="mapa__chip mapa__chip--d">${icone("chart", 18)}<span>Indicadores</span></div>
</div>`;
}

/* ---------- seções ---------- */
function faixaPalavras() {
  const palavras = [
    ...C.hero.marcadores, "Cidadãos", "Famílias", "Domicílios", "Profissionais", "Instituições", "Territórios",
    "Indicadores", "Promoção da saúde",
  ];
  const linha = map(palavras, (p) => `<li>${cruz()}<span>${esc(p)}</span></li>`);
  return `
<section class="faixa" aria-label="Dimensões do UniverSUS">
  <div class="faixa__trilho">
    <ul class="faixa__lista">${linha}</ul>
    <ul class="faixa__lista" aria-hidden="true">${linha}</ul>
  </div>
</section>`;
}

function secaoPilares() {
  const p = C.propostaDeValor;
  return `
<section class="secao claro" aria-labelledby="pilares-t">
  <div class="container">
    <div class="intro intro--lado">
      <div${rev(0)}>
        ${sobretitulo(p.sobretitulo)}
        <h2 id="pilares-t">${esc(p.titulo)}</h2>
      </div>
      <p${rev(1)}>${esc(p.descricao)}</p>
    </div>
    <ul class="pilares">
      ${map(p.pilares, (x, i) => `
      <li class="pilar" data-inclinar${rev(i)}>
        <span class="pilar__num" aria-hidden="true">${pad(i + 1)}</span>
        <span class="pilar__icone">${icone(x.icone, 28)}</span>
        <h3>${esc(x.titulo)}</h3>
        <p>${esc(x.texto)}</p>
      </li>`)}
    </ul>
  </div>
</section>`;
}

function secaoEcossistema() {
  const e = C.ecossistema;
  const n = e.dimensoes.length;
  const pos = (i, r) => {
    const ang = (i / n) * 2 * Math.PI - Math.PI / 2;
    return [200 + Math.cos(ang) * r, 200 + Math.sin(ang) * r];
  };
  const botoes = map(e.dimensoes, (d, i) => {
    const [x, y] = pos(i, 160);
    return `<li style="--x:${(x / 4).toFixed(2)}%;--y:${(y / 4).toFixed(2)}%;--i:${i}">
      <button type="button" class="dimensao" aria-pressed="false" data-dimensao="${d.id}" data-titulo="${esc(d.nome)}" data-texto="${esc(d.descricao)}">
        <span class="dimensao__icone">${icone(d.icone, 22)}</span><span class="dimensao__nome">${esc(d.nome)}</span>
      </button></li>`;
  });
  const raios = map(e.dimensoes, (_, i) => {
    const [x, y] = pos(i, 160);
    return `<line data-raio="${i}" x1="200" y1="200" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
  });
  const pulsos = map(e.dimensoes, (_, i) => {
    const [x, y] = pos(i, 160);
    return `<circle r="3.5"><animateMotion dur="3.2s" begin="${(i * 0.4).toFixed(1)}s" repeatCount="indefinite" path="M${x.toFixed(1)} ${y.toFixed(1)} L200 200"/></circle>`;
  });
  return `
<section class="secao escuro holofote" aria-labelledby="eco-t" data-holofote>
  ${texturaFundo()}
  <div class="container">
    <div class="intro">
      <div${rev(0)}>${sobretitulo(e.sobretitulo)}</div>
      <h2 id="eco-t"${rev(1)}>${esc(e.titulo)}</h2>
      <p${rev(2)}>${esc(e.texto)}</p>
      <p class="destaque"${rev(3)}>${icone("arrow-down", 18)} ${esc(e.instrucao)}</p>
    </div>
    <div class="eco" data-ecossistema>
      <div class="eco__roda"${rev(1)}>
        <svg class="eco__fundo" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
          <circle class="eco__anel eco__anel--externo" cx="200" cy="200" r="190"/>
          <circle class="eco__anel eco__anel--medio" cx="200" cy="200" r="160"/>
          <circle class="eco__anel eco__anel--interno" cx="200" cy="200" r="105"/>
          <g class="eco__raios">${raios}</g>
          <g class="eco__pulsos">${pulsos}</g>
        </svg>
        <div class="eco__centro"><span class="eco__halo"></span><span class="eco__halo eco__halo--2"></span>${logo("petroleo")}</div>
        <ul class="eco__lista">${botoes}</ul>
      </div>
      <div class="eco__lado"${rev(2)}>
        <div class="eco__painel" aria-live="polite" data-painel>
          <p class="eco__rotulo" data-painel-rotulo>Visão geral</p>
          <h3 data-painel-titulo>${esc(e.visaoGeral.titulo)}</h3>
          <p data-painel-texto>${esc(e.visaoGeral.texto)}</p>
        </div>
        <button type="button" class="botao botao--vidro eco__retorno" aria-pressed="true" data-retorno data-titulo="${esc(e.visaoGeral.titulo)}" data-texto="${esc(e.visaoGeral.texto)}">${icone("grid", 18)} <span>${esc(e.controleRetorno)}</span></button>
        <p class="nota">${esc(e.legenda)}</p>
        <p class="nota">${esc(e.notaConceitual)}</p>
      </div>
    </div>
  </div>
</section>`;
}

function fluxoValor(escuro = true) {
  const f = C.ecossistema.fluxo;
  return `
<div class="fluxo${escuro ? "" : " fluxo--claro"}" data-fluxo>
  <h3${rev(0)}>${esc(f.titulo)}</h3>
  <p class="fluxo__desc"${rev(1)}>${esc(f.descricao)}</p>
  <ol class="fluxo__etapas">
    ${map(f.etapas, (et, i) => `<li${rev(i)}><span class="fluxo__num" aria-hidden="true">${i + 1}</span><div><strong>${esc(et.titulo)}</strong><span>${esc(et.detalhe)}</span></div></li>`)}
  </ol>
  <p class="nota">${icone("repeat", 16)} Após a etapa 6, o ciclo recomeça na etapa 1, com o conhecimento atualizado da população.</p>
</div>`;
}

function explorador(nivelTitulo = "h3") {
  const abas = map(C.solucoes, (s, i) => `
      <button type="button" role="tab" class="aba" id="aba-${s.slug}" aria-controls="painel-${s.slug}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
        <span class="aba__icone">${icone(s.icone, 22)}</span>
        <span class="aba__texto"><span class="aba__num">${pad(i + 1)}</span>${esc(s.nome)}</span>
        <span class="aba__barra" aria-hidden="true"></span>
      </button>`);
  const paineis = map(C.solucoes, (s, i) => `
    <div role="tabpanel" class="painel-sol" id="painel-${s.slug}" aria-labelledby="aba-${s.slug}" tabindex="0"${i === 0 ? "" : " data-oculto"}>
      <div class="painel-sol__topo">
        <span class="painel-sol__icone">${icone(s.icone, 30)}</span>
        <p class="eco__rotulo">${esc(s.nome)}</p>
      </div>
      <${nivelTitulo} class="painel-sol__titulo">${esc(s.tituloDetalhe)}</${nivelTitulo}>
      <p>${esc(s.descricao)}</p>
      <ul class="painel-sol__caps">${map(s.capacidades, (c, j) => `<li style="--j:${j}">${icone("check", 18)}<span>${esc(c)}</span></li>`)}</ul>
      <div class="painel-sol__acoes">
        ${botao(rotas.solucao(s.slug), "Conheça a solução", "primario", "", "arrow-right")}
        <a class="link" href="${linkDemo({ interesse: s.slug })}">${esc(C.ctaDemonstracao)}</a>
      </div>
    </div>`);
  return `
<div class="explorador" data-abas${rev(1)}>
  <div class="explorador__abas" role="tablist" aria-label="Soluções UniverSUS" aria-orientation="vertical">${abas}</div>
  <div class="explorador__paineis">${paineis}</div>
</div>`;
}

function secaoSolucoes() {
  const s = C.solucoesSecao;
  return `
<section class="secao claro" aria-labelledby="sol-t">
  <div class="container">
    <div class="intro intro--lado">
      <div${rev(0)}>
        ${sobretitulo(s.sobretitulo)}
        <h2 id="sol-t">${esc(s.titulo)}</h2>
      </div>
      <p${rev(1)}>${esc(s.descricao)}</p>
    </div>
    ${explorador()}
  </div>
</section>`;
}

const cartaoSegmento = (g, i) => `
<li class="segmento"${rev(i)}>
  <div class="segmento__frente">
    <span class="segmento__num" aria-hidden="true">${pad(i + 1)}</span>
    <h3>${esc(g.nome)}</h3>
    <p>${esc(g.beneficio)}</p>
    ${marcadores(g.descritores, "marcadores--peq")}
  </div>
  <div class="segmento__verso">
    <p class="segmento__rotulo">${esc(C.segmentosSecao.seletor.rotuloCapacidades)}</p>
    <ul>${map(g.capacidades, (c) => `<li>${icone("check", 16)}<span>${esc(c)}</span></li>`)}</ul>
    <a class="segmento__link" href="${linkDemo({ segmento: g.id })}">${esc(C.ctaDemonstracao)} ${icone("arrow-right", 16)}<span class="sr"> — ${esc(g.nome)}</span></a>
  </div>
</li>`;

function secaoSegmentos({ comIntro = true } = {}) {
  const s = C.segmentosSecao;
  return `
<section class="secao petroleo holofote" aria-labelledby="seg-t" data-holofote>
  ${texturaFundo()}
  <div class="container">
    ${comIntro ? `<div class="intro intro--lado">
      <div${rev(0)}>
        ${sobretitulo(s.sobretitulo)}
        <h2 id="seg-t">${esc(s.titulo)}</h2>
      </div>
      <p${rev(1)}>${esc(s.descricao)}</p>
    </div>` : `<h2 id="seg-t" class="titulo-secao"${rev(0)}>Seis perfis institucionais</h2>`}
    <ul class="segmentos">${map(C.segmentos, cartaoSegmento)}</ul>
    <p class="nota">${esc(s.aviso)} Passe o mouse ou toque em um perfil para ver as capacidades relacionadas.</p>
  </div>
</section>`;
}

function chamada(alt = false) {
  const r = C.relacionamento;
  const titulo = alt ? r.bannerAlternativo.titulo : r.titulo;
  const texto = alt ? r.bannerAlternativo.texto : r.texto;
  return `
<section class="chamada holofote" aria-labelledby="chamada-t" data-holofote>
  <div class="container">
    <div class="chamada__caixa"${rev(0)}>
      ${texturaFundo("textura--chamada")}
      <div class="chamada__conteudo">
        ${sobretitulo(r.sobretitulo)}
        <h2 id="chamada-t">${esc(titulo)}</h2>
        <p>${esc(texto)}</p>
      </div>
      ${botao(linkDemo(), C.ctaDemonstracao, "verde botao--grande", "", "arrow-right")}
    </div>
  </div>
</section>`;
}

/* ---------- páginas ---------- */

// Início
pagina({
  arquivo: "index.html",
  ativo: "inicio",
  corpo: `
<section class="hero escuro holofote" data-holofote>
  ${texturaFundo("textura--hero")}
  <div class="container hero__grade">
    <div class="hero__texto">
      <div${rev(0)}>${sobretitulo(C.hero.sobretitulo)}</div>
      <h1 class="hero__titulo">${map(C.hero.titulo, (l, i) => `<span class="linha"><span style="--i:${i}">${esc(l)}</span></span>`)}</h1>
      <p class="lead"${rev(3)}>${esc(C.hero.descricao)}</p>
      <div class="hero__ctas"${rev(4)}>
        ${botao(linkDemo(), C.ctaDemonstracao, "verde", "", "arrow-right")}
        ${botao(rotas.solucoes, C.ctaSolucoes, "vidro")}
      </div>
      <div${rev(5)}>${marcadores(C.hero.marcadores)}</div>
    </div>
    <div class="hero__arte"${rev(2)}>${mapaVivo()}</div>
  </div>
  <a class="hero__rolar" href="#pilares-t" aria-label="Rolar para conhecer a proposta de valor">${icone("arrow-down", 20)}</a>
</section>
${faixaPalavras()}
${secaoPilares()}
${secaoEcossistema()}
${secaoSolucoes()}
<section class="secao escuro-profundo" aria-label="Ciclo de valor">
  <div class="container">${fluxoValor()}</div>
</section>
${secaoSegmentos()}
${chamada()}`,
});

// Sobre
pagina({
  arquivo: "sobre.html",
  ativo: "sobre",
  titulo: "Sobre o UniverSUS",
  descricao:
    "Conheça o posicionamento e o ecossistema do UniverSUS: plataforma tecnológica integrada de gestão e inteligência em saúde que conecta pessoas, profissionais, instituições e territórios.",
  corpo: `
${cabecalhoPagina({ sob: "Sobre o UniverSUS", titulo: "Gestão e inteligência em saúde, com as pessoas no centro.", texto: C.marca.posicionamento, icones: ["users", "house", "map-pinned", "heart-handshake"] })}
${faixaPalavras()}
<section class="secao claro" aria-labelledby="prop-t">
  <div class="container duas-colunas">
    <h2 id="prop-t"${rev(0)}>Nossa proposta de valor</h2>
    <div${rev(1)}>
      <p class="texto-grande">${esc(C.marca.propostaCentral)}</p>
      <p class="suave">O UniverSUS é um meio para apoiar o trabalho das instituições e não presta, por si, atendimento clínico. As decisões permanecem com os profissionais e gestores responsáveis.</p>
    </div>
  </div>
</section>
${secaoEcossistema()}
<section class="secao claro" aria-labelledby="agr-t">
  <div class="container">
    <h2 id="agr-t" class="titulo-secao"${rev(0)}>Cinco agrupamentos, uma visão integrada</h2>
    <ul class="agrupamentos">
      ${map(C.ecossistema.agrupamentos, (g, i) => `<li data-inclinar${rev(i)}><span class="pilar__num" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(g.titulo)}</h3><p>${esc(g.texto)}</p></li>`)}
    </ul>
  </div>
</section>
<section class="secao escuro-profundo" aria-label="Ciclo de valor">
  <div class="container">${fluxoValor()}</div>
</section>
<section class="secao claro" aria-labelledby="enc-t">
  <div class="container intro intro--centro">
    <h2 id="enc-t"${rev(0)}>${esc(C.ecossistema.encerramento.titulo)}</h2>
    <p${rev(1)}>${esc(C.ecossistema.encerramento.texto)}</p>
  </div>
</section>
${chamada(true)}`,
});

// Soluções (índice)
const S = C.solucoesSecao;
pagina({
  arquivo: "solucoes.html",
  ativo: "solucoes",
  titulo: "Soluções",
  descricao: S.descricao,
  corpo: `
${cabecalhoPagina({ sob: S.sobretitulo, titulo: S.titulo, texto: S.descricao, icones: C.solucoes.map((x) => x.icone) })}
<section class="secao claro" aria-label="Explorar soluções">
  <div class="container">${explorador("h2")}</div>
</section>
<section class="secao escuro holofote" aria-labelledby="ben-t" data-holofote>
  ${texturaFundo()}
  <div class="container">
    <h2 id="ben-t" class="titulo-secao"${rev(0)}>O que as soluções têm em comum</h2>
    <ul class="pilares pilares--escuro">
      ${map(S.beneficiosTransversais, (b, i) => `<li class="pilar" data-inclinar${rev(i)}><span class="pilar__num" aria-hidden="true">${pad(i + 1)}</span><span class="pilar__icone">${icone(b.icone, 28)}</span><h3>${esc(b.titulo)}</h3><p>${esc(b.texto)}</p></li>`)}
    </ul>
  </div>
</section>
<section class="secao claro" aria-labelledby="sol-enc-t">
  <div class="container intro intro--centro">
    <h2 id="sol-enc-t"${rev(0)}>${esc(S.encerramento.titulo)}</h2>
    <p${rev(1)}>${esc(S.encerramento.texto)}</p>
    <p class="acoes"${rev(2)}>${botao(linkDemo(), C.ctaDemonstracao, "primario", "", "arrow-right")}</p>
  </div>
</section>`,
});

// Soluções (detalhe)
C.solucoes.forEach((s, idx) => {
  const outras = C.solucoes.filter((o) => o.slug !== s.slug);
  const trilha = `<nav class="trilha" aria-label="Trilha de navegação"${rev(0)}><ol><li><a href="${rotas.inicio}">Início</a></li><li><a href="${rotas.solucoes}">Soluções</a></li><li aria-current="page">${esc(s.nome)}</li></ol></nav>`;
  pagina({
    arquivo: rotas.solucao(s.slug),
    ativo: "solucoes",
    titulo: s.nome,
    descricao: s.seoDescricao,
    corpo: `
${cabecalhoPagina({
  sob: `${pad(idx + 1)} · ${s.nome}`,
  titulo: s.tituloDetalhe,
  texto: s.descricao,
  icones: [s.icone, ...C.solucoes.filter((o) => o.slug !== s.slug).map((o) => o.icone)],
  antes: `${trilha}<span class="det-icone"${rev(0)}>${icone(s.icone, 34)}</span>`,
  extra: `<div${rev(3)}>${marcadores(s.marcadores)}</div><div class="hero__ctas"${rev(4)}>${botao(linkDemo({ interesse: s.slug }), C.ctaDemonstracao, "verde", "", "arrow-right")}</div>`,
})}
<section class="secao claro" aria-labelledby="cap-t">
  <div class="container duas-colunas">
    <div${rev(0)}>
      ${sobretitulo("O que a solução reúne")}
      <h2 id="cap-t">Capacidades</h2>
      <div class="valor"><p class="eco__rotulo">Valor para a instituição</p><p>${esc(s.valor)}</p></div>
    </div>
    <ul class="capacidades">
      ${map(s.capacidades, (c, i) => `<li data-inclinar${rev(i)}><span class="capacidades__num">${pad(i + 1)}</span><span>${esc(c)}</span></li>`)}
    </ul>
  </div>
</section>
<section class="secao escuro holofote" aria-labelledby="outras-t" data-holofote>
  ${texturaFundo()}
  <div class="container">
    <h2 id="outras-t" class="titulo-secao"${rev(0)}>Continue explorando</h2>
    <ul class="outras">
      ${map(outras, (o, i) => `<li${rev(i)}><a class="outra" href="${rotas.solucao(o.slug)}"><span class="outra__icone">${icone(o.icone, 24)}</span><span class="outra__nome">${esc(o.nome)}</span><span class="outra__resumo">${esc(o.resumo)}</span><span class="outra__seta">${icone("arrow-right", 20)}</span></a></li>`)}
    </ul>
  </div>
</section>
${chamada(true)}`,
  });
});

// Segmentos
const G = C.segmentosSecao;
pagina({
  arquivo: "segmentos.html",
  ativo: "segmentos",
  titulo: "Segmentos de atuação",
  descricao: G.descricao,
  corpo: `
${cabecalhoPagina({ sob: G.sobretitulo, titulo: G.titulo, texto: G.descricao, icones: ["building-2", "stethoscope", "users", "map"] })}
<section class="secao claro" aria-labelledby="sel-t">
  <div class="container duas-colunas">
    <div${rev(0)}>
      ${sobretitulo("Explore por perfil")}
      <h2 id="sel-t">Capacidades por tipo de instituição</h2>
      <p>${esc(G.seletor.instrucao)}</p>
      <label class="rotulo" for="seletor-segmento">${esc(G.seletor.rotulo)}</label>
      <select id="seletor-segmento" class="campo" data-seletor-segmento>
        <option value="">${esc(G.seletor.opcaoInicial)}</option>
        ${map(C.segmentos, (g) => `<option value="${g.id}">${esc(g.nome)}</option>`)}
      </select>
      <div class="chips" data-chips>
        ${map(C.segmentos, (g) => `<button type="button" class="chip" data-chip="${g.id}" aria-pressed="false">${esc(g.nome)}</button>`)}
      </div>
    </div>
    <div aria-live="polite"${rev(1)}>
      <div class="seg-painel seg-painel--vazio" data-seg-vazio>
        ${icone("building-2", 40)}
        <p>Selecione um tipo de instituição para ver as capacidades relacionadas.</p>
      </div>
      ${map(
        C.segmentos,
        (g) => `
      <div class="seg-painel" data-seg="${g.id}" hidden>
        <p class="eco__rotulo">${esc(g.nome)}</p>
        <h3>${esc(g.tituloDetalhe)}</h3>
        <p>${esc(g.beneficio)}</p>
        <h4>${esc(G.seletor.rotuloCapacidades)}</h4>
        <ul class="caps-lista">${map(g.capacidades, (c, j) => `<li style="--j:${j}">${icone("check", 18)}<span>${esc(c)}</span></li>`)}</ul>
        ${g.requerValidacao ? `<p class="aviso">${icone("info", 18)}<span>${esc(G.seletor.notaValidacao)}</span></p>` : ""}
        ${botao(linkDemo({ segmento: g.id }), C.ctaDemonstracao, "primario", "", "arrow-right")}
      </div>`,
      )}
    </div>
  </div>
</section>
${secaoSegmentos({ comIntro: false })}
<section class="secao claro" aria-labelledby="seg-enc-t">
  <div class="container intro intro--centro">
    <h2 id="seg-enc-t"${rev(0)}>${esc(G.encerramento.titulo)}</h2>
    <p${rev(1)}>${esc(G.encerramento.texto)}</p>
    <p class="acoes"${rev(2)}>${botao(linkDemo(), C.ctaDemonstracao, "primario", "", "arrow-right")}</p>
  </div>
</section>`,
});

// Contato
const campoTexto = (id, rotulo, { tipo = "text", auto = "", max = 120, obrig = true, ajuda = "" } = {}) => `
<div class="grupo">
  <label class="rotulo" for="f-${id}">${esc(rotulo)} <span class="obrig">${obrig ? "(obrigatório)" : "(opcional)"}</span></label>
  ${ajuda ? `<p class="ajuda" id="f-${id}-ajuda">${esc(ajuda)}</p>` : ""}
  <input class="campo" id="f-${id}" name="${id}" type="${tipo}" maxlength="${max}" ${auto ? `autocomplete="${auto}"` : ""} ${obrig ? "required" : ""} ${ajuda ? `aria-describedby="f-${id}-ajuda"` : ""}>
</div>`;
const campoSelect = (id, rotulo, opcoes, { obrig = true, inicial = "Selecione" } = {}) => `
<div class="grupo">
  <label class="rotulo" for="f-${id}">${esc(rotulo)} <span class="obrig">${obrig ? "(obrigatório)" : "(opcional)"}</span></label>
  <select class="campo" id="f-${id}" name="${id}" ${obrig ? "required" : ""}>
    <option value="">${esc(inicial)}</option>
    ${map(opcoes, (o) => `<option value="${esc(o.id)}">${esc(o.rotulo)}</option>`)}
  </select>
</div>`;

pagina({
  arquivo: "contato.html",
  ativo: "contato",
  titulo: "Contato",
  descricao: "Solicite uma demonstração do UniverSUS e converse com nossa equipe sobre as necessidades da sua instituição.",
  corpo: `
${cabecalhoPagina({ sob: C.relacionamento.sobretitulo, titulo: C.relacionamento.titulo, texto: C.relacionamento.texto, icones: ["message", "calendar", "presentation", "users"] })}
<section class="secao claro secao--form" aria-labelledby="form-t">
  <div class="container contato">
    <aside class="contato__lado"${rev(0)}>
      ${texturaFundo()}
      <h2 id="form-t">Conheça o UniverSUS.</h2>
      <p>Compartilhe algumas informações sobre sua instituição para uma demonstração orientada às suas necessidades.</p>
      <ol class="passos">
        <li>${icone("message", 20)}<span><strong>Conte seus desafios</strong>Preencha o formulário com informações da sua instituição.</span></li>
        <li>${icone("calendar", 20)}<span><strong>Nossa equipe entra em contato</strong>Para conhecer as necessidades da sua instituição.</span></li>
        <li>${icone("presentation", 20)}<span><strong>Demonstração orientada</strong>Apresentação das possibilidades da plataforma.</span></li>
      </ol>
      <p class="nota">Este formulário é destinado a instituições interessadas na plataforma. Não envie informações de saúde, documentos ou dados de pacientes.</p>
    </aside>
    <div class="form-caixa" id="formulario-demonstracao"${rev(1)}>
      <form novalidate data-formulario>
        <div class="aviso aviso--info" data-indisponivel hidden>
          ${icone("info", 20)}
          <div><strong>Envio indisponível neste ambiente.</strong><span>Não há destino de solicitações configurado. Você pode testar a validação; nenhum dado é transmitido.</span></div>
        </div>
        <div class="resumo-erros" data-resumo tabindex="-1" role="alert" hidden>
          <h3>Revise os campos abaixo:</h3>
          <ul data-resumo-lista></ul>
        </div>
        <div class="form-grade">
          ${campoTexto("nome", "Nome completo", { auto: "name" })}
          ${campoTexto("cargo", "Cargo ou função", { auto: "organization-title" })}
          ${campoTexto("instituicao", "Instituição", { auto: "organization", max: 160 })}
          ${campoTexto("email", "E-mail profissional", { tipo: "email", auto: "email", max: 254 })}
          ${campoTexto("telefone", "Telefone ou WhatsApp (com DDD)", { tipo: "tel", auto: "tel", max: 30 })}
          ${campoSelect("segmento", "Segmento de atuação", C.opcoesSegmentoFormulario)}
          <div class="form-grade form-grade--local">
            ${campoTexto("municipio", "Município", { auto: "address-level2", max: 100 })}
            ${campoSelect("uf", "UF", C.ufs.map((u) => ({ id: u, rotulo: u })), { inicial: "UF" })}
          </div>
          ${campoSelect("interesse", "Principal área de interesse", C.opcoesInteresse, { obrig: false })}
          <div class="grupo grupo--largo">
            <label class="rotulo" for="f-mensagem">Mensagem <span class="obrig">(opcional)</span></label>
            <p class="ajuda" id="f-mensagem-ajuda">Compartilhe seus desafios, objetivos ou dúvidas, sem incluir dados pessoais de pacientes. Até 1.500 caracteres.</p>
            <textarea class="campo" id="f-mensagem" name="mensagem" rows="5" maxlength="1500" aria-describedby="f-mensagem-ajuda"></textarea>
            <p class="contador" aria-hidden="true"><span data-contador>0</span> / 1.500</p>
          </div>
        </div>
        <div hidden><label for="f-website">Não preencha este campo</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <div class="grupo grupo--check">
          <input id="f-ciencia" name="ciencia" type="checkbox" required>
          <label for="f-ciencia">Estou ciente de que meus dados serão utilizados para responder à minha solicitação de contato, conforme a Política de Privacidade. <span class="obrig">(obrigatório)</span></label>
        </div>
        <div class="status" data-status role="status" aria-live="polite" tabindex="-1"></div>
        <button class="botao botao--primario botao--largo" type="submit" data-enviar><span>Enviar solicitação</span>${icone("arrow-right", 18)}</button>
      </form>
      <div class="sucesso" data-sucesso hidden>
        ${icone("circle-check", 40)}
        <h3 tabindex="-1">Solicitação recebida</h3>
        <p>Obrigado pelo seu interesse no UniverSUS. Recebemos sua solicitação. Nossa equipe entrará em contato para conhecer as necessidades da sua instituição e apresentar as possibilidades da plataforma.</p>
        <a class="link" href="${rotas.inicio}">Voltar à página inicial</a>
      </div>
    </div>
  </div>
</section>`,
});

// 404
pagina({
  arquivo: "404.html",
  titulo: "Página não encontrada",
  corpo: cabecalhoPagina({
    sob: "Erro 404",
    titulo: "Página não encontrada.",
    texto: "O endereço pode ter mudado ou não existir. Use o menu ou volte à página inicial.",
    icones: ["map", "route", "map-pinned", "house"],
    extra: `<div class="hero__ctas"${rev(3)}>${botao(rotas.inicio, "Voltar à página inicial", "verde")} ${botao(rotas.solucoes, C.ctaSolucoes, "vidro")}</div>`,
  }),
});
