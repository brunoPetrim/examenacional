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
<link rel="icon" href="${base}favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="${base}img/favicon.png">
<link rel="apple-touch-icon" href="${base}img/apple-touch-icon.png">
<link rel="stylesheet" href="${base}css/estilo.css">
<script>document.documentElement.classList.add('js'); try { if (localStorage.getItem('en:tema') === 'escuro') { document.documentElement.dataset.tema = 'escuro'; } } catch (e) { /* sem armazenamento */ }</script>
</head>
<body>
<header class="topo">
    <a class="pular" href="#conteudo">Ir para o conteúdo principal</a>
    <div class="topo-interno">
        <a class="marca-site" href="${base}index.html"><img src="${base}img/logo.png" alt="Exame Nacional: página inicial" width="338" height="96"></a>
        <button type="button" class="botao-menu" aria-expanded="false" aria-controls="menu-principal" aria-label="Abrir menu"><span class="barras" aria-hidden="true"></span></button>
        <nav id="menu-principal" class="menu" aria-label="Menu principal">
            <a href="${base}index.html">Simulados</a>
            <a href="${base}questoes/index.html">Questões</a>
            <a href="${base}index.html#/sobre">Sobre</a>
            <button type="button" class="botao-tema" title="Alternar entre modo claro e modo escuro"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path class="icone-lua" fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/><g class="icone-sol" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg><span class="rotulo-escuro">Modo escuro</span><span class="rotulo-claro">Modo claro</span></button>
        </nav>
    </div>
</header>
<main id="conteudo" class="estreito" tabindex="-1">
<div class="painel">
${corpo}
</div>
</main>
<footer class="pe"><p>Sem vínculo com o Inep ou o MEC. Prova e gabarito oficiais do Inep. Textos e imagens citados pertencem aos seus autores.</p></footer>
<script src="${base}js/topo.js"></script>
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
