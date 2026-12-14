// Ajustes feitos à mão sobre a extração automática (bruto.json), conferidos página por página no caderno oficial de 2022.
// - figuras: `antes` = figura entra antes do parágrafo que contém o texto
// - trocar: [início, fim, novo] substitui do texto `início` (inclusive) até `fim` (exclusive); usado em tabelas e fórmulas
// - enunciado / alternativas: substituem o texto extraído (versos, fórmulas com índice e expoente)
// - alt das figuras: descrição neutra, sem entregar a resposta
import fs from 'node:fs';

// palavras partidas na quebra de linha e fórmulas simples
export const substituicoes = [
    ['cana--de-açúcar', 'cana-de-açúcar'],
    ['cana-de--açúcar', 'cana-de-açúcar'],
    ['un mañana sin sol ”', 'un mañana sin sol”'],
    ['131I', '¹³¹I'],
    ['H2O2', 'H₂O₂'],
    ['10 m s-2', '10 m s⁻²'],
    ['mg L−1', 'mg L⁻¹'],
];

// Os cantos [x0, y0, x1, y1] foram medidos na página vista com 1650 px de largura; aqui viram [x, y, largura, altura] na base de 1375 px.
const f = (pagina, [x0, y0, x1, y1], alt, antes) => ({ pagina, rect: [x0, y0, x1 - x0, y1 - y0].map((v) => Math.round(v * 5 / 6)), alt, antes });

// parágrafos em prosa que a extração quebrou no meio (cada bloco é um parágrafo só)
export const juntar = [2, 8, 10, 13, 16, 17, 18, 19, 20, 21, 23, 24, 29, 30, 34, 35, 37, 41, 43, 45, 47, 51, 53, 54, 55, 58, 66, 79, 88,
    91, 95, 96, 97, 98, 101, 123, 124, 130, 135, 164, 165, 166];

// Para questões com vários parágrafos: une só a quebra que está no meio de uma frase (mantém a que vem depois de pontuação e de «TEXTO I»).
const bruto = JSON.parse(fs.readFileSync(new URL('./bruto.json', import.meta.url), 'utf8'));
const emendado = (numero) => bruto.questoes.find((q) => q.numero === numero && !q.idioma).enunciado
    .replace(/([^\n]*)\n(?!\n)/g, (tudo, linha) => (linha === '' || /[.?!:;]$|^TEXTO [IV]+$/.test(linha) ? tudo : `${linha} `));

