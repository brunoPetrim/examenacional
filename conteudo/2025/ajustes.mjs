// Ajustes feitos à mão sobre a extração automática (bruto.json), conferidos página por página no caderno oficial de 2025.
// - figuras: recorte [x, y, largura, altura] na página desenhada com 1375 px de largura; `antes` = figura entra antes do parágrafo que contém o texto
// - trocar: [início, fim, novo] substitui do texto `início` (inclusive) até `fim` (exclusive); usado em tabelas e fórmulas
// - enunciado / alternativas: substituem o texto extraído (versos, fórmulas com índice e expoente)
// - alt das figuras: descrição neutra, sem entregar a resposta

// hífen repetido na quebra de linha, fórmulas químicas com índice e restos de quebra de linha
export const substituicoes = [
    ['Afro--Brasileira', 'Afro-Brasileira'],
    ['editores--chefes', 'editores-chefes'],
    ['numa ciranda\n\nque vai', 'numa ciranda que vai'],
    ['CO2', 'CO₂'],
    ['H2S', 'H₂S'],
    ['H2O', 'H₂O'],
    ['Cl2', 'Cl₂'],
    ['TiO2', 'TiO₂'],
    ['TiCl4', 'TiCl₄'],
    ['SiO2', 'SiO₂'],
    ['NH4HCO3', 'NH₄HCO₃'],
    ['NH3 (g)', 'NH₃ (g)'],
    ['Nb2O5', 'Nb₂O₅'],
    ['Al2O3', 'Al₂O₃'],
    ['mol−1', 'mol⁻¹'],
    ['K−1', 'K⁻¹'],
];

const f = (pagina, rect, alt, antes) => ({ pagina, rect, alt, antes });

// o extrator deixa um «E» solto da marca-d'água no fim da última alternativa de algumas colunas
const e = (textoE) => [null, null, null, null, textoE];

// parágrafos em prosa que a extração quebrou no meio (nestas questões não há verso nem lista)
export const juntar = [18, 20, 21, 22, 32, 35, 36, 53, 55, 59, 61, 65, 67, 70, 74, 75, 77, 82, 83, 84, 88, 89, 99, 125, 131, 145, 150, 153, 157, 158, 160, 161, 170, 19, 114, 123, 132, 133, 141, 171];

