// Ajustes feitos à mão sobre a extração automática (bruto.json), conferidos página por página no caderno oficial de 2026.
// - figuras: recorte [x, y, largura, altura] na página desenhada com 1375 px de largura; `antes` = figura entra antes do parágrafo que contém o texto
// - trocar: [início, fim, novo] substitui do texto `início` (inclusive) até `fim` (exclusive); usado em tabelas e fórmulas
// - enunciado / alternativas: substituem o texto extraído (fórmulas com índice e expoente)
// - alt das figuras: descrição neutra, sem entregar a resposta

// correções de palavras que o PDF traz com espaços no meio (texto em negrito)
export const substituicoes = [
    ['and then to appreciate\nthem', 'and then to appreciate them'], // quebra falsa de linha (1, inglês)
    ['Dossiê Raposa Serra do Sol: um projeto', '§F Dossiê Raposa Serra do Sol: um projeto'], // referência que o extrator não marcou
    ['A q uí mica dos pov os indí g enas da Amé rica do Sul', 'A química dos povos indígenas da América do Sul'],
    ['R esí duos só lidos urbanos', 'Resíduos sólidos urbanos'],
    ['Estraté g ia de conserv aç ã o recupera estoq ue natural', 'Estratégia de conservação recupera estoque natural'],
    ['de peix es na reg iã o do M é dio Solimõ es', 'de peixes na região do Médio Solimões'],
    ['Quí mica Nov a na Escola', 'Química Nova na Escola'],
    ['Quí mica Nov a', 'Química Nova'],
    ['M enino de eng enh o', 'Menino de engenho'],
    ['I nternational Journal of Genomics and Data Mining ,', 'International Journal of Genomics and Data Mining,'],
    ['Microbiolog ia', 'Microbiologia'],
    ['v endidos', 'vendidos'],
    ['O itav as e notas', 'Oitavas e notas'],
];

const f = (pagina, rect, alt, antes) => ({ pagina, rect, alt, antes });

// parágrafos em prosa que a extração quebrou no meio (nestas questões não há verso)
export const juntar = [18, 34, 51, 77, 85, 88, 89, 99];

