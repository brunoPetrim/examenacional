# Exame Nacional

Simulados gratuitos do **ENEM** com as questões e o gabarito oficiais do Inep. Site estático: não há servidor nem banco de dados, e as respostas ficam só no aparelho de quem usa.

- ENEM 2022 a 2026 completos (os dois dias, com inglês ou espanhol): 925 itens. Dá para escolher o ano ou misturar.
- Dia completo com o tempo oficial, por área, treino rápido por matéria e revisão dos erros.
- Uma página por questão, sem JavaScript, em `docs/questoes/`.

## Para usar
Basta abrir <https://examenacional.com.br>. Funciona direto no navegador: quem faz o simulado não instala nada.

## Só para quem mantém o projeto
O que vem abaixo é para conferir mudanças no computador antes de publicar (Node 20 ou mais novo, nenhum pacote para instalar):

```
npm run servir     # http://localhost:3300
npm test
```

## Publicar
GitHub → Settings → Pages → *Deploy from a branch* → `main`, pasta **`/docs`** (na raiz aparece só este README). Endereço: <https://examenacional.com.br> (`docs/CNAME`).

## Fontes e direitos
Provas e gabaritos: [Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos). Textos e imagens citados nas provas pertencem aos seus autores.
Este projeto não tem vínculo com o Inep nem com o MEC. A transcrição pode conter erros: vale o caderno oficial.
