{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const P = window.PROJETOS, N = window.NOTAS;
const ICONES = {
  entrada: '<path d="M4 4h16v16H4zM8 9h8M8 14h5"/>', codigo: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  ia: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.5 3.5M15.5 15.5 19 19M19 5l-3.500 3.500M8.500 15.5 5 19"/>',
  banco: '<ellipse cx="12" cy="5.500" rx="8" ry="3"/><path d="M4 5.500v13c0 1.700 3.600 3 8 3s8-1.300 8-3v-13M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
  busca: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.5 15.5 5.500 5.500M8 10.500l2 2 3.500-4"/>',
  escudo: '<path d="M12 2.500 4 5.500v6c0 5 3.500 8.500 8 10 4.500-1.500 8-5 8-10v-6zM8.500 12l2.500 2.500 4.500-5"/>',
  papel: '<path d="M6 2.500h8l5 5v14H6zM14 2.500v5h5M9 13h7M9 17h5"/>', envio: '<path d="M21 3 3 10.500l7 3 3 7.500zM10 13.500 21 3"/>',
  pessoa: '<circle cx="12" cy="7.500" r="4"/><path d="M4 21c.5-5 4-7 8-7s7.500 2 8 7"/>' };
const icone = n => `<i><svg viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] || ICONES.codigo}</svg></i>`;
$$("[data-icone]").forEach(e => e.innerHTML = icone(e.dataset.icone) + `<span>${e.innerHTML}</span>`);

/* ---------- visuais dos casos ---------- */
const EDICOES = [50,50,100,101,110,120,113,89,25,79,100,95,50,50,18,30];
const visuais = {
  edicoes: () => `<figure class="quadro canvas"><b>1.180 fichas de empresas em 16 edições de Maringá, de 21 de novembro a 8 de dezembro de 2026</b>
    <div class="barras" role="img" aria-label="Fichas por edição, da 1 à 16: ${EDICOES.join(", ")}">${EDICOES.map((v, i) => `<span style="height:${v / 1.2}%" title="Edição ${i + 1}: ${v} fichas"></span>`).join("")}</div>
    <div class="eixo"><span>Edição 1: 50</span><span>Edição 16: 30</span></div>
    <div class="classes"><div style="flex:185;background:var(--canario)"><strong>185</strong>A, evidente</div><div style="flex:497;background:var(--agua)"><strong>497</strong>B, a confirmar</div><div style="flex:498;background:var(--rosa)"><strong>498</strong>C, baixa</div></div>
    <div class="ficha"><b>Clínica Exemplo: oportunidade B</b><dl><dt>Site</dt><dd>Não encontrado nas buscas</dd><dt>Telefone</dt><dd>Publicado em um diretório</dd><dt>WhatsApp</dt><dd>Não confirmado</dd><dt>Falta validar</dt><dd>Se o número ainda é da empresa</dd></dl></div>
    <figcaption>Ficha com empresa fictícia. Contagem feita nos arquivos do projeto. Os nomes das empresas ficam só nos relatórios.</figcaption></figure>`,
  vetores: () => `<figure class="quadro canvas"><b>Escolha um anúncio novo e veja o que a busca vetorial encontra</b>
    <div class="opcoes" id="vet-op">${VET.map((v, i) => `<button aria-pressed="${!i}" data-v="${i}">${v.nome}</button>`).join("")}</div>
    <svg class="vetores" id="vet" viewBox="0 0 600 330" role="img" aria-label="Mapa ilustrativo de anúncios parecidos"></svg>
    <div class="nota veredito" id="vet-r" aria-live="polite"></div>
    <figcaption>Ilustração em duas dimensões, com anúncios fictícios. No projeto, cada criativo tem 1.536.</figcaption></figure>` };
const PONTOS = [[70,70,1],[112,112,0],[150,62,1],[95,165,1],[185,125,0],[300,210,1],[332,250,0],[372,196,1],[290,268,0],[395,262,0],[470,75,1],[512,118,1],[455,140,0],[540,62,0],[240,50,0],[60,270,0],[150,250,0],[545,210,1]];
const VET = [
  { nome: "Depoimento", x: 118, y: 86, viz: [1, 0, 2], t: "Quase duplicado", r: "O vizinho mais próximo é praticamente igual e já perdeu. Antes de gastar de novo, mude o gancho." },
  { nome: "Bastidores", x: 345, y: 222, viz: [7, 6, 5], t: "Contraexemplo", r: "Dois parecidos venceram, mas um terceiro perdeu. O padrão existe, só não explica tudo sozinho." },
  { nome: "Pergunta direta", x: 492, y: 95, viz: [11, 10, 12], t: "Precedente favorável", r: "Os dois mais próximos venceram. A sugestão mantém a estrutura e pede um roteiro novo." }];
const ponto = ([x, y, v], forte) => v ? `<circle cx="${x}" cy="${y}" r="${forte ? 11 : 8}" fill="var(--fio)"/>` : `<circle cx="${x}" cy="${y}" r="${forte ? 10 : 7}" fill="var(--papel)" stroke="var(--fio)" stroke-width="3"/>`;
const vetor = i => {
  const v = VET[i], dir = v.x > 400;
  $("#vet").innerHTML = v.viz.map(k => `<line x1="${v.x}" y1="${v.y}" x2="${PONTOS[k][0]}" y2="${PONTOS[k][1]}" stroke="var(--tinta)" stroke-width="2.500"/>`).join("")
    + PONTOS.map((p, k) => `<g opacity="${v.viz.includes(k) ? 1 : .38}">${ponto(p, v.viz.includes(k))}</g>`).join("")
    + `<rect x="${v.x - 13}" y="${v.y - 13}" width="26" height="26" rx="3" fill="var(--canario)" stroke="var(--tinta)" stroke-width="2.500"/>`
    + `<g transform="translate(14 312)">${ponto([8, -6, 1])}<text x="24">venceu</text></g><g transform="translate(124 312)">${ponto([8, -6, 0])}<text x="24">perdeu</text></g><g transform="translate(236 312)"><rect y="-16" width="20" height="20" rx="3" fill="var(--canario)" stroke="var(--tinta)" stroke-width="2"/><text x="30">anúncio novo</text></g>`;
  $("#vet-r").innerHTML = `<b>${v.t}</b>${v.r}`;
  $$("#vet-op button").forEach((b, k) => b.setAttribute("aria-pressed", k === i)); };
const etapas = f => `<ol class="etapas">${f.map((e, i) => `<li><div class="no">${icone(e[0])}</div><div class="nota ${["", "r", "a"][i % 3]}"><b>${esc(e[1])}</b>${esc(e[2])}</div></li>`).join("")}</ol>`;
const midia = p => p.visual ? visuais[p.visual]() : p.imagem ? `<figure><img class="foto" loading="lazy" src="${esc(p.imagem.src)}" alt="${esc(p.imagem.alt)}"><figcaption>${esc(p.imagem.legenda)}</figcaption></figure>` : p.fluxo ? `<div class="quadro canvas">${etapas(p.fluxo)}</div>` : "";
const prova = p => `<ul class="prova" aria-label="Competências">${p.prova.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const corpo = p => `<p>${esc(p.problema)}</p><p>${esc(p.solucao)}</p><ul>${p.decisoes.map(d => `<li>${esc(d)}</li>`).join("")}</ul>${p.link ? `<p><a href="${esc(p.link)}">Ver o código no GitHub</a></p>` : ""}`;

$("#casos").innerHTML = P.filter(p => p.destaque).map(p => `<article class="caso" id="${esc(p.id)}"><div class="txt"><h3>${esc(p.nome)}</h3>${prova(p)}<p><b>${esc(p.resumo)}</b></p>${corpo(p)}</div>${midia(p)}</article>`).join("");
if ($("#vet")) { vetor(0); $("#vet-op").onclick = e => e.target.dataset.v && vetor(+e.target.dataset.v); }

/* ---------- lista com filtros ---------- */
const conta = {}; P.forEach(p => p.prova.forEach(x => conta[x] = (conta[x] || 0) + 1));
const temas = Object.keys(conta).filter(x => conta[x] > 1 || /RAG|vetoriais|skills|Python/.test(x)).sort((a, b) => conta[b] - conta[a] || a.localeCompare(b, "pt"));
let filtro = "";
const lista = () => {
  const L = P.filter(p => !filtro || p.prova.includes(filtro));
  $("#filtros").innerHTML = ["", ...temas].map(t => `<button data-t="${esc(t)}" aria-pressed="${t === filtro}">${esc(t || "Todos")} ${t ? conta[t] : P.length}</button>`).join("");
  $("#lista").innerHTML = L.map(p => `<details class="linha"><summary><h3>${esc(p.nome)}</h3><p>${esc(p.resumo)}</p><span></span></summary><div class="dentro">${p.destaque ? `<div>${prova(p)}<p><a href="#${esc(p.id)}">Ver o caso completo</a></p></div>` : `<div>${prova(p)}${corpo(p)}</div>${midia(p)}`}</div></details>`).join("");
  $("#total").textContent = `${L.length} ${L.length === 1 ? "projeto" : "projetos"}`; };
$("#filtros").onclick = e => { const b = e.target.closest("button"); if (!b) return; filtro = b.dataset.t; lista(); $$("#filtros button").find(x => x.dataset.t === filtro).focus(); };
lista();

/* ---------- demonstração da documentação ---------- */
$("#demo").innerHTML = N.map((n, i) => `<button class="no${i === N.length - 1 ? " fim" : ""}" style="grid-column:${i + 1}" data-n="${i}" aria-pressed="false">${icone(n.icone)}<span>${esc(n.no)}</span></button><div class="nota ${["", "r", "a"][i % 3]}${i % 2 ? " baixo" : ""}" style="grid-column:${i + 1}/span 2;grid-row:${i % 2 ? 3 : 1}">${esc(n.curta)}</div>`).join("");
const notas = $$("#demo .nota"); let relogio, visiveis = N.length;
const abre = i => { $$("#demo .no").forEach((b, k) => b.setAttribute("aria-pressed", k === i)); $("#int-t").textContent = N[i].no; $("#int-x").textContent = N[i].integra; };
const mostra = n => { visiveis = n; notas.forEach((x, i) => x.classList.toggle("fora", i >= n));
  $("#sem").setAttribute("aria-pressed", n === 0); $("#com").setAttribute("aria-pressed", n === N.length);
  $("#demo-s").textContent = n === 0 ? "O fluxo funciona, mas só quem construiu sabe explicar." : n === N.length ? "Agora qualquer pessoa consegue acompanhar." : `${n} de ${N.length} nodes documentados.`; };
$("#sem").onclick = () => { clearInterval(relogio); mostra(0); };
$("#com").onclick = () => { clearInterval(relogio); mostra(N.length); };
$("#passo").onclick = () => { clearInterval(relogio); mostra(0); relogio = setInterval(() => { abre(visiveis); mostra(visiveis + 1); if (visiveis === N.length) clearInterval(relogio); }, 1300); };
$("#demo").onclick = e => { const b = e.target.closest(".no"); if (b) { clearInterval(relogio); mostra(Math.max(visiveis, +b.dataset.n + 1)); abre(+b.dataset.n); } };
mostra(N.length); abre(2);
}