export const ajustes = {
    // ───────────── Dia 1 ─────────────
    '1-espanhol': { figuras: [f(3, [700, 285, 595, 858], 'Tirinha em espanhol do personagem Gaturro, em sete quadros: pensamentos sobre comprar o celular da moda, fazer cirurgias para parecer mais jovem, ter o melhor carro, usar roupas de marca, redecorar a casa e fazer pilates; no último quadro, numa loja: «Eso sí, después en el shopping vamos a comprar el último best-seller de autoayuda, que dice: “lo importante no es el envase, lo importante es lo que llevamos adentro”.»', 'DZWONIK')] },
    '4-ingles': { enunciado: 'I am a child of the Americas,\na light-skinned mestiza of the Caribbean,\na child of many diaspora, born into this continent at a crossroads.\nI am a U.S. Puerto Rican Jew,\na product of the ghettos of New York I have never known.\nAn immigrant and the daughter and granddaughter of immigrants.\nI speak English with passion: it’s the tongue of my consciousness,\n[...]\nSpanish is in my flesh,\nripples from my tongue, lodges in my hips:\nthe language of garlic and mangoes,\nthe singing in my poetry, the flying gestures of my hands.\n[...]\nI am not European. Europe lives in me, but I have no home there.\nI am new. History made me. My first language was Spanglish.\n\n§F MORALES, Aurora. In: STAVANS, Ilan. (org.). The Norton Anthology of Latino Literature. Nova York: W. W. Norton & Company, 2011 (fragmento).\n\nAo abordar aspectos relacionados à imigração, nesse poema, o eu lírico' },
    28: { enunciado: 'Esboço de Eva\n\nDeito-me sob o azul desta tenda.\nLuz sobre prata é o sol — por entre a fenda —\nbordando o chão\nem ponto de cruz e fogo com as linhas de sua mão —\ncandeia ardente onde me inundo,\nitinerário de espelhos sobre o mundo.\n“Ó vaidade! Causa primeira!”\nQuem pôs diante de mim\neste fogo-espelho para que eu me arda inteira e me faça\nbela assim?\n\n[...]\n\nSer dona de seu destino\ne cantar o próprio hino,\nisto somente exijo\nà mulher que ora dirijo.\nNeste escolhido rumo,\nO amor serve de prumo.\n\nE assim vou: escrevendo-me nos dias que nascem,\ndescrevendo-me nas noites que morrem;\nSendo a mãe que os filhos vela\ne sendo os filhos que dormem;\nA semente que gera o início\ne o fim que a semente gera,\nsendo o útero quase-vício\ne o embrião que espera.\nMeu nome grito bem alto, para que eu mesma não o negue:\n\nSou EVA. Seguindo a Eva que ainda me segue.\n\n§F FREITAS, Lenilde. In: LIMA, Ricardo. V. Roteiro da poesia brasileira anos 80. São Paulo: Global, 2010 (fragmento).\n\nNesse fragmento, ao resgatar a imagem mítica de Eva, o eu lírico apresenta-se como símbolo do feminino que reflete a' },
    29: { enunciado: 'MATHIAS (declamando, sempre acompanhado de guitarras) –\n\nMeu coração tem um sereno jeito\nE as minhas mãos o golpe duro e presto,\nDe tal maneira que, depois de feito,\nDesencontrado eu mesmo me contesto.\n\nSe trago as mãos distantes do meu peito,\nÉ que há distância entre intenção e gesto.\nE se meu coração nas mãos estreito,\nMe assombra a súbita impressão de incesto.\n\nQuando me encontro no calor da luta\nOstento a aguda empunhadura à proa,\nMas o meu peito se desabotoa.\n\nE se a sentença se anuncia bruta,\nMais que depressa a mão cega executa\nPois que senão o coração perdoa.\n\n§F CHICO BUARQUE; GUERRA, Ruy. Calabar: o elogio da traição. Rio de Janeiro: Civilização Brasileira, 1979.\n\nPassagem do drama Calabar, ambientado no século XVII, o soneto ecoa também sinais do contexto político da década de 1970, simbolicamente representado pelo eu lírico, ao' },
    6: { figuras: [f(5, [139, 254, 441, 654], 'Fotografia de palco com três bailarinos: uma mulher em cadeira de rodas, um homem em pé e um homem deitado no chão, apoiado em um dos braços.', 'PULSAR')] },
    7: { figuras: [f(5, [700, 230, 596, 270], 'Cartelas metálicas de comprimidos dispostas em linha, com fotografias de prédios de uma cidade impressas sobre elas.', 'HELENA, Iris. Skylines')] },
    16: { figuras: [f(8, [78, 247, 598, 1140], 'Infográfico sobre a Lei Rouanet: desde 1992, mais de R$ 28,5 bilhões em cerca de 75.000 projetos; orçamento de R$ 3 bilhões em 2024; mais de 4.500 projetos patrocinados por ano, por cerca de 4.600 empresas e 11.000 pessoas físicas; segundo a FGV (2018), cada R$ 1 investido retornou R$ 1,59 para a sociedade; impacto econômico total de R$ 49,8 bilhões.', 'Disponível em')] },
    24: { figuras: [f(10, [721, 653, 590, 612], 'Litografia colorida «Dilúvio»: manchas e faixas em verde-escuro, roxo, rosa e laranja, atravessadas por traços claros diagonais.', 'KATZ, Renina')] },
    27: { figuras: [f(11, [699, 601, 598, 398], 'Fachada de um pavilhão inteiramente pintada com padrões coloridos, figuras, plantas e peixes, com a inscrição «la Biennale».', 'MAHKU')] },
    36: { figuras: [f(14, [716, 771, 599, 713], 'Cartaz do MDHC: «Elimine expressões capacitistas do seu vocabulário: se fazer de surdo; parece que é cego; dar uma de João sem braço; deu mancada. Essas são só algumas expressões. Tá com dúvida? Pesquise! Seja consciente e enfrente o capacitismo.»', 'Disponível em')] },
    37: { figuras: [
        f(15, [61, 274, 598, 496], 'Pintura «Palhacinhos na gangorra»: duas crianças com roupas e chapéus de palhaço brincam numa gangorra de madeira; há duas pipas no chão.', 'PORTINARI, Candido. Palhacinhos'),
        f(15, [61, 918, 598, 462], 'Pintura «Futebol»: crianças descalças jogam bola num campo de terra vermelha, com uma cruz, um cemitério, animais e tocos de árvore.', 'PORTINARI, Candido. Futebol'),
    ] },
    39: { figuras: [f(16, [78, 231, 598, 534], 'Cartaz do programa Rodovida: «Desacelerar é cuidar das crianças. Transporte com segurança.» Um homem sorri segurando um velocímetro; em destaque, um adulto acomoda uma criança na cadeirinha do carro. Rodapé: «Desacelere. Seu bem maior é a vida.»', 'Disponível em')] },
    45: { figuras: [f(17, [699, 543, 598, 610], 'Charge: um homem de terno pergunta a um robô «E aí? Tudo bem?»; o robô responde «A minha resposta será usada no treinamento de alguma inteligência artificial?»', 'FIGUEIREDO')] },
    55: { trocar: [['nossa terra foi', 'e sua constitucionalidade', 'nossa terra foi homologada '], ['A terra,', 'é o bem', 'A terra, para nós, '], ['indígenas da', 'No contexto', 'indígenas da Amazônia e do Brasil. Disponível em: https://apiboficial.org. Acesso em: 28 out. 2025 (adaptado).\n\n']], figuras: [f(22, [721, 386, 588, 385], 'Fotografia de indígenas erguendo um totem de madeira, com destaque: «30 anos de lutas. Demarcação: 11/12/1998. Homologação: 12/04/2005. Registro: 22/08/2005. Luta e conquista: 23/10/2005. Extensão: 1 147 464 hectares».', 'Dossiê Raposa')] },
    60: { figuras: [f(23, [699, 881, 598, 230], 'Anúncio de jornal antigo: «Mrs. Francisca Reis, parteira gynecologista. Diplomada pela Faculdade de Medicina de Boston. Evita a gravidez e faz apparecer o curso catamenial por processo scientifico, sem perigo para a saúde. Trata de todas as molestias das senhoras. Consultas gratis a qualquer hora.»', 'Jornal das Moças, n. 16')] },
    61: { figuras: [f(24, [84, 705, 586, 440], 'Fotografia de uma grande cisterna redonda em construção, em meio à vegetação, com um trabalhador ao lado.', 'O projeto')] },
    64: { figuras: [f(25, [54, 528, 612, 375], 'Mapa do Estreito de Ormuz, entre o Irã e a Península Arábica: as vias marítimas normais passam pelo centro do estreito; a rota do petroleiro, em vermelho, contorna mais ao norte, perto do litoral iraniano.', 'Disponível em')] },
    67: { figuras: [f(26, [78, 299, 598, 338], 'Fotografia de uma formatura: um formando indígena com cocar e beca cumprimenta uma mulher no palco.', 'As universidades')] },
    86: { figuras: [f(30, [712, 232, 610, 648], 'Gráfico «O mapa da mina»: reservas de terras-raras (milhão de toneladas) e produção de mina (toneladas) em 2024. China: 44 de reservas e 270 000 de produção; Brasil: 21 e 20; Índia: 6,9 e 2 900; Austrália: 5,7 e 13 000; Rússia: 3,8 e 2 500; Vietnã: 3,5 e 300; Estados Unidos: 1,9 e 45 000; Groenlândia: 1,5; Tanzânia: 0,89; África do Sul: 0,86 (os três últimos sem produção).', 'Mineração urbana')] },
    90: { figuras: [f(31, [700, 272, 600, 672], 'Mapa esquemático do metrô de Londres: linhas coloridas que se cruzam em ângulos de 45 e 90 graus, estações de transferência marcadas e legenda com o nome de cada linha.', 'Disponível em')] },

    // ───────────── Dia 2: Ciências da Natureza ─────────────
    91: { figuras: [f(2, [275, 528, 845, 320], 'Esquemas de reação. (1) Linamarina + H₂O, com linamarases, aquecimento e pH 5,5, formam glicose + acetona cianidrina. (2) Acetona cianidrina em equilíbrio com HCN (ácido cianídrico) + acetona.', 'NDUBUISI')] },
    92: { figuras: [f(2, [292, 1282, 808, 310], 'Ilustração de uma mancha de petróleo no mar: espalhamento (I), evaporação (II), oxidação (III), dispersão (IV) e sedimentação (V); aparecem também emulsificação, dissolução e biodegradação.', 'Disponível em')] },
    95: { figuras: [f(3, [705, 475, 592, 405], 'Circuito com lâmpadas A, B, C e D, duas baterias em série e dois amperímetros. A e B estão em paralelo, e o conjunto está em série com C e D. O amperímetro i₁ fica no ramo da lâmpada A; o amperímetro i₂ fica no fio que liga a lâmpada D às baterias.', 'As correntes')] },
    97: {
        enunciado: 'O modelo de Rutherford para o átomo consiste em um núcleo bastante denso, pequeno e carregado positivamente, ao redor do qual orbitam partículas negativas. A interação atrativa entre o núcleo e os elétrons foi explicada posteriormente pela existência de uma força centrípeta de origem elétrica, cujo módulo, segundo a lei de Coulomb, é proporcional à constante eletrostática e ao quadrado da carga elementar, e inversamente proporcional ao quadrado da distância entre o núcleo e os elétrons. No entanto, o modelo planetário proposto por Rutherford não concorda com a teoria eletromagnética clássica, segundo a qual os elétrons descreveriam um movimento em espiral e se chocariam com o núcleo, o que não corresponde à realidade.\n\nQual gráfico apresenta a força de atração entre o núcleo e o elétron, em função do tempo para o átomo de hidrogênio, levando em consideração a teoria eletromagnética clássica?',
        figuras: [f(4, [283, 658, 190, 157], 'Trajetória em espiral de um elétron (e) em direção ao núcleo.', 'Qual gráfico')],
        alternativas_figura: [
            f(4, [103, 975, 228, 228], 'Gráfico força elétrica × tempo: reta horizontal (força constante).'),
            f(4, [103, 1270, 228, 228], 'Gráfico força elétrica × tempo: reta decrescente.'),
            f(4, [103, 1565, 228, 228], 'Gráfico força elétrica × tempo: reta crescente.'),
            f(4, [415, 975, 228, 228], 'Gráfico força elétrica × tempo: curva que cresce cada vez mais depressa.'),
            f(4, [415, 1270, 228, 228], 'Gráfico força elétrica × tempo: curva que diminui cada vez mais depressa.'),
        ],
    },
    98: { trocar: [['F onte de calor', 'Qual é a capacidade', '']], figuras: [f(4, [711, 474, 609, 225], 'Quadro de fontes de calor (quantidade; potência individual em watt): lâmpada 10; 100. Computador 20; 150. Geladeira 2; 500. Pessoa adulta 20; 200.', 'Qual é a capacidade')] },
    99: { alternativas: ['1,2 × 10⁷ kWh', '7,1 × 10⁶ kWh', '5,3 × 10⁶ kWh', '3,2 × 10⁶ kWh', '2,1 × 10⁶ kWh'] },
    101: { figuras: [f(5, [54, 755, 1250, 345], 'Fórmula estrutural de uma molécula longa: região I, uma cadeia de carbonos (parte alquílica); região II, sequência de aminoácidos com um grupo fosfato; região III, grupos com nitrogênio (guanidina), carboxila e hidroxila.', 'SOLOMONS')] },
    103: { figuras: [f(6, [90, 330, 575, 548], 'Ilustração: o gene Bt da bactéria Bacillus thuringiensis é inserido na lavoura. No milho sem o gene, a lagarta se alimenta; no milho com o gene, a lagarta morre.', 'Disponível em')] },
    104: {
        trocar: [['F req uê ncia das notas', '§F OLIVEIRA', '']],
        figuras: [
            f(6, [718, 615, 602, 345], 'Desenho de um violão: comprimento total vibrante da corda L_T = 60 cm, do cavalete à pestana; trecho de L = 45 cm até um traste.', 'OLIVEIRA'),
            f(6, [710, 983, 611, 222], 'Frequência das notas, em hertz (Dó, Ré, Mi, Fá, Sol, Lá, Si). 3ª oitava: 130, 147, 165, 175, 196, 220, 248. 4ª: 260, 294, 330, 349, 392, 440, 495. 5ª: 520, 587, 660, 698, 784, 880, 990. 6ª: 1 040, 1 174, 1 320, 1 397, 1 568, 1 760, 1 980.', 'OLIVEIRA'),
        ],
    },
    105: { figuras: [f(7, [95, 398, 1175, 220], 'Fórmulas estruturais. I: etanol. II: um monoglicerídeo (éster de ácido graxo com glicerol). III: glicerol. IV: sal de sódio de ácido graxo (sabão). V: éster etílico de ácido graxo.', 'Disponível em')] },
    106: { figuras: [f(7, [165, 1195, 1028, 325], 'Cinco quadros ilustrados: energia nuclear, hidrelétrica, solar, termelétrica e eólica.', 'Dentre as fontes')] },
    108: { figuras: [f(8, [212, 930, 332, 320], 'Diagrama de fases pressão × temperatura, com três curvas de equilíbrio. Um segmento tracejado, abaixo do ponto triplo, vai de A (à esquerda) a B (à direita), cruzando a curva entre sólido e gás.', 'ATKINS')] },
    110: {
        figuras: [f(8, [797, 810, 436, 378], 'Espécies com nitrogênio. Na atmosfera: N₂, N₂O, NO₂ e NH₃. Na litosfera: NH₄⁺, NO₂⁻ e NO₃⁻.', 'MARTINS')],
        alternativas: ['NH₃ e NH₄⁺', 'NO₂ e NO₂⁻', 'N₂O e NO₃⁻', 'NH₃ e NO₃⁻', 'NO₂ e NH₄⁺'],
    },
    111: { enunciado: 'Em um reator de fusão nuclear, é necessário produzir plasma a um milhão de graus centígrados para desencadear reações de fusão nuclear controladas. O plasma é formado por um gás ionizado que contém inicialmente deutério D⁺ e trítio T⁺ (isótopos do hidrogênio, com um e dois nêutrons, respectivamente). Nesse plasma, a energia térmica é suficientemente alta para desencadear uma reação de fusão nuclear na qual o núcleo do deutério, partícula D⁺, e o núcleo de trítio, partícula T⁺, colidem para formar uma partícula α e um nêutron n. A representação dessa reação de fusão é\n\nD⁺ + T⁺ ⟶ α + n\n\nA partícula α é formada por dois prótons e dois nêutrons. A energia liberada pela fusão é dividida na forma de energia cinética entre a partícula α e o nêutron n. Considere as massas do próton e do nêutron iguais, que o momento linear total das partículas reagentes é nulo e também que a energia cinética dos produtos é de 20 MeV.\n\n§F Disponível em: www.scientificamerican.com. Acesso em: 11 nov. 2019 (adaptado).\n\nNessa reação de fusão, a energia cinética do nêutron, em megaelétron-volt, é' },
    112: {
        trocar: [['expressão', 'A temperatura é medida', 'expressão Rₛ = 20[1 + 0,002(T − 300)]. ']],
        figuras: [f(9, [60, 1358, 600, 432], 'Circuito em ponte alimentado por 12 V, com o terminal negativo aterrado: no ramo esquerdo, 40 Ω acima do ponto A e o sensor Rₛ abaixo; no ramo direito, 40 Ω acima do ponto B e 20 Ω abaixo.', 'A tensão elétrica')],
    },
    113: {
        figuras: [f(9, [698, 668, 601, 602], 'Ilustração de um radar numa torre emitindo ondas em direção a um avião, que as reflete de volta.', 'Disponível em')],
        alternativas: ['2,0 × 10³ s', '4,0 × 10⁰ s', '5,0 × 10⁻¹ s', '1,5 × 10⁻³ s', '5,0 × 10⁻⁴ s'],
    },
    115: { enunciado: 'Para recuperar o cromo nos resíduos de um laboratório, realizou-se a reação de 5,2 g de Cr³⁺ do efluente com hidróxido de sódio, obtendo hidróxido de cromo(III) como precipitado, o qual foi separado e calcinado até óxido de cromo(III). O processo teve rendimento de 90%. As equações químicas relativas ao processo são apresentadas a seguir:\n\nCr³⁺ (aq) + 3 NaOH (aq) ⟶ Cr(OH)₃ (s) + 3 Na⁺ (aq)\n\n2 Cr(OH)₃ (s) ⟶ Cr₂O₃ (s) + 3 H₂O (g)\n\nDados: massas molares (g⋅mol⁻¹): Cr = 52; O = 16.\n\nA massa, em grama, do composto Cr₂O₃ obtida nessa reação é mais próxima de' },
    116: {
        trocar: [['as alturas, ', 'das colunas', 'as alturas, h_A1 e h_B1, '], ['novas alturas, ', 'da mesma', 'novas alturas, h_A2 e h_B2, ']],
        figuras: [f(10, [833, 510, 362, 398], 'Tubo em U com o líquido A na coluna esquerda (altura h_A1 acima da linha de separação) e o líquido B na direita (altura h_B1); um copo despeja mais líquido A na coluna esquerda.', 'A comparação')],
        alternativas: ['h_A2 = h_A1 e h_B2 = h_B1.', 'h_A2 > h_A1 e h_B2 = h_B1.', 'h_A2 > h_A1 e h_B2 > h_B1.', 'h_A2 < h_A1 e h_B2 > h_B1.', 'h_A2 = h_A1 e h_B2 > h_B1.'],
    },
    117: { alternativas: [null, 'acelera a liberação de O₂ pela fotólise da água.', null, null, null] },
    119: { trocar: [['Alimentação', 'Se uma pessoa', '']], figuras: [f(11, [90, 843, 537, 130], 'Quadro da TV. Alimentação: 110-220 V e 50-60 Hz. Potência média em uso: 158 W; em espera: 1 W.', 'Se uma pessoa')] },
    121: {
        enunciado: 'Um dos problemas ambientais relacionados à queima de combustíveis para obtenção de energia reside na produção de gases tóxicos, como CO, NOₓ e SOₓ, e materiais particulados, como fuligem. O quadro apresenta valores de entalpia de reação da combustão de cinco fontes energéticas.\n\n§F ATKINS, Peter; JONES, Loretta. Princípios de química: questionando a vida moderna e o meio ambiente. Porto Alegre: Bookman, 2006 (adaptado).\n\nQual é o combustível mais eficiente em relação à quantidade de energia gerada por quantidade de matéria, em mol, de carbono?',
        figuras: [f(11, [692, 1108, 612, 386], 'Quadro (combustível; equação; entalpia em kJ/mol). Etanol: C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O; −1 368. Metano: CH₄ + 2 O₂ → CO₂ + 2 H₂O; −890. Metanol: CH₄O + 3/2 O₂ → CO₂ + 2 H₂O; −726. Acetileno: C₂H₂ + 5/2 O₂ → 2 CO₂ + H₂O; −1 301. Carvão: C + O₂ → CO₂; −355.', 'ATKINS')],
    },
    122: { trocar: [['Gasto energético dos transportes', '§F Disponível', 'Gasto energético dos transportes\n\n']], figuras: [f(12, [225, 398, 945, 575], 'Gráfico de barras do gasto energético, em joule por metro por passageiro: velomóvel 18; bicicleta 60; pedonalidade 132; ferrovia eletrificada 200; bonde 432; carro elétrico marca 1: 517; marca 2: 560; ônibus 920; ferrovia não eletrificada 1 650; metropolitano de Londres 1 690; motociclo 1 730; carro a combustão 1 750; aeronave 2 940.', 'Disponível em')] },
    123: { figuras: [f(12, [300, 1394, 794, 172], 'Esquema: precursor branco → pigmento rosa (enzima X, do gene A) → pigmento vermelho (enzima Y, do gene B).', 'Um dos possíveis')] },
    125: {
        trocar: [['4,0 cm', '. Em uma', '4,0 cm²']],
        figuras: [f(13, [145, 1005, 435, 370], 'Espectro de absorção: porcentagem de luz absorvida por comprimento de onda, de 400 a 730 nm, com um pico perto de 480 nm (cerca de 90%) e outro em 650 nm (60%).', 'Considere a lâmpada')],
        alternativas: ['3,8 × 10⁻⁴ J', '4,8 × 10⁻⁴ J', '2,0 × 10⁻⁴ J', '1,8 × 10⁻⁴ J', '1,2 × 10⁻⁴ J'],
    },
    128: { figuras: [f(14, [70, 665, 614, 337], 'Fotografia de pescadores carregando um pirarucu grande sobre varas, na mata.', 'Disponível em')] },
    131: { figuras: [f(14, [716, 943, 599, 558], 'Ilustração de resposta imune: a célula 1, com anticorpos na superfície, reconhece uma bactéria e há «ativação» da célula 2, que libera muitos anticorpos contra as bactérias.', 'Disponível em')] },
    133: {
        trocar: [['A vanilina, ', 'é um composto', 'A vanilina, C₈H₈O₃, ']],
        figuras: [f(15, [145, 785, 430, 555], 'Modelo de esferas da vanilina (carbono em cinza, oxigênio em vermelho, hidrogênio em branco). No anel aromático há três grupos: 1, um carbono com dupla ligação a oxigênio e um hidrogênio; 2, um oxigênio ligado ao anel e a um CH₃; 3, um OH ligado ao anel.', 'PACHECO')],
    },
    135: {
        figuras: [f(15, [695, 815, 608, 525], 'Desenho de célula a combustível: H₂ entra de um lado e O₂ do outro; íons H⁺ atravessam a membrana, os elétrons passam por fora e acendem uma lâmpada, e sai água.', 'GONICK')],
        alternativas: ['H₂O ⟶ H⁺ + OH⁻', 'H₂ + 2 O₂ ⟶ 2 H⁺ + 4 O²⁻', '2 H₂O ⟶ O₂ + 2 H⁺ + H₂ + 2 e⁻', '6 H⁺ + O₂ ⟶ 2 H₂O + H₂', '2 H₂ + O₂ ⟶ 2 H₂O'],
    },

    // ───────────── Dia 2: Matemática ─────────────
    136: { figuras: [f(16, [120, 462, 515, 368], 'Tabuleiro com quatro círculos de raio 10 cm que se tangenciam, centros nos vértices de um quadrado, e a região verde entre eles; ao lado, o disco de raio r.', 'Uma jogada')] },
    140: { trocar: [['M ês Q uantidade', 'A mediana', '']], figuras: [f(17, [63, 360, 596, 267], 'Tabela de tablets vendidos por mês: janeiro 44, fevereiro 56, março 44, abril 48, maio 62, junho 52.', 'A mediana')] },
    141: { figuras: [f(17, [75, 1012, 575, 242], 'Bancada de 200 cm por 60 cm: fogão à esquerda, pia à direita e, entre eles, um retângulo sombreado de 5 cm de largura.', 'O proprietário')] },
    142: { figuras: [f(17, [700, 333, 598, 445], 'Gráfico das temperaturas máxima e mínima, em °C, nos dias 1 a 15. A máxima vai de cerca de 11 a 19, com o pico no dia 4; a mínima vai de cerca de 1 a 11, com o menor valor no dia 2.', 'Os dias em que')] },
    144: { figuras: [f(18, [78, 300, 600, 290], 'Violão com a distância entre o rastilho e a pestana indicada: 22 e 3/4 polegadas.', 'A representação')] },
    146: { trocar: [['Supermercado Exposto', 'Para cada produto', '']], figuras: [f(18, [787, 300, 458, 452], 'Cupom fiscal: leite, 2 × 3,00 = 6,00 (5% de imposto); margarina, 1 × 5,00 = 5,00 (20% de imposto); refrigerante, 2 × 8,00 = 16,00 (25% de imposto); total R$ 27,00.', 'Para cada produto')] },
    147: { enunciado: 'Uma cafeteria vende cápsulas de café nas intensidades tradicional, suave, forte e extraforte. Ela comercializa essas cápsulas em kits com 12 unidades, contendo:\n\n• pelo menos duas cápsulas de café na intensidade tradicional e pelo menos uma cápsula de cada uma das demais intensidades;\n\n• quantidades iguais de cápsulas de café nas intensidades suave e forte.\n\nQuantos kits diferentes podem ser formados?' },
    148: { trocar: [['por exemplo: ', 'Há dois', 'por exemplo: O⁺, A⁺, AB⁻. '], ['destacam: ', ', denominado', 'destacam: AB⁺']] },
    149: { alternativas: ['(volume de dados) / (tempo)', '(distância) / (volume de dados)', '(tempo) / (volume de dados)', '(velocidade) / (distância)', '(distância) / (tempo)'] },
    151: {
        figuras: [f(19, [722, 980, 550, 505], 'Plano cartesiano com o quadrado ABCD do jardim: D (5 ; 7) e C (7 ; 3); rosa dos ventos com o norte para cima.', 'Qual é a equação')],
        alternativas: ['x² + y² − 10 = 0', 'x² + y² − 8x − 8y + 22 = 0', 'x² + y² − 16x − 12y + 90 = 0', 'x² + y² − 12x − 10y + 56 = 0', 'x² + y² + 8x + 8y + 32 − √10 = 0'],
    },
    153: { figuras: [f(20, [80, 955, 600, 590], 'Mesa de bilhar quadrada de 206 cm. A bola branca está a 103 cm do lado direito e 63 cm abaixo do lado de cima, na mesma vertical da bola amarela, que está no lado de cima. A trajetória tracejada bate no lado direito (a uma distância d do lado de baixo), no lado de baixo e no lado esquerdo, com ângulos de entrada e saída iguais, até a bola amarela.', 'Qual deve ser a distância')] },
    154: {
        trocar: [['M aterial', 'Utilize 3', '']],
        figuras: [
            f(20, [718, 418, 592, 598], 'Cilindro de raio 10 cm e altura 100 cm envolto por uma manta, formando um cilindro maior de mesma altura.', 'Essa equipe'),
            f(20, [714, 1100, 600, 150], 'Quadro. Material I: espessura 1,0 cm, R$ 26,00 a cada 1 000 cm³. Material II: espessura 2,0 cm, R$ 12,00 a cada 1 000 cm³.', 'Utilize 3'),
        ],
    },
    155: {
        trocar: [['80 m', '. Qual é', '80 m²'], ['80 m²', 'Qual é', '80 m².\n\n']],
        figuras: [f(21, [80, 343, 558, 535], 'Triângulo retângulo com um canteiro retangular sobre cada lado: canteiro I (lado maior 10 m) na hipotenusa, canteiro II (lado maior 8 m) no cateto de baixo e canteiro III no outro cateto.', 'Os maiores lados')],
    },
    157: { figuras: [f(21, [703, 700, 590, 718], 'Gráfico da CTB (%) por ano t: pontos (0; 30,0), (1; 31,5) e (2; 32,0).', 'Com base nesses dados')] },
    158: {
        enunciado: 'Uma empresa que produz sinalizadores realiza um teste de segurança de seus produtos. Esse teste consiste em registrar em um plano cartesiano, com os eixos graduados em metro, a trajetória parabólica do projétil lançado pelo sinalizador, e calcular os valores de dois parâmetros, D₁ (distância entre o ponto de lançamento e o ponto de altura máxima, em metro) e D₂ (distância entre o ponto de lançamento e o ponto de explosão, em metro), conforme representado na figura.\n\nO nível de segurança do sinalizador é classificado de 1 (nível mínimo) a 5 (nível máximo), segundo os valores apurados para D₁ e D₂, conforme os critérios apresentados na tabela.\n\nEm um teste de segurança, a trajetória do projétil lançado por um sinalizador foi modelada pela função y = −0,24x² + 4,8x e apurou-se que k = 15.\n\nDe acordo com essa classificação, o nível de segurança desse sinalizador foi',
        figuras: [
            f(22, [85, 488, 585, 560], 'Parábola da trajetória a partir da origem: D₁ liga a origem ao ponto de altura máxima; D₂ liga a origem ao ponto de explosão, de abscissa k.', 'O nível de segurança'),
            f(22, [78, 1175, 598, 252], 'Critérios. Nível 1: D₁ < 23 e D₂ < 23. Nível 2: 23 ≤ D₁ < 25 e D₂ < 23. Nível 3: 23 ≤ D₁ < 25 e 23 ≤ D₂ < 25. Nível 4: D₁ ≥ 25 e 23 ≤ D₂ < 25. Nível 5: D₁ ≥ 25 e D₂ ≥ 25.', 'Em um teste'),
        ],
    },
    159: { trocar: [['P osiç ã o', 'A média de gols', '']], figuras: [f(22, [718, 360, 598, 295], 'Classificação (posição; time; gols marcados; gols sofridos): 1ª I 31; 23. 2ª II 27; 21. 3ª III 34; y. 4ª IV 22; 26. 5ª V 26; 22. 6ª VI x; 28.', 'A média de gols')] },
    161: { alternativas: ['V = 72 000 · 0,88ᵗ', 'V = 72 000 · 0,12ᵗ', 'V = 80 000 · 0,78ᵗ', 'V = 80 000 · 0,22ᵗ', 'V = 80 000 · 0,12ᵗ'] },
    162: { alternativas: ['7,5 × 10⁻¹', '7,5 × 10⁻²', '7,5 × 10⁻⁴', '7,5 × 10⁻⁵', '7,5 × 10⁻⁷'] },
    164: {
        enunciado: 'Cinco candidatos, C₁, C₂, C₃, C₄ e C₅, foram selecionados para ocupar vagas para estagiários em uma empresa. Cada um deles foi entrevistado pelos diretores D₁, D₂, D₃, D₄ e D₅, dos cinco departamentos em que serão alocados. Nas entrevistas, os diretores atribuíram notas de 0 a 5 a cada entrevistado. As notas nessas entrevistas estão dispostas em linhas e colunas, conforme a imagem, na qual a nota posicionada na linha i e na coluna j representa a nota recebida pelo candidato Cᵢ, atribuída pelo diretor Dⱼ. Por exemplo, a nota 4 circulada, que está na segunda linha e na quarta coluna, corresponde à nota atribuída ao candidato C₂ pelo diretor D₄.\n\nAo final das entrevistas, o diretor D₁ escolherá como estagiário o candidato a quem atribuiu a maior nota; em seguida, o diretor D₂ escolherá como estagiário, dentre os restantes, aquele a quem atribuiu a maior nota; e assim sucessivamente.\n\nO candidato a ser escolhido pelo diretor D₅ é o',
        figuras: [f(23, [708, 528, 590, 465], 'Tabela de notas (linhas: candidatos C₁ a C₅; colunas: diretores D₁ a D₅). C₁: 3, 4, 0, 5, 1. C₂: 2, 3, 2, 4, 3. C₃: 4, 3, 1, 0, 2. C₄: 1, 2, 2, 2, 4. C₅: 0, 2, 3, 3, 5.', 'Ao final das entrevistas')],
        alternativas: ['C₁.', 'C₂.', 'C₃.', 'C₄.', 'C₅.'],
    },
    166: { trocar: [['F ig ura 1', 'Ele mudará', 'Figura 1: Vista superior do mobiliário\n\n'], ['F ig ura 2', 'Como a cozinha', 'Figura 2: Planta baixa para reforma\n\n']], figuras: [
        f(24, [130, 330, 490, 430], 'Figura 1: mobiliário em forma de L, com 3,5 m em cada direção.', 'Figura 1: Vista superior'),
        f(24, [75, 912, 600, 425], 'Figura 2: planta baixa com sala (6,5 m de largura no alto e 4 m de altura), cozinha de 2 m por 2 m no canto superior direito, quarto de 4 m por 4 m abaixo da cozinha e banheiro de 1 m de largura.', 'Como a cozinha'),
    ] },
    167: {
        trocar: [['62,05 cm', ' e com', '62,05 cm²']],
        figuras: [f(24, [868, 327, 295, 327], 'Reprodução do quadro Abaporu, com as dimensões 85 cm de altura e 73 cm de largura.', 'AMARAL')],
    },
    169: { figuras: [
        f(25, [155, 372, 1048, 232], 'Escala de notas: −1 (muito desinteressante), −0,5 (desinteressante), 0 (indiferente), 0,5 (interessante) e 1 (muito interessante).', 'Disponível em'),
        f(25, [72, 752, 1215, 808], 'Frequências das notas −1; −0,5; 0; 0,5; 1 para cinco usuários. Usuário 1: 0; 0; 1,0; 0; 0. Usuário 2: 0,5; 0; 0; 0; 0,5. Usuário 3: 0,2 em todas. Usuário 4: 0,1; 0,2; 0,4; 0,2; 0,1. Usuário 5: 0,3; 0,15; 0,1; 0,15; 0,3.', 'Segundo o critério'),
    ] },
    170: { figuras: [f(26, [303, 295, 790, 428], 'Planta baixa sobre malha quadriculada de quadrados de 10 cm, escala 1 : 80. O refeitório, em amarelo, ocupa um retângulo de 1 quadrado de largura por 2 de altura.', 'Por questões')] },
    171: { alternativas: ['12/365', '30/365', '144/365', '1/12', '12/30'] },
    172: {
        enunciado: 'Um jogo envolve blocos retangulares congruentes empilhados. A figura representa a configuração do empilhamento em uma etapa do jogo, de forma que uma das faces de cada bloco está paralela ao plano α, que é perpendicular ao plano β da base. Faces verticais de mesma cor estão em um mesmo plano.\n\nA figura que representa a projeção ortogonal desse empilhamento sobre o plano α é',
        figuras: [f(27, [95, 383, 530, 578], 'Empilhamento de blocos sobre o plano horizontal β, junto ao plano vertical α: camadas alternadas de blocos, umas paralelas e outras perpendiculares a α.', 'A figura que representa')],
        alternativas_figura: [
            f(27, [82, 1047, 130, 210], 'Silhueta A da projeção.'),
            f(27, [82, 1310, 130, 210], 'Silhueta B da projeção.'),
            f(27, [82, 1572, 130, 210], 'Silhueta C da projeção.'),
            f(27, [394, 1047, 170, 210], 'Silhueta D da projeção.'),
            f(27, [394, 1308, 130, 210], 'Silhueta E da projeção.'),
        ],
    },
    173: {
        trocar: [['Gráfico 1 –', 'No Gráfico 2', ''], ['Gráfico 2 –', 'Qual é o percentual', '']],
        figuras: [
            f(27, [712, 748, 575, 450], 'Gráfico 1, porcentagem de escolha de cada alternativa na questão 1 pelos grupos N0 a N5. A: 30, 20, 15, 20, 0, 0. B: 20, 25, 20, 15, 5, 0. C: 25, 30, 25, 30, 20, 0. D: 0, 10, 20, 25 (N4 e N5 ausentes). E: 25, 15, 20, 10, 15, 0.', 'No Gráfico 2'),
            f(27, [745, 1282, 505, 290], 'Gráfico 2, distribuição dos candidatos: N0 20%, N1 15%, N2 15%, N3 30%, N4 10%, N5 10%.', 'Qual é o percentual'),
        ],
    },
    174: {
        figuras: [f(28, [490, 326, 414, 205], 'Esquema das cidades: três estradas ligam P a Q e duas ligam S a T; R aparece sem estradas desenhadas.', 'Será realizada')],
        alternativas: ['30 / (3 × 2)', '30 / (3 + 2)', '30 / 2', '30 − (3 × 2)', '30 − (3 + 2)'],
    },
    175: { trocar: [['M assa', '§F Disponível', '']], figuras: [f(28, [140, 1170, 1110, 332], 'Densidade recomendada por massa (kg) e altura (m); a opção em negrito é a mais adequada. Para 71 a 80 kg: 1,51–1,60: D-28; 1,61–1,70: D-28 (negrito) ou D-30; 1,71–1,80: D-30 (negrito) ou D-33; 1,81–1,90: D-30 (negrito) ou D-33; acima de 1,90: D-33. A tabela completa vai de «até 50 kg» a «91 a 100 kg».', 'Disponível em')] },
    176: {
        trocar: [['aproximação para', 'O modelo a ser', 'aproximação para √3.\n\n']],
        figuras: [f(29, [145, 355, 430, 415], 'Três circunferências de mesmo raio, com centros em A, B e C, cada uma passando pelos outros dois centros; a região comum, em amarelo, é o tampo.', 'Para cobrir')],
    },
    178: { trocar: [['41,7 m', '. O pintor', '41,7 m²']] },
    179: {
        enunciado: 'O gráfico registra, sobre uma malha quadriculada, as quantidades de unidades habitacionais vendidas em um município, nos dois primeiros meses do ano, e a curva que fornece a estimativa E da quantidade de unidades vendidas nesse município, para o segundo semestre do mesmo ano, descrita pela função\n\nE(n) = 1 500 + 2 000 × log₁₀(1 + n), com 6 ≤ n ≤ 12,\n\nsendo n o número que identifica o mês. Por exemplo, a estimativa da quantidade de unidades vendidas ao longo do mês de agosto é E(8) = 1 500 + 2 000 × log₁₀(1 + 8).\n\nAo final do primeiro bimestre, calculou-se a média mensal de unidades vendidas nesse período e, para projetar o crescimento das vendas nesse ano, estimou-se a média mensal de unidades habitacionais que serão vendidas no último bimestre desse ano comparando-se essas duas médias.\n\nUtilize log₁₀ 12 = 1,079 e log₁₀ 13 = 1,114.\n\nEm quantas unidades a média de vendas estimada para o último bimestre superou a média calculada do primeiro bimestre?',
        figuras: [f(30, [108, 432, 1178, 670], 'Gráfico de unidades vendidas por mês sobre malha quadriculada: janeiro e fevereiro em barras (janeiro na 4ª linha da malha, fevereiro na 6ª); curva de estimativa de junho a dezembro, que passa por 3 500 no ponto 9 (7ª linha).', 'Ao final do primeiro')],
    },
    180: {
        trocar: [['A D', null, '']],
        figuras: [f(31, [165, 358, 1025, 188], 'Três esquemas da câmera P sobre o quarto de circunferência de M a N, nos instantes 0, 10 e 15 segundos; o ângulo OPT é reto e o ponto T está sobre a semirreta s.', 'A câmera é desligada')],
        alternativas_figura: [
            f(31, [78, 678, 175, 325], 'Gráfico c × t: segmento vertical em t = 30, acima de c = 2.'),
            f(31, [78, 1070, 175, 325], 'Gráfico c × t: reta decrescente até c = 0 em t = 30.'),
            f(31, [78, 1460, 175, 325], 'Gráfico c × t: reta decrescente até c = 2 em t = 30.'),
            f(31, [710, 678, 175, 325], 'Gráfico c × t: curva decrescente que chega a c = 0 em t = 30.'),
            f(31, [710, 1070, 175, 325], 'Gráfico c × t: curva decrescente que chega a c = 2 em t = 30.'),
        ],
    },
};

