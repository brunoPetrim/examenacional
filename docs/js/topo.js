// Cabeçalho de todas as páginas: menu no celular e botão de modo escuro. Script comum (não é módulo), para valer também nas páginas estáticas.
(() => {
    const raiz = document.documentElement;
    const menu = document.getElementById('menu-principal');
    const botao = document.querySelector('.botao-menu');
    const tema = document.querySelector('.botao-tema');

    const abrir = (aberto) => {
        menu.classList.toggle('aberto', aberto);
        botao.setAttribute('aria-expanded', String(aberto));
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    };
    botao.addEventListener('click', () => abrir(botao.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a, button')) { abrir(false); } });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrir(false); botao.focus(); } });

    tema.addEventListener('click', () => {
        const escuro = raiz.dataset.tema !== 'escuro';
        raiz.dataset.tema = escuro ? 'escuro' : '';
        try { localStorage.setItem('en:tema', escuro ? 'escuro' : 'claro'); } catch { /* sem armazenamento */ }
    });
})();
