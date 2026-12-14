// Aplicação do site (sem bibliotecas). Telas: início, prova, resultado, histórico e sobre. Tudo fica no aparelho (localStorage).
import { alternativaConteudo, blocosHtml, escapar, grupoHtml, NOMES_AREA, origem } from './render.js';
import { corrigir, duracaoSegundos, formatarTempo, montar, situacao, TEMPOS } from './simulado.js';

const raiz = document.getElementById('conteudo');
const anuncio = document.getElementById('anuncio');
const dialogo = document.getElementById('dialogo');
let indice = null;
let porId = new Map();
let relogio = null;
const cache = new Map();

// ───────── armazenamento (se o navegador bloquear, o site funciona sem guardar)
const ler = (chave, padrao) => { try { return JSON.parse(localStorage.getItem(chave)) ?? padrao; } catch { return padrao; } };
const gravar = (chave, valor) => { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch { /* segue sem guardar */ } };
let atual = ler('en:atual', null);

// ───────── dados (um arquivo por questão: só baixa o que vai usar)
async function json(url) {
    if (!cache.has(url)) {
        cache.set(url, fetch(url).then((r) => { if (!r.ok) { throw new Error(`Não foi possível carregar ${url}`); } return r.json(); }));
        cache.get(url).catch(() => cache.delete(url));
    }
    return cache.get(url);
}
const arquivo = (id) => { const [ano, ...resto] = id.split('-'); return `dados/${ano}/${resto.join('-')}.json`; };

const opcoesHtml = (lista) => lista.map(([v, t]) => `<option value="${escapar(v)}">${escapar(t)}</option>`).join('');

const duracaoTexto = (min) => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
const respondidas = () => { const n = Object.keys(atual.respostas).length; return `${n} ${n === 1 ? 'respondida' : 'respondidas'}`; };