export const ajustes = {
    // ───────────── Dia 1: Inglês e Espanhol ─────────────
    '3-ingles': { enunciado: 'Remember the sky that you were born under,\nknow each of the star’s stories.\nRemember the moon, know who she is.\nRemember the sun’s birth at dawn. [...]\n\nRemember your birth, how your mother struggled\nto give you form and breath [...]\n\nRemember the earth whose skin you are:\nred earth, black earth, yellow earth, white earth\nbrown earth, we are earth.\nRemember the plants, trees, animal life who all have their\ntribes, their families, their histories, too [...]\n\nRemember you are all people and all people are you.\nRemember you are this universe and this universe is you.\n\nRemember all is in motion, is growing, is you.\n\n§F HARJO, J. She Had Some Horses. Londres: W. Norton & Company, 1983 (fragmento).\n\nNesse poema, de uma autora de ascendência indígena, o eu lírico ressalta a' },
    '5-ingles': { figuras: [f(3, [422, 718, 515, 684], 'Fotografia do balcão de uma cafeteria com três copos de papel em fila, do maior para o menor. No maior está escrito «16 ounce: What is sleep?»; no do meio, «12 ounce: Slept 5-7 hours»; no menor, «8 ounce: Slept 8-10 hours».', 'Disponível em')] },
    '2-espanhol': { trocar: [['\nSea uno', ' u otro', ' Sea uno']] },
    '3-espanhol': { trocar: [['\ndas memórias', ' do eu', ' das memórias']] },
    '4-espanhol': { figuras: [f(5, [360, 230, 639, 597], 'Charge em que um menino conversa com alguém fora do quadro. A voz pergunta: «¿Qué van a hacer en el cole para el día de la paz…?». O menino responde: «Vamo a sortá una paloma ahí…». A voz: «¿Y luego?». O menino: «Yoquisé… Luego vamo acogehla…».', 'MORGAN')] },
    '5-espanhol': { trocar: [['\nHacer cortes', ' generacionales', '\n\nHacer cortes'], ['\n“Antes las', ' generaciones', '\n\n“Antes las'], ['\nNinguna de', ' las generaciones', '\n\nNinguna de']] },

    // ───────────── Dia 1: Linguagens ─────────────
    11: { trocar: [['\ne ajuntado', ' cobre', ' e ajuntado']] },
    13: { trocar: [['\n\ne médio', ', oficiais', ' e médio']] },
    14: {
        figuras: [f(8, [710, 932, 611, 577], 'Cartaz: retrato de um homem de óculos e barba, com figuras desenhadas no alto da cabeça e uma cidade na camiseta. De um lado: «Você entra Fernando.»; do outro: «E sai Pessoa.». Embaixo: «26ª Bienal Internacional do Livro de São Paulo. Todo mundo sai melhor do que entrou. 02 a 10 de julho. Novo local: Expo Center Norte».', 'Disponível em')],
        alternativas: e('evidenciar a influência de Pessoa na literatura brasileira.'),
    },
    15: { figuras: [f(9, [55, 454, 610, 498], 'Dois retratos pintados lado a lado. Figura 1: PAULA, D. «Zeferina». Óleo sobre tela, 59 × 44 cm, Masp, São Paulo, 2018: mulher negra de brincos e vestido escuro com renda. Figura 2: PAULA, D. «João de Deus Nascimento». Óleo sobre tela, 59,5 × 44 cm, Masp, São Paulo, 2018: homem negro de barba, com paletó, colete e gravata branca.', 'Disponível em')] },
    21: { alternativas: e('preocupações com as políticas públicas assistenciais.') },
    22: { figuras: [f(11, [55, 728, 610, 466], 'Fotografia de seis pequenas esculturas de bailarinos, feitas de gravetos, com cabeças pintadas e roupas coloridas, em várias posições sobre bases de madeira.', 'FARIAS')] },
    23: { figuras: [f(11, [696, 589, 608, 827], 'Obra em que uma parede de azulejos portugueses está rasgada no centro: a camada de azulejos se desprende e pende para baixo, deixando ver um volume vermelho-escuro que imita carne.', 'VAREJÃO')] },
    24: { figuras: [f(12, [320, 222, 753, 698], 'Cartaz do Unicef com fotos de duas crianças. Na primeira, um menino indígena: «Carlos Pataxicoré, aos 36 anos, médico e o futuro todo pela frente.» Na segunda, uma menina negra: «Quézia Silva, aos 29 anos, advogada e o futuro todo pela frente.» Abaixo: «Em um mundo de diferenças, enxergue a igualdade. O Brasil tem 31 milhões de crianças negras e indígenas. A maioria sofre com discriminação racial, sem ter acesso à educação, à saúde e ao desenvolvimento. Ajude a mudar essa realidade. Contribua para uma infância sem racismo.»', 'Disponível em')] },
    25: { alternativas: e('humor gerado pelo uso das estruturas linguísticas que são objeto da reflexão desenvolvida.') },
    26: {
        trocar: [['Revista Língua', ' Portuguesa', '§F Revista Língua']],
        figuras: [f(13, [55, 229, 610, 685], 'Texto «Doce mistura»: «A canjica – creme amarelo à base de milho – é prova da diversidade do Brasil, pelas variações em seu nome de batismo. Servido polvilhado com canela, o doce confunde: o que lá no norte é “canjica”, lá no sul é “curau”. Os nomes se invertem quando o doce muda. O creme branco com os grãos inteiros de milho, no sul, é “canjica”, e, no norte, “curau”.» Abaixo, a foto de uma tigela do doce, com setas para os nomes: Curau (MG, SP, MT e GO); Corá, piruruca, pururuca ou jimbelê (MG); Canjiquinha (RJ); Coral e papa de milho (RJ, MG); Canjica de milho verde (BA).', 'Revista Língua')],
    },
    28: { enunciado: 'Pequenino morto\n\nTange o sino, tange, numa voz de choro,\nNuma voz de choro... tão desconsolado...\nNo caixão dourado, como em berço de ouro,\nPequenino, levam-te dormindo... Acorda!\nOlha que te levam para o mesmo lado\nDe onde o sino tange numa voz de choro...\nPequenino, acorda!\n\nQue caminho triste, e que viagem! Alas\nDe ciprestes negros a gemer no vento;\nTanta boca aberta de famintas valas\nA pedir que as fartem, a esperar que as encham...\nPequenino, acorda! Recupera o alento,\nFoge da cobiça dessas fundas valas\nA pedir que as encham.\n\n§F CARVALHO, V. Poemas e canções. Rio de Janeiro: Saraiva, 1962 (fragmento).\n\nNesse fragmento do poema, o sentimento de luto adquire contornos expressivos e é intensificado pela' },
    30: { trocar: [['\nMoju, dono', ' da água', '\n\nMoju, dono']] },
    31: { figuras: [f(14, [72, 1037, 610, 493], 'Página com o título «dezenove», três pequenas peças coloridas e o texto: «Cada vez mais somos convocados para dentro das Redes. Mas não levamos a nossa rede e penduramos no alpendre da casa de um amigo, não sentimos o cheiro da casa enquanto o café se derrama na xícara ou ouvimos o piar dos passarinhos ou a música da chuva. A Rede nos convoca e o que somos lá dentro é o que somos do lado de fora? Há um intervalo entre este eu dentro da tela e o outro que somos? A palavra rede é vasta.»', 'MURRAY')] },
    33: {
        figuras: [f(14, [710, 1110, 611, 341], 'Peça com selos «Dossiê violência contra as mulheres», «#Desafio… igualdade» e «Anuário Brasileiro de Segurança Pública 2019», a imagem «Maria da Penha vai à escola» e o texto: «Por que falar sobre violência contra mulheres na escola? A violência de gênero afeta a vida de meninas e meninos em vários aspectos e hoje é um dos grandes empecilhos para que vivam plenamente, com segurança e qualidade de vida.»', 'Disponível em')],
        alternativas: e('dar visibilidade a estudos e pesquisas do setor de segurança.'),
    },
    34: { figuras: [f(15, [55, 229, 610, 917], 'Capa da revista Galileu: «A ciência ajuda você a mudar o mundo. Ed. 371, fevereiro de 2023». A ilustração mostra muitas pessoas, cada uma dentro do seu próprio buraco no chão, várias olhando para o celular. Texto: «Você (não) está sozinho. No Brasil, metade da população se sente solitária, e a mesma sensação cresce em outras partes do mundo. Por que devemos repensar nossas relações?».', 'Disponível em')] },
    38: { enunciado: '⟨1⟩O mais assustador do meteoro que cruzou o céu da Sibéria e explodiu no ar como ⟨2⟩várias bombas atômicas é que ele chegou sem ser anunciado. Com todas as atenções ⟨3⟩voltadas para o outro asteroide, o que passou de raspão, o asteroide da Sibéria entrou pela ⟨4⟩porta dos fundos sem ser detectado. A desculpa é que era pequeno demais para chamar a ⟨5⟩atenção e por isso os alarmes não funcionaram. Nossa ilusão, até agora, era que qualquer ⟨6⟩detrito espacial que se aproximasse de nós seria identificado e rotulado, e sua trajetória ⟨7⟩calculada até o último milímetro com grande antecedência, o que nos daria tempo para ⟨8⟩preparar o espírito — ou usar nossos cartões de crédito até o limite — no caso da colisão ⟨9⟩com a Terra ser inevitável.\n\n§F VERISSIMO, L. F. Disponível em: www.estadao.com.br. Acesso em: 1 mar. 2013.\n\nCom base na organização coesiva desse texto, o(a)' },
    41: { figuras: [f(18, [429, 578, 534, 242], 'Fotografia de um banco de madeira esculpido em forma de tatu, com o corpo coberto de pontos e faixas pretas.', 'KAMAYURÁ')] },
    42: {
        trocar: [['TRADUZINDO', 'Nesse texto', '§F Superinteressante, n. 322, ago. 2013 (adaptado).\n\n']],
        figuras: [f(18, [80, 1212, 1230, 336], 'Quadro «Traduzindo o juridiquês», com dois exemplos. Primeiro: «Denego a liminar pleiteada na exordial, inobstante após a oitiva da parte adversa e da dilação probatória possa lograr alcançar um outro epílogo para o deslinde da quaestio sub examine.» Tradução: «Não atendo, por ora, a liminar requerida na petição inicial, ainda que possa chegar a uma outra conclusão após ouvir a outra parte e avaliar as provas produzidas.» Segundo: «Proposta de emenda à Constituição 269 de 2013. Aplica-se aos Governadores e Prefeitos o Regime Geral de Previdência Social, vedada a concessão graciosa, após o término do mandato, de vantagem pecuniária, verba de representação, pensão ou subsídio.» Tradução: «Torna-se proibido pagar benefícios vitalícios para ex-prefeitos e ex-governadores.»', 'Superinteressante')],
        alternativas: e('técnica, que facilita a circulação de informações no sistema judiciário.'),
    },
    44: { trocar: [['cognitivas;\n\n', '3 –', 'cognitivas;\n']] },
    45: { figuras: [f(19, [694, 725, 610, 608], 'Ilustração de duas mãos em concha segurando água, onde aparecem uma menina pequena e um barquinho de papel. Texto: «Gufra (árabe): A quantidade de água que pode ser segurada com as mãos».', 'ROMANZOTI')] },

    // ───────────── Dia 1: Ciências Humanas ─────────────
    47: { figuras: [f(22, [393, 843, 606, 339], 'Imagem de satélite da América do Sul, do Atlântico e da África, com o contorno dos estados do Brasil. As cores mostram a concentração em PPbv (partes por bilhão em volume), na escala 0, 50, 100, 500 e 1200: as manchas mais escuras estão no centro-sul da África e há uma faixa que atravessa o oceano até a América do Sul.', 'Disponível em')] },
    48: {
        trocar: [['\n\nA eloquência', ', quando', ' A eloquência']],
        alternativas: e('âmbito da persuasão, análogo às críticas platônicas aos sofistas.'),
    },
    49: { figuras: [f(23, [55, 268, 609, 738], 'Pintura de uma praça de Veneza junto a um grande edifício com arcos. À esquerda, dois homens com trajes orientais; ao centro, grupos conversando; à direita, homens sentados em volta de uma banca com livros; há cães no chão.', 'CARLEVARIS')] },
    51: { trocar: [['PAULINHO DA VIOLA', 'A letra da canção', '§F PAULINHO DA VIOLA. Foi um rio que passou em minha vida. Rio de Janeiro: Odeon, 1970.\n\n']] },
    56: { alternativas: e('Sucateamento da indústria de transformação.') },
    61: { trocar: [['ARISTÓTELES.', ' Política', '§F ARISTÓTELES.']] },
    63: {
        trocar: [['§F Fonte', 'Qual condição', 'Fonte: USDA, 2020. Elaboração CNA.\n*Fatia de participação na produção mundial.\n\n§F Disponível em: www.cnabrasil.org.br. Acesso em: 15 out. 2021.\n\n']],
        figuras: [f(26, [133, 687, 1126, 375], 'Quadro (produto: produção e posição; exportação e posição; fatia). Açúcar: 29,5 Mi t (2º); 19,6 Mi t (1º); 36%. Café: 3,8 Mi t (1º); 1,9 Mi t (1º); 27%. Suco de laranja: 1,3 Mi t (1º); 1,2 Mi t (1º); 76%. Soja: 117 Mi t (2º); 75,4 Mi t (1º); 51%. Carne de frango: 13,3 Mi t (2º); 3,6 Mi t (1º); 38%. Carne bovina: 9,9 Mi t (2º); 2,0 Mi t (1º); 22%. Milho: 101 Mi t (3º); 39,0 Mi t (3º); 20%. Carne suína: 3,7 Mi t (4º); 0,7 Mi t (4º); 10%.', 'Fonte: USDA')],
    },
    64: { alternativas: e('apoio dos parlamentares aos candidatos oposicionistas.') },
    66: { trocar: [['\n\nà oposição', ' política', ' à oposição']] },
    68: { figuras: [f(27, [694, 455, 610, 406], 'Fotografia aérea do litoral de Salvador: em primeiro plano, uma ponta de terra com um forte e um farol; atrás, avenidas, praia e muitos edifícios.', 'Salvador, capital')] },
    72: { trocar: [['TEXTO I\nEm', ' conjunto', 'TEXTO I\n\nEm'], ['Pré-socráticos.', ' São Paulo', '§F Pré-socráticos.']] },
    75: { alternativas: e('ocorrência da erosão laminar.') },
    77: { figuras: [f(29, [66, 941, 599, 295], 'Charge dividida em duas partes por um muro. De um lado, um homem sorri ao lado de um carro elétrico verde, sob o sol, ligado a um cabo. Do outro lado do muro, duas pessoas sujas puxam o cabo até a tomada, num cenário escuro, com fumaça e lixo.', 'A mudança')] },
    85: {
        trocar: [['O cinema e a criança.', ' Diário', '§F O cinema e a criança.']],
        alternativas: e('justificativas idênticas acerca de um mesmo aspecto cultural.'),
    },
    88: { trocar: [['Declaração das Nações', 'Os direitos reconhecidos', '§F Declaração das Nações Unidas sobre os Direitos dos Povos Indígenas. 107ª Sessão Plenária, 13 de setembro de 2007. Disponível em: www.un.org. Acesso em: 18 abr. 2015 (adaptado).\n\n']] },
    89: { trocar: [['BÍBLIA. Êxodo', ' 31', '§F BÍBLIA. Êxodo'], ['BÍBLIA. Atos', ' 7', '§F BÍBLIA. Atos'], ['ALCORÃO.', ' Sura', '§F ALCORÃO.']] },

    // ───────────── Dia 2: Ciências da Natureza ─────────────
    91: { figuras: [f(2, [61, 612, 608, 255], 'Esquema de dois círculos. Carvão comum: poucos furos pequenos, os mesoporos. Carvão ativado: bordas recortadas e furos de vários tamanhos (macroporo, mesoporo e microporo), com impurezas adsorvidas na superfície.', 'CORRÊA')] },
    94: {
        trocar: [['Aparelho Potência', 'Em um dia quente', '']],
        figuras: [f(2, [711, 908, 606, 312], 'Quadro (aparelho; potência em watt): luminária de LED 5; computador 250; impressora a laser 660; secador de cabelos 750; cafeteira 900; condicionador de ar portátil 1 100. Ao lado, a foto de uma régua com seis tomadas.', 'Em um dia quente')],
        alternativas: e('0'),
    },
    97: {
        trocar: [['\nNo esquema', ', estão', ' No esquema']],
        figuras: [f(3, [707, 407, 583, 466], 'Esquema: cultura de células infectadas com vírus; (1) isolamento dos vírus; (2) inativação dos vírus pelo calor ou por ação química; (3) aplicação da vacina numa pessoa; (4) no organismo, moléculas em forma de Y junto dos vírus.', 'O antígeno')],
    },
    98: { trocar: [['CARLOS JR.', 'Em longo prazo', '§F CARLOS JR., L. A.; BARBOSA, N. P. U.; FERNANDES, G. W. O capim-gordura e as invasões no Cerrado brasileiro. Jornal do Biólogo, mar.-jun. 2008 (adaptado).\n\n']] },
    99: {},
    104: { trocar: [['aumentou em\n', '50%', 'aumentou em '], ['mais quente\n', 'em comparação', 'mais quente '], ['Um guia rápido', 'Qual ação', '§F Um guia rápido para entender as mudanças climáticas. Disponível em: www.bbc.com. Acesso em: 6 dez. 2021 (adaptado).\n\n']] },
    105: { figuras: [f(5, [214, 357, 931, 374], 'Esquema de usina nuclear. No vaso de contenção: reator com o elemento combustível, pressurizador, gerador de vapor e bomba (circuito primário). Circuito secundário: vapor, turbina ligada ao gerador elétrico e à torre de transmissão, condensador, bombas e tanque de água de alimentação. Sistema de água de refrigeração: liga o condensador à torre de resfriamento e a um ecossistema aquático.', 'Durante a operação')] },
    106: {
        trocar: [['(AzO2)', '. Analogamente', '(AzO²)'], ['NaAzO3', '.', 'NaAzO³']],
        figuras: [f(5, [290, 1207, 779, 200], 'Fotografia antiga de uma sala de aula, com a lousa ampliada ao lado: AzO + O = AzO²; SO² + H²O = H²SO³; 2 H²SO³ + O² = 2 H²SO⁴; 2 HCl + MgO²H² = MgCl² + 2 H²O.', 'O nitrogênio era')],
        alternativas: ['HAzO³ e CaCl²', 'HAz³O e Ca²Cl', 'H³AzO⁴ e CaCl', 'HAz³O e KCl²', 'HAzO² e KCl'],
    },
    107: {
        figuras: [f(6, [207, 300, 342, 446], 'Desenhos de insetos vermelhos. Parentais: macho com quatro pintas pretas cruzado com fêmea com uma listra preta central. Primeira geração: macho e fêmea com as quatro pintas e a listra.', 'Qual alternativa')],
        alternativas_figura: [
            f(6, [102, 842, 416, 146], 'Machos e fêmeas: quatro insetos com quatro pintas.'),
            f(6, [102, 1040, 416, 146], 'Machos e fêmeas: quatro insetos com uma listra.'),
            f(6, [102, 1238, 416, 146], 'Machos e fêmeas: quatro insetos com pintas e listra.'),
            f(6, [102, 1438, 416, 146], 'Machos e fêmeas: dois insetos com pintas e dois com listra.'),
            f(6, [102, 1638, 416, 146], 'Machos e fêmeas: um inseto com pintas, um com listra e dois com pintas e listra.'),
        ],
    },
    108: { alternativas_figura: [
        f(6, [740, 567, 582, 243], 'Gráfico força de atrito × tempo: diminui, depois aumenta e fica constante num valor maior que o inicial.'),
        f(6, [740, 813, 582, 241], 'Gráfico força de atrito × tempo: aumenta, depois diminui e fica constante num valor menor que o inicial.'),
        f(6, [740, 1057, 582, 241], 'Gráfico força de atrito × tempo: constante o tempo todo.'),
        f(6, [740, 1301, 582, 241], 'Gráfico força de atrito × tempo: começa constante e depois diminui.'),
        f(6, [740, 1545, 582, 241], 'Gráfico força de atrito × tempo: aumenta e depois diminui até um valor menor que o inicial.'),
    ] },
    109: { figuras: [f(7, [52, 446, 612, 223], 'Reação: o ácido anacárdico (anel aromático com os grupos OH, COOH e C₁₅H₃₁), aquecido de 180 °C a 200 °C, forma o cardanol (anel aromático com os grupos OH e C₁₅H₃₁) e CO₂.', 'MAZZETTO')] },
    111: { figuras: [f(7, [707, 365, 592, 581], 'Esquema de um biodigestor. 1: excrementos animais e restos de alimentos são misturados com água no alimentador do biodigestor. 2: dentro do biodigestor, a ação das bactérias decompõe os resíduos, transformando-os em gás metano e adubo. 3: o gás metano pode ser encanado para alimentar um gerador ou aquecedor. 4: as sobras servem como fertilizante.', 'Disponível em')] },
    113: {
        trocar: [['Figura 2\n\nGrupo', 'Nessa situação', '§F Grupo de Reelaboração do Ensino de Física. Física 3: eletromagnetismo. São Paulo: Edusp, 2000 (adaptado).\n\n']],
        figuras: [
            f(8, [88, 475, 579, 410], 'Figura 1: tubo de imagem, com o filamento na posição A, anéis aceleradores, um par de placas na região B e a tela. Na tela estão marcados os pontos 1 (em cima), 2 (embaixo), 3 (à direita), 4 (à esquerda) e 5 (no centro).', 'Na Figura 2'),
            f(8, [176, 1027, 399, 243], 'Figura 2: uma carga negativa com velocidade v para a direita entra entre duas placas horizontais, onde o campo elétrico E aponta para cima.', 'Grupo de Reelaboração'),
        ],
    },
    114: { figuras: [f(8, [718, 415, 597, 178], 'Tirinha em um só quadro: Mônica pergunta, gritando, «E quem está gritando muito?». À mesa, taças quebradas, um rapaz e o Cebolinha assustados e um garçom com taças trincadas na bandeja.', 'Disponível em')] },
    115: {
        trocar: [['Borneol\n\n§F SANTOS', 'O frasco contendo', '§F SANTOS, A. P. B. et al. Oxidação do borneol à cânfora com água sanitária: um experimento simples de baixo custo e limpo. Química Nova, n. 6, 2009 (adaptado).\n\n']],
        figuras: [f(8, [917, 1206, 192, 265], 'Fórmula estrutural do borneol: dois anéis em ponte, com três grupos CH₃ e um grupo OH.', 'SANTOS')],
        alternativas: ['C₉H₁₆O', 'C₉H₁₇O', 'C₁₀H₁₆O', 'C₁₀H₁₆O₂', 'C₁₀H₁₈O₂'],
    },
    117: {
        trocar: [['(g) TiCl₄', ' (g) + O', '(g) ⇌ TiCl₄'], ['O2 (g) ΔH', ' =', 'O₂ (g)    ΔH']],
        alternativas: [null, null, 'Aumentando a pressão parcial de O₂.', null, 'Variando a quantidade de TiO₂.'],
    },
    118: {
        trocar: [['50 m2', ' de área', '50 m²'], ['até 104 Pa', '. O gerente', 'até 10⁴ Pa'], ['kg/m3', '. Considere', 'kg/m³'], ['m/s2', '.', 'm/s²']],
    },
    119: {
        figuras: [f(9, [865, 479, 266, 102], 'Gerador de força eletromotriz ε = 40 V em série com uma resistência interna r.', 'O eletrotécnico')],
        alternativas_figura: [
            f(9, [722, 846, 218, 175], 'Circuito com gerador de 136 V e resistência de 3,2 Ω ligado à bomba.'),
            f(9, [722, 1037, 218, 173], 'Circuito com gerador de 120 V e resistência de 2,4 Ω ligado à bomba.'),
            f(9, [722, 1230, 218, 178], 'Circuito com gerador de 120 V e resistência de 5,3 Ω ligado à bomba.'),
            f(9, [722, 1420, 218, 173], 'Circuito com gerador de 102 V e resistência de 2,4 Ω ligado à bomba.'),
            f(9, [722, 1611, 218, 174], 'Circuito com gerador de 102 V e resistência de 5,3 Ω ligado à bomba.'),
        ],
    },
    120: {
        trocar: [['Manual de referência', 'Nesse sistema', '§F Manual de referência e instalação: sensor de barreira ativo. Disponível em: cs.ind.br. Acesso em: 2 dez. 2021 (adaptado).\n\n']],
        figuras: [f(10, [87, 540, 580, 352], 'Um transmissor e um receptor ligados por um feixe de diâmetro d. Abaixo, cinco movimentos de um invasor: subindo um muro, 0,5 m/s; descendo um muro, 0,7 m/s; andando, 1,0 m/s; andando depressa, 2,0 m/s; correndo, 5,0 m/s.', 'Manual de referência')],
    },
    122: { figuras: [f(10, [712, 418, 608, 447], 'Esquema de um fogão por indução: a bobina de indução cria um campo magnético abaixo do vidro cerâmico; sobre o vidro fica a panela, com a indicação da transferência do calor gerado na panela para o conteúdo aquecido.', 'PEREIRA')] },
    123: { alternativas: e('Água.') },
    124: { enunciado: 'Objetos de prata escurecem em contato com compostos contendo enxofre por causa da formação de uma fina camada de sulfeto de prata. Um método simples para clarear o objeto consiste em forrar um recipiente com papel alumínio, adicionar ao recipiente uma solução aquosa de cloreto de sódio e, enfim, mergulhar o objeto de prata enegrecido. Em cerca de três minutos, a prata volta à coloração original. As seguintes semirreações e os respectivos potenciais-padrão de redução são úteis para a compreensão dos fenômenos ocorridos.\n\nAg₂S (s) + 2 e⁻ → 2 Ag (s) + S²⁻ (aq)    −0,69 V\n\nO₂ (g) + 4 H⁺ (aq) + 4 e⁻ → 2 H₂O (l)    +1,23 V\n\nAl³⁺ (aq) + 3 e⁻ → Al (s)    −1,68 V\n\n§F SARTORI, E. R.; BATISTA, E. F.; FATIBELLO-FILHO, O. Escurecimento e limpeza de objetos de prata: um experimento simples e de fácil execução envolvendo reações de oxidação-redução. Química Nova na Escola, n. 30, 2008 (adaptado).\n\nOs valores das diferenças de potencial-padrão das reações que representam o escurecimento e o clareamento do objeto de prata são, respectivamente:' },
    126: {
        trocar: [['Leste,\n', '20 km/h', 'Leste, '], ['velocidade v que', ' o piloto', 'velocidade v⃗ que']],
        figuras: [f(11, [696, 654, 600, 359], 'Eixos Oeste–Leste, Sul–Norte e vertical, com um avião na origem e o vetor velocidade v⃗. Linhas tracejadas indicam a posição a ser atingida, acima do plano horizontal, a leste e ao norte da origem.', 'Durante a ação')],
    },
    127: { alternativas_figura: [
        f(12, [102, 526, 339, 234], 'Gráfico energia × progresso da reação: as duas curvas partem de níveis diferentes de A (a pontilhada mais alta), têm o mesmo pico e terminam no mesmo nível B.'),
        f(12, [102, 783, 339, 232], 'Gráfico energia × progresso da reação: as duas curvas partem do mesmo A, têm o mesmo pico e terminam em níveis diferentes de B (a pontilhada mais alta).'),
        f(12, [102, 1040, 339, 231], 'Gráfico energia × progresso da reação: mesmo A e mesmo B, com o pico da curva pontilhada mais baixo.'),
        f(12, [102, 1296, 339, 233], 'Gráfico energia × progresso da reação: mesmo A e mesmo B, com o pico da curva pontilhada mais alto.'),
        f(12, [102, 1552, 339, 235], 'Gráfico energia × progresso da reação: a curva pontilhada tem A e B mais altos que os da contínua, com o mesmo pico.'),
    ] },
    128: { figuras: [f(12, [712, 466, 608, 495], 'Gráfico resistência (ohm) × temperatura (°C), com retas de −50 °C a 320 °C, valores aproximados. Sensor 1: de 225 a 230. Sensor 2: de 77 a 224. Sensor 3: de 147 a 169. Sensor 4: de 91 a 148. Sensor 5: de 65 a 145.', 'Os sensores que')] },
    129: {
        trocar: [['Teste Resultado', 'O ácido úsnico mostrou', '']],
        figuras: [f(12, [714, 1320, 604, 246], 'Quadro (teste; resultado): Aedes aegypti (larvas), baixa eficiência; bacilo de Koch, média eficiência; moluscos aquáticos (adultos), alta eficiência; pernilongo (larvas), média eficiência; vermes platelmintos, ineficiente.', 'O ácido úsnico mostrou')],
        alternativas: e('dengue.'),
    },
    130: {
        trocar: [['elétrica RC que', ' funciona', 'elétrica R_C que'], ['proteção RP\u202f,', ' de potência', 'proteção R_P,']],
        alternativas_figura: [
            f(13, [84, 704, 292, 174], 'Fonte, R_C e R_P ligados em paralelo, com R_P = 0,2 R_C.'),
            f(13, [84, 924, 292, 178], 'Fonte, R_C e R_P ligados em paralelo, com R_P = 1,2 R_C.'),
            f(13, [84, 1147, 292, 175], 'Fonte, R_P e R_C ligados em série, com R_P = 1,2 R_C.'),
            f(13, [84, 1367, 292, 174], 'Fonte, R_P e R_C ligados em série, com R_P = 2,2 R_C.'),
            f(13, [84, 1588, 292, 172], 'Fonte, R_P e R_C ligados em série, com R_P = 0,2 R_C.'),
        ],
    },
    132: { trocar: [['§I·', 'Uma conversa', 'n = 10 log₁₀ (I / I₀)\n\n']] },
    133: { figuras: [f(14, [83, 601, 589, 363], 'Esquema de camadas, de cima para baixo: surfactante (cadeias com átomos de flúor e extremidade negativa); camada superior de polímero (cargas positivas); nanopartículas de sílica (cargas negativas); camada inferior de polímero (cargas positivas); malha de aço.', 'BROWN')] },
    134: {
        figuras: [f(14, [720, 620, 593, 643], 'Fórmulas estruturais de cinco hormônios, todos com quatro anéis. Estradiol: dois grupos OH. Estriol: três grupos OH. Estrona: um grupo OH e um grupo C=O. Novestrol: dois grupos OH e um grupo C≡CH. Noretindrona: um grupo C=O, um grupo OH e um grupo C≡CH.', 'MUHAMMAD')],
        alternativas: e('Noretindrona.'),
    },
    135: {
        figuras: [
            f(15, [133, 752, 453, 375], 'Espectro de fotoluminescência no início do tratamento: curva de 525 a 725 nm, com máximo 1,0 em 600 nm.', 'SILVA'),
            f(15, [135, 1152, 451, 550], 'Figura 1: bebê sob luz azul, com um sensor vermelho em forma de coração na fralda. Figura 2: cores do sensor conforme o tempo de exposição: 0 h vermelho, 3 h laranja-avermelhado, 6 h laranja, 9 h amarelado e 12 h verde; a frequência aumenta com o tempo.', 'SILVA'),
        ],
        alternativas_figura: [
            f(15, [722, 259, 558, 306], 'A curva do final tem máximo perto de 555 nm, à esquerda da curva do início (600 nm).'),
            f(15, [722, 567, 558, 306], 'A curva do final tem máximo perto de 635 nm, à direita da curva do início (600 nm).'),
            f(15, [722, 874, 558, 306], 'As duas curvas têm máximo em 600 nm; a do final é mais baixa.'),
            f(15, [722, 1182, 558, 306], 'As duas curvas têm máximo em 600 nm; a do final é mais alta.'),
            f(15, [722, 1490, 558, 306], 'As duas curvas coincidem, com máximo em 600 nm.'),
        ],
    },

    // ───────────── Dia 2: Matemática ─────────────
    137: {
        figuras: [f(16, [349, 824, 695, 497], 'Infográfico «Perfil dos brasileiros nas redes sociais»: 90% dos internautas brasileiros acessam redes sociais. Mulheres × homens: 60% da quantidade de internautas brasileiros que acessam redes sociais são mulheres (12 figuras de mulheres e 8 de homens).', 'Disponível em')],
        alternativas: ['30/90', '36/100', '40/100', '40/90', '46/90'],
    },
    138: {
        trocar: [['A D', null, '']],
        figuras: [f(17, [462, 270, 432, 349], 'Sistema de eixos x, y e z com os três planos quadriculados. O cubo está a 5 unidades do plano yz, a 1 unidade do plano xz e a 6 unidades do plano xy, com suas três projeções marcadas.', 'Cada deslocamento')],
        alternativas_figura: [
            f(17, [84, 812, 392, 313], 'Projeções em quadradinhos contados a partir dos planos: plano yz em y = 6 e z = 3; plano xz em x = 1 e z = 3; plano xy em x = 1 e y = 6.'),
            f(17, [84, 1132, 392, 312], 'Plano yz em y = 4 e z = 2; plano xz em x = 0 e z = 2; plano xy em x = 0 e y = 4.'),
            f(17, [84, 1450, 392, 313], 'Plano yz em y = 5 e z = 2; plano xz em x = 2 e z = 2; plano xy em x = 2 e y = 6.'),
            f(17, [716, 812, 390, 313], 'Plano yz em y = 5 e z = 2; plano xz em x = 2 e z = 2; plano xy em x = 2 e y = 5.'),
            f(17, [716, 1130, 390, 313], 'Plano yz em y = 6 e z = 2; plano xz em x = 2 e z = 2; plano xy em x = 2 e y = 6.'),
        ],
    },
    139: {
        trocar: [['para p.', null, 'para π.\n\nNessas condições, a quantidade mínima necessária de policiais a serem alocados ao longo dessa ciclovia para torná-la protegida é']],
        figuras: [f(18, [169, 593, 414, 337], 'Lagoa circular contornada pela ciclovia. Em volta do ponto P, um arco cinza-escuro se estende 200 m para cada lado.', 'Nessas condições')],
    },
    140: { trocar: [['substâncias S1 e S2', '. Dessa', 'substâncias S₁ e S₂'], ['é de S1. Uma', ' quantidade', 'é de S₁. Uma'], ['quantidade de S1 será', ' retirada', 'quantidade de S₁ será'], ['inicial de S2,', ' de modo', 'inicial de S₂,'], ['seja de S1.', '\n', 'seja de S₁.'], ['quantidade de S1, em', ' litro', 'quantidade de S₁, em']] },
    142: {
        trocar: [['Cidades Velocidade', 'A velocidade de referência, em', '']],
        figuras: [f(18, [712, 1112, 607, 432], 'Quadro (cidade; velocidade de referência em MB/s): C1 390; C2 380; C3 320; C4 390; C5 340; C6 380; C7 390; C8 400; C9 350; C10 360.', 'A velocidade de referência, em')],
        alternativas: e('400.'),
    },
    143: { figuras: [f(19, [54, 373, 612, 453], 'Rótulos. Batata chips: 3 porções de 50 g, 170 mg de sódio por porção. Palitos salgados: 4 porções de 20 g, 501 mg. Biscoito multigrãos: 8 porções de 25 g, 264 mg. Biscoito de polvilho: 6 porções de 15 g, 175 mg. Biscoito de água e sal: 5 porções de 40 g, 166 mg.', 'Uma estudante')] },
    144: { trocar: [['distintas. Qual', ' é a quantidade', 'distintas.\n\nQual']] },
    145: {
        trocar: [['(f1)', ' representa', '(f₁)'], ['instante t1, no', ' qual', 'instante t₁, no'], ['e (f2), a', ' frequência', 'e (f₂), a'], ['instante t2, a', ' partir', 'instante t₂, a'], ['instante t1, em', ' que', 'instante t₁, em']],
        figuras: [f(19, [716, 562, 566, 397], 'Gráfico frequência respiratória (rpm) × tempo (min): constante em f₁ até t₁ (início da prática meditativa); depois cai em curva até f₂, em t₂, e permanece constante.', 'Disponível em')],
        alternativas: ['mantém-se constante.', 'é diretamente proporcional ao tempo.', 'é inversamente proporcional ao tempo.', 'diminui até o instante t₂, a partir do qual se torna constante.', 'diminui de forma proporcional ao tempo, tanto entre t₁ e t₂ quanto após t₂.'],
    },
    147: { figuras: [f(20, [240, 295, 915, 437], 'Dois gráficos. Porcentagem de matrículas por idioma em 2023: inglês 60%, espanhol 25%, francês 10%, alemão 5%. Quantidade de matrículas em 2024: inglês 280, espanhol 80, francês 20, alemão 20.', 'Para planejar')] },
    148: {
        figuras: [f(20, [91, 1207, 1210, 210], 'Cinco telas. I: deslocamento de A a B, 9 cm, escala 1 : 100. II: de B a C, 5 cm, 1 : 300. III: de C a D, 5 cm, 1 : 600. IV: de D a E, 3 cm, 1 : 700. V: de E a F, 2 cm, 1 : 1 000.', 'A opção que indica')],
        alternativas: e('V.'),
    },
    149: { figuras: [f(21, [146, 391, 428, 636], 'O poliedro visto em duas posições e a sua planificação: um decágono central, um pentágono, quadrados e triângulos equiláteros em volta.', 'Quantos vértices')] },
    136: { trocar: [['1 m3', ' a cada', '1 m³']] },
    150: { trocar: [['diárias. O número', ' de tijolos', 'diárias.\n\nO número']] },
    151: { trocar: [['• o primeiro', 'Um visitante chegou', '• o primeiro dígito indica o andar ao qual o visitante se dirige, que é um número de 1 a 4;\n• os dois próximos dígitos correspondem ao número do setor da empresa ao qual o visitante se destina. Esse número varia de 01 a 20;\n• os três dígitos seguintes correspondem ao número do funcionário da empresa com quem o visitante irá se reunir. Esse número varia de 001 a 135;\n• o último dígito indica se o visitante chegou à empresa pela manhã, dígito 0, ou à tarde, dígito 1.\n\n']] },
    152: { alternativas: ['1/2', '1/10', '1/16', '1/24', '1/256'] },
    153: { figuras: [f(22, [83, 562, 588, 551], 'Plano cartesiano com o quadrado STUV inclinado: S (6 ; 2) embaixo, T à esquerda, U em cima e V (8 ; 6) à direita.', 'Qual é a equação')] },
    154: {
        figuras: [f(22, [710, 453, 611, 446], 'Gráfico «Estoque e demanda por livros», valores aproximados (autor brasileiro; autor estrangeiro; demanda). Ficção: 80; 120; 160. Autoajuda: 50; 80; 135. Romance: 40; 105; 140. Biografia: 45; 50; 80.', 'O gerente da livraria')],
        alternativas: e('romance, pois é o que apresenta o menor estoque de livros de autores brasileiros.'),
    },
    156: { figuras: [f(23, [111, 812, 499, 455], 'Desenho de um sol: um círculo cercado por oito triângulos, com 20 cm de largura e 20 cm de altura entre as pontas.', 'Após a conclusão')] },
    157: { alternativas: ['T = 1,59 + F', 'F = 1,59 + T', 'T/F = 1,59', 'F/T = 1,59', 'F ⋅ T = 1,59'] },
    159: { trocar: [['20 000 cm3', '. Ele serve', '20 000 cm³']] },
    160: {
        trocar: [['é ª §', null, 'é']],
        figuras: [f(24, [75, 552, 605, 613], 'Um recipiente sobre o tampo da mesa, com o bojo largo e o gargalo estreito embaixo, ao lado do gráfico de D em função de T: curva do tipo tangente, de T = 0 a 4 minutos, passando pelo ponto (2,5 ; 30), com assíntotas verticais em T = (5 − 2π)/2 e T = (5 + 2π)/2.', 'A expressão algébrica')],
        alternativas_figura: [
            f(24, [104, 1228, 292, 78], 'D = 2,5 + tg[30(T − (5 − 2π)/2)]'),
            f(24, [104, 1315, 292, 73], 'D = 4 + tg[30(T + 5/2)]'),
            f(24, [104, 1400, 292, 73], 'D = 4 + tg[2,5(T + (5 + 2π)/2)]'),
            f(24, [104, 1484, 292, 70], 'D = 30 + tg[(1/2)(T − 5)]'),
            f(24, [104, 1564, 292, 74], 'D = 30 + tg[(1/2)(T − 5/2)]'),
        ],
    },
    161: { figuras: [f(24, [731, 531, 565, 413], 'Mapa com 6 colunas (de oeste para leste) e 7 linhas (de norte para sul) de quarteirões, com rosa dos ventos. A casa do amigo (A) está na 3ª coluna, 4ª linha. Q: 5ª coluna, 1ª linha. S: 5ª coluna, 4ª linha. R: 1ª coluna, 7ª linha. P: 5ª coluna, 7ª linha. T: 6ª coluna, 7ª linha.', 'O quarteirão onde')] },
    162: {
        trocar: [['mês,\n\n110', ' toneladas', 'mês, 110']],
        alternativas: e('175.'),
    },
    163: { figuras: [f(25, [112, 440, 493, 990], 'Dois gráficos. Colunas por série, sem valores no eixo, apenas linhas de grade igualmente espaçadas (futebol; vôlei; basquete): 1ª série, 7; 3; 1 espaços. 2ª série, 6; 3; 3. 3ª série, 5; 4; 4. Setores por modalidade: futebol ocupa metade do círculo, o basquete tem 80 estudantes e o vôlei ocupa o restante.', 'Qual é a quantidade')] },
    164: {
        trocar: [['lineares\n', 'e navegando', 'lineares ']],
        figuras: [f(25, [826, 783, 344, 592], 'Bússola graduada de 0 a 360, com norte em 0, leste em 90, sul em 180 e oeste em 270. Abaixo, a rota planejada P–Q–R e a rota executada P–S–T, com um segmento tracejado de T a R.', 'O dono da embarcação só')],
    },
    165: {
        trocar: [['Grupos Menor idade', 'Mesmo com o quadro', '']],
        figuras: [f(26, [93, 358, 1206, 236], 'Quadro (grupo; menor idade; maior idade; média; mediana; moda; desvio padrão); células não citadas estão em branco. Grupo 1: média 25, desvio padrão 10. Grupo 2: mediana 25, desvio padrão 9. Grupo 3: moda 25. Grupo 4: média 25, desvio padrão 1. Grupo 5: menor idade 20, maior idade 35.', 'Mesmo com o quadro')],
    },
    166: { figuras: [f(26, [93, 1081, 1203, 326], 'Esquema da corrida de 5 km. Tempo de corrida nas marcas: 0 km, 0 s; 1 km, 272 s; 2 km, 556 s; 3 km, 844 s; 4 km, 1 132 s. Tempo em cada trecho: 1º, 272 s; 2º, 284 s; 3º, 288 s; 4º, 288 s. Falta o 5º trecho.', 'O melhor')] },
    167: { figuras: [f(27, [229, 331, 901, 429], 'Dois gráficos de rendimento por velocidade, de 20 a 140 km/h, valores aproximados a cada 20 km/h. GNV (km/m³): 8; 8,8; 10; 11,2; 12; 11; 10. Gasolina (km/L): 6; 6,8; 8; 10; 11; 10; 9.', 'Durante um feriado')] },
    168: {
        trocar: [['Autoescola Valor', 'Ela contratará', '']],
        figuras: [f(27, [135, 1374, 1089, 162], 'Quadro (autoescola; valor de cada aula teórica; de cada aula prática; aluguel do veículo), em reais. I: 10; 80; 400. II: 30; 50; 200. III: 20; 40; 400.', 'Ela contratará')],
    },
    169: {
        trocar: [['Safra 11-12', null, 'O gráfico de linhas que representa a produção de soja dessa propriedade, em tonelada, nessas cinco safras é']],
        figuras: [f(28, [71, 327, 1251, 122], 'Quadro (safra; área cultivada em hectares; produtividade em sacas de 50 kg por hectare). 11-12: 200; 40. 12-13: 220; 30. 13-14: 250; 45. 14-15: 250; 45. 15-16: 200; 50.', 'O gráfico de linhas')],
        alternativas_figura: [
            f(28, [103, 527, 482, 400], 'Produção em toneladas nas safras 11-12 a 15-16: 400; 330; 562,5; 562,5; 500.'),
            f(28, [103, 947, 482, 400], 'Produção em toneladas nas safras 11-12 a 15-16: 40; 30; 45; 45; 50.'),
            f(28, [103, 1365, 482, 400], 'Produção em toneladas nas safras 11-12 a 15-16: 200; 220; 250; 250; 200.'),
            f(28, [733, 527, 482, 400], 'Produção em toneladas nas safras 11-12 a 15-16: 240; 250; 295; 295; 250.'),
            f(28, [733, 947, 482, 400], 'Produção em toneladas nas safras 11-12 a 15-16: 8; 6,6; 11,25; 11,25; 10.'),
        ],
    },
    170: { trocar: [['5 L. A quantidade', ' máxima', '5 L.\n\nA quantidade']], figuras: [
        f(29, [54, 412, 508, 413], 'Caixa de descarga com base de 2,5 dm por 1,5 dm, enchendo: pouca água no fundo e a boia abaixada.', 'A cada acionamento'),
        f(29, [54, 862, 584, 409], 'A mesma caixa cheia até 2 dm de altura, com a boia erguida interrompendo o abastecimento.', 'A cada acionamento'),
    ] },
    172: { alternativas: ['10^{0,5}', '10⁸', '10^{2,5}/84', '10^{2,5}/99', '25 × 10⁻²'] },
    173: {
        trocar: [['para p e', ' desconsidere', 'para π e']],
        figuras: [f(30, [94, 385, 571, 705], 'Vistas frontais. Projeto 1: um túnel semicircular para automóveis, com 12 m de largura, e outro para bicicletas, com 6 m. Projeto 2: um único túnel semicircular de uso misto, com faixas de 3 m, 6 m, 6 m e 3 m.', 'O Projeto 1 conta')],
        alternativas: ['o 1, pois apresenta área de seção transversal medindo 67,5 m².', 'o 2, pois apresenta área de seção transversal medindo 121,5 m².', 'o 1, pois apresenta área de seção transversal medindo 135 m².', 'o 2, pois apresenta área de seção transversal medindo 243 m².', null],
    },
    174: { trocar: [['• opção 2', 'Nas duas opções', '• opção 2: pagamento em 6 parcelas a mais do que na opção 1 e, com isso, o valor de cada parcela se torna R$ 500,00 menor do que o valor da parcela na opção 1.\n\n']] },
    176: { alternativas: e('12,0.') },
    177: {
        trocar: [['para p.', null, 'para π.\n\nQual é o volume de ouro, em centímetro cúbico, necessário para a confecção dessas medalhas?']],
        figuras: [f(31, [56, 345, 609, 265], 'Medalha circular de 6 cm de diâmetro e 3 mm de espessura, com o quadrado ABCD inscrito na face.', 'A figura ABCD')],
    },
    178: {
        trocar: [['Artur com\n', 'o número', 'Artur com ']],
        alternativas: ['Artur, com probabilidade de 2/3', 'João, com probabilidade de 4/9', 'Artur, com probabilidade de 91/216', 'João, com probabilidade de 91/216', 'Artur, com probabilidade de 125/216'],
    },
    179: { alternativas: ['cd/m²', 'm²/cd', 'cd/m', 'm/cd', 'm/cd²'] },
    180: {
        trocar: [['• o jogador na posição 1', 'Ao final da rodada', '• o jogador na posição 1 transfere 1 moeda para o jogador na posição 2;\n• o jogador na posição 2 transfere 2 moedas para o jogador na posição 3;\n• o jogador na posição 3 transfere 3 moedas para o jogador na posição 4;\n• o jogador na posição 4 transfere 4 moedas para o jogador na posição 1, completando a rodada.\n\n']],
        figuras: [f(31, [858, 943, 281, 275], 'As posições 1, 2, 3 e 4 em um círculo, com setas de 1 para 2, de 2 para 3, de 3 para 4 e de 4 para 1.', 'O desenvolvimento')],
    },
};

