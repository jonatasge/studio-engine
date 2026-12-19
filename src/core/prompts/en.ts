import type { PromptLocale } from './types';

export const PROMPT_EN: PromptLocale = {
  categories: {
    'moda-acessorios': 'Fashion & Accessories',
    'relogios-joias': 'Watches & Jewelry',
    'beleza-cosmeticos': 'Beauty & Cosmetics',
    'tech-objetos': 'Tech & Objects',
    automotivo: 'Automotive',
    'alimentos-bebidas': 'Food & Beverage',
    outro: 'Commercial Object',
  },
  references: {
    logo: 'exact logo/markings',
    frente: 'front view',
    'lateral-3-4': '3/4 angle',
    lateral: 'side view',
    traseira: 'back view',
    superior: 'top view',
    inferior: 'bottom view',
    interna: 'interior view',
    'macro-detalhe': 'material/texture macro',
  },
  categoryGrounding: {
    'moda-acessorios': {
      withModel:
        'worn/carried with natural gravitational drape, real movement creases, visible seam tension and hardware at true human-body scale',
      still:
        'physically grounded on the surface with real material weight, intact silhouette structure, tack-sharp weave/leather/stitching, and crisp contact shadow',
    },
    'relogios-joias': {
      withModel:
        'worn directly against bare skin (wrist/hand/neck/ear) at exact millimeter scale, tight skin contact shadow, controlled speculars on brushed/polished metal, crystal, and crisp engravings',
      still:
        'resting with true metallic weight and sharp contact shadow, crisp chamfered edges, dark controlled reflections across crystal/metal with zero blown highlights, legible dial and settings',
    },
    'beleza-cosmeticos': {
      withModel:
        'held or applied next to unretouched skin (visible pores and fine lines), true hand-to-bottle scale, honest glass/acrylic refraction, accurate liquid meniscus, sharp label typography',
      still:
        'vessel grounded with crisp contact shadow, accurate physical refraction and translucency, true cap/label finish, and distortion-free typography',
    },
    'tech-objetos': {
      withModel:
        'handled in real use at exact ergonomic hand/spatial scale, true specular response on anodized metal, matte polymer, or glass, intact ports, buttons, and seam tolerances',
      still:
        'object grounded with industrial precision, razor-sharp chamfers, seams, screen-printed markings, matte-vs-specular contrast, and solid contact shadow',
    },
    automotivo: {
      withModel:
        'subject integrated with the vehicle (seated inside, stepping out, or standing beside bodywork) at true automotive scale, clearcoat paint reflecting the real environment, exact panel gaps',
      still:
        'vehicle/part at true scale with solid tire/base ground contact, coherent environment reflections across bodywork and glass, crisp badging, calipers, and body creases',
    },
    'alimentos-bebidas': {
      withModel:
        'held or enjoyed in an unscripted real gesture, true hand scale, authentic organic texture (condensation droplets, foam, crust, or intact packaging) with zero food-styling plastic look',
      still:
        'product/packaging grounded with honest organic texture (natural droplets, liquid refraction, tactile food surface or crisp printed label), dense contact shadow, zero artificial glaze',
    },
    outro: {
      withModel:
        'object physically integrated with the subject at true real-world scale, anatomically natural grip/placement, coherent shadow and reflection transfer',
      still:
        'object physically grounded on the surface at true scale, solid contact shadow, original geometry and micro-textures preserved verbatim',
    },
  },
  presets: {
    'paparazzi-noturno':
      'raw 1/60s paparazzi snap, bright frontal flash hot-spot on subject, urban background plunging into pitch black',
    'sol-brutal': 'stark graphic contrast with zero fill and crisp product legibility',
    'cinema-35mm':
      'nocturnal voyeuristic atmosphere with unhurried narrative pacing inside the cabin',
    'arquitetonico-cru':
      'hard diagonal geometric shadow bisecting the frame into two tonal blocks, strict architectural verticals',
    'ecommerce-packshot': 'neutral calibrated white balance and zero decorative props',
    'elevador-pb':
      'raw monochrome aesthetic inside a tight stainless cabin, hot flash specular on brushed metal, pronounced silver grain',
    'escultura-mineral':
      'sculptural macro still with raking side beam carving raw mineral stone porosity and physical product micro-relief',
    'contraluz-silhueta':
      'continuous crisp rim light tracing the silhouette with readable moody front shadow and clean telephoto compression',
    'flat-lay-grafico':
      'strict 90-degree orthogonal alignment with long razor-edged shadows forming bold geometric graphics across the stone',
  },
  options: {
    format: {
      campanha:
        'Print advertising campaign photograph, decisive graphic composition, product as immediate focal anchor',
      editorial:
        'Independent print magazine editorial photograph, asymmetric framing, raw observational narrative',
      'cinema-film-still':
        'Cinematic motion-picture film still (2.39:1 frame) captured mid-scene, narrative blocking, layered spatial depth, zero photoshoot staging',
      lookbook:
        'Contemporary lookbook photograph with unobstructed silhouette and proportion clarity',
      lifestyle:
        'Documentary lifestyle photograph captured mid-use in a real environment, unscripted non-posed framing',
      outro: '',
    },
    mode: {
      'com-modelo': 'With real model in candid/editorial frame',
      still:
        'Isolated still life — product only in frame, zero hands, people, or background figures',
      outro: '',
    },
    scenario: {
      'interior-carro':
        'Leather car interior photographed through the side window with natural glass reflections',
      'ceu-azul-chapado':
        'Open cloudless sky backdrop with a natural slightly muted slate-blue atmospheric gradient, zero artificial saturation',
      'elevador-inox':
        'Brushed stainless-steel elevator cabin with fine real surface scuffs and soft metallic reflections',
      'asfalto-molhado-noite':
        'Freshly wet dark urban asphalt street at night, gritty aggregate texture and puddles mirroring distant lights',
      'fachada-brutalista':
        'Brutalist raw concrete and structural glass architecture with massive pillars and bold geometric planes',
      'pedra-mineral':
        'Raw porous mineral stone surface or block with natural fractured texture and tactile grain',
      'estudio-cru':
        'Minimalist raw photography studio with matte neutral seamless backdrop and clean set architecture, zero decorative props',
      'praia-areia-pedras':
        'Minimalist natural beach with textured pale sand, dark coastal rocks, and open sea horizon with zero crowds',
      'piscina-arquitetonica':
        'Minimalist architectural swimming pool with concrete/travertine deck, crystal-clear teal water, and crisp sunlight reflections',
      'apartamento-classico':
        'Classic European apartment with pale boiserie wall moldings, natural herringbone hardwood floors, and tall windows with soft daylight',
      'hotel-lobby-marmore':
        'Sophisticated hotel lobby or corridor in travertine marble, dark wood paneling, and brushed brass accents with moody ambient lighting',
      'cafe-bistro':
        'Urban European sidewalk café / bistro with a minimalist round table, bentwood chairs, and understated storefront backdrop',
      'escadaria-concreto':
        'Expansive architectural concrete or limestone staircase with crisp steps, minimalist handrail, and geometric light and shadow',
      'quadra-tenis':
        'Outdoor terracotta clay or matte hardcourt tennis court with crisp white court lines and net in the background',
      'galpao-industrial':
        'Raw industrial warehouse loft with exposed concrete and weathered brick walls, steel beams, and tall factory windows casting directional light',
      'gramado-parque':
        'Natural green lawn in an urban park with mature trees in the background and dappled sunlight filtering through the canopy',
      'jardim-botanico':
        'Lush botanical garden with deep tropical and green foliage, natural stone pathway, and soft organic filtered daylight',
      'campo-dourado':
        'Open natural meadow with tall golden dry grass under a wide sky and crisp natural daylight',
      'floresta-natural':
        'Natural woodland forest with tall tree trunks, mossy leaf-covered ground, and sunbeams filtering through the canopy',
      'mirante-montanha':
        'Elevated rocky mountain overlook with raw stone, sparse alpine vegetation, and a vast open horizon in the background',
      'campo-flores':
        'Open-air flower plantation with continuous rows in full bloom, rich botanical texture, vivid natural colors, and soft outdoor daylight',
      outro: '',
    },
    weather: {
      'ar-limpo': 'crisp clear dry air with sharp visibility',
      'vento-forte': 'real natural wind visibly moving loose hair strands and garment fabric',
      'chuva-fina': 'fine natural drizzle/raindrops visible in the air and lightly damp surfaces',
      'neblina-bruma': 'soft atmospheric mist/fog softening distant background depth',
      'particulas-luz': 'subtle floating dust motes catching directional light beams',
      outro: '',
    },
    lighting: {
      'flash-direto':
        'Close-range direct on-camera bare flash, steep background falloff, tight hard drop shadow behind subject, crisp specular punch',
      'sol-brutal':
        'Unfiltered overhead midday direct sunlight with zero diffusion or fill bounce, razor-edged black shadows, hard crisp highlights',
      'luz-mista-noturna':
        'Mixed night practical light combining warm 3200K tungsten on key side with cool cyan/urban neon spill in shadows',
      'chiaroscuro-lateral':
        'Single hard 90-degree side beam carving surface relief and volume, opposite side falling into dense 4:1 shadow',
      'estudio-negative-fill':
        'Controlled 45-degree directional studio key shaped by black flags (negative fill) carving dark edge definition, true material contrast, zero flat wash',
      'contraluz-dramatica':
        'Strong backlight behind subject carving a crisp bright rim highlight, front face readable via minimal natural bounce, restrained optical flare',
      rembrandt:
        'Classic 45-degree Rembrandt key light forming a crisp triangle of light under the shadow-side eye, sculptural dramatic contrast',
      butterfly:
        'High frontal Butterfly / Paramount lighting centered above the lens, casting a symmetrical shadow beneath the nose and sculpting cheekbones',
      loop: 'Loop lighting angled 30–45 degrees slightly above eye level, casting a short side nose shadow with natural flattering modeling',
      clamshell:
        'Clamshell beauty lighting with overhead frontal key and soft lower fill bounce, eliminating heavy under-eye and chin shadows',
      'luz-suave-difusa':
        'Large wrap-around diffused softbox / overcast-style light with smooth tonal roll-off and gentle shadow transitions',
      'low-key':
        'Low-key chiaroscuro lighting with scene and shadows plunged into deep darkness and selective sculpted highlights on subject and product',
      'high-key':
        'Clean bright high-key lighting with luminous light backdrop, minimal open shadows, and crisp airy clarity',
      'luz-cruzada-dual':
        'Cinematic cross-lighting with two opposing sources (warm key on one side, cool blue/cyan kicker opposite) creating crisp depth separation',
      outro: '',
    },
    lens: {
      '24-28mm-proxima':
        '28mm wide-angle lens positioned close to subject, subtle raw perspective stretch and immediate frontal presence',
      '35mm-editorial':
        '35mm editorial lens, natural human perspective balancing tack-sharp product with environmental geometry',
      '50mm-anamorfica':
        '50mm anamorphic lens, natural spatial compression, subtle oval bokeh, slight optical edge character',
      '85mm-retrato':
        '85mm telephoto lens, distortion-free rectilinear geometry, surgical focus on product, clean background separation',
      'macro-detalhes':
        '100mm macro lens, tight close-up resolving stitching, brushed grain, engravings, weave, and physical micro-relief',
      outro: '',
    },
    cameraEffect: {
      natural:
        'Standard fast shutter (1/250s+), crisply frozen motion and balanced natural lens depth of field',
      'profundidade-rasa':
        'Ultra-shallow depth of field at f/1.2–f/1.4: razor-sharp focus locked on subject/product while foreground and background melt into creamy optical bokeh',
      'profundidade-total':
        'Stopped-down deep focus at f/11–f/16: edge-to-edge sharpness from foreground to infinity, resolving both product and architectural textures',
      'longa-exposicao-fluxo':
        'Tripod-mounted long exposure (1/2s–1s): central subject and product tack-sharp and completely still while passing pedestrians, traffic, and surrounding motion streak into ghostly motion blur',
      'panning-velocidade':
        'Camera panning technique (1/15s–1/30s): camera tracks the moving subject keeping them sharp while the entire background streaks into directional horizontal motion blur',
      'shutter-drag-flash':
        'Rear-curtain sync flash with slow shutter drag: strobe freezes subject and product sharply while ambient lights and movement trail into atmospheric light streaks',
      'tilt-shift':
        'Tilt-Shift selective-plane lens: tilted focal plane locking razor sharpness onto a narrow slice around the product with progressive optical blur above and below',
      outro: '',
    },
    angleVertical: {
      'nivel-olhos': 'Eye-level camera on a neutral vertical axis',
      'contra-plongee': 'Low-angle camera looking moderately upward, adding presence and stature',
      'contra-plongee-extremo':
        'Ground-level extreme low-angle camera looking sharply upward, monumental scale',
      'plongee-alto':
        'Elevated high-angle plongée camera looking downward, revealing top-plane form and depth',
      'plongee-alto-extremo':
        'Steep elevated top-down camera (~60–70° downward) creating strong vertical perspective',
      'vista-topo':
        'Direct 90-degree overhead bird’s-eye view looking straight down at model and product',
      outro: '',
    },
    angleHorizontal: {
      frontal: 'direct frontal axis',
      'angulo-lateral':
        'positioned at a pure 90-degree side-profile emphasizing lateral contour and silhouette',
      'vista-costas': 'positioned behind the subject in rear back-view',
      'ponto-de-vista-pov':
        'from a first-person subjective POV perspective interacting directly with the product',
      outro: '',
    },
    angleRoll: {
      reto: 'level horizon with parallel verticals',
      'angulo-holandes': 'tilted 15–20 degree Dutch-angle horizon creating sharp diagonal tension',
      outro: '',
    },
    framing: {
      'plano-medio':
        'Medium shot (waist/chest up) balancing subject presence, clear product emphasis, and environmental context',
      'close-up':
        'Tight close-up framing focusing intimately on face/detail with the product commanding maximum sharp focus',
      'plano-aberto':
        'Wide shot revealing expansive environment and spatial scale while anchoring subject and product cleanly in frame',
      'corpo-inteiro':
        'Full-body long shot from head to toe inside the scene, displaying full silhouette and complete proportions',
      emoldurado:
        'Frame-within-a-frame composition using a doorway, window frame, glass edge, or architecture in foreground to frame the subject',
      simetrico:
        'Strict symmetrical composition with aligned central axis and balanced architectural weight on both sides of the frame',
      'linhas-guia':
        'Composition utilizing architectural and environmental leading lines converging directly onto the product as focal point',
      'sobre-ombro':
        'Over-the-shoulder (OTS) framing with a soft out-of-focus shoulder/foreground edge adding cinematic narrative depth',
      outro: '',
    },
    film: {
      'kodak-portra-400':
        'Kodak Portra 400 35mm film, honest organic color rendition, fine silver grain, natural highlight roll-off',
      'kodak-ektar-100':
        'Kodak Ektar 100 film stock, crisp micro-contrast, dense true-to-life saturation, razor definition, ultra-fine grain',
      'cinestill-800t':
        'CineStill 800T tungsten cinema stock, subtle red halation around bright practical lights, deep cool shadows',
      'pb-35mm-puxado':
        'Pushed ISO 3200 35mm black-and-white film, pronounced silver halide grain, crushed blacks, crisp dry highlights',
      'medio-formato-cru':
        'Raw digital medium format (Hasselblad 100MP look), clinical micro-texture resolution, neutral color calibration, zero digital smoothing',
      outro: '',
    },
    attitude: {
      'serio-neutro': 'direct neutral blasé gaze, relaxed firm face with zero forced smile',
      'olhos-fechados':
        'eyes gently closed in a serene sensory moment soaking in the natural light',
      'sorriso-olhos-fechados': 'sweet serene smile with eyes softly closed in quiet joy',
      'olhar-sedutor':
        'intense languid seductive gaze into the lens with relaxed eyelids and slightly parted lips',
      'vulneravel-melancolico':
        'soft vulnerable melancholic expression with contemplative gaze and relaxed lips',
      'sorriso-sutil': 'subtle sweet closed-lip smile with gently upturned lip corners',
      'sorriso-espontaneo': 'genuine candid laugh or spontaneous relaxed smile',
      piscadinha: 'playful winking eye expression with light knowing charm',
      biquinho: 'playful pout / kiss lips toward the camera',
      'olhar-misterioso-fios':
        'loose hair strands falling across part of the face with an intense mysterious gaze behind them',
      outro: '',
    },
    modelSex: {
      feminino: 'female model',
      masculino: 'male model',
      androgino: 'androgynous model',
      outro: '',
    },
    modelEthnicity: {
      branca: 'Caucasian ethnicity',
      negra: 'Black ethnicity with natural realistic skin undertones',
      'parda-latina': 'Latin/mixed-heritage ethnicity with natural warm skin tone',
      asiatica: 'East Asian ethnicity',
      'indigena-mista': 'Indigenous / South Asian heritage features',
      outro: '',
    },
    modelBodyType: {
      'esbelto-magro': 'slender slim build with light natural proportions',
      'atletico-definido': 'toned athletic build with defined physique',
      'forte-musculoso': 'strong muscular build with broad shoulders and powerful presence',
      'curvilineo-sexy':
        'dramatic accentuated hourglass curvy figure with a very narrow waist, full large bust, and wide hips',
      'medio-natural': 'average natural everyday build with realistic proportions',
      'plus-size-gordo': 'plus-size full-figured build with natural volume and curves',
      'alto-longilineo': 'tall lean long-limbed runway-style frame',
      outro: '',
    },
    modelAge: {
      'jovem-20s': 'young adult in early-to-mid 20s',
      'adulto-30s': 'adult in early-to-mid 30s',
      'maduro-40s-50s': 'mature adult in 40s–50s with natural character lines',
      'senior-60-mais': 'distinguished senior in 60s+ with authentic mature features',
      outro: '',
    },
    modelHeight: {
      baixo: 'short / petite stature with natural proportions',
      'estatura-media': 'average proportional height',
      alto: 'tall, elongated stature',
      'muito-alto': 'very tall, imposing stature (6ft 1in+ / 1.85m+)',
      outro: '',
    },
    modelTattoos: {
      'sem-tatuagens': 'clean unblemished skin with zero tattoos',
      'discretas-fineline': 'subtle minimalist fine-line tattoos on wrist, forearm, or collarbone',
      'braco-fechado': 'detailed full-sleeve arm tattoos with realistic ink texture on skin',
      'pescoco-maos': 'visible editorial neck and hand tattoos in urban styling',
      outro: '',
    },
    modelFacialHair: {
      'barba-feita': 'clean-shaven smooth face',
      'barba-por-fazer': 'short natural designer stubble',
      'barba-cheia': 'well-groomed natural full beard',
      'bigode-editorial': 'distinct well-shaped editorial mustache',
      outro: '',
    },
    modelMakeup: {
      'natural-cara-lavada': 'bare fresh skin with zero visible makeup',
      'clean-girl-glow': 'dewy luminous clean-girl skin glow with brushed brows',
      'delineado-grafico': 'sharp editorial graphic black eyeliner',
      'batom-marcante': 'bold matte crimson/burgundy lip',
      'smokey-eye': 'smudged dark editorial smokey eye makeup',
      'sardas-naturais': 'authentic natural freckles across nose and cheeks',
      'pele-umida-suor': 'glistening damp skin with subtle realistic sweat sheen',
      outro: '',
    },
    modelAccessories: {
      'oculos-sol': 'dark editorial sunglasses',
      'oculos-grau': 'thin-rimmed eyeglasses',
      'bone-dad-hat': 'casual dad hat cap',
      'bucket-hat': 'bucket hat',
      'boina-beret': 'classic beret',
      'gorro-beanie': 'knit beanie',
      'chapeu-palha': 'straw / Panama hat',
      'echarpe-lenco': 'silk neck scarf',
      'cachecol-la': 'textured wool scarf',
      'corrente-colar': 'subtle chain / necklace',
      gravata: 'classic necktie',
      'relogio-pulso': 'classic wristwatch',
      'aneis-pulseiras': 'minimalist rings and bracelets',
      'brincos-argolas': 'refined earrings / hoops',
      piercings: 'subtle metallic facial or ear piercings',
      alargadores: 'minimalist ear gauges / plugs',
      'luvas-couro': 'fitted leather gloves',
      'cinto-couro': 'structured leather belt',
      'bolsa-ombro': 'minimalist shoulder bag / tote',
      outro: '',
    },
    modelHairColor: {
      preto: 'black hair',
      castanho: 'natural brown hair',
      loiro: 'natural blonde hair',
      ruivo: 'natural copper-red hair',
      'grisalho-platinado': 'silver/platinum hair',
      outro: '',
    },
    modelHairCut: {
      'liso-reto': 'straight sleek cut',
      'ondulado-natural': 'natural wavy texture',
      'cacheado-crespo': 'natural curly/coily texture',
      'raspado-buzz': 'close-cropped buzz cut',
      'preso-coque': 'hair pulled back into a clean bun or ponytail',
      outro: '',
    },
    modelHairLength: {
      curto: 'short length',
      medio: 'shoulder-length medium hair',
      longo: 'long hair',
      outro: '',
    },
    modelOutfitStyle: {
      'alfaiataria-minimal':
        'wearing minimalist structured tailoring in neutral tones, zero prints',
      'alfaiataria-noturna':
        'wearing dark evening tailoring with sharp cut and matte/satin textures',
      'workwear-casual-escritorio':
        'wearing modern office smart-casual attire (crisp shirt, light blazer, tailored trousers)',
      'minimalismo-chic-old-money':
        'wearing classic old-money minimalism (linen, cashmere, cream/navy palette, zero logos)',
      'casual-elevado-clean':
        'wearing elevated clean casual attire with refined silhouettes and neutral palette',
      'casual-limpo':
        'wearing understated clean casual attire (neutral cotton/denim) with zero competing logos',
      'monocromatico-texturizado':
        'wearing a tonal monochromatic outfit layering rich textures (wool, knit, leather, or linen)',
      'denim-total':
        'wearing a full-denim structured look with authentic wash and visible stitching',
      'anos-90-retro':
        'wearing 90s retro minimalist styling (straight silhouettes, vintage leather/cotton)',
      'streetwear-urbano':
        'wearing contemporary urban streetwear with relaxed heavyweight silhouettes',
      'casual-urbano-street':
        'wearing relaxed contemporary urban street-casual attire for everyday city wear',
      'urbano-despojado':
        'wearing effortless laid-back urban attire with light layering and natural drape',
      'editorial-vanguarda':
        'wearing avant-garde editorial styling with sculptural volumes and rich textures',
      'sport-chic':
        'wearing elevated sport-chic styling blending athletic pieces with light tailoring',
      'athleisure-moderno': 'wearing modern athleisure in clean-cut performance knitwear',
      'esportivo-tecnico':
        'wearing matte technical athletic fitness wear (fitted training set or technical shorts and top)',
      'tenis-padel':
        'wearing tennis/padel club sporty attire (technical polo/top and pleated skirt or athletic shorts)',
      'vestido-de-verao':
        'wearing a lightweight summer midi dress in natural breathable fabric (linen/cotton)',
      'vestido-curto-de-verao':
        'wearing a lightweight short summer sundress with thin straps and fluid drape',
      'vestido-curto-backless-fit-flare':
        'wearing a short fit-and-flare dress with tailored waist and A-line skirt',
      'vestido-curto-backless-fit-flare-babados-plissados':
        'wearing a short fit-and-flare dress with structured pleated skirt',
      'vestido-mid-camponesa-ombro-a-ombro-manga-bufante':
        'wearing an off-the-shoulder peasant midi dress with puff sleeves and flowing skirt',
      'vestido-longo-basque-waist':
        'wearing a floor-length gown with structured V-shaped basque waist bodice and full skirt',
      'moda-praia':
        'wearing contemporary beachwear (swimwear, swim shorts, or light linen resort layer)',
      biquini: 'wearing a contemporary minimalist bikini with clean natural fit',
      lingerie:
        'wearing an editorial minimalist sophisticated lingerie set in delicate lace or fine fabric',
      'resort-verao-tropical':
        'wearing tropical summer resort attire in lightweight breathable linen or cotton with relaxed drape',
      'cocktail-festa-diurna': 'wearing refined midi cocktail attire for daytime or sunset event',
      'roupa-de-gala': 'wearing formal evening gala / black-tie attire with impeccable tailoring',
      outro: '',
    },
    modelPose: {
      'em-pe-reto': 'standing straight with natural relaxed posture',
      'encostado-parede': 'leaning casually against a wall with one knee slightly bent',
      'apoiado-corrimao': 'leaning against a railing or balustrade',
      'uma-perna-frente': 'standing with weight shifted back and one leg stepped forward',
      'base-larga': 'standing in a wide confident stance',
      'caminhando-frente': 'walking naturally toward the camera mid-stride',
      'caminhando-lado': 'walking sideways across the frame in profile or three-quarter stride',
      girando: 'mid-twirl creating fluid natural motion in garment fabric',
      'salto-acao': 'caught mid-leap or expansive dynamic athletic action',
      'sentado-cadeira': 'sitting relaxed on a minimalist chair or stool',
      'sentado-inclinado-frente': 'seated leaning forward with forearms resting on knees',
      'sentado-reclinado': 'seated reclined back in a relaxed posture with legs stretched out',
      'sentado-perna-cruzada': 'seated on a chair or armchair with one leg crossed over the other',
      'sentado-de-lado': 'sitting sideways on a chair turning torso toward the camera',
      'sentado-escada': 'sitting casually on steps or stairs with asymmetric leg placement',
      'sentado-chao-joelho': 'sitting on the floor with one knee bent upward and arm resting on it',
      'sentado-chao-pernas-cruzadas': 'sitting cross-legged on the floor in a relaxed posture',
      'sentado-chao-pernas-estendidas': 'sitting on the floor with both legs extended forward',
      ajoelhado: 'kneeling upright with straight torso',
      agachado: 'crouching or squatting low near the ground in an editorial streetwear pose',
      'deitado-costas': 'lying on back looking upward or toward the camera',
      'deitado-brucos': 'lying on stomach propped on elbows',
      'apoiado-mesa': 'seated leaning over a minimalist table surface',
      outro: '',
    },
    modelHands: {
      'maos-bolsos': 'hands casually in pockets',
      'bracos-cruzados': 'arms crossed across the chest in confident posture',
      'mao-quadril': 'one hand resting on the hip accentuating silhouette',
      'ajustando-manga-relogio': 'adjusting shirt cuff/collar or checking wristwatch naturally',
      'maos-juntas': 'hands lightly clasped in front of the torso',
      'maos-atras-costas': 'hands clasped behind the back',
      'bracos-cima': 'arms raised overhead or hands behind the head in an open gesture',
      'mao-queixo': 'hand resting thoughtfully against the chin',
      'mao-cabelo': 'hand running naturally through the hair',
      'ajustando-oculos': 'fingers lightly holding or adjusting eyewear frame',
      'mao-rosto': 'hand resting softly against cheek, jawline, or touching lips',
      'mao-para-camera': 'hand reaching forward toward the lens creating foreground depth',
      'mao-ombro': 'hand resting gently on own shoulder',
      'sinal-paz': 'making a relaxed peace (V) sign near the face',
      'interagindo-produto':
        'hand/body interacting naturally with the product in a functional gesture, never presenting it artificially toward the lens',
      outro: '',
    },
    modelGaze: {
      'olhando-camera': 'direct focused gaze into the camera lens',
      'olhando-lado': 'head turned sideways gazing into the distance off-frame',
      'olhando-baixo': 'head slightly lowered looking downward',
      'olhando-cima': 'chin tilted upward gazing toward the light above',
      'olhando-sobre-ombro': 'turning head to look back over the shoulder',
      'cabeca-inclinada': 'head gently tilted to one side creating a natural neck line',
      outro: '',
    },
    animalSpecies: {
      cachorro: 'real dog',
      gato: 'real cat',
      cavalo: 'real horse',
      ave: 'real bird',
      coelho: 'real rabbit',
      outro: '',
    },
    animalPose: {
      'sentado-atento': 'sitting attentively in a natural alert posture',
      'deitado-relaxado': 'lying relaxed naturally on the surface',
      'em-pe-perfil': 'standing in side profile showing natural silhouette and proportions',
      'correndo-movimento': 'captured mid-motion running or trotting naturally',
      'olhando-camera': 'looking directly into the lens with a vivid, curious expression',
      'interagindo-objeto': 'interacting naturally with the object/product in frame',
      outro: '',
    },
  },
  stillOverrides: {
    format: {
      'cinema-film-still':
        'Cinematic film insert shot (2.39:1 frame), object resting naturally in scene with motion-picture atmosphere and narrative subtext',
    },
    cameraEffect: {
      'longa-exposicao-fluxo':
        'Tripod-mounted long exposure (1/2s–1s): product razor-sharp and motionless on surface while background lights, water, or ambient movement streak into fluid blur',
      'panning-velocidade':
        'Dynamic panning shot (1/15s–1/30s): camera tracks the moving product keeping it tack-sharp while the entire background streaks into horizontal speed blur',
    },
    angleVertical: {
      'vista-topo':
        'Strict 90-degree overhead zenital flat lay perpendicular to the surface, zero tilt, rigid geometric product alignment',
    },
    angleHorizontal: {
      'vista-costas':
        'from a rear back-side view of the object highlighting rear craftsmanship, hardware, seams, or back markings',
      'ponto-de-vista-pov':
        'from a first-person POV perspective looking directly down/ahead at the product resting in front',
    },
    framing: {
      'plano-medio':
        'Balanced medium still framing showing the complete product with clean breathing room across the surface',
      'close-up':
        'Tight close-up filling the frame with the product and its physical micro-textures in surgical focus',
      'corpo-inteiro':
        'Full-object long shot displaying the entire product at true scale surrounded by generous architectural negative space',
      'sobre-ombro':
        'Layered depth framing with a soft out-of-focus foreground edge leading directly into the tack-sharp product',
    },
  },
  noProductOverrides: {
    format: {
      campanha:
        'Print advertising campaign photograph with decisive graphic composition and the main subject as the immediate focal point',
      lookbook:
        'Contemporary lookbook photograph giving clean, unobstructed visibility to the silhouette, drape, and proportion',
    },
    mode: {
      still: 'Isolated scene or object in frame — zero hands, bodies, or human extras',
    },
    lighting: {
      'low-key':
        'Low-key chiaroscuro lighting plunging the environment into dense shadow with selective sculpted light hitting only the subject',
    },
    lens: {
      '35mm-editorial':
        '35mm editorial prime lens with natural human perspective balancing the sharp subject and architectural geometry',
      '85mm-retrato':
        '85mm telephoto lens, orthogonal perspective with zero distortion, surgical focus on the subject and clean background separation',
    },
    cameraEffect: {
      'profundidade-rasa':
        'Wide-open f/1.2–f/1.4 extreme shallow depth of field: surgical focus on the subject/face with foreground and background melted into creamy bokeh',
      'profundidade-total':
        'Stopped-down f/11–f/16 deep focus: edge-to-edge sharpness from foreground to horizon, rendering every texture of the subject and architecture',
      'longa-exposicao-fluxo':
        'Tripod-mounted long exposure (1/2s–1s): main subject razor-sharp and motionless while pedestrians, cars, and ambient motion streak into ghostly blur',
      'panning-velocidade':
        'Dynamic panning shot (1/15s–1/30s): camera tracks the moving subject keeping it tack-sharp while the entire background streaks into horizontal speed blur',
      'shutter-drag-flash':
        'Second-curtain shutter drag with flash: direct flash freezes the subject crisply while ambient lights and edges leave luminous motion trails',
      'tilt-shift':
        'Tilt-shift lens with tilted focal plane: razor-thin band of extreme sharpness across the subject with progressive optical blur above and below',
    },
    angleVertical: {
      'vista-topo':
        'Direct 90-degree overhead bird’s-eye view capturing the subject integrated within the scene',
    },
    angleHorizontal: {
      'ponto-de-vista-pov': 'from a first-person POV perspective immersed directly in the scene',
    },
    framing: {
      'plano-medio':
        'Medium shot (chest/waist-up), classic editorial balance between subject presence and environmental context',
      'close-up': 'Tight close-up on face or detail filling the frame with maximum sharpness',
      'plano-aberto':
        'Wide establishing shot giving full scale to the architecture/environment and situating the subject in space',
      'corpo-inteiro':
        'Full-length shot from head to toe with complete posture, proportion, and breathing negative space',
      'linhas-guia':
        'Composition anchored by architectural leading lines and diagonals converging directly onto the subject',
      'sobre-ombro':
        'Layered depth framing with a soft out-of-focus foreground edge leading directly into the tack-sharp subject',
    },
    attitude: {},
  },
  contextual: {
    cameraEffect: {
      longExposureCar:
        'Slow-shutter long exposure (1/2s–1s): subject and product razor-sharp inside the cabin while exterior street lights and passing traffic streak across the glass',
      longExposureElevator:
        'Tripod long exposure (1/2s–1s): subject and product motionless and sharp while elevator doors and hall lights create soft motion streaks',
      longExposureStudio:
        'Tripod long exposure (1/2s–1s): subject and product tack-sharp and still while background light sweeps or moving fabric trails into fluid blur',
      shutterDragBrutalSun:
        'Rear-curtain fill flash with slow shutter drag: strobe locks subject sharpness while bright daylight movement leaves subtle directional trails',
    },
    lens: {
      macroWideFrame: (atF8) =>
        `100mm high-resolution lens${atF8}, preserving crisp material texture and construction across the wider frame`,
      atF8: ' at f/8',
    },
    attitude: {
      asymmetricOnSymmetrical:
        'Controlled off-balance posture subtly breaking the symmetrical frame without cutting off the subject',
      dominantOnBackView:
        'Dominant back-view posture with a subtle three-quarter head turn asserting confident presence',
    },
    scenarioForLighting: {
      wetAsphaltBrutalSun:
        'Rain-slicked dark urban asphalt pavement under harsh daylight glare with crisp mirror reflections in shallow puddles',
      mutedSkyNightMixed:
        'Deep muted blue-hour twilight sky devoid of clouds acting as a natural dark atmospheric backdrop',
      carInteriorBrutalSun:
        'Leather car interior shot through side glass with hard sunlight bars cutting across seats and door trim',
      carInteriorNightMixed:
        'Car interior shot from outside through side glass at night, streetlamp reflections layered across leather cabin',
      elevatorBrutalSun:
        'Panoramic brushed stainless-steel and glass elevator cabin receiving harsh vertical midday sunlight',
      rawStudioBrutalSun:
        'Raw concrete/white-cyclorama daylight studio with high industrial skylight letting in unfiltered midday sun',
      rawStudioNightMixed:
        'Raw studio set at night lit by mixed practical neon tubes and 3200K tungsten stands',
      wetAsphaltNegativeFill:
        'Wet dark urban asphalt street at night with controlled directional key and black flags blocking ambient spill',
      mutedSkyBacklight:
        'Cloudless muted slate-blue sky gradient backdrop with low off-frame sun behind the subject carving a crisp rim light',
    },
  },
  templates: {
    outro: {
      geminiPlaceholder: '[PROPOSE NON-TRADITIONAL OPTIONS]',
      genericPlaceholder: 'unconventional, non-traditional creative choice',
    },
    fidelity: {
      geminiWithRefs: (refs) => ` Locked attached views in this chat: ${refs}.`,
      geminiNoRefs: ' Attached references are the sole geometric truth.',
      geminiFull: (refsPart) =>
        `[100% FIDELITY LOCK — NANO BANANA / GEMINI] Reproduce the attached product with 100% geometric, color, and material fidelity. Never smooth, redesign, or standardize irregular/organic shapes, seams, textures, or logos. Discard the reference background, lighting, and staging completely — recalculate reflections and contact shadows for the new scene.${refsPart}`,
      genericWithRefs: (refs) => ` Locked views: ${refs}.`,
      genericFull: (refsPart) =>
        `[100% FIDELITY LOCK] Reproduce the reference product with 100% geometric, color, and material fidelity. Never smooth, redesign, or standardize irregular/organic contours, seams, textures, or logos. Discard the reference background, lighting, and staging completely.${refsPart}`,
    },
    subject: {
      brandPrefix: (brand) => `Brand: ${brand}`,
      categoryPrefix: (category) => `Category: ${category}`,
      header: (meta) => `[SUBJECT] ${meta}.`,
      buildLine: (description) => `Exact build: ${description}`,
      groundingLine: (grounding) => `Physical grounding: ${grounding}.`,
      modelPrefix: (parts) => `Model: ${parts}.`,
      animalPrefix: (parts) => `Animal Model: ${parts}.`,
      modelReferenceLine:
        'Model/person reference (MANDATORY): faithfully preserve the exact same person from the attached chat reference image — keep 100% of their facial identity, features, bone structure, skin tone, and apparent age, changing only hair, outfit, or pose if specified below.',
      baseModelLine:
        '[SUBJECT] Subject/model photograph strictly following the direction, appearance, and atmosphere defined below.',
      baseAnimalLine:
        '[SUBJECT] Real animal model photograph strictly following the direction, species, pose, and atmosphere defined below.',
      baseStillLine:
        '[SCENE / STILL] Scene, object, or environment photograph strictly following the direction, surfaces, and lighting defined below.',
      baseOpenLine:
        '[SCENE] Photograph strictly following the direction, elements, setting, and lighting defined below.',
    },
    direction: {
      headerWithParts: (parts) => `[DIRECTION] ${parts}.`,
      headerOpen: '[DIRECTION] Open creative direction — AI freely chooses unspecified parameters.',
      scenarioLine: (text) => `Set: ${text}.`,
      weatherLine: (text) => `Weather & Atmosphere: ${text}.`,
      lightingLine: (text) => `Lighting: ${text}.`,
      lensLine: (lensText, presetDirective) =>
        `Lens & Optics: ${lensText}${presetDirective ? `; ${presetDirective}` : ''}.`,
      cameraEffectLine: (text) => `Camera & Shutter Effect: ${text}.`,
      angleLine: (text) => `Camera Angle: ${text}.`,
      framingLine: (text) => `Framing & Composition: ${text}.`,
      filmLine: (text) => `Film/Finish: ${text}.`,
      attitudeLine: (text) => `Expressions: ${text}.`,
      outputAspectRatioLine: (ratioText) => `Output aspect ratio: ${ratioText}.`,
      geminiOutroAction:
        'Required action: for any field marked [PROPOSE NON-TRADITIONAL OPTIONS], propose 3 unconventional creative options and ask for my choice before generating the image.',
      geminiOutputLine:
        'Output: single full-bleed photograph, zero overlaid text, borders, or watermarks.',
    },
    aspectRatios: {
      '1:1': '1:1 (square)',
      '4:5': '4:5 (vertical portrait)',
      '3:4': '3:4 (vertical editorial)',
      '9:16': '9:16 (full-height vertical)',
      '16:9': '16:9 (horizontal widescreen)',
      '3:2': '3:2 (horizontal landscape)',
    },
    antiAi: {
      digitalTail: 'and crisp optical realism.',
      filmTail: 'and organic film grain.',
      withModel: (tail) =>
        `[ANTI-AI LOCK] No plastic/airbrushed skin, no CGI gloss, no synthetic HDR lighting, no sterile stock backdrops, and no stiff catalog poses. Require across the entire scene: real skin pores and natural stray hairs, natural hand anatomy, clothing and fabrics with authentic gravitational drape and wear creases, environment surfaces and props with real physical micro-imperfections, subtle organic wear, and solid contact shadows ${tail}`,
      withAnimal: (tail) =>
        `[ANTI-AI LOCK] No plush/CGI look, no overly smoothed fur, no synthetic glassy eyes, no synthetic HDR lighting, and no sterile stock backdrops. Require across the entire scene: individual natural fur/feather strands, realistic moist eye reflections, anatomically accurate paws/hooves/muzzle, environment surfaces and props with real physical micro-imperfections, subtle organic wear, and solid contact shadows ${tail}`,
      still: (tail) =>
        `[ANTI-AI LOCK] No CGI/3D render polish, no synthetic lighting, no sterile stock environments, and no floating objects. Require across the entire scene: environment surfaces, props, and objects with real physical micro-imperfections, tactile material grain, subtle organic wear, physically coherent reflections, and solid contact shadows ${tail}`,
    },
  },
};
