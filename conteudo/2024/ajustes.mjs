// Ajustes feitos à mão sobre a extração automática (bruto.json), conferidos página por página no caderno oficial de 2024.
// - figuras: recorte [x, y, largura, altura] na página desenhada com 1375 px de largura; `antes` = figura entra antes do parágrafo que contém o texto
// - trocar: [início, fim, novo] substitui do texto `início` (inclusive) até `fim` (exclusive); usado em tabelas
// - enunciado / alternativas: substituem o texto extraído (fórmulas com índice e expoente, versos)
// - alt das figuras: descrição neutra, sem entregar a resposta

export const substituicoes = [
    ['MODIGLIANI, A. Cabeça de mulher.', '§F MODIGLIANI, A. Cabeça de mulher.'], // referência que o extrator não marcou
    // palavras e sinais que o PDF traz errados
    ['H ormônios', 'Hormônios'],
    ['C aroços', 'Caroços'],
    ['R etração na pele', 'Retração na pele'],
    ['células Thumanas', 'células T humanas'],
    ['ironmen / women', 'ironmen/women'],
    ['“instead of ”', '“instead of”'],
    // índices e expoentes
    ['CH3COO−', 'CH₃COO⁻'],
    ['H2O', 'H₂O'],
    ['CO2', 'CO₂'],
    ['O2', 'O₂'],
    ['H+', 'H⁺'],
    ['e−', 'e⁻'],
    ['Mg2+', 'Mg²⁺'],
    ['Ca2+', 'Ca²⁺'],
    ['Mg(OH)2', 'Mg(OH)₂'],
    ['Ca(OH)2', 'Ca(OH)₂'],
    ['Ca5(PO4)3OH', 'Ca₅(PO₄)₃OH'],
    ['Al2O3', 'Al₂O₃'],
    ['(Am+ e Bn−)', '(Aᵐ⁺ e Bⁿ⁻)'],
    ['10-3 milímetros', '10⁻³ milímetros'],
    ['4,0 × 105 toneladas', '4,0 × 10⁵ toneladas'],
    ['672 m2.', '672 m².'],
    ['medida 70 m2', 'medida 70 m²'],
    ['1 m3 de biogás', '1 m³ de biogás'],
    ['L1 (6 V', 'L₁ (6 V'],
    ['L2 (12 V', 'L₂ (12 V'],
    ['pontos P1, P2 e P3', 'pontos P₁, P₂ e P₃'],
    ['S1', 'S₁'],
    ['S2', 'S₂'],
    ['S3', 'S₃'],

    // parágrafos partidos ou juntados e referências sem a marca de fonte
    ['Os Jogos Olímpicos já não são mais os mesmos.\n\nE isso', 'Os Jogos Olímpicos já não são mais os mesmos. E isso'],
    ['TEXTO II\nRepresentação', 'TEXTO II\n\nRepresentação'],
    ['Que significa isto?\n— Representamos', 'Que significa isto?\n\n— Representamos'],
    ['instantânea\nO equipamento', 'instantânea\n\nO equipamento'],
    ['latas de alumínio\nA bauxita', 'latas de alumínio\n\nA bauxita'],
    ['Ca²⁺ (aq) O método adequado', 'Ca²⁺ (aq)\n\nO método adequado'],
    ['organismos no\n\nciclo do nitrogênio e no ciclo do carbono. Os números\n\ncorrespondem', 'organismos no ciclo do nitrogênio e no ciclo do carbono. Os números correspondem'],
    ['Meninada, sintam-se beijados pela vovó Rita.\n\nRITA LEE.', 'Meninada, sintam-se beijados pela vovó Rita.\n\n§F RITA LEE.'],
    ['PROENÇA FILHO, D. Capitu: memórias póstumas.\n\nRio de Janeiro', '§F PROENÇA FILHO, D. Capitu: memórias póstumas. Rio de Janeiro'],
    ['RACIONAIS MCs. Sobrevivendo ao inferno.\n\nSão Paulo', '§F RACIONAIS MCs. Sobrevivendo ao inferno. São Paulo'],
    ['Terremoto de magnitude 5,9 atinge Valparaíso, no Chile.\n\n§F ', '§F Terremoto de magnitude 5,9 atinge Valparaíso, no Chile. '],
    ['Tremor de terra de magnitude 4,8 é registrado no interior do\n\n§F ', '§F Tremor de terra de magnitude 4,8 é registrado no interior do '],
    ['Moradores do interior de SP relatam tremores de terra.\n\n§F ', '§F Moradores do interior de SP relatam tremores de terra. '],
    ['PAULA SOUZA, G. H.; VIEIRA, F. B. Centro de saúde “eixo” de\n\norganização sanitária. Boletim do Instituto de Higiene\n\nde São Paulo', '§F PAULA SOUZA, G. H.; VIEIRA, F. B. Centro de saúde “eixo” de organização sanitária. Boletim do Instituto de Higiene de São Paulo'],
    ['LA BOTZ, D. O movimento Black Lives Matter organiza-se e procura\n\n§F ', '§F LA BOTZ, D. O movimento Black Lives Matter organiza-se e procura '],
    ['ORTEGA Y GASSET, J. apud MAIA, E. C. Mario Vargas Llosa e o\n\n§F ', '§F ORTEGA Y GASSET, J. apud MAIA, E. C. Mario Vargas Llosa e o '],
    ['Momentum and Car safety. GCSE Physics Revision.\n\n§F ', '§F Momentum and Car safety. GCSE Physics Revision. '],
    ['impactos na saúde urbana.\n\nCiência & Saúde Coletiva', 'impactos na saúde urbana. Ciência & Saúde Coletiva'],
    ['florestais da América do Sul.\n\nBrasília', 'florestais da América do Sul. Brasília'],
    ['Pererecas-assobiadoras tiram o sono de moradores do\n\n§F ', '§F Pererecas-assobiadoras tiram o sono de moradores do '],
    ['PINTO-ZEVALLOS, D. M.; ZARBIN, P. H. G. A química na agricultura:\n\nperspectivas para o desenvolvimento de tecnologias sustentáveis.\n\nQuímica Nova', '§F PINTO-ZEVALLOS, D. M.; ZARBIN, P. H. G. A química na agricultura: perspectivas para o desenvolvimento de tecnologias sustentáveis. Química Nova'],

    ['Época, n. 682, jun. 2011 (adaptado).', '§F Época, n. 682, jun. 2011 (adaptado).'],
    // pergunta em parágrafo próprio no caderno, que a extração emendou no anterior
    ['cada.\nO circuito que o estudante', 'cada.\n\nO circuito que o estudante'],
    ['de água. Qual a eficiência', 'de água.\n\nQual a eficiência'],
    ['corretamente.\nO valor correto', 'corretamente.\n\nO valor correto'],
    ['quando houver.\nO número de possibilidades', 'quando houver.\n\nO número de possibilidades'],
    ['135,25%.\nQual é', '135,25%.\n\nQual é'],
    ['permaneça o mesmo.\nA partir da próxima', 'permaneça o mesmo.\n\nA partir da próxima'],
    ['para aplicação.\nO valor mínimo', 'para aplicação.\n\nO valor mínimo'],
    ['serem sorteados.\nA maior probabilidade', 'serem sorteados.\n\nA maior probabilidade'],

    // quebras falsas em questões que têm versos ou listas (as outras entram em `juntar`)
    ['tema:\na violência', 'tema: a violência'],
    ['o racismo,\na miséria', 'o racismo, a miséria'],
    ['de renda,\na esmola', 'de renda, a esmola'],
    ['carta e receita,\na característica', 'carta e receita, a característica'],
    ['como poema\né o(a)', 'como poema é o(a)'],
    ['do sangue humano.\nElla', 'do sangue humano. Ella'],
    ['de diâmetro.\nEla adquiriu', 'de diâmetro. Ela adquiriu'],
    ['com uma\nde suas lentes', 'com uma de suas lentes'],
    ['sangue humano.\nA lente objetiva', 'sangue humano.\n\nA lente objetiva'],
    ['junho de 2010.\nA ordenação', 'junho de 2010.\n\nA ordenação'],

    // listas
    ['no início\n\nda viagem', 'no início da viagem'],
    ['horas e\n\nmeia', 'horas e meia'],

    // letras soltas das alternativas em figura
    ['\n\nA D\n\nB E\n\nC', ''],
];