export const ajustes = {
    // ───────────── Dia 1: Linguagens ─────────────
    '3-ingles': {
        enunciado: '§F GAULD, T. Disponível em: www.tomgauld.com. Acesso em: 25 out. 2021.\n\nNessa tirinha, o comportamento da mulher expressa',
        figuras: [f(2, [850, 250, 1557, 1449], 'Tirinha em inglês, em quatro quadros. 1 (um castelo no alto de um rochedo): «Now that you are my bride, you will never leave this castle!» «Wow! Your library is amazing!» 2 (junto a uma estante): «Beyond the castle is a high wall with no gate, and beyond that is a deep, dark forest with no path.» «I suppose it’s my library too, now we’re married.» 3 (a mulher carrega livros): «The forest is crawling with ravenous wolves, malignant birds and the spirits of long-dead travellers.» «So many books! I can’t believe my luck!» 4 (a mulher lê sentada e o homem, com asas, voa): «When the sun sets, I transform into a wild beast and soar into the night, seized by a terrible bloodlust!» «Ok. I’ll stay here and read. See you in the morning.»', 'GAULD')],
    },
    '4-ingles': { trocar: [['Media\nInstagram', ' is made', 'Media\n\nInstagram'], ['posts.\nIt has', ' some', 'posts.\n\nIt has']] },
    '5-ingles': { enunciado: 'I tend the mobile now\nlike an injured bird\n\nWe text, text, text\nour significant words.\n\nI re-read your first,\nyour second, your third,\n\nLook for your small xx,\nfeeling absurd.\n\nThe codes we send\narrive with a broken chord.\n\nI try to picture your hands,\ntheir image is blurred.\n\nNothing my thumbs press\nwill ever be heard.\n\n§F DUFFY, C. Disponível em: www.independent.co.uk. Acesso em: 27 out. 2021.\n\nNesse poema, o eu lírico evidencia um sentimento de' },
    '1-espanhol': {
        enunciado: '§F Disponível em: www.inali.gob.mx. Acesso em: 2 dez. 2018.\n\nEsse cartaz tem a função social de',
        figuras: [f(3, [860, 322, 1545, 1482], 'Cartaz com o selo «Contigo es posible»: «Diidxagola Binnigula’ sa’. Nisa ri’ biraru’ mani’ Duxhu’dxa’ ndaani (Proverbio zapoteco). ¿Te gustó?», sobre o desenho estilizado de um animal. Embaixo: «Las lenguas originarias de nuestra nación guardan gran parte de la riqueza cultural. Son parte viva de nuestro país. Si se hablan, son reconocidas y todos las respetamos, protegemos nuestro patrimonio nacional.» Secretaría de Educación Pública e Instituto Nacional de Lenguas Indígenas.', 'Disponível em')],
    },
    '4-espanhol': { enunciado: 'Los niños de nuestro olvido\n\nEscribo sobre un destino\nque apenas puedo tocar\nen tanto un niño se inventa\ncon pegamento un hogar\n\nMientras busco las palabras\npara hacer esta canción\nun niño esquiva las balas\nque buscan su corazón\n\nAcurrucado en mi calle\nduerme un niño y la piedad\narma lejos un pesebre\ny juega a la navidad\n\nArma lejos un pesebre\ny juega a la navidad\ny juega a la navidad\ny juega, y juega, y juega...\n\nLa niñez de nuestro olvido\npide limosna en un bar\ny lava tu parabrisas\npor un peso, por un pan\n\nSi las flores del futuro\ncrecen con tanto dolor\nseguramente mañana\nserá un mañana sin sol\n\n§F SOSA, M. In: Corazón libre. Argentina: E.D.G.E., 2004 (fragmento).\n\nNo texto, a expressão “un mañana sin sol” é usada para concluir uma crítica ao(à)' },
    '5-espanhol': {
        enunciado: 'MATERNIDADES EN TIEMPOS DE PANDEMIA\n\n§F MURIG. Disponível em: https://murigcolectivafeminista.wordpress.com. Acesso em: 26 out. 2021 (adaptado).\n\nNo texto, as palavras “crianza” e “tribu” são usadas para',
        figuras: [f(5, [89, 300, 811, 1592], 'Cartaz do coletivo MURIG (Mujeres en Red para la Igualdad de Género), com o desenho de uma mulher, uma criança e um carrinho de bebê e os textos: «Maternar nunca ha sido fácil; es agotador y desgastante. El cierre de escuelas y guarderías por covid-19 incrementó el trabajo.» «La maternidad está romantizada. No todas viven las mismas condiciones, pero aún así las madres ponen lo mejor de sí para sobrellevarlo.» «Porque en este sistema no hay lugar para la queja, se da por sentado que las mujeres están hechas para asumir la crianza a pesar de las pocas o nulas herramientas que el Estado o la sociedad les da para ejercer la maternidad.» «Para maternar se necesita una tribu, la crianza no debería vivirse en soledad.»', 'MURIG')],
    },
    7: {
        trocar: [['EI...', '§F Disponível', '']],
        figuras: [f(6, [100, 284, 801, 764], 'Cartaz com a foto de um cachorro e um gato deitados: «Ei... me leve para sua casa!!! 14ª Feira de adoção de cães e gatos. Adote um animal de rua. Documentos obrigatórios para adoção: carteira de identidade, CPF, comprovante de residência. E muito amor!!»', 'amigodobicho')],
    },
    9: {
        trocar: [['Arrependimento', '§F Disponível', '']],
        figuras: [f(6, [841, 1141, 1560, 1556], 'Peça publicitária do Detran-ES: uma mulher cobre o rosto com as mãos, com a palavra «Arrependimento»; ao lado, sobre o asfalto: «Causar um acidente é algo que você leva pro resto da vida. Não beba se for dirigir.»', 'Disponível em')],
    },
    10: { trocar: [['SILVA JR.', 'Segundo os autores', '§F SILVA JR., M. G. Movidas pela dúvida. Minas faz Ciências, n. 52, dez.-fev. 2013 (adaptado).\n\n']] },
    12: { enunciado: 'Papos\n\n— Me disseram...\n— Disseram-me.\n— Hein?\n— O correto é “disseram-me”. Não “me disseram”.\n— Eu falo como quero. E te digo mais... Ou é “digo-te”?\n— O quê?\n— Digo-te que você...\n— O “te” e o “você” não combinam.\n— Lhe digo?\n— Também não. O que você ia me dizer?\n— Que você está sendo grosseiro, pedante e chato. [...]\n— Dispenso as suas correções. Vê se esquece-me. Falo como bem entender. Mais uma correção e eu...\n— O quê?\n— O mato.\n— Que mato?\n— Mato-o. Mato-lhe. Mato você. Matar-lhe-ei-te. Ouviu bem? Pois esqueça-o e para-te. Pronome no lugar certo é elitismo!\n— Se você prefere falar errado...\n— Falo como todo mundo fala. O importante é me entenderem. Ou entenderem-me?\n\n§F VERISSIMO, L. F. Comédias para se ler na escola. Rio de Janeiro: Objetiva, 2001 (adaptado).\n\nNesse texto, o uso da norma-padrão defendido por um dos personagens torna-se inadequado em razão do(a)' },
    15: {
        trocar: [['QUANTO CUSTOU?', '§F Disponível', '']],
        figuras: [f(8, [841, 904, 1560, 1623], 'Imagem de um painel publicitário iluminado: «Quanto custou? Proposta obriga órgão público a divulgar gasto com anúncio na própria peça publicitária. Qual sua opinião?»', 'Disponível em')],
    },
    17: { trocar: [['quer.\n\nE', ' nunca', 'quer. E']] },
    22: { enunciado: emendado(22), trocar: [['à\n\ninformação', ' disponível', 'à informação'], ['garante\n\nacesso', ' de surdos', 'garante acesso']] },
    26: { enunciado: 'Assentamento\n\nZanza daqui\nZanza pra acolá\nFim de feira, periferia afora\nA cidade não mora mais em mim\nFrancisco, Serafim\nVamos embora\n\nVer o capim\nVer o baobá\nVamos ver a campina quando flora\nA piracema, rios contravim\nBinho, Bel, Bia, Quim\nVamos embora\n\nQuando eu morrer\nCansado de guerra\nMorro de bem\nCom a minha terra:\nCana, caqui\nInhame, abóbora\nOnde só vento se semeava outrora\nAmplidão, nação, sertão sem fim\nÓ Manuel, Miguilim\nVamos embora\n\n§F BUARQUE, C. As cidades. Rio de Janeiro: RCA, 1998 (fragmento).\n\nNesse texto, predomina a função poética da linguagem. Entretanto, a função emotiva pode ser identificada no verso:' },
    27: {
        trocar: [['Mulher ao', '§F Disponível', '']],
        figuras: [f(13, [90, 1704, 810, 2053], 'Duas peças lado a lado. Na primeira, sobre a foto de uma mulher ao volante: «Mulher ao volante, perigo constante», com «perigo constante» riscado e substituído por «tem estrada para andar». Na segunda, sobre a foto de um homem com o desenho de uma lágrima: «Os homens não choram», com a palavra «não» riscada.', 'Disponível em')],
    },
    32: {
        trocar: [['MANUAL', '§F Disponível', '']],
        figuras: [f(15, [105, 252, 1548, 968], 'Infográfico «Manual de orientação: o primeiro guia prático da Sociedade Brasileira de Pediatria para ajudar pais e pediatras no desafio de educar nativos digitais. Trabalho de base». Até 2 anos: a criança não deve ser exposta passivamente às telas (TV, tablet, celular etc.), principalmente durante as refeições e até 2 horas antes de dormir. De 2 a 5 anos: o tempo de exposição às telas deve ser limitado a 1 hora por dia; crianças dessa faixa etária devem ser mais protegidas da violência virtual, pois não sabem separar fantasia de realidade. Até 10 anos: devem ter acesso controlado a computadores e dispositivos móveis; crianças de até 10 anos não devem usar TV ou computador no próprio quarto.', 'Disponível em')],
    },
    36: { enunciado: emendado(36), trocar: [['gratuita\n\nde', ' cães', 'gratuita de'], ['na\n\nregião', ' metropolitana', 'na região']] },
    37: { trocar: [['afetar a\n\nsaúde mental Nas', ' várias', 'afetar a saúde mental\n\nNas']] },
    38: {
        enunciado: emendado(38),
        trocar: [['EL GRECO.', '§F Disponível', '§F EL GRECO. Laocoonte. Óleo sobre tela, 1,37cm x 1,72cm. National Gallery of Art, Washington, Estados Unidos, circa 1610-1614.\n\n'], ['sacerdote\n\nLaocoonte', ' sendo', 'sacerdote Laocoonte']],
        figuras: [f(17, [108, 1488, 792, 2032], 'Pintura a óleo: figuras humanas nuas, umas caídas no chão e outras em pé, algumas lutando com serpentes, diante de uma paisagem com uma cidade e um céu nublado.', 'EL GRECO')],
    },
    39: { figuras: [f(17, [1083, 862, 1286, 1381], 'Escultura formada por dez caixas retangulares iguais, presas à parede uma acima da outra, com intervalos regulares.', 'JUDD')] },
    42: { enunciado: '10 de maio\n\nFui na delegacia e falei com o tenente. Que homem amavel! Se eu soubesse que ele era tão amavel, eu teria ido na delegacia na primeira intimação. [...] O tenente interessou-se pela educação dos meus filhos. Disse-me que a favela é um ambiente propenso, que as pessoas tem mais possibilidade de delinquir do que tornar-se util a patria e ao país. Pensei: se ele sabe disto, porque não faz um relatorio e envia para os politicos? O senhor Janio Quadros, o Kubstchek e o Dr. Adhemar de Barros? Agora falar para mim, que sou uma pobre lixeira. Não posso resolver nem as minhas dificuldades.\n\n... O Brasil precisa ser dirigido por uma pessoa que já passou fome. A fome tambem é professora.\n\nQuem passa fome aprende a pensar no próximo, e nas crianças.\n\n§F JESUS, C. M. Quarto de despejo: diário de uma favelada. São Paulo: Ática, 2014.\n\nA partir da intimação recebida pelo filho de 9 anos, a autora faz uma reflexão em que transparece a' },
    44: { figuras: [f(19, [89, 1323, 810, 2071], 'Fotografia de uma instalação em um salão de exposição: um cubo branco no chão e, pintada a partir dele sobre o piso e a parede, uma grande sombra preta com a forma de um banco e de uma roda de bicicleta.', 'SILVEIRA')] },

    // ───────────── Dia 1: Ciências Humanas ─────────────
    49: {
        trocar: [['evapotranspiração', '§F PAZ', '']],
        figuras: [f(21, [842, 229, 1560, 1797], 'Quatro esquemas do destino da água, com percentuais de evapotranspiração, escoamento superficial, infiltração subsuperficial e percolação profunda. Cobertura natural do solo: 40%, 10%, 25% e 25%. Com 10% a 20% de superfície impermeável: 38%, 20%, 21% e 21%. Com 35% a 50%: 35%, 30%, 20% e 15%. Com 75% a 100%: 30%, 55%, 10% e 5%.', 'PAZ')],
    },
    50: { trocar: [['FOOT HARDMAN', 'No texto, há', '§F FOOT HARDMAN, F. Trem fantasma: modernidade na selva. São Paulo: Cia. das Letras, 1988 (adaptado).\n\n']] },
    52: { enunciado: 'Olhar o Brasil e não ver o sertão\nÉ como negar o queijo com a faca na mão\nEsse gigante em movimento\nMovido a tijolo e cimento\nPrecisa de arroz com feijão\nQue tenha comida na mesa\nQue agradeça sempre a grandeza\nDe cada pedaço de pão\nAgradeça a Clemente\nQue leva a semente\nEm seu embornal\nZezé e o penoso balé\nDe pisar no cacau\nMaria que amanhece o dia\nLá no milharal\n\n§F VANDER LEE. Do Brasil. In: Pensei que fosse o céu: ao vivo. Rio de Janeiro: Indie Records, 2006 (fragmento).\n\nA letra da canção valoriza uma dimensão do espaço rural brasileiro em sua relação com a cidade ao ressaltar sua função de' },
    56: {
        enunciado: emendado(56),
        trocar: [['TÁ', '§F CAZO', '']],
        figuras: [f(23, [855, 298, 1560, 886], 'Charge: entre casas amontoadas, alguém na janela estende um celular preso na ponta de uma vara. Uma fala pergunta «Tá estudando, Júnior?» e a resposta é «Calma, tô tentando achar um sinal de Wi-Fi!».', 'CAZO')],
    },
    62: { trocar: [['Brasil e Argentina fecham', 'A necessidade', '§F Brasil e Argentina fecham acordo para corte de 10% na tarifa do Mercosul. Disponível em: https://oglobo.globo.com. Acesso em: 8 out. 2021 (adaptado).\n\n']] },
    65: {
        trocar: [['TENSÃO MORTE', '§F Disponível', '']],
        figuras: [f(25, [851, 1158, 1550, 1890], 'Ilustração de uma espiral que sobe repetindo, em ciclos cada vez mais curtos, os pontos «lua de mel», «tensão» e «agressão», e termina no alto em uma cruz com a palavra «morte». Legenda. Lua de mel: carinho, paixão, presentes, promessas, reconciliação, liberdade. Tensão: insulto, humilhação, intimidação, gritos, ameaça, controle, isolamento, medo, conflitos, descumprimento de promessa. Agressão: empurrão, beliscão, puxão de cabelo, sufocamento, arremesso de objetos, tapa, chute, espancamento.', 'Disponível em')],
    },
    68: {
        enunciado: emendado(68),
        trocar: [['Alta densidade', '§F CECEÑA', '']],
        figuras: [f(26, [868, 576, 1518, 1109], 'Mapa-múndi com áreas de petróleo e gás (manchas cinza), áreas de alta densidade e variedade germoplásmica (círculos, no norte da América do Sul, na África, no sudeste da Ásia e na Oceania) e a linha tracejada da «brecha» crítica do «Novo Mapa do Pentágono».', 'CECEÑA')],
    },
    70: {
        enunciado: 'TEXTO I\n\nInterseccionalidade: intercruzamento de desigualdades que gera padrões complexos de discriminação.\n\nTEXTO II\n\n§F Disponível em: www.agenciadenoticias.ibge.gov.br. Acesso em: 2 dez. 2018.\n\nConsiderando o conceito apresentado no Texto I e os dados apresentados no Texto II, no Brasil, são fatores que intensificam o fenômeno da discriminação:',
        figuras: [f(27, [89, 413, 810, 952], 'Gráfico de barras «Proporção de pessoas abaixo da linha de pobreza por arranjo domiciliar no Brasil, 2017». Mulher sem cônjuge e com filho(s) até 14 anos: 56,9% (preta ou parda: 64,4%; branca: 41,5%). Casal com filho(s): 30,4%. Outros: 21,0%. Unipessoal: 11,6%. Casal sem filho: 10,0%.', 'Disponível em')],
    },
    74: {
        trocar: [['RADIAÇÃO SOLAR', '§F PEREIRA', '']],
        figuras: [f(28, [108, 244, 792, 1023], 'Mapa do Brasil «Radiação solar global horizontal, média anual», em tons de cinza, com escala de 3,15 a 6,65 kWh/m²: os tons mais claros (valores mais altos) aparecem no interior do Nordeste e os mais escuros no litoral do Sul.', 'PEREIRA')],
    },
    75: { trocar: [['Rios amazônicos', 'Pelo descrito', '§F Rios amazônicos influenciam no agro e em reservatórios do Sudeste. Disponível em: www.uol.com.br. Acesso em: 14 out. 2021.\n\n']] },
    78: {
        trocar: [['Airlines\n\nantes', ' da queda', 'Airlines antes'], ['Último contato', '§F Disponível', '']],
        figuras: [f(29, [89, 312, 810, 758], 'Mapa do oceano Índico: o voo sai de Kuala Lumpur, na Malásia, com o último contato a nordeste; uma linha tracejada marca o possível trajeto até o local onde os destroços foram avistados, ao sul, a 2 500 km de Perth, na Austrália.', 'Disponível em')],
    },
    81: { trocar: [['BRASIL apud', 'Com base', '§F BRASIL apud CARONE, E. A Terceira República (1937-1945). São Paulo: Difel, 1982 (adaptado).\n\n']] },
    82: {
        enunciado: emendado(82),
        trocar: [['70°W 60°W 50°W', 'Geoestatísticas', ''], ['Geoestatísticas', 'O mapa', '§F Geoestatísticas de recursos naturais da Amazônia Legal. Rio de Janeiro: IBGE, 2011 (adaptado).\n\n']],
        figuras: [f(30, [90, 283, 812, 902], 'Mapa da Amazônia Legal com as áreas de rochas ígneas destacadas em cinza, concentradas no norte (Roraima, norte do Amazonas e do Pará, Amapá), no sul do Pará, em Rondônia e no norte de Mato Grosso.', 'Geoestatísticas')],
    },
    84: { enunciado: emendado(84) },
    85: { enunciado: emendado(85) },
    86: { trocar: [['SIMPLÍCIO', 'O texto propõe', '§F SIMPLÍCIO. Física, 25, 21. In: Os pré-socráticos. São Paulo: Nova Cultural, 1996.\n\n']] },

    // ───────────── Dia 2: Ciências da Natureza ─────────────
    91: {
        trocar: [['(S2O 2− 8 )', ', que', '(S₂O₈²⁻)'], ['•SO4−', ' por', '•SO₄⁻'], ['A MONITORAMENTO', '§F BERTAGI', '']],
        figuras: [f(2, [90, 776, 808, 1257], 'Esquema da remediação: um caminhão injeta S₂O₈²⁻ no solo; na água subterrânea, o Fe(III) converte S₂O₈²⁻ no radical •SO₄⁻. O TCE (tricloroeteno), vindo do vazamento (DNAPL), se solubiliza e é transformado, em sequência, em ácido dicloroacético, ácido oxálico, ácido fórmico e, por fim, em H₂O, CO₂ e Cl⁻, sempre com a ação do radical. Há um ponto de monitoramento na superfície.', 'BERTAGI')],
    },
    93: {
        trocar: [['1 500', '\n\n§F', '1 500 W/m² e que a eficiência dos painéis é de 20%.']],
        alternativas: ['1 000 000 m²', '500 000 m²', '250 000 m²', '100 000 m²', '20 000 m²'],
    },
    94: {
        enunciado: emendado(94),
        trocar: [['descarte.\nO', ' quadro', 'descarte. O'], ['Substância Incompatibilidade', 'Considere que', '']],
        figuras: [f(2, [840, 1233, 1561, 1618], 'Quadro (substância; incompatibilidade; riscos associados). Ácidos minerais fortes concentrados; bases fortes, cianetos, hipoclorito de sódio; reação enérgica, explosão, produção de oxidante forte e produto tóxico. Ácido nítrico concentrado; matéria orgânica; reação enérgica, explosão e produto tóxico.', 'Considere que')],
    },
    95: {
        trocar: [['i S', 'Considerando apenas', ''], ['C serão', null, 'C serão']],
        figuras: [f(3, [485, 384, 1166, 723], 'Um fio vertical com corrente i para cima atravessa um plano horizontal; em um círculo tracejado em torno do fio estão os pontos A (atrás, à esquerda), B (à frente, à esquerda) e C (à frente, à direita). Ao lado, o desenho de uma bússola, com a ponta escura indicando o norte (N) e a clara, o sul (S).', 'Considerando apenas')],
        alternativas_figura: [
            f(3, [133, 836, 560, 1194], 'Esquema A: o fio, o plano e três bússolas nos pontos A, B e C, na orientação da alternativa A.'),
            f(3, [133, 1264, 560, 1621], 'Esquema B: o fio, o plano e três bússolas nos pontos A, B e C, na orientação da alternativa B.'),
            f(3, [133, 1701, 560, 2058], 'Esquema C: o fio, o plano e três bússolas nos pontos A, B e C, na orientação da alternativa C.'),
            f(3, [867, 833, 1294, 1190], 'Esquema D: o fio, o plano e três bússolas nos pontos A, B e C, na orientação da alternativa D.'),
            f(3, [867, 1264, 1294, 1620], 'Esquema E: o fio, o plano e três bússolas nos pontos A, B e C, na orientação da alternativa E.'),
        ],
    },
    96: {
        trocar: [['Corrente elétrica Dano físico', 'A corrente elétrica que', ''], ['pelo acidente?', null, 'pelo acidente?']],
        figuras: [f(4, [92, 318, 808, 622], 'Quadro (corrente elétrica; dano físico). Até 10 mA: dor e contração muscular. De 10 mA até 20 mA: aumento das contrações musculares. De 20 mA até 100 mA: parada respiratória. De 100 mA até 3 A: fibrilação ventricular. Acima de 3 A: parada cardíaca e queimaduras.', 'A corrente elétrica que')],
        alternativas_figura: [
            f(4, [140, 1175, 705, 1272], 'Duas baterias lado a lado entre os pontos A e B. Ligação: A no polo positivo da primeira; polo negativo da primeira no positivo da segunda; polo negativo da segunda em B.'),
            f(4, [140, 1343, 705, 1440], 'Duas baterias lado a lado entre os pontos A e B. Ligação: A no polo positivo da primeira; polo negativo da primeira no negativo da segunda; polo positivo da segunda em B.'),
            f(4, [140, 1496, 705, 1628], 'Duas baterias lado a lado entre os pontos A e B. Ligação: A no polo negativo da primeira; polo positivo da primeira no positivo da segunda, que vai a B; polo negativo da primeira no negativo da segunda.'),
            f(4, [140, 1693, 705, 1790], 'Duas baterias lado a lado entre os pontos A e B. Ligação: A no polo negativo da primeira; polo positivo da primeira no positivo da segunda; polo negativo da segunda em B.'),
            f(4, [140, 1849, 525, 2078], 'Duas baterias uma sobre a outra entre os pontos A e B. Ligação: A no polo positivo da de cima e no negativo da de baixo; B no polo negativo da de cima e no positivo da de baixo.'),
        ],
    },
    101: {
        trocar: [['Amostra de cana', 'Pretende-se', '']],
        figuras: [f(5, [842, 556, 1558, 866], 'Quadro das amostras de cana-de-açúcar (concentração inicial de sacarose em g L⁻¹; concentração de microrganismos em mg L⁻¹). RB72: 13,0 e 0,7. RB84: 18,0 e 0,8. RB92: 16,0 e 0,6. SP79: 14,0 e 0,5. SP80: 17,0 e 0,9.', 'Pretende-se')],
    },
    103: {
        enunciado: 'Tribologia é o estudo da interação entre duas superfícies em contato, como desgaste e atrito, sendo de extrema importância na avaliação de diferentes produtos e de bens de consumo em geral. Para testar a conformidade de uma muleta, realiza-se um ensaio tribológico, pressionando-a verticalmente contra o piso com uma força F, conforme ilustra a imagem, em que CM representa o centro de massa da muleta.\n\nMantendo-se a força F paralela à muleta, varia-se lentamente o ângulo entre a muleta e a vertical, até o máximo ângulo imediatamente anterior ao de escorregamento, denominado ângulo crítico. Esse ângulo também pode ser calculado a partir da identificação dos pontos de aplicação, da direção e do sentido das forças peso (P), normal (N) e de atrito estático (fₑ).\n\nO esquema que representa corretamente todas as forças que atuam sobre a muleta quando ela atinge o ângulo crítico é:',
        figuras: [f(6, [190, 588, 700, 1102], 'Muleta na vertical, apoiada no piso, com o centro de massa (CM) no meio e a força F aplicada de cima para baixo na extremidade superior.', 'Mantendo-se')],
        alternativas_figura: [
            f(6, [155, 1543, 612, 2025], 'Muleta inclinada. F vertical para baixo no topo; N para cima, fe para a direita e P para baixo, todas no apoio.'),
            f(6, [905, 215, 1362, 646], 'Muleta inclinada. F vertical para baixo no topo; N para cima e P para baixo no CM; fe para a esquerda no apoio.'),
            f(6, [905, 702, 1362, 1158], 'Muleta inclinada. F paralela à muleta no topo; N para cima, fe para a direita e P para baixo, todas no apoio.'),
            f(6, [905, 1206, 1362, 1622], 'Muleta inclinada. F paralela à muleta no topo; N para cima e P para baixo no CM; fe para a esquerda no apoio.'),
            f(6, [905, 1678, 1362, 2093], 'Muleta inclinada. F paralela à muleta no topo; N para cima e fe para a direita no apoio; P para baixo no CM.'),
        ],
    },
    104: { enunciado: emendado(104) },
    106: {
        enunciado: 'A penicilamina é um medicamento de uso oral utilizado no tratamento de várias doenças. Esse composto é excretado na urina, cujo pH se situa entre 5 e 7. A penicilamina, cuja fórmula estrutural plana está apresentada, possui três grupos funcionais que podem ser ionizados:\n\n• carboxila: —COOH, cujo pKₐ é igual a 1,8;\n• amino: —NH₂, que pode ser convertido em amínio (—NH₃⁺, cujo pKₐ é igual a 7,9);\n• tiol: —SH, cujo pKₐ é igual a 10,5.\n\nSabe-se que pKₐ = −log Kₐ.\n\nQual estrutura derivada da penicilamina é predominantemente encontrada na urina?',
        figuras: [f(7, [1055, 668, 1355, 860], 'Fórmula estrutural plana da penicilamina: HS—C(CH₃)₂—CH(NH₂)—COOH.', 'Qual estrutura')],
        alternativas_figura: [
            f(7, [892, 1018, 1232, 1170], 'Fórmula estrutural: ⁻S—C(CH₃)₂—CH(NH₂)—COO⁻.'),
            f(7, [892, 1251, 1232, 1402], 'Fórmula estrutural: ⁻S—C(CH₃)₂—CH(NH₂)—COOH.'),
            f(7, [892, 1484, 1232, 1636], 'Fórmula estrutural: HS—C(CH₃)₂—CH(NH₃⁺)—COO⁻.'),
            f(7, [892, 1718, 1232, 1870], 'Fórmula estrutural: ⁻S—C(CH₃)₂—CH(NH₃⁺)—COOH.'),
            f(7, [892, 1935, 1232, 2087], 'Fórmula estrutural: HS—C(CH₃)₂—CH(NH₃⁺)—COOH.'),
        ],
    },
    107: {
        enunciado: 'A biomassa celulósica pode ser utilizada para a produção de etanol de segunda geração. Entretanto, é necessário que os polissacarídeos sejam convertidos em mono e dissacarídeos, processo que pode ser conduzido em meio ácido, conforme mostra o esquema:\n\n§F OGEDA, T. L.; PETRI, D. F. S. [...] Química Nova, n. 7, 2010 (adaptado).\n\nNessa conversão de polissacarídeos, a função do íon H⁺ é',
        figuras: [f(8, [275, 338, 1380, 1196], 'Mecanismo da hidrólise ácida: o oxigênio que liga duas unidades de açúcar recebe um H⁺; a ligação se rompe e libera uma das unidades, deixando a outra com carga positiva; a água se liga a ela e, ao perder um H⁺, forma a segunda unidade de açúcar. O H⁺ reaparece no final.', 'OGEDA')],
    },
    108: {
        enunciado: 'O ácido tartárico é o principal ácido do vinho e está diretamente relacionado com sua qualidade. Na avaliação de um vinho branco em produção, uma analista neutralizou uma alíquota de 25,0 mL do vinho com NaOH a 0,10 mol L⁻¹, consumindo um volume igual a 8,0 mL dessa base. A reação para esse processo de titulação é representada pela equação química:\n\nA concentração de ácido tartárico no vinho analisado é mais próxima de:',
        figuras: [f(8, [252, 1652, 1386, 1896], 'Equação: ácido tartárico (HOOC—CHOH—CHOH—COOH; massa molar 150 g mol⁻¹) + 2 NaOH → tartarato de sódio (NaOOC—CHOH—CHOH—COONa) + 2 H₂O.', 'A concentração')],
        alternativas: ['1,8 g L⁻¹', '2,4 g L⁻¹', '3,6 g L⁻¹', '4,8 g L⁻¹', '9,6 g L⁻¹'],
    },
    109: {
        enunciado: emendado(109),
        trocar: [['Tempo (dia)', 'Após o período', '']],
        figuras: [f(9, [165, 493, 736, 865], 'Quadro (tempo em dias; massa residual de ¹³¹I em µg): 0: 12,0. 2: 10,1. 4: 8,5. 5: 7,8. 6: 7,2. 8: 6,0. 14: 3,6.', 'Após o período')],
    },
    110: { enunciado: emendado(110) },
    111: {
        enunciado: 'O eixo de rotação da Terra apresenta uma inclinação em relação ao plano de sua órbita em torno do Sol, interferindo na duração do dia e da noite ao longo do ano.\n\nUma pessoa instala em sua residência uma placa fotovoltaica, que transforma energia solar em elétrica. Ela monitora a energia total produzida por essa placa em 4 dias do ano, ensolarados e sem nuvens, e lança os resultados no gráfico.\n\n§F Disponível em: www.fisica.ufpr.br. Acesso em: 27 maio 2022 (adaptado).\n\nPróximo a que região se situa a residência onde as placas foram instaladas?',
        figuras: [
            f(9, [840, 690, 1561, 1205], 'Terra em 21 de dezembro: os raios do Sol chegam pela esquerda; metade está no dia e metade na noite; o eixo é inclinado, com o Polo Norte voltado para longe do Sol. Estão marcados os círculos polares, os trópicos e o Equador; a incidência direta ao meio-dia é no Trópico de Capricórnio.', 'Uma pessoa instala'),
            f(9, [842, 1398, 1556, 1826], 'Gráfico de barras da energia produzida por dia: 10/01 é a maior; 10/04 e 10/10 são intermediárias e próximas; 10/07 é a menor.', 'fisica.ufpr'),
        ],
    },
    112: { trocar: [['igual a 10', ' e despreza', 'igual a 10 m/s²'], ['dissipativas. s', '\n\nQual', 'dissipativas.']] },
    113: { trocar: [['4 Fe (s)', '\n\nUma forma', '4 Fe (s) + 2 H₂O (l) + 3 O₂ (g) → 2 Fe₂O₃·H₂O (s)'], ['ZrO2', ') e', 'ZrO₂'], ['Al2O3', ') sobre', 'Al₂O₃']] },
    114: { enunciado: emendado(114) },
    115: {
        enunciado: emendado(115),
        trocar: [['Água §', '§F ROMERO', '']],
        figuras: [f(10, [878, 1554, 1522, 1724], 'Quadro (densidade em kg/m³; calor específico em J/(g °C)). Água: 1 000 e 4,2. Concreto: 2 500 e 0,8.', 'ROMERO')],
    },
    116: {
        trocar: [['§L· Morno', 'Utiliza-se', ''], ['calor específico de', '\n\nO disjuntor', 'calor específico de 4,2 J/(g °C) e densidade de 1 000 g/L.']],
        figuras: [f(11, [90, 387, 810, 706], 'Quadro da variação de temperatura ΔT (°C) por vazão (L/min). Vazão 3: morno 10, quente 20, superquente 30. Vazão 6: morno 5, quente 10, superquente 15.', 'Utiliza-se')],
        alternativas: [null, null, null, null, '5 A'],
    },
    117: {
        trocar: [['CaCO3', ') a uma', 'CaCO₃'], ['Gás\n\n', 'O gás obtido', '']],
        figuras: [f(11, [128, 1585, 742, 1886], 'Um frasco com ácido e um pedaço de mármore, tampado, ligado por uma mangueira a um béquer com líquido, onde saem bolhas de gás.', 'O gás obtido')],
        alternativas: ['H₂', 'O₂', 'CO₂', 'CO', 'Cl₂'],
    },
    118: {
        trocar: [['6\n\nConcentração', '§F HAYES', '']],
        figuras: [f(11, [893, 628, 1502, 1352], 'Gráfico de barras da concentração do hormônio (ng mL⁻¹): machos controle, cerca de 4,0; machos expostos à atrazina, cerca de 0,45; fêmeas controle, cerca de 0,55.', 'HAYES')],
    },
    120: {
        trocar: [['Resultado\n\nEnsaio', 'Os diferentes resultados', '']],
        figuras: [f(12, [320, 804, 1330, 1181], 'Quadro (ensaio; temperatura em °C; decomposição de H₂O₂ em 10⁻¹² mol/min): 1: 10 e 8,0. 2: 15 e 10,5. 3: 20 e 9,5. 4: 25 e 5,0. 5: 30 e 3,6. 6: 35 e 3,1.', 'Os diferentes resultados')],
    },
    121: {
        trocar: [['Antimicrobiano Ação', 'Qual dos', '']],
        figuras: [f(12, [90, 1598, 1561, 1869], 'Quadro (antimicrobiano; ação; efeito). 1: une-se aos ribossomos; impede a síntese proteica. 2: une-se aos microtúbulos; impede a segregação das cromátides. 3: une-se aos fosfolipídeos da membrana plasmática; reduz a permeabilidade da membrana plasmática. 4: interfere na síntese de timina; inibe a síntese de DNA. 5: interfere na síntese de uracila; impede a síntese de RNA.', 'Qual dos')],
    },
    125: {
        enunciado: 'Na figura está representado o mosaicismo em função da inativação aleatória de um dos cromossomos X, que ocorre em todas as mulheres sem alterações patológicas.\n\nEntre mulheres heterozigotas para doenças determinadas por genes recessivos ligados ao sexo, essa inativação tem como consequência a ocorrência de',
        figuras: [f(13, [842, 1160, 1557, 1810], 'Esquema: o gameta masculino (22+X) e o feminino (22+X) formam o zigoto (44+XX), que origina a blástula (44+XX) com dois tipos de células misturadas. No corpo da mulher, amostras de diferentes regiões mostram ora células com o cromossomo X paterno inativado (escuras), ora com o X materno inativado (claras).', 'Entre mulheres')],
    },
    128: {
        enunciado: emendado(128),
        trocar: [['§J·', 'Nesse teste', '']],
        figuras: [f(14, [90, 1871, 810, 2101], 'Quadro (rota; d.d.p. em J/(carro·m); corrente em carro/s). Rota 1: 510 e 4. Rota 2: 608 e 4. Rota 3: 575 e 3.', 'Nesse teste')],
    },
    129: {
        enunciado: 'O esquema representa o ciclo do nitrogênio:\n\nA chuva ácida interfere no ciclo do nitrogênio, principalmente, por proporcionar uma diminuição do pH do solo e da atmosfera, alterando a concentração dos compostos presentes nesse ciclo.\n\n§F Disponível em: http://scienceprojectideasforkids.com. Acesso em: 6 ago. 2012 (adaptado).\n\nEm um solo de menor pH, será favorecida a formação de:',
        figuras: [f(14, [841, 547, 1561, 1076], 'Ciclo do nitrogênio: bactérias fixadoras de N₂ (no solo e nos nódulos de raízes de leguminosas); plantas, animais e decompositores (fungos e bactérias); amonificação, formando amônia (NH₃) e amônio (NH₄⁺); bactérias nitrificantes formando nitritos (NO₂⁻) e depois nitratos (NO₃⁻), assimilados pelas plantas; bactérias desnitrificantes devolvendo o nitrogênio à atmosfera.', 'A chuva ácida')],
        alternativas: ['N₂', 'NH₃', 'NH₄⁺', 'NO₂⁻', 'NO₃⁻'],
    },
    131: {
        trocar: [['O H O', '§F SOLOMONS', '']],
        figuras: [f(15, [228, 475, 1412, 1221], 'Fórmulas estruturais de seis substâncias: benzaldeído (óleo de amêndoas), salicilato de metila (óleo de gaultéria), anetol (óleo de anis), vanilina (óleo de baunilha), eugenol (óleo de cravos) e cinamaldeído (óleo de canela).', 'SOLOMONS')],
    },
    134: {
        enunciado: 'O sinal sonoro oriundo da queda de um grande bloco de gelo de uma geleira é detectado por dois dispositivos situados em um barco, sendo que o detector A está imerso em água e o B, na proa da embarcação. Sabe-se que a velocidade do som na água é de 1 540 m/s e no ar é de 340 m/s.\n\nOs gráficos indicam, em tempo real, o sinal sonoro detectado pelos dois dispositivos, os quais foram ligados simultaneamente em um instante anterior à queda do bloco de gelo. Ao comparar pontos correspondentes desse sinal em cada dispositivo, é possível obter informações sobre a onda sonora.\n\nA distância L, em metro, entre o barco e a geleira é mais próxima de',
        figuras: [
            f(16, [90, 1384, 811, 1646], 'Um barco com o detector B na proa e o detector A submerso, a uma distância horizontal L de uma geleira de onde cai um bloco de gelo.', 'Os gráficos indicam'),
            f(16, [88, 1874, 811, 2123], 'Dois gráficos de sinal por tempo (s), com marcas em 208, 220, 232 e 244: o mesmo pulso aparece o primeiro pico alto está em 214 s no gráfico A e em 226 s no gráfico B.', 'A distância L'),
        ],
    },
    135: { figuras: [f(16, [842, 1012, 1562, 1546], 'Duas fotografias: uma garrafa PET com água, brilhando, fixada no teto; e um homem sentado em um cômodo com várias dessas garrafas iluminando o ambiente pelo telhado.', 'ZOBEL')] },

    // ───────────── Dia 2: Matemática ─────────────
    136: {
        enunciado: 'Uma máquina em operação tem sua temperatura T monitorada por meio de um registro gráfico, ao longo do tempo t. Essa máquina possui um pistão cuja velocidade V varia com a temperatura T da máquina, de acordo com a expressão V = T² − 4. Após a máquina funcionar durante o intervalo de tempo de 10 horas, o seu operador analisa o registro gráfico, apresentado na figura, para avaliar a necessidade de eventuais ajustes, sabendo que a máquina apresenta falhas de funcionamento quando a velocidade do pistão se anula.\n\nQuantas vezes a velocidade do pistão se anulou durante as 10 horas de funcionamento?',
        figuras: [f(17, [90, 650, 810, 1020], 'Gráfico da temperatura T (°C) pelo tempo t (h), de 0 a 10: começa em 3, sobe até 4, desce cruzando 2 e 0 até −2; oscila três vezes até o mínimo −2, chegando perto de 0 (um pouco abaixo) entre elas; volta a subir, cruza 0 e 2, chega a cerca de 3,4 e termina perto de 3.', 'Quantas vezes')],
    },
    137: {
        trocar: [['é sempre 1', null, 'é sempre 1/2.\n\nQual é a probabilidade de o time campeão ser aquele que venceu a primeira partida da World Series?']],
        alternativas: ['35/64', '40/64', '42/64', '44/64', '52/64'],
    },
    138: {
        enunciado: emendado(138),
        trocar: [['9\n\n8', 'Qual é a mediana', '']],
        figuras: [f(17, [842, 434, 1561, 981], 'Gráfico de barras de receitas e despesas por mês, em milhão de reais (receita; despesa). Jan.: 6; 3. Fev.: 4; 5. Mar.: 3; 2. Abr.: 5; 6. Maio: 6; 1. Jun.: 5; 2. Jul.: 6; 4. Ago.: 2; 4. Set.: 7; 3. Out.: 2; 4. Nov.: 8; 7. Dez.: 6; 2.', 'Qual é a mediana')],
    },
    141: {
        enunciado: 'Em um jogo de bingo, as cartelas contêm 16 quadrículas dispostas em linhas e colunas. Cada quadrícula tem impresso um número, dentre os inteiros de 1 a 50, sem repetição de número. Na primeira rodada, um número é sorteado, aleatoriamente, dentre os 50 possíveis. Em todas as rodadas, o número sorteado é descartado e não participa dos sorteios das rodadas seguintes. Caso o jogador tenha em sua cartela o número sorteado, ele o assinala na cartela. Ganha o jogador que primeiro conseguir preencher quatro quadrículas que formam uma linha, uma coluna ou uma diagonal, conforme os tipos de situações ilustradas na Figura 1.\n\nO jogo inicia e, nas quatro primeiras rodadas, foram sorteados os seguintes números: 03, 27, 07 e 48. Ao final da quarta rodada, somente Pedro possuía uma cartela que continha esses quatro números sorteados, sendo que todos os demais jogadores conseguiram assinalar, no máximo, um desses números em suas cartelas. Observe na Figura 2 o cartão de Pedro após as quatro primeiras rodadas.\n\nA probabilidade de Pedro ganhar o jogo em uma das duas próximas rodadas é',
        figuras: [
            f(18, [862, 670, 1546, 949], 'Figura 1: três cartelas 4 × 4 com quatro marcas: preenchimento em linha, em coluna e em diagonal.', 'O jogo inicia'),
            f(18, [1070, 1258, 1308, 1523], 'Figura 2: cartela de Pedro, por linhas: 03, 48, 12, 27; 49, 11, 22, 05; 29, 50, 19, 45; 33, 23, 38, 07. Estão marcados 03, 48, 27 e 07.', 'A probabilidade'),
        ],
        alternativas: ['1/46 + 1/45', '1/46 + 2/(46 × 45)', '1/46 + 8/(46 × 45)', '1/46 + 43/(46 × 45)', '1/46 + 49/(46 × 45)'],
    },
    143: {
        enunciado: 'Dentre as diversas planificações possíveis para o cubo, uma delas é a que se encontra apresentada na Figura 1.\n\nEm um cubo, foram pintados, em três de suas faces, quadrados de cor cinza escura, que ocupam um quarto dessas faces, tendo esses três quadrados um vértice em comum, conforme ilustrado na Figura 2.\n\nA planificação do cubo da Figura 2, conforme o tipo de planificação apresentada na Figura 1, é',
        figuras: [
            f(19, [270, 1152, 628, 1478], 'Figura 1: planificação do cubo em escada, com três pares de quadrados, cada par deslocado um quadrado para a direita em relação ao de cima.', 'Em um cubo'),
            f(19, [288, 1715, 610, 2074], 'Figura 2: cubo transparente com três quadrados cinza escuros, um em cada uma de três faces, que se encontram em um vértice de trás, no alto, à direita.', 'A planificação do cubo'),
        ],
        alternativas_figura: [
            f(19, [901, 276, 1129, 446], 'Planificação A, com os quadrados cinza nas posições da alternativa A.'),
            f(19, [901, 459, 1129, 629], 'Planificação B, com os quadrados cinza nas posições da alternativa B.'),
            f(19, [901, 642, 1129, 813], 'Planificação C, com os quadrados cinza nas posições da alternativa C.'),
            f(19, [901, 827, 1129, 997], 'Planificação D, com os quadrados cinza nas posições da alternativa D.'),
            f(19, [901, 1010, 1129, 1181], 'Planificação E, com os quadrados cinza nas posições da alternativa E.'),
        ],
    },
    144: { enunciado: 'Cada número que identifica uma agência bancária tem quatro dígitos: N₁, N₂, N₃, N₄ mais um dígito verificador N₅.\n\nN₁ N₂ N₃ N₄ − N₅\n\nTodos esses dígitos são números naturais pertencentes ao conjunto {0, 1, 2, 3, 4, 5, 6, 7, 8, 9}. Para a determinação de N₅, primeiramente multiplica-se ordenadamente os quatro primeiros dígitos do número da agência por 5, 4, 3 e 2, respectivamente, somam-se os resultados e obtém-se S = 5 N₁ + 4 N₂ + 3 N₃ + 2 N₄.\n\nPosteriormente, encontra-se o resto da divisão de S por 11, denotando por R esse resto. Dessa forma, N₅ é a diferença 11 − R.\n\nConsidere o número de uma agência bancária cujos quatro primeiros dígitos são 0100.\n\nQual é o dígito verificador N₅ dessa agência bancária?' },
    147: { enunciado: 'Uma equipe de marketing digital foi contratada para aumentar as vendas de um produto ofertado em um site de comércio eletrônico. Para isso, elaborou um anúncio que, quando o cliente clica sobre ele, é direcionado para a página de vendas do produto. Esse anúncio foi divulgado em duas redes sociais, A e B, e foram obtidos os seguintes resultados:\n\n• rede social A: o anúncio foi visualizado por 3 000 pessoas; 10% delas clicaram sobre o anúncio e foram redirecionadas para o site; 3% das que clicaram sobre o anúncio compraram o produto. O investimento feito para a publicação do anúncio nessa rede foi de R$ 100,00;\n• rede social B: o anúncio foi visualizado por 1 000 pessoas; 30% delas clicaram sobre o anúncio e foram redirecionadas para o site; 2% das que clicaram sobre o anúncio compraram o produto. O investimento feito para a publicação do anúncio nessa rede foi de R$ 200,00.\n\nPor experiência, o pessoal da equipe de marketing considera que a quantidade de novas pessoas que verão o anúncio é diretamente proporcional ao investimento realizado, e que a quantidade de pessoas que comprarão o produto também se manterá proporcional à quantidade de pessoas que clicarão sobre o anúncio.\n\nO responsável pelo produto decidiu, então, investir mais R$ 300,00 em cada uma das duas redes sociais para a divulgação desse anúncio e obteve, de fato, o aumento proporcional esperado na quantidade de clientes que compraram esse produto. Para classificar o aumento obtido na quantidade (Q) de compradores desse produto, em consequência dessa segunda divulgação, em relação aos resultados observados na primeira divulgação, o responsável pelo produto adotou o seguinte critério:\n\n• Q ≤ 60%: não satisfatório;\n• 60% < Q ≤ 100%: regular;\n• 100% < Q ≤ 150%: bom;\n• 150% < Q ≤ 190%: muito bom;\n• 190% < Q ≤ 200%: excelente.\n\nO aumento na quantidade de compradores, em consequência dessa segunda divulgação, em relação ao que foi registrado com a primeira divulgação, foi classificado como' },
    148: {
        trocar: [['R 2 ⋅ T 4', ', em que', 'R² ⋅ T⁴'], ['LE e LF', ' suas', 'L_E e L_F']],
        alternativas: ['L_E = L_F / 2', 'L_E = L_F / 4', 'L_E = L_F', 'L_E = 4L_F', 'L_E = 8L_F'],
    },
    149: {
        enunciado: emendado(149),
        trocar: [['Número de crianças', 'O número que representa', '']],
        figuras: [f(21, [88, 1389, 810, 1738], 'Quadro (número de crianças por família; frequência): 0: 100. 1: 400. 2: 200. 3: 150. 4: 100. 5: 50.', 'O número que representa a mediana da quantidade de crianças por família nessa')],
    },
    150: {
        enunciado: 'Em jogos de voleibol, um saque é invalidado se a bola atingir o teto do ginásio onde ocorre o jogo. Um jogador de uma equipe tem um saque que atinge uma grande altura. Seu recorde foi quando a batida do saque se iniciou a uma altura de 1,5 m do piso da quadra, e a trajetória da bola foi descrita pela parábola y = −x²/6 − 7x/3 + 12, em que y representa a altura da bola em relação ao eixo x (das abscissas) que está localizado a 1,5 m do piso da quadra, como representado na figura. Suponha que em todas as partidas algum saque desse jogador atinja a mesma altura do seu recorde.\n\nA equipe desse jogador participou de um torneio de voleibol no qual jogou cinco partidas, cada uma delas em um ginásio diferente. As alturas dos tetos desses ginásios, em relação aos pisos das quadras, são:\n\n• ginásio I: 17 m;\n• ginásio II: 18 m;\n• ginásio III: 19 m;\n• ginásio IV: 21 m;\n• ginásio V: 40 m.\n\nO saque desse atleta foi invalidado',
        figuras: [f(21, [842, 688, 1546, 1150], 'Quadra de vôlei com a rede no meio, o sacador à esquerda e a trajetória parabólica tracejada da bola; o eixo x está a 1,5 m acima do piso e o eixo y passa pela rede.', 'A equipe desse jogador')],
    },
    152: {
        enunciado: 'Em uma sala de cinema, para garantir que os espectadores vejam toda a imagem projetada na tela, a disposição das poltronas deve obedecer à norma técnica da Associação Brasileira de Normas Técnicas (ABNT), que faz as seguintes indicações:\n\n• Distância mínima (Dmín) entre a tela de projeção e o encosto da poltrona da primeira fileira deve ser de, pelo menos, 60% da largura (L) da tela.\n• Distância máxima (Dmáx) entre a tela de projeção e o encosto da poltrona da última fileira deve ser o dobro da largura (L) da tela, sendo aceitável uma distância de até 2,9 vezes a largura (L) da tela.\n\nPara o espaçamento entre as fileiras de poltronas, é considerada a distância de 1 metro entre os encostos de poltronas em duas fileiras consecutivas.\n\n§F Disponível em: www.ctav.gov.br. Acesso em: 14 nov. 2013.\n\nUma sala de cinema, cuja largura da tela mede 12 m, está montada em conformidade com as normas da ABNT e tem suas dimensões especificadas na figura.\n\nPretende-se ampliar essa sala, mantendo-se na mesma posição a tela e todas as poltronas já instaladas, ampliando-se ao máximo a sala para os fundos (área de instalação de novas poltronas), respeitando-se o limite aceitável da norma da ABNT. A intenção é aumentar, ao máximo, a quantidade de poltronas da sala, instalando-se novas unidades, iguais às já instaladas.\n\nQuantas fileiras de poltronas a sala comportará após essa ampliação?',
        figuras: [f(22, [108, 1201, 1512, 1753], 'Planta da sala em forma de trapézio, com a tela de largura L: primeira fileira a Dmín = 0,6L; última fileira instalada a Dmáx = 2L; área de instalação de novas poltronas até Daceitável = 2,9L. Ao lado, três fileiras de poltronas separadas por 1 m.', 'Pretende-se ampliar')],
    },
    153: {
        trocar: [['8 cm\n\n10 cm', 'Devido', '']],
        figuras: [f(23, [214, 418, 692, 842], 'Cone circular reto com o vértice para baixo, diâmetro da base de 8 cm e altura de 10 cm.', 'Devido a um aumento')],
    },
    155: {
        enunciado: 'Um prédio, com 9 andares e 8 apartamentos de 2 quartos por andar, está com todos os seus apartamentos à venda. Os apartamentos são identificados por números formados por dois algarismos, sendo que a dezena indica o andar onde se encontra o apartamento, e a unidade, um algarismo de 1 a 8, que diferencia os apartamentos de um mesmo andar. Quanto à incidência de sol nos quartos desses apartamentos, constatam-se as seguintes características, em função de seus números de identificação:\n\n• naqueles que finalizam em 1 ou 2, ambos os quartos recebem sol apenas na parte da manhã;\n• naqueles que finalizam em 3, 4, 5 ou 6, apenas um dos quartos recebe sol na parte da manhã;\n• naqueles que finalizam em 7 ou 8, ambos os quartos recebem sol apenas na parte da tarde.\n\nUma pessoa pretende comprar 2 desses apartamentos em um mesmo andar, mas quer que, em ambos, pelo menos um dos quartos receba sol na parte da manhã.\n\nDe quantas maneiras diferentes essa pessoa poderá escolher 2 desses apartamentos para compra nas condições desejadas?',
        alternativas: ['9 × 6!/(6 − 2)!', '9 × 6!/((6 − 2)! × 2!)', '9 × 4!/((4 − 2)! × 2!)', '9 × 2!/((2 − 2)! × 2!)', '9 × (8!/((8 − 2)! × 2!) − 1)'],
    },
    156: {
        enunciado: 'O professor de artes orientou seus estudantes a realizarem a seguinte sequência de atividades:\n\n• Dobrar uma folha de papel em formato quadrado duas vezes, em sequência, ao longo das linhas tracejadas, conforme ilustrado nas figuras 1 e 2, para obter o papel dobrado, conforme Figura 3.\n\n• Em seguida, no papel dobrado da Figura 3, considerar o ponto R, sobre o segmento OM, sendo M o ponto médio do lado do quadrado original, de modo que OR = 1/4 OM, traçar um arco de circunferência de raio medindo 1/2 OM com centro no ponto R, obtendo a Figura 4. Por último, recortar o papel ao longo do arco de circunferência e excluir a parte que contém o setor circular, obtendo o papel dobrado, conforme Figura 5.\n\nApós desdobrado o papel que restou na Figura 5, a figura plana que os estudantes obterão será',
        figuras: [
            f(24, [172, 388, 1470, 733], 'Figura 1: quadrado com uma diagonal tracejada e uma seta de dobra. Figura 2: o triângulo resultante, com a altura tracejada a partir do ponto O e outra seta de dobra. Figura 3: o triângulo menor, com o vértice O à esquerda.', 'Em seguida'),
            f(24, [498, 970, 1160, 1312], 'Figura 4: o triângulo com o segmento OM, o ponto R próximo de O e um arco tracejado centrado em R. Figura 5: o papel depois de recortado, sem a parte que continha o vértice O.', 'Após desdobrado'),
        ],
        alternativas_figura: [
            f(24, [150, 1415, 453, 1718], 'Quadrado com um furo de quatro lóbulos arredondados, voltados para os cantos.'),
            f(24, [648, 1415, 951, 1718], 'Quadrado com um furo circular.'),
            f(24, [1141, 1415, 1444, 1718], 'Quadrado com um furo de quatro lóbulos arredondados, voltados para os lados.'),
            f(24, [150, 1791, 453, 2094], 'Quadrado com um furo oval, mais largo que alto.'),
            f(24, [648, 1791, 951, 2094], 'Quadrado com um furo formado por dois setores circulares que se tocam no centro, um de cada lado.'),
        ],
    },
    157: { alternativas: ['S(q) = 675 + 12q', 'S(q) = 325 + 12q', 'S(q) = 675 + 7q', 'S(q) = {625 + 5q, se q ≤ 50; 925 + 7q, se q > 50}', 'S(q) = {625 + 5q, se q ≤ 50; 575 + 7q, se q > 50}'] },
    158: { trocar: [['−t 2', ' +', '−t²']] },
    159: {
        enunciado: 'Um atleta iniciou seu treinamento visando as competições de fim de ano. Seu treinamento consiste em cinco tipos diferentes de treinos: treino T₁, treino T₂, treino T₃, treino T₄ e treino T₅. A sequência dos treinamentos deve seguir esta ordem:\n\nA letra R significa repouso. Após completar a sequência de treinamentos, o atleta começa novamente a sequência a partir do treino T₁ e segue a ordem descrita. Após 24 semanas completas de treinamento, se dará o início das competições.\n\nA sequência de treinamentos que o atleta realizará na 24ª semana de treinos é',
        figuras: [f(25, [88, 1715, 1561, 1806], 'Sequência por dia (1º ao 13º): T₁, R, R, T₂, R, R, T₃, R, T₄, R, R, T₅, R.', 'A letra R')],
        alternativas: ['T₃ R T₄ R R T₅ R.', 'R T₃ R T₄ R R T₅.', 'R T₄ R R T₅ R T₁.', 'R R T₅ R T₁ R R.', 'R T₅ R T₁ R R T₂.'],
    },
    160: {
        enunciado: 'Um robô, que tem um ímã em sua base, se desloca sobre a superfície externa de um cubo metálico, ao longo de segmentos de reta cujas extremidades são pontos médios de arestas e centros de faces. Ele inicia seu deslocamento no ponto P, centro da face superior do cubo, segue para o centro da próxima face, converte à esquerda e segue para o centro da face seguinte, converte à direita e continua sua movimentação, sempre alternando entre conversões à esquerda e à direita quando alcança o centro de uma face. O robô só termina sua movimentação quando retorna ao ponto P. A figura apresenta os deslocamentos iniciais desse robô.\n\nA projeção ortogonal do trajeto descrito por esse robô sobre o plano da base, após terminada sua movimentação, visualizada da posição em que se está enxergando esse cubo, é',
        figuras: [f(26, [228, 625, 672, 1068], 'Cubo com o trajeto inicial do robô: sai de P, no centro da face de cima, vai para a direita, desce pela face da direita até o centro dela, segue para trás, passa à face de trás até o centro dela e desce em direção à face de baixo.', 'A projeção ortogonal')],
        alternativas_figura: [
            f(26, [140, 1274, 578, 1368], 'Projeção sobre a base (sombreada), com o trajeto desenhado como na alternativa A: dois quadriláteros em posições opostas.'),
            f(26, [140, 1456, 578, 1550], 'Projeção sobre a base, com o trajeto desenhado como na alternativa B: três quadriláteros.'),
            f(26, [140, 1634, 578, 1730], 'Projeção sobre a base, com o trajeto desenhado como na alternativa C: dois quadriláteros do mesmo lado, um atrás do outro.'),
            f(26, [140, 1812, 578, 1907], 'Projeção sobre a base, com o trajeto desenhado como na alternativa D: dois quadriláteros lado a lado na metade de trás.'),
            f(26, [140, 1986, 578, 2081], 'Projeção sobre a base, com o trajeto desenhado como na alternativa E: três quadriláteros.'),
        ],
    },
    161: {
        enunciado: 'Uma empresa de engenharia projetou uma casa com a forma de um retângulo para um de seus clientes. Esse cliente solicitou a inclusão de uma varanda em forma de L. A figura apresenta a planta baixa desenhada pela empresa, já com a varanda incluída, cujas medidas, indicadas em centímetro, representam os valores das dimensões da varanda na escala de 1 : 50.\n\nA medida real da área da varanda, em metro quadrado, é',
        figuras: [f(26, [841, 448, 1556, 979], 'Planta baixa na escala 1 : 50, com a varanda em L: 16 cm de comprimento no alto, com 5 cm de largura, e 18,4 cm de comprimento total na lateral, com 4 cm de largura.', 'A medida real')],
    },
    162: {
        enunciado: emendado(162),
        trocar: [['30 dias.\nO', ' gráfico', '30 dias. O'], ['18 000\n\nAdulto', 'Ao final', '']],
        figuras: [f(26, [840, 1515, 1563, 1903], 'Gráfico de vendas, em real, do dia 10 ao dia 20: setor adulto cai de 18 000 para 15 000; setor infantil cai de 8 000 para 7 000. O eixo dos dias vai até 30.', 'Ao final')],
    },
    163: { enunciado: emendado(163) },
    166: {
        trocar: [['100\n\n00 Tempo', 'Qual o', '']],
        figuras: [f(27, [842, 530, 1562, 1062], 'Gráfico da distância (m), até 100, pelo tempo (s), até 15, com cinco curvas partindo da origem: três chegam a 100 m antes (uma curva que começa rápida, uma reta e uma curva que começa lenta), outra curva lenta chega depois e uma reta chega por último, em 15 s; as linhas se cruzam em alguns pontos.', 'Qual o número')],
    },
    168: {
        trocar: [['Q\n\nP\n\n', 'Por causa', '']],
        figuras: [f(28, [178, 362, 721, 904], 'Malha de ruas com o caminho destacado de P (embaixo) até Q (no alto, à direita). Partindo de P para cima, o caminho vai: 1 quadra para cima, 2 para a direita, 2 para cima, 1 para a direita, 1 para baixo, 1 para a direita, 3 para cima e termina para a direita, em Q.', 'Por causa')],
    },
    169: { enunciado: 'Uma loja comercializa cinco modelos de caixas-d’água (I, II, III, IV e V), todos em formato de cilindro reto de base circular. Os modelos II, III, IV e V têm as especificações de suas dimensões dadas em relação às dimensões do modelo I, cuja profundidade é P e área da base é Ab, como segue:\n\n• modelo II: o dobro da profundidade e a metade da área da base do modelo I;\n• modelo III: o dobro da profundidade e a metade do raio da base do modelo I;\n• modelo IV: a metade da profundidade e o dobro da área da base do modelo I;\n• modelo V: a metade da profundidade e o dobro do raio da base do modelo I.\n\nUma pessoa pretende comprar nessa loja o modelo de caixa-d’água que ofereça a maior capacidade volumétrica.\n\nO modelo escolhido deve ser o' },
    170: {
        enunciado: 'No período de 2005 a 2013, o valor de venda dos imóveis em uma cidade apresentou alta, o que resultou no aumento dos aluguéis. Os gráficos apresentam a evolução desses valores, para um mesmo imóvel, no mercado imobiliário dessa cidade.\n\nA rentabilidade do aluguel de um imóvel é calculada pela razão entre o valor mensal de aluguel e o valor de mercado desse imóvel.\n\nCom base nos dados fornecidos, em que ano a rentabilidade do aluguel foi maior?',
        figuras: [f(28, [875, 813, 1527, 1567], 'Dois gráficos de barras. Valor mensal do aluguel (R$): 2005: 630; 2007: 960; 2009: 1 350; 2011: 1 800; 2013: 3 240. Valor de mercado do imóvel (milhar de R$): 2005: 90; 2007: 120; 2009: 270; 2011: 450; 2013: 540.', 'A rentabilidade')],
    },
    171: {
        trocar: [['Jogadores Jogo 1', 'O quinto e', '']],
        figuras: [f(29, [90, 490, 809, 760], 'Quadro de pontos (jogador: jogo 1, jogo 2, jogo 3, jogo 4). I: 12, 25, 20, 20. II: 12, 12, 27, 20. III: 14, 14, 17, 26. IV: 15, 18, 21, 21. V: 22, 15, 23, 15.', 'O quinto e')],
    },
    173: {
        trocar: [['Curso Número', 'Qual foi', '']],
        figuras: [f(29, [841, 436, 1561, 1053], 'Quadro (curso; número de vagas oferecidas; número de candidatos por vaga). Administração: 30; 6. Ciências Contábeis: 40; 6. Engenharia Elétrica: 50; 7. História: 30; 8. Letras: 25; 4. Pedagogia: 25; 5.', 'Qual foi')],
    },
    176: {
        enunciado: emendado(176),
        trocar: [['y (km)', 'Pretende-se que', '']],
        figuras: [f(30, [88, 1221, 810, 1593], 'Plano cartesiano em km: cidade A em (20, 40), cidade B em (50, 20) e a Rodovia 003 sobre o eixo x. Pontos de conexão sugeridos: I em x = 20, II em x = 30, III em x = 35, IV em x = 40 e V em x = 50; de cada um partem retas até A (Rodovia 001, tracejada) e até B (Rodovia 002, contínua).', 'Pretende-se que')],
    },
    177: {
        trocar: [['Operário Preço', 'Se a pessoa', '']],
        figuras: [f(30, [842, 515, 1559, 851], 'Quadro (operário; preço por hora em real; preço do transporte em real; tempo até a conclusão em hora). I: 120; 0,00; 8. II: 180; 0,00; 6. III: 170; 20,00; 6. IV: 110; 10,00; 9. V: 110; 0,00; 10.', 'Se a pessoa')],
    },
    179: {
        enunciado: 'A esperança de vida ao nascer é o número médio de anos que um indivíduo tende a viver a partir de seu nascimento, considerando dados da população. No Brasil, esse número vem aumentando consideravelmente, como mostra o gráfico.\n\n§F Disponível em: http://cod.ibge.gov.br. Acesso em: 6 mar. 2014 (adaptado).\n\nPode-se observar que a esperança de vida ao nascer em 2012 foi exatamente a média das registradas nos anos de 2011 e 2013. Suponha que esse fato também ocorreu com a esperança de vida ao nascer em 2013, em relação às esperanças de vida de 2012 e de 2014.\n\nCaso a suposição feita tenha sido confirmada, a esperança de vida ao nascer no Brasil no ano de 2014 terá sido, em ano, igual a',
        figuras: [f(31, [90, 438, 806, 1043], 'Gráfico de linha «Esperança de vida ao nascer», em anos: 2008: 72,78; 2009: 73,09; 2010: 73,4; 2011: 73,67; 2012: 73,95; 2013: 74,23.', 'Disponível em')],
    },
    180: {
        trocar: [['Meridiano 2 N', 'A vista superior', '']],
        figuras: [f(31, [858, 481, 1536, 978], 'Globo terrestre acima do plano α, com os meridianos 1 e 2 e a Linha do Equador. Uma trajetória destacada vai do Polo Norte pelo meridiano 1 até o Equador, segue pelo Equador e volta ao Polo Norte pelo meridiano 2; a outra, no hemisfério sul e do lado oposto, faz o mesmo a partir do Polo Sul.', 'A vista superior')],
        alternativas_figura: [
            f(31, [897, 1099, 1060, 1261], 'Círculo completo dividido por duas linhas curvas que se cruzam no centro.'),
            f(31, [897, 1287, 1060, 1450], 'Duas regiões opostas, cada uma limitada por um arco de um quarto de círculo e duas linhas curvas.'),
            f(31, [897, 1476, 1060, 1638], 'Duas regiões opostas em forma de folha, limitadas por um arco de um quarto de círculo e linhas curvas.'),
            f(31, [897, 1665, 1060, 1826], 'Círculo completo dividido por dois diâmetros perpendiculares.'),
            f(31, [897, 1853, 1060, 2015], 'Dois quartos de círculo opostos pelo vértice, de lados retos.'),
        ],
    },
};

