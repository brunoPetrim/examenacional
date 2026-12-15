# Exame Nacional — Guia para o Claude

> As regras globais em `C:\Users\bruno\.claude\CLAUDE.md` continuam valendo (nunca executar código de terceiros sem revisar e sem pedido explícito).

## Regras do Bruno
- **O Claude NUNCA faz `git commit` nem `git push`.** O Bruno faz os dois. Ao terminar, avisar «falta commit e push (você faz)».
- **Só fontes oficiais** (Inep, `gov.br/inep` e `download.inep.gov.br`). Não usar APIs ou bancos de terceiros (ex.: enem.dev).
- **Sempre do ano mais recente para o mais antigo.** Feitos: 2026, 2025, 2024, 2023 e 2022. Próximo, se ele pedir: 2021.
- Projeto **100% estático**, sem banco e sem servidor, publicado no GitHub Pages (pasta `docs/`). Repositório público `brunoPetrim/examenacional`.
- **Nunca inventar** questão, alternativa, gabarito ou fonte. Transcrição fiel do caderno; gabarito só do gabarito oficial.
- Nasceu do projeto CNU Fácil (`c:\dev\cnu-frontend`): reaproveitar as decisões de lá (mobile-first a partir de 360px, tema claro por padrão com botão de modo escuro,
  cores só por variáveis CSS, nenhum estado informado só por cor, WCAG 2.2 AA, textos simples em português). Não mexer no CNU a partir daqui.

## Estilo
4 espaços, aspas simples, ponto e vírgula, chaves sempre. HTML, CSS e JavaScript puros (módulos ES). **Sem dependências**: não há `npm install`.

## Estrutura
| Caminho | O que é |
|---|---|
| `docs/` | o site (é o que o GitHub Pages publica) |
| `docs/js/simulado.js` | regras puras: sorteio, tempo, correção (testadas) |
| `docs/js/render.js` | dados → HTML (usado no navegador e no gerador) |
| `docs/js/app.js` | telas: início, prova, resultado, histórico, sobre (rotas por `#/`) |
| `docs/dados/` | `indice.json` (leve, para sortear) e **um JSON por questão** (só baixa o que usa) — gerado |
| `docs/img/<ano>/` | figuras recortadas do caderno — geradas |
| `docs/questoes/` | uma página HTML por questão, para os buscadores — gerada |
| `conteudo/<ano>/fontes.json` | PDFs oficiais, páginas, textos compartilhados (**à mão**) |
| `conteudo/<ano>/ajustes.mjs` | figuras, fórmulas, correções e matérias (**à mão**) |
| `conteudo/<ano>/bruto.json` | saída automática do extrator (não editar) |
| `ferramentas/` | `extrair.mjs`, `gerar.mjs`, `paginas.mjs`, `render-pdf.ps1`, `recortar.ps1`, `servir.mjs` |
| `fontes-pdf/` | PDFs baixados e páginas desenhadas (**fora do Git**) |

