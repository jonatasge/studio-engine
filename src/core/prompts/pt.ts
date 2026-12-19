import type { PromptLocale } from './types';

export const PROMPT_PT: PromptLocale = {
  categories: {
    'moda-acessorios': 'Moda & Acessórios',
    'relogios-joias': 'Relógios & Joias',
    'beleza-cosmeticos': 'Beleza & Cosméticos',
    'tech-objetos': 'Tech & Objetos',
    automotivo: 'Automotivo',
    'alimentos-bebidas': 'Alimentos & Bebidas',
    outro: 'Objeto Comercial',
  },
  references: {
    logo: 'logo/tipografia exata',
    frente: 'frente',
    'lateral-3-4': '3/4',
    lateral: 'lateral',
    traseira: 'traseira',
    superior: 'superior',
    inferior: 'inferior',
    interna: 'interna',
    'macro-detalhe': 'macro de textura/material',
  },
  categoryGrounding: {
    'moda-acessorios': {
      withModel:
        'peça vestida/portada com caimento gravitacional real, vincos naturais de movimento, tensão visível em costuras, alças e ferragens em escala corporal exata',
      still:
        'peça apoiada fisicamente sobre a superfície com peso real, estrutura de corte intacta, trama/couro/costuras em nitidez tátil e sombra de contato seca',
    },
    'relogios-joias': {
      withModel:
        'usado diretamente sobre a pele (pulso/mão/pescoço/orelha) em escala milimétrica real, sombra de contato justa na pele, reflexos controlados em metal escovado/polido, cristal e gravações legíveis',
      still:
        'apoiado com peso metálico real e sombra de contato nítida, arestas chanfradas definidas, reflexos escuros controlados no cristal/metal sem estouro branco, mostrador e cravações legíveis',
    },
    'beleza-cosmeticos': {
      withModel:
        'segurado ou aplicado junto à pele real (poros e linhas naturais visíveis), escala fiel à mão humana, refração real no vidro/acrílico, menisco líquido coerente e tipografia do rótulo legível',
      still:
        'frasco/embalagem firme na superfície com sombra de contato marcada, refração e transparência físicas reais, textura fiel da tampa/rótulo e tipografia nítida sem distorção',
    },
    'tech-objetos': {
      withModel:
        'manuseado em uso real com proporção ergonômica exata na mão/espaço, resposta especular fiel em alumínio anodizado, polímero fosco ou vidro, portas, botões e junções sem deformação',
      still:
        'objeto apoiado com precisão industrial, arestas, chanfros, encaixes, serigrafia e contraste entre superfícies foscas e reflexivas totalmente nítidos, sombra de contato sólida',
    },
    automotivo: {
      withModel:
        'sujeito integrado ao veículo (ao volante, saindo da porta ou junto à carroceria) em escala automotiva real, verniz da pintura refletindo o entorno real e vãos de painéis exatos',
      still:
        'veículo/componente em escala real com pneus/base firmes no solo, reflexos contínuos e coerentes na carroceria/vidros, pinças, emblemas e linhas de vinco preservados com rigor',
    },
    'alimentos-bebidas': {
      withModel:
        'segurado ou consumido em gesto espontâneo real, escala fiel à mão, condensação/textura orgânica autêntica (gotículas, espuma, crosta ou embalagem intacta) sem aparência de maquete',
      still:
        'produto/embalagem apoiado com textura orgânica real (gotículas naturais, refração líquida, relevo do alimento ou rótulo impresso fiel), sombra de contato densa e zero verniz artificial',
    },
    outro: {
      withModel:
        'objeto integrado fisicamente ao sujeito em escala real, pegada/apoio anatomicamente natural e interação coerente de sombra e reflexo',
      still:
        'objeto apoiado fisicamente na superfície em escala real, sombra de contato firme, geometria e microtexturas originais preservadas sem alterações',
    },
  },
  presets: {
    'paparazzi-noturno':
      'disparo paparazzi cru em 1/60s, ponto quente de flash no sujeito e fundo urbano mergulhado no breu',
    'sol-brutal': 'contraste gráfico seco sem preenchimento e leitura limpa do produto',
    'cinema-35mm': 'atmosfera voyeurística noturna com ritmo narrativo pausado dentro da cabine',
    'arquitetonico-cru':
      'sombra geométrica diagonal cortando o quadro em dois blocos tonais, verticais arquitetônicas rigorosas',
    'ecommerce-packshot': 'balanço de branco neutro calibrado e zero props decorativos',
    'elevador-pb':
      'estética monocromática crua em cabine metálica fechada, reflexo estourado no inox escovado e grão de prata evidente',
    'escultura-mineral':
      'still escultórico com feixe lateral rasante destacando porosidade da pedra mineral e relevo físico do produto',
    'contraluz-silhueta':
      'recorte luminoso contínuo na silhueta com frente em penumbra legível e compressão telefoto limpa',
    'flat-lay-grafico':
      'alinhamento ortogonal absoluto a 90° com sombra projetada longa e seca criando grafismo geométrico sobre a pedra',
  },
  options: {
    format: {
      campanha:
        'Foto de campanha publicitária impressa, composição gráfica decisiva e produto como ponto focal imediato',
      editorial:
        'Foto editorial de revista impressa independente, enquadramento autoral assimétrico e narrativa visual crua',
      'cinema-film-still':
        'Fotograma cinematográfico capturado no meio de uma cena de filme (film still 2.39:1), blocking narrativo, profundidade em camadas e zero aparência de ensaio fotográfico',
      lookbook:
        'Foto de lookbook contemporâneo com leitura integral e desobstruída da silhueta e proporção do produto',
      lifestyle:
        'Foto documental lifestyle capturada em uso real no ambiente, composição espontânea sem pose encenada',
      outro: '',
    },
    mode: {
      'com-modelo': 'Com modelo real em registro candid/editorial',
      still: 'Still isolado — apenas o produto em quadro, zero mãos, corpos ou figurantes',
      outro: '',
    },
    scenario: {
      'interior-carro':
        'Interior automotivo em couro fotografado através do vidro lateral com reflexos naturais na superfície do vidro',
      'ceu-azul-chapado':
        'Fundo aberto de céu limpo sem nuvens em gradiente natural de azul levemente acinzentado e dessaturado, sem azul artificial',
      'elevador-inox':
        'Cabine de elevador revestida em aço inox escovado com micro-arranhões reais e reflexos metálicos difusos',
      'asfalto-molhado-noite':
        'Rua urbana de asfalto escuro recém-molhado à noite, pavimento granulado e poças espelhando luzes distantes',
      'fachada-brutalista':
        'Arquitetura brutalista em concreto bruto aparente e vidro estrutural com pilares e planos geométricos amplos',
      'pedra-mineral':
        'Superfície ou bloco de pedra mineral bruta porosa com textura natural lascada e grão tátil',
      'estudio-cru':
        'Estúdio fotográfico cru minimalista com fundo infinito fosco neutro e arquitetura de set limpa, sem objetos decorativos',
      'praia-areia-pedras':
        'Praia natural minimalista com areia clara texturizada, rochas costeiras escuras e mar aberto ao fundo sem banhistas',
      'piscina-arquitetonica':
        'Piscina arquitetônica minimalista com deck de concreto/travertino, água cristalina azul-petróleo e reflexos solares limpos',
      'apartamento-classico':
        'Apartamento clássico europeu com paredes em boiserie clara, piso de taco em madeira natural e janelas altas com luz natural suave',
      'hotel-lobby-marmore':
        'Lobby ou corredor de hotel sofisticado em mármore travertino, madeira escura e metais em latão escovado com iluminação ambiente elegante',
      'cafe-bistro':
        'Calçada de café / bistrô urbano europeu com mesa redonda minimalista, cadeiras de madeira e fachada discreta ao fundo',
      'escadaria-concreto':
        'Escadaria arquitetônica ampla em concreto ou pedra clara com degraus marcados, guarda-corpo minimalista e jogos geométricos de luz e sombra',
      'quadra-tenis':
        'Quadra de tênis ao ar livre em saibro terracota ou piso rígido fosco com linhas brancas nítidas e rede ao fundo',
      'galpao-industrial':
        'Galpão industrial / loft cru com paredes de concreto e tijolo aparente, vigas metálicas e janelões industriais com feixes de luz',
      'gramado-parque':
        'Gramado verde natural em parque urbano arborizado com árvores maduras ao fundo e luz solar filtrada pelas copas',
      'jardim-botanico':
        'Jardim botânico exuberante com folhagens tropicais e verdes profundos, caminho de pedra natural e luz orgânica difusa',
      'campo-dourado':
        'Campo aberto natural com capim alto e vegetação seca dourada sob céu amplo e luz natural limpa',
      'floresta-natural':
        'Floresta natural com troncos altos, solo com folhas e musgo, e raios de luz solar filtrados entre as copas das árvores',
      'mirante-montanha':
        'Mirante elevado em rocha natural e montanha aberta com vegetação rasteira e horizonte amplo ao fundo',
      'campo-flores':
        'Plantação de flores a céu aberto com fileiras contínuas em plena floração, textura botânica rica, cores vivas e luz natural suave ao ar livre',
      outro: '',
    },
    weather: {
      'ar-limpo': 'ar limpo e seco com visibilidade cristalina',
      'vento-forte': 'vento real visível movendo fios soltos de cabelo e tecido da roupa',
      'chuva-fina': 'chuva fina / garoa real visível no ar e superfícies levemente umedecidas',
      'neblina-bruma': 'neblina / bruma atmosférica suavizando a profundidade ao fundo',
      'particulas-luz': 'partículas sutis de poeira em suspensão recortadas pelos feixes de luz',
      outro: '',
    },
    lighting: {
      'flash-direto':
        'Flash direto on-camera frontal de curta distância, queda brusca de luz no fundo, sombra dura colada atrás do sujeito e reflexo especular seco',
      'sol-brutal':
        'Sol direto vertical de meio-dia sem difusão nem rebatedor, sombras pretas recortadas a navalha e altas luzes secas',
      'luz-mista-noturna':
        'Luz ambiente noturna mista combinando tungstênio 3200K quente de um lado e ciano/néon urbano frio nas sombras',
      'chiaroscuro-lateral':
        'Feixe único lateral duro a 90° esculpindo volume e relevo de textura, lado oposto mergulhado em sombra densa 4:1',
      'estudio-negative-fill':
        'Luz principal controlada em 45° bloqueada por bandeiras pretas laterais (negative fill) criando contornos pretos definidos, contraste real e zero luz lavada',
      'contraluz-dramatica':
        'Contraluz forte atrás do sujeito desenhando recorte brilhante na silhueta, frente em sombra legível por rebote mínimo e flare óptico contido',
      rembrandt:
        'Iluminação Rembrandt clássica a 45° formando triângulo nítido de luz sob o olho no lado sombreado, contraste escultórico dramático',
      butterfly:
        'Iluminação Butterfly / Paramount frontal alta exatamente acima da lente, criando sombra simétrica sob o nariz e realçando maçãs do rosto e contornos',
      loop: 'Iluminação Loop a 30°–45° ligeiramente acima do nível dos olhos, projetando sombra curta lateral no nariz com modelagem natural',
      clamshell:
        'Setup Clamshell com fonte principal frontal superior e preenchimento/rebatedor inferior suave, eliminando sombras pesadas sob olhos e queixo',
      'luz-suave-difusa':
        'Luz grande e envolvente altamente difusa (softbox amplo / luz nublada), transição tonal contínua e sombras macias sem recortes duros',
      'low-key':
        'Iluminação Low-Key com cenário e sombras mergulhados em breu denso e apenas recortes seletivos de luz no sujeito e produto',
      'high-key':
        'Iluminação High-Key luminosa e limpa com fundo claro estourado controlado, sombras mínimas e leitura cristalina',
      'luz-cruzada-dual':
        'Iluminação cruzada cinematográfica com duas fontes opostas (chave quente de um lado e recorte azul/frio do lado oposto) criando separação de planos',
      outro: '',
    },
    lens: {
      '24-28mm-proxima':
        'Lente 28mm muito próxima ao sujeito, leve distorção de perspectiva grande-angular e presença frontal imediata',
      '35mm-editorial':
        'Lente 35mm editorial, perspectiva humana natural equilibrando produto em foco nítido e geometria do cenário',
      '50mm-anamorfica':
        'Lente 50mm anamórfica, compressão natural, bokeh oval sutil e leve aberração óptica nas bordas',
      '85mm-retrato':
        'Lente 85mm telefoto, geometria ortogonal sem distorção de perspectiva, foco cirúrgico no produto e separação limpa de fundo',
      'macro-detalhes':
        'Lente macro 100mm, close-up fechado destacando costuras, escovado, gravações, trama e micro-relevo físico',
      outro: '',
    },
    cameraEffect: {
      natural:
        'Obturador rápido padrão (1/250s+), movimento congelado com nitidez limpa e profundidade de campo equilibrada da lente',
      'profundidade-rasa':
        'Abertura extrema f/1.2–f/1.4 com profundidade de campo rasa: foco cirúrgico apenas no produto/rosto e primeiro plano/fundo dissolvidos em bokeh cremoso',
      'profundidade-total':
        'Abertura fechada f/11–f/16 (deep focus): nitidez absoluta do primeiro plano ao horizonte, registrando cada textura do produto e da arquitetura',
      'longa-exposicao-fluxo':
        'Longa exposição em tripé (1/2s–1s): personagem central e produto absolutamente imóveis e cravados em nitidez, enquanto transeuntes, carros e movimento ao redor viram rastros borrados fantasmagóricos',
      'panning-velocidade':
        'Técnica de panning (1/15s–1/30s): câmera acompanha o movimento do sujeito mantendo-o nítido em cena, enquanto todo o cenário ao fundo vira rastro horizontal de velocidade',
      'shutter-drag-flash':
        'Sincronização em segunda cortina (shutter drag): disparo de flash congela o produto e o sujeito com nitidez imediata enquanto luzes ambiente e contornos deixam rastros luminosos borrados',
      'tilt-shift':
        'Lente Tilt-Shift com plano focal inclinado: faixa estreita de nitidez extrema sobre o produto e desfoque óptico progressivo acima e abaixo do eixo',
      outro: '',
    },
    angleVertical: {
      'nivel-olhos': 'Câmera no nível dos olhos, eixo vertical neutro',
      'contra-plongee':
        'Câmera abaixo da linha do sujeito olhando para cima (contra-plongée), conferindo presença e imponência',
      'contra-plongee-extremo':
        'Câmera rente ao chão em contra-plongée extremo apontada para cima, escala monumental',
      'plongee-alto':
        'Ângulo plongée elevado olhando de cima para baixo, revelando plano superior e profundidade',
      'plongee-alto-extremo':
        'Câmera bem alta em plongée extremo (~60°–70°), perspectiva vertical acentuada sobre sujeito e piso',
      'vista-topo':
        'Vista aérea direta a 90° de cima para baixo (bird’s-eye view) registrando o modelo e o produto dentro da cena',
      outro: '',
    },
    angleHorizontal: {
      frontal: 'eixo frontal direto',
      'angulo-lateral':
        'posicionada lateralmente a 90° em perfil puro destacando contorno e silhueta',
      'vista-costas': 'posicionada atrás do sujeito em vista traseira/costas (back view)',
      'ponto-de-vista-pov':
        'em perspectiva subjetiva de primeira pessoa (POV) interagindo diretamente com o produto',
      outro: '',
    },
    angleRoll: {
      reto: 'verticais paralelas sem inclinação lateral',
      'angulo-holandes': 'horizonte inclinado em ângulo holandês (15°–20°), diagonal gráfica tensa',
      outro: '',
    },
    framing: {
      'plano-medio':
        'Plano médio (busto/cintura), equilíbrio clássico entre presença do sujeito, destaque do produto e leitura do cenário',
      'close-up':
        'Close-up fechado no rosto/detalhe com o produto em primeiro plano ocupando o centro de atenção com nitidez máxima',
      'plano-aberto':
        'Plano aberto (wide shot) dando amplitude ao cenário arquitetônico/urbano e situando o sujeito e o produto no espaço',
      'corpo-inteiro':
        'Plano geral de corpo inteiro da cabeça aos pés dentro da cena, exibindo silhueta integral e proporção completa',
      emoldurado:
        'Composição emoldurada (frame-within-a-frame) usando vão de porta, janela, vidro ou arquitetura em primeiro plano cercando o sujeito',
      simetrico:
        'Composição rigorosamente simétrica com eixo central alinhado e pesos visuais equilibrados em ambos os lados do quadro',
      'linhas-guia':
        'Composição usando linhas-guia arquitetônicas e diagonais do cenário convergindo diretamente para o produto como ponto focal',
      'sobre-ombro':
        'Enquadramento sobre o ombro (over-the-shoulder) com silhueta desfocada de ombro/figura na borda do primeiro plano criando profundidade narrativa',
      outro: '',
    },
    film: {
      'kodak-portra-400':
        'Kodak Portra 400 35mm, cores orgânicas fiéis, grão fino de emulsão, transição suave nas altas luzes',
      'kodak-ektar-100':
        'Kodak Ektar 100, microcontraste alto, saturação densa sem neon artificial, nitidez seca e grão ultrafino',
      'cinestill-800t':
        'CineStill 800T balanceado para tungstênio, halation vermelho discreto em pontos de luz intensos e sombras frias densas',
      'pb-35mm-puxado':
        'Filme 35mm preto e branco puxado em ISO 3200, grão de prata grosso evidente, pretos esmagados e branco seco sem tons cinzentos lavados',
      'medio-formato-cru':
        'Médio formato digital cru (Hasselblad 100MP), nitidez clínica de microtextura, cor calibrada neutra, zero suavização digital',
      outro: '',
    },
    attitude: {
      'serio-neutro': 'olhar direto neutro e blasé, rosto relaxado e firme sem sorriso',
      'olhos-fechados': 'olhos fechados em momento sensorial sereno aproveitando a luz natural',
      'sorriso-olhos-fechados': 'sorriso doce e sereno com olhos fechados de alegria contida',
      'olhar-sedutor':
        'olhar lânguido e sedutor intenso na lente, pálpebras relaxadas e lábios entreabertos',
      'vulneravel-melancolico':
        'expressão vulnerável e melancólica suave com olhar contemplativo e lábios relaxados',
      'sorriso-sutil':
        'sorriso sutil e doce de lábios fechados com canto da boca levemente erguido',
      'sorriso-espontaneo':
        'expressão genuína de riso ou sorriso aberto espontâneo em momento candid',
      piscadinha: 'piscando um olho (wink) em expressão leve e cúmplice',
      biquinho: 'lábios projetados em biquinho / beijo brincalhão para a câmera',
      'olhar-misterioso-fios':
        'mechas soltas de cabelo caindo sobre parte do rosto com olhar intenso e misterioso por trás dos fios',
      outro: '',
    },
    modelSex: {
      feminino: 'modelo feminina',
      masculino: 'modelo masculino',
      androgino: 'modelo de traços andróginos',
      outro: '',
    },
    modelEthnicity: {
      branca: 'etnia branca/caucasiana',
      negra: 'etnia negra, pele escura com brilho natural realista',
      'parda-latina': 'etnia parda/latina, pele bronzeada natural',
      asiatica: 'etnia asiática (Leste Asiático)',
      'indigena-mista': 'traços indígenas/sul-asiáticos autênticos',
      outro: '',
    },
    modelBodyType: {
      'esbelto-magro': 'biotipo esbelto e magro com proporções leves',
      'atletico-definido': 'biotipo atlético definido com musculatura tonalizada',
      'forte-musculoso': 'biotipo forte e musculoso com ombros largos e presença física marcante',
      'curvilineo-sexy':
        'biotipo ampulheta acentuado e bem curvilíneo, cintura bem fina, busto bem volumoso e quadril largo',
      'medio-natural': 'biotipo médio natural com proporções cotidianas realistas',
      'plus-size-gordo': 'biotipo plus size / corpo cheio com curvas e volume naturais',
      'alto-longilineo': 'biotipo alto e longilíneo de estatura alongada estilo passarela',
      outro: '',
    },
    modelAge: {
      'jovem-20s': 'jovem adulto entre 20 e 25 anos',
      'adulto-30s': 'adulto entre 30 e 35 anos',
      'maduro-40s-50s': 'adulto maduro entre 40 e 50 anos com linhas naturais de expressão',
      'senior-60-mais': 'sênior acima de 60 anos com traços maduros autênticos',
      outro: '',
    },
    modelHeight: {
      baixo: 'estatura baixa / petite com proporções naturais',
      'estatura-media': 'estatura média proporcional',
      alto: 'estatura alta e esguia',
      'muito-alto': 'estatura muito alta e imponente (acima de 1,85 m)',
      outro: '',
    },
    modelTattoos: {
      'sem-tatuagens': 'pele limpa sem nenhuma tatuagem',
      'discretas-fineline':
        'tatuagens fineline discretas e minimalistas no pulso, antebraço ou clavícula',
      'braco-fechado': 'tatuagens fechando o braço (sleeve) com traços reais na pele',
      'pescoco-maos': 'tatuagens aparentes no pescoço e mãos em estilo urbano editorial',
      outro: '',
    },
    modelFacialHair: {
      'barba-feita': 'rosto liso recém-barbeado',
      'barba-por-fazer': 'barba curta por fazer (stubble natural)',
      'barba-cheia': 'barba cheia bem aparada e natural',
      'bigode-editorial': 'bigode editorial bem definido',
      outro: '',
    },
    modelMakeup: {
      'natural-cara-lavada': 'pele natural limpa sem maquiagem aparente',
      'clean-girl-glow': 'pele iluminada com viço natural (glow) e sobrancelhas penteadas',
      'delineado-grafico': 'delineado gráfico editorial bem marcado nos olhos',
      'batom-marcante': 'batom marcante em tom vinho/vermelho fosco',
      'smokey-eye': 'olho esfumado escuro editorial (smokey eye)',
      'sardas-naturais': 'sardas naturais autênticas no nariz e bochechas',
      'pele-umida-suor': 'pele úmida com brilho sutil realista de suor ou água',
      outro: '',
    },
    modelAccessories: {
      'oculos-sol': 'óculos de sol escuros editoriais',
      'oculos-grau': 'óculos de grau de armação fina',
      'bone-dad-hat': 'boné dad hat casual',
      'bucket-hat': 'chapéu bucket hat',
      'boina-beret': 'boina clássica',
      'gorro-beanie': 'gorro beanie de malha',
      'chapeu-palha': 'chapéu de palha / panamá',
      'echarpe-lenco': 'echarpe / lenço de seda no pescoço',
      'cachecol-la': 'cachecol de lã texturizado',
      'corrente-colar': 'corrente / colar discreto no pescoço',
      gravata: 'gravata clássica',
      'relogio-pulso': 'relógio de pulso clássico',
      'aneis-pulseiras': 'anéis e pulseiras minimalistas',
      'brincos-argolas': 'brincos / argolas elegantes',
      piercings: 'piercings faciais ou auriculares discretos em metal',
      alargadores: 'alargadores de orelha minimalistas',
      'luvas-couro': 'luvas de couro ajustadas',
      'cinto-couro': 'cinto de couro estruturado',
      'bolsa-ombro': 'bolsa / tote de ombro minimalista',
      outro: '',
    },
    modelHairColor: {
      preto: 'cabelo preto',
      castanho: 'cabelo castanho natural',
      loiro: 'cabelo loiro natural',
      ruivo: 'cabelo ruivo acobreado natural',
      'grisalho-platinado': 'cabelo grisalho/platinado',
      outro: '',
    },
    modelHairCut: {
      'liso-reto': 'corte reto liso',
      'ondulado-natural': 'textura ondulada natural',
      'cacheado-crespo': 'cachos/crespo volumoso natural',
      'raspado-buzz': 'corte raspado rente (buzz cut)',
      'preso-coque': 'cabelo preso para trás em coque ou rabo limpo',
      outro: '',
    },
    modelHairLength: {
      curto: 'comprimento curto',
      medio: 'comprimento médio na altura dos ombros',
      longo: 'comprimento longo',
      outro: '',
    },
    modelOutfitStyle: {
      'alfaiataria-minimal':
        'vestindo alfaiataria minimalista estruturada em tons neutros sem estampas',
      'alfaiataria-noturna':
        'vestindo alfaiataria noturna escura com corte preciso e tecidos acetinados/foscos',
      'workwear-casual-escritorio':
        'vestindo smart-casual de escritório moderno (camisa, blazer leve ou calça de alfaiataria)',
      'minimalismo-chic-old-money':
        'vestindo minimalismo clássico old money (linho, cashmere, tons creme/marinho sem logos)',
      'casual-elevado-clean': 'vestindo casual elevado limpo com cortes refinados e paleta neutra',
      'casual-limpo':
        'vestindo casual limpo discreto (algodão/denim neutro) sem logos concorrentes',
      'monocromatico-texturizado':
        'vestindo look monocromático em camadas de texturas ricas (lã, malha, couro ou linho)',
      'denim-total':
        'vestindo look denim total estruturado com lavagem autêntica e pespontos aparentes',
      'anos-90-retro':
        'vestindo estética minimalista anos 90 retrô (modelagem reta, óculos estreitos, couro/algodão)',
      'streetwear-urbano':
        'vestindo streetwear urbano contemporâneo de modelagem ampla e tecidos pesados',
      'casual-urbano-street':
        'vestindo casual urbano contemporâneo descontraído para o dia a dia na cidade',
      'urbano-despojado':
        'vestindo look urbano despojado com sobreposições leves e caimento solto natural',
      'editorial-vanguarda':
        'vestindo styling editorial autoral de vanguarda com volumes e texturas marcantes',
      'sport-chic':
        'vestindo sport chic sofisticado misturando peças esportivas com alfaiataria leve',
      'athleisure-moderno':
        'vestindo athleisure moderno confortável em malha técnica de corte limpo',
      'esportivo-tecnico':
        'vestindo conjunto esportivo fitness em malha técnica fosca (roupa de treino ajustada ou bermuda/regata técnica)',
      'tenis-padel':
        'vestindo look esportivo de clube de tênis/padel (polo ou top técnico com bermuda ou saia esportiva)',
      'vestido-de-verao':
        'vestindo vestido midi leve de verão em tecido fluido natural (linho/algodão)',
      'vestido-curto-de-verao':
        'vestindo vestido curto leve de verão de alcinhas e caimento fluido',
      'vestido-curto-backless-fit-flare':
        'vestindo vestido curto acinturado fit-and-flare com saia evasê',
      'vestido-curto-backless-fit-flare-babados-plissados':
        'vestindo vestido curto acinturado com saia plissada estruturada',
      'vestido-mid-camponesa-ombro-a-ombro-manga-bufante':
        'vestindo vestido midi estilo camponesa ombro a ombro com mangas bufantes e saia fluida',
      'vestido-longo-basque-waist':
        'vestindo vestido longo estruturado com corpete de cintura basque em V e saia ampla',
      'moda-praia':
        'vestindo moda praia contemporânea (traje de banho, bermuda de banho ou camisa/saída leve de linho)',
      biquini: 'vestindo biquíni contemporâneo minimalista com caimento natural e elegante',
      lingerie:
        'vestindo conjunto de lingerie editorial minimalista e sofisticado em renda ou tecido delicado',
      'resort-verao-tropical':
        'vestindo look resort de verão tropical em linho ou algodão leve com caimento fluido',
      'cocktail-festa-diurna':
        'vestindo traje cocktail midi elegante para festa diurna ou fim de tarde',
      'roupa-de-gala': 'vestindo traje de gala formal / black tie com acabamento impecável',
      outro: '',
    },
    modelPose: {
      'em-pe-reto': 'em pé com postura reta e natural',
      'encostado-parede': 'encostado lateralmente ou de costas na parede com uma perna flexionada',
      'apoiado-corrimao': 'apoiado em corrimão ou guarda-corpo',
      'uma-perna-frente': 'em pé com o peso apoiado atrás e uma perna posicionada à frente',
      'base-larga': 'em pé com pernas afastadas em base firme e presença imponente',
      'caminhando-frente': 'caminhando naturalmente em direção à câmera em passo firme',
      'caminhando-lado': 'caminhando lateralmente em perfil ou três quartos atravessando o quadro',
      girando: 'em meio giro corporal criando movimento fluido no tecido da roupa',
      'salto-acao': 'em salto ou movimento atlético expansivo suspenso no ar',
      'sentado-cadeira': 'sentado de forma relaxada em cadeira ou banqueta minimalista',
      'sentado-inclinado-frente':
        'sentado com o tronco inclinado para frente e antebraços apoiados nos joelhos',
      'sentado-reclinado': 'sentado reclinado para trás em postura relaxada com pernas esticadas',
      'sentado-perna-cruzada': 'sentado em cadeira ou poltrona com uma perna cruzada sobre a outra',
      'sentado-de-lado': 'sentado de lado no assento girando o tronco em direção à câmera',
      'sentado-escada': 'sentado em degraus ou escada com uma perna mais baixa que a outra',
      'sentado-chao-joelho':
        'sentado no chão com um joelho flexionado para cima e braço apoiado nele',
      'sentado-chao-pernas-cruzadas':
        'sentado no chão com as pernas cruzadas em posição de lótus relaxada',
      'sentado-chao-pernas-estendidas': 'sentado no chão com as duas pernas estendidas à frente',
      ajoelhado: 'ajoelhado sobre superfície limpa com tronco ereto',
      agachado: 'agachado (crouch/squat) baixo próximo ao chão em pose urbana editorial',
      'deitado-costas': 'deitado de costas olhando para cima ou para a câmera',
      'deitado-brucos': 'deitado de bruços apoiado nos cotovelos',
      'apoiado-mesa': 'sentado à mesa com o corpo inclinado sobre a superfície',
      outro: '',
    },
    modelHands: {
      'maos-bolsos': 'mãos nos bolsos de forma descontraída',
      'bracos-cruzados': 'braços cruzados à frente do peito em postura firme',
      'mao-quadril': 'uma mão apoiada na cintura/quadril destacando a silhueta',
      'ajustando-manga-relogio':
        'ajustando o punho da manga, colarinho ou tocando o relógio no pulso',
      'maos-juntas': 'mãos suavemente unidas à frente do corpo',
      'maos-atras-costas': 'mãos cruzadas atrás das costas',
      'bracos-cima': 'braços erguidos ou mãos atrás da cabeça em gesto livre',
      'mao-queixo': 'uma mão ou ambas tocando suavemente o queixo em gesto pensativo',
      'mao-cabelo': 'uma mão passando pelos fios de cabelo de forma espontânea',
      'ajustando-oculos': 'dedos segurando ou ajustando discretamente a haste dos óculos',
      'mao-rosto': 'mão delicadamente apoiada na bochecha, maxilar ou tocando os lábios',
      'mao-para-camera': 'mão estendida em direção à lente em primeiro plano com profundidade',
      'mao-ombro': 'mão tocando suavemente o próprio ombro em gesto delicado',
      'sinal-paz': 'fazendo sinal de paz (V) com os dedos perto do rosto',
      'interagindo-produto':
        'mão/corpo interagindo com o produto em gesto funcional espontâneo, sem exibi-lo artificialmente para a lente',
      outro: '',
    },
    modelGaze: {
      'olhando-camera': 'olhar direto e focado na lente da câmera',
      'olhando-lado': 'rosto virado para o lado com olhar distante fora do quadro',
      'olhando-baixo': 'cabeça levemente inclinada com olhar dirigido para baixo',
      'olhando-cima': 'queixo erguido com olhar voltado para cima em direção à luz',
      'olhando-sobre-ombro': 'virando o rosto para olhar sobre o ombro',
      'cabeca-inclinada': 'cabeça suavemente tombada para o lado criando linha diagonal no pescoço',
      outro: '',
    },
    animalSpecies: {
      cachorro: 'cachorro real',
      gato: 'gato real',
      cavalo: 'cavalo real',
      ave: 'ave / pássaro real',
      coelho: 'coelho real',
      outro: '',
    },
    animalPose: {
      'sentado-atento': 'sentado em postura atenta e natural com orelhas erguidas',
      'deitado-relaxado': 'deitado de forma relaxada sobre a superfície',
      'em-pe-perfil': 'em pé de perfil exibindo silhueta e proporção naturais',
      'correndo-movimento': 'em movimento natural / corrida leve capturado em flagrante',
      'olhando-camera': 'olhando diretamente para a lente com expressão viva e curiosa',
      'interagindo-objeto': 'interagindo naturalmente com o objeto/produto em quadro',
      outro: '',
    },
  },
  stillOverrides: {
    format: {
      'cinema-film-still':
        'Plano-detalhe cinematográfico (film insert shot 2.39:1), objeto pousado em cena com atmosfera dramática de filme e subtexto narrativo',
    },
    cameraEffect: {
      'longa-exposicao-fluxo':
        'Longa exposição em tripé (1/2s–1s): produto imóvel e cravado em nitidez absoluta sobre a superfície, enquanto luzes, água ou movimento ao fundo viram rastros fluidos borrados',
      'panning-velocidade':
        'Técnica de panning em movimento (1/15s–1/30s): câmera acompanha o produto em deslocamento mantendo-o nítido enquanto todo o fundo vira rastro horizontal de velocidade',
    },
    angleVertical: {
      'vista-topo':
        'Enquadramento zenital estrito a 90° perpendicular à superfície (flat lay), zero inclinação e alinhamento geométrico rígido do produto',
    },
    angleHorizontal: {
      'vista-costas':
        'em vista traseira / posterior do objeto destacando acabamento do verso, encaixes, costuras ou gravações traseiras',
      'ponto-de-vista-pov':
        'em perspectiva subjetiva de primeira pessoa (POV) olhando diretamente para o produto apoiado à frente',
    },
    framing: {
      'plano-medio':
        'Plano médio equilibrado mostrando o produto inteiro com respiro limpo da superfície ao redor',
      'close-up':
        'Close-up fechado preenchendo o quadro com o produto e suas microtexturas em foco cirúrgico',
      'corpo-inteiro':
        'Plano geral amplo exibindo o produto inteiro em escala real cercado por generoso espaço negativo do cenário',
      'sobre-ombro':
        'Enquadramento com elemento arquitetônico desfocado na borda do primeiro plano criando profundidade e foco seletivo no produto',
    },
  },
  noProductOverrides: {
    format: {
      campanha:
        'Foto de campanha publicitária impressa, composição gráfica decisiva e sujeito principal como ponto focal imediato',
      lookbook:
        'Foto de lookbook contemporâneo com leitura integral e desobstruída da silhueta, caimento e proporção',
    },
    mode: {
      still: 'Cena ou objeto isolado em quadro — zero mãos, corpos ou figurantes',
    },
    lighting: {
      'low-key':
        'Iluminação Low-Key com cenário e sombras mergulhados em breu denso e apenas recortes seletivos de luz no sujeito',
    },
    lens: {
      '35mm-editorial':
        'Lente 35mm editorial, perspectiva humana natural equilibrando o sujeito em foco nítido e geometria do cenário',
      '85mm-retrato':
        'Lente 85mm telefoto, geometria ortogonal sem distorção de perspectiva, foco cirúrgico no sujeito e separação limpa de fundo',
    },
    cameraEffect: {
      'profundidade-rasa':
        'Abertura extrema f/1.2–f/1.4 com profundidade de campo rasa: foco cirúrgico no sujeito/rosto e primeiro plano/fundo dissolvidos em bokeh cremoso',
      'profundidade-total':
        'Abertura fechada f/11–f/16 (deep focus): nitidez absoluta do primeiro plano ao horizonte, registrando cada textura do sujeito e da arquitetura',
      'longa-exposicao-fluxo':
        'Longa exposição em tripé (1/2s–1s): sujeito principal absolutamente imóvel e cravado em nitidez, enquanto transeuntes, carros e movimento ao redor viram rastros borrados fantasmagóricos',
      'panning-velocidade':
        'Técnica de panning em movimento (1/15s–1/30s): câmera acompanha o sujeito em deslocamento mantendo-o nítido enquanto todo o fundo vira rastro horizontal de velocidade',
      'shutter-drag-flash':
        'Sincronização em segunda cortina (shutter drag): disparo de flash congela o sujeito com nitidez imediata enquanto luzes ambiente e contornos deixam rastros luminosos borrados',
      'tilt-shift':
        'Lente Tilt-Shift com plano focal inclinado: faixa estreita de nitidez extrema sobre o sujeito e desfoque óptico progressivo acima e abaixo do eixo',
    },
    angleVertical: {
      'vista-topo':
        'Vista aérea direta a 90° de cima para baixo (bird’s-eye view) registrando o sujeito integrado à cena',
    },
    angleHorizontal: {
      'ponto-de-vista-pov':
        'em perspectiva subjetiva de primeira pessoa (POV) imersa diretamente na cena',
    },
    framing: {
      'plano-medio':
        'Plano médio (busto/cintura), equilíbrio clássico entre presença do sujeito e leitura do cenário',
      'close-up':
        'Close-up fechado no rosto/detalhe ocupando o centro de atenção com nitidez máxima',
      'plano-aberto':
        'Plano aberto (wide shot) dando amplitude ao cenário arquitetônico/urbano e situando o sujeito no espaço',
      'corpo-inteiro':
        'Corpo inteiro em quadro (full-length) com postura e proporção completas e espaço negativo respirando ao redor',
      'linhas-guia':
        'Composição usando linhas-guia arquitetônicas e diagonais do cenário convergindo diretamente para o sujeito como ponto focal',
      'sobre-ombro':
        'Enquadramento com elemento desfocado na borda do primeiro plano criando profundidade e foco seletivo no sujeito',
    },
    attitude: {},
  },
  contextual: {
    cameraEffect: {
      longExposureCar:
        'Longa exposição (1/2s–1s): sujeito e produto nítidos na cabine enquanto luzes externas e tráfego viram rastros borrados pelo vidro',
      longExposureElevator:
        'Longa exposição em tripé (1/2s–1s): sujeito e produto cravados em nitidez enquanto portas ou reflexos metálicos criam rastros sutis de movimento',
      longExposureStudio:
        'Longa exposição em tripé (1/2s–1s): sujeito e produto imóveis em nitidez enquanto movimento de tecido ou luz no fundo vira rastro fluido borrado',
      shutterDragBrutalSun:
        'Flash de preenchimento com arrasto de obturador: flash trava a nitidez do sujeito enquanto o movimento sob luz intensa deixa rastros sutis',
    },
    lens: {
      macroWideFrame: (atF8) =>
        `Lente 100mm de alta definição${atF8}, preservando microtextura e construção do produto no plano aberto`,
      atF8: ' em f/8',
    },
    attitude: {
      asymmetricOnSymmetrical:
        'Postura contida quebrando sutilmente a rigidez do eixo simétrico sem cortar o sujeito na borda',
      dominantOnBackView:
        'Postura dominante de costas com leve giro de perfil em três quartos impondo presença',
    },
    scenarioForLighting: {
      wetAsphaltBrutalSun:
        'Asfalto urbano escuro recém-molhado sob brilho solar intenso com reflexos secos em poças rasas',
      mutedSkyNightMixed:
        'Céu limpo de hora azul crepuscular em gradiente azul-acinzentado escuro natural sem nuvens',
      carInteriorBrutalSun:
        'Interior automotivo em couro fotografado pelo vidro lateral com faixas de sol duro cortando bancos e porta',
      carInteriorNightMixed:
        'Interior automotivo fotografado de fora através do vidro lateral à noite, reflexos de postes sobre o couro da cabine',
      elevatorBrutalSun:
        'Cabine de elevador panorâmico em aço inox escovado e vidro recebendo sol direto vertical de meio-dia',
      rawStudioBrutalSun:
        'Estúdio cru com claraboia industrial alta deixando entrar sol direto vertical de meio-dia sem difusão',
      rawStudioNightMixed:
        'Estúdio cru à noite iluminado por tubos néon e refletores tungstênio 3200K mistos',
      wetAsphaltNegativeFill:
        'Rua de asfalto escuro molhado à noite com luz principal controlada e bandeiras pretas bloqueando luz dispersa',
      mutedSkyBacklight:
        'Fundo de céu limpo sem nuvens em gradiente azul levemente acinzentado com sol baixo fora de quadro recortando a silhueta',
    },
  },
  templates: {
    outro: {
      geminiPlaceholder: '[PROPOR OPÇÕES FORA DO PADRÃO]',
      genericPlaceholder: 'escolha criativa não-convencional fora do padrão tradicional',
    },
    fidelity: {
      geminiWithRefs: (refs) => ` Vistas anexadas neste chat travadas: ${refs}.`,
      geminiNoRefs: ' As imagens anexadas neste chat são a única verdade geométrica.',
      geminiFull: (refsPart) =>
        `[TRAVA DE FIDELIDADE 100% — NANO BANANA / GEMINI] Reproduza o produto das imagens anexadas com 100% de fidelidade geométrica, cromática e de materiais. Proibido suavizar, redesenhar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. Ignore completamente fundo, luz e cenário originais, recalculando reflexos e sombras de contato na nova cena.${refsPart}`,
      genericWithRefs: (refs) => ` Vistas travadas: ${refs}.`,
      genericFull: (refsPart) =>
        `[TRAVA DE FIDELIDADE 100%] Reproduza o produto com 100% de fidelidade geométrica, cromática e de materiais. Proibido suavizar, redesenhar ou padronizar formas irregulares/orgânicas, costuras, texturas ou logos. Ignore completamente fundo, luz e cenário originais.${refsPart}`,
    },
    subject: {
      brandPrefix: (brand) => `Marca: ${brand}`,
      categoryPrefix: (category) => `Categoria: ${category}`,
      header: (meta) => `[PRODUTO] ${meta}.`,
      buildLine: (description) => `Construção exata: ${description}`,
      groundingLine: (grounding) => `Integração física: ${grounding}.`,
      modelPrefix: (parts) => `Modelo: ${parts}.`,
      animalPrefix: (parts) => `Modelo Animal: ${parts}.`,
      modelReferenceLine:
        'Referência de modelo/pessoa (OBRIGATÓRIO): mantenha fielmente a mesma pessoa da imagem de referência anexada no chat — preserve 100% da identidade facial, traços do rosto, estrutura óssea, tom de pele e idade aparente, alterando apenas cabelo, roupa ou pose se especificados abaixo.',
      baseModelLine:
        '[SUJEITO] Fotografia de sujeito/modelo seguindo fielmente a direção, aparência e atmosfera definidas abaixo.',
      baseAnimalLine:
        '[SUJEITO] Fotografia de animal real como modelo principal seguindo fielmente a direção, espécie, pose e atmosfera definidas abaixo.',
      baseStillLine:
        '[CENA / STILL] Fotografia de cena, objetos ou ambiente seguindo fielmente a direção, superfícies e iluminação definidas abaixo.',
      baseOpenLine:
        '[CENA] Fotografia seguindo fielmente a direção, elementos, cenário e iluminação definidos abaixo.',
    },
    direction: {
      headerWithParts: (parts) => `[DIREÇÃO] ${parts}.`,
      headerOpen:
        '[DIREÇÃO] Direção aberta — escolha criativa livre da IA para os parâmetros não especificados.',
      scenarioLine: (text) => `Cenário: ${text}.`,
      weatherLine: (text) => `Clima & Atmosfera: ${text}.`,
      lightingLine: (text) => `Iluminação: ${text}.`,
      lensLine: (lensText, presetDirective) =>
        `Lente & Óptica: ${lensText}${presetDirective ? `; ${presetDirective}` : ''}.`,
      cameraEffectLine: (text) => `Efeito de Câmera & Obturador: ${text}.`,
      angleLine: (text) => `Ângulo de Câmera: ${text}.`,
      framingLine: (text) => `Plano & Composição: ${text}.`,
      filmLine: (text) => `Película/Acabamento: ${text}.`,
      attitudeLine: (text) => `Expressões: ${text}.`,
      outputAspectRatioLine: (ratioText) => `Proporção de saída: ${ratioText}.`,
      geminiOutroAction:
        'Ação obrigatória: para os itens marcados como [PROPOR OPÇÕES FORA DO PADRÃO], proponha 3 opções criativas fora do padrão tradicional e pergunte minha escolha antes de gerar a imagem.',
      geminiOutputLine:
        'Saída: fotografia única sangrada, sem textos sobrepostos, molduras ou marcas d’água.',
    },
    aspectRatios: {
      '1:1': '1:1 (quadrado)',
      '4:5': '4:5 (retrato vertical)',
      '3:4': '3:4 (editorial vertical)',
      '9:16': '9:16 (vertical tela cheia)',
      '16:9': '16:9 (widescreen horizontal)',
      '3:2': '3:2 (paisagem horizontal)',
    },
    antiAi: {
      digitalTail: 'e nitidez óptica real.',
      filmTail: 'e grão orgânico.',
      withModel: (tail) =>
        `[TRAVA ANTI-IA] Proibido pele plástica/alisada, brilho CGI, iluminação HDR artificial, cenários genéricos estéreis e pose estática de catálogo. Exigido em toda a cena: pele com poros reais e fios soltos naturais, mãos anatômicas, roupas e tecidos com caimento e vincos reais de uso, objetos e superfícies do cenário com micro-imperfeições físicas, desgaste natural e sombras de contato firmes ${tail}`,
      withAnimal: (tail) =>
        `[TRAVA ANTI-IA] Proibido aparência de pelúcia/CGI, pelos alisados artificiais, olhos vítreos sintéticos, iluminação HDR artificial e cenários genéricos estéreis. Exigido em toda a cena: pelagem/plumagem com fios individuais reais, olhos com brilho úmido natural, patas e focinho anatomicamente fiéis, superfícies e objetos do cenário com micro-imperfeições físicas, desgaste natural e sombras de contato firmes ${tail}`,
      still: (tail) =>
        `[TRAVA ANTI-IA] Proibido render 3D/CGI plástico, iluminação sintética, cenários estéreis de banco de imagem e objetos flutuantes. Exigido em toda a cena: superfícies, cenários e objetos com micro-imperfeições reais, textura tátil de materiais, desgaste orgânico sutil, reflexos fisicamente coerentes e sombras de contato firmes ${tail}`,
    },
  },
};
