// node --test test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { corrigir, duracaoSegundos, montar, priorizar } from '../docs/js/simulado.js';

const indice = JSON.parse(fs.readFileSync(new URL('../docs/dados/indice.json', import.meta.url)));
const itens = indice.questoes;

test('2026 tem 185 itens: 90 por dia mais as 5 da outra língua', () => {
    const a = itens.filter((i) => i.a === 2026);
    assert.equal(a.length, 185);
    assert.equal(montar(a, { tipo: 'dia', ano: 2026, dia: 1, idioma: 'ing' }).length, 90);
    assert.equal(montar(a, { tipo: 'dia', ano: 2026, dia: 2 }).length, 90);
});

test('a língua escolhida entra e a outra não', () => {
    const ids = montar(itens, { tipo: 'dia', ano: 2026, dia: 1, idioma: 'esp' });
    assert.ok(ids.includes('2026-1-espanhol'));
    assert.ok(!ids.includes('2026-1-ingles'));
});

test('gabarito confere em questões de resposta calculável', () => {
    const g = (id) => itens.find((i) => i.id === id).g;
    assert.equal(g('2026-100'), 'E'); // água: cerca de 56 mol/L
    assert.equal(g('2026-140'), 'C'); // mediana de 44, 44, 48, 52, 56, 62 = 50
    assert.equal(g('2026-143'), 'C'); // 22,5 L × R$ 1,98 = R$ 44,55
    assert.equal(g('2026-144'), 'B'); // 22 3/4 = 22,75
    assert.equal(g('2026-162'), 'C'); // 0,75 µm = 7,5 × 10⁻⁴ mm
    assert.equal(g('2026-163'), 'C'); // um trilionésimo: 12 zeros
});

test('o sorteio traz primeiro o nunca visto, depois o erro e por último o acerto', () => {
    const tres = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    const ordem = priorizar(tres, { a: { certo: true, quando: 1 }, b: { certo: false, quando: 2 } }, () => 0.5).map((i) => i.id);
    assert.deepEqual(ordem, ['c', 'b', 'a']);
});

test('treino por matéria não repete e respeita a quantidade', () => {
    const ids = montar(itens, { tipo: 'rapido', materia: 'Física', quantidade: 10 });
    assert.equal(ids.length, 10);
    assert.equal(new Set(ids).size, 10);
    assert.ok(ids.every((id) => itens.find((i) => i.id === id).m === 'Física'));
});

test('correção conta certas, erradas e em branco por área', () => {
    const tres = [{ id: 'x', ar: 'MT', m: 'm', g: 'A' }, { id: 'y', ar: 'MT', m: 'm', g: 'B' }, { id: 'z', ar: 'CN', m: 'n', g: '*' }];
    const r = corrigir(tres, ['x', 'y', 'z'], { x: 'A' });
    assert.deepEqual([r.certas, r.erradas, r.branco], [2, 0, 1]);
    assert.deepEqual(r.areas.MT, { total: 2, certas: 1, erradas: 0, branco: 1 });
});

test('tempo: dia oficial, por questão e sem limite', () => {
    assert.equal(duracaoSegundos({ tipo: 'dia', dia: 1 }, 90), 330 * 60);
    assert.equal(duracaoSegundos({ tipo: 'rapido' }, 10), 30 * 60);
    assert.equal(duracaoSegundos({ tipo: 'area', semTempo: true }, 45), null);
});

test('todo arquivo de questão e toda figura existem', () => {
    for (const i of itens) {
        const [ano, ...resto] = i.id.split('-');
        const q = JSON.parse(fs.readFileSync(new URL(`../docs/dados/${ano}/${resto.join('-')}.json`, import.meta.url)));
        const imagens = [...q.blocos.filter((b) => b.t === 'img'), ...q.alternativas.filter((a) => a.img).map((a) => a.img)];
        for (const img of imagens) {
            assert.ok(fs.existsSync(new URL(`../docs/${img.src}`, import.meta.url)), `${i.id}: falta ${img.src}`);
            assert.ok(img.alt.length > 10, `${i.id}: figura sem descrição`);
        }
    }
});

// duas provas fictícias com a mesma estrutura da real, para testar a mistura de anos
const provaFicticia = (a) => [
    ...Array.from({ length: 180 }, (_, k) => {
        const n = k + 1;
        return { id: `${a}-${n}`, n, a, d: n <= 90 ? 1 : 2, ar: ['LC', 'CH', 'CN', 'MT'][Math.floor(k / 45)], m: 'x', l: n <= 5 ? 'ing' : '', g: 'A' };
    }),
    ...[1, 2, 3, 4, 5].map((n) => ({ id: `${a}-${n}-espanhol`, n, a, d: 1, ar: 'LC', m: 'Espanhol', l: 'esp', g: 'A' })),
];
const duas = [...provaFicticia(2001), ...provaFicticia(2002)];
const porId = new Map(duas.map((i) => [i.id, i]));

test('misturando anos, o dia mantém a estrutura da prova', () => {
    const q = montar(duas, { tipo: 'dia', dia: 1, ano: 0, idioma: 'esp' }).map((id) => porId.get(id));
    assert.equal(q.length, 90);
    assert.equal(new Set(q.map((i) => i.id)).size, 90);
    assert.ok(q.slice(0, 5).every((i) => i.l === 'esp'));
    assert.ok(q.slice(5, 45).every((i) => i.ar === 'LC' && !i.l));
    assert.ok(q.slice(45).every((i) => i.ar === 'CH'));
    assert.deepEqual([...new Set(q.map((i) => i.a))].sort(), [2001, 2002]);
});

test('uma área: 45 questões, do ano escolhido ou misturadas', () => {
    const umAno = montar(duas, { tipo: 'area', area: 'MT', ano: 2001 });
    assert.equal(umAno.length, 45);
    assert.ok(umAno.every((id) => porId.get(id).a === 2001));
    assert.equal(montar(duas, { tipo: 'area', area: 'MT', ano: 0 }).length, 45);
});
