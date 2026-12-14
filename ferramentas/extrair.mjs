// Extrai as questões dos cadernos oficiais do INEP (PDF) para um JSON bruto, coluna por coluna, usando o pdftotext (vem com o Git para Windows).
// Uso (Git Bash, na raiz):  node ferramentas/extrair.mjs 2026
// Saída: conteudo/<ano>/bruto.json. O bruto é só o texto automático; figuras e correções ficam em conteudo/<ano>/ajustes.json.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ano = process.argv[2] || '2026';
const conf = JSON.parse(fs.readFileSync(path.join(RAIZ, 'conteudo', ano, 'fontes.json'), 'utf8'));
const pastaPdf = path.join(RAIZ, 'fontes-pdf', ano);

function texto(pdf, args) {
    const r = spawnSync('pdftotext', ['-enc', 'UTF-8', '-layout', ...args, path.join(pastaPdf, pdf), '-'], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
    if (r.status !== 0) { throw new Error(`pdftotext falhou em ${pdf}: ${r.error || r.stderr}`); }
    return r.stdout;
}

// ---------- gabarito: linhas «numero letra [letra]» (as cinco primeiras do dia 1 têm inglês e espanhol)
function lerGabarito(pdf) {
    const mapa = {};
    const re = /(?<![\d/])(\d{1,3})\s+(Anulad[oa]|[A-E])(?:\s+(Anulad[oa]|[A-E]))?(?=\s|$)/g;
    for (const linha of texto(pdf, []).split(/\r?\n/)) {
        for (const m of linha.matchAll(re)) {
            const n = Number(m[1]);
            if (n >= 1 && n <= 180) { mapa[n] = m[3] ? [m[2], m[3]] : [m[2]]; }
        }
    }
    return mapa;
}

// ---------- caderno
const CABECALHO = /^\s*(?:Q\s*)?U\s*E\s*S\s*T\s*[ÃãA]\s*O\s+(\d{1,3})\b\s*(.*)$/i;
// em alguns anos sobra um resto de figura ou de marca antes do cabeçalho, na mesma linha
const CABECALHO_SUJO = /^.{0,60}?QUESTÃO\s+(\d{1,3})\b\s*()$/;
const LIXO = /ENEM\s?2026ENEM|NEM2026ENE|2026ENEM2026|^\s*\*?[A-Z0-9]{8,}\*\s*$|^\s*\f?\s*$/;
const FIM_DE_BLOCO = /^\s*(?:Texto para as Quest|Q?\s*uest[õo\s]+es\s+d\s?e\s+\d+\s+a\s+\d+|CIÊNCIAS\s+(?:HUMANAS|DA NATUREZA)\s+E|MATEMÁTICA E SUAS|LINGUAGENS, CÓDIGOS|PROPOSTA DE REDAÇÃO|INSTRUÇÕES PARA A REDAÇÃO)/i;

// Cadernos de 2022 a 2024 têm uma marca-d'água «ENEM2024ENEM2024…» que se mistura às linhas e empurra o texto de uma coluna para longe
// da margem: tira a marca e, se a coluna inteira ficou deslocada, volta o recuo para zero (mantendo os recuos relativos).
function limparColuna(brutas) {
    const MARCA = /(?:[ENM0-9]{0,8}ENEM ?20\d\d ?){2,}[ENM0-9]{0,8}/g;
    const linhas = brutas.map((bruta) => {
        const l = bruta.replace(/\f/g, '');
        const limpa = l.replace(MARCA, (m) => ' '.repeat(m.length)).replace(/^\s*(?:ENEM ?20\d\d|NEM ?20\d\d ?E?)\s*$/, '');
        // sobra de um ou dois sinais soltos da própria marca
        return limpa !== l && limpa.trim().length <= 3 && !/^[A-E]$/.test(limpa.trim()) ? '' : limpa;
    });
    const recuos = linhas.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length);
    const menor = recuos.length ? Math.min(...recuos) : 0;
    return menor > 6 ? linhas.map((l) => l.slice(menor)) : linhas.map((l) => l.trimEnd());
}