const f = (pagina, rect, alt, antes) => ({ pagina, rect, alt, antes });

// Quando o extrator não acha as alternativas (recuo em escada ou letra colada à fórmula), não há texto para substituir por `alternativas`.
// O gerador monta as alternativas com `alternativas_figura.map(...)`; aqui o `map` devolve direto as alternativas em texto.
const soTexto = (lista) => ({ map: () => lista.map((texto, i) => ({ letra: 'ABCDE'[i], texto })) });

// parágrafos em prosa que a extração quebrou no meio; ficam de fora os números com versos ou listas
const COM_QUEBRA = [2, 5, 22, 38, 42, 136, 140, 152, 155, 172];
export const juntar = Array.from({ length: 180 }, (_, i) => i + 1).filter((n) => !COM_QUEBRA.includes(n));

export const ajustes = {
    // ───────────── Dia 1 ─────────────
    '1-ingles': {
        enunciado: '§F Disponível em: http://thumbpress.com. Acesso em: 28 out. 2013.\n\nA relação entre as citações atribuídas ao físico Albert Einstein e ao cantor e compositor Bob Marley reside na crença de que é necessário',
        figuras: [
            f(2, [78, 305, 595, 485], 'Cartaz «Quotes» com um retrato desenhado de Albert Einstein e a citação: «Out of clutter, find simplicity. From discord, find harmony. In the middle of difficulty lies opportunity. - Albert Einstein -».', 'Disponível em'),
            f(2, [80, 810, 592, 442], 'Retrato desenhado de Bob Marley com a citação, dentro de uma gota: «Some people feel the rain others just get wet. Bob Marley».', 'Disponível em'),
        ],
        alternativas_figura: soTexto(['dar oportunidade a pessoas que parecem necessitadas.', 'identificar contextos que podem representar perigo.', 'tirar proveito de situações que podem ser adversas.', 'evitar dificuldades que parecem ser intransponíveis.', 'contestar circunstâncias que parecem ser harmônicas.']),
    },
    '2-ingles': { enunciado: 'Holy War\n\nOh, so we can hate each other and fear each other\nWe can build these walls between each other\nBaby, blow by blow and brick by brick\nKeep yourself locked in, yourself locked in\n[…]\nOh, maybe we should love somebody\nOh, maybe we could care a little more\nSo maybe we should love somebody\nInstead of polishing the bombs of holy war\n\n§F KEYS, A. Here. Estados Unidos: RCA Records, 2016.\n\nNessa letra de canção, que aborda um contexto de ódio e intolerância, o marcador “instead of” introduz a ideia de' },
    '3-ingles': { figuras: [f(2, [702, 860, 596, 408], 'Janela de programa de computador com o título «70% Deleted»: ao lado do planeta Terra, uma sequência de árvores cada vez com menos folhas; barra de progresso; «Estimated time left: 2 decades (713KB Million items removed). Removed by: World:\\Users\\..... Remove rate: 1000/Sec».', 'Disponível em')] },
    '5-ingles': { figuras: [f(3, [80, 894, 590, 634], 'Carta da editora The Viking Press, datada de March 9th, 1981: «Ms. Walker, While your piece “The Color Purple” presents a compelling and thoroughly moving narrative, we were bothered by your decision to end every sentence with an exclamation point. As a reader, this was extremely jarring. I am afraid, for this reason, we are forced to make the difficult decision to pass on your manuscript. Best of luck. Stephanie Allen-Nichols».', 'Disponível em')] },
    '2-espanhol': { enunciado: '“Y si llueve, que llueva” es un refrán gallego. Para mí cobró sentido una noche de febrero, cuando vivía en el barrio de la Macarena de Sevilla con dos buenos amigos, gallegos también.\n\nMi compañero y yo nos decidimos a salir ese sábado de noche, pese a que había estado lloviendo algunas horas a lo largo del día. La idea era una locura, al parecer. Le propusimos salir “de parranda” con nosotros a una amiga andaluza, ésta respondió que no, nos dijo que no iba a salir un día de lluvia. Flipamos. Comentamos entre nosotros que si los gallegos no saliésemos de casa cuando llueve, en invierno saldríamos poco. Habríamos inventado el confinamiento hace mucho.\n\nLos gallegos no dejamos de salir por la lluvia.\n\n§F Disponível em: https://politicahora.es. Acesso em: 26 out. 2021.\n\nO comportamento dos personagens narrado no texto destaca o(a)' },
    '5-espanhol': { enunciado: 'Los últimos días del sitio de Tenochtitlán\n\nY todo esto pasó con nosotros.\nNosotros lo vimos,\nnosotros lo admiramos.\nCon esta lamentosa y triste suerte\nnos vimos angustiados.\nEn los caminos yacen dardos rotos,\nlos cabellos están esparcidos.\nDestechadas están las casas,\nenrojecidos tienen sus muros.\n\nGusanos pululan por calles y plazas,\ny en las paredes están salpicados los sesos.\nRojas están las aguas, están como teñidas,\ny cuando la bebimos,\nes como si bebiéramos agua de salitre.\n\n§F Manuscrito anónimo de Tlatelolco, 1528. Disponível em: www.biblioweb.tic.unam.mx. Acesso em: 13 out. 2021 (fragmento).\n\nNesse poema, o eu lírico representa a voz de um sobrevivente asteca que testemunha a' },
    21: { figuras: [f(10, [76, 576, 598, 596], 'Fotografia de um diadema de penas coloridas (azuis, verdes, amarelas e vermelhas) em arco, com cordões brancos pendentes, sobre fundo preto.', 'Diadema (etnia')] },
    25: { figuras: [f(11, [702, 199, 596, 785], 'Pintura de três meninas em um jardim com flores vermelhas e muita vegetação, com montanhas ao fundo, em pinceladas soltas.', 'VISCONTI')] },
    33: { figuras: [f(14, [76, 1119, 600, 336], 'Cartaz: uma mulher sorridente segura um moletom laranja com a frase «Vou deixar que você se vá». Texto: «Deixe suas roupas aquecerem quem mais precisa. Campanha do agasalho. Doe roupas, calçados e cobertores em bom estado. Sua doação ajuda muita gente.»', 'Disponível em')] },
    36: {
        enunciado: 'TEXTO I\n\nAnônimo. Cabeça de uma figura feminina. Circa 2700-2500 a.C. Escultura em mármore, 8 × 3,2 cm. Metropolitan Museum of Art, Nova Iorque.\n\nTEXTO II\n\nMODIGLIANI, A. Cabeça de mulher. Circa 1910-1911. Escultura em calcário, 68,3 × 15,9 × 24,1 cm. National Gallery of Art, Washington.\n\n§F WOLKOFF, J. These 5,000-Year-Old Sculptures Look Shockingly Similar to Modern Art. Disponível em: www.artsy.net. Acesso em: 19 jun. 2019.\n\nA leitura comparativa das duas esculturas, separadas por mais de 2 500 anos, indica a',
        figuras: [
            f(15, [226, 1011, 313, 413], 'Escultura em mármore de uma cabeça oval e lisa, só com o nariz em relevo, sobre um pescoço.', 'Anônimo'),
            f(15, [837, 1011, 311, 413], 'Escultura em calcário de uma cabeça alongada, com nariz comprido, olhos amendoados e boca pequena, sobre um pequeno bloco.', 'MODIGLIANI'),
        ],
    },
    38: { enunciado: 'pessoas com suas malas\nmochilas e valises\nchegam e se vão\nse encontram\nse despedem\ne se despem\nde seus pertences\ncomo se pudessem chegar\na algum lugar\nonde elas mesmas\nnão estivessem\n\n§F RUIZ, A. In: SANT’ANNA, A. Rua Aribau: coletânea de poemas. Porto Alegre: TAG, 2018.\n\nEsse poema, por meio da ideia de deslocamento, metaforiza a tentativa de pessoas' },
    41: { enunciado: 'O Brasil somou cerca de 60 mil novos casos de câncer de mama até o final de 2019, número que corresponde a 25% de todos os diagnósticos da condição registrados no país, segundo dados do Instituto Nacional do Câncer (Inca). Apesar de o Outubro Rosa ser o mês de conscientização sobre a questão voltada para as mulheres, é muito importante lembrar que um dos grandes mitos da medicina é o de que o câncer de mama não afeta o sexo masculino.\n\nFatores importantes para detectar o câncer de mama masculino:\n\n1. Genética: se houver casos na família, as chances são um pouco mais elevadas.\n\n2. Hormônios: homens podem desenvolver tecido real das glândulas mamárias por tomarem certos medicamentos ou apresentarem níveis hormonais anormais.\n\n3. Caroços: é necessário que os médicos se atentem a alguns sintomas suspeitos, como um caroço na área do tórax.\n\n4. Retração na pele: em situações mais graves do câncer de mama masculino, é possível também ocorrer uma retração do mamilo.\n\n§F Disponível em: https://pebmed.com.br. Acesso em: 24 nov. 2021 (adaptado).\n\nAs informações dessa reportagem auxiliam no combate ao câncer de mama masculino por apresentarem um alerta sobre o(s)' },
    43: { figuras: [f(18, [115, 612, 522, 347], 'Fotografia em preto e branco com muitos arcos de luz paralelos cruzando o céu sobre o horizonte.', 'VALKENBORGH')] },
    53: { figuras: [f(21, [720, 918, 580, 398], 'Gráfico de velocidade por tempo de duração. A curva «Inundação brusca» sobe muito, atinge um pico alto e termina cedo; a curva «Inundação gradual» sobe pouco e dura mais tempo.', 'TOMINAGA')] },
    77: { figuras: [f(28, [170, 205, 1038, 422], 'Três capas da revista «Travel in Brazil»: uma cantora com turbante e adereços, com passistas ao fundo; um homem de chapéu montado a cavalo; e três pessoas com roupas típicas do interior, de costas e de lado.', 'VIEIRA')] },
    86: {
        // as duas fontes são iguais; o espaço especial (igual na tela) na segunda serve para ancorar a imagem de 2020 antes dela
        enunciado: 'TEXTO I\n\n§F Disponível em: https://earth.google.com. Acesso em: 13 out. 2023.\n\nTEXTO II\n\n§F Disponível em: https://earth.google.com. Acesso em: 13 out. 2023.\n\nA comparação entre as imagens de satélite indica a ocorrência de um processo de',
        figuras: [
        f(30, [699, 244, 601, 357], 'Imagem de satélite «Dubai, 2000»: litoral com a cidade e um porto; o mar junto à costa não tem ilhas. Escala de 20 km.', 'Disponível em'),
        f(30, [699, 691, 601, 357], 'Imagem de satélite «Dubai, 2020»: área urbana maior e, no mar, ilhas com formato de palmeira e um conjunto de pequenas ilhas. Escala de 20 km.', 'em:\u00a0https'),
    ] },

    // ───────────── Dia 2: Ciências da Natureza ─────────────
    91: { figuras: [f(2, [80, 712, 590, 333], 'Ilustração de um carro batendo em um muro: a frente está amassada («Crumple zone», região deformável) e dois bonecos de teste usam «Air bag» e «Seat belts» (cintos de segurança).', 'Momentum')] },
    92: {
        trocar: [['CH₃COO⁻ (aq) + 2 H₂O', '§F QUINTO', 'CH₃COO⁻ (aq) + 2 H₂O (l) ⟶ 2 CO₂ (g) + 7 H⁺ (aq) + 8 e⁻\n\n4 H⁺ (aq) + O₂ (g) + 4 e⁻ ⟶ 2 H₂O (l)\n\n']],
        figuras: [f(2, [700, 510, 598, 330], 'Esquema da célula a combustível microbiana: na câmara do ânodo, a matéria orgânica (CH₃COO⁻) é convertida em CO₂; na do cátodo, O₂ é convertido em H₂O. Os íons H⁺ atravessam a membrana e os elétrons passam do ânodo ao cátodo por um fio externo.', 'CH₃COO⁻ (aq)')],
        alternativas: ['CH₃COO⁻ (aq) + O₂ (g) ⟶ 2 CO₂ (g) + 3 H⁺ (aq)', 'CO₂ (g) + O₂ (g) + H⁺ (aq) ⟶ H₂O (l) + CH₃COO⁻ (aq)', 'CH₃COO⁻ (aq) + H⁺ (aq) + 2 O₂ (g) ⟶ 2 CO₂ (g) + 2 H₂O (l)', 'CH₃COO⁻ (aq) + 6 H₂O (l) ⟶ 2 CO₂ (g) + 2 O₂ (g) + 15 H⁺ (aq)', '2 CO₂ (g) + 11 H⁺ (aq) + O₂ (g) ⟶ CH₃COO⁻ (aq) + 4 H₂O (l)'],
    },
    94: { figuras: [f(3, [175, 442, 398, 405], 'Fórmula estrutural da nimesulida com os grupos destacados: metila (H₃C) ligada ao enxofre; sulfonamida (SO₂–NH) ligada a um anel aromático; esse anel tem um grupo nitro e um oxigênio de éter, que o liga a um grupo fenila.', 'Nimesulida')] },
    96: { figuras: [f(3, [808, 572, 384, 382], 'Roda com pneu dividida por dois eixos tracejados. O centro de massa (CM) está à direita do centro, no eixo horizontal. Pontos na borda da roda: 1 no alto, um pouco à direita; 2 à esquerda, um pouco acima do eixo; 3 embaixo, à esquerda; 4 embaixo, um pouco à direita; 5 no alto, à direita.', 'Em qual ponto')] },
    98: { figuras: [f(4, [76, 332, 592, 445], 'Cladograma de Mammalia, que se divide em Prototheria (Monotremata, com desenho de um ornitorrinco) e Theria; Theria se divide em Metatheria (Marsupialia, um canguru com filhote) e Eutheria (Placentalia, um elefante).', 'DIXSON')] },
    99: {
        enunciado: 'Uma ambulância em alta velocidade com a sirene ligada desloca-se em direção a um radar operado por uma pessoa. O radar emite ondas de rádio com frequência f₀ que são refletidas pela dianteira da ambulância, retornando para o detector com frequência fᵣ. A percepção do operador do radar, em relação ao som emitido pela sirene, é de que este se altera à medida que a ambulância se aproxima ou se afasta.\n\nDurante a aproximação, como o operador percebe o som da sirene e qual é a relação entre as frequências fᵣ e f₀ medidas pelo radar?',
        alternativas: ['Mais grave do que o som emitido e fᵣ < f₀.', 'Mais agudo do que o som emitido e fᵣ < f₀.', 'Mais agudo do que o som emitido e fᵣ = f₀.', 'Mais agudo do que o som emitido e fᵣ > f₀.', 'Mais grave do que o som emitido e fᵣ > f₀.'],
    },
    100: {
        trocar: [['côncavos E1 e E2', ', apoiados', 'côncavos E₁ e E₂'], ['vértice de E1 coincide', ' com o foco', 'vértice de E₁ coincide'], ['o foco de E2', ' e vice', 'o foco de E₂'], ['abertura circular de E2', ', é formada', 'abertura circular de E₂'], ['vértice de E1. Essa', ' imagem é', 'vértice de E₁. Essa'], ['refletidos por E2 e E1', ', respectivamente', 'refletidos por E₂ e E₁']],
        figuras: [f(4, [710, 638, 578, 612], 'Em cima, o mirascópio: dois espelhos curvos unidos pelas bordas, com a imagem de um lobo-guará na abertura. Embaixo, o esquema em corte: espelho E₁ embaixo, com o objeto no vértice, e E₂ em cima, com abertura de 5 cm; altura de 3,8 cm para cada espelho e largura de 23 cm; raios que saem do objeto refletem em E₂, depois em E₁, e se cruzam na abertura.', 'SALZMANN')],
    },
    101: { figuras: [f(5, [86, 636, 580, 318], 'Infográfico de uma sala de aula com o professor na posição 0 e alunos até 10 m. Gráfico do nível sonoro, em dB, pela distância: 60 em 1 m, cerca de 53 em 2 m, 46 em 4 m, 44 em 6 m, 41 em 8 m e 38 em 10 m.', 'Disponível em')] },
    103: { figuras: [f(5, [702, 385, 596, 273], 'Esquema de aquecedor solar: coletor solar de tubo a vácuo sob radiação solar, ligado a um reservatório de água com isolamento térmico de poliuretano; a água fria desce do reservatório ao coletor e a água quente sobe do coletor ao reservatório.', '5 dicas')] },
    104: { figuras: [f(5, [700, 1231, 600, 204], 'Fluxograma: urbanização, ausência de saneamento básico, contaminação da água, redução da biodiversidade aquática, riscos para a saúde humana.', 'ALMEIDA')] },
    110: { figuras: [f(7, [80, 584, 590, 266], 'Duas fotografias de serpentes com anéis vermelhos, pretos e brancos: à esquerda, coral-verdadeira (Micrurus decoratus); à direita, falsa-coral (Erythrolamprus aesculapii).', 'SILVA')] },
    112: {
        trocar: [['Considere a legenda:', '§F GRIFFITHS', 'Considere a legenda:\n\n']],
        figuras: [f(7, [806, 548, 374, 275], 'Legenda: círculo com ponto, mulher heterozigota portadora do gene para daltonismo; círculo vazio, mulher não daltônica; círculo cheio, mulher daltônica; quadrado vazio, homem não daltônico; quadrado cheio, homem daltônico.', 'GRIFFITHS')],
        alternativas_figura: [
            f(7, [735, 934, 282, 152], 'Heredograma A: mãe portadora e pai não daltônico; filhos: mulher não daltônica, mulher daltônica, homem daltônico e homem não daltônico.'),
            f(7, [735, 1109, 282, 152], 'Heredograma B: mãe portadora e pai não daltônico; filhos: mulher não daltônica, mulher portadora, homem não daltônico e homem daltônico.'),
            f(7, [735, 1284, 282, 152], 'Heredograma C: mãe portadora e pai não daltônico; filhos: duas mulheres portadoras e dois homens não daltônicos.'),
            f(7, [735, 1459, 282, 152], 'Heredograma D: mãe portadora e pai não daltônico; filhos: duas mulheres não daltônicas e dois homens daltônicos.'),
            f(7, [735, 1634, 282, 152], 'Heredograma E: mãe portadora e pai não daltônico; filhos: duas mulheres daltônicas e dois homens não daltônicos.'),
        ],
    },
    113: { figuras: [
        f(8, [79, 337, 595, 695], 'Esquema «Procariontes no ciclo do nitrogênio»: etapa 1, procariontes fixadores de nitrogênio convertem N₂ em amônia (NH₃); procariontes nitrificantes convertem NH₃ em nitritos (NO₂⁻) e nitratos (NO₃⁻); etapa 2, procariontes desnitrificantes convertem nitratos em N₂.', 'Disponível em'),
        f(8, [77, 1044, 595, 681], 'Esquema «Procariontes no ciclo do carbono»: etapa 3, procariontes fotossintetizantes fixam CO₂; etapa 4, plantas fixam CO₂; etapa 5, procariontes decompositores convertem o carbono fixado em CO₂.', 'Disponível em'),
    ] },
    114: { figuras: [f(8, [700, 888, 598, 584], 'Gráfico das emissões de um motor a gasolina pela razão ar/combustível (10 a 20), com a razão estequiométrica perto de 14,7. CO₂ (% volume) sobe de 7,5 a 14 perto de 15 e cai para 11; CO cai de 12 para quase 0; O₂ sobe de quase 0 a 6; HC (10² vppm) cai de 7 para perto de 1,2 em 18 e volta a subir; NO (10³ vppm) sobe até cerca de 3,6 perto de 16 e cai para menos de 1.', 'RANGEL')] },
    115: { figuras: [f(9, [115, 396, 522, 505], 'Ilustração: no grupo controle, a ameba mantém prolongamentos irregulares; a ameba tratada com citocalasina B passa a ter formato arredondado.', 'SADAVA')] },
    116: {},
    118: {
        trocar: [['Ca₅(PO₄)₃OH (s) Desmineralização', 'O uso de creme', ''], ['Creme dental Agente', '§F STORGATTO', '']],
        figuras: [
            f(9, [703, 943, 594, 168], 'Equilíbrio: Ca₅(PO₄)₃OH (s) + H⁺ (aq), no sentido da desmineralização, forma 5 Ca²⁺ (aq) + 3 PO₄³⁻ (aq) + H₂O (l); o sentido inverso é a mineralização.', 'O uso de creme'),
            f(9, [704, 1225, 594, 253], 'Quadro (creme dental; agente de polimento; pH). I: bicarbonato de sódio; 9,5. II: carbonato de cálcio; 11,0. III: citrato de potássio; 7,7. IV: dióxido de silício; 6,9. V: fosfato de cálcio; 7,3.', 'STORGATTO'),
        ],
    },
    119: {
        enunciado: 'Para os circuitos de maratonas aquáticas realizadas em mares calmos e próximos à praia, é montado um sistema de boias que determinam o trajeto a ser seguido pelos nadadores. Uma das dificuldades desse tipo de circuito é compensar os efeitos da corrente marinha. O diagrama contém o circuito em que deve ser realizada uma volta no sentido anti-horário. As quatro boias estão numeradas de 1 a 4. Existe uma corrente marinha de velocidade v⃗_c, cujo módulo é 30 metros por minuto, paralela à praia em toda a área do circuito. Nas arestas mais longas, o nadador precisará nadar na direção apontada pelos vetores v⃗_n dos pontos 1 até 2 e de 3 até 4. Considere que a velocidade do nadador é de 50 metros por minuto, em relação à água, durante todo o circuito.\n\nNessa situação, em quantos minutos o nadador completará a prova?',
        figuras: [f(10, [118, 603, 505, 335], 'Circuito retangular com boias nos vértices: 1 (embaixo, à esquerda), 2 (embaixo, à direita), 3 (em cima, à direita) e 4 (em cima, à esquerda). Lados maiores de 800 m e menores de 400 m. A corrente v_c aponta para baixo; o vetor v_n de 1 para 2 aponta para a direita e para cima; o de 3 para 4, para a esquerda e para cima.', 'Nessa situação')],
    },
    121: {
        figuras: [f(10, [702, 362, 596, 774], 'Tirinha do Calvin em quatro quadros: ele se balança, solta-se do balanço gritando, voa girando e, no último quadro, está de cabeça para baixo, prestes a tocar o chão, dizendo «Houston, estamos com um problema na trajetória orbital.»', 'WATTERSON')],
        alternativas_figura: [
            f(10, [744, 1261, 120, 114], 'Vetor A: aponta para cima e para a direita.'),
            f(10, [736, 1396, 164, 34], 'Vetor B: aponta para a esquerda.'),
            f(10, [736, 1459, 120, 114], 'Vetor C: aponta para cima e para a esquerda.'),
            f(10, [745, 1588, 42, 160], 'Vetor D: aponta para cima.'),
            f(10, [736, 1758, 164, 34], 'Vetor E: aponta para a direita.'),
        ],
    },
    122: { figuras: [f(11, [228, 358, 296, 1010], 'Tirinha em três quadros, dentro de um iglu. 1: «Ué, você comprou uma geladeira?!» «É». 2: «Pra quê?!» «É para as crianças.», com as crianças tirando uma fôrma de gelo do congelador. 3: «Elas adoram brincar de casinha.», com as crianças montando um pequeno iglu com cubos de gelo.', 'LAERTE')] },
    123: { figuras: [f(11, [766, 440, 474, 212], 'Fórmulas estruturais. Composto 1: anel benzênico com um grupo COOH e um grupo OH em carbonos vizinhos. Composto 2: anel de cinco carbonos com um grupo C=O, uma cadeia com ligação dupla entre carbonos e uma cadeia terminada em COOH.', 'PINTO-ZEVALLOS')] },
    124: { figuras: [f(11, [864, 1256, 272, 261], 'Três tubos de ensaio com meio de cultura. Tubo 1: células concentradas só na parte de cima. Tubo 2: células concentradas no fundo. Tubo 3: células em todo o tubo, mais concentradas em cima.', 'Em relação ao metabolismo')] },
    125: { figuras: [f(12, [189, 327, 372, 372], 'Placa de saída de emergência: figura de uma pessoa passando por uma porta, em verde sobre fundo amarelo-claro.', 'Esse fenômeno')] },
    127: {
        figuras: [f(12, [866, 378, 264, 295], 'Duas barras paralelas, A (positiva, à esquerda) e B (negativa, à direita), com linhas de campo retas e paralelas de A para B.', 'ALMEIDA')],
        alternativas_figura: [
            f(12, [731, 872, 210, 254], 'Esquema A: cilindro entre as barras; linhas retas de A para B, que também atravessam o interior do cilindro.'),
            f(12, [731, 1202, 202, 242], 'Esquema B: cilindro entre as barras; linhas retas de B para A, que também atravessam o interior do cilindro.'),
            f(12, [731, 1524, 210, 254], 'Esquema C: linhas de B para A que se curvam em direção ao cilindro e atravessam o seu interior.'),
            f(12, [1059, 868, 210, 250], 'Esquema D: linhas de A para B que se curvam e se cruzam no interior do cilindro.'),
            f(12, [1059, 1205, 210, 248], 'Esquema E: linhas de A para B que chegam perpendiculares ao cilindro e saem dele, sem linhas no seu interior.'),
        ],
    },
    128: { figuras: [f(13, [76, 456, 598, 477], 'Ilustração: a chuva cai sobre uma placa solar coberta de grafeno. No detalhe, íons Bⁿ⁻ e Aᵐ⁺ na camada fina de água e elétrons (e⁻) na camada fina de grafeno; a água está em alto potencial elétrico e o grafeno, em baixo.', 'TANG')] },
    130: {
        trocar: [['Etapa Processo Descrição', '§F Disponível', '']],
        figuras: [
            f(13, [755, 302, 492, 352], 'Diagrama P-V do ciclo de Otto: pontos 0 e 1 na mesma pressão; de 1 a 2 a pressão sobe e o volume diminui; de 2 a 3 a pressão sobe com volume constante; de 3 a 4 a pressão cai e o volume aumenta; de 4 a 1 a pressão cai com volume constante. A área do ciclo é o trabalho W.', 'As etapas representadas'),
            f(13, [703, 743, 595, 486], 'Quadro (etapa; processo; descrição). I, 0 a 1: admissão isobárica da mistura ar-combustível no cilindro do motor. II, 1 a 2: compressão adiabática da mistura. III, 2 a 3: introdução de energia na forma de calor da combustão. IV, 3 a 4: expansão adiabática. V, 4 a 1: liberação de energia na forma de calor. VI, 1 a 0: liberação dos gases resultantes da combustão.', 'Disponível em'),
        ],
    },
    131: {
        figuras: [f(14, [215, 408, 320, 142], 'Símbolo do LED, com a seta indicando o sentido permitido da corrente, da esquerda para a direita.', 'Um estudante de física')],
        alternativas_figura: [
            f(14, [110, 786, 262, 145], 'Circuito A: bateria e um resistor em série com dois LEDs em paralelo, apontando para baixo.'),
            f(14, [110, 944, 198, 201], 'Circuito B: bateria ligada a dois ramos em paralelo, cada um com um resistor em série com um LED apontando para baixo.'),
            f(14, [110, 1170, 198, 213], 'Circuito C: bateria ligada a dois ramos em paralelo, cada um com um resistor em série com um LED apontando para cima.'),
            f(14, [110, 1405, 202, 222], 'Circuito D: bateria, dois resistores e dois LEDs, todos em série, com os LEDs apontando para baixo.'),
            f(14, [110, 1643, 248, 145], 'Circuito E: bateria e um resistor em série com dois LEDs em paralelo, apontando para cima.'),
        ],
    },
    132: { figuras: [f(14, [755, 549, 492, 368], 'Circuito: lâmpadas L₁ e L₂ em série, com o ponto P entre elas; amperímetro A ligado a P e com o terminal S livre; fio resistivo QR de 48 cm com os pontos A, B, C, D e E igualmente espaçados; bateria V_QR em paralelo com o fio.', 'Em qual desses')] },
    134: { figuras: [f(15, [105, 296, 1168, 658], 'Ilustração de uma planta com os processos de fitorremediação (fitoextração, fitovolatilização, fitodegradação, fitoestimulação e fitoestabilização) e um quadro de definições. Fitoestabilização: imobilização dos contaminantes através de sorção por raízes, precipitação, complexação ou redução de valência. Fitovolatilização: retirada de poluentes pelas plantas e transferência para uma forma volátil. Fitodegradação: degradação dos contaminantes orgânicos por ação enzimática. Fitoestimulação: estimulação dos microrganismos degradadores de contaminantes orgânicos. Fitoextração: remoção de poluentes pelas raízes e sua transferência e acúmulo na parte aérea das plantas.', 'LUIZ')] },
    135: { alternativas: ['1,0 × 10⁴ ton', '3,9 × 10⁵ ton', '5,0 × 10⁵ ton', '1,9 × 10⁶ ton', '2,0 × 10⁷ ton'] },

    // ───────────── Dia 2: Matemática ─────────────
    136: { figuras: [f(16, [150, 711, 450, 526], 'Desenho de um microscópio óptico, com a lente ocular no alto e as lentes objetivas acima da lâmina.', 'O funcionamento')] },
    138: { figuras: [f(16, [828, 695, 345, 410], 'Teclado: 1; 2 (ABC); 3 (DEF); 4 (GHI); 5 (JKL); 6 (MNO); 7 (PQRS); 8 (TUV); 9 (WXYZ); 0; e duas teclas com um traço.', 'Por exemplo')] },
    139: {
        trocar: [['Lojas Preços', 'Ele confeccionará', '']],
        figuras: [f(17, [83, 334, 586, 153], 'Quadro de preços, em reais. Loja I: componente X, 3,00; componente Y, 1,00. Loja II: X, 2,00; Y, 4,00.', 'Ele confeccionará')],
    },
    141: { figuras: [
        f(17, [715, 325, 570, 546], 'Gráfico da grandeza II em função da grandeza I: segmentos de (0; 0) a (2; 3) e de (2; 3) a (4; 4).', 'O valor máximo'),
        f(17, [715, 876, 570, 546], 'Gráfico da grandeza III em função da grandeza II: segmentos de (0; 4) a (3; 1) e de (3; 1) a (4; 3).', 'O valor máximo'),
    ] },
    142: {
        trocar: [['Etapas Visor de escrita', 'A criança seguiu', '']],
        figuras: [f(18, [79, 295, 594, 348], 'Quadro (etapas; visor de escrita). 1ª etapa: inseriu três figuras de carinha sorridente no visor de escrita da mensagem; visor com 3 carinhas. 2ª etapa: copiou o que havia inserido anteriormente e colou (inseriu o que havia copiado) ao lado; visor com 6 carinhas. 3ª etapa: copiou o que tinha no visor na 2ª etapa e colou ao lado; visor com 12 carinhas.', 'A criança seguiu')],
        alternativas: ['3 × 2¹⁹', '3 × 2²⁰', '3 × 2²¹', '3 × 2²⁰ − 1', '3 × 2²⁰ − 3'],
    },
    144: { figuras: [f(18, [878, 561, 248, 372], 'Trapézio retângulo PQRS com o lado PS, perpendicular às duas bases, sobre uma vareta vertical; PQ é a base menor, no alto, e RS a base maior, embaixo. Setas indicam o giro em torno da vareta.', 'O sólido obtido')] },
    147: { figuras: [f(19, [118, 1124, 522, 333], 'Máquina caça-números «Encontre três quantidades iguais», com seis compartimentos. I: 4 elevado a 1/2. II: número misto 4 inteiros e 1/2. III: 10/45. IV: 18/4. V: 4,5. VI: 4/5.', 'Esse estudante respondeu')] },
    148: {
        enunciado: 'Uma caneca com água fervendo é retirada de um forno de micro-ondas. A temperatura T, em grau Celsius, da caneca, em função do tempo t, em minuto, pode ser modelada pela função T(t) = a + 80 bᵗ, representada no gráfico a seguir.\n\nOs valores das constantes a e b são',
        figuras: [f(19, [712, 372, 578, 464], 'Gráfico «Temperatura da caneca (em grau Celsius)» pelo tempo em minuto: curva decrescente que passa por 100 no instante 0, 80 no instante 4 (aproximadamente), 60 no instante 10 e 40 no instante 20.', 'Os valores das constantes')],
        alternativas_figura: [
            f(19, [738, 917, 222, 38], 'a = 20; b = log(0,5)'),
            f(19, [738, 976, 188, 36], 'a = 100; b = 0,5'),
            f(19, [738, 1026, 198, 62], 'a = 20; b = (0,5) elevado a 1/10'),
            f(19, [738, 1096, 198, 86], 'a = 20; b = (40 elevado a 1/10) dividido por 80'),
            f(19, [738, 1195, 168, 36], 'a = 20; b = 40'),
        ],
    },
    149: {
        enunciado: 'Em uma empresa é comercializado um produto em embalagens em formato de cilindro circular reto, com raio medindo 3 cm, e altura medindo 15 cm. Essa empresa planeja comercializar o mesmo produto em embalagens em formato de cubo, com capacidade igual a 80% da capacidade da embalagem cilíndrica utilizada atualmente.\n\nUse 3 como valor aproximado para π.\n\nA medida da aresta da nova embalagem, em centímetro, deve ser',
        alternativas_figura: soTexto(['6', '18', '6√6', '6∛6', '3∛12']),
    },
    150: {
        trocar: [['Loja Raio (cm)', 'A compra será realizada na loja cujo', '']],
        figuras: [
            f(20, [146, 446, 464, 256], 'Planta de uma sala retangular de 6 m por 3 m, com uma fileira de colunas circulares paralela aos lados de 3 m, no meio da sala, e duas portas.', 'Para efetuar a compra'),
            f(20, [83, 783, 586, 236], 'Quadro (loja; raio em cm; preço por unidade em reais). I: 5; 60. II: 10; 70. III: 12; 75. IV: 15; 90. V: 20; 120.', 'A compra será realizada na loja cujo'),
        ],
    },
    152: { figuras: [f(20, [705, 398, 592, 462], 'Gráfico «Valor total de exportações e importações», em bilhão de dólares, de junho de 2009 a junho de 2010. Junho de 2009: exportações perto de 14,5 e importações perto de 10. Janeiro de 2010: exportações perto de 11,3 e importações perto de 11,6. Junho de 2010: exportações 17,1 e importações 14,8. Fonte: Ministério do Desenvolvimento.', 'Disponível em')] },
    154: {
        trocar: [['Tipo de Tempo', '§F ROMERO', '']],
        figuras: [f(21, [84, 438, 582, 289], 'Quadro (tipo de serviço; tempo para leitura completa do contrato, em minuto): A 36; B 17; C 27; D 13; E 13; F 13.', 'ROMERO')],
    },
    155: { figuras: [f(21, [110, 1355, 528, 326], 'Semicírculo de raio R com centro S no alto; dentro dele, um setor circular azul de ângulo α voltado para baixo.', 'Ao aumentar')] },
    158: { figuras: [f(22, [79, 803, 592, 458], 'Cartaz: «Promoção: compre pelo menos 35 litros de defensivos do tipo A e ganhe a máscara para aplicação. Defensivo Tipo A: R$ 4,20/litro. Defensivo Tipo B: R$ 3,00/litro. Máscara para aplicação: R$ 12,50.»', 'Sabe-se que')] },
    159: { alternativas: ['mL ⋅ s ⋅ cm²', '(mL / s) ⋅ cm²', 'mL / (cm² ⋅ s)', '(cm² ⋅ s) / mL', 'cm² / (mL ⋅ s)'] },
    161: {
        figuras: [f(23, [385, 268, 608, 283], 'Tanque de comprimento L e altura H, com a entrada de água no teto, à direita. Dois anteparos dividem a base em três partes de comprimento L/3: o da esquerda tem altura H/4 e o da direita, H/2.', 'Esses anteparos')],
        alternativas_figura: [
            f(23, [106, 744, 432, 336], 'Gráfico A, maior altura × tempo: sobe de 0 até o nível 4 (de 8) em 2 h; constante até 4 h; sobe até o nível 5,3 em 6 h; sobe mais devagar até o nível 8 em 12 h.'),
            f(23, [106, 1083, 432, 336], 'Gráfico B: sobe até o nível 4 (de 8) em 2 h; constante até 6 h; sobe até o nível 8 em 12 h.'),
            f(23, [106, 1422, 432, 336], 'Gráfico C: sobe até o nível 4 (de 8) em 2 h; constante até 10 h; sobe até o nível 8 em 12 h.'),
            f(23, [723, 744, 432, 336], 'Gráfico D, em degraus separados: nível 4 (de 8) de 0 a 2 h; nível 1 de 2 a 4 h; nível 4 de 4 a 6 h; nível 8 de 6 a 12 h.'),
            f(23, [723, 1083, 432, 336], 'Gráfico E, em degraus ligados por segmentos verticais: nível 4 (de 8) de 0 a 2 h; nível 1 de 2 a 4 h; nível 4 de 4 a 6 h; nível 8 de 6 a 12 h.'),
        ],
    },
    163: { figuras: [f(24, [80, 1162, 590, 309], 'Duas polias ligadas por uma correia: polia A, de raio r = 4 cm, com arco de contato de 150°, e polia B, de raio R = 8 cm; cada trecho reto da correia mede 15 cm.', 'Para substituição')] },
    164: { figuras: [f(24, [744, 493, 512, 500], 'Triângulo com os postos P₁ (no alto), P₂ (embaixo, à direita) e P₃ (embaixo, à esquerda), distantes 10 km entre si, e o hospital H no interior, ligado aos três por segmentos de mesma medida.', 'A distância, em quilômetro')] },
    165: { enunciado: 'Para melhorar o fluxo de ônibus em uma avenida que tem dois semáforos, a prefeitura reduzirá o tempo em que cada sinal ficará vermelho, que atualmente é de 15 segundos a cada 60 segundos. Admita que o instante de chegada de um ônibus a cada semáforo é aleatório.\n\nO engenheiro de tráfego da prefeitura calculou a probabilidade de um ônibus encontrar cada um deles vermelho, obtendo 15/60. A partir daí, estabeleceu uma mesma redução na quantidade do tempo, em segundo, em que cada sinal ficará vermelho, de maneira que a probabilidade de um ônibus encontrar ambos os sinais vermelhos numa mesma viagem seja igual a 4/100, considerando os eventos independentes.\n\nPara isso, a redução do tempo em que o sinal ficará vermelho, em segundo, estabelecida pelo engenheiro foi de' },
    166: { alternativas: ['d(Q) = (1/4) d(R)', 'd(Q) = (1/2) d(R)', 'd(Q) = (3/4) d(R)', 'd(Q) = (3/2) d(R)', 'd(Q) = (2/3) d(R)'] },
    167: {
        enunciado: 'Atualmente, há telefones celulares com telas de diversos tamanhos e em formatos retangulares. Alguns deles apresentam telas medindo 3 ½ polegadas, com determinadas especificações técnicas. Além disso, em muitos modelos, com a inclusão de novas funções no celular, suas telas ficaram maiores, sendo muito comum encontrarmos atualmente telas medindo 4 ⅚ polegadas, conforme a figura.\n\n§F Disponível em: www.tecmundo.com.br. Acesso em: 5 nov. 2014 (adaptado).\n\nA diferença de tamanho, em valor absoluto, entre as medidas, em polegada, das telas do celular 2 e do celular 1, representada apenas com uma casa decimal, é',
        figuras: [f(25, [752, 486, 497, 513], 'Dois telefones: a diagonal da tela do celular 1 mede 3 ½ polegadas; a do celular 2, 4 ⅚ polegadas.', 'Disponível em')],
    },
    168: {
        alternativas_figura: [
            f(26, [106, 468, 572, 353], 'Gráfico A, amplitude × tempo: até 9 min, ondas de amplitude constante e menor; depois, ondas mais próximas, de amplitude constante e maior.'),
            f(26, [106, 915, 572, 353], 'Gráfico B: até 9 min, ondas de amplitude constante; depois, ondas mais próximas, que começam maiores e diminuem de amplitude.'),
            f(26, [106, 1363, 572, 355], 'Gráfico C: ondas de mesmo espaçamento, com amplitude constante no início e que depois diminui.'),
            f(26, [724, 468, 565, 353], 'Gráfico D: amplitude constante e igual nos dois trechos; depois de 9 min as ondas ficam mais próximas.'),
            f(26, [724, 915, 570, 355], 'Gráfico E: amplitude constante e igual nos dois trechos; até 9 min as ondas são mais próximas e, depois, mais espaçadas.'),
        ],
    },
    169: {
        trocar: [['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z A B C Letra', '§F Disponível', '']],
        figuras: [f(27, [78, 362, 1220, 174], 'Correspondência entre o alfabeto do texto original e o do texto codificado, deslocado três posições: A vira D, B vira E, C vira F, e assim por diante, até X, Y e Z, que viram A, B e C.', 'Disponível em')],
        alternativas: ['1/25 + 1/25 + 1/25', '24/25 + 23/24 + 1/23', '1/25 × 1/24 × 1/23', '24/25 × 23/25 × 1/25', '24/25 × 23/24 × 1/23'],
    },
    170: { enunciado: 'Em uma região com grande incidência de terremotos, observou-se que dois terremotos ocorridos apresentaram magnitudes M₁ e M₂, medidos segundo a escala Richter, e liberaram energias iguais a E₁ e E₂, respectivamente. Entre os estudiosos do assunto, é conhecida uma expressão algébrica relacionando esses valores dada por\n\nM₂ − M₁ = (2/3) log (E₂/E₁)\n\nEstudos mais abrangentes observaram que o primeiro terremoto apresentou a magnitude M₁ = 6,9 e a energia liberada foi um décimo da observada no segundo terremoto.\n\nO valor aproximado da magnitude M₂ do segundo terremoto, expresso com uma casa decimal, é igual a' },
    171: { alternativas: ['hexágono regular, pois a área do jardim, em metro quadrado, será k²√3/24.', 'hexágono regular, pois a área do jardim, em metro quadrado, será 3k²√3/2.', 'quadrado, pois a área do jardim, em metro quadrado, será k²/16.', 'triângulo equilátero, pois a área do jardim, em metro quadrado, será k²√3/36.', 'triângulo equilátero, pois a área do jardim, em metro quadrado, será k²√3/4.'] },
    172: {
        enunciado: 'Um aeroporto disponibiliza o serviço de transporte gratuito entre seus dois terminais utilizando os ônibus A e B, que partem simultaneamente, de hora em hora, de terminais diferentes. A distância entre os terminais é de 9 000 metros, e o percurso total dos ônibus, de um terminal ao outro, é monitorado por um sistema de cinco câmeras que cobrem diferentes partes do trecho, conforme o esquema.\n\nO alcance de cada uma das cinco câmeras é:\n\n• câmera I: 1/5 do percurso;\n• câmera II: 3/10 do percurso;\n• câmera III: 1/10 do percurso;\n• câmera IV: 1/10 do percurso;\n• câmera V: 3/10 do percurso.\n\nEm determinado horário, o ônibus A parte do terminal 1 e realiza o percurso total com velocidade constante de 250 m/min; enquanto o ônibus B, que parte do terminal 2, realiza o percurso total com velocidade constante de 150 m/min.\n\nQual câmera registra o momento em que os ônibus A e B se encontram?',
        figuras: [f(28, [398, 866, 580, 128], 'Trecho entre o Terminal 1 e o Terminal 2, dividido em dez partes iguais; as câmeras cobrem, em sequência: I, duas partes; II, três; III, uma; IV, uma; V, três.', 'O alcance')],
    },
    173: { figuras: [f(29, [126, 333, 502, 623], 'Gráfico de barras empilhadas da quantidade de funcionários por setor e faixa etária (até 25 anos; entre 25 e 45; a partir de 45). Administrativo, 80: 20%, 30% e 50%. Logística, 120: 25%, 40% e 35%. Produção, 200: 40%, 35% e 25%.', 'Uma viagem')] },
    174: {
        figuras: [f(29, [720, 402, 562, 622], 'Duas paredes paralelas quadriculadas sobre uma base. A trajetória vai de A (canto superior da parede da direita) a B (na parede da esquerda), desce até C (mesma parede), vai a D e desce até E (parede da direita) e termina em F, na borda da frente da base.', 'A projeção ortogonal')],
        alternativas_figura: [
            f(29, [732, 1106, 213, 213], 'Projeção A em uma malha 4 por 4: liga o canto superior direito à borda esquerda, segue na horizontal até a borda direita e desce em diagonal até o meio do lado de baixo.'),
            f(29, [732, 1342, 213, 213], 'Projeção B: ziguezague do canto superior direito à borda esquerda, depois até o meio da borda direita e até o meio do lado de baixo.'),
            f(29, [732, 1578, 213, 213], 'Projeção C: do canto superior direito à borda esquerda, depois em diagonal até a borda direita, um trecho vertical e outro inclinado até o meio do lado de baixo.'),
            f(29, [1037, 1106, 213, 213], 'Projeção D: do canto superior direito à borda esquerda, trecho vertical, trecho horizontal até a borda direita, trecho vertical e trecho inclinado até o meio do lado de baixo.'),
            f(29, [1037, 1340, 213, 213], 'Projeção E: do canto superior direito à borda esquerda, trecho horizontal até a borda direita, trecho vertical e trecho inclinado até o meio do lado de baixo.'),
        ],
    },
    175: {
        enunciado: 'Uma indústria faz uma parceria com uma distribuidora de sucos para lançar no mercado dois tipos de embalagens. Para a fabricação dessas embalagens, a indústria dispõe de folhas de alumínio retangulares, de dimensões 10 cm por 20 cm. Cada uma dessas folhas é utilizada para formar a superfície lateral da embalagem, em formato de cilindro circular reto, que posteriormente recebe fundo e tampa circulares. A figura ilustra, dependendo de qual das duas extensões será utilizada como altura, as duas opções para formar a possível embalagem.\n\nDentre essas duas embalagens, a de maior capacidade apresentará volume, em centímetro cúbico, igual a',
        figuras: [f(30, [92, 519, 572, 218], 'Embalagem 1: folha com 10 cm de base e 20 cm de altura, enrolada em um cilindro alto e fino. Embalagem 2: folha com 20 cm de base e 10 cm de altura, enrolada em um cilindro baixo e largo.', 'Dentre essas')],
        alternativas_figura: soTexto(['4 000 π', '2 000 π', '4 000/π', '1 000/π', '500/π']),
    },
    176: { figuras: [f(30, [708, 386, 589, 523], 'Gráfico da receita anual, em milhão de reais, de 2014 a 2021, com pontos anuais e uma reta de tendência que passa por 4 em 2014, 5 em 2017 e 6 em 2020.', 'A estimativa')] },
    177: {
        trocar: [['Quantidade de mochilas 30', 'O custo total, em real', '']],
        figuras: [f(31, [83, 407, 586, 145], 'Tabela (quantidade de mochilas; custo total em reais): 30; 1 050,00. 50; 1 650,00. 100; 3 150,00.', 'O custo total, em real')],
    },
    178: {
        trocar: [['Meses Maio', 'Nessa cidade', '']],
        figuras: [f(31, [80, 988, 591, 163], 'Quadro da média mensal da umidade relativa do ar (%): maio 66, junho 64, julho 54, agosto 46, setembro 60, outubro 64.', 'Nessa cidade')],
    },
    180: {
        enunciado: 'Um hospital tem 7 médicos cardiologistas e 6 médicos neurologistas em seu quadro de funcionários. Para executar determinada atividade, a direção desse hospital formará uma equipe com 5 médicos, sendo, pelo menos, 3 cardiologistas.\n\nA expressão numérica que representa o número máximo de maneiras distintas de formar essa equipe é',
        alternativas_figura: [
            f(31, [742, 1139, 85, 58], '(7!/4!) × (6!/4!)'),
            f(31, [744, 1215, 154, 62], '7!/(3! × 4!) × 6!/(2! × 4!)'),
            f(31, [744, 1295, 238, 62], '7!/(3! × 4!) + 6!/(2! × 4!) + 5!/(1! × 4!)'),
            f(31, [744, 1376, 558, 70], '[7!/(3! × 4!) + 6!/(2! × 4!)] × [7!/(4! × 3!) + 6!/(1! × 5!)] × [7!/(5! × 2!) + 6!/(0! × 6!)]'),
            f(31, [744, 1464, 558, 70], '[7!/(3! × 4!) × 6!/(2! × 4!)] + [7!/(4! × 3!) × 6!/(1! × 5!)] + [7!/(5! × 2!) × 6!/(0! × 6!)]'),
        ],
    },
};

