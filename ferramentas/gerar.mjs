// Junta a extração (bruto.json) com os ajustes (ajustes.mjs), confere tudo e gera os dados do site em docs/dados.
// Uso, na raiz:  node ferramentas/gerar.mjs        (todos os anos em conteudo/)
//                  node ferramentas/gerar.mjs 2025   (confere e gera só um ano; não mexe no índice nem nas páginas)
// Depois de mudar figuras:  .\ferramentas\recortar.ps1 -Ano 2026
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { paginas } from './paginas.mjs';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const AREAS = [
    { sigla: 'LC', de: 1, ate: 45 }, { sigla: 'CH', de: 46, ate: 90 },
    { sigla: 'CN', de: 91, ate: 135 }, { sigla: 'MT', de: 136, ate: 180 },
];
const escrever = (arq, dados) => { fs.mkdirSync(path.dirname(arq), { recursive: true }); fs.writeFileSync(arq, JSON.stringify(dados), 'utf8'); };
const erros = [];

const soAno = process.argv[2] || '';
const anos = soAno ? [soAno] : fs.readdirSync(path.join(RAIZ, 'conteudo')).filter((n) => /^\d{4}$/.test(n)).sort().reverse();
const indice = { anos: [], questoes: [] };

for (const ano of anos) {
    const pasta = path.join(RAIZ, 'conteudo', ano);
    const bruto = JSON.parse(fs.readFileSync(path.join(pasta, 'bruto.json'), 'utf8'));
    const fontes = JSON.parse(fs.readFileSync(path.join(pasta, 'fontes.json'), 'utf8'));
    const { ajustes, materias, substituicoes, juntar } = await import(pathToFileURL(path.join(pasta, 'ajustes.mjs')));
    const recortes = [];
    const usados = new Set();
    const limpar = (t) => substituicoes.reduce((s, [a, b]) => s.split(a).join(b), t);
    const figura = (q, fig, nome) => {
        const arquivo = `${q.id.slice(5)}-${nome}.jpg`;
        recortes.push({ dia: q.dia, pagina: fig.pagina, rect: fig.rect, arquivo });
        return { src: `img/${ano}/${arquivo}`, alt: fig.alt, largura: fig.rect[2], altura: fig.rect[3] };
    };

    for (const q of bruto.questoes) {
        const chave = q.idioma ? `${q.numero}-${q.idioma}` : String(q.numero);
        const a = ajustes[chave] || (q.idioma === 'ingles' ? null : ajustes[q.numero]) || {};
        usados.add(ajustes[chave] ? chave : String(q.numero));
        let texto = limpar(a.enunciado ?? q.enunciado);
        if (juntar.includes(q.numero)) { texto = texto.replace(/([^\n])\n(?!\n)/g, '$1 '); }
        for (const [de, ate, novo] of a.trocar || []) {
            const i = texto.indexOf(de);
            const j = ate === null ? texto.length : texto.indexOf(ate, i + de.length);
            if (i < 0 || j < 0) { erros.push(`${q.id}: trocar não achou «${de}»/«${ate}»`); continue; }
            texto = texto.slice(0, i) + novo + texto.slice(j);
        }

        // blocos: parágrafos, referências e figuras, na ordem do caderno
        const blocos = texto.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
            .map((p) => (p.startsWith('§F ') ? { t: 'f', v: p.slice(3) } : { t: 'p', v: p }));
        (a.figuras || []).forEach((fig, i) => {
            let pos = fig.antes ? blocos.findIndex((b) => b.v && b.v.includes(fig.antes)) : -1;
            if (pos < 0) {
                if (fig.antes) { erros.push(`${q.id}: figura ${i + 1} não achou «${fig.antes}»`); }
                pos = Math.max(0, blocos.length - 1);
            }
            blocos.splice(pos, 0, { t: 'img', ...figura(q, fig, i + 1) });
        });

        let alternativas;
        if (a.alternativas_figura) {
            alternativas = a.alternativas_figura.map((fig, i) => ({ letra: 'ABCDE'[i], texto: '', img: figura(q, fig, `alt-${'abcde'[i]}`) }));
        } else {
            // quando o extrator não acha as alternativas, as cinco vêm inteiras dos ajustes
            const base = q.alternativas.length ? q.alternativas : (a.alternativas || []).map((texto, i) => ({ letra: 'ABCDE'[i], texto }));
            alternativas = base.map((alt, i) => ({ letra: alt.letra, texto: limpar(a.alternativas?.[i] ?? alt.texto) }));
        }

        const area = AREAS.find((x) => q.numero >= x.de && q.numero <= x.ate).sigla;
        const materia = q.idioma ? (q.idioma === 'ingles' ? 'Inglês' : 'Espanhol') : materias[q.numero];
        const grupo = bruto.grupos.find((g) => g.dia === q.dia && q.numero >= g.de && q.numero <= g.ate);

        // ───── conferência
        if (alternativas.length !== 5 || alternativas.some((x, i) => x.letra !== 'ABCDE'[i])) { erros.push(`${q.id}: precisa de 5 alternativas (A a E)`); }
        if (alternativas.some((x) => !x.texto && !x.img)) { erros.push(`${q.id}: alternativa vazia`); }
        if (!/^([A-E]|Anulad[oa])$/.test(q.gabarito || '')) { erros.push(`${q.id}: gabarito inválido`); }
        if (!materia) { erros.push(`${q.id}: sem matéria`); }
        if (!blocos.length) { erros.push(`${q.id}: sem enunciado`); }
        if (blocos.some((b) => /QUEST[ÃA]O\s+\d|ENEM20\d\dENEM/.test(b.v || ''))) { erros.push(`${q.id}: sobrou cabeçalho no texto`); }

        const anulada = /^Anulad/.test(q.gabarito || '');
        escrever(path.join(RAIZ, 'docs', 'dados', ano, `${q.id.slice(5)}.json`), {
            id: q.id, ano: Number(ano), dia: q.dia, numero: q.numero, area, materia, idioma: q.idioma || null,
            gabarito: anulada ? null : q.gabarito, anulada, grupo: grupo ? grupo.id : null, blocos, alternativas,
        });
        indice.questoes.push({ id: q.id, n: q.numero, a: Number(ano), d: q.dia, ar: area, m: materia, l: q.idioma ? q.idioma.slice(0, 3) : '', g: anulada ? '*' : q.gabarito, gr: grupo ? grupo.id : '' });
    }

    for (const g of bruto.grupos) {
        const blocos = limpar(g.texto).split(/\n{2,}/).map((p) => (p.startsWith('§F ') ? { t: 'f', v: p.slice(3) } : { t: 'p', v: p }));
        escrever(path.join(RAIZ, 'docs', 'dados', ano, `${g.id.slice(5)}.json`), { id: g.id, de: g.de, ate: g.ate, blocos });
    }
    for (const chave of Object.keys(ajustes)) { if (!usados.has(chave)) { erros.push(`ajuste sem questão: ${chave}`); } }
    const itens = indice.questoes.filter((x) => x.a === Number(ano));
    if (itens.length !== 185) { erros.push(`${ano}: ${itens.length} itens (esperado 185)`); }
    indice.anos.push({ ano: Number(ano), itens: itens.length, anuladas: itens.filter((x) => x.g === '*').length, fonte: fontes.pagina_oficial, cadernos: fontes.cadernos.map((c) => ({ dia: c.dia, caderno: c.caderno, url: fontes.base_download + c.prova })) });
    fs.writeFileSync(path.join(RAIZ, 'fontes-pdf', ano, 'recortes.json'), JSON.stringify(recortes), 'utf8');
    console.log(`${ano}: ${itens.length} itens, ${recortes.length} figuras`);
}

if (!soAno) { escrever(path.join(RAIZ, 'docs', 'dados', 'indice.json'), indice); }
if (!soAno && !erros.length) { console.log(`${paginas(RAIZ, indice)} páginas estáticas em docs/questoes`); }
if (erros.length) { console.error(`\n${erros.length} problema(s):\n- ${erros.join('\n- ')}`); process.exit(1); }
console.log('Sem problemas.');