Comandos (na raiz): `npm run extrair -- 2026` · `npm run gerar` (`node ferramentas/gerar.mjs 2025` confere um ano só, sem mexer no índice) · `npm test` · `npm run servir` (http://localhost:3300).
Usam só o que já existe na máquina: Node 20+, `pdftotext` (vem com o Git para Windows; rodar o extrator pelo Git Bash) e o leitor de PDF do Windows (`render-pdf.ps1`).

## Como acrescentar um ano
1. Em `.../enem/provas-e-gabaritos/<ano>`, pegar os links de `PV_impresso` e `GB_impresso` do **caderno azul** de cada dia (conferir a capa; em 2026: `D1_CD1` e `D2_CD7`).
   Baixar para `fontes-pdf/<ano>/`. O download do Inep às vezes cai: repetir com `curl --retry`. Alguns anos têm também reaplicação/PPL (`D3`/`D4`): começar pela aplicação regular.
2. `conteudo/<ano>/fontes.json`: arquivos, páginas a pular (redação, rascunho), `largura_total` (páginas de uma coluna só) e `grupos` (texto compartilhado, com `paragrafos`).
3. `npm run extrair -- <ano>` e conferir: 185 itens, gabarito em todos. As margens das colunas são espelhadas em páginas pares e ímpares; o padrão serve a 2025 e 2026, e 2022 a 2024 usam `margens` no `fontes.json`.
4. Desenhar as páginas (`.\ferramentas\render-pdf.ps1 -Pdf ... -Saida fontes-pdf\<ano>\paginas\d1`) e **olhar todas**, anotando em `ajustes.mjs`: figuras (coordenadas na página de 1375 px de largura),
   fórmulas com índice/expoente (o texto extraído os perde: `10⁷`, `H₂O`), tabelas (viram figura com descrição), versos juntados, matéria de cada questão.
5. `npm run gerar`, `.\ferramentas\recortar.ps1 -Ano <ano>`, conferir as figuras, `npm test`.
6. Os ajustes valem por número de questão: ao mudar o extrator, os `trocar` podem deixar de bater (o gerador avisa).
7. A tela inicial lista os anos sozinha (lê o `indice.json`). Misturando anos, `simulado.js` mantém a estrutura: 45 questões por área, 5 de língua estrangeira.
8. Trabalho por ano é independente: pode ir um agente por ano (Sonnet), cada um mexendo só em `conteudo/<ano>/`.

## Domínio
`examenacional.com.br` (GitHub Pages). `docs/CNAME` fixa o domínio; a constante `SITE` em `ferramentas/paginas.mjs` e as metas de `docs/index.html` e `docs/404.html` repetem o endereço.
DNS: A `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; AAAA `2606:50c0:8000::153` a `8003::153`; CNAME `www` → `brunopetrim.github.io`. Se o DNS for o do Cloudflare, deixar **sem proxy** até o GitHub emitir o certificado,
e **não criar regra que bloqueie países** (no CNU isso barrou o Googlebot). 
## Marca e layout
Logo oficial em `ferramentas/marca/logo.png` (com os favicons originais do Bruno). `ferramentas/imagens-marca.ps1` gera o logo do topo, `favicon.ico`, ícones e `og.png`. Os ícones saem do **símbolo do logo**: no favicon original o desenho tem só 55 px num quadro de 512 quase vazio.
Topo e largura seguem o CNU Fácil (1100px, menu à direita, hambúrguer no celular, `docs/js/topo.js`); o cabeçalho é repetido em `docs/index.html`, `docs/404.html` e `ferramentas/paginas.mjs` (**mudar nos três**). O conteúdo fica em cards `.painel` (`.painel.info` = azul claro).

## Armadilhas já vistas (2026)
- Margens espelhadas; a alternativa E no pé da coluna sumia com margem de baixo grande.
- Negrito sai com espaços no meio («Quí mica Nov a»): lista `substituicoes`.
- Linhas em branco falsas no meio do parágrafo e versos juntados: a regra é «quebra intencional se a primeira palavra seguinte ainda caberia na linha»; conferir poemas.
- Descrições das figuras (`alt`) não podem entregar a resposta.

## Estado (13/12/2026)
- **2026 completo**: 185 itens (90 por dia + 5 de espanhol), 88 figuras, nenhum anulado. Conferido visualmente página a página pelo Claude; **não houve revisão palavra por palavra nem revisão humana**.
- Matéria por questão = classificação do Claude (o Inep só informa a área).
- Testes: `npm test` (8). Telas verificadas em Chrome sem interface, 360px, com axe: 0 violações. **Falta teste com leitor de tela e em celular real.**
- Sem nota TRI, sem explicações, sem redação, sem modo voz.
- **2022 a 2025 completos** (13/12/2026, um agente Sonnet por ano): 185 itens cada, 112/116/82/109 figuras; anuladas: 2025 q123, q132, q174; 2024 q129; 2023 q164; 2022 q157. Menos conferidos que 2026: **sem revisão humana nem palavra por palavra**.
- Pontos a revisar: subscritos sem marcação (2022 q152, q169), vetores sem seta no texto (2022 q103), `alt` que não basta para resolver (2023 q145), `alt` com os dados do gráfico (2022 q111, q134), valores lidos de gráficos em `alt` (2025 q128, q138, q154, q167).

## Pendências
- [ ] Bruno: GitHub Pages em `main` / **`/docs`** (com a raiz aparece só o README) e DNS de `examenacional.com.br` (registrado; ver «Domínio»).
- [x] Endereço, canonical, Open Graph, `sitemap.xml`, `robots.txt`, `404.html`.
- [ ] Search Console e Bing: cadastrar e enviar o sitemap.
- [ ] Revisão humana por amostragem (prioridade: fórmulas, textos compartilhados, poemas).
- [ ] Direitos: os textos e imagens citados nas provas têm autores; o repositório é público. Decisão e risco do Bruno (mesma linha do CNU).
- [x] ENEM 2022 a 2025, com escolha de ano e mistura na tela inicial.
- [ ] Com os microdados, avaliar nota TRI estimada.
- [ ] Possíveis: explicações (IA, com revisão), modo áudio e voz do CNU, uso sem internet (service worker), exportar/importar histórico.
