// Transforma os dados de uma questão em HTML. Usado pelo site (navegador) e pelo gerador de páginas estáticas (node).

export function escapar(texto) {
    return String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ⟨12⟩ = número de linha dos textos compartilhados; h_A1 = índice (subscrito); ^{0,5} = expoente que não existe em caractere (com vírgula)
export function formatar(texto) {
    return escapar(texto)
        .replace(/⟨(\d+)⟩/g, '<span class="linha">$1</span>')
        .replace(/([A-Za-z])_([A-Z]\d?)/g, '$1<sub>$2</sub>')
        .replace(/\^\{([^}<]+)\}/g, '<sup>$1</sup>');
}

function imagem(img, base) {
    return `<img src="${base}${escapar(img.src)}" alt="${escapar(img.alt)}" width="${img.largura}" height="${img.altura}" loading="lazy">`;
}

export function blocosHtml(blocos, base = '') {
    return blocos.map((b) => {
        if (b.t === 'img') { return `<figure>${imagem(b, base)}</figure>`; }
        if (b.t === 'f') { return `<p class="fonte">${formatar(b.v)}</p>`; }
        if (/^TEXTO \d$/.test(b.v)) { return `<p class="rotulo-texto">${b.v}</p>`; }
        return `<p>${formatar(b.v)}</p>`;
    }).join('');
}

export function grupoHtml(grupo, base = '', aberto = false) {
    return `<details class="grupo"${aberto ? ' open' : ''}><summary>Texto para as questões ${grupo.de} a ${grupo.ate}</summary>`
        + `<div class="texto-grupo">${blocosHtml(grupo.blocos, base)}</div></details>`;
}

export function alternativaConteudo(alt, base = '') {
    return alt.img ? imagem(alt.img, base) : `<span>${formatar(alt.texto)}</span>`;
}

export function origem(q) {
    const idioma = q.idioma ? ` · ${q.idioma === 'ingles' ? 'inglês' : 'espanhol'}` : '';
    return `ENEM ${q.ano} · ${q.dia}º dia · Questão ${q.numero}${idioma}`;
}

export const NOMES_AREA = {
    LC: 'Linguagens',
    CH: 'Ciências Humanas',
    CN: 'Ciências da Natureza',
    MT: 'Matemática',
};