function linhasDoCaderno(cad) {
    const linhas = [];
    for (let p = cad.primeira_pagina; p <= cad.ultima_pagina; p += 1) {
        if ((cad.pular_paginas || []).includes(p)) { continue; }
        const inteira = (cad.largura_total || []).includes(p);
        // as margens do caderno são espelhadas: páginas pares e ímpares têm a divisão das colunas em lugares diferentes
        const margens = conf.margens || { impar: ['287', '280'], par: ['283', '287'] };
        const [mr, ml] = p % 2 ? margens.impar : margens.par;
        const colunas = inteira ? [['T', []]] : [['E', ['-marginr', mr]], ['D', ['-marginl', ml]]];
        for (const [coluna, args] of colunas) {
            const t = texto(cad.prova, ['-f', String(p), '-l', String(p), '-margint', '60', '-marginb', '38', ...args]);
            for (const l of limparColuna(t.split(/\r?\n/))) { linhas.push({ l, p, coluna }); }
        }
    }
    return linhas;
}

function separarQuestoes(linhas) {
    const questoes = [];
    let atual = null;
    for (const item of linhas) {
        const m = item.l.match(CABECALHO) || item.l.match(CABECALHO_SUJO);
        if (m) {
            atual = { numero: Number(m[1]), pagina: item.p, coluna: item.coluna, linhas: [], paginas: [item.p] };
            if (m[2]) { atual.linhas.push(m[2]); }
            questoes.push(atual);
        } else if (atual) {
            if (FIM_DE_BLOCO.test(item.l)) { atual = null; continue; }
            if (/CADERNO\s*\d+\s*[•·-]|\bDIA\s*[•·]|ENEM\s?20\d\dENEM|NEM20\d\dENE|20\d\dENEM20/.test(item.l) || /^\s*\*[A-Z0-9]+\*\s*$/.test(item.l)) { continue; }
            atual.linhas.push(item.l);
            if (!atual.paginas.includes(item.p)) { atual.paginas.push(item.p); }
        }
    }
    return questoes;
}