// ───────── início
function telaInicio() {
    const anos = indice.anos.map((a) => a.ano);
    const escolhido = ler('en:ano', anos[0]);
    const materias = [...new Set(indice.questoes.map((q) => q.m))].filter((m) => !['Inglês', 'Espanhol'].includes(m)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const erros = Object.values(ler('en:vistos', {})).filter((v) => !v.certo).length;
    const andamento = atual && !atual.fim ? `<section class="cartao destaque"><h2>Simulado em andamento</h2><p>${escapar(atual.titulo)} · ${Object.keys(atual.respostas).length} de ${atual.ids.length} respondidas.</p>
        <p class="botoes"><a class="botao primario" href="#/prova">Continuar</a> <button type="button" class="botao" data-acao="descartar">Descartar</button></p></section>` : '';
    raiz.innerHTML = `
    <h1>Simulados do ENEM, com as provas oficiais</h1>
    <p class="suave">Provas do ENEM ${anos[0]} e dos ${anos.length - 1} anos anteriores (${anos[anos.length - 1]} a ${anos[0]}). Escolha um ano ou misture todos. Grátis, sem cadastro; suas respostas ficam só neste aparelho.</p>
    ${andamento}
    <form id="preferencias" class="preferencias">
        <label>Ano da prova <select name="ano">${[...anos.map((a) => [a, `ENEM ${a}`]), [0, 'Misturar todos os anos']].map(([v, t]) => `<option value="${v}"${v === escolhido ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
        <label>Língua estrangeira <select name="idioma">${opcoesHtml([['ing', 'Inglês'], ['esp', 'Espanhol']])}</select></label>
        <label class="marcar"><input type="checkbox" name="semTempo"> Sem cronômetro</label>
    </form>
    <div class="grade">
        ${[1, 2].map((d) => `<section class="cartao"><h2>${d}º dia completo</h2><p>${d === 1 ? 'Linguagens e Ciências Humanas' : 'Ciências da Natureza e Matemática'} · 90 questões · ${duracaoTexto(TEMPOS[`dia${d}`])}${d === 1 ? ' (o tempo oficial inclui a redação)' : ''}</p>
            <button type="button" class="botao primario" data-acao="iniciar" data-tipo="dia" data-dia="${d}">Começar ${d}º dia</button></section>`).join('')}
        <section class="cartao"><h2>Uma área</h2><p>45 questões em 2h30.</p>
            <label>Área <select id="area">${opcoesHtml(Object.entries(NOMES_AREA))}</select></label>
            <button type="button" class="botao primario" data-acao="iniciar" data-tipo="area">Começar a área</button></section>
        <section class="cartao"><h2>Treino rápido</h2><p>Sorteia primeiro o que você ainda não viu ou errou. 3 minutos por questão.</p>
            <label>Matéria <select id="materia"><option value="">Todas</option>${opcoesHtml(materias.map((m) => [m, m]))}</select></label>
            <label>Questões <select id="quantidade">${opcoesHtml([['10', '10'], ['20', '20'], ['5', '5']])}</select></label>
            <button type="button" class="botao primario" data-acao="iniciar" data-tipo="rapido">Começar treino</button></section>
        <section class="cartao"><h2>Revisar erros</h2><p>${erros ? `${erros} ${erros === 1 ? 'questão errada' : 'questões erradas'} para refazer.` : 'Ainda não há questões erradas.'}</p>
            <button type="button" class="botao primario" data-acao="iniciar" data-tipo="erros" ${erros ? '' : 'disabled'}>Refazer meus erros</button></section>
    </div>`;
}

function iniciar(dados) {
    const form = document.getElementById('preferencias');
    const opcoes = { tipo: dados.tipo, idioma: form.idioma.value, semTempo: form.semTempo.checked, ano: Number(form.ano.value) };
    const prova = opcoes.ano ? `ENEM ${opcoes.ano}` : 'ENEM, anos misturados';
    let titulo;
    if (dados.tipo === 'dia') {
        opcoes.dia = Number(dados.dia);
        titulo = `${prova}: ${opcoes.dia}º dia`;
    } else if (dados.tipo === 'area') {
        opcoes.area = document.getElementById('area').value;
        titulo = `${NOMES_AREA[opcoes.area]} (${prova})`;
    } else if (dados.tipo === 'rapido') {
        opcoes.materia = document.getElementById('materia').value;
        opcoes.quantidade = Number(document.getElementById('quantidade').value);
        titulo = `Treino rápido${opcoes.materia ? `: ${opcoes.materia}` : ''} (${prova})`;
    } else {
        opcoes.quantidade = 45;
        titulo = 'Revisão dos erros';
    }
    const ids = montar(indice.questoes, opcoes, ler('en:vistos', {}));
    if (!ids.length) { avisar('Não há questões para essa escolha.'); return; }
    atual = { chave: Date.now().toString(36), titulo, ids, respostas: {}, marcadas: {}, posicao: 0, inicio: Date.now(), duracao: duracaoSegundos(opcoes, ids.length), fim: null };
    gravar('en:atual', atual);
    location.hash = '#/prova';
}

// ───────── prova
async function telaProva() {
    if (!atual || atual.fim) { location.hash = atual?.fim ? `#/resultado/${atual.chave}` : '#/'; return; }
    const id = atual.ids[atual.posicao];
    const q = await json(arquivo(id));
    const grupo = q.grupo ? await json(arquivo(q.grupo)) : null;
    if (atual.ids[atual.posicao] !== id) { return; }
    const marcada = atual.marcadas[id];
    raiz.innerHTML = `
    <h1 class="somente-leitor">${escapar(atual.titulo)}</h1>
    <div class="barra">
        <span><strong>${atual.posicao + 1}</strong> de ${atual.ids.length} · ${respondidas()}</span>
        <span id="tempo" class="tempo" role="timer" aria-label="Tempo restante"></span>
        <button type="button" class="botao" data-acao="grade" aria-haspopup="dialog">Questões</button>
    </div>
    <article class="questao">
        <p class="selo">${escapar(origem(q))}${q.idioma ? '' : ` · ${escapar(q.materia)}`}</p>
        ${grupo ? grupoHtml(grupo, '', atual.ids.indexOf(id) === atual.ids.findIndex((x) => porId.get(x)?.gr === porId.get(id).gr)) : ''}
        ${blocosHtml(q.blocos)}
        <fieldset class="alternativas"><legend class="somente-leitor">Alternativas da questão ${q.numero}</legend>
            ${q.alternativas.map((a) => `<label class="alternativa${a.img ? ' com-figura' : ''}"><input type="radio" name="resposta" value="${a.letra}" ${atual.respostas[id] === a.letra ? 'checked' : ''}><span class="letra">${a.letra}</span>${alternativaConteudo(a)}</label>`).join('')}
        </fieldset>
        <p class="botoes"><button type="button" class="botao" data-acao="limpar">Limpar resposta</button>
            <button type="button" class="botao" data-acao="marcar" aria-pressed="${!!marcada}">${marcada ? '★ Marcada para revisar' : '☆ Marcar para revisar'}</button></p>
    </article>
    <nav class="rodape-prova" aria-label="Navegação entre questões">
        <button type="button" class="botao" data-acao="anterior" ${atual.posicao === 0 ? 'disabled' : ''}>Anterior</button>
        <button type="button" class="botao" data-acao="finalizar">Finalizar</button>
        <button type="button" class="botao primario" data-acao="proxima" ${atual.posicao === atual.ids.length - 1 ? 'disabled' : ''}>Próxima</button>
    </nav>`;
    anuncio.textContent = `Questão ${atual.posicao + 1} de ${atual.ids.length}`;
    tique();
    clearInterval(relogio);
    relogio = setInterval(tique, 1000);
}

function tique() {
    const alvo = document.getElementById('tempo');
    if (!atual || atual.fim || !alvo) { return; }
    const passado = (Date.now() - atual.inicio) / 1000;
    if (atual.duracao === null) { alvo.textContent = `${formatarTempo(passado)} (sem limite)`; return; }
    const resta = atual.duracao - passado;
    if (resta <= 0) { finalizar(); return; }
    alvo.textContent = `${resta <= 300 ? '⚠ ' : ''}${formatarTempo(resta)}`;
    alvo.classList.toggle('pouco', resta <= 300);
    for (const [limite, texto] of [[300, 'Faltam 5 minutos'], [60, 'Falta 1 minuto']]) {
        if (Math.round(resta) === limite) { anuncio.textContent = texto; }
    }
}

function ir(posicao) {
    atual.posicao = Math.max(0, Math.min(atual.ids.length - 1, posicao));
    gravar('en:atual', atual);
    telaProva().then(() => window.scrollTo(0, 0)).catch(falha);
}

function abrirGrade() {
    dialogo.innerHTML = `<h2>Questões</h2><p class="suave">Preenchida = respondida · ★ = revisar</p><div class="numeros">${atual.ids.map((id, i) => {
        const respondida = !!atual.respostas[id];
        return `<button type="button" data-acao="ir" data-pos="${i}" class="${respondida ? 'respondida' : ''}${i === atual.posicao ? ' aqui' : ''}" aria-label="Questão ${i + 1}, ${respondida ? 'respondida' : 'em branco'}${atual.marcadas[id] ? ', marcada para revisar' : ''}">${i + 1}${atual.marcadas[id] ? '★' : ''}</button>`;
    }).join('')}</div><p class="botoes"><button type="button" class="botao" data-acao="fechar" autofocus>Fechar</button></p>`;
    dialogo.showModal();
}

function confirmarFim() {
    const branco = atual.ids.length - Object.keys(atual.respostas).length;
    dialogo.innerHTML = `<h2>Finalizar o simulado?</h2><p>${branco ? `${branco} ${branco === 1 ? 'questão está' : 'questões estão'} em branco.` : 'Todas as questões foram respondidas.'}</p>
        <p class="botoes"><button type="button" class="botao" data-acao="fechar" autofocus>Voltar à prova</button> <button type="button" class="botao primario" data-acao="confirmar">Finalizar</button></p>`;
    dialogo.showModal();
}

function finalizar() {
    clearInterval(relogio);
    if (dialogo.open) { dialogo.close(); }
    atual.fim = Date.now();
    const r = corrigir(indice.questoes, atual.ids, atual.respostas);
    const vistos = ler('en:vistos', {});
    for (const q of r.questoes) {
        if (q.situacao !== 'branco') { vistos[q.id] = { certo: q.situacao !== 'errada', quando: atual.fim }; }
    }
    gravar('en:vistos', vistos);
    const historico = ler('en:historico', []).filter((h) => h.chave !== atual.chave);
    historico.unshift(atual);
    gravar('en:historico', historico.slice(0, 50));
    gravar('en:atual', atual);
    location.hash = `#/resultado/${atual.chave}`;
}

// ───────── resultado
function linhasDesempenho(grupos, nomes = {}) {
    return Object.entries(grupos).sort((a, b) => b[1].total - a[1].total).map(([chave, v]) => `<tr><th scope="row">${escapar(nomes[chave] || chave)}</th><td>${v.certas}/${v.total}</td><td>${Math.round((100 * v.certas) / v.total)}%</td></tr>`).join('');
}

async function telaResultado(chave) {
    const t = atual?.chave === chave && atual.fim ? atual : ler('en:historico', []).find((h) => h.chave === chave);
    if (!t) { location.hash = '#/'; return; }
    const r = corrigir(indice.questoes, t.ids, t.respostas);
    const tabela = (titulo, corpo) => `<div class="rolavel" tabindex="0" role="region" aria-label="${titulo}"><table><thead><tr><th scope="col">${titulo}</th><th scope="col">Acertos</th><th scope="col">%</th></tr></thead><tbody>${corpo}</tbody></table></div>`;
    const nomes = { certa: '✓ Certa', errada: '✗ Errada', branco: '— Em branco', anulada: '✓ Anulada' };
    raiz.innerHTML = `
    <h1>Resultado: ${escapar(t.titulo)}</h1>
    <section class="cartao destaque"><p class="nota">${r.certas} <span>de ${r.total} acertos</span></p>
        <p>${r.erradas} erradas · ${r.branco} em branco · tempo ${formatarTempo(Math.min((t.fim - t.inicio) / 1000, t.duracao ?? Infinity))}</p>
        <p class="suave">A nota oficial do ENEM usa a TRI, que pesa cada questão de um modo. Este site não calcula a TRI, por isso aqui aparecem só os acertos.</p></section>
    ${tabela('Área', linhasDesempenho(r.areas, NOMES_AREA))}
    ${tabela('Matéria', linhasDesempenho(r.materias))}
    <h2>Correção</h2>
    <p class="botoes" role="group" aria-label="Filtrar questões">${[['', 'Todas'], ['errada', 'Erradas'], ['branco', 'Em branco'], ['certa', 'Certas']].map(([v, n]) => `<button type="button" class="botao" data-acao="filtrar" data-filtro="${v}" aria-pressed="${v === ''}">${n}</button>`).join('')}</p>
    <ol class="correcao">${r.questoes.map((q) => `<li data-situacao="${q.situacao}"><details data-id="${q.id}"><summary><span>${escapar(origem({ ano: porId.get(q.id).a, dia: porId.get(q.id).d, numero: porId.get(q.id).n }))}</span> <span class="marca ${q.situacao}">${nomes[q.situacao]}</span></summary><div class="corpo">Carregando…</div></details></li>`).join('')}</ol>
    <p class="botoes"><a class="botao primario" href="#/">Fazer outro simulado</a></p>`;
    for (const d of raiz.querySelectorAll('.correcao details')) {
        d.addEventListener('toggle', () => { if (d.open) { corrigida(d, t).catch(falha); } });
    }
}

async function corrigida(detalhe, tentativa) {
    if (detalhe.dataset.pronta) { return; }
    const q = await json(arquivo(detalhe.dataset.id));
    const grupo = q.grupo ? await json(arquivo(q.grupo)) : null;
    const resposta = tentativa.respostas[q.id];
    const s = situacao(porId.get(q.id), resposta);
    detalhe.querySelector('.corpo').innerHTML = `${grupo ? grupoHtml(grupo) : ''}${blocosHtml(q.blocos)}
        <ul class="gabarito">${q.alternativas.map((a) => {
            const certa = a.letra === q.gabarito;
            const sua = a.letra === resposta;
            const rotulo = certa ? (sua ? 'Sua resposta, correta' : 'Resposta correta') : sua ? 'Sua resposta' : '';
            return `<li class="${certa ? 'certa' : ''}${sua && !certa ? ' errada' : ''}"><span class="letra">${a.letra}</span>${alternativaConteudo(a)}${rotulo ? `<strong class="rotulo">${rotulo}</strong>` : ''}</li>`;
        }).join('')}</ul>
        <p class="fonte">${s === 'anulada' ? 'Questão anulada pelo Inep. ' : `Gabarito oficial: ${q.gabarito}. `}<a href="${escapar(indice.anos.find((a) => a.ano === q.ano).cadernos.find((c) => c.dia === q.dia).url)}" rel="noopener" target="_blank">Caderno oficial (PDF)</a></p>`;
    detalhe.dataset.pronta = '1';
}

// ───────── histórico e sobre
function telaHistorico() {
    const historico = ler('en:historico', []);
    raiz.innerHTML = `<h1>Meu histórico</h1>${historico.length ? `<ul class="historico">${historico.map((t) => {
        const r = corrigir(indice.questoes, t.ids, t.respostas);
        return `<li><a href="#/resultado/${t.chave}">${escapar(t.titulo)}</a> <span class="suave">${new Date(t.fim).toLocaleString('pt-BR')} · ${r.certas}/${r.total}</span></li>`;
    }).join('')}</ul><p><button type="button" class="botao" data-acao="apagar">Apagar histórico</button></p>` : '<p>Nenhum simulado finalizado ainda.</p>'}`;
}

function telaSobre() {
    raiz.innerHTML = `<h1>Sobre e fontes</h1>
    <p>Questões das provas do Exame Nacional do Ensino Médio (ENEM) publicadas pelo Inep, transcritas do caderno oficial, com o gabarito oficial. Uso com base na Lei nº 9.610/1998 e na Lei de Acesso à Informação (Lei nº 12.527/2011). Textos e imagens citados nas provas pertencem aos seus autores, indicados em cada questão.</p>
    <p>Este site <strong>não tem vínculo com o Inep nem com o MEC</strong>. A transcrição é conferida contra o caderno, mas pode ter erros: vale sempre o caderno oficial.</p>
    <p>A matéria de cada questão é uma classificação nossa (o Inep informa apenas a área).</p>
    <ul>${indice.anos.map((a) => `<li>ENEM ${a.ano}: <a href="${escapar(a.fonte)}" rel="noopener" target="_blank">página oficial</a>; ${a.cadernos.map((c) => `<a href="${escapar(c.url)}" rel="noopener" target="_blank">${c.dia}º dia, caderno ${escapar(c.caderno)}</a>`).join(', ')}</li>`).join('')}</ul>
    <p>Suas respostas e o histórico ficam só no seu aparelho. Não há cadastro, anúncios nem medição de acessos.</p>
    <p><a href="questoes/index.html">Lista de todas as questões</a></p>`;
}

// ───────── navegação e eventos
function avisar(texto) { anuncio.textContent = texto; dialogo.innerHTML = `<p>${escapar(texto)}</p><p class="botoes"><button type="button" class="botao" data-acao="fechar" autofocus>Fechar</button></p>`; dialogo.showModal(); }
function falha(erro) { console.error(erro); raiz.innerHTML = '<h1>Algo deu errado</h1><p role="alert">Não foi possível carregar os dados. Verifique a conexão e <a href="">recarregue a página</a>.</p>'; }

async function rotear() {
    clearInterval(relogio);
    if (dialogo.open) { dialogo.close(); }
    const [, tela, chave] = location.hash.split('/');
    document.body.classList.toggle('em-prova', tela === 'prova');
    if (tela === 'prova') { await telaProva(); } else if (tela === 'resultado') { await telaResultado(chave); } else if (tela === 'historico') { telaHistorico(); } else if (tela === 'sobre') { telaSobre(); } else { telaInicio(); }
    window.scrollTo(0, 0);
}

const acoes = {
    iniciar: (el) => iniciar(el.dataset),
    descartar: () => { atual = null; gravar('en:atual', null); telaInicio(); },
    anterior: () => ir(atual.posicao - 1),
    proxima: () => ir(atual.posicao + 1),
    ir: (el) => { dialogo.close(); ir(Number(el.dataset.pos)); },
    grade: abrirGrade,
    fechar: () => dialogo.close(),
    finalizar: confirmarFim,
    confirmar: finalizar,
    limpar: () => { delete atual.respostas[atual.ids[atual.posicao]]; ir(atual.posicao); },
    marcar: () => { const id = atual.ids[atual.posicao]; if (atual.marcadas[id]) { delete atual.marcadas[id]; } else { atual.marcadas[id] = true; } ir(atual.posicao); },
    filtrar: (el) => {
        for (const b of raiz.querySelectorAll('[data-filtro]')) { b.setAttribute('aria-pressed', String(b === el)); }
        for (const li of raiz.querySelectorAll('.correcao li[data-situacao]')) { li.hidden = !!el.dataset.filtro && li.dataset.situacao !== el.dataset.filtro; }
    },
    apagar: () => { if (window.confirm('Apagar o histórico e os erros guardados neste aparelho?')) { gravar('en:historico', []); gravar('en:vistos', {}); telaHistorico(); } },
    tema: () => {
        const escuro = document.documentElement.dataset.tema !== 'escuro';
        document.documentElement.dataset.tema = escuro ? 'escuro' : '';
        try { localStorage.setItem('en:tema', escuro ? 'escuro' : 'claro'); } catch { /* sem armazenamento */ }
        rotuloTema();
    },
};
function rotuloTema() { document.querySelector('[data-acao="tema"]').textContent = document.documentElement.dataset.tema === 'escuro' ? 'Modo claro' : 'Modo escuro'; }

document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-acao]');
    if (el && !el.disabled) { acoes[el.dataset.acao]?.(el); }
});
document.addEventListener('change', (e) => {
    if (e.target.name === 'ano') { gravar('en:ano', Number(e.target.value)); return; }
    if (e.target.name !== 'resposta' || !atual || atual.fim) { return; }
    atual.respostas[atual.ids[atual.posicao]] = e.target.value;
    gravar('en:atual', atual);
    const contagem = raiz.querySelector('.barra span');
    if (contagem) { contagem.innerHTML = `<strong>${atual.posicao + 1}</strong> de ${atual.ids.length} · ${respondidas()}`; }
});
dialogo.addEventListener('click', (e) => { if (e.target === dialogo) { dialogo.close(); } });
window.addEventListener('hashchange', () => { rotear().catch(falha); });

rotuloTema();
json('dados/indice.json').then((dados) => {
    indice = dados;
    porId = new Map(dados.questoes.map((q) => [q.id, q]));
    return rotear();
}).catch(falha);