// Matéria de cada questão: classificação feita na conferência (o INEP informa só a área). Serve para filtrar e mostrar o desempenho.
const faixa = (lista, inicio) => Object.fromEntries(lista.split(' ').map((m, i) => [inicio + i, m]));
const M = { Po: 'Português', Li: 'Literatura', Ar: 'Artes', EF: 'Educação Física', Ti: 'Tecnologias da informação', Hi: 'História', Ge: 'Geografia', Fi: 'Filosofia', So: 'Sociologia', Bi: 'Biologia', Fs: 'Física', Qu: 'Química', Gm: 'Geometria', Ar_: 'Aritmética e proporção', Al: 'Álgebra e funções', Es: 'Estatística', Pr: 'Probabilidade e contagem' };
const codigos = {
    //        6-15                            16-25                              26-35                         36-45
    ...faixa('Po Po Po Po Ti Ti Po Ti Po Po Po Li Po EF EF Li Ti Li Po EF Po Po Po Li Li Li Po Li EF Li Po Po Ar Ar Li Li Li Li Ar Ar', 6),
    ...faixa('Ge Fi So Ge Hi Ge Ge Hi Hi Ge So Fi Hi Ge So Ge Ge Hi Ge So Hi So Ge Ge So So Ge Hi Ge So Hi Hi Ge Hi Fi Hi Ge So Fi Hi Fi Ge Fi Hi So', 46),
    ...faixa('Qu Bi Fs Qu Fs Fs Qu Bi Bi Fs Qu Bi Fs Bi Fs Qu Qu Qu Qu Bi Fs Fs Qu Bi Fs Fs Qu Bi Fs Bi Bi Bi Fs Qu Bi Qu Bi Fs Bi Bi Qu Bi Bi Fs Fs', 91),
    ...faixa('Al Pr Es Ar_ Ar_ Pr Pr Gm Ar_ Ar_ Al Ar_ Al Es Al Ar_ Ar_ Gm Ar_ Pr Gm Al Al Ar_ Gm Gm Al Es Ar_ Ar_ Al Ar_ Gm Gm Ar_ Es Gm Ar_ Gm Ar_ Gm Ar_ Gm Es Gm', 136),
};
export const materias = Object.fromEntries(Object.entries(codigos).map(([n, c]) => [n, M[c]]));
