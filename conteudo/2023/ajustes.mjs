// Ajustes feitos à mão sobre a extração automática (bruto.json), conferidos página por página no caderno oficial de 2023.
// - figuras: recorte [x, y, largura, altura] na página desenhada com 1375 px de largura; `antes` = figura entra antes do parágrafo que contém o texto
// - trocar: [início, fim, novo] substitui do texto `início` (inclusive) até `fim` (exclusive); usado em tabelas e fórmulas
// - enunciado / alternativas: substituem o texto extraído (poemas, fórmulas com índice e expoente)
// - alt das figuras: descrição neutra, sem entregar a resposta

export const substituicoes = [];

const f = (pagina, rect, alt, antes) => ({ pagina, rect, alt, antes });
// r(): os recortes foram medidos pelos cantos [x1, y1, x2, y2] na página vista com 1650 px de largura; converte para a base de 1375 px
const r = (x1, y1, x2, y2) => [x1, y1, x2 - x1, y2 - y1].map((n) => Math.round(n / 1.2));

// parágrafos em prosa que a extração quebrou no meio (nestas questões não há verso)
export const juntar = [
    7, 8, 9, 10, 11, 12, 14, 15, 20, 21, 22, 23, 25, 26, 27, 29, 30, 36, 39, 40, 41, 43, 48, 49, 50, 51, 54, 58, 60, 62, 65, 70, 71, 75,
    78, 79, 81, 82, 83, 84, 86, 87, 88, 104, 106, 107, 114, 117, 118, 130, 131, 133, 135, 138, 150, 152, 153, 154, 158, 159, 160, 161, 163,
    6, 33, 37, 38, 100, 162, 168, 173,
];

