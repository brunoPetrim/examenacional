// Uma página HTML por questão e uma lista por ano, sem JavaScript: é o que os buscadores indexam. Chamado por gerar.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { alternativaConteudo, blocosHtml, escapar, grupoHtml, NOMES_AREA, origem } from '../docs/js/render.js';

// endereço final do site (o arquivo docs/CNAME diz o mesmo ao GitHub Pages)
export const SITE = 'https://examenacional.com.br';

const pagina = (titulo, descricao, corpo, base, caminho) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapar(titulo)}</title>
<meta name="description" content="${escapar(descricao)}">
<link rel="canonical" href="${SITE}/${caminho}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Exame Nacional">
<meta property="og:title" content="${escapar(titulo)}">
<meta property="og:description" content="${escapar(descricao)}">
<meta property="og:url" content="${SITE}/${caminho}">
<meta property="og:image" content="${SITE}/img/og.png">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2314408c'/%3E%3Cpath d='M9 16l5 5 9-10' fill='none' stroke='%23fff' stroke-width='4'/%3E%3C/svg%3E">
<link rel="stylesheet" href="${base}css/estilo.css">
<script>try { if (localStorage.getItem('en:tema') === 'escuro') { document.documentElement.dataset.tema = 'escuro'; } } catch (e) {}</script>
</head>
<body>
<header class="topo"><a class="marca-site" href="${base}index.html">Exame Nacional</a><nav aria-label="Principal"><a href="${base}index.html">Fazer simulado</a><a href="${base}questoes/index.html">Questões</a></nav></header>
<main>
${corpo}
</main>
<footer class="pe"><p>Sem vínculo com o Inep ou o MEC. Prova e gabarito oficiais do Inep. Textos e imagens citados pertencem aos seus autores.</p></footer>
</body>
</html>
`;

export function paginas(raiz, indice) {
    const destino = path.join(raiz, 'docs', 'questoes');
    fs.rmSync(destino, { recursive: true, force: true });
    const ler = (ano, nome) => JSON.parse(fs.readFileSync(path.join(raiz, 'docs', 'dados', String(ano), `${nome}.json`), 'utf8'));
    let total = 0;
    const enderecos = ['', 'questoes/'];
    for (const { ano } of indice.anos) {
        fs.mkdirSync(path.join(destino, String(ano)), { recursive: true });
        const itens = indice.questoes.filter((q) => q.a === ano).sort((x, y) => x.n - y.n || x.l.localeCompare(y.l));
        const nome = (q) => q.id.slice(5);
        itens.forEach((item, i) => {
            const q = ler(ano, nome(item));
            const grupo = q.grupo ? ler(ano, q.grupo.slice(5)) : null;
            const titulo = `${origem(q)} · ${q.materia} | Exame Nacional`;
            const primeiro = (q.blocos.find((b) => b.t === 'p') || { v: '' }).v.replace(/\s+/g, ' ').slice(0, 150);
            const corpo = `<p class="selo">${escapar(origem(q))} · ${escapar(NOMES_AREA[q.area])} · ${escapar(q.materia)}</p>
<h1>Questão ${q.numero} do ENEM ${q.ano} (${escapar(q.materia)})</h1>
<article class="questao">${grupo ? grupoHtml(grupo, '../../', true) : ''}${blocosHtml(q.blocos, '../../')}
<ul class="gabarito">${q.alternativas.map((a) => `<li><span class="letra">${a.letra}</span>${alternativaConteudo(a, '../../')}</li>`).join('')}</ul>
<details><summary>Ver o gabarito oficial</summary><p>${q.anulada ? 'Questão anulada pelo Inep.' : `Alternativa correta: <strong>${q.gabarito}</strong>.`}</p></details></article>
<p class="botoes">${i ? `<a class="botao" href="${nome(itens[i - 1])}.html">Anterior</a>` : ''}${i < itens.length - 1 ? `<a class="botao" href="${nome(itens[i + 1])}.html">Próxima</a>` : ''}<a class="botao primario" href="../../index.html">Fazer um simulado</a></p>`;
            fs.writeFileSync(path.join(destino, String(ano), `${nome(item)}.html`), pagina(titulo, primeiro, corpo, '../../', `questoes/${ano}/${nome(item)}.html`), 'utf8');
            enderecos.push(`questoes/${ano}/${nome(item)}.html`);
            total += 1;
        });
    }
    const listas = indice.anos.map(({ ano }) => `<h2>ENEM ${ano}</h2>${Object.entries(NOMES_AREA).map(([sigla, area]) => `<h3>${area}</h3><ul>${indice.questoes
        .filter((q) => q.a === ano && q.ar === sigla).sort((x, y) => x.n - y.n)
        .map((q) => `<li><a href="${ano}/${q.id.slice(5)}.html">Questão ${q.n}${q.l ? (q.l === 'ing' ? ' (inglês)' : ' (espanhol)') : ''}: ${escapar(q.m)}</a></li>`).join('')}</ul>`).join('')}`).join('');
    fs.writeFileSync(path.join(destino, 'index.html'), pagina('Questões do ENEM por ano e área | Exame Nacional', 'Lista das questões das provas do ENEM com gabarito oficial.', `<h1>Questões do ENEM</h1>${listas}`, '../', 'questoes/'), 'utf8');
    fs.writeFileSync(path.join(raiz, 'docs', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${enderecos.map((e) => `<url><loc>${SITE}/${e}</loc></url>`).join('\n')}\n</urlset>\n`, 'utf8');
    fs.writeFileSync(path.join(raiz, 'docs', 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'utf8');
    return total + 1;
}
