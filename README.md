# Exame Nacional

Simulados gratuitos do **ENEM** com as questões e o gabarito oficiais do Inep. Site estático: não há servidor nem banco de dados, e as respostas ficam só no aparelho de quem usa.

- ENEM 2026 completo (os dois dias, com inglês ou espanhol).
- Dia completo com o tempo oficial, por área, treino rápido por matéria e revisão dos erros.
- Uma página por questão, sem JavaScript, em `docs/questoes/`.

## Rodar localmente
Precisa apenas do Node 20 ou mais novo (nenhum pacote para instalar):

```
npm run servir     # http://localhost:3300
npm test
```

## Publicar
GitHub → Settings → Pages → *Deploy from a branch* → `main`, pasta **`/docs`** (na raiz aparece só este README). Endereço: <https://examenacional.com.br> (`docs/CNAME`).

## Fontes e direitos
Provas e gabaritos: [Inep](https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos). Textos e imagens citados nas provas pertencem aos seus autores.
Este projeto não tem vínculo com o Inep nem com o MEC. A transcrição pode conter erros: vale o caderno oficial.