export const ajustes = {
    // ───────────── Dia 1: inglês ─────────────
    '1-ingles': {
        enunciado: '§F Disponível em: https://mir-s3-cdn-cf.behance.net. Acesso em: 29 out. 2021 (adaptado).\n\nEsse cartaz de campanha sugere que',
        figuras: [f(2, r(90, 373, 810, 944), 'Cartaz com a foto de um trator sobre uma montanha de frutas e legumes descartados, com o título «Food for thought» em letras desalinhadas. Texto: «The average american tosses 300 pounds of food each year, making food the number one contributor to America’s landfills. Eat your leftovers and keep your perishables in the fridge – the Earth is counting on it.»', 'mir-s3')],
    },
    '3-ingles': {
        enunciado: 'Things We Carry on the Sea\n\nWe carry tears in our eyes: good-bye father, good-bye mother\nWe carry soil in small bags: may home never fade in our hearts\nWe carry carnage of mining, droughts, floods, genocides\nWe carry dust of our families and neighbors incinerated in mushroom clouds\nWe carry our islands sinking under the sea\nWe carry our hands, feet, bones, hearts and best minds for a new life\nWe carry diplomas: medicine, engineer, nurse, education, math, poetry, even if they mean nothing to the other shore\nWe carry railroads, plantations, laundromats, bodegas, taco trucks, farms, factories, nursing homes, hospitals, schools, temples... built on our ancestors’ backs\nWe carry old homes along the spine, new dreams in our chests\nWe carry yesterday, today and tomorrow\nWe’re orphans of the wars forced upon us\nWe’re refugees of the sea rising from industrial wastes\nAnd we carry our mother tongues\n[...]\nAs we drift... in our rubber boats... from shore... to shore... to shore...\n\n§F PING, W. Disponível em: https://poets.org. Acesso em: 1 jun. 2023 (fragmento).\n\nAo retratar a trajetória de refugiados, o poema recorre à imagem de viagem marítima para destacar o(a)',
    },
    '4-ingles': {
        enunciado: 'Spanglish\n\npues estoy creando Spanglish\nbi-cultural systems\nscientific lexicographical\ninter-textual integrations\ntwo expressions\nexistentially wired\ntwo dominant languages\ncontinentally abrazándose\nin colloquial combate\nimperio spanglish emerges\nsobre territorio bi-lingual\nlas novelas mexicanas\nmixing with radiorocknroll\nimmigrant/migrant\nnasal mispronouncements\nhip-hop, street salsa, spanish pop\nstandard english classroom\nwith computer technicalities\nspanglish is literally perfect\n\n§F LAVIERA, T. Benedición: The Complete Poetry of Tato Laviera. Houston: Arte Público Press, 2014 (fragmento).\n\nNesse poema de Tato Laviera, o eu lírico destaca uma',
    },
    '5-ingles': {
        enunciado: '§F Disponível em: www.cartoonstock.com. Acesso em: 25 out. 2021.\n\nAo retratar o ambiente de trabalho em um escritório, esse cartum tem por objetivo',
        alternativas: [null, null, null, null, 'salientar o espírito de cooperação.'],
        figuras: [f(3, r(842, 241, 1560, 1038), 'Cartum de um escritório: vários homens de terno e gravata, muito parecidos entre si, conversam, caminham e trabalham. Legenda: «Oh, you’ll love working here. Nobody treats you any differently just because of your age, race, or gender.»', 'cartoonstock')],
    },

    // ───────────── Dia 1: espanhol ─────────────
    '1-espanhol': {
        trocar: [['?\n', '§F Disponível em: www.otrasvoces', '\n\n']],
        figuras: [f(4, r(90, 352, 810, 1091), 'Texto I: sob o título «¿Qué me pasa?», as perguntas «¿Por qué me cuesta tanto estudiar? ¿Por qué me cuesta tanto concentrarme? ¿Por qué...... ¿Por qué...... ¿Por qué no consigo aprender como los demás?», escritas com maiúsculas e minúsculas misturadas; abaixo, o cartaz do filme «Taare Zameen Par», em que um homem e um menino sorriem um para o outro, com o desenho de um disco voador entre eles.', 'otrasvoces')],
    },
    '2-espanhol': { trocar: [['\n\n§F Acesso em: 25 out. 2021.', '\n\nPara enfatizar', ' Acesso em: 25 out. 2021.']] },
    '3-espanhol': {
        enunciado: '“Caramelos” en sus suelos\n\nLas tierras de España, tu vista enamoran;\nsus gentes; te amistan; ¿“cocinas”?, ¡“te molan”!\n\n¿El plato común?, ¡pues «tortilla/patatas»!;\nen bares, figones, o tascas, ¡las «tapas»!;\n“sabor nacional”, ¡el «gazpacho», sus «vinos»,\n«sangría», y «jamón» de sabrosos cochinos!\n(Cual “sellos”, te grabas sus «Típicos Platos»;\n¡sabrás por dó pasas, por sólo tu olfato!,\n¡si en cada lugar, un sabor peculiar,\n“al paso” cautiva tu buen paladar!).\n\n¡Son más que “recetas”!, ¡será “alegoría”!,\n¡será “identidad”! (¡hay “reserva” en su «Guía»!);\nson platos allende un “timón conductor”,\n¡son mar, ríos, sierras!, ¡son valles, son flor!,\n¡y aportan “Conventos” a gastronomía,\nsus «dulces»! (sabor “celestial”, ¡de ambrosía!).\n\n§F QUIROZ Y LÓPEZ, M. Disponível em: https://pt.calameo.com. Acesso em: 25 out. 2021.\n\nNesse poema, o eu poético enaltece a',
    },
    '4-espanhol': { trocar: [[';\nno admite', ' cuestionamientos', '; no admite']] },
    '5-espanhol': {
        enunciado: 'Que quede claro\n\nCómo es posible que se cierren\ntantas bocas, tantos ojos,\ntantas puertas, muchas mentes ante un\nacto xenofóbico sin precedentes.\n\nPresidentes, ministros, cancilleres,\nautoridades, responsables.\n¿Quién pagará el daño causado a familiares?\nPor un loco del estrada sin modales. [...]\n\nSe alejó de aquel lugar donde su color era\nmucho más que su color, era su raza.\nPersiguiendo un sueño que desapareció,\nque se fusionó y terminó en una pesadilla. [...]\n\nDéjame que te cuente esta historia\nque sucedió en el metro de Barcelona,\ncuando aquella mañana la injusticia\ny xenofobia se juntaron de la mano,\nprotagonizando una de las más feas escenas de racismo.\n\nEn aquel vagón viajaba un ángel de color diferente,\nen su camino se interpuso aquel inconsciente,\nque aún sabiendo lo que hacía,\nseguía hablando con su gente.\n\nLe dio al ángel dos patadas en su cara,\nse rió de ella sin cambiar la mirada.\nY aún anda suelto, aún anda suelto...\n\n§F ORISHAS. In: Cosita buena. Delaware: Suerte Publishing LLC, 2008 (fragmento).\n\nA letra da canção Que quede claro, da banda cubana Orishas, revela o(a)',
    },

    // ───────────── Dia 1: Linguagens ─────────────
    13: {
        enunciado: 'Girassol da madrugada\n\nTeu dedo curioso me segue lento no rosto\nOs sulcos, as sombras machucadas por onde a vida passou.\nQue silêncio, prenda minha... Que desvio triunfal da verdade,\nQue círculos vagarosos na lagoa em que uma asa gratuita roçou...\n\nTive quatro amores eternos...\nO primeiro era moça donzela,\nO segundo... eclipse, boi que fala, cataclisma,\nO terceiro era a rica senhora,\nO quarto és tu... E eu afinal me repousei dos meus cuidados\n\n§F ANDRADE, M. Poesias completas. Rio de Janeiro: Nova Fronteira, 2013 (fragmento).\n\nPerante o outro, o eu lírico revela, na força das memórias evocadas, a',
    },
    18: { trocar: [['Uns anjos tronchos', '§F VELOSO, C. Meu coco', 'Uns anjos tronchos do Vale do Silício\nDesses que vivem no escuro em plena luz\nDisseram vai ser virtuoso no vício\nDas telas dos azuis mais do que azuis\n\nAgora a minha história é um denso algoritmo\nQue vende venda a vendedores reais\nNeurônios meus ganharam novo outro ritmo\nE mais, e mais, e mais, e mais, e mais\n\n']] },
    19: {
        trocar: [
            ['“São tantas', 'A estrofe acima', '“São tantas formas de matar um preto\nQue para alguns sua morte é justificada\nDevia tá fazendo coisa errada\nSe não era bandido, um dia ia ser\nPor ser PRETO sua morte é defendida\nO PRETO sempre merece morrer”.\n\n'],
            ['negros\n—', ' para enfrentar', 'negros —'],
        ],
    },
    24: {
        trocar: [['#JuntasSomos', '§F Disponível', '']],
        figuras: [f(12, r(842, 1168, 1560, 1594), 'Anúncio da Defensoria Pública com três mulheres de máscara. Texto: «#JuntasSomosMaisFortes. Disque 180. A Defensoria não para! Eu uso máscara mas não me calo! Em tempos de isolamento social por conta da pandemia de covid-19, a Defensoria Pública alerta para o aumento da violência contra a mulher! Não se cale! Denuncie!»', 'defensoriapublica')],
    },
    25: { trocar: [['VIEIRA JR.', 'Com a perda', '§F VIEIRA JR., I. Torto arado. São Paulo: Todavia, 2019.\n\n']] },
    28: {
        enunciado: 'A garganta é a gruta que guarda o som\nA garganta está entre a mente e o coração\nVem coisa de cima, vem coisa de baixo e de repente um nó (e o que eu quero dizer?)\nÀs vezes, acontece um negócio esquisito\nQuando eu quero falar eu grito, quando eu quero gritar eu falo, o resultado\nCalo.\n\n§F ESTRELA D’ALVA, R. Disponível em: https://claudia.abril.com.br. Acesso em: 23 nov. 2021 (fragmento).\n\nA função emotiva presente no poema cumpre o propósito do eu lírico de',
    },
    31: {
        enunciado: 'Migalhas\n\nEntre a toalha branca e um bule de café\nseria inapropriado dizer\neu não te amo mais.\nEra necessário algo mais solene,\num jardim japonês\npara as perdas pensadas,\num noturno de tempestade\npara arrebentar de dor,\numa praia de pedras para chorar\nem silêncio, uma cama alta\npara o incenso da despedida,\numa janela\ndando para o abismo.\nNo entanto você abaixa os olhos\ne recolhe lentamente as migalhas de pão\nsobre a mesa posta para dois.\n\n§F MARQUES, A. M. A vida submarina. São Paulo: Cia. das Letras, 2021.\n\nNesse poema, a representação do sentimento amoroso recupera a tradição lírica, mas se ajusta à visão contemporânea ao',
    },
    33: {
        trocar: [['ingressou\n\nem uma', ' das primeiras', 'ingressou em uma']],
        figuras: [f(15, r(111, 1163, 789, 1669), 'Pintura «Eternos caminhantes»: figuras humanas de rostos alongados e angulosos, como máscaras, lado a lado, em tons de vermelho, ocre, rosa, azul e cinza.', 'SEGALL, L.')],
    },
    34: {
        trocar: [['\nTEXTO II', null, '\n\nTEXTO II\n\n§F Disponível em: www.grupocorpo.com.br. Acesso em: 2 jul. 2019.\n\nNo diálogo que estabelece com religiões afro-brasileiras, sintetizado na descrição e na imagem do espetáculo, a dança exprime uma']],
        figuras: [f(15, r(866, 1158, 1535, 1645), 'Fotografia de um espetáculo de dança: bailarinos e bailarinas de saias brancas longas, com o tronco nu ou em tom de pele e um detalhe vermelho no pescoço, movem-se com os troncos inclinados sobre um palco escuro.', 'grupocorpo')],
    },
    43: { trocar: [['\n\nMas disse', ' mal', ' Mas disse']] },
    44: { figuras: [f(18, r(109, 1508, 791, 2102), 'Campanha com a foto de uma mulher amamentando um bebê. Texto: «Por que é tão importante amamentar? O bebê recebe os anticorpos da mãe para proteção contra diversas doenças, como diarreia e como infecções, principalmente respiratórias. Diminui o risco de asma, diabetes e obesidade em crianças. É um ótimo exercício para o desenvolvimento da face do bebê e para o crescimento de dentes fortes e bonitos. Desenvolve a fala e uma boa respiração.»', 'minsaude')] },
    45: { trocar: [['não\nhá, na', ' prática', 'não há, na']] },

    // ───────────── Dia 1: Ciências Humanas ─────────────
    46: { figuras: [f(20, r(202, 324, 694, 1130), 'Bordado sobre tecido: a fotografia de uma mulher contornada por linha vermelha, a frase «Sertão é a avó bordando caminhos com linhas coloridas» e fios coloridos que saem do tecido.', 'Fotografia da avó')] },
    47: {
        trocar: [['Novo Correio de Modas', 'Na perspectiva', '§F Novo Correio de Modas, 1853, apud DONEGÁ, A. L. Publicar ficção em meados do século XIX: um estudo das revistas femininas editadas pelos irmãos Laemmert. Campinas: Unicamp, 2013 (adaptado).\n\n']],
    },
    56: {
        trocar: [['EU QUERIA', '§F LAERTE', '']],
        figuras: [f(22, r(90, 793, 1560, 1229), 'Charge em três quadros: uma pessoa sentada no chão segura uma lâmpada mágica. No primeiro, diz «Eu queria poder.»; no segundo, sai da lâmpada a pergunta «Força? Visão de raio X? Telecinese? Telepatia?»; no terceiro, a pessoa responde «Poder político.»', 'LAERTE')],
    },
    61: { trocar: [['A Inteligência Artificial (IA)', 'O texto critica', '§F A Inteligência Artificial (IA) da economia freelancer está vindo atrás de você. Disponível em: https://mittechreview.com.br. Acesso em: 6 out. 2021 (adaptado).\n\n']] },
    64: { trocar: [['Indígena,\n\nprofere', ' seu discurso', 'Indígena, profere']] },
    65: { figuras: [f(24, r(866, 840, 1535, 1270), 'Fotografia do edifício do Museu de Arte de São Paulo: um bloco envidraçado suspenso por pórticos vermelhos, sobre um vão livre.', 'Nas reportagens')] },
    72: {
        trocar: [['BILIONÁRIOS', '§F CAZO', '']],
        figuras: [f(26, r(852, 730, 1550, 1264), 'Charge sob o título «Bilionários lançam nova era de viagens ao espaço...»: um astronauta que desceu de um foguete acena e diz «Viemos em paz!»; um extraterrestre segura uma tela em que um indígena diz «Acredite em mim. Não confie nesse pessoal!»', 'CAZO')],
    },
    76: {
        trocar: [['Taxa de fecundidade', '§F Disponível', '']],
        figuras: [f(27, r(842, 930, 1561, 1791), 'Gráfico de barras «Taxa de fecundidade no Brasil», em filhos por mulher, por década: 1960: 6,3; 1970: 5,8; 1980: 4,1; 1990: 2,8; 2000: 2,4; 2010: 1,8; 2020: 1,5; 2030, 2040 e 2050: 1,5. Destaque: «De 1960 a 2020, número de filhos baixa de 6,3 para 1,5». Fonte: IBGE.', 'insper')],
    },
    80: { trocar: [['DEL PRIORE', 'Os sindicatos rurais', '§F DEL PRIORE, M.; VENÂNCIO, R. Uma história da vida rural no Brasil. Rio de Janeiro: Ediouro, 2006 (adaptado).\n\n']] },
    89: {
        trocar: [['Simulação de mudança', '§F PIVETTA', '']],
        figuras: [f(31, r(90, 256, 1560, 1234), 'Seis mapas-múndi do IPCC. Simulação da mudança da temperatura média anual em relação ao período pré-industrial com 1,5 °C, 2 °C e 4 °C de aquecimento global, em uma escala de 0 a 7 °C: o vermelho fica mais escuro a cada cenário, sobretudo no extremo norte e nos continentes. Simulação da mudança da pluviosidade média anual nos mesmos cenários, em uma escala de −40% (mais seco) a +40% (mais úmido): as áreas mais secas e as mais úmidas se intensificam a cada cenário.', 'PIVETTA')],
    },

    // ───────────── Dia 2: Ciências da Natureza ─────────────
    94: {
        trocar: [['Teste Parâmetro', 'Qual teste', '']],
        figuras: [f(2, r(842, 499, 1559, 771), 'Quadro (teste; parâmetro medido). 1: cálcio. 2: cloreto. 3: turbidez. 4: coliformes totais. 5: sólidos sedimentáveis.', 'Qual teste')],
    },
    96: { enunciado: 'Existe no comércio um produto antimofo constituído por uma embalagem com tampa perfurada contendo cloreto de cálcio anidro, CaCl₂. Uma vez aberto o lacre, essa substância absorve a umidade ambiente, transformando-se em cloreto de cálcio di-hidratado, CaCl₂ ⋅ 2H₂O.\n\nConsidere a massa molar da água igual a 18 g mol⁻¹, e a massa molar do cloreto de cálcio anidro igual a 111 g mol⁻¹.\n\nNa hidratação da substância presente no antimofo, o ganho percentual, em massa, é mais próximo de' },
    97: { alternativas: [null, null, 'aumento da concentração de CO₂.', null, 'isolamento do contato com O₂ atmosférico.'] },
    100: {
        trocar: [['Grandeza cinemática', 'Ele solicita', '']],
        figuras: [f(3, r(840, 1164, 1560, 1526), 'Quadro (grandeza cinemática; módulo; sentido). Velocidade: v ≠ 0, para cima ou para baixo; v = 0, indefinido. Aceleração: a ≠ 0, para cima ou para baixo; a = 0, indefinido. Nota: grandezas com módulo nulo não têm sentido definido.', 'Ele solicita')],
    },
    104: { trocar: [['Atualização da recomendação', 'Caso esse suplemento', '§F Atualização da recomendação da Sociedade Portuguesa de Neonatologia. Disponível em: www.spneonatologia.pt. Acesso em: 22 out. 2021 (adaptado).\n\n']] },
    109: {
        enunciado: 'Uma academia decide trocar gradualmente seus aparelhos de musculação. Agora, os frequentadores que utilizam os aparelhos do tipo 1 podem também utilizar os aparelhos do tipo 2, representados na figura, para elevar cargas correspondentes às massas M₁ e M₂, com velocidade constante. A fim de que o exercício seja realizado com a mesma força F⃗, os usuários devem ser orientados a respeito da relação entre as cargas nos dois tipos de aparelhos, já que as polias fixas apenas mudam a direção das forças, enquanto a polia móvel divide as forças.\n\nEm ambos os aparelhos, considere as cordas inextensíveis, as massas das polias e das cordas desprezíveis e que não há dissipação de energia.\n\nPara essa academia, qual deve ser a razão M₂/M₁ informada aos usuários?',
        alternativas: ['1/4', '1/2', '1', '2', '4'],
        figuras: [f(5, r(855, 1143, 1559, 1679), 'Dois aparelhos com uma corda puxada para cima pela força F. No tipo 1, a corda passa por três polias fixas e sustenta diretamente a massa M₁. No tipo 2, a corda passa por três polias fixas, envolve uma polia móvel presa à massa M₂ e termina amarrada no alto da estrutura.', 'Para essa academia')],
    },
    110: {
        enunciado: 'Um assistente de laboratório precisou descartar sete frascos contendo solução de nitrato de mercúrio(I) que não foram utilizados em uma aula prática. Cada frasco continha 5,25 g de Hg₂(NO₃)₂ dissolvidos em água. Temendo a toxidez do mercúrio e sabendo que o Hg₂Cl₂ tem solubilidade muito baixa, o assistente optou por retirar o mercúrio da solução por precipitação com cloreto de sódio (NaCl), conforme a equação química:\n\nHg₂(NO₃)₂ (aq) + 2 NaCl (aq) ⟶ Hg₂Cl₂ (s) + 2 NaNO₃ (aq)\n\nNa dúvida sobre a massa de NaCl a ser utilizada, o assistente aumentou gradativamente a quantidade adicionada em cada frasco, como apresentado no quadro.\n\nO produto obtido em cada experimento foi filtrado, secado e teve sua massa aferida. O assistente organizou os resultados na forma de um gráfico que correlaciona a massa de NaCl adicionada com a massa de Hg₂Cl₂ obtida em cada frasco. A massa molar do Hg₂(NO₃)₂ é 525 g mol⁻¹, a do NaCl é 58 g mol⁻¹ e a do Hg₂Cl₂ é 472 g mol⁻¹.\n\nQual foi o gráfico obtido pelo assistente de laboratório?',
        figuras: [f(6, r(388, 575, 1309, 738), 'Quadro (frasco; massa de NaCl em grama). I: 0,2. II: 0,4. III: 0,6. IV: 0,8. V: 1,0. VI: 1,2. VII: 1,4.', 'O produto obtido')],
        alternativas_figura: [
            f(6, r(132, 954, 784, 1282), 'Gráfico massa de Hg₂Cl₂ × massa de NaCl: reta que sobe de (0; 0) até cerca de (0,57; 4,8) e depois fica constante.'),
            f(6, r(132, 1352, 784, 1681), 'Gráfico massa de Hg₂Cl₂ × massa de NaCl: reta que sobe de (0; 0) até cerca de (1,16; 4,7) e depois fica constante.'),
            f(6, r(132, 1750, 784, 2079), 'Gráfico massa de Hg₂Cl₂ × massa de NaCl: reta que sobe de (0; 0) até cerca de (1,4; 5,6), sem trecho constante.'),
            f(6, r(928, 956, 1578, 1286), 'Gráfico massa de Hg₂Cl₂ × massa de NaCl: reta que sobe de cerca de (0; 2,6) até (1,14; 4,6) e depois fica constante.'),
            f(6, r(928, 1363, 1578, 1693), 'Gráfico massa de Hg₂Cl₂ × massa de NaCl: reta que sobe de cerca de (0; 5,3) até (1,4; 6,5), sem trecho constante.'),
        ],
    },
    111: { figuras: [f(7, r(168, 352, 1482, 685), 'Tirinha em um quadro: Cebolinha e Cascão, afastados, seguram cada um uma lata ligada à outra por um barbante esticado.', 'SOUSA, M.')] },
    113: {
        trocar: [['em 2 W', null, 'em W/m², é mais próximo de']],
        alternativas: ['2,0 × 10⁻⁶.', '2,0 × 10⁻⁵.', '2,4 × 10⁻⁵.', '2,4 × 10⁻³.', '2,4 × 10⁻¹.'],
    },
    114: {
        trocar: [['3 m/s2', ' e, quando', '3 m/s²'], ['5 m/s2', '. Em ambas', '5 m/s²'], ['10 m/s2', ', as tensões', '10 m/s²'], ['1M 2 V', 'Nas situações', '']],
        alternativas: [
            'aceleração: T₁ = 0 e T₂ = 200; frenagem: T₁ = 600 e T₂ = 0.',
            'aceleração: T₁ = 0 e T₂ = 200; frenagem: T₁ = 1 400 e T₂ = 0.',
            'aceleração: T₁ = 0 e T₂ = 600; frenagem: T₁ = 600 e T₂ = 0.',
            'aceleração: T₁ = 560 e T₂ = 0; frenagem: T₁ = 0 e T₂ = 960.',
            'aceleração: T₁ = 640 e T₂ = 0; frenagem: T₁ = 0 e T₂ = 1 040.',
        ],
        figuras: [f(8, r(90, 703, 808, 1013), 'Caminhão que se move para a direita (velocidade V), com a carga M no centro da carroceria, presa pela corda 1 à parte de trás e pela corda 2 à parte da frente.', 'Nas situações')],
    },
    116: {
        trocar: [['Gás nitrogênio', 'Se o grupo', '']],
        figuras: [f(8, r(950, 374, 1443, 800), 'Ciclo do nitrogênio. Etapa 1: gás nitrogênio para amônia. Etapa 2: detritos para amônia. Etapa 3: amônia para nitrito. Etapa 4: nitrito para nitrato. Etapa 5: nitrato para gás nitrogênio.', 'Se o grupo')],
    },
    118: {
        trocar: [['Composto Nomenclatura', 'Entre esses compostos', '']],
        figuras: [f(9, r(90, 513, 811, 833), 'Quadro (composto; nomenclatura). I: n-decano. II: n-heptano. III: 2,2,4-trimetilpentano. IV: 3-etil-4-metilex-1-eno. V: 3-etil-2-metilpentan-1-ol.', 'Entre esses compostos')],
    },
    119: { trocar: [['Considere: R', 'A pressão, em atm', 'Considere: R = 0,082 (L ⋅ atm)/(mol ⋅ K)\n\n']] },
    120: {
        enunciado: 'O circuito com três lâmpadas incandescentes idênticas, representado na figura, consiste em uma associação mista de resistores. Cada lâmpada (L₁, L₂ e L₃) é associada, em paralelo, a um resistor de resistência R, formando um conjunto. Esses conjuntos são associados em série, tendo todas as lâmpadas o mesmo brilho quando ligadas à fonte de energia. Após vários dias em uso, apenas a lâmpada L₂ queima, enquanto as demais permanecem acesas.\n\nEm relação à situação em que todas as lâmpadas funcionam, após a queima de L₂, os brilhos das lâmpadas serão',
        alternativas: [null, null, null, 'menos intenso para L₁ e o mesmo para L₃.', 'mais intenso para L₁ e menos intenso para L₃.'],
        figuras: [f(9, r(890, 540, 1525, 950), 'Circuito com uma fonte de energia e três conjuntos em série; em cada conjunto, um resistor R em paralelo com uma lâmpada: L₁, L₂ e L₃.', 'Em relação à situação')],
    },
    121: {
        trocar: [
            ['(—COO−)', '. Esses grupos', '(—COO⁻)'],
            ['em que Mn+', ' representa', 'em que Mⁿ⁺'],
            ['O O– Mn+', 'O quadro apresenta', ''],
            ['Elemento metálico Eletronegatividade', '§F MICHALOVIC', ''],
        ],
        figuras: [
            f(10, r(322, 668, 1328, 853), 'Esquema: no solo com biocarvão há um grupo carboxilato (—COO⁻) preso à superfície; ao receber o cátion Mⁿ⁺, forma-se o solo fertilizado, com o cátion junto ao oxigênio de carga negativa.', 'O quadro apresenta'),
            f(10, r(466, 940, 1185, 1290), 'Quadro (elemento metálico; eletronegatividade). K: 0,82. Ca: 1,00. Mg: 1,31. Zn: 1,65. Fe: 1,83.', 'MICHALOVIC'),
        ],
    },
    123: {
        enunciado: 'Entre os medicamentos mais comuns consumidos para o alívio da dor está o ibuprofeno, um composto quiral com ação anti-inflamatória e efeito analgésico, que é comercializado como fármaco opticamente puro, ou seja, sem a mistura com outro isômero óptico. A fórmula estrutural plana do ibuprofeno é:\n\nAlém do ibuprofeno, destacam-se também os princípios ativos a seguir, presentes em outros medicamentos para o alívio da dor:\n\nO princípio ativo que apresenta o mesmo tipo de isomeria espacial que o ibuprofeno é o(a)',
        figuras: [
            f(11, r(668, 353, 985, 602), 'Fórmula estrutural do ibuprofeno: anel benzênico ligado, de um lado, a um grupo isobutila e, do lado oposto, a um carbono que leva um grupo metila e um grupo carboxila (COOH).', 'Além do ibuprofeno'),
            f(11, r(240, 688, 1412, 1302), 'Fórmulas estruturais. Fenacetina: anel benzênico com um grupo etoxi e, do lado oposto, um grupo NH ligado a CO e CH₃. Paracetamol: anel benzênico com um grupo OH e, do lado oposto, um grupo NH ligado a CO e CH₃. Dipirona sódica: anel de cinco membros com dois nitrogênios e uma carbonila, ligado a um anel benzênico, a duas metilas e a um nitrogênio com metila e um grupo CH₂SO₃⁻Na⁺. Diclofenaco sódico: anel benzênico com dois cloros ligado por NH a outro anel benzênico com um grupo CH₂COO⁻Na⁺. Butilbrometo de escopolamina: sistema de anéis com um epóxido e um nitrogênio quaternário (butila e metila, com Br⁻), ligado por um éster a um carbono que tem um anel benzênico, um grupo CH₂OH e um hidrogênio, desenhado com ligação tracejada.', 'O princípio ativo'),
        ],
    },
    126: { trocar: [['R3N + HCl', 'O aumento da eficiência', 'R₃N + HCl ⟶ (R₃NH)⁺Cl⁻\n\n']] },
    127: {
        enunciado: 'Toxicidade do cianeto\n\nA produção de ATP depende do gradiente de prótons gerado pela cadeia respiratória. Nessas reações, os elétrons provenientes da oxidação do NADH em NAD⁺ percorrem a cadeia até chegarem à citocromo c oxidase reduzindo o Fe³⁺ a Fe²⁺. O oxigênio atua como aceptor final desses elétrons formando água. O cianeto é uma espécie química altamente tóxica que tem grande afinidade pelo Fe³⁺. Quando células são expostas ao cianeto, ele se liga ao sítio de Fe³⁺ da citocromo c oxidase, impedindo a sua conversão em Fe²⁺ e bloqueando a cadeia respiratória.\n\n§F ALBERTS, B. et al. Biologia molecular da célula. Porto Alegre: Artmed, 2010 (adaptado).\n\nEsse bloqueio aumenta a concentração celular de',
        figuras: [f(12, r(212, 1628, 1450, 1883), 'Esquema da cadeia respiratória, em reações acopladas: o substrato proveniente do nutriente gera CO₂ enquanto NAD⁺ passa a NADH; o NADH volta a NAD⁺ reduzindo o transportador 1; o transportador 1 reduz o transportador 2; o transportador 2 reduz o transportador 3; o transportador 3 reduz o Fe³⁺ da citocromo c oxidase a Fe²⁺; o Fe²⁺ volta a Fe³⁺ quando ½ O₂ forma H₂O.', 'ALBERTS')],
    },
    129: {
        enunciado: 'O Aldrin é um inseticida agrícola organoclorado sintético de baixa polaridade, cuja estrutura molecular simétrica, de fórmula C₁₂H₈Cl₆, está representada na figura. Introduzido na agricultura a partir da década de 1950, esse composto apresenta alta persistência no meio ambiente e acumulação nos organismos, sendo danoso para a saúde.\n\n§F VIEGAS JÚNIOR, C. Terpenos com atividade inseticida: uma alternativa para o controle químico de insetos. Química Nova, v. 26, n. 3, 2003 (adaptado).\n\nUm pesquisador coletou fluidos biológicos de indivíduos de uma população contaminada por esse inseticida agrícola. Ele analisou amostras de saliva, sangue, lágrima, urina e leite quanto à presença dessa substância.\n\nEm qual dos fluidos o pesquisador provavelmente encontrou a maior concentração dessa substância?',
        figuras: [f(13, r(300, 1172, 600, 1570), 'Fórmula estrutural do Aldrin: dois anéis de carbono fundidos, cada um com uma ligação dupla e uma ponte de um carbono; a ponte de cima tem dois hidrogênios, e há seis átomos de cloro na parte de baixo.', 'VIEGAS')],
    },
    131: { trocar: [['CO2 em', ' refrigerantes', 'CO₂ em']] },
    132: {
        enunciado: 'O manual de um automóvel alerta sobre os cuidados em relação à pressão do ar no interior dos pneus. Recomenda-se que a pressão seja verificada com os pneus frios (à temperatura ambiente). Um motorista, desatento a essa informação, realizou uma viagem longa sobre o asfalto quente e, em seguida, verificou que a pressão P₀ no interior dos pneus não era a recomendada pelo fabricante. Na ocasião, a temperatura dos pneus era T₀. Após um longo período em repouso, os pneus do carro atingiram a temperatura ambiente T. Durante o resfriamento, não há alteração no volume dos pneus e na quantidade de ar no seu interior. Considere o ar dos pneus um gás perfeito (também denominado gás ideal).\n\nDurante o processo de resfriamento, os valores de pressão em relação à temperatura (P × T) são representados pelo gráfico:',
        alternativas_figura: [
            f(14, r(152, 622, 676, 1017), 'Gráfico P × T: de (T₀; P₀), segmento horizontal até a temperatura T, seguido de segmento vertical para baixo.'),
            f(14, r(150, 1094, 712, 1530), 'Gráfico P × T: segmento horizontal de (T₀; P₀) até a temperatura T.'),
            f(14, r(152, 1605, 674, 2010), 'Gráfico P × T: curva que sai de (T₀; P₀) e sobe cada vez mais até a temperatura T.'),
            f(14, r(933, 624, 1452, 1022), 'Gráfico P × T: segmento de reta que sai de (T₀; P₀) e sobe até a temperatura T.'),
            f(14, r(931, 1110, 1462, 1517), 'Gráfico P × T: segmento de reta que sai de (T₀; P₀) e desce até a temperatura T.'),
        ],
    },
    133: {
        trocar: [['SO\n\nO– Na+\n\n', 'Tensoativo não', ''], ['Tensoativo não biodegradável ', 'Qual modificação', 'Tensoativo não biodegradável\n\n']],
        figuras: [f(15, r(210, 605, 684, 1060), 'Fórmula estrutural do tensoativo: cadeia de carbonos com várias ramificações de metila, ligada a um anel benzênico que tem, do lado oposto, o grupo sulfonato de sódio (SO₃⁻Na⁺).', 'Tensoativo não')],
    },
    135: {
        trocar: [['Emissor e detector', 'A velocidade do som', '']],
        figuras: [f(15, r(857, 812, 1537, 1485), 'Esquema do subsolo: o emissor e detector de pulsos fica na superfície; abaixo há uma camada de rocha, uma camada de líquido de 450 m de espessura e outra camada de rocha.', 'A velocidade do som')],
    },

    // ───────────── Dia 2: Matemática ─────────────
    136: {
        trocar: [['6 cm\n\n36 cm', 'Em seguida, perfura', '']],
        figuras: [f(16, r(92, 570, 803, 1113), 'Cone de 36 cm de altura e base de 18 cm de diâmetro, com a parte do topo (cone menor, de base 6 cm) separada por uma linha tracejada; ao lado, o tronco de cone com um furo cilíndrico de base a base.', 'Em seguida, perfura')],
    },
    137: {
        trocar: [['Setor Quantidade', 'A média dos salários', '']],
        figuras: [f(16, r(842, 431, 1559, 628), 'Quadro (setor; quantidade de funcionários; salário em real). Produção: 75; 2 000,00. Administração: 25; 7 000,00.', 'A média dos salários')],
    },
    139: {
        trocar: [['Produto Vendas', 'O gerente estava', '']],
        figuras: [f(17, r(465, 374, 1185, 628), 'Tabela de unidades vendidas (abril; maio; junho). Produto I: 80; 90; 100. Produto II: 190; 170; 150.', 'O gerente estava')],
    },
    140: {
        trocar: [['Quantidade de viagens realizadas 7', 'Comparando os valores', '']],
        figuras: [f(17, r(408, 1354, 1247, 1797), 'Gráfico de barras horizontais (quantidade de viagens: quantidade de motoristas). 1: 10. 2: 10. 3: 55. 4: 25. 5: 0. 6: 50. 7: 10.', 'Comparando os valores')],
    },
    141: { alternativas: ['1/2', '1/3', '1/8', '2/9', '3/8'] },
    142: { trocar: [['para p.', 'Qual é a quantidade', 'para π.\n\n']] },
    144: {
        trocar: [['Horário (h)', '§F Disponível', '']],
        figuras: [
            f(19, r(173, 536, 725, 771), 'Quadro (horário; nível da água em metro). 6:00: 0,5. 8:00: 1,1. 12:00: 2,3. 15:00: 3,2.', 'paraibamix'),
            f(19, r(90, 812, 809, 1295), 'Fotografia de uma cisterna redonda em construção, dentro de um buraco na terra, com trabalhadores ao redor e uma casa ao fundo.', 'paraibamix'),
        ],
    },
    145: {
        enunciado: 'Num certo momento de um jogo digital, a tela apresenta a imagem representada na figura. O ponto Q₁ representa a posição de um jogador que está com a bola, os pontos Q₂, Q₃, Q₄, Q₅ e Q₆ também indicam posições de jogadores da mesma equipe, e os pontos A e B indicam os dois pés da trave mais próxima deles. No momento da partida retratado, o jogador Q₁ tem a posse da bola, que será passada para um dos outros jogadores das posições Qₙ, n ∈ {2, 3, 4, 5, 6}, cujo ângulo AQ̂ₙB tenha a mesma medida do ângulo α = AQ̂₁B.\n\nQual é o jogador que receberá a bola?',
        alternativas: ['Q₂', 'Q₃', 'Q₄', 'Q₅', 'Q₆'],
        figuras: [f(19, r(846, 206, 1552, 586), 'Campo de futebol com várias circunferências tracejadas de tamanhos diferentes que passam pelos pontos A e B, os pés da trave esquerda. Os jogadores Q₁ a Q₆ estão sobre essas circunferências; o ângulo α, em Q₁, é formado pelos segmentos até A e até B.', 'Qual é o jogador')],
    },
    146: { figuras: [f(19, r(1040, 1106, 1350, 1402), 'Triângulo formado por seis círculos vazios: um em cada vértice e um no meio de cada lado.', 'Considere que os números')] },
    148: {
        trocar: [
            ['P\n\nh', 'Os cabos de aço', ''],
            ['um ângulo a com', ' o plano', 'um ângulo α com'],
            ['• opção I:', 'A opção a ser escolhida', '• opção I: h = 11 m e α = 30°\n• opção II: h = 12 m e α = 45°\n• opção III: h = 18 m e α = 60°\n\n'],
        ],
        alternativas: ['22√3/3', '11√2', '12√2', '12√3', '22'],
        figuras: [f(20, r(97, 1474, 803, 1841), 'Mastro com bandeira, perpendicular ao chão; três cabos iguais ligam o ponto P, a uma altura h, a três pontos do chão, e cada cabo forma um ângulo α com o chão.', 'Os cabos de aço')],
    },
    149: {
        trocar: [['Altitude\n\nOrigem', 'Essa tela apresenta', '']],
        figuras: [f(20, r(840, 1196, 1561, 1462), 'Tela sobre malha de quadrados de 1 cm, altitude em função da distância: da origem, a altitude sobe até 1 cm em 2 cm de distância, segue constante até 7 cm, desce a 0,5 cm em 9 cm, segue constante até 10 cm e desce até o destino, em 12 cm.', 'Essa tela apresenta')],
    },
    151: {
        trocar: [['Criptomoeda B\n', 'Durante horas consecutivas', '']],
        figuras: [f(21, r(95, 1150, 801, 1724), 'Gráfico da criptomoeda B (vertical) em função da criptomoeda A (horizontal), em milhar de real: uma curva passa pelos pontos, no formato (A; B): 9 h (3; 0,5); 10 h (2; 2); 11 h (4; 4); 12 h (5,5; 3); 13 h (6; 1,5); 14 h (3,5; 2); 15 h (2,5; 4); 16 h (1; 5); 17 h (0,5; 3,5).', 'Durante horas consecutivas')],
    },
    152: {
        trocar: [
            ['sendo N = log10I', ', I a intensidade', 'sendo N = log₁₀I¹⁰ − log₁₀I₀¹⁰'],
            ['e I0 = 10−12 W/m2.', '§F Disponível', 'e I₀ = 10⁻¹² W/m².\n\n'],
            ['com I = 8 × 10−8 W/m2', ', foi adquirida', 'com I = 8 × 10⁻⁸ W/m²'],
            ['para log102.', 'O funcionário que operará', 'para log₁₀2.\n\n'],
        ],
    },
    154: { figuras: [f(22, r(218, 1404, 681, 1836), 'Quadro emoldurado com três torres de telhado triangular e, atrás da torre do meio, mais alta, uma lua circular parcialmente encoberta pelo telhado.', 'Nesse quadro')] },
    155: {
        trocar: [['5 m Calçada', 'Qual é a medida', '']],
        figuras: [f(22, r(840, 387, 1551, 904), 'Planta baixa: um quadrado (piscina) dentro de um quadrado maior; a faixa entre eles (calçada) tem 5 m de largura em todos os lados.', 'Qual é a medida')],
    },
    156: {
        trocar: [['Intensidade do sinal de internet\n\n0', 'Por quantos minutos', '']],
        figuras: [f(22, r(840, 1428, 1562, 1863), 'Gráfico da intensidade do sinal de internet, em unidades da malha, por tempo em minutos: 5 de 0 a 2; desce até 2 aos 6; constante até 8; 0 de 10 a 12; 4 aos 14; 0 de 16 a 20; 3 de 22 a 24; 2 aos 26; 5 de 28 a 30.', 'Por quantos minutos')],
    },
    157: {
        trocar: [['Altura (m) Massa', 'Após a coleta', '']],
        figuras: [f(23, r(92, 526, 808, 918), 'Gráfico de pontos «Massa corporal e altura de estudantes», no formato (kg; m): (50; 1,60), (55; 1,65), (60; 1,65), (65; 1,68), (68; 1,70), (85; 1,50), (85; 1,65), (90; 1,63), (105; 1,75) e (120; 1,70).', 'Após a coleta')],
    },
    160: {
        trocar: [['#, $, , &', '.\n\nTrês tipos', '#, $, *, &'], ['p1, p2 e p3', ' as probabilidades', 'p₁, p₂ e p₃']],
        alternativas: ['tipo I, pois p₁ < p₂ < p₃.', null, null, 'tipo III, pois p₃ < p₂ < p₁.', null],
    },
    161: { trocar: [['para 28 .', 'A taxa mensal', 'para √28.\n\n']] },
    163: {
        trocar: [['Distância do vigilante em relação', 'A vista superior', '']],
        figuras: [f(24, r(842, 192, 1562, 742), 'Gráfico «Distância do vigilante em relação à base em função do tempo»: a distância cresce de 0 a 3 km nos primeiros 10 minutos, fica constante em 3 km dos 10 aos 20 minutos e diminui até 0 aos 30 minutos.', 'A vista superior')],
        alternativas_figura: [
            f(24, r(896, 882, 1046, 1036), 'Trajetória em forma de setor circular: dois segmentos de reta que partem de um mesmo ponto, unidos por um arco, com setas indicando o sentido.'),
            f(24, r(896, 1068, 1056, 1222), 'Trajetória em forma de triângulo, com setas indicando o sentido.'),
            f(24, r(896, 1250, 1060, 1382), 'Trajetória formada por dois segmentos de reta, subindo e depois descendo, sem retorno ao ponto de partida.'),
            f(24, r(896, 1408, 1196, 1566), 'Trajetória formada por três segmentos de reta (subida inclinada, trecho horizontal e descida inclinada), sem retorno ao ponto de partida.'),
            f(24, r(896, 1592, 1160, 1746), 'Trajetória em forma de semicírculo com o diâmetro, com um ponto marcado no centro do diâmetro e setas indicando o sentido.'),
        ],
    },
    164: {
        trocar: [['Números da campanha', 'De acordo com o gráfico', '\n\n§F Época, 26 abr. 2010 (adaptado).\n\n']],
        figuras: [f(25, r(228, 336, 1434, 766), 'Gráfico de barras «Números da campanha contra a gripe A-H1N1», percentual imunizado aproximado: adultos entre 20 e 29 anos, 41%; gestantes, 54%; doentes crônicos, 56%; indígenas, 66%; crianças de 6 meses a 2 anos, 87%; trabalhadores da saúde, 100%.', 'Época')],
    },
    165: { figuras: [f(25, r(424, 1227, 1227, 1793), 'Escada maciça de três degraus, encostada junto a uma porta: cada piso mede 0,25 m de profundidade, cada espelho 0,20 m de altura, e a largura é de 1,0 m; as duas laterais são as paredes laterais da escada.', 'Nessa escada')] },
    166: {
        trocar: [['Dias da semana Caminhar', 'Ela deseja', ''], ['Atividade física Caminhar', 'O dia da semana em que será', '']],
        figuras: [
            f(26, r(294, 357, 1357, 707), 'Quadro de horas por dia (caminhar; correr; andar de bicicleta; jogar futebol). Segunda: 1,0; 0,5; 0,0; 2,0. Terça: 0,5; 1,0; 0,5; 1,0. Quarta: 0,0; 1,5; 1,0; 0,5. Quinta: 0,0; 2,0; 0,0; 0,0. Sexta: 0,0; 0,5; 0,0; 2,5.', 'Ela deseja'),
            f(26, r(294, 838, 1357, 958), 'Quadro do gasto calórico, em cal/h: caminhar, 248; correr, 764; andar de bicicleta, 356; jogar futebol, 492.', 'O dia da semana em que será'),
        ],
    },
    168: { alternativas: ['1/50 e 1/60', '1/50 e 1/50', '1/50 e 1/10', '1/55 e 1/54', '1/100 e 1/100'] },
    169: {
        enunciado: 'O esquema mostra como a intensidade luminosa decresce com o aumento da profundidade em um rio, sendo L₀ a intensidade na sua superfície.\n\nConsidere que a intensidade luminosa diminui, a cada metro acrescido na profundidade, segundo o mesmo padrão do esquema.\n\nA intensidade luminosa correspondente à profundidade de 6 m é igual a',
        alternativas: ['(1/9) L₀', '(16/27) L₀', '(32/243) L₀', '(64/729) L₀', '(128/2 187) L₀'],
        figuras: [f(27, r(124, 1490, 780, 1996), 'Esquema de profundidade e intensidade luminosa: 0 m, L₀; 1 m, (2/3) L₀; 2 m, (4/9) L₀; 3 m, (8/27) L₀.', 'Considere que a intensidade')],
    },
    170: {
        enunciado: 'Analisando as vendas de uma empresa, o gerente concluiu que o montante diário arrecadado, em milhar de real, poderia ser calculado pela expressão V(x) = x²/4 − 10x + 105, em que os valores de x representam os dias do mês, variando de 1 a 30.\n\nUm dos fatores para avaliar o desempenho mensal da empresa é verificar qual é o menor montante diário V₀ arrecadado ao longo do mês e classificar o desempenho conforme as categorias apresentadas a seguir, em que as quantidades estão expressas em milhar de real.\n\n• Ótimo: V₀ ≥ 24\n• Bom: 20 ≤ V₀ < 24\n• Normal: 10 ≤ V₀ < 20\n• Ruim: 4 ≤ V₀ < 10\n• Péssimo: V₀ < 4\n\nNo caso analisado, qual seria a classificação do desempenho da empresa?',
    },
    172: {
        enunciado: 'Sejam a, b e c as medidas dos lados de um triângulo retângulo, tendo a como medida da hipotenusa. Esses valores a, b e c são, respectivamente, os diâmetros dos círculos C₁, C₂ e C₃, como apresentados na figura.\n\nObserve que essa construção assegura, pelo teorema de Pitágoras, que área (C₁) = área (C₂) + área (C₃).\n\nUm professor de matemática era conhecedor dessa construção e, confraternizando com dois amigos em uma pizzaria onde são vendidas pizzas somente em formato de círculo, lançou um desafio: mesmo sem usar um instrumento de medição, poderia afirmar com certeza se a área do círculo correspondente à pizza que ele pedisse era maior, igual ou menor do que a soma das áreas das pizzas dos dois amigos. Assim, foram pedidas três pizzas. O professor as dividiu ao meio e formou um triângulo com os diâmetros das pizzas, conforme indicado na figura.\n\nA partir da medida do ângulo α, o professor afirmou que a área de sua pizza é maior do que a soma das áreas das outras duas pizzas.\n\nA área da pizza do professor de matemática é maior do que a soma das áreas das outras duas pizzas, pois',
        alternativas: ['0° < α < 90°', 'α = 90°', '90° < α < 180°', 'α = 180°', '180° < α < 360°'],
        figuras: [
            f(28, r(160, 1135, 742, 1694), 'Triângulo retângulo de hipotenusa a e catetos b e c, com um círculo tendo cada lado como diâmetro: C₁ na hipotenusa, C₂ no cateto b e C₃ no cateto c.', 'Observe que essa construção'),
            f(28, r(866, 205, 1515, 576), 'Triângulo com uma meia pizza apoiada em cada lado: a do professor de matemática no lado oposto ao ângulo α e as dos amigos 1 e 2 nos lados que formam o ângulo α.', 'A partir da medida do ângulo'),
        ],
    },
    173: { alternativas: ['min / (mL ⋅ kg)', 'mL / (min ⋅ kg)', '(min ⋅ mL) / kg', '(min ⋅ kg) / mL', '(mL ⋅ kg) / min'] },
    174: {
        trocar: [['J Escada', 'Nesse cinema', '']],
        figuras: [f(29, r(254, 429, 1398, 1069), 'Mapa do cinema, com o norte para cima e a tela ao sul: fileiras de A (junto à tela) a J; em cada fileira, poltronas 1 a 3, uma escada, poltronas 4 a 9, outra escada e poltronas 10 a 12. A estrela está na escada entre as posições 3 e 4, na altura da fileira E. A entrada fica a oeste.', 'Nesse cinema')],
    },
    176: {
        trocar: [['1 5 12 22', 'O oitavo número', '']],
        figuras: [f(30, r(117, 442, 772, 983), 'Seis figuras de pentágonos encaixados, com um vértice comum, formadas por pontos: o primeiro número é um único ponto; a cada figura, o lado do novo pentágono ganha mais um ponto. Os totais de pontos são 1, 5, 12, 22, 35 e 51.', 'O oitavo número')],
    },
    177: {
        trocar: [['P\n\nSolo', 'Com o passar do tempo', '']],
        figuras: [f(30, r(187, 1434, 703, 1979), 'Roda-gigante com oito cadeiras igualmente espaçadas; a cadeira P está no ponto mais alto, uma seta indica o sentido horário e o solo está um pouco abaixo da cadeira mais baixa.', 'Com o passar do tempo')],
        alternativas_figura: [
            f(30, r(903, 380, 1513, 600), 'Gráfico altura × tempo: curva ondulada e suave, como uma senoide, que começa no máximo.'),
            f(30, r(903, 670, 1513, 888), 'Gráfico altura × tempo: segmentos de reta que descem e sobem alternadamente, começando no máximo, com bicos nos máximos e nos mínimos.'),
            f(30, r(903, 942, 1513, 1160), 'Gráfico altura × tempo: segmentos de reta que descem e sobem, começando no máximo, com pequenos trechos constantes nos mínimos e nos máximos.'),
            f(30, r(903, 1215, 1513, 1432), 'Gráfico altura × tempo: arcos com máximos arredondados e mínimos em bico, começando no máximo.'),
            f(30, r(903, 1488, 1513, 1707), 'Gráfico altura × tempo: arcos com mínimos arredondados e máximos em bico, começando no máximo.'),
        ],
    },
    178: {
        enunciado: 'Estudantes trabalhando com robótica criaram uma “torneira inteligente” que automatiza sua abertura e seu fechamento durante a limpeza das mãos. A tecnologia funciona da seguinte forma: ao se colocarem as mãos sob a torneira, ela libera água durante 3 segundos para que a pessoa possa molhá-las. Em seguida, interrompe o fornecimento de água por 5 segundos, enquanto a pessoa ensaboa suas mãos, e finaliza o ciclo liberando água para o enxágue por mais 3 segundos. Considere o tempo (t), em segundo, contado a partir do instante em que se inicia o ciclo. A vazão de água nessa torneira é constante.\n\nUm esboço de gráfico que descreve o volume de água acumulado, em litro, liberado por essa torneira durante um ciclo de lavagem das mãos, em função do tempo (t), em segundo, é',
        alternativas_figura: [
            f(31, r(148, 748, 656, 1021), 'Gráfico volume × tempo: sobe em linha reta de 0 a 3 s; vale zero de 3 a 8 s; de 8 a 11 s sobe em linha reta a partir do valor atingido aos 3 s.'),
            f(31, r(148, 1025, 656, 1293), 'Gráfico volume × tempo: sobe em linha reta de 0 a 3 s; fica constante de 3 a 8 s; volta a subir com a mesma inclinação de 8 a 11 s.'),
            f(31, r(148, 1298, 656, 1563), 'Gráfico volume × tempo: constante e positivo de 0 a 3 s; zero de 3 a 8 s; o mesmo valor positivo de 8 a 11 s.'),
            f(31, r(148, 1564, 656, 1832), 'Gráfico volume × tempo: uma única reta crescente de 0 a 11 s.'),
            f(31, r(148, 1833, 656, 2104), 'Gráfico volume × tempo: sobe em linha reta de 0 a 3 s; vale zero de 3 a 8 s; de 8 a 11 s sobe, a partir de zero, com inclinação maior.'),
        ],
    },
    179: { figuras: [f(31, r(871, 351, 1529, 836), 'Quadrinho com seis personagens sobre os números de 1 a 6, cada um com um balão. 1: «Urapum!»; 2: «Okosa!»; 3: «Okosa urapum!»; 4: «Okosa okosa!»; 5: «?»; 6: «Okosa okosa okosa!».', 'Segundo o padrão')] },
};