// Matéria de cada questão: classificação feita na conferência (o INEP informa só a área). Serve para filtrar e mostrar o desempenho.
const faixa = (lista, inicio) => Object.fromEntries(lista.split(' ').map((m, i) => [inicio + i, m]));
const M = { Po: 'Português', Li: 'Literatura', Ar: 'Artes', EF: 'Educação Física', Ti: 'Tecnologias da informação', Hi: 'História', Ge: 'Geografia', Fi: 'Filosofia', So: 'Sociologia', Bi: 'Biologia', Fs: 'Física', Qu: 'Química', Gm: 'Geometria', Ar_: 'Aritmética e proporção', Al: 'Álgebra e funções', Es: 'Estatística', Pr: 'Probabilidade e contagem' };
const codigos = {
    ...faixa('Ar Ar Po Li Li Po Po Li EF Po Po EF Po Li Li Po Po Po Ar Li EF Ar Li Li Po Po Po Ti Ti Ti Po Ar Po Po Ti Ti EF Po Po Po', 6),
    ...faixa('Ge Hi Fi Hi Hi Fi Hi Ge Fi So Ge Ge Hi Fi Hi So Hi So Ge Hi Hi So Hi Fi Ge Fi Ge Hi Ge So Ge Fi Hi Hi Ge Hi Hi Ge Hi Fi Ge Hi Ge Ge Ge', 46),
    ...faixa('Qu Qu Bi Qu Fs Bi Fs Fs Qu Qu Qu Bi Bi Fs Qu Fs Bi Qu Bi Qu Fs Fs Fs Qu Qu Fs Bi Bi Fs Bi Qu Fs Bi Bi Fs Bi Qu Bi Bi Bi Bi Fs Qu Fs Qu', 91),
    ...faixa('Gm Ar_ Ar_ Ar_ Es Gm Es Ar_ Ar_ Al Ar_ Pr Pr Ar_ Gm Gm Al Gm Gm Gm Es Al Al Es Ar_ Al Ar_ Ar_ Al Al Gm Gm Gm Es Gm Pr Gm Es Pr Es Gm Ar_ Gm Al Al', 136),
};
export const materias = Object.fromEntries(Object.entries(codigos).map(([n, c]) => [n, M[c]]));
