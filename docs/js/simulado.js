// Regras do simulado: sorteio, tempo e correção. Funções puras (sem tela), testadas em test/simulado.test.mjs.
// `itens` = indice.questoes: { id, n (número), a (ano), d (dia), ar (área), m (matéria), l (idioma: ''|'ing'|'esp'), g (gabarito ou '*'), gr (grupo) }

export const TEMPOS = { dia1: 330, dia2: 300, area: 150, porQuestao: 3 };

// Embaralha sem alterar a lista original (Fisher-Yates)
export function embaralhar(lista, aleatorio = Math.random) {
    const c = [...lista];
    for (let i = c.length - 1; i > 0; i -= 1) {
        const j = Math.floor(aleatorio() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
}

const doIdioma = (item, idioma) => !item.l || item.l === idioma;
const ordemDaProva = (x, y) => y.a - x.a || x.n - y.n;

/**
 * Sorteio inteligente: primeiro o que a pessoa nunca viu, depois o que errou na última vez, por último o que acertou.
 * `vistos` = { id: { certo: boolean, quando: número } }
 */
export function priorizar(itens, vistos = {}, aleatorio = Math.random) {
    const nivel = (i) => (!vistos[i.id] ? 0 : vistos[i.id].certo ? 2 : 1);
    return embaralhar(itens, aleatorio).sort((x, y) => nivel(x) - nivel(y) || (vistos[x.id]?.quando || 0) - (vistos[y.id]?.quando || 0));
}

// Estrutura da prova: 45 questões por área; em Linguagens, 5 delas são de língua estrangeira.
const AREAS_DO_DIA = { 1: ['LC', 'CH'], 2: ['CN', 'MT'] };
const COTA_AREA = 45;
const COTA_IDIOMA = 5;

// Uma área completa. Com um ano só, sai a área inteira daquela prova; misturando anos, sorteia a mesma quantidade entre eles.
function areaCompleta(base, area, vistos, aleatorio) {
    const daArea = base.filter((i) => i.ar === area);
    const sortear = (lista, quantos) => priorizar(lista, vistos, aleatorio).slice(0, quantos).sort(ordemDaProva);
    const lingua = sortear(daArea.filter((i) => i.l), COTA_IDIOMA);
    const demais = sortear(daArea.filter((i) => !i.l), COTA_AREA - (area === 'LC' ? COTA_IDIOMA : 0));
    return [...lingua, ...demais];
}

/**
 * opcoes: { tipo: 'dia'|'area'|'rapido'|'erros', ano, dia, area, materia, quantidade, idioma }
 * Sem `ano`, mistura as provas de todos os anos. A revisão de erros usa sempre todos os anos.
 * Devolve os ids na ordem em que serão respondidos.
 */
export function montar(itens, opcoes, vistos = {}, aleatorio = Math.random) {
    const idioma = opcoes.idioma || 'ing';
    let base = itens.filter((i) => doIdioma(i, idioma));
    if (opcoes.ano && opcoes.tipo !== 'erros') { base = base.filter((i) => i.a === opcoes.ano); }
    if (opcoes.tipo === 'dia') { return AREAS_DO_DIA[opcoes.dia].flatMap((area) => areaCompleta(base, area, vistos, aleatorio)).map((i) => i.id); }
    if (opcoes.tipo === 'area') { return areaCompleta(base, opcoes.area, vistos, aleatorio).map((i) => i.id); }
    if (opcoes.materia) { base = itens.filter((i) => i.m === opcoes.materia && (!opcoes.ano || i.a === opcoes.ano)); }
    if (opcoes.tipo === 'erros') { base = base.filter((i) => vistos[i.id] && !vistos[i.id].certo); }
    return priorizar(base, vistos, aleatorio).slice(0, opcoes.quantidade || 10).sort(ordemDaProva).map((i) => i.id);
}

export function duracaoSegundos(opcoes, total) {
    if (opcoes.semTempo) { return null; }
    if (opcoes.tipo === 'dia') { return TEMPOS[`dia${opcoes.dia}`] * 60; }
    if (opcoes.tipo === 'area') { return TEMPOS.area * 60; }
    return total * TEMPOS.porQuestao * 60;
}

// certa | errada | branco | anulada (anulada conta como acerto, como no critério do CNU Fácil)
export function situacao(item, resposta) {
    if (item.g === '*') { return 'anulada'; }
    if (!resposta) { return 'branco'; }
    return resposta === item.g ? 'certa' : 'errada';
}

export function corrigir(itens, ids, respostas) {
    const mapa = new Map(itens.map((i) => [i.id, i]));
    const zero = () => ({ total: 0, certas: 0, erradas: 0, branco: 0 });
    const resultado = { ...zero(), areas: {}, materias: {}, questoes: [] };
    for (const id of ids) {
        const item = mapa.get(id);
        if (!item) { continue; }
        const s = situacao(item, respostas[id]);
        resultado.questoes.push({ id, situacao: s, resposta: respostas[id] || null });
        for (const alvo of [resultado, (resultado.areas[item.ar] ||= zero()), (resultado.materias[item.m] ||= zero())]) {
            alvo.total += 1;
            if (s === 'certa' || s === 'anulada') { alvo.certas += 1; } else if (s === 'errada') { alvo.erradas += 1; } else { alvo.branco += 1; }
        }
    }
    return resultado;
}

export function formatarTempo(segundos) {
    const s = Math.max(0, Math.round(segundos));
    const h = Math.floor(s / 3600);
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    return `${h}:${m}:${String(s % 60).padStart(2, '0')}`;
}