// Matéria de cada questão: classificação feita na conferência (o INEP informa só a área). Serve para filtrar e mostrar o desempenho.
const faixa = (lista, inicio) => Object.fromEntries(lista.split(' ').map((m, i) => [inicio + i, m]));
const M = { Po: 'Português', Li: 'Literatura', Ar: 'Artes', EF: 'Educação Física', Ti: 'Tecnologias da informação', Hi: 'História', Ge: 'Geografia', Fi: 'Filosofia', So: 'Sociologia', Bi: 'Biologia', Fs: 'Física', Qu: 'Química', Gm: 'Geometria', Ar_: 'Aritmética e proporção', Al: 'Álgebra e funções', Es: 'Estatística', Pr: 'Probabilidade e contagem' };
const codigos = {
    // 6 a 45
    ...faixa('EF Li Po Po Ti Po Li Li Li Po Po Po Li Po Po Po Li Po Po Li Li Po Po Li Li Li Ar Ar Ar EF Ar Ar Ar Ti EF EF EF Li Po Po', 6),
    // 46 a 90
    ...faixa('Ge Hi Ge Ge Hi Hi Fi Ge Fi Fi So Fi So So So So Ge Hi Ge So So Ge Ge So Hi Ge Ge Hi Hi So Ge Hi Ge Fi Hi Fi Hi Ge Hi Ge So Hi Ge Ge Fi', 46),
    // 91 a 135
    ...faixa('Bi Bi Fs Qu Bi Qu Bi Bi Bi Fs Bi Qu Bi Qu Bi Bi Bi Fs Fs Qu Fs Fs Fs Fs Bi Bi Fs Qu Qu Fs Qu Fs Qu Fs Bi Qu Bi Fs Qu Fs Qu Fs Qu Bi Fs', 91),
    // 136 a 180
    ...faixa('Gm Es Pr Al Es Pr Gm Ar_ Ar_ Gm Al Ar_ Gm Ar_ Al Al Al Ar_ Gm Gm Al Es Al Al Pr Ar_ Al Gm Es Gm Ar_ Ar_ Pr Al Al Ar_ Gm Ar_ Gm Al Al Al Al Ar_ Es', 136),
};
export const materias = Object.fromEntries(Object.entries(codigos).map(([n, c]) => [n, M[c]]));