// Matéria de cada questão: classificação feita na conferência (o INEP informa só a área). Serve para filtrar e mostrar o desempenho.
const faixa = (lista, inicio) => Object.fromEntries(lista.split(' ').map((m, i) => [inicio + i, m]));
const M = { Po: 'Português', Li: 'Literatura', Ar: 'Artes', EF: 'Educação Física', Ti: 'Tecnologias da informação', Hi: 'História', Ge: 'Geografia', Fi: 'Filosofia', So: 'Sociologia', Bi: 'Biologia', Fs: 'Física', Qu: 'Química', Gm: 'Geometria', Ar_: 'Aritmética e proporção', Al: 'Álgebra e funções', Es: 'Estatística', Pr: 'Probabilidade e contagem' };
const codigos = {
    ...faixa('Po Po Po Ti Po Li EF Po Po Ar Li Po EF EF Po Li Ar Ar Po Po Po EF Li Li Po Ti Po Po Po Po Po Li Po Ti Li Ar Po Po Po Po', 6),
    ...faixa('Ge Ge Fi Hi Fi So Hi Hi Ge Fi Ge So Hi Ge Fi Fi So Ge Hi Fi So Ge Ge Hi Ge Hi Fi Hi So Ge Fi Ge Hi Fi Ge So Fi Hi Ge Hi Ge Hi So Hi Hi', 46),
    ...faixa('Qu Bi Bi Fs Fs Bi Bi Bi Bi Qu Fs Bi Bi Bi Bi Qu Bi Fs Qu Qu Bi Bi Fs Fs Qu Bi Qu Fs Fs Fs Qu Fs Bi Qu Qu Fs Qu Fs Bi Fs Qu Fs Qu Qu Fs', 91),
    ...faixa('Ar_ Pr Gm Gm Ar_ Ar_ Es Ar_ Gm Al Ar_ Es Ar_ Gm Ar_ Pr Pr Gm Es Pr Ar_ Al Al Ar_ Al Gm Al Es Gm Es Es Al Ar_ Es Gm Gm Al Gm Al Pr Ar_ Gm Pr Ar_ Al', 136),
};
export const materias = Object.fromEntries(Object.entries(codigos).map(([n, c]) => [n, M[c]]));