// Junta as linhas em parágrafos. Linha recuada ou em branco abre parágrafo; linha curta (verso) mantém a quebra;
// a referência bibliográfica (recuada à direita) vira um parágrafo próprio, marcado com «§F ».
const INICIO_FONTE = /(Disponível em:|Acesso em:|^[A-ZÀ-Ú]{2,}[A-ZÀ-Ú'’-]*[,;] )/;
function paragrafos(linhas) {
    const indent = (l) => l.length - l.trimStart().length;
    const cheias = linhas.filter((l) => l.trim());
    if (!cheias.length) { return ''; }
    const contagem = {};
    for (const l of cheias) { contagem[indent(l)] = (contagem[indent(l)] || 0) + 1; }
    const base = Number(Object.entries(contagem).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0]);
    const texto_ = cheias.filter((l) => indent(l) < base + 8 && !INICIO_FONTE.test(l.trim()));
    const maior = Math.max(...(texto_.length ? texto_ : cheias).map((l) => l.trimEnd().length));
    const saida = [];
    let par = '';
    let anterior = 0;
    let fonte = false;
    let branco = false;
    const fechar = () => { if (par) { saida.push(fonte ? `§F ${par.replace(/(^|\s)([B-DF-HJ-NP-TV-Z]) (?=[a-zà-ú]{2})/g, '$1$2')}` : par); } par = ''; fonte = false; };
    const caberia = (t) => anterior + 1 + t.split(' ')[0].length <= maior * 0.92;
    for (const l of linhas) {
        const t = l.trim().replace(/\s{2,}/g, ' ');
        if (!t) { branco = true; continue; }
        const recuo = indent(l);
        // linha em branco só separa parágrafo se a anterior parecia terminar (o pdftotext às vezes a insere no meio do texto)
        if (branco) {
            const continua = !fonte && par && !caberia(t) && recuo < base + 3 && !/[.!?:”"]$/.test(par) && !INICIO_FONTE.test(t);
            if (!continua) { fechar(); }
            branco = false;
        }
        if (!fonte && INICIO_FONTE.test(t) && (recuo >= base + 4 || /Disponível em:|Acesso em:|^[A-ZÀ-Ú]{3,},/.test(t))) { fechar(); fonte = true; par = t; anterior = l.trimEnd().length; continue; }
        if (fonte && !/^TEXTO\b/.test(t)) { par = `${par} ${t}`; anterior = l.trimEnd().length; continue; }
        if (fonte || (par && recuo >= base + 3 && !caberia(t))) { fechar(); }
        if (!par) { par = t; } else if (caberia(t)) { par = `${par}\n${t}`; } else { par = /[A-Za-zÀ-ú]-$/.test(par) ? par + t : `${par} ${t}`; }
        anterior = l.trimEnd().length;
    }
    fechar();
    return saida.join('\n\n');
}

// Texto compartilhado por várias questões (página inteira, com as linhas numeradas). O número vira «⟨n⟩» no início de cada linha.
function lerGrupo(cad, g) {
    const linhas = texto(cad.prova, ['-f', String(g.pagina), '-l', String(g.pagina), '-margint', '60', '-marginb', '38']).split(/\r?\n/).map((l) => l.replace(/\f/g, ''));
    const titulos = [];
    const corpo = [];
    let comecou = false;
    let referencia = [];
    let ultimo = 0;
    for (const l of linhas) {
        const m = l.match(/^\s*(\d{1,2})(\s+)(\S.*)$/);
        if (m && Number(m[1]) === ultimo + 1) {
            ultimo += 1; comecou = true;
            corpo.push({ n: ultimo, novo: (g.paragrafos || []).includes(ultimo), t: m[3].trim().replace(/\s{2,}/g, ' ') });
        } else if (!comecou) {
            const t = l.trim();
            if (t && !/ENEM|NEM20|T\s*ex\s*to para|Quest[õo]es de|CIÊNCIAS|LINGUAGENS|^\*/.test(t)) { titulos.push(t); }
        } else if (l.trim() && !/CADERNO|ENEM|NEM20/.test(l)) {
            referencia.push(l.trim().replace(/\s{2,}/g, ' '));
        }
    }
    let txt = '';
    for (const c of corpo) { txt += `${txt ? (c.novo ? '\n\n' : ' ') : ''}⟨${c.n}⟩${c.t}`; }
    return [...titulos, txt, referencia.length ? `§F ${referencia.join(' ')}` : ''].filter(Boolean).join('\n\n');
}

function separarAlternativas(linhas) {
    const letras = ['A', 'B', 'C', 'D', 'E'];
    const inicio = {};
    let ate = linhas.length;
    for (let k = letras.length - 1; k >= 0; k -= 1) {
        const re = new RegExp(`^\\s{0,6}${letras[k]}(?:\\s+|$)`);
        let i = ate - 1;
        while (i >= 0 && !re.test(linhas[i])) { i -= 1; }
        if (i < 0) { return null; }
        inicio[letras[k]] = i;
        ate = i;
    }
    const alternativas = letras.map((letra, k) => {
        const fim = k < 4 ? inicio[letras[k + 1]] : linhas.length;
        const bloco = linhas.slice(inicio[letra], fim);
        bloco[0] = bloco[0].replace(new RegExp(`^\\s*${letra}\\s*`), '');
        return { letra, texto: bloco.map((l) => l.trim()).filter(Boolean).join(' ').replace(/\s{2,}/g, ' ') };
    });
    return { corpo: linhas.slice(0, inicio.A), alternativas };
}

const saida = [];
const grupos = [];
for (const cad of conf.cadernos) {
    for (const g of cad.grupos || []) { grupos.push({ id: `${ano}-g${g.de}`, de: g.de, ate: g.ate, dia: cad.dia, texto: lerGrupo(cad, g) }); }
    const gab = lerGabarito(cad.gabarito);
    for (const q of separarQuestoes(linhasDoCaderno(cad))) {
        const partes = separarAlternativas(q.linhas);
        const idioma = q.numero <= 5 && cad.dia === 1 ? (saida.some((x) => x.dia === 1 && x.numero === q.numero) ? 'espanhol' : 'ingles') : null;
        const g = gab[q.numero] || [];
        saida.push({
            id: `${ano}-${q.numero}${idioma ? `-${idioma}` : ''}`,
            dia: cad.dia, numero: q.numero, idioma, pagina: q.pagina, paginas: q.paginas, coluna: q.coluna,
            gabarito: (idioma === 'espanhol' ? g[1] : g[0]) || null,
            enunciado: paragrafos(partes ? partes.corpo : q.linhas),
            alternativas: partes ? partes.alternativas : [],
        });
    }
}
fs.writeFileSync(path.join(RAIZ, 'conteudo', ano, 'bruto.json'), JSON.stringify({ questoes: saida, grupos }, null, 1), 'utf8');

const semAlt = saida.filter((q) => q.alternativas.length !== 5).map((q) => q.id);
const altVazia = saida.filter((q) => q.alternativas.some((a) => !a.texto)).map((q) => q.id);
const semGab = saida.filter((q) => !q.gabarito).map((q) => q.id);
console.log(`${saida.length} itens (esperado 185). Sem 5 alternativas: ${semAlt.join(', ') || 'nenhum'}`);
console.log(`Alternativa vazia (figura/fórmula): ${altVazia.join(', ') || 'nenhuma'}`);
console.log(`Sem gabarito: ${semGab.join(', ') || 'nenhum'}`);