// Matéria de cada questão: classificação feita na conferência (o INEP informa só a área). Serve para filtrar e mostrar o desempenho.
const faixa = (lista, inicio) => Object.fromEntries(lista.split(' ').map((m, i) => [inicio + i, m]));
const M = { Po: 'Português', Li: 'Literatura', Ar: 'Artes', EF: 'Educação Física', Ti: 'Tecnologias da informação', Hi: 'História', Ge: 'Geografia', Fi: 'Filosofia', So: 'Sociologia', Bi: 'Biologia', Fs: 'Física', Qu: 'Química', Gm: 'Geometria', Ar_: 'Aritmética e proporção', Al: 'Álgebra e funções', Es: 'Estatística', Pr: 'Probabilidade e contagem' };
const codigos = {
    // 6 a 45
    ...faixa('Po EF Ar EF Ti Po Po Po Po Ti Ar Ti EF Li Po Ar Li Po Li Ar EF Po Li Li Li Li Li Po Ti Li Ar Po Li Po EF Po Li Ar EF Ti', 6),
    // 46 a 90
    ...faixa('Ge Hi Ge Hi Hi Hi So Ge Fi Fi So Ge Fi Hi Ge Fi Fi So Hi So So Ge Ge Fi Ge Ge So Hi Hi Hi Fi Hi Fi Ge So Ge Fi Ge Hi Hi Ge Fi Ge Ge So', 46),
    // 91 a 135
    ...faixa('Fs Qu Qu Qu Bi Fs Qu Bi Fs Fs Fs Bi Fs Bi Bi Fs Bi Bi Bi Bi Bi Bi Bi Qu Bi Qu Bi Qu Fs Bi Fs Fs Qu Bi Qu Bi Fs Qu Fs Fs Fs Fs Qu Bi Qu', 91),
    // 136 a 180
    ...faixa('Ar_ Es Pr Ar_ Ar_ Al Al Ar_ Gm Gm Al Ar_ Al Gm Gm Gm Es Ar_ Es Gm Al Al Ar_ Ar_ Ar_ Al Al Gm Gm Pr Ar_ Ar_ Al Pr Al Gm Ar_ Pr Gm Gm Al Al Es Ar_ Pr', 136),
};
export const materias = Object.fromEntries(Object.entries(codigos).map(([n, c]) => [n, M[c]]));
