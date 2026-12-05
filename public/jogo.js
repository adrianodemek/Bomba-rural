// src/config/balance.js
var BALANCE = {
  // 720×1600 ≈ formato dos celulares de hoje (9:20). Em telas mais largas sobram faixas nas laterais.
  screen: { width: 720, height: 1600 },
  // Faixas verticais da tela (em pixels da resolução base).
  layout: {
    safeTop: 0,
    // respiro no topo: 0 — sem viewport-fit=cover o navegador já põe o jogo abaixo da câmera/entalhe
    topBarH: 108,
    stageBarY: 108,
    stageBarH: 68,
    arenaY: 176,
    arenaH: 800,
    dockY: 976,
    dockH: 436,
    // painel da equipe: meta, equipes, Poder, cartões e ações rápidas
    objH: 46,
    // barra da Jornada / próximo objetivo, no topo do painel da equipe
    tabsY: 1412,
    tabsH: 188,
    modalDY: 160,
    // janelas (desenhadas para 1280 de altura) descem isso para ficar no meio da tela
    hud: { gold: [36, 54], crystal: [306, 54], cage: [450, 54], ore: [576, 54], bag: [576, 54] }
    // ícones da barra do topo (ouro · cristais · gaiolas · coroa · troféu · ajustes)
  },
  // pillars: false = mapa livre, sem blocos fixos (os heróis só desviam dos objetos).
  grid: { cols: 13, rows: 15, tile: 48, spriteScale: 3, pillars: false, offsetY: 57 },
  // offsetY: distância do topo da área da arena até a 1ª linha (casa com o cenário desenhado)
  stage: {
    fillChance: 0.39,
    // chance de um tile livre ter objeto (0,39 sem blocos fixos ≈ mesma quantidade de antes)
    weights: { rock: 60, tree: 22, vein: 14, chest: 4 },
    // sorteio do tipo de objeto
    baseHp: { rock: 12, tree: 9.5, vein: 24, chest: 36 },
    // ×1,18 (04/12): o Poder recomendado passa a ser o real (100% ≈ 2★)
    // Vida dos objetos: (1 + 0,35 × fase) × 1,015^fase (conta mundos anteriores). A parte composta faz os
    // mundos finais exigirem mais preparo; o ouro acompanha a vida, então farmar sempre rende.
    hpGrowthPerStage: 0.35,
    hpCompound: 1.015,
    stagesPerWorld: 24,
    worldsPerDifficulty: 5,
    // mundos em cada dificuldade (igual a WORLDS.length)
    difficultyStart: 0.3,
    // cada dificuldade nova começa com ~30% da vida do fim da anterior
    zonesPerWorld: 3,
    // 3 zonas de 8 fases (cenários diferentes)
    // Estrelas por tempo: 3★ até (objetos × par3 + extra do chefe) segundos; 2★ até o dobro.
    starPar3PerObject: 0.9,
    // ~1 bomba por objeto = 3★; no nível certo da fase (2 a 3 bombas) dá 2★
    starPar2Mult: 1.5,
    // 2★ até 1,5× o tempo das 3★ (era 2×). Medido no jogo (04/12): 70% do Poder recomendado = 1★, 100% = 2★, ~120% = 3★
    // Começo mais suave (alcance 1): nas primeiras fases do jogo os objetos têm menos vida
    // e o tempo das estrelas é mais folgado. O efeito some aos poucos até a fase 'stages'.
    earlyEase: { stages: 10, hpMult: 0.65, parMult: 1.6 },
    starBossExtraSec: 45,
    starCrystal: 1,
    // cristais por estrela nova
    starMilestones: [24, 48, 72],
    // estrelas num mundo (por dificuldade) que dão prêmio
    // Dureza dos objetos (% do dano bloqueado). A Penetração ignora parte dela.
    hardness: { perStage: 35e-4, perWorld: 0.06, perDifficulty: 0.06, max: 0.6 },
    clearPauseMs: 2200,
    // pausa da tela "Fase concluída!"
    // Tiles sempre livres (onde os heróis entram em campo).
    spawn: [[6, 14], [5, 14], [7, 14], [6, 13], [4, 14], [8, 14], [3, 14], [9, 14], [6, 12]]
  },
  bomb: { fuseMs: 1500, chainDelayMs: 70 },
  // Chefe Cristal: última fase de cada mundo.
  boss: {
    hp: 500,
    // × o crescimento de HP da fase
    timeSec: 180,
    // se a fase do chefe não acabar nesse tempo: DERROTA (a fase recomeça)
    retreatAfter: 2,
    // derrotas seguidas: a equipe volta para a fase anterior e junta ouro (avanço automático)
    freeUntilWorld: 1,
    // Fácil, mundos 1–2: chefe sem tempo-limite (tutorial)
    fillMult: 0.5,
    // metade dos objetos comuns na fase do chefe
    tile: [6, 7],
    // casa de baixo, no meio
    size: [3, 2],
    // ocupa 3 casas de largura × 2 de altura (ninguém passa por ele)
    crystals: 15,
    // prêmio na 1ª vitória (+ 1 gema, 1 baú e 1 gaiola)
    cages: 1
  },
  hero: {
    idleRetryMs: 450,
    plantMs: 180,
    energyPerBomb: 1
  },
  // ---------- Atributos ----------
  // Ataque = dano da bomba · Energia = estamina (cada bomba gasta energyPerBomb)
  // Velocidade → tiles/s = moveBase + velocidade / moveDiv
  // Sorte (%) = chance de loot dobrado; também soma nas chances dos baús
  // Crítico (%) e Dano crítico (%) · Penetração (%) ignora parte da dureza
  // Recarga (%) encurta o pavio das bombas
  attributes: {
    ids: ["attack", "energy", "speed", "luck", "critChance", "critDamage", "penetration", "cooldown"],
    perPoint: {
      // quanto cada ponto distribuído soma
      attack: 0.3,
      energy: 2,
      speed: 1,
      luck: 0.25,
      // Ataque por ponto é baixo: o forte do Ataque vem do nível
      critChance: 0.25,
      critDamage: 2,
      penetration: 0.25,
      cooldown: 0.25
    },
    caps: { luck: 100, critChance: 75, penetration: 80, cooldown: 50 },
    moveBase: 0.9,
    // herói inicial (Velocidade 40) ≈ 2,2 casas/s; antes 3,2 parecia correr com os heróis pintados
    moveDiv: 30,
    maxMoveSpeed: 4.2,
    // teto de casas por segundo (antes 6,5)
    // Alcance da bomba (em casas): papel + raridade + marcos de evolução.
    // +1 ao chegar em cada nível de levelSteps e +1 com starStep estrelas (fusão). Nunca passa de max.
    // Alcance (04/12): todo herói começa com 1; +1 com 3 estrelas; +1 com Explosão Larga no nível 5; teto 3.
    // Dano por casa de distância: 1ª 100%, 2ª 50%, 3ª 25%. Os marcos de nível dão Ataque em vez de alcance.
    range: { starStep: 3, blastLevel: 5, max: 3, falloff: [1, 0.5, 0.25] },
    attackMilestones: { levels: [10, 30, 100, 250], pct: 0.05 },
    pointsPerLevel: 3,
    abilityPointEvery: 25,
    // 1 ponto de habilidade no nível 1 e mais 1 a cada 25 níveis
    abilityMax: 10,
    abilityResetCost: 2e3,
    // ouro × despertar+1
    resetCostPerLevel: 50,
    // reset dos pontos = 50 ouro × nível
    // Poder (nota geral) = soma de atributo × peso.
    powerWeights: {
      attack: 4,
      energy: 1.5,
      speed: 1,
      luck: 6,
      critChance: 5,
      critDamage: 1,
      penetration: 5,
      cooldown: 6
    }
  },
  // Atributos base por papel (Comum, Rank C, nível 1) + passiva do papel.
  roles: {
    attacker: {
      base: { attack: 12, energy: 30, speed: 40, luck: 1, critChance: 5, critDamage: 50, penetration: 2, cooldown: 0 },
      range: 1
    },
    support: {
      base: { attack: 8, energy: 40, speed: 42, luck: 2, critChance: 3, critDamage: 40, penetration: 1, cooldown: 4 },
      range: 1,
      auraPct: 0.15,
      auraPctPerRarity: 0.05,
      auraRadius: 3
    },
    collector: {
      base: { attack: 7, energy: 35, speed: 48, luck: 6, critChance: 3, critDamage: 40, penetration: 0, cooldown: 2 },
      range: 1,
      collect: 0.5,
      collectRadius: 3
    },
    specialist: {
      base: { attack: 9, energy: 30, speed: 40, luck: 2, critChance: 4, critDamage: 50, penetration: 5, cooldown: 2 },
      range: 1,
      pierce: 1
    }
  },
  // Raridades, da mais comum à mais rara (índice 0 a 4).
  // mult: Ataque e Energia · pctMult: atributos em % · speedMult: Velocidade
  rarities: [
    { mult: 1, pctMult: 1, speedMult: 1, bombs: 1, summonChance: 60 },
    { mult: 1.3, pctMult: 1.15, speedMult: 1.05, bombs: 1, summonChance: 25 },
    { mult: 1.7, pctMult: 1.3, speedMult: 1.1, bombs: 2, summonChance: 11 },
    { mult: 2.3, pctMult: 1.5, speedMult: 1.15, bombs: 2, summonChance: 3.5 },
    { mult: 3.2, pctMult: 1.75, speedMult: 1.2, bombs: 3, summonChance: 0.5 }
  ],
  // Rank = qualidade da rolagem na invocação, separada da raridade (E pior, S melhor).
  ranks: [
    { name: "E", mult: 0.85, weight: 25 },
    { name: "D", mult: 0.92, weight: 25 },
    { name: "C", mult: 1, weight: 22 },
    { name: "B", mult: 1.08, weight: 15 },
    { name: "A", mult: 1.16, weight: 9 },
    { name: "S", mult: 1.25, weight: 4 }
  ],
  levels: {
    max: 500,
    attackPerLevel: 0.06,
    // +6% de Ataque por nível
    milestoneEvery: 25,
    // marco de nível: a cada 25 níveis o Ataque do herói × milestoneMult
    milestoneMult: 1.6,
    // 05/12: máx. 5 em campo e equipe única na Campanha; simulado: Inferno no dia 65
    energyPerLevel: 0.03,
    // +3% de Energia por nível
    speedPerLevel: 6e-3,
    // +0,6% de Velocidade por nível (nível 100 ≈ +60%)
    baseCost: 20,
    // custo do nível 1→2, multiplicado por (1 + raridade)
    costGrowth: 1.16,
    // até o nível 60: base × 1.16^(nível-1)
    softCapLevel: 60,
    // depois: × (nível / 60)^3 × lateGrowth^(nível − 60)
    lateGrowth: 1.014,
    // +1,4% por nível depois do 60 (1.013 antes do Poder efetivo: equipes mais bem montadas avançavam ~15% mais rápido)
    // Despertar: a cada 100 níveis o herói trava até despertar (gasta ouro + essência).
    awakenEvery: 100,
    awakenLevels: 5,
    // ouro do despertar = custo de 5 níveis naquele ponto (um marco, não só um clique)
    awakenEssence: 10
    // essência = 10 × (despertar+1)² × (1 + raridade): Lendário 40/160/360/640 (1.200 até o nv 500)
  },
  // Liberar herói devolve essência (por raridade), × (1 + estrelas).
  release: { essence: [1, 2, 5, 15, 50] },
  roster: {
    startSlots: 15,
    // limite de heróis no elenco
    slotsPerUpgrade: 5,
    upgradeCost: 6e4,
    // piso: 60 mil × 4^compras
    upgradeGrowth: 4,
    stageCost: 30,
    // ...ou 30 × 3^compras fases de ouro do ponto mais avançado (30 · 90 · 270 · 810…)
    stageGrowth: 3
  },
  stars: { max: 3, bonusPerStar: 0.15, speedPerStar: 0.06 },
  // +15% em Ataque, Energia e atributos em %; +6% em Velocidade
  ai: {
    valueByType: { rock: 1, tree: 1, vein: 3, chest: 5, boss: 6 },
    // o quanto a IA "quer" cada objeto
    distanceBias: 1.5,
    // maior = liga menos para distância
    finishBonus: 2,
    // multiplica o valor se a bomba destrói o objeto
    roleBonus: {
      // preferências extras por papel
      attacker: { highHp: 0.25 },
      // +25% de valor por HP restante acima de 1
      collector: { vein: 2, chest: 2 }
      // dobra o valor de veios e baús
    }
  },
  loot: {
    goldPerHp: 0.065,
    // 05/12: junto com o máx. 5 em campo; simulado: Inferno no dia 65
    typeMult: { rock: 1, tree: 1, vein: 3, chest: 8, boss: 1 },
    rewardGrowthPerStage: 0.12,
    coinFlyMs: 550,
    maxCoinsPerDrop: 4,
    // Cristais e gaiolas vêm sobretudo de conquistas de 1ª vez (fase nova, estrela, chefe), missões e presentes.
    // Farmar uma fase repetida rende ouro; cristal e gaiola ali são raros.
    chestCrystalChance: 0.05,
    // baú da arena solta 1 cristal (+ 20% da Sorte)
    chestCageChance: 25e-4,
    // baú da arena solta 1 gaiola (+ 5% da Sorte) — ~1 por dia de farm
    chestLuckShare: { crystal: 0.2, cage: 0.05 },
    chestKeyChance: 0.25,
    // baú solta 1 chave
    veinMineral: 1,
    // veio solta minério do mundo…
    veinMineralChance: 0.4,
    // …com esta chance (Sorte e Garimpo dobram)
    stageClearCrystals: 1,
    // cristais na 1ª vez que conclui a fase (repetir não dá)
    cageEveryStages: 6,
    // 1 gaiola na 1ª vez que conclui as fases 6, 12, 18 e 24
    keyEveryStages: 5,
    // 1 chave a cada N fases concluídas
    rewardChestEvery: 6
    // baú de recompensa na 1ª vez que conclui a fase 6, 12, 18, 24
  },
  // Multiplicadores por dificuldade (Fácil → Inferno).
  difficulties: [
    // hp = vida no FIM da dificuldade (× fim do Fácil); o começo é stage.difficultyStart (30%) do fim da anterior.
    // reward = ouro. Calibrado no simulador de 60 dias (ferramentas/balanceamento/semana.mjs): quem joga 3 h/dia
    // chega ao Normal no dia 2, Difícil ~14, Pesadelo ~33, Inferno ~58 (Pólvora multiplicando 1,02 por nível, 4000 × 1,21^nível).
    { hp: 1, reward: 1 },
    { hp: 50, reward: 35 },
    { hp: 700, reward: 350 },
    { hp: 6500, reward: 2600 },
    { hp: 55e3, reward: 16e3 }
  ],
  // Baú de recompensa (abre com 1 chave).
  rewardChest: {
    goldPerStage: 40,
    // ouro = 40 × índice da fase × recompensa da dificuldade
    crystals: [2, 4],
    minerals: [8, 15],
    cageChance: 0.3
  },
  // ---------- Equipamento ----------
  items: {
    inventoryMax: 100,
    rarityWeights: [50, 28, 15, 6, 1],
    // Comum → Mítico
    rarityMult: [1, 1.4, 1.9, 2.6, 3.5],
    affixCount: [1, 1, 2, 2, 3],
    // atributos extras por raridade
    affixMult: 0.6,
    // extra vale 60% do principal (×0,7 a 1,0 sorteado)
    setChance: 0.4,
    // Raro ou melhor: chance de ser peça de conjunto
    setMinRarity: 2,
    // Valor base de cada atributo num item de nível 1.
    base: { attack: 3, energy: 6, speed: 3, luck: 1, critChance: 1, critDamage: 6, penetration: 1.5, cooldown: 1.5 },
    flatPerLevel: 0.05,
    // Ataque/Energia/Velocidade: +5% por nível de item
    pctPerLevel: 0.01,
    // atributos em %: +1% por nível de item
    plusBonus: 0.08,
    // +8% por +1 de forja
    starBonus: 0.15,
    // +15% por estrela
    // Nível do item = índice da fase + 50 por dificuldade (máx. 300).
    levelPerDifficulty: 50,
    // Drops lacrados
    // 02/12: vinha ~145 lacrados por dia (sorte alta = quase todo baú dava lacrado). Agora a sorte/árvore só
    // ajudam um pouco e há um teto por baú. Os garantidos (chefe, baú de recompensa, Abismo, passe) não mudam.
    // Simulado (jogador dedicado, ~3 h/dia): ~15 lacrados por dia, ~890 em 60 dias (antes ~8.800).
    chestSealedChance: 0.012,
    chestSealedLuckShare: 0.1,
    // parte da sorte (+ árvore + Caça-Tesouro) que vira chance de lacrado
    chestSealedMax: 0.03,
    // teto da chance de lacrado por baú
    stageSealedChance: 0.02,
    rewardChestSealed: 1,
    // Equipamentos exclusivos de classe (src/data/exclusive.js): só a classe dona equipa, valem mais e são negociáveis.
    exclusive: {
      bonus: 0.2,
      // +20% em todos os atributos do item
      revealChance: 0.03,
      // qualquer lacrado comum: chance de sair exclusivo
      // Mítico é sempre exclusivo de uma classe sorteada (drop, lacrado e Altar Lendário → Mítico).
      bossFirst: 1,
      // 1ª vitória em cada chefe: 1 lacrado exclusivo garantido
      bossChance: 0.3,
      // vitórias seguintes no chefe: chance de 1 lacrado exclusivo
      rewardChestChance: 0.1,
      // baú de recompensa: o lacrado sai exclusivo
      abyssChance: 0.12
      // baú da arena no Abismo: o lacrado sai exclusivo
    }
  },
  // ---------- Gemas ----------
  gems: {
    maxLevel: 15,
    mergeCount: 3,
    // 3 iguais → 1 do nível seguinte
    mergeGold: 200,
    // ouro por fusão = 200 × 2,5^(nível-1)
    mergeGoldGrowth: 2.5,
    growth: 1.4,
    // valor × 1,4 a cada nível
    base: { attack: 4, energy: 8, speed: 3, luck: 0.5, critChance: 0.5, critDamage: 5, penetration: 0.75, cooldown: 0.75 },
    sockets: [1, 50, 150],
    // nível do herói que libera cada encaixe
    veinChance: 0.03,
    // veio solta gema (+ Sorte)
    chestChance: 0.08,
    // baú da arena solta gema (+ Sorte)
    rewardChest: 1,
    // baú de recompensa sempre dá 1
    levelPerStages: 100,
    // nível da gema que cai = 1 + índice da fase / 100 + dificuldade
    // Fusão também gasta minério: níveis 1–3 Pirita, 4–6 Âmbar, 7–9 Gelo Eterno, 10–12 Ferro, 13–15 Ametista.
    // Quantidade = 2 × 1,35^(nível-1) (nível 1: 2 · nível 7: 12 · nível 14: 99).
    mergeMineralBase: 2,
    mergeMineralGrowth: 1.35,
    mineralTierLevels: 3
  },
  // Troca de minério do Mascate Tião (Mercado): dá 10 de um, recebe 6 de outro (taxa de 40%).
  mineralTrade: { give: 10, get: 6 },
  // ---------- Altar de combinação ----------
  altar: {
    items: 5,
    // 5 itens iguais (espaço e raridade) → 1 da raridade seguinte
    heroes: 3,
    // 3 heróis da mesma raridade → 1 aleatório da seguinte
    // Custo em "fases de ouro" (ouro de uma fase): itens pela fase onde caíram, heróis pela fase atual.
    // Comum→Incomum · Incomum→Raro · Raro→Lendário · Lendário→Mítico
    // 01/12: bem mais caro (antes 1·3·10·30 e 3·10·40·150 — o Altar levava só 1–2% do ouro e dava Lendários de graça).
    itemStages: [3, 10, 40, 150],
    heroStages: [8, 35, 180, 900],
    // Chance de dar certo por raridade de origem (Comum→Incomum … Lendário→Mítico). Se falhar, as peças voltam
    // e só o ouro se perde. Bênção do Guardião: item sai com +3 de forja, herói nasce com 1 estrela.
    chance: [1, 0.9, 0.7, 0.5],
    blessChance: 0.1,
    blessForge: 3,
    stageGold: 94,
    // ouro de uma fase no nível 1 (a escala da fase multiplica)
    // Piso = preço antigo (vale no começo, para não sair fazendo heróis e itens de graça):
    itemMinGold: 500,
    itemMinGrowth: 4,
    // itens: 500 · 2 mil · 8 mil · 32 mil
    heroMinGold: 2e3,
    heroMinGrowth: 5
    // heróis: 2 mil · 10 mil · 50 mil · 250 mil
  },
  forge: {
    maxPlus: 15,
    // Chance de sucesso para chegar em +1 … +15.
    chance: [1, 1, 1, 0.95, 0.9, 0.85, 0.8, 0.7, 0.6, 0.5, 0.42, 0.35, 0.28, 0.22, 0.15],
    breakFrom: 7,
    // a partir do +7, falhar pode quebrar o item
    breakOnFail: 0.3,
    // chance de quebrar quando falha (do +7 em diante)
    // Ouro = base × escala da fase onde o item caiu (fase + dificuldade) × 1,25^plus × (1 + raridade × 0,3).
    // O +1 de um item Comum ≈ 1/3 do ouro de uma fase; levar um Raro até +10 ≈ 25 fases de ouro
    // (em qualquer dificuldade). Minério até +10 de um Raro ≈ 220 (≈ 55 fases de veios do mundo).
    goldBase: 30,
    goldGrowth: 1.25,
    rarityGold: 0.3,
    // Minério = (2 + 1,5 × plus) × (1 + raridade × 0,4)
    mineralBase: 2,
    mineralPerPlus: 1.5,
    rarityMineral: 0.4,
    salvageGold: 5
  },
  // ---------- Abismo Sem Fim (modo infinito competitivo) ----------
  endless: {
    unlockWorld: 0,
    // libera ao concluir este mundo no Fácil
    hpStart: 12,
    // multiplicador de HP na profundidade 1 (≈ fim do Mundo 1)
    hpGrowth: 1.12,
    // +12% de HP a cada profundidade
    armorStart: 0.05,
    armorPerDepth: 6e-3,
    armorMax: 0.75,
    timeLimitSec: 120,
    // tempo para limpar cada profundidade; estourou = fim da descida
    essencePerDepth: 1,
    // essência = 1 + profundidade / 5
    essenceDailyCap: 120,
    // essência do Abismo por dia (descer horas não quebra o Despertar; ~15 min já enchem)
    chestEvery: 10,
    // baú de recompensa + lacrado a cada 10 profundidades
    itemLevelStart: 100
    // nível de item = 100 + profundidade × 2 (máx. 300)
  },
  // ---------- Expedições ----------
  expeditions: {
    slots: 1,
    // grátis: 1 vaga · Passe do Minerador: + premium.expeditionSlots
    hours: [1, 4, 8],
    goldPerPowerHour: 3,
    // ouro = Poder × 3 × horas × (1 + índice da fase / 24)
    crystalsPerHour: 1,
    essencePer2h: 1,
    gemEveryHours: 4,
    sealedEveryHours: 4
  },
  // ---------- Clã (Colosso cooperativo) ----------
  // DESLIGADO até o servidor online existir: a tela mostra uma prévia com um clã de exemplo e os botões só avisam.
  // Para ativar: enabled = true e trocar os dados de src/data/clanPreview.js pelos do servidor.
  clan: {
    enabled: false,
    maxMembers: 20,
    milestones: [1e8, 5e8, 1e9, 25e8, 5e9],
    // dano do clã na semana → baús para todos os membros
    helpsPerDay: 5,
    // ajudas por dia (cada uma: −15 min na expedição do colega, +1 cristal)
    helpMinutes: 15,
    helpCrystals: 1,
    rejoinHours: 24
    // depois de sair, espera para entrar em outro clã
  },
  // ---------- Colosso da semana ----------
  colossus: {
    attemptsPerDay: 3,
    timeSec: 120,
    hp: 1e15,
    // não cai: o objetivo é causar o máximo de dano
    // Prêmio por faixa de dano: faixa = quantas destas metas você passou.
    tiers: [1e3, 1e4, 5e4, 2e5, 1e6, 5e6, 2e7, 1e8, 5e8, 2e9, 1e10, 1e11],
    crystalsPerTier: 1,
    essencePerTier: 2,
    gemFromTier: 3
    // a partir desta faixa vem 1 gema (nível 1 + faixa/2)
  },
  // ---------- Fragmentos Míticos ----------
  // Só nos desafios difíceis. Juntando `need`, forma 1 herói Mítico da classe que o jogador escolher.
  mythShards: {
    need: 100,
    // Simulador (8 dedicados, 60 dias): 1º Mítico formado ~dia 44–48, 2º ~dia 58–60 (+ os da sorte nas gaiolas).
    bossFirst: [0, 0, 3, 8, 15],
    // 1ª vitória num chefe, por dificuldade (Fácil … Inferno)
    bossRepeat: [0, 0, 0, 0, 0],
    // vitórias seguintes (repetir chefe não rende: seria só farmar)
    colossusFromTier: 8,
    // Colosso: 1 fragmento por faixa a partir da 8ª (por tentativa)
    abyssFrom: 15,
    // Abismo: a partir desta profundidade…
    abyssEvery: 10,
    // …1 fragmento a cada 10 profundidades…
    abyssRecord: 1,
    // …e +1 por profundidade nova de recorde
    abyssDailyCap: 4
    // no máximo por dia vindo do Abismo
  },
  // ---------- Temporadas do Abismo (mensais) ----------
  season: {
    crystalsPerDepth: 2,
    essencePerDepth: 1,
    cageEveryDepth: 10
  },
  // ---------- Álbum ----------
  album: { attackPerEntry: 25e-4, goldPerEntry: 25e-4 },
  // ---------- Missões diárias ----------
  daily: {
    count: 3,
    rewardCrystals: 5,
    rewardKeys: 1,
    bonusCages: 1,
    // completar as 3 do dia
    bonusEssence: 15
    // essência: base para quem joga pouco o Abismo (Despertar)
  },
  offline: {
    capHours: 8,
    efficiency: 0.25,
    // fora do jogo rende 25% do ritmo da última sessão (50% dava ~3,4× o ouro do jogo ativo)
    minSeconds: 60,
    // só mostra o popup se ficou fora mais que isso
    rateSmoothing: 0.02,
    // média móvel do ouro por segundo (≈ último minuto)
    mineralsPerHour: 40
    // minério do mundo atual por hora fora do jogo
  },
  upgrades: {
    // Pólvora reforçada: cada nível MULTIPLICA o Ataque de todos por 1,02 (compound); custo 4000 × 1,21^nível.
    // Antes: +3,5% somados por nível a 1500 × 1,2^nível — barata e forte demais no começo (+94% no 1º dia).
    // Agora começa fraca e cresce no fim (simulador, 8 jogadores dedicados: nível 17 no dia 1 = +40%, 77 no dia 30
    // = +360%, 90 no dia 60 = +495%); chegada nas dificuldades igual: Normal dia 2, Difícil 14, Pesadelo 33, Inferno 58.
    power: { baseCost: 4e3, growth: 1.21, attackPct: 0.02, compound: true }
  },
  // Passe do Minerador (Premium). testMode: a compra ativa na hora, sem pagamento (até ligar o modo online).
  premium: {
    testMode: true,
    priceLabel: "R$ 9,90",
    days: 30,
    dailyCrystals: 30,
    // cristais por dia (ao entrar no jogo)
    offlineHours: 4,
    // + horas no limite do ganho offline
    expeditionSlots: 2,
    // + vagas de expedição (total 3 com o Passe)
    recoveryBonus: 0.2
    // + velocidade de recuperação na Casa
  },
  // Passe de Temporada (1 por mês, junto com a temporada do Abismo): 30 níveis com trilha Grátis e trilha Elite.
  // XP vem de jogar todo dia (até 900 por dia); quem joga quase todo dia completa os 30 níveis antes do fim do mês.
  // Prêmios: gold = × ouro de um baú da fase atual · gems/sealed = do nível atual · legend = Gaiola Lendária.
  seasonPass: {
    testMode: true,
    priceLabel: "R$ 14,90",
    levels: 30,
    xpBase: 500,
    xpStep: 15,
    // XP do nível n (1..30) = 500 + 15 × (n − 1) → 21.525 no total (≈ 24 dias jogando tudo)
    xp: {
      mission: 100,
      // cada missão diária coletada
      bonus: 150,
      // as 3 missões do dia
      login: 50,
      // presente diário
      stage: 10,
      // fase concluída
      boss: 40,
      // chefe vencido (além da fase)
      stageDailyCap: 400
      // máximo por dia vindo de fases e chefes
    },
    free: [
      { gold: 3 },
      { keys: 1 },
      { crystals: 10 },
      { essence: 5 },
      { sealed: 1 },
      { gold: 4 },
      { keys: 1 },
      { gems: 1 },
      { crystals: 10 },
      { cages: 1 },
      { gold: 5 },
      { essence: 6 },
      { keys: 2 },
      { sealed: 1 },
      { crystals: 15 },
      { gold: 6 },
      { gems: 1 },
      { essence: 8 },
      { keys: 2 },
      { cages: 1 },
      { gold: 8 },
      { crystals: 15 },
      { sealed: 2 },
      { essence: 10 },
      { gems: 1 },
      { keys: 2 },
      { gold: 10 },
      { crystals: 20 },
      { chests: 1 },
      { cages: 2 }
    ],
    elite: [
      { crystals: 20 },
      { cages: 1 },
      { gold: 6 },
      { gems: 2 },
      { crystals: 25 },
      { sealed: 2 },
      { essence: 10 },
      { chests: 1 },
      { crystals: 25 },
      { cages: 2 },
      { gems: 2 },
      { gold: 10 },
      { crystals: 30 },
      { sealed: 3 },
      { cages: 2 },
      { essence: 15 },
      { chests: 2 },
      { crystals: 30 },
      { gems: 3 },
      { cages: 2 },
      { gold: 15 },
      { sealed: 3 },
      { crystals: 35 },
      { essence: 25 },
      { cages: 3 },
      { gems: 3 },
      { chests: 2 },
      { crystals: 40 },
      { cages: 3 },
      { legend: 1 }
    ]
  },
  gacha: {
    cageCrystalPrice: 60,
    // cristais vêm sobretudo de fases novas, estrelas e conquistas (crescem com o avanço)
    startingCages: 2,
    firstRarity: 2,
    // a primeira invocação da conta vem no mínimo Rara
    pityEvery: 50
    // a cada 50 invocações sem Lendário, a próxima é Lendária garantida
  },
  teams: {
    count: 3,
    startSlots: 3,
    // vagas por equipe no começo
    // Comando do Esquadrão (Metas → Missões): total de estrelas da conta que libera +1 herói em campo por equipe.
    // Calibrado no simulador (dedicado 3 h/dia): 4ª vaga na 1ª sessão, 5ª ~dia 2, 6ª ~dia 6, 7ª ~dia 20, 8ª ~dia 50.
    starSlots: [30, 250, 400, 650, 950, 1250],
    // 05/12: no máximo 5 em campo. As metas de estrelas dão vaga em campo ('field') ou +1 cápsula na Casa ('capsule';
    // se a Casa já estiver completa, vira cristais).
    starRewards: ["field", "capsule", "field", "capsule", "capsule", "capsule"],
    maxField: 5,
    capsuleFallbackCrystals: 100,
    // Equipe 0 = Campanha (cada herói numa só). 1 = formação do Colosso, 2 = formação do Abismo: o mesmo herói pode
    // estar nas duas; liberam junto com o Colosso/Abismo. Formação vazia = entra a equipe da Campanha.
    unlockWorld: [null, null, null],
    readyRatio: 0.5,
    // herói entra em campo com pelo menos 50% de energia
    checkEverySec: 1
  },
  house: {
    capsules: 9,
    startUnlocked: 3,
    // Cápsulas: 4ª ≈ fim do Mundo 1 · 5ª ≈ Mundo 2 · 6ª ≈ Mundo 3 · 7ª ≈ Mundo 4 · 8ª ≈ Mundo 5 · 9ª ≈ Normal.
    // Cada uma custa ~20–35% de todo o ouro ganho até o ponto em que ela faz falta (conferido no simulador):
    // 6 mil · 39 mil · 254 mil · 1,65 mi · 10,7 mi · 69,6 mi.
    capsuleBaseCost: 6e3,
    // custo da 4ª cápsula
    capsuleCostGrowth: 6.5,
    recoverSecs: 60,
    // tempo para encher a energia numa cápsula
    outsideRate: 0.25,
    // fora da cápsula recupera a 25% da velocidade
    // Recuperação: +15% de velocidade por nível, até o nível 20 (+300%). Custo = o maior entre 2500 × 2^nível
    // e 25 × 1,1^nível fases de ouro do ponto mais avançado da conta (Economy.bestStageGold): continua pesando
    // o jogo todo. Simulador (3 h/dia): nível ~4 no dia 3, ~9 no dia 7, ~13 no dia 14, ~16 no dia 60.
    recoveryUpgrade: { baseCost: 2500, growth: 2, bonus: 0.15, maxLevel: 20, stageCost: 25, stageGrowth: 1.1 },
    offlineCapHours: 8
    // recuperação de energia com o jogo fechado
  },
  // Presente diário (7 dias, não precisa ser seguido). gold = × (ouro de um baú da fase atual).
  login: {
    goldMin: 150,
    days: [
      { gold: 3 },
      { crystals: 30 },
      { cages: 1 },
      { gold: 6, keys: 2 },
      { crystals: 60 },
      { cages: 2 },
      { legend: 1 }
    ]
  },
  // Baú de retorno: além do ouro offline, quem volta depois de um tempo ganha um bônus.
  comeback: {
    minHours: 2,
    crystalsPerHour: 2,
    crystalsMax: 60,
    cageAt: [12, 72],
    // 1 gaiola a partir de 12 h fora, outra a partir de 3 dias
    keyAt: 24,
    // 1 chave a partir de 1 dia fora
    maxHours: 168
    // conta no máximo 7 dias
  },
  // Poder recomendado por fase (ver systems/Difficulty.js).
  // Por herói: otherBase × peso^otherExp + attackWeight × attackBase × peso × slack. × heroes. Chefe × bossMult.
  // Verde: Poder da equipe ≥ recomendado · Amarelo: ≥ warn × recomendado · Vermelho: abaixo.
  // Poder = dano efetivo (multiplica Ataque, crítico, penetração, bombas, alcance, ritmo e habilidades de dano;
  // a equipe soma a aura e as habilidades da Engenheira). Recomendado = need × fator da fase (vida ÷ dureza) × heróis.
  // Calibrado no jogo: equipe com 100% do recomendado limpa a fase perto do tempo de 3★ (2★ garantidas).
  power: {
    heroes: 3,
    bossMult: 1.25,
    warn: 0.8,
    k: 4,
    need: 9,
    // need = Ataque efetivo por herói na fase de fator 1
    refArmor: 0.3,
    // dureza de referência para o valor da Penetração no Poder do herói
    bombStep: 0.08,
    rangeStep: 0.08,
    // bomba extra: o herói quase sempre foge da 1ª antes de plantar outra (+8%) · +8% por casa de alcance
    speedRef: 2.3,
    speedExp: 0.3,
    // andar mais rápido ajuda pouco (o tempo é mais das bombas)
    fuseCut: 0.5,
    // Recarga (pavio mais curto)
    auraCover: 0.4
    // fração do tempo em que os aliados estão dentro da aura
  },
  // Abas que abrem aos poucos: fase do Mundo 1 (Fácil) que precisa estar concluída.
  unlocks: { inventory: 2, forge: 2, skills: 5, house: 9 },
  save: { key: "bomba-rural-save", testKey: "bomba-rural-teste", version: 13, intervalMs: 1e4 },
  juice: { shakeIntensity: 25e-4, shakeMs: 80, debrisCount: 6 }
};

// src/config/display.js
function pickRes() {
  try {
    const dpr = window.devicePixelRatio || 1;
    const W33 = BALANCE.screen.width, H3 = BALANCE.screen.height;
    const vw = window.innerWidth || W33, vh = window.innerHeight || H3;
    const shown = Math.min(vh, vw * H3 / W33) * dpr;
    let r = shown / H3;
    r = Math.min(2, Math.max(0.5, r || 2));
    const touch = (navigator.maxTouchPoints || 0) > 0 && Math.min(window.screen?.width || 9999, window.screen?.height || 9999) < 900;
    if (touch) r = Math.min(r, 1.25);
    const mem = navigator.deviceMemory;
    if (mem && mem <= 2) r = Math.min(r, 1);
    else if (mem && mem <= 4) r = Math.min(r, 1.15);
    return Math.round(r * 100) / 100;
  } catch (e) {
    return 2;
  }
}
var RES = pickRes();
function setupCamera(scene) {
  scene.cameras.main.setZoom(RES).centerOn(BALANCE.screen.width / 2, BALANCE.screen.height / 2);
}
var factory = Phaser.GameObjects.GameObjectFactory.prototype;
var originalText = factory.text;
factory.text = function text(x, y, value, style) {
  const t = originalText.call(this, x, y, value, { resolution: RES, ...style || {} });
  t.texture?.setFilter?.(Phaser.Textures.FilterMode.LINEAR);
  return t;
};
{
  const TS = Phaser.GameObjects.TextStyle.prototype;
  const same = (name, test) => {
    const orig = TS[name];
    TS[name] = function(...a) {
      return test.call(this, ...a) ? this.parent : orig.apply(this, a);
    };
  };
  same("setColor", function(c) {
    return this.color === c;
  });
  same("setFill", function(c) {
    return this.color === c;
  });
  same("setStroke", function(c, t) {
    return this.stroke === c && (t === void 0 || this.strokeThickness === t);
  });
  same("setAlign", function(a) {
    return this.align === (a || "left");
  });
  same("setFontStyle", function(f) {
    return this.fontStyle === f;
  });
  same("setFontSize", function(n) {
    return this.fontSize === (typeof n === "number" ? `${n}px` : n);
  });
  same("setWordWrapWidth", function(w, adv) {
    return this.wordWrapWidth === w && (adv === void 0 || this.wordWrapUseAdvanced === !!adv);
  });
  same("setBackgroundColor", function(c) {
    return this.backgroundColor === c;
  });
}

// src/scenes/BootScene.js
var BootScene = class extends Phaser.Scene {
  constructor() {
    super("Boot");
  }
  create() {
    this.input.addPointer(1);
    this.scene.start("Preload");
  }
};

// src/config/assets.js
var heroKeys = [];
for (let n = 0; n < 8; n++) {
  for (const dir of ["down", "up", "side"]) {
    for (const f of [0, 1]) heroKeys.push(`hero${n}_${dir}_${f}`);
  }
}
var worldKeys = [];
for (let w = 0; w < 5; w++) {
  worldKeys.push(`floor_w${w}_0`, `floor_w${w}_1`, `pillar_w${w}`, `rock_w${w}`, `vein_w${w}`, `tree_w${w}`, `ore_${w}`, `boss_w${w}`);
}
var itemKeys = ["sealed", "gem_empty", ...["ruby", "sapphire", "quartz", "emerald", "tourmaline", "topaz", "onyx", "aquamarine"].map((g) => `gem_${g}`)];
for (const slot of ["weapon", "gloves", "helm", "armor", "pants", "boots", "ring", "necklace", "flask"]) {
  for (let r = 0; r < 5; r++) itemKeys.push(`item_${slot}_${r}`);
  itemKeys.push(`item_${slot}_empty`);
}
var ASSET_MANIFEST = [
  ...worldKeys,
  ...itemKeys,
  "chest",
  "key",
  "crack_1",
  "crack_2",
  "bomb_0",
  "bomb_1",
  "boom_0",
  "boom_1",
  "boom_2",
  "boom_3",
  "coin",
  "crystal",
  "cage",
  "cage_open",
  "star",
  "star_empty",
  "debris",
  "spark",
  "role_attacker",
  "role_support",
  "role_collector",
  "role_specialist",
  "icon_forge",
  "icon_skills",
  "icon_map",
  "icon_house",
  "icon_bag",
  "icon_market",
  "icon_lock",
  "icon_gear",
  "icon_trophy",
  ...heroKeys
].map((key) => ({ key, file: null }));

// src/config/hdArt.js
var HD_MANIFEST = [["vein_w0", 16, 20, 0.6], ["vein_w0_i1", 16, 20, 0.6], ["vein_w0_i2", 16, 20, 0.6], ["vein_w0_i3", 16, 20, 0.6], ["vein_w0_i4", 16, 20, 0.6], ["vein_w0_i5", 16, 20, 0.6], ["vein_w0_i6", 16, 20, 0.6], ["vein_w0_i7", 16, 20, 0.6], ["vein_w0_d1", 16, 20, 0.6], ["vein_w0_d2", 16, 20, 0.6], ["chest", 16, 20, 0.6], ["chest_i1", 16, 20, 0.6], ["chest_i2", 16, 20, 0.6], ["chest_i3", 16, 20, 0.6], ["chest_i4", 16, 20, 0.6], ["chest_i5", 16, 20, 0.6], ["chest_i6", 16, 20, 0.6], ["chest_i7", 16, 20, 0.6], ["chest_d1", 16, 20, 0.6], ["chest_d2", 16, 20, 0.6], ["bomb_0", 16, 16, 0.5], ["bomb_1", 16, 16, 0.5], ["boom_0", 22, 22, 0.5], ["boom_1", 22, 22, 0.5], ["boom_2", 22, 22, 0.5], ["boom_3", 22, 22, 0.5], ["fx_glow", 0, 0, 0], ["fx_cart_w0", 0, 0, 0, 38, 30], ["fx_spark_w0", 0, 0, 0, 9, 9], ["vein_w1", 16, 20, 0.6], ["vein_w1_i1", 16, 20, 0.6], ["vein_w1_i2", 16, 20, 0.6], ["vein_w1_i3", 16, 20, 0.6], ["vein_w1_i4", 16, 20, 0.6], ["vein_w1_i5", 16, 20, 0.6], ["vein_w1_i6", 16, 20, 0.6], ["vein_w1_i7", 16, 20, 0.6], ["vein_w1_d1", 16, 20, 0.6], ["vein_w1_d2", 16, 20, 0.6], ["fx_cart_w1", 0, 0, 0, 38, 30], ["fx_spark_w1", 0, 0, 0, 9, 9], ["vein_w2", 16, 20, 0.6], ["vein_w2_i1", 16, 20, 0.6], ["vein_w2_i2", 16, 20, 0.6], ["vein_w2_i3", 16, 20, 0.6], ["vein_w2_i4", 16, 20, 0.6], ["vein_w2_i5", 16, 20, 0.6], ["vein_w2_i6", 16, 20, 0.6], ["vein_w2_i7", 16, 20, 0.6], ["vein_w2_d1", 16, 20, 0.6], ["vein_w2_d2", 16, 20, 0.6], ["fx_cart_w2", 0, 0, 0, 38, 30], ["fx_spark_w2", 0, 0, 0, 9, 9], ["vein_w3", 16, 20, 0.6], ["vein_w3_i1", 16, 20, 0.6], ["vein_w3_i2", 16, 20, 0.6], ["vein_w3_i3", 16, 20, 0.6], ["vein_w3_i4", 16, 20, 0.6], ["vein_w3_i5", 16, 20, 0.6], ["vein_w3_i6", 16, 20, 0.6], ["vein_w3_i7", 16, 20, 0.6], ["vein_w3_d1", 16, 20, 0.6], ["vein_w3_d2", 16, 20, 0.6], ["fx_cart_w3", 0, 0, 0, 38, 30], ["fx_spark_w3", 0, 0, 0, 9, 9], ["vein_w4", 16, 20, 0.6], ["vein_w4_i1", 16, 20, 0.6], ["vein_w4_i2", 16, 20, 0.6], ["vein_w4_i3", 16, 20, 0.6], ["vein_w4_i4", 16, 20, 0.6], ["vein_w4_i5", 16, 20, 0.6], ["vein_w4_i6", 16, 20, 0.6], ["vein_w4_i7", 16, 20, 0.6], ["vein_w4_d1", 16, 20, 0.6], ["vein_w4_d2", 16, 20, 0.6], ["fx_cart_w4", 0, 0, 0, 38, 30], ["fx_spark_w4", 0, 0, 0, 9, 9], ["map_w0z0", 0, 0, 0], ["map_w0z1", 0, 0, 0], ["map_w1z0", 0, 0, 0], ["map_w1z1", 0, 0, 0], ["map_w2z0", 0, 0, 0], ["map_w2z1", 0, 0, 0], ["map_w3z0", 0, 0, 0], ["map_w3z1", 0, 0, 0], ["map_w4z0", 0, 0, 0], ["map_w4z1", 0, 0, 0], ["rock_w0z0", 16, 20, 0.6], ["rock_w0z0_d1", 16, 20, 0.6], ["rock_w0z0_d2", 16, 20, 0.6], ["tree_w0z0", 29, 37, 0.7793], ["tree_w0z0_d1", 29, 37, 0.7793], ["tree_w0z0_d2", 29, 37, 0.7793], ["vein_w0z0", 16, 20, 0.6], ["vein_w0z0_d1", 16, 20, 0.6], ["vein_w0z0_d2", 16, 20, 0.6], ["chest_w0z0", 16, 20, 0.6], ["chest_w0z0_d1", 16, 20, 0.6], ["chest_w0z0_d2", 16, 20, 0.6], ["water_w0z0", 0, 0, 0, 92, 1418], ["rock_w0z1", 16, 20, 0.6], ["rock_w0z1_d1", 16, 20, 0.6], ["rock_w0z1_d2", 16, 20, 0.6], ["tree_w0z1", 29, 37, 0.7793], ["tree_w0z1_d1", 29, 37, 0.7793], ["tree_w0z1_d2", 29, 37, 0.7793], ["vein_w0z1", 16, 20, 0.6], ["vein_w0z1_d1", 16, 20, 0.6], ["vein_w0z1_d2", 16, 20, 0.6], ["chest_w0z1", 16, 20, 0.6], ["chest_w0z1_d1", 16, 20, 0.6], ["chest_w0z1_d2", 16, 20, 0.6], ["map_w0z2", 0, 0, 0], ["rock_w0z2", 16, 20, 0.6], ["rock_w0z2_d1", 16, 20, 0.6], ["rock_w0z2_d2", 16, 20, 0.6], ["tree_w0z2", 29, 37, 0.7793], ["tree_w0z2_d1", 29, 37, 0.7793], ["tree_w0z2_d2", 29, 37, 0.7793], ["vein_w0z2", 16, 20, 0.6], ["vein_w0z2_d1", 16, 20, 0.6], ["vein_w0z2_d2", 16, 20, 0.6], ["chest_w0z2", 16, 20, 0.6], ["chest_w0z2_d1", 16, 20, 0.6], ["chest_w0z2_d2", 16, 20, 0.6], ["water_w0z2", 0, 0, 0, 89, 1163], ["rock_w1z0", 16, 20, 0.6], ["rock_w1z0_d1", 16, 20, 0.6], ["rock_w1z0_d2", 16, 20, 0.6], ["tree_w1z0", 29, 37, 0.7793], ["tree_w1z0_d1", 29, 37, 0.7793], ["tree_w1z0_d2", 29, 37, 0.7793], ["vein_w1z0", 16, 20, 0.6], ["vein_w1z0_d1", 16, 20, 0.6], ["vein_w1z0_d2", 16, 20, 0.6], ["chest_w1z0", 16, 20, 0.6], ["chest_w1z0_d1", 16, 20, 0.6], ["chest_w1z0_d2", 16, 20, 0.6], ["water_w1z0", 0, 0, 0, 96, 1405], ["rock_w1z1", 16, 20, 0.6], ["rock_w1z1_d1", 16, 20, 0.6], ["rock_w1z1_d2", 16, 20, 0.6], ["tree_w1z1", 29, 37, 0.7793], ["tree_w1z1_d1", 29, 37, 0.7793], ["tree_w1z1_d2", 29, 37, 0.7793], ["vein_w1z1", 16, 20, 0.6], ["vein_w1z1_d1", 16, 20, 0.6], ["vein_w1z1_d2", 16, 20, 0.6], ["chest_w1z1", 16, 20, 0.6], ["chest_w1z1_d1", 16, 20, 0.6], ["chest_w1z1_d2", 16, 20, 0.6], ["map_w1z2", 0, 0, 0], ["rock_w1z2", 16, 20, 0.6], ["rock_w1z2_d1", 16, 20, 0.6], ["rock_w1z2_d2", 16, 20, 0.6], ["tree_w1z2", 29, 37, 0.7793], ["tree_w1z2_d1", 29, 37, 0.7793], ["tree_w1z2_d2", 29, 37, 0.7793], ["vein_w1z2", 16, 20, 0.6], ["vein_w1z2_d1", 16, 20, 0.6], ["vein_w1z2_d2", 16, 20, 0.6], ["chest_w1z2", 16, 20, 0.6], ["chest_w1z2_d1", 16, 20, 0.6], ["chest_w1z2_d2", 16, 20, 0.6], ["water_w1z2", 0, 0, 0, 96, 1152], ["rock_w2z0", 16, 20, 0.6], ["rock_w2z0_d1", 16, 20, 0.6], ["rock_w2z0_d2", 16, 20, 0.6], ["tree_w2z0", 29, 37, 0.7793], ["tree_w2z0_d1", 29, 37, 0.7793], ["tree_w2z0_d2", 29, 37, 0.7793], ["vein_w2z0", 16, 20, 0.6], ["vein_w2z0_d1", 16, 20, 0.6], ["vein_w2z0_d2", 16, 20, 0.6], ["chest_w2z0", 16, 20, 0.6], ["chest_w2z0_d1", 16, 20, 0.6], ["chest_w2z0_d2", 16, 20, 0.6], ["water_w2z0", 0, 0, 0, 96, 1440], ["rock_w2z1", 16, 20, 0.6], ["rock_w2z1_d1", 16, 20, 0.6], ["rock_w2z1_d2", 16, 20, 0.6], ["tree_w2z1", 29, 37, 0.7793], ["tree_w2z1_d1", 29, 37, 0.7793], ["tree_w2z1_d2", 29, 37, 0.7793], ["vein_w2z1", 16, 20, 0.6], ["vein_w2z1_d1", 16, 20, 0.6], ["vein_w2z1_d2", 16, 20, 0.6], ["chest_w2z1", 16, 20, 0.6], ["chest_w2z1_d1", 16, 20, 0.6], ["chest_w2z1_d2", 16, 20, 0.6], ["map_w2z2", 0, 0, 0], ["rock_w2z2", 16, 20, 0.6], ["rock_w2z2_d1", 16, 20, 0.6], ["rock_w2z2_d2", 16, 20, 0.6], ["tree_w2z2", 29, 37, 0.7793], ["tree_w2z2_d1", 29, 37, 0.7793], ["tree_w2z2_d2", 29, 37, 0.7793], ["vein_w2z2", 16, 20, 0.6], ["vein_w2z2_d1", 16, 20, 0.6], ["vein_w2z2_d2", 16, 20, 0.6], ["chest_w2z2", 16, 20, 0.6], ["chest_w2z2_d1", 16, 20, 0.6], ["chest_w2z2_d2", 16, 20, 0.6], ["rock_w3z0", 16, 20, 0.6], ["rock_w3z0_d1", 16, 20, 0.6], ["rock_w3z0_d2", 16, 20, 0.6], ["tree_w3z0", 29, 37, 0.7793], ["tree_w3z0_d1", 29, 37, 0.7793], ["tree_w3z0_d2", 29, 37, 0.7793], ["vein_w3z0", 16, 20, 0.6], ["vein_w3z0_d1", 16, 20, 0.6], ["vein_w3z0_d2", 16, 20, 0.6], ["chest_w3z0", 16, 20, 0.6], ["chest_w3z0_d1", 16, 20, 0.6], ["chest_w3z0_d2", 16, 20, 0.6], ["rock_w3z1", 16, 20, 0.6], ["rock_w3z1_d1", 16, 20, 0.6], ["rock_w3z1_d2", 16, 20, 0.6], ["tree_w3z1", 29, 37, 0.7793], ["tree_w3z1_d1", 29, 37, 0.7793], ["tree_w3z1_d2", 29, 37, 0.7793], ["vein_w3z1", 16, 20, 0.6], ["vein_w3z1_d1", 16, 20, 0.6], ["vein_w3z1_d2", 16, 20, 0.6], ["chest_w3z1", 16, 20, 0.6], ["chest_w3z1_d1", 16, 20, 0.6], ["chest_w3z1_d2", 16, 20, 0.6], ["map_w3z2", 0, 0, 0], ["rock_w3z2", 16, 20, 0.6], ["rock_w3z2_d1", 16, 20, 0.6], ["rock_w3z2_d2", 16, 20, 0.6], ["tree_w3z2", 29, 37, 0.7793], ["tree_w3z2_d1", 29, 37, 0.7793], ["tree_w3z2_d2", 29, 37, 0.7793], ["vein_w3z2", 16, 20, 0.6], ["vein_w3z2_d1", 16, 20, 0.6], ["vein_w3z2_d2", 16, 20, 0.6], ["chest_w3z2", 16, 20, 0.6], ["chest_w3z2_d1", 16, 20, 0.6], ["chest_w3z2_d2", 16, 20, 0.6], ["rock_w4z0", 16, 20, 0.6], ["rock_w4z0_d1", 16, 20, 0.6], ["rock_w4z0_d2", 16, 20, 0.6], ["tree_w4z0", 29, 37, 0.7793], ["tree_w4z0_d1", 29, 37, 0.7793], ["tree_w4z0_d2", 29, 37, 0.7793], ["vein_w4z0", 16, 20, 0.6], ["vein_w4z0_d1", 16, 20, 0.6], ["vein_w4z0_d2", 16, 20, 0.6], ["chest_w4z0", 16, 20, 0.6], ["chest_w4z0_d1", 16, 20, 0.6], ["chest_w4z0_d2", 16, 20, 0.6], ["rock_w4z1", 16, 20, 0.6], ["rock_w4z1_d1", 16, 20, 0.6], ["rock_w4z1_d2", 16, 20, 0.6], ["tree_w4z1", 29, 37, 0.7793], ["tree_w4z1_d1", 29, 37, 0.7793], ["tree_w4z1_d2", 29, 37, 0.7793], ["vein_w4z1", 16, 20, 0.6], ["vein_w4z1_d1", 16, 20, 0.6], ["vein_w4z1_d2", 16, 20, 0.6], ["chest_w4z1", 16, 20, 0.6], ["chest_w4z1_d1", 16, 20, 0.6], ["chest_w4z1_d2", 16, 20, 0.6], ["map_w4z2", 0, 0, 0], ["rock_w4z2", 16, 20, 0.6], ["rock_w4z2_d1", 16, 20, 0.6], ["rock_w4z2_d2", 16, 20, 0.6], ["tree_w4z2", 29, 37, 0.7793], ["tree_w4z2_d1", 29, 37, 0.7793], ["tree_w4z2_d2", 29, 37, 0.7793], ["vein_w4z2", 16, 20, 0.6], ["vein_w4z2_d1", 16, 20, 0.6], ["vein_w4z2_d2", 16, 20, 0.6], ["chest_w4z2", 16, 20, 0.6], ["chest_w4z2_d1", 16, 20, 0.6], ["chest_w4z2_d2", 16, 20, 0.6], ["boss_w0", 20, 22.5, 0.4853, 256, 288], ["boss_w1", 20, 22.5, 0.52, 256, 288], ["boss_w2", 20, 22.5, 0.5165, 256, 288], ["boss_w3", 20, 22.5, 0.5443, 256, 288], ["boss_w4", 20, 22.5, 0.5512, 256, 288], ["ui_boss_bar", 0, 0, 0], ["ui_boss_fill", 0, 0, 0], ["fx_spark_abyss", 0, 0, 0, 9, 9], ["map_abyss", 0, 0, 0], ["rock_abyss", 16, 20, 0.6], ["rock_abyss_d1", 16, 20, 0.6], ["rock_abyss_d2", 16, 20, 0.6], ["tree_abyss", 29, 37, 0.7793], ["tree_abyss_d1", 29, 37, 0.7793], ["tree_abyss_d2", 29, 37, 0.7793], ["vein_abyss", 16, 20, 0.6], ["vein_abyss_d1", 16, 20, 0.6], ["vein_abyss_d2", 16, 20, 0.6], ["chest_abyss", 16, 20, 0.6], ["chest_abyss_d1", 16, 20, 0.6], ["chest_abyss_d2", 16, 20, 0.6], ["map_colossus", 0, 0, 0], ["bombp", 16, 16, 0.5, 128, 128], ["boomp", 16, 16, 0.5, 128, 128], ["room_forja", 0, 0, 0], ["room_forja_fx", 0, 0, 0, 84, 80], ["npc_forja", 0, 0, 0, 120, 156], ["room_gemas", 0, 0, 0], ["room_gemas_fx", 0, 0, 0, 244, 206], ["npc_gemas", 0, 0, 0, 120, 156], ["room_camara", 0, 0, 0], ["room_camara_fx", 0, 0, 0, 600, 150], ["npc_camara", 0, 0, 0, 120, 156], ["room_mercado", 0, 0, 0], ["room_mercado_fx", 0, 0, 0, 452, 14], ["npc_mercado", 0, 0, 0, 120, 156], ["room_mercado_fg", 0, 0, 0], ["room_casa", 0, 0, 0], ["capsule", 0, 0, 0], ["trail_w0t0", 0, 0, 0], ["trail_w0t1", 0, 0, 0], ["trail_w0t2", 0, 0, 0], ["trail_w1t0", 0, 0, 0], ["trail_w1t1", 0, 0, 0], ["trail_w1t2", 0, 0, 0], ["trail_w2t0", 0, 0, 0], ["trail_w2t1", 0, 0, 0], ["trail_w2t2", 0, 0, 0], ["trail_w3t0", 0, 0, 0], ["trail_w3t1", 0, 0, 0], ["trail_w3t2", 0, 0, 0], ["trail_w4t0", 0, 0, 0], ["trail_w4t1", 0, 0, 0], ["trail_w4t2", 0, 0, 0]];
var HD_ANIMS = [{ "key": "vein_w0_idle", "frames": ["vein_w0", "vein_w0_i1", "vein_w0_i2", "vein_w0_i3", "vein_w0_i4", "vein_w0_i5", "vein_w0_i6", "vein_w0_i7"], "rate": 7 }, { "key": "chest_idle", "frames": ["chest", "chest_i1", "chest_i2", "chest_i3", "chest_i4", "chest_i5", "chest_i6", "chest_i7"], "rate": 7 }, { "key": "fx_cart_w0", "frames": [["fx_cart_w0", 0], ["fx_cart_w0", 1], ["fx_cart_w0", 2], ["fx_cart_w0", 3]], "rate": 12 }, { "key": "fx_spark_w0", "frames": [["fx_spark_w0", 0], ["fx_spark_w0", 1], ["fx_spark_w0", 2], ["fx_spark_w0", 1], ["fx_spark_w0", 0]], "rate": 12 }, { "key": "vein_w1_idle", "frames": ["vein_w1", "vein_w1_i1", "vein_w1_i2", "vein_w1_i3", "vein_w1_i4", "vein_w1_i5", "vein_w1_i6", "vein_w1_i7"], "rate": 7 }, { "key": "fx_cart_w1", "frames": [["fx_cart_w1", 0], ["fx_cart_w1", 1], ["fx_cart_w1", 2], ["fx_cart_w1", 3]], "rate": 12 }, { "key": "fx_spark_w1", "frames": [["fx_spark_w1", 0], ["fx_spark_w1", 1], ["fx_spark_w1", 2], ["fx_spark_w1", 1], ["fx_spark_w1", 0]], "rate": 12 }, { "key": "vein_w2_idle", "frames": ["vein_w2", "vein_w2_i1", "vein_w2_i2", "vein_w2_i3", "vein_w2_i4", "vein_w2_i5", "vein_w2_i6", "vein_w2_i7"], "rate": 7 }, { "key": "fx_cart_w2", "frames": [["fx_cart_w2", 0], ["fx_cart_w2", 1], ["fx_cart_w2", 2], ["fx_cart_w2", 3]], "rate": 12 }, { "key": "fx_spark_w2", "frames": [["fx_spark_w2", 0], ["fx_spark_w2", 1], ["fx_spark_w2", 2], ["fx_spark_w2", 1], ["fx_spark_w2", 0]], "rate": 12 }, { "key": "vein_w3_idle", "frames": ["vein_w3", "vein_w3_i1", "vein_w3_i2", "vein_w3_i3", "vein_w3_i4", "vein_w3_i5", "vein_w3_i6", "vein_w3_i7"], "rate": 7 }, { "key": "fx_cart_w3", "frames": [["fx_cart_w3", 0], ["fx_cart_w3", 1], ["fx_cart_w3", 2], ["fx_cart_w3", 3]], "rate": 12 }, { "key": "fx_spark_w3", "frames": [["fx_spark_w3", 0], ["fx_spark_w3", 1], ["fx_spark_w3", 2], ["fx_spark_w3", 1], ["fx_spark_w3", 0]], "rate": 12 }, { "key": "vein_w4_idle", "frames": ["vein_w4", "vein_w4_i1", "vein_w4_i2", "vein_w4_i3", "vein_w4_i4", "vein_w4_i5", "vein_w4_i6", "vein_w4_i7"], "rate": 7 }, { "key": "fx_cart_w4", "frames": [["fx_cart_w4", 0], ["fx_cart_w4", 1], ["fx_cart_w4", 2], ["fx_cart_w4", 3]], "rate": 12 }, { "key": "fx_spark_w4", "frames": [["fx_spark_w4", 0], ["fx_spark_w4", 1], ["fx_spark_w4", 2], ["fx_spark_w4", 1], ["fx_spark_w4", 0]], "rate": 12 }, { "key": "water_w0z0", "frames": [["water_w0z0", 0], ["water_w0z0", 1], ["water_w0z0", 2], ["water_w0z0", 3], ["water_w0z0", 4], ["water_w0z0", 5], ["water_w0z0", 6], ["water_w0z0", 7]], "rate": 10 }, { "key": "water_w0z2", "frames": [["water_w0z2", 0], ["water_w0z2", 1], ["water_w0z2", 2], ["water_w0z2", 3], ["water_w0z2", 4], ["water_w0z2", 5], ["water_w0z2", 6], ["water_w0z2", 7]], "rate": 10 }, { "key": "water_w1z0", "frames": [["water_w1z0", 0], ["water_w1z0", 1], ["water_w1z0", 2], ["water_w1z0", 3], ["water_w1z0", 4], ["water_w1z0", 5], ["water_w1z0", 6], ["water_w1z0", 7]], "rate": 10 }, { "key": "water_w1z2", "frames": [["water_w1z2", 0], ["water_w1z2", 1], ["water_w1z2", 2], ["water_w1z2", 3], ["water_w1z2", 4], ["water_w1z2", 5], ["water_w1z2", 6], ["water_w1z2", 7]], "rate": 10 }, { "key": "water_w2z0", "frames": [["water_w2z0", 0], ["water_w2z0", 1], ["water_w2z0", 2], ["water_w2z0", 3], ["water_w2z0", 4], ["water_w2z0", 5], ["water_w2z0", 6], ["water_w2z0", 7]], "rate": 10 }, { "key": "boss_w0_idle", "frames": [["boss_w0", 0], ["boss_w0", 1], ["boss_w0", 2], ["boss_w0", 3], ["boss_w0", 4], ["boss_w0", 5], ["boss_w0", 4], ["boss_w0", 3], ["boss_w0", 2], ["boss_w0", 1]], "rate": 7 }, { "key": "boss_w0_slam", "frames": [["boss_w0", 6], ["boss_w0", 7], ["boss_w0", 8], ["boss_w0", 9], ["boss_w0", 10], ["boss_w0", 11], ["boss_w0", 12], ["boss_w0", 13], ["boss_w0", 14], ["boss_w0", 15], ["boss_w0", 16], ["boss_w0", 17], ["boss_w0", 18], ["boss_w0", 19], ["boss_w0", 20], ["boss_w0", 21], ["boss_w0", 22], ["boss_w0", 23]], "rate": 14, "repeat": 0 }, { "key": "boss_w1_idle", "frames": [["boss_w1", 0], ["boss_w1", 1], ["boss_w1", 2], ["boss_w1", 3], ["boss_w1", 4], ["boss_w1", 5], ["boss_w1", 4], ["boss_w1", 3], ["boss_w1", 2], ["boss_w1", 1]], "rate": 7 }, { "key": "boss_w1_slam", "frames": [["boss_w1", 6], ["boss_w1", 7], ["boss_w1", 8], ["boss_w1", 9], ["boss_w1", 10], ["boss_w1", 11], ["boss_w1", 12], ["boss_w1", 13], ["boss_w1", 14], ["boss_w1", 15], ["boss_w1", 16], ["boss_w1", 17], ["boss_w1", 18], ["boss_w1", 19], ["boss_w1", 20], ["boss_w1", 21], ["boss_w1", 22], ["boss_w1", 23]], "rate": 14, "repeat": 0 }, { "key": "boss_w2_idle", "frames": [["boss_w2", 0], ["boss_w2", 1], ["boss_w2", 2], ["boss_w2", 3], ["boss_w2", 4], ["boss_w2", 5], ["boss_w2", 4], ["boss_w2", 3], ["boss_w2", 2], ["boss_w2", 1]], "rate": 7 }, { "key": "boss_w2_slam", "frames": [["boss_w2", 6], ["boss_w2", 7], ["boss_w2", 8], ["boss_w2", 9], ["boss_w2", 10], ["boss_w2", 11], ["boss_w2", 12], ["boss_w2", 13], ["boss_w2", 14], ["boss_w2", 15], ["boss_w2", 16], ["boss_w2", 17], ["boss_w2", 18], ["boss_w2", 19], ["boss_w2", 20], ["boss_w2", 21], ["boss_w2", 22], ["boss_w2", 23]], "rate": 14, "repeat": 0 }, { "key": "boss_w3_idle", "frames": [["boss_w3", 0], ["boss_w3", 1], ["boss_w3", 2], ["boss_w3", 3], ["boss_w3", 4], ["boss_w3", 5], ["boss_w3", 4], ["boss_w3", 3], ["boss_w3", 2], ["boss_w3", 1]], "rate": 7 }, { "key": "boss_w3_slam", "frames": [["boss_w3", 6], ["boss_w3", 7], ["boss_w3", 8], ["boss_w3", 9], ["boss_w3", 10], ["boss_w3", 11], ["boss_w3", 12], ["boss_w3", 13], ["boss_w3", 14], ["boss_w3", 15], ["boss_w3", 16], ["boss_w3", 17], ["boss_w3", 18], ["boss_w3", 19], ["boss_w3", 20], ["boss_w3", 21], ["boss_w3", 22], ["boss_w3", 23]], "rate": 14, "repeat": 0 }, { "key": "boss_w4_idle", "frames": [["boss_w4", 0], ["boss_w4", 1], ["boss_w4", 2], ["boss_w4", 3], ["boss_w4", 4], ["boss_w4", 5], ["boss_w4", 4], ["boss_w4", 3], ["boss_w4", 2], ["boss_w4", 1]], "rate": 7 }, { "key": "boss_w4_slam", "frames": [["boss_w4", 6], ["boss_w4", 7], ["boss_w4", 8], ["boss_w4", 9], ["boss_w4", 10], ["boss_w4", 11], ["boss_w4", 12], ["boss_w4", 13], ["boss_w4", 14], ["boss_w4", 15], ["boss_w4", 16], ["boss_w4", 17], ["boss_w4", 18], ["boss_w4", 19], ["boss_w4", 20], ["boss_w4", 21], ["boss_w4", 22], ["boss_w4", 23]], "rate": 14, "repeat": 0 }, { "key": "fx_spark_abyss", "frames": [["fx_spark_abyss", 0], ["fx_spark_abyss", 1], ["fx_spark_abyss", 2], ["fx_spark_abyss", 1], ["fx_spark_abyss", 0]], "rate": 12 }, { "key": "bombp_fuse", "frames": [["bombp", 0], ["bombp", 1], ["bombp", 2], ["bombp", 3]], "rate": 8 }, { "key": "bombp_warn", "frames": [["bombp", 4], ["bombp", 5], ["bombp", 6], ["bombp", 7]], "rate": 10, "repeat": 0 }, { "key": "boomp_center", "frames": [["boomp", 0], ["boomp", 1], ["boomp", 2], ["boomp", 3], ["boomp", 4], ["boomp", 5]], "rate": 20, "repeat": 0 }, { "key": "boomp_arm", "frames": [["boomp", 6], ["boomp", 7], ["boomp", 8], ["boomp", 9], ["boomp", 10], ["boomp", 11]], "rate": 20, "repeat": 0 }, { "key": "boomp_tip", "frames": [["boomp", 12], ["boomp", 13], ["boomp", 14], ["boomp", 15], ["boomp", 16], ["boomp", 17]], "rate": 20, "repeat": 0 }, { "key": "room_forja_fx", "frames": [["room_forja_fx", 0], ["room_forja_fx", 1], ["room_forja_fx", 2], ["room_forja_fx", 3], ["room_forja_fx", 4], ["room_forja_fx", 5], ["room_forja_fx", 6], ["room_forja_fx", 7]], "rate": 8 }, { "key": "npc_forja", "frames": [["npc_forja", 0], ["npc_forja", 1], ["npc_forja", 2], ["npc_forja", 1], ["npc_forja", 0], ["npc_forja", 0], ["npc_forja", 3], ["npc_forja", 0]], "rate": 3 }, { "key": "room_gemas_fx", "frames": [["room_gemas_fx", 0], ["room_gemas_fx", 1], ["room_gemas_fx", 2], ["room_gemas_fx", 3], ["room_gemas_fx", 4], ["room_gemas_fx", 5], ["room_gemas_fx", 6], ["room_gemas_fx", 7]], "rate": 8 }, { "key": "npc_gemas", "frames": [["npc_gemas", 0], ["npc_gemas", 1], ["npc_gemas", 2], ["npc_gemas", 1], ["npc_gemas", 0], ["npc_gemas", 0], ["npc_gemas", 3], ["npc_gemas", 0]], "rate": 3 }, { "key": "room_camara_fx", "frames": [["room_camara_fx", 0], ["room_camara_fx", 1], ["room_camara_fx", 2], ["room_camara_fx", 3], ["room_camara_fx", 4], ["room_camara_fx", 5], ["room_camara_fx", 6], ["room_camara_fx", 7]], "rate": 8 }, { "key": "npc_camara", "frames": [["npc_camara", 0], ["npc_camara", 1], ["npc_camara", 2], ["npc_camara", 1], ["npc_camara", 0], ["npc_camara", 0], ["npc_camara", 3], ["npc_camara", 0]], "rate": 3 }, { "key": "room_mercado_fx", "frames": [["room_mercado_fx", 0], ["room_mercado_fx", 1], ["room_mercado_fx", 2], ["room_mercado_fx", 3], ["room_mercado_fx", 4], ["room_mercado_fx", 5], ["room_mercado_fx", 6], ["room_mercado_fx", 7]], "rate": 8 }, { "key": "npc_mercado", "frames": [["npc_mercado", 0], ["npc_mercado", 1], ["npc_mercado", 2], ["npc_mercado", 1], ["npc_mercado", 0], ["npc_mercado", 0], ["npc_mercado", 3], ["npc_mercado", 0]], "rate": 3 }];
var HD_SCENES = { "0_0": { "map": "map_w0z0", "scale": 1, "zone": 0, "name": "Pasto", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w0", "lampTint": 16756816, "glowTint": 16769632, "lamps": [[35, 257, 20]], "goldGlow": [], "sparks": [[691, 102], [702, 192], [691, 282], [702, 372], [691, 462], [702, 552], [691, 642], [702, 732]], "objects": { "rock": "rock_w0z0", "tree": "tree_w0z0", "vein": "vein_w0z0", "chest": "chest_w0z0" }, "water": { "x": 674, "y": 57, "anim": "water_w0z0", "res": 2, "add": true }, "res": 2, "painted": true, "sway": true }, "0_1": { "map": "map_w0z1", "scale": 1, "zone": 1, "name": "Milharal", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w0", "lampTint": 16756816, "glowTint": 16769632, "lamps": [[28, 157, 20]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w0z1", "tree": "tree_w0z1", "vein": "vein_w0z1", "chest": "chest_w0z1" }, "res": 2, "painted": true, "sway": true }, "1_0": { "map": "map_w1z0", "scale": 1, "zone": 0, "name": "Trilha", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w1", "lampTint": 16756816, "glowTint": 16754736, "lamps": [[273, 17, 18], [460, 17, 18]], "goldGlow": [], "sparks": [[703, 102], [716, 192], [703, 282], [716, 372], [703, 462], [716, 552], [703, 642], [716, 732]], "objects": { "rock": "rock_w1z0", "tree": "tree_w1z0", "vein": "vein_w1z0", "chest": "chest_w1z0" }, "water": { "x": 672, "y": 72, "anim": "water_w1z0", "res": 2, "add": true }, "res": 2, "painted": true, "sway": true }, "1_1": { "map": "map_w1z1", "scale": 1, "zone": 1, "name": "P\xE2ntano", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w1", "lampTint": 16756816, "glowTint": 16754736, "lamps": [[37, 167, 20], [707, 152, 20], [406, 3, 16]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w1z1", "tree": "tree_w1z1", "vein": "vein_w1z1", "chest": "chest_w1z1" }, "res": 2, "painted": true, "sway": true }, "2_0": { "map": "map_w2z0", "scale": 1, "zone": 0, "name": "Encosta Nevada", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w2", "lampTint": 16760944, "glowTint": 9099519, "lamps": [[44, 161, 20], [413, 8, 18]], "goldGlow": [], "sparks": [[694, 102], [706, 192], [694, 282], [706, 372], [694, 462], [706, 552], [694, 642], [706, 732]], "objects": { "rock": "rock_w2z0", "tree": "tree_w2z0", "vein": "vein_w2z0", "chest": "chest_w2z0" }, "water": { "x": 672, "y": 57, "anim": "water_w2z0", "res": 2, "add": true }, "res": 2, "painted": true, "butterflies": false, "sway": true }, "2_1": { "map": "map_w2z1", "scale": 1, "zone": 1, "name": "Lago Congelado", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w2", "lampTint": 16760944, "glowTint": 9099519, "lamps": [[458, 7, 18]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w2z1", "tree": "tree_w2z1", "vein": "vein_w2z1", "chest": "chest_w2z1" }, "res": 2, "painted": true, "butterflies": false, "sway": true }, "3_0": { "map": "map_w3z0", "scale": 1, "zone": 0, "name": "Ferrovia", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w3", "lampTint": 16751168, "glowTint": 16738864, "lamps": [[359, 3, 18], [663, 221, 20], [255, 20, 16]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w3z0", "tree": "tree_w3z0", "vein": "vein_w3z0", "chest": "chest_w3z0" }, "res": 2, "painted": true, "sway": true }, "3_1": { "map": "map_w3z1", "scale": 1, "zone": 1, "name": "Ferro-velho", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w3", "lampTint": 16751168, "glowTint": 16738864, "lamps": [[308, -8, 18], [456, -8, 18], [411, 6, 14], [605, -8, 18]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w3z1", "tree": "tree_w3z1", "vein": "vein_w3z1", "chest": "chest_w3z1" }, "res": 2, "painted": true, "sway": false }, "4_0": { "map": "map_w4z0", "scale": 1, "zone": 0, "name": "Templo", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w4", "lampTint": 10124031, "glowTint": 11565823, "lamps": [[235, 15, 20], [475, 15, 20], [355, -1, 30], [14, 479, 20]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w4z0", "tree": "tree_w4z0", "vein": "vein_w4z0", "chest": "chest_w4z0" }, "res": 2, "painted": true, "sway": true }, "4_1": { "map": "map_w4z1", "scale": 1, "zone": 1, "name": "Jardim Flutuante", "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w4", "lampTint": 10124031, "glowTint": 11565823, "lamps": [[149, 3, 18], [565, 3, 18], [18, 553, 20], [357, -2, 26]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w4z1", "tree": "tree_w4z1", "vein": "vein_w4z1", "chest": "chest_w4z1" }, "res": 2, "painted": true, "sway": true }, "0_2": { "map": "map_w0z2", "scale": 1, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w0", "lampTint": 16756816, "glowTint": 16769632, "lamps": [[291, 20, 18], [466, 20, 18], [17, 484, 20]], "goldGlow": [], "sparks": [[706, 102], [716, 192], [706, 282], [716, 372], [706, 462], [716, 552], [706, 642], [716, 732]], "objects": { "rock": "rock_w0z2", "tree": "tree_w0z2", "vein": "vein_w0z2", "chest": "chest_w0z2" }, "zone": 2, "water": { "x": 675.5, "y": 57, "anim": "water_w0z2", "res": 2, "add": true }, "res": 2, "painted": true, "sway": true }, "1_2": { "map": "map_w1z2", "scale": 1, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w1", "lampTint": 16752704, "glowTint": 16754736, "lamps": [[139, 22, 18], [594, 17, 18], [38, 286, 20], [375, 39, 26]], "goldGlow": [], "sparks": [[688, 102], [698, 192], [688, 282], [698, 372], [688, 462], [698, 552], [688, 642], [698, 732]], "objects": { "rock": "rock_w1z2", "tree": "tree_w1z2", "vein": "vein_w1z2", "chest": "chest_w1z2" }, "zone": 2, "water": { "x": 672, "y": 57, "anim": "water_w1z2", "res": 2, "add": true }, "res": 2, "painted": true, "sway": true }, "2_2": { "map": "map_w2z2", "scale": 1, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w2", "lampTint": 16760944, "glowTint": 9099519, "lamps": [[218, 15, 18], [499, 15, 18], [359, 40, 30]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w2z2", "tree": "tree_w2z2", "vein": "vein_w2z2", "chest": "chest_w2z2" }, "zone": 2, "res": 2, "painted": true, "butterflies": false, "sway": true }, "3_2": { "map": "map_w3z2", "scale": 1, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w3", "lampTint": 16742960, "glowTint": 16738864, "lamps": [[251, 3, 18], [486, 3, 18], [372, 28, 34], [690, 165, 26], [182, 28, 20]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w3z2", "tree": "tree_w3z2", "vein": "vein_w3z2", "chest": "chest_w3z2" }, "zone": 2, "res": 2, "painted": true, "sway": false }, "4_2": { "map": "map_w4z2", "scale": 1, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_w4", "lampTint": 10124031, "glowTint": 11565823, "lamps": [[240, 24, 20], [477, 24, 20], [359, 7, 30], [26, 296, 20], [705, 276, 26]], "goldGlow": [], "sparks": [], "objects": { "rock": "rock_w4z2", "tree": "tree_w4z2", "vein": "vein_w4z2", "chest": "chest_w4z2" }, "zone": 2, "res": 2, "painted": true, "sway": false }, "abyss": { "name": "Po\xE7o de Cristais", "lampTint": 7336191, "glowTint": 10514687, "calm": true, "weather": "abyss", "map": "map_abyss", "scale": 1, "zone": 2, "arena": { "x": 48, "y": 57 }, "spark": "fx_spark_abyss", "lamps": [[73, 22, 24], [667, 20, 24], [222, 12, 20], [517, 12, 20], [21, 176, 22], [699, 268, 22], [21, 397, 22], [699, 452, 22], [21, 632, 22], [699, 660, 22], [21, 765, 20], [690, 765, 20]], "goldGlow": [[360, 48, 46]], "sparks": [], "objects": { "rock": "rock_abyss", "tree": "tree_abyss", "vein": "vein_abyss", "chest": "chest_abyss" }, "res": 2, "painted": true, "butterflies": false, "sway": false }, "colossus": { "name": "Grande Arena dos Colossos", "map": "map_colossus", "scale": 1, "zone": 2, "arena": { "x": 48, "y": 57 }, "res": 2, "painted": true, "butterflies": false, "sway": false, "colossus": true, "lampTint": 12611839, "glowTint": 16767072, "calm": true, "lamps": [[20, -1, 26], [699, -1, 26], [20, 730, 26], [699, 730, 26], [359, -5, 30]], "goldGlow": [], "emblem": [359, 384, 150], "sparks": [], "objects": {} } };
var HD_ROOMS = { "forja": { "key": "room_forja", "w": 672, "h": 360, "lamps": [[120, 175, 70, 16747570], [237, 94, 26, 16755270], [421, 94, 26, 16755270]], "fx": { "x": 78, "y": 120, "anim": "room_forja_fx" }, "npc": { "x": 380, "y": 88, "anim": "npc_forja" } }, "gemas": { "key": "room_gemas", "w": 672, "h": 360, "lamps": [[232, 140, 46, 5302e3], [440, 140, 46, 5302e3], [337, 196, 40, 11861880]], "fx": { "x": 214, "y": 40, "anim": "room_gemas_fx" }, "npc": { "x": 400, "y": 92, "anim": "npc_gemas" } }, "camara": { "key": "room_camara", "w": 672, "h": 360, "lamps": [[210, 178, 34, 7915775], [462, 178, 34, 7915775], [60, 208, 40, 16750140], [612, 208, 40, 16750140]], "fx": { "x": 40, "y": 188, "anim": "room_camara_fx" }, "npc": { "x": 276, "y": 82, "anim": "npc_camara" } }, "mercado": { "key": "room_mercado", "w": 672, "h": 360, "lamps": [[120, 102, 34, 16760410], [552, 102, 34, 16760410]], "fx": { "x": 110, "y": 92, "anim": "room_mercado_fx" }, "npc": { "x": 276, "y": 128, "anim": "npc_mercado" }, "fg": { "x": 0, "y": 240, "key": "room_mercado_fg" }, "sign": [336, 118] }, "casa": { "key": "room_casa", "w": 672, "h": 500, "lamps": [[60, 34, 40, 9240490], [170, 34, 40, 9240490], [280, 34, 40, 9240490], [390, 34, 40, 9240490], [500, 34, 40, 9240490], [610, 34, 40, 9240490]] } };
var HD_TRAILS = { "0_0": { "key": "trail_w0t0", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "0_1": { "key": "trail_w0t1", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "0_2": { "key": "trail_w0t2", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "1_0": { "key": "trail_w1t0", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "1_1": { "key": "trail_w1t1", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "1_2": { "key": "trail_w1t2", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "2_0": { "key": "trail_w2t0", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "2_1": { "key": "trail_w2t1", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "2_2": { "key": "trail_w2t2", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "3_0": { "key": "trail_w3t0", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "3_1": { "key": "trail_w3t1", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "3_2": { "key": "trail_w3t2", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "4_0": { "key": "trail_w4t0", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "4_1": { "key": "trail_w4t1", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] }, "4_2": { "key": "trail_w4t2", "nodes": [[298, 509], [155, 416], [326, 373], [494, 310], [320, 261], [164, 189], [335, 152], [397, 110]] } };
var HD_PAINTED = ["map_w0z0", "rock_w0z0", "rock_w0z0_d1", "rock_w0z0_d2", "tree_w0z0", "tree_w0z0_d1", "tree_w0z0_d2", "vein_w0z0", "vein_w0z0_d1", "vein_w0z0_d2", "chest_w0z0", "chest_w0z0_d1", "chest_w0z0_d2", "water_w0z0", "map_w0z1", "rock_w0z1", "rock_w0z1_d1", "rock_w0z1_d2", "tree_w0z1", "tree_w0z1_d1", "tree_w0z1_d2", "vein_w0z1", "vein_w0z1_d1", "vein_w0z1_d2", "chest_w0z1", "chest_w0z1_d1", "chest_w0z1_d2", "map_w0z2", "rock_w0z2", "rock_w0z2_d1", "rock_w0z2_d2", "tree_w0z2", "tree_w0z2_d1", "tree_w0z2_d2", "vein_w0z2", "vein_w0z2_d1", "vein_w0z2_d2", "chest_w0z2", "chest_w0z2_d1", "chest_w0z2_d2", "water_w0z2", "map_w1z0", "rock_w1z0", "rock_w1z0_d1", "rock_w1z0_d2", "tree_w1z0", "tree_w1z0_d1", "tree_w1z0_d2", "vein_w1z0", "vein_w1z0_d1", "vein_w1z0_d2", "chest_w1z0", "chest_w1z0_d1", "chest_w1z0_d2", "water_w1z0", "map_w1z1", "rock_w1z1", "rock_w1z1_d1", "rock_w1z1_d2", "tree_w1z1", "tree_w1z1_d1", "tree_w1z1_d2", "vein_w1z1", "vein_w1z1_d1", "vein_w1z1_d2", "chest_w1z1", "chest_w1z1_d1", "chest_w1z1_d2", "map_w1z2", "rock_w1z2", "rock_w1z2_d1", "rock_w1z2_d2", "tree_w1z2", "tree_w1z2_d1", "tree_w1z2_d2", "vein_w1z2", "vein_w1z2_d1", "vein_w1z2_d2", "chest_w1z2", "chest_w1z2_d1", "chest_w1z2_d2", "water_w1z2", "map_w2z0", "rock_w2z0", "rock_w2z0_d1", "rock_w2z0_d2", "tree_w2z0", "tree_w2z0_d1", "tree_w2z0_d2", "vein_w2z0", "vein_w2z0_d1", "vein_w2z0_d2", "chest_w2z0", "chest_w2z0_d1", "chest_w2z0_d2", "water_w2z0", "map_w2z1", "rock_w2z1", "rock_w2z1_d1", "rock_w2z1_d2", "tree_w2z1", "tree_w2z1_d1", "tree_w2z1_d2", "vein_w2z1", "vein_w2z1_d1", "vein_w2z1_d2", "chest_w2z1", "chest_w2z1_d1", "chest_w2z1_d2", "map_w2z2", "rock_w2z2", "rock_w2z2_d1", "rock_w2z2_d2", "tree_w2z2", "tree_w2z2_d1", "tree_w2z2_d2", "vein_w2z2", "vein_w2z2_d1", "vein_w2z2_d2", "chest_w2z2", "chest_w2z2_d1", "chest_w2z2_d2", "map_w3z0", "rock_w3z0", "rock_w3z0_d1", "rock_w3z0_d2", "tree_w3z0", "tree_w3z0_d1", "tree_w3z0_d2", "vein_w3z0", "vein_w3z0_d1", "vein_w3z0_d2", "chest_w3z0", "chest_w3z0_d1", "chest_w3z0_d2", "map_w3z1", "rock_w3z1", "rock_w3z1_d1", "rock_w3z1_d2", "tree_w3z1", "tree_w3z1_d1", "tree_w3z1_d2", "vein_w3z1", "vein_w3z1_d1", "vein_w3z1_d2", "chest_w3z1", "chest_w3z1_d1", "chest_w3z1_d2", "map_w3z2", "rock_w3z2", "rock_w3z2_d1", "rock_w3z2_d2", "tree_w3z2", "tree_w3z2_d1", "tree_w3z2_d2", "vein_w3z2", "vein_w3z2_d1", "vein_w3z2_d2", "chest_w3z2", "chest_w3z2_d1", "chest_w3z2_d2", "map_w4z0", "rock_w4z0", "rock_w4z0_d1", "rock_w4z0_d2", "tree_w4z0", "tree_w4z0_d1", "tree_w4z0_d2", "vein_w4z0", "vein_w4z0_d1", "vein_w4z0_d2", "chest_w4z0", "chest_w4z0_d1", "chest_w4z0_d2", "map_w4z1", "rock_w4z1", "rock_w4z1_d1", "rock_w4z1_d2", "tree_w4z1", "tree_w4z1_d1", "tree_w4z1_d2", "vein_w4z1", "vein_w4z1_d1", "vein_w4z1_d2", "chest_w4z1", "chest_w4z1_d1", "chest_w4z1_d2", "map_w4z2", "rock_w4z2", "rock_w4z2_d1", "rock_w4z2_d2", "tree_w4z2", "tree_w4z2_d1", "tree_w4z2_d2", "vein_w4z2", "vein_w4z2_d1", "vein_w4z2_d2", "chest_w4z2", "chest_w4z2_d1", "chest_w4z2_d2", "boss_w0", "boss_w1", "boss_w2", "boss_w3", "boss_w4", "ui_boss_bar", "ui_boss_fill", "map_abyss", "rock_abyss", "rock_abyss_d1", "rock_abyss_d2", "tree_abyss", "tree_abyss_d1", "tree_abyss_d2", "vein_abyss", "vein_abyss_d1", "vein_abyss_d2", "chest_abyss", "chest_abyss_d1", "chest_abyss_d2", "map_colossus", "bombp", "boomp"];
var HD_BOSSBAR = { "w": 443, "h": 131, "x0": 54, "x1": 393, "cy": 79 };
var HD_BOSSES = { "boss_w0": { "impact": 10, "top": 0.125 }, "boss_w1": { "impact": 10, "top": 0.1076 }, "boss_w2": { "impact": 10, "top": 0.1181 }, "boss_w3": { "impact": 10, "top": 0.1076 }, "boss_w4": { "impact": 10, "top": 0.1181, "final": true } };
var HD_GROUPS = { "0_0": ["map_w0z0", "rock_w0z0", "rock_w0z0_d1", "rock_w0z0_d2", "tree_w0z0", "tree_w0z0_d1", "tree_w0z0_d2", "vein_w0z0", "vein_w0z0_d1", "vein_w0z0_d2", "chest_w0z0", "chest_w0z0_d1", "chest_w0z0_d2", "water_w0z0"], "0_1": ["map_w0z1", "rock_w0z1", "rock_w0z1_d1", "rock_w0z1_d2", "tree_w0z1", "tree_w0z1_d1", "tree_w0z1_d2", "vein_w0z1", "vein_w0z1_d1", "vein_w0z1_d2", "chest_w0z1", "chest_w0z1_d1", "chest_w0z1_d2"], "1_0": ["map_w1z0", "rock_w1z0", "rock_w1z0_d1", "rock_w1z0_d2", "tree_w1z0", "tree_w1z0_d1", "tree_w1z0_d2", "vein_w1z0", "vein_w1z0_d1", "vein_w1z0_d2", "chest_w1z0", "chest_w1z0_d1", "chest_w1z0_d2", "water_w1z0"], "1_1": ["map_w1z1", "rock_w1z1", "rock_w1z1_d1", "rock_w1z1_d2", "tree_w1z1", "tree_w1z1_d1", "tree_w1z1_d2", "vein_w1z1", "vein_w1z1_d1", "vein_w1z1_d2", "chest_w1z1", "chest_w1z1_d1", "chest_w1z1_d2"], "2_0": ["map_w2z0", "rock_w2z0", "rock_w2z0_d1", "rock_w2z0_d2", "tree_w2z0", "tree_w2z0_d1", "tree_w2z0_d2", "vein_w2z0", "vein_w2z0_d1", "vein_w2z0_d2", "chest_w2z0", "chest_w2z0_d1", "chest_w2z0_d2", "water_w2z0"], "2_1": ["map_w2z1", "rock_w2z1", "rock_w2z1_d1", "rock_w2z1_d2", "tree_w2z1", "tree_w2z1_d1", "tree_w2z1_d2", "vein_w2z1", "vein_w2z1_d1", "vein_w2z1_d2", "chest_w2z1", "chest_w2z1_d1", "chest_w2z1_d2"], "3_0": ["map_w3z0", "rock_w3z0", "rock_w3z0_d1", "rock_w3z0_d2", "tree_w3z0", "tree_w3z0_d1", "tree_w3z0_d2", "vein_w3z0", "vein_w3z0_d1", "vein_w3z0_d2", "chest_w3z0", "chest_w3z0_d1", "chest_w3z0_d2"], "3_1": ["map_w3z1", "rock_w3z1", "rock_w3z1_d1", "rock_w3z1_d2", "tree_w3z1", "tree_w3z1_d1", "tree_w3z1_d2", "vein_w3z1", "vein_w3z1_d1", "vein_w3z1_d2", "chest_w3z1", "chest_w3z1_d1", "chest_w3z1_d2"], "4_0": ["map_w4z0", "rock_w4z0", "rock_w4z0_d1", "rock_w4z0_d2", "tree_w4z0", "tree_w4z0_d1", "tree_w4z0_d2", "vein_w4z0", "vein_w4z0_d1", "vein_w4z0_d2", "chest_w4z0", "chest_w4z0_d1", "chest_w4z0_d2"], "4_1": ["map_w4z1", "rock_w4z1", "rock_w4z1_d1", "rock_w4z1_d2", "tree_w4z1", "tree_w4z1_d1", "tree_w4z1_d2", "vein_w4z1", "vein_w4z1_d1", "vein_w4z1_d2", "chest_w4z1", "chest_w4z1_d1", "chest_w4z1_d2"], "0_2": ["map_w0z2", "rock_w0z2", "rock_w0z2_d1", "rock_w0z2_d2", "tree_w0z2", "tree_w0z2_d1", "tree_w0z2_d2", "vein_w0z2", "vein_w0z2_d1", "vein_w0z2_d2", "chest_w0z2", "chest_w0z2_d1", "chest_w0z2_d2", "water_w0z2"], "1_2": ["map_w1z2", "rock_w1z2", "rock_w1z2_d1", "rock_w1z2_d2", "tree_w1z2", "tree_w1z2_d1", "tree_w1z2_d2", "vein_w1z2", "vein_w1z2_d1", "vein_w1z2_d2", "chest_w1z2", "chest_w1z2_d1", "chest_w1z2_d2", "water_w1z2"], "2_2": ["map_w2z2", "rock_w2z2", "rock_w2z2_d1", "rock_w2z2_d2", "tree_w2z2", "tree_w2z2_d1", "tree_w2z2_d2", "vein_w2z2", "vein_w2z2_d1", "vein_w2z2_d2", "chest_w2z2", "chest_w2z2_d1", "chest_w2z2_d2"], "3_2": ["map_w3z2", "rock_w3z2", "rock_w3z2_d1", "rock_w3z2_d2", "tree_w3z2", "tree_w3z2_d1", "tree_w3z2_d2", "vein_w3z2", "vein_w3z2_d1", "vein_w3z2_d2", "chest_w3z2", "chest_w3z2_d1", "chest_w3z2_d2"], "4_2": ["map_w4z2", "rock_w4z2", "rock_w4z2_d1", "rock_w4z2_d2", "tree_w4z2", "tree_w4z2_d1", "tree_w4z2_d2", "vein_w4z2", "vein_w4z2_d1", "vein_w4z2_d2", "chest_w4z2", "chest_w4z2_d1", "chest_w4z2_d2"], "abyss": ["fx_spark_abyss", "map_abyss", "rock_abyss", "rock_abyss_d1", "rock_abyss_d2", "tree_abyss", "tree_abyss_d1", "tree_abyss_d2", "vein_abyss", "vein_abyss_d1", "vein_abyss_d2", "chest_abyss", "chest_abyss_d1", "chest_abyss_d2"], "colossus": ["map_colossus"], "trails_0": ["trail_w0t0", "trail_w0t1", "trail_w0t2"], "trails_1": ["trail_w1t0", "trail_w1t1", "trail_w1t2"], "trails_2": ["trail_w2t0", "trail_w2t1", "trail_w2t2"], "trails_3": ["trail_w3t0", "trail_w3t1", "trail_w3t2"], "trails_4": ["trail_w4t0", "trail_w4t1", "trail_w4t2"] };
var HD_HEROES = { "fw": 64, "fh": 80, "lw": 16, "lh": 20, "pivot": 0.7, "fieldScale": 4, "palettes": 8, "rarities": 5, "idleFrame": 18, "roles": ["attacker", "support", "collector", "specialist"], "frames": 33, "cols": 17, "standUp": 31, "standSide": 32, "anims": { "walk_down": [0, 6, 12], "walk_up": [6, 6, 12], "walk_side": [12, 6, 12], "idle": [18, 4, 6, [0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 3, 0, 0]], "plant": [22, 3, 12], "cheer": [25, 4, 10], "tired": [29, 2, 3] }, "recolor": [[], [[1313802, 526348], [1981050, 3809296], [2758672, 1184288], [3038384, 5911576], [4466712, 1973808], [4858904, 3808272], [4884184, 8014886], [6175266, 2894916], [7231409, 8276082], [7826385, 9524087], [8015920, 4210780], [8670327, 7227013], [8931959, 8275314], [8946920, 10772863], [9062960, 6961184], [9091312, 10119742], [10119748, 5921400], [11379190, 12022669], [12745302, 10115638], [13532316, 12020361], [13596254, 11886922], [15111602, 13664154], [15307127, 13662301], [15377532, 12877396], [15641287, 14717873], [16304288, 14721146]], [[1313802, 3810312], [2758672, 6965780], [4466712, 10122276], [4858904, 5122592], [6175266, 13147194], [8015920, 15254624], [8670327, 12024190], [8931959, 9063804], [9062960, 9721930], [10119748, 16442522], [12745302, 13668472], [13532316, 14125488], [13596254, 14189684], [15111602, 15508424], [15307127, 15704464], [15377532, 16039074], [15641287, 15906012], [16304288, 16767172]], [[1313802, 526348], [1981050, 3809296], [2758672, 1184288], [3038384, 5911576], [4466712, 1973808], [4858904, 2757642], [4884184, 8014886], [6175266, 2894916], [7231409, 8276082], [7826385, 9524087], [8015920, 4210780], [8670327, 7227013], [8931959, 7684207], [8946920, 10772863], [9062960, 5122068], [9091312, 10119742], [10119748, 5921400], [11379190, 12022669], [12745302, 7618590], [13532316, 10508923], [13596254, 10244154], [15111602, 11823749], [15307127, 11690310], [15377532, 9853488], [15641287, 13007763], [16304288, 11827272]], [[1313802, 2755590], [1981050, 1722916], [2758672, 5904908], [3038384, 2782264], [4466712, 9055764], [4884184, 4497488], [6175266, 11814430], [7231409, 7102590], [7826385, 7698826], [8015920, 14181422], [8670327, 11358325], [8946920, 8688536], [9091312, 8178820], [10119748, 15764562], [11379190, 10857911]], [[1981050, 3809296], [3038384, 5911576], [4858904, 3808272], [4884184, 8014886], [7231409, 8276082], [7826385, 9524087], [8931959, 8275314], [8946920, 10772863], [9062960, 6961184], [9091312, 10119742], [11379190, 12022669], [12745302, 10115638], [13532316, 12020361], [13596254, 11886922], [15111602, 13664154], [15307127, 13662301], [15377532, 12877396], [15641287, 14717873], [16304288, 14721146]], [[1981050, 1722916], [3038384, 2782264], [4858904, 5122592], [4884184, 4497488], [7231409, 7102590], [7826385, 7698826], [8931959, 9063804], [8946920, 8688536], [9062960, 9721930], [9091312, 8178820], [11379190, 10857911], [12745302, 13668472], [13532316, 14125488], [13596254, 14189684], [15111602, 15508424], [15307127, 15704464], [15377532, 16039074], [15641287, 15906012], [16304288, 16767172]], [[1313802, 3810312], [1981050, 3809296], [2758672, 6965780], [3038384, 5911576], [4466712, 10122276], [4858904, 2757642], [4884184, 8014886], [6175266, 13147194], [7231409, 8276082], [7826385, 9524087], [8015920, 15254624], [8670327, 12024190], [8931959, 7684207], [8946920, 10772863], [9062960, 5122068], [9091312, 10119742], [10119748, 16442522], [11379190, 12022669], [12745302, 7618590], [13532316, 10508923], [13596254, 10244154], [15111602, 11823749], [15307127, 11690310], [15377532, 9853488], [15641287, 13007763], [16304288, 11827272]]], "sheets": { "attacker": [0, 1, 2, 3, 4], "support": [0, 1, 2, 3, 4], "collector": [0, 1, 2, 3, 4], "specialist": [0, 1, 2, 3, 4] } };

// src/config/ritualArt.js
var RITUAL_ART = { "forja": { "bg": "assets/ui/ritual/forja.jpg", "res": 2, "stage": [0.513, 0.4], "slot": 170, "npc": [0.86, 0.97], "accent": 14711354, "dark": 1707530, "npcSheet": { "file": "assets/ui/ritual/forja_npc.png", "fw": 506, "fh": 579, "frames": 8, "res": 1.5 } }, "gemas": { "bg": "assets/ui/ritual/gemas.jpg", "res": 2, "stage": [0.5, 0.4], "gemIn": 0.3, "gemOut": 0.545, "gemX": 0.486, "gemGap": 104, "gemSize": 112, "npc": [0.86, 0.97], "accent": 3852456, "dark": 662038, "npcSheet": { "file": "assets/ui/ritual/gemas_npc.png", "fw": 471, "fh": 582, "frames": 8, "res": 1.5 } }, "camara": { "bg": "assets/ui/ritual/camara.jpg", "res": 2, "stage": [0.333, 0.581], "ring": 152, "npcH": 330, "npc": [0.79, 0.94], "npcGrid": [6, 3], "npcRes": 1.2, "accent": 9091312, "dark": 660004, "npcSheet": { "file": "assets/ui/ritual/camara_npc.png", "fw": 396, "fh": 432, "frames": 18, "res": 1.2 } } };

// src/art/hd.js
var PAINTED = new Set(HD_PAINTED || []);
function smoothPainted(scene, keys) {
  for (const k of keys) if (PAINTED.has(k) && scene.textures.exists(k)) scene.textures.get(k).setFilter(Phaser.Textures.FilterMode.LINEAR);
}
function fitFrame(texture, lw, lh, pivotY, f = texture.get()) {
  f.cutWidth = lw;
  f.cutHeight = lh;
  f.width = lw;
  f.height = lh;
  f.halfWidth = lw / 2;
  f.halfHeight = lh / 2;
  f.centerX = lw / 2;
  f.centerY = lh / 2;
  const d = f.data;
  d.cut.w = lw;
  d.cut.h = lh;
  d.cut.r = lw;
  d.cut.b = lh;
  d.sourceSize.w = lw;
  d.sourceSize.h = lh;
  d.spriteSourceSize.w = lw;
  d.spriteSourceSize.h = lh;
  if (pivotY !== 0.5) {
    f.customPivot = true;
    f.pivotX = 0.5;
    f.pivotY = pivotY;
  }
  texture.customData = texture.customData || {};
  texture.customData.hd = true;
}
var custom = new Set(ASSET_MANIFEST.filter((a) => a.file).map((a) => a.key));
for (const m of HD_MANIFEST) {
  const b = /^boss_w(\d)$/.exec(m[0]);
  if (b && HD_GROUPS) HD_GROUPS[`boss_${b[1]}`] = [m[0]];
}
var grouped = new Set(Object.values(HD_GROUPS || {}).flat());
var MANIFEST = new Map(HD_MANIFEST.map((m) => [m[0], m]));
var loaded = /* @__PURE__ */ new Set();
var hdEnabled = false;
var heroGroup = (role, r) => `hero_${role}_${r}`;
for (const role of HD_HEROES.roles) for (const r of HD_HEROES.sheets?.[role] || [0]) HD_GROUPS[heroGroup(role, r)] = [`hc_${role}_r${r}`];
var portraitWait = /* @__PURE__ */ new Map();
var OLD_RITUAL = /^(?:room|npc)_(forja|gemas|camara)(?:_fx)?$/;
function loadHd(scene, firstGroup, ownedHeroes = []) {
  scene.hdOn = scene.sys.game.renderer.type === Phaser.WEBGL;
  hdEnabled = scene.hdOn;
  if (!scene.hdOn) return;
  const first = new Set(HD_GROUPS?.[firstGroup] || []);
  for (const m of HD_MANIFEST) {
    const key = m[0];
    if (custom.has(key) || grouped.has(key) && !first.has(key)) continue;
    if (OLD_RITUAL.test(key) && RITUAL_ART?.[key.replace(OLD_RITUAL, "$1")]) continue;
    loadEntry(scene, m);
  }
  if (first.size) loaded.add(firstGroup);
  const want = new Set(HD_HEROES.roles.map((role) => `${role}:0`));
  for (const h of ownedHeroes) want.add(`${roleOf(h)}:${sheetRarity(roleOf(h), h.rarity || 0)}`);
  for (const w of want) {
    const [role, r] = w.split(":");
    scene.load.image(baseKey(role, r), `assets/hd/${baseKey(role, r)}.png`);
    loaded.add(heroGroup(role, r));
  }
}
function requestHero(scene, h) {
  const role = roleOf(h), r = sheetRarity(role, h.rarity || 0);
  const g = heroGroup(role, r);
  if (groupLoaded(g)) return true;
  ensureGroup(scene, g, () => {
    const imgs = portraitWait.get(g) || [];
    portraitWait.delete(g);
    imgs.forEach(([img, hh]) => {
      if (img.active && img.scene) setHeroPortrait(img, hh);
    });
    scene.game.events.emit("hero-art", role, r);
  });
  return false;
}
var ROLES = new Set(HD_HEROES.roles);
var roleOf = (h) => ROLES.has(h.role) ? h.role : HD_HEROES.roles[0];
var baseKey = (role, r) => `hc_${role}_r${r}`;
function sheetsOf(role) {
  return HD_HEROES.sheets?.[role] || Array.from({ length: HD_HEROES.rarities }, (_, i) => i);
}
var sheetRarity = (role, r) => sheetsOf(role).includes(r) ? r : 0;
var paintedRoles = /* @__PURE__ */ new Set();
var heroKey = (h) => {
  const role = roleOf(h);
  if (paintedRoles.has(role)) return baseKey(role, sheetRarity(role, h.rarity || 0));
  return `hero_${role}_p${h.palette || 0}_r${h.rarity || 0}`;
};
var heroAnim = (h, name) => `${heroKey(h)}_${name}`;
function buildHero(scene, h) {
  const key = heroKey(h);
  const H3 = HD_HEROES;
  if (paintedRoles.has(roleOf(h))) return setupPainted(scene, key);
  if (scene.textures.exists(key)) return key;
  const src = scene.textures.exists(baseKey(roleOf(h), h.rarity || 0)) && scene.textures.get(baseKey(roleOf(h), h.rarity || 0)).getSourceImage();
  if (!src || !src.width) return null;
  const { fw, fh, cols } = heroGrid(src);
  const painted = fw > H3.fw;
  const map = painted ? [] : H3.recolor[h.palette || 0] || [];
  const canvas = document.createElement("canvas");
  canvas.width = src.width;
  canvas.height = src.height;
  const ctx2 = canvas.getContext("2d", { willReadFrequently: true });
  ctx2.drawImage(src, 0, 0);
  if (map.length) {
    const lut = new Map(map);
    const img = ctx2.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      const to = lut.get(d[i] << 16 | d[i + 1] << 8 | d[i + 2]);
      if (to !== void 0) {
        d[i] = to >> 16;
        d[i + 1] = to >> 8 & 255;
        d[i + 2] = to & 255;
      }
    }
    ctx2.putImageData(img, 0, 0);
  }
  const tex = scene.textures.addCanvas(key, canvas);
  tex.setFilter(painted ? Phaser.Textures.FilterMode.LINEAR : Phaser.Textures.FilterMode.NEAREST);
  for (let i = 0; i < H3.frames; i++) {
    tex.add(i, 0, i % cols * fw, Math.floor(i / cols) * fh, fw, fh);
    fitFrame(tex, H3.lw, H3.lh, H3.pivot, tex.get(i));
  }
  for (const [name, [start, count, rate, order]] of Object.entries(H3.anims)) {
    const ids = order ? order.map((i) => start + i) : Array.from({ length: count }, (_, i) => start + i);
    scene.anims.create({ key: `${key}_${name}`, frames: ids.map((frame2) => ({ key, frame: frame2 })), frameRate: rate, repeat: name === "plant" ? 0 : -1 });
  }
  return key;
}
function heroGrid(src) {
  const H3 = HD_HEROES;
  const cols = H3.cols && src.width < src.height * H3.frames * 0.5 ? H3.cols : H3.frames;
  const rows = Math.ceil(H3.frames / cols);
  return { cols, fw: Math.round(src.width / cols), fh: Math.round(src.height / rows) };
}
function setupPainted(scene, key) {
  if (!scene.textures.exists(key)) return null;
  const tex = scene.textures.get(key);
  if (tex.has(0)) return key;
  const H3 = HD_HEROES;
  const src = tex.getSourceImage();
  const { fw, fh, cols } = heroGrid(src);
  tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
  for (let i = 0; i < H3.frames; i++) {
    tex.add(i, 0, i % cols * fw, Math.floor(i / cols) * fh, fw, fh);
    fitFrame(tex, H3.lw, H3.lh, H3.pivot, tex.get(i));
  }
  for (const [name, [start, count, rate, order]] of Object.entries(H3.anims)) {
    const ids = order ? order.map((i) => start + i) : Array.from({ length: count }, (_, i) => start + i);
    if (!scene.anims.exists(`${key}_${name}`)) scene.anims.create({ key: `${key}_${name}`, frames: ids.map((frame2) => ({ key, frame: frame2 })), frameRate: rate, repeat: name === "plant" ? 0 : -1 });
  }
  return key;
}
function heroSheet(scene, h) {
  if (!hdEnabled) return null;
  if (!requestHero(scene, h)) return null;
  return buildHero(scene, h);
}
function setHeroPortrait(img, h) {
  const key = heroSheet(img.scene, h);
  if (key) {
    if (img.heroBaseScale === void 0) img.heroBaseScale = img.scaleX;
    const anim = heroAnim(h, "idle");
    if (img.play && !img.portraitOrigin) {
      const base = img.setOrigin;
      img.setOrigin = function(x, y) {
        return this.portraitOrigin ? base.call(this, ...this.portraitOrigin) : base.call(this, x, y);
      };
    }
    if (img.play) img.portraitOrigin = [0.5, 0.55];
    if (img.play && img.scene.anims.exists(anim)) {
      if (!img.anims.isPlaying || !img.anims.currentAnim?.key.startsWith(heroAnim(h, ""))) {
        img.setTexture(key, HD_HEROES.idleFrame);
        img.play({ key: anim, startFrame: Math.floor(Math.random() * 8) });
      }
    } else img.setTexture(key, HD_HEROES.idleFrame);
    img.setOrigin(0.5, 0.55);
    if (img.heroBaseScale > 0) img.setScale(img.heroBaseScale * 1.3);
  } else {
    if (img.anims) {
      img.stop();
      img.portraitOrigin = null;
    }
    img.setTexture(`hero${h.palette}_down_0`).setOrigin(0.5);
    if (hdEnabled) {
      const role = roleOf(h), g = heroGroup(role, sheetRarity(role, h.rarity || 0));
      if (!groupLoaded(g)) portraitWait.set(g, [...(portraitWait.get(g) || []).filter(([i]) => i !== img), [img, h]]);
    }
  }
  return img;
}
function setupHd(scene) {
  if (!scene.hdOn) return;
  for (const role of HD_HEROES.roles) {
    const k = baseKey(role, 0);
    const src = scene.textures.exists(k) && scene.textures.get(k).getSourceImage();
    if (src && src.width && heroGrid(src).fw > HD_HEROES.fw) paintedRoles.add(role);
  }
  for (const m of HD_MANIFEST) {
    if (custom.has(m[0]) || !scene.textures.exists(m[0])) continue;
    fitEntry(scene, m);
  }
  smoothPainted(scene, PAINTED);
  createAnims(scene);
}
function fitEntry(scene, [key, lw, lh, pivotY, fw]) {
  if (!lw) return;
  const tex = scene.textures.get(key);
  if (!fw) {
    fitFrame(tex, lw, lh, pivotY);
    return;
  }
  for (const name of tex.getFrameNames()) fitFrame(tex, lw, lh, pivotY, tex.get(name));
}
var isHd = (scene, key) => !!scene.textures.get(key)?.customData?.hd;
function animSprite(scene, x, y, animKey) {
  const f = scene.anims.get(animKey).frames[0].frame;
  return scene.add.sprite(x, y, f.texture.key, f.name);
}
function loadEntry(scene, m, as = m[0]) {
  const [key, , , , fw, fh] = m;
  if (fw) scene.load.spritesheet(as, `assets/hd/${key}.png`, { frameWidth: fw, frameHeight: fh });
  else scene.load.image(as, `assets/hd/${key}.png`);
}
var isLegacy = (scene, k) => scene.textures.exists(k) && (!!scene.textures.get(k).customData?.legacy || /^boss_w\d$/.test(k) && !scene.textures.get(k).customData?.hd);
var frameKey = (f) => Array.isArray(f) ? f[0] : f;
var frameDef = (f) => Array.isArray(f) ? { key: f[0], frame: f[1] } : { key: f };
var groupLoaded = (g) => !hdEnabled || !HD_GROUPS?.[g] || loaded.has(g);
var queue = [];
var waiters = /* @__PURE__ */ new Map();
var busy = false;
function ensureGroup(scene, g, cb) {
  if (groupLoaded(g)) {
    cb?.();
    return;
  }
  if (cb) waiters.set(g, [...waiters.get(g) || [], cb]);
  const i = queue.indexOf(g);
  const front = busy ? 1 : 0;
  if (i === 0 && busy) return;
  if (i !== front) {
    if (i >= 0) queue.splice(i, 1);
    queue.splice(front, 0, g);
  }
  pump(scene);
}
function prefetchGroups(scene, order) {
  for (const g of order) if (!groupLoaded(g) && !queue.includes(g)) queue.push(g);
  pump(scene);
}
function pump(scene) {
  if (busy || !queue.length || !scene.sys.isActive()) return;
  const g = queue[0];
  const keys = (HD_GROUPS[g] || []).filter((k) => !custom.has(k) && (!scene.textures.exists(k) || isLegacy(scene, k)));
  const swap = keys.filter((k) => isLegacy(scene, k));
  busy = true;
  const done = () => {
    busy = false;
    const qi = queue.indexOf(g);
    if (qi >= 0) queue.splice(qi, 1);
    const swapped = /* @__PURE__ */ new Set();
    for (const k of swap) {
      if (!scene.textures.exists(`${k}@hd`)) continue;
      const old = scene.textures.get(k);
      scene.textures.renameTexture(k, `${k}@old`);
      scene.textures.renameTexture(`${k}@hd`, k);
      swapped.add(old);
    }
    for (const k of HD_GROUPS[g] || []) {
      const m = MANIFEST.get(k);
      if (m && scene.textures.exists(k) && !scene.textures.get(k).customData?.hd) fitEntry(scene, m);
    }
    if (swapped.size) {
      for (const a of [...scene.anims.anims.values()]) {
        if (a.frames.some((f) => swapped.has(f.frame?.texture))) scene.anims.remove(a.key);
      }
      const walk = (list) => list.forEach((o) => {
        if (o.list) walk(o.list);
        if (o.texture && swapped.has(o.texture)) {
          const fk = o.texture.key.replace("@old", "");
          o.anims?.stop();
          o.setTexture(fk);
        }
      });
      walk(scene.children.list);
      swapped.forEach((t) => scene.textures.remove(t));
    }
    smoothPainted(scene, HD_GROUPS[g] || []);
    createAnims(scene);
    loaded.add(g);
    const cbs = waiters.get(g) || [];
    waiters.delete(g);
    cbs.forEach((f) => f());
    scene.time.delayedCall(queue.length && waiters.size ? 0 : 400, () => pump(scene));
  };
  if (!keys.length) {
    done();
    return;
  }
  for (const k of keys) loadEntry(scene, MANIFEST.get(k) || [k], swap.includes(k) ? `${k}@hd` : k);
  scene.load.once("complete", done);
  scene.load.start();
}
function releaseGroups(scene, keep) {
  if (!hdEnabled) return;
  for (const g of [...loaded]) {
    if (keep.has(g) || g.startsWith("trails_") || g.startsWith("hero_") || !HD_GROUPS?.[g]) continue;
    const keys = new Set(HD_GROUPS[g].filter((k) => !custom.has(k)));
    for (const a of HD_ANIMS) {
      if (scene.anims.exists(a.key) && a.frames.some((f) => keys.has(frameKey(f)))) scene.anims.remove(a.key);
    }
    keys.forEach((k) => {
      if (scene.textures.exists(k)) scene.textures.remove(k);
    });
    loaded.delete(g);
  }
}
function createAnims(scene) {
  for (const a of HD_ANIMS) {
    if (scene.anims.exists(a.key) || !a.frames.every((f) => scene.textures.exists(frameKey(f)))) continue;
    scene.anims.create({ key: a.key, frames: a.frames.map(frameDef), frameRate: a.rate, repeat: a.repeat ?? -1 });
  }
}

// src/data/heroes.js
var PALETTES = [
  { color: 14702139, dark: 10235677, light: 16095871 },
  // vermelho
  { color: 4886745, dark: 2841748, light: 10274544 },
  // azul
  { color: 7127114, dark: 4160810, light: 11724186 },
  // verde
  { color: 10185686, dark: 6242196, light: 13481200 },
  // roxo
  { color: 15766074, dark: 10902042, light: 16302736 },
  // laranja
  { color: 3848368, dark: 2062964, light: 10413022 },
  // turquesa
  { color: 15232936, dark: 10370412, light: 16103123 },
  // rosa
  { color: 15255866, dark: 10389018, light: 16115102 }
  // amarelo
];
var ROLES2 = {
  attacker: { name: "Demolidor", func: "Atacante", color: 13124654, desc: "Atacante: mais Ataque. Prefere objetos resistentes." },
  support: { name: "Engenheira", func: "Suporte", color: 2795704, desc: "Suporte: aliados por perto ganham Ataque extra." },
  collector: { name: "Extrator", func: "Coletor", color: 14723112, desc: "Coletor: mais ouro de objetos por perto. Prefere veios e ba\xFAs." },
  specialist: { name: "T\xE9cnico", func: "Especialista", color: 9065176, desc: "Especialista: bomba perfurante, atravessa 1 objeto." }
};
var ROLE_IDS = Object.keys(ROLES2);
var RARITY_NAMES = ["Comum", "Incomum", "Raro", "Lend\xE1rio", "M\xEDtico"];
var RARITY_COLORS = [10132122, 6275146, 4886745, 15766074, 14170714];
var RARITY_TEXT = ["#c9c9c9", "#8fe07a", "#8cc2f5", "#ffb66b", "#ff7a94"];
var RANK_TEXT = ["#9a9a9a", "#c8b8d8", "#f4ead8", "#8cc2f5", "#ffb66b", "#ff7a94"];
var NAME_FIRST_M = [
  "Pavio",
  "Z\xE9",
  "Seu",
  "Mestre",
  "Cabo",
  "Doutor",
  "Sargento",
  "Man\xE9",
  "Tonho",
  "Juca",
  "Ben\xE9",
  "Dudu"
];
var NAME_FIRST_F = [
  "Dona",
  "Tia",
  "V\xF3",
  "Lili",
  "Nina",
  "Quica",
  "Lia",
  "Tina",
  "Mestra",
  "Doutora",
  "Duda",
  "Bebel"
];
var NAME_FIRST = [...NAME_FIRST_M, ...NAME_FIRST_F];
var FEMALE_ROLES = /* @__PURE__ */ new Set(["support"]);
var NAME_TO_F = {
  Pavio: "Lili",
  "Z\xE9": "Lia",
  Seu: "Dona",
  Mestre: "Mestra",
  Cabo: "Tina",
  Doutor: "Doutora",
  Sargento: "Nina",
  "Man\xE9": "Manu",
  Tonho: "Toninha",
  Juca: "Juju",
  "Ben\xE9": "Bebel",
  Dudu: "Duda"
};
var NAME_TO_M = {
  Dona: "Seu",
  Tia: "Tio",
  "V\xF3": "V\xF4",
  Lili: "Lelo",
  Nina: "Nino",
  Quica: "Quico",
  Lia: "L\xE9o",
  Tina: "Tino",
  Mestra: "Mestre",
  Doutora: "Doutor",
  Duda: "Dudu",
  Bebel: "Ben\xE9",
  Manu: "Man\xE9",
  Toninha: "Tonho",
  Juju: "Juca"
};
var NAME_LAST = [
  "Curto",
  "Dinamite",
  "Estopim",
  "P\xF3lvora",
  "Fa\xEDsca",
  "Trov\xE3o",
  "Bombinha",
  "Roj\xE3o",
  "Fuma\xE7a",
  "Chispa",
  "Estalo",
  "Cratera",
  "Pedreira",
  "Busca-P\xE9",
  "Traque",
  "Petardo"
];
var STARTER_HEROES = [
  { name: "Pavio Curto", palette: 0, role: "attacker" },
  { name: "Z\xE9 Dinamite", palette: 1, role: "collector" },
  { name: "Lia Estopim", palette: 2, role: "support" }
];

// src/data/worlds.js
var WORLDS = [
  {
    id: 0,
    name: "S\xEDtio",
    mineral: { name: "Pirita", color: 15251530, light: 16773544 },
    theme: {
      floor: [8018494, 7755321],
      speck: 6966323,
      hi: 9071178,
      line: 7229496,
      pillar: { K: 2366746, H: 7234908, h: 5919306, S: 4866877, D: 3353897 },
      rock: { K: 3025446, G: 9143680, H: 12433326, D: 6249045 },
      tree: { n: 5216826, l: 8178010, g: 3107626, T: 8015404, t: 5912608 },
      debris: { rock: 9143680, tree: 5216826 }
    }
  },
  {
    id: 1,
    name: "Floresta Antiga",
    mineral: { name: "\xC2mbar", color: 14715434, light: 16760944 },
    theme: {
      floor: [5196334, 4933168],
      speck: 4143650,
      hi: 6249018,
      line: 4538410,
      pillar: { K: 1975318, H: 6187850, h: 5134908, S: 4147760, D: 3028514 },
      rock: { K: 2761752, G: 8220250, H: 11049086, D: 5655098 },
      tree: { n: 4160042, l: 6201408, g: 2773024, T: 5913120, t: 4073492 },
      debris: { rock: 8220250, tree: 4160042 }
    }
  },
  {
    id: 2,
    name: "Pico Gelado",
    mineral: { name: "Gelo Eterno", color: 7328757, light: 15137791 },
    theme: {
      floor: [5925498, 5662330],
      speck: 4872810,
      hi: 8030874,
      line: 5135982,
      pillar: { K: 2767434, H: 10137800, h: 8032424, S: 6321806, D: 4873844 },
      rock: { K: 3820122, G: 12110040, H: 15266040, D: 8951976 },
      tree: { n: 4160106, l: 15266040, g: 3103322, T: 5917248, t: 4075560 },
      debris: { rock: 12110040, tree: 15266040 }
    }
  },
  {
    id: 3,
    name: "C\xE2nion de Ferro",
    mineral: { name: "Ferro", color: 13129021, light: 15769728 },
    theme: {
      floor: [4864566, 4601651],
      speck: 3812392,
      hi: 5917252,
      line: 4075564,
      pillar: { K: 1972760, H: 8024688, h: 6445656, S: 5129796, D: 3814450 },
      rock: { K: 2235932, G: 6972514, H: 10130578, D: 4867138 },
      tree: { n: 6969920, l: 9075290, g: 4864552, T: 4075040, t: 2760212 },
      debris: { rock: 6972514, tree: 6969920 }
    }
  },
  {
    id: 4,
    name: "Ru\xEDnas de Cristal",
    mineral: { name: "Ametista", color: 12094704, light: 15786239 },
    theme: {
      floor: [3812938, 3615558],
      speck: 3023936,
      hi: 4865630,
      line: 3155518,
      pillar: { K: 1709094, H: 7232138, h: 5916788, S: 4733536, D: 3484232 },
      rock: { K: 2366512, G: 8022670, H: 11049152, D: 5655146 },
      tree: { n: 9071312, l: 13152511, g: 5914784, T: 4864618, t: 3155018 },
      debris: { rock: 8022670, tree: 9071312 }
    }
  }
];
var ZONES = [
  [
    { name: "Pasto", sky: true, weather: "petals" },
    { name: "Milharal", sky: true, weather: "chaff" },
    { name: "Pedreira", sky: true, weather: "dust" }
  ],
  [
    { name: "Trilha", sky: true, weather: "leaves" },
    { name: "P\xE2ntano", sky: true, weather: "fireflies" },
    { name: "\xC1rvore-M\xE3e", sky: false, weather: "spores" }
  ],
  [
    { name: "Encosta Nevada", sky: true, weather: "snow" },
    { name: "Lago Congelado", sky: true, weather: "snow" },
    { name: "Caverna de Gelo", sky: false, weather: "glints" }
  ],
  [
    { name: "Ferrovia", sky: true, weather: "sand" },
    { name: "Ferro-velho", sky: true, weather: "embers" },
    { name: "Fundi\xE7\xE3o", sky: false, weather: "embers" }
  ],
  [
    { name: "Templo", sky: true, weather: "motes" },
    { name: "Jardim Flutuante", sky: true, weather: "motes" },
    { name: "Abismo", sky: false, weather: "motes" }
  ]
];
var DIFFICULTIES = ["F\xE1cil", "Normal", "Dif\xEDcil", "Muito Dif\xEDcil", "Inferno"];
var DIFFICULTY_SHORT = ["F\xE1cil", "Normal", "Dif\xEDcil", "M. Dif\xEDcil", "Inferno"];
var DIFFICULTY_COLORS = ["#9be37a", "#ffd86a", "#ff9a4a", "#ff6a5a", "#e04ad0"];
var COLOSSI = [
  { name: "Colosso de Ferro", world: 3, armor: 0.55, tip: "Dureza alta: Penetra\xE7\xE3o vale muito esta semana." },
  { name: "Colosso de Gelo", world: 2, armor: 0.2, tip: "Dureza baixa: Ataque e cr\xEDticos brilham esta semana." },
  { name: "Colosso de \xC2mbar", world: 1, armor: 0.4, tip: "Dureza m\xE9dia: equilibre Ataque e Penetra\xE7\xE3o." },
  { name: "Colosso de Ametista", world: 4, armor: 0.3, tip: "Recarga e Velocidade fazem diferen\xE7a nos 2 minutos." }
];

// src/data/gems.js
var GEMS = {
  ruby: { name: "Rubi", attr: "attack", color: 14170698, light: 16752808 },
  sapphire: { name: "Safira", attr: "energy", color: 3828440, light: 10535167 },
  quartz: { name: "Quartzo", attr: "speed", color: 14211304, light: 16777215 },
  emerald: { name: "Esmeralda", attr: "luck", color: 3848282, light: 11071672 },
  tourmaline: { name: "Turmalina", attr: "critChance", color: 15232936, light: 16761052 },
  topaz: { name: "Top\xE1zio", attr: "critDamage", color: 15769648, light: 16769184 },
  onyx: { name: "\xD4nix", attr: "penetration", color: 4868698, light: 10526904 },
  aquamarine: { name: "\xC1gua-marinha", attr: "cooldown", color: 3852496, light: 11597048 }
};
var GEM_IDS = Object.keys(GEMS);
var gemKey = (type, lvl) => `${type}:${lvl}`;
function parseGem(key) {
  const [type, lvl] = String(key).split(":");
  return GEMS[type] && Number(lvl) >= 1 ? { type, lvl: Number(lvl) } : null;
}

// src/art/sprites.js
function drawMap(scene, key, rows, palette) {
  if (scene.textures.exists(key)) return;
  const h = rows.length;
  const w = rows[0].length;
  const g = scene.add.graphics();
  rows.forEach((row, y) => {
    if (row.length !== w) throw new Error(`Sprite "${key}": linha ${y} tem ${row.length} px (esperado ${w})`);
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      const color = palette[ch];
      if (color === void 0) throw new Error(`Sprite "${key}": cor "${ch}" sem paleta`);
      g.fillStyle(color, 1);
      g.fillRect(x, y, 1, 1);
    }
  });
  g.generateTexture(key, w, h);
  g.destroy();
  markLegacy(scene, key);
}
function markLegacy(scene, key) {
  const t = scene.textures.get(key);
  t.customData = { ...t.customData || {}, legacy: true };
}
function drawWith(scene, key, w, h, fn) {
  if (scene.textures.exists(key)) return;
  const g = scene.add.graphics();
  fn(g);
  g.generateTexture(key, w, h);
  g.destroy();
  markLegacy(scene, key);
}
function setPx(rows, points, ch) {
  const out = rows.map((r) => r.split(""));
  for (const [x, y] of points) out[y][x] = ch;
  return out.map((r) => r.join(""));
}
function heroRows(dir, frame2) {
  const top = [
    "..........S.....",
    ".........SO.....",
    "........F.......",
    ".......F........",
    ".....KKKKKK.....",
    "....KBBBBBBK....",
    "...KBHBBBBBBK..."
  ];
  let eyes;
  let mouth;
  if (dir === "down") {
    eyes = "...KBWKBBWKBK...";
    mouth = "...KDBBMMBBDK...";
  } else if (dir === "side") {
    eyes = "...KBBBBBWKBK...";
    mouth = "...KDBBBBMMDK...";
  } else {
    eyes = "...KBBBBBBBBK...";
    mouth = "...KDBBBBBBDK...";
  }
  const body = [eyes, eyes, "...KBBBBBBBBK...", mouth, "....KDDDDDDK....", ".....KKKKKK....."];
  const feet = frame2 === 0 ? ["....LL....LL....", "....LL....LL...."] : [".....LL..LL.....", "................"];
  return [...top, ...body, ...feet, "................"];
}
var ROCK = [
  "................",
  "....KKKKKK......",
  "...KHHGGGGKK....",
  "..KHHGGGGGGGK...",
  "..KHGGGGGDGGGK..",
  ".KHGGGGGGGDGGK..",
  ".KGGGGDGGGGGGGK.",
  ".KGGGGGDGGGGGGK.",
  ".KGGGGGGGGGGDGK.",
  ".KDGGGGGGGGGDGK.",
  ".KDGGGGDDGGGGDK.",
  "..KDGGGGGGGGDK..",
  "..KDDGGGGGGDDK..",
  "...KKDDDDDDKK...",
  ".....KKKKKK.....",
  "................"
];
var VEIN = setPx(
  setPx(ROCK, [[5, 4], [6, 4], [9, 6], [10, 7], [4, 8], [5, 9], [10, 10], [7, 11], [11, 8]], "Y"),
  [[6, 5], [9, 7], [4, 9]],
  "Z"
);
var ORE = [
  "..KKKK..",
  ".KZZYYK.",
  "KZYYYYYK",
  "KYYYYYYK",
  ".KYYYYK.",
  "..KYYK..",
  "...KK...",
  "........"
];
var KEY = [
  ".KKK....",
  "KZYYK...",
  "KY.YK...",
  "KYYYK...",
  ".KYKKKKK",
  "..KYYYYK",
  "...KYKYK",
  "....K.K."
];
var TREE = [
  "................",
  ".....nnnnn......",
  "...nnlllnnnn....",
  "..nnllllnnnnn...",
  "..nlllnnnnnngn..",
  ".nnllnnnnnnnggn.",
  ".nnlnnnnnnnnggn.",
  ".nnnnnnnnnngggn.",
  "..nnnnnnnnggggn.",
  "..gnnnnnnggggg..",
  "...gggnnggggg...",
  ".....ggTTgg.....",
  "......TTTT......",
  "......TTTT......",
  ".....tTTTTt.....",
  "................"
];
var CHEST = [
  "................",
  "................",
  "...KKKKKKKKKK...",
  "..KwwwwwwwwwwK..",
  "..KwWWWWWWWWwK..",
  "..KYYYYYYYYYYK..",
  "..KwwwwYYwwwwK..",
  "..KKKKKyyKKKKK..",
  "..KwwwwyywwwwK..",
  "..KWWWWWWWWWWK..",
  "..KwwwwwwwwwwK..",
  "..KYYYYYYYYYYK..",
  "..KwwwwwwwwwwK..",
  "..KKKKKKKKKKKK..",
  "................",
  "................"
];
var CHEST_PAL = { w: 9067051, W: 11039804, Y: 15909198, y: 16773544, K: 3875860 };
var PILLAR = [
  "KKKKKKKKKKKKKKKK",
  "KHHHHHHKHHHHHHHK",
  "KhSSSSSKhSSSSSSK",
  "KhSSSSSKhSSSSSSK",
  "KDDDDDDKDDDDDDDK",
  "KKKKKKKKKKKKKKKK",
  "KHHHKHHHHHHHKHHK",
  "KhSSKhSSSSSSKhSK",
  "KhSSKhSSSSSSKhSK",
  "KDDDKDDDDDDDKDDK",
  "KKKKKKKKKKKKKKKK",
  "KHHHHHHKHHHHHHHK",
  "KhSSSSSKhSSSSSSK",
  "KhSSSSSKhSSSSSSK",
  "KDDDDDDKDDDDDDDK",
  "KKKKKKKKKKKKKKKK"
];
var BOMB_0 = [
  "...........SO...",
  "..........SF....",
  ".........F......",
  "......KKFKK.....",
  ".....KbbbbbK....",
  "....KbHHbbbbK...",
  "...KbHbbbbbbbK..",
  "...KbbbbbbbbbK..",
  "...KbbbbbbbbbK..",
  "...KbbbbbbbbbK..",
  "...KbbbbbbbbbK..",
  "....KbbbbbbbK...",
  ".....KbbbbbK....",
  "......KKKKK.....",
  "................",
  "................"
];
var BOMB_1 = ["..........OS....", "...........S....", ...BOMB_0.slice(2)];
var BOMB_PAL = { K: 1118488, b: 2829112, H: 9079456, F: 9067051, S: 16769126, O: 16747562 };
var COIN = [
  "..KKKK..",
  ".KYYYYK.",
  "KYZZYYYK",
  "KYZYYYYK",
  "KYYYYYYK",
  "KYYYYYdK",
  ".KYYddK.",
  "..KKKK.."
];
var COIN_PAL = { K: 8014352, Y: 15909198, Z: 16773544, d: 13144106 };
var LOCK = [
  "..KKKK..",
  ".K....K.",
  ".K....K.",
  "KYYYYYYK",
  "KYYKKYYK",
  "KYYKKYYK",
  "KYYYYYYK",
  "KKKKKKKK"
];
var ICON_FORGE = [
  "............",
  "............",
  "KKKKKKKKKK..",
  "KSSSSSSSSKK.",
  ".KSSSSSSSSK.",
  "..KKSSSSKK..",
  "....KSSK....",
  "....KSSK....",
  "...KSSSSK...",
  "..KSSSSSSK..",
  "..KKKKKKKK..",
  "............"
];
var ICON_SKILLS = [
  ".....YY.....",
  ".....YY.....",
  "....YYYY....",
  "YYYYYYYYYYYY",
  ".YYYYYYYYYY.",
  "..YYYYYYYY..",
  "...YYYYYY...",
  "...YYYYYY...",
  "..YYY..YYY..",
  "..YY....YY..",
  ".YY......YY.",
  "............"
];
var ICON_MAP = [
  "..K.........",
  "..KRRRRR....",
  "..KRRRRRRR..",
  "..KRRRRRRR..",
  "..KRRRRR....",
  "..K.........",
  "..K.........",
  "..K.........",
  "..K.........",
  ".gKggg......",
  "gggggggg....",
  "............"
];
var ICON_HOUSE = [
  ".....RR.....",
  "....RRRR....",
  "...RRRRRR...",
  "..RRRRRRRR..",
  ".RRRRRRRRRR.",
  "..WWWWWWWW..",
  "..WWWWWWWW..",
  "..WWKKWWWW..",
  "..WWKKWBBW..",
  "..WWKKWBBW..",
  "..WWKKWWWW..",
  "..WWWWWWWW.."
];
var ICON_GEAR = [
  ".....GG.....",
  "..G.GGGG.G..",
  "..GGGGGGGG..",
  "..GGG..GGG..",
  "GGGG....GGGG",
  ".GG......GG.",
  ".GG......GG.",
  "GGGG....GGGG",
  "..GGG..GGG..",
  "..GGGGGGGG..",
  "..G.GGGG.G..",
  ".....GG....."
];
var ICON_TROPHY = [
  "............",
  ".YYYYYYYYYY.",
  "Y.YYYYYYYY.Y",
  "Y.YYYYYYYY.Y",
  ".YYYYYYYYYY.",
  "...YYYYYY...",
  "....YYYY....",
  ".....YY.....",
  ".....YY.....",
  "....YYYY....",
  "...YYYYYY...",
  "............"
];
var ICON_BAG = [
  "....KKKK....",
  "...K.FF.K...",
  "..KKKKKKKK..",
  ".KFFFFFFFFK.",
  "KFFFFFFFFFFK",
  "KFFFYYYYFFFK",
  "KFFFYKKYFFFK",
  "KFFFFYYFFFFK",
  "KFFFFFFFFFFK",
  "KFFFFFFFFFFK",
  ".KFFFFFFFFK.",
  "..KKKKKKKK.."
];
var ICON_MARKET = [
  "RRWWRRWWRRWW",
  "RRWWRRWWRRWW",
  "KKKKKKKKKKKK",
  ".K........K.",
  ".K.YY..BB.K.",
  ".K.YY..BB.K.",
  ".KFFFFFFFFK.",
  ".KFKKKKKKFK.",
  ".KFFFFFFFFK.",
  ".KF......FK.",
  ".KF......FK.",
  ".KK......KK."
];
var ICON_PAL = {
  K: 2759959,
  S: 10133672,
  Y: 15909198,
  R: 13129021,
  g: 5216826,
  W: 15259056,
  B: 8370144,
  G: 14207922,
  F: 11039804
};
var CRYSTAL = [
  "...KK...",
  "..KCCK..",
  ".KCWCCK.",
  "KCWCCCdK",
  "KCCCCddK",
  ".KCCddK.",
  "..KCdK..",
  "...KK..."
];
var CRYSTAL_PAL = { K: 1919598, C: 7328757, W: 15137791, d: 3842e3 };
var CAGE = [
  ".....KKKK.......",
  "....K....K......",
  "....K....K......",
  "..KKKKKKKKKKKK..",
  "..KGGGGGGGGGGK..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..K.G..G..G..K..",
  "..KGGGGGGGGGGK..",
  "..KKKKKKKKKKKK..",
  "................",
  "................"
];
var CAGE_OPEN = [
  "................",
  "................",
  "................",
  "..KKKKKKKKKKKK..",
  "..KGGGGGGGGGGK..",
  "..K..........K..",
  "..K..........K..",
  "..K..........K..",
  "..K..........K..",
  "..K..........K..",
  "..K..........K..",
  "..K..........K..",
  "..KGGGGGGGGGGK..",
  "..KKKKKKKKKKKK..",
  "................",
  "................"
];
var CAGE_PAL = { K: 3875860, G: 13144106 };
var ROLE_ATTACKER = [
  "......KK",
  ".....KWK",
  "....KWK.",
  "K..KWK..",
  ".KKWK...",
  "..KK....",
  ".K.KK...",
  "K...K..."
];
var ROLE_SUPPORT = [
  "..KKKK..",
  "..KRRK..",
  "KKKRRKKK",
  "KRRRRRRK",
  "KRRRRRRK",
  "KKKRRKKK",
  "..KRRK..",
  "..KKKK.."
];
var ROLE_COLLECTOR = [
  "..KKKK..",
  "...KK...",
  "..KYYK..",
  ".KYYYYK.",
  "KYYKYYYK",
  "KYKKKYYK",
  "KYYKYYYK",
  ".KKKKKK."
];
var ROLE_SPECIALIST = [
  "....KK..",
  "...KPK..",
  "..KPPK..",
  ".KPPPPKK",
  "KKPPPPK.",
  "..KPPK..",
  "..KPK...",
  "..KK...."
];
var ROLE_PAL = { K: 2759959, W: 14212579, R: 7127114, Y: 15909198, P: 12094704 };
var STAR = [
  "...KK...",
  "...YY...",
  "KKYYYYKK",
  ".KYYYYK.",
  "..YYYY..",
  ".KYKKYK.",
  ".KK..KK.",
  "........"
];
var ITEM_MAPS = {
  weapon: [
    "............",
    "...KKKKKK...",
    "....KYYK....",
    ".....KK.....",
    ".....KK.....",
    "..KKKKKKKK..",
    ".KMLMMMMMMK.",
    ".KMLMKKMMMK.",
    ".KMMMKKMMMK.",
    ".KMMMMMMMMK.",
    ".KDDDDDDDDK.",
    "..KKKKKKKK.."
  ],
  gloves: [
    "............",
    "...K.K.K....",
    "..KMKMKMK...",
    "..KMKMKMK.K.",
    "..KMLMMMKKMK",
    "..KMLMMMMMMK",
    "..KMMMMMMMK.",
    "..KMMMMMMK..",
    "..KYYYYYYK..",
    "..KMMMMMMK..",
    "..KDDDDDDK..",
    "..KKKKKKKK.."
  ],
  helm: [
    "............",
    "....KKKK....",
    "...KMMMMK...",
    "..KMLLMMMK..",
    "..KMLMMMMK..",
    ".KMMMMMMMMK.",
    ".KMKKKKKKMK.",
    ".KMK....KMK.",
    ".KMK....KMK.",
    ".KKK....KKK.",
    "............",
    "............"
  ],
  armor: [
    "............",
    ".KKK....KKK.",
    "KMMMKKKKMMMK",
    "KMMMMMMMMMMK",
    ".KMLMMMMMMK.",
    "..KLMMMMMK..",
    "..KMMMMMMK..",
    "..KMMDDMMK..",
    "..KMMMMMMK..",
    "..KDDDDDDK..",
    "...KKKKKK...",
    "............"
  ],
  pants: [
    "............",
    "..KKKKKKKK..",
    "..KMMMMMMK..",
    "..KYYYYYYK..",
    "..KMLMMMMK..",
    "..KMLMKMMK..",
    "..KMMK.KMK..",
    "..KMMK.KMK..",
    "..KMMK.KMK..",
    "..KDDK.KDK..",
    "..KKKK.KKK..",
    "............"
  ],
  boots: [
    "............",
    "....KKKK....",
    "....KMMK....",
    "....KMMK....",
    "....KLMK....",
    "....KMMK....",
    "....KMLMKK..",
    "...KMMMMMMK.",
    "...KMMMMMMMK",
    "...KDDDDDDDK",
    "...KKKKKKKKK",
    "............"
  ],
  ring: [
    "............",
    ".....KK.....",
    "....KLMK....",
    "....KMMK....",
    "...KKKKKK...",
    "..KYYKKYYK..",
    ".KYK....KYK.",
    ".KYK....KYK.",
    ".KYK....KYK.",
    "..KYYKKYYK..",
    "...KKKKKK...",
    "............"
  ],
  necklace: [
    "............",
    ".KK......KK.",
    "..KY....YK..",
    "...KY..YK...",
    "....KYYK....",
    ".....KK.....",
    "....KMMK....",
    "...KMLMMK...",
    "...KMMMMK...",
    "....KMMK....",
    ".....KK.....",
    "............"
  ],
  flask: [
    "............",
    ".....KK.....",
    "....KYYK....",
    ".....KK.....",
    "....KGGK....",
    "...KMMMMK...",
    "..KMLMMMMK..",
    "..KMMMMMMK..",
    "..KMMMMMMK..",
    "..KDMMMMDK..",
    "...KKKKKK...",
    "............"
  ]
};
var BOSS = [
  "......KK........",
  ".....KLLK.......",
  "....KLWLMK..KK..",
  "...KLWLMMK.KLMK.",
  "...KLLMMMDKLMDK.",
  "..KLWLMMMDKMMDK.",
  "..KLLMMMMDKMMDK.",
  ".KKLMMMMMDKMDKK.",
  "KLMKMMMMMDKMDKLK",
  "KLMKMMMMDDKDDKMK",
  "KMMDKMMMDKKDKMDK",
  ".KMDKMMMDKDKKMDK",
  ".KDDDKMDDKKDDDK.",
  "..KKSSSSSSSSKK..",
  ".KSSSSSSSSSSSSK.",
  "..KKKKKKKKKKKK.."
];
var GEM = [
  "..KKKK..",
  ".KLLMMK.",
  "KLWLMMDK",
  "KMMMMMDK",
  ".KMMMDK.",
  "..KMDK..",
  "...KK...",
  "........"
];
var SEALED = [
  "............",
  "..KKKKKKKK..",
  ".KPPPPRPPPK.",
  ".KPPPPRPPPK.",
  ".KPPPPRPPPK.",
  ".KRRRRSRRRK.",
  ".KPPPPRPPPK.",
  ".KPPPPRPPPK.",
  ".KPPPPRPPPK.",
  ".KPPPPRPPPK.",
  "..KKKKKKKK..",
  "............"
];
function mix(c, target, t) {
  const r = c >> 16 & 255;
  const g = c >> 8 & 255;
  const b = c & 255;
  const tr = target >> 16 & 255;
  const tg = target >> 8 & 255;
  const tb = target & 255;
  return Math.round(r + (tr - r) * t) << 16 | Math.round(g + (tg - g) * t) << 8 | Math.round(b + (tb - b) * t);
}
var CRACK_1 = [[6, 2], [7, 3], [7, 4], [8, 4], [8, 5], [7, 6], [9, 6], [6, 7], [10, 7], [10, 8]];
var CRACK_2 = [...CRACK_1, [4, 8], [5, 9], [5, 10], [11, 9], [12, 10], [8, 9], [8, 10], [9, 11], [6, 11]];
function generateAllTextures(scene) {
  const floorSpecks = [
    [[3, 4], [11, 2], [7, 9], [13, 12], [2, 13], [9, 6]],
    [[5, 2], [12, 7], [3, 10], [10, 13], [14, 4], [7, 14]]
  ];
  WORLDS.forEach((wd, w) => {
    const t = wd.theme;
    floorSpecks.forEach((specks, v) => {
      drawWith(scene, `floor_w${w}_${v}`, 16, 16, (g) => {
        g.fillStyle(t.floor[v], 1);
        g.fillRect(0, 0, 16, 16);
        g.fillStyle(t.speck, 1);
        specks.forEach(([x, y], i) => g.fillRect(x, y, i % 2 ? 2 : 1, 1));
        g.fillStyle(t.hi, 1);
        specks.slice(0, 3).forEach(([x, y]) => g.fillRect((x + 4) % 16, (y + 5) % 16, 1, 1));
        g.fillStyle(t.line, 1);
        g.fillRect(15, 0, 1, 16);
        g.fillRect(0, 15, 16, 1);
      });
    });
    drawMap(scene, `pillar_w${w}`, PILLAR, t.pillar);
    drawMap(scene, `rock_w${w}`, ROCK, t.rock);
    drawMap(scene, `vein_w${w}`, VEIN, { ...t.rock, Y: wd.mineral.color, Z: wd.mineral.light });
    drawMap(scene, `tree_w${w}`, TREE, t.tree);
    drawMap(scene, `ore_${w}`, ORE, { K: 2759959, Y: wd.mineral.color, Z: wd.mineral.light });
    drawMap(scene, `boss_w${w}`, BOSS, {
      K: 1905936,
      M: wd.mineral.color,
      L: wd.mineral.light,
      W: 16777215,
      D: mix(wd.mineral.color, 0, 0.4),
      S: t.pillar.H
    });
  });
  drawMap(scene, "key", KEY, { K: 5913104, Y: 15909198, Z: 16773544 });
  for (const [slot, rows] of Object.entries(ITEM_MAPS)) {
    RARITY_COLORS.forEach((c, r) => {
      const base = r === 0 ? 11053224 : c;
      drawMap(scene, `item_${slot}_${r}`, rows, {
        K: 1905936,
        M: base,
        L: mix(base, 16777215, 0.5),
        D: mix(base, 0, 0.35),
        Y: 14198848,
        G: 14215408
      });
    });
    drawMap(scene, `item_${slot}_empty`, rows, {
      K: 2760213,
      M: 4864558,
      L: 5917246,
      D: 3812902,
      Y: 4864558,
      G: 5917246
    });
  }
  drawMap(scene, "sealed", SEALED, { K: 3875860, P: 13150328, R: 13129021, S: 15909198 });
  for (const [id, g] of Object.entries(GEMS)) {
    drawMap(scene, `gem_${id}`, GEM, { K: 1905936, M: g.color, L: g.light, W: 16777215, D: mix(g.color, 0, 0.35) });
  }
  drawMap(scene, "gem_empty", GEM, { K: 2760213, M: 4864558, L: 5917246, W: 5917246, D: 3812902 });
  drawMap(scene, "chest", CHEST, CHEST_PAL);
  drawWith(scene, "crack_1", 16, 16, (g) => {
    g.fillStyle(1906966, 1);
    CRACK_1.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
  });
  drawWith(scene, "crack_2", 16, 16, (g) => {
    g.fillStyle(1906966, 1);
    CRACK_2.forEach(([x, y]) => g.fillRect(x, y, 1, 1));
  });
  drawMap(scene, "bomb_0", BOMB_0, BOMB_PAL);
  drawMap(scene, "bomb_1", BOMB_1, BOMB_PAL);
  const boom = [
    [[16777215, 5], [16773544, 3]],
    [[16769126, 7], [16773544, 5], [16777215, 2]],
    [[16747562, 8], [16765002, 6], [16773544, 3]],
    [[8018512, 6], [13129021, 4], [16747562, 2]]
  ];
  boom.forEach((layers, i) => {
    drawWith(scene, `boom_${i}`, 16, 16, (g) => {
      layers.forEach(([color, r]) => {
        g.fillStyle(color, 1);
        g.fillRect(8 - r, 8 - r + 1, r * 2, r * 2 - 2);
        g.fillRect(8 - r + 1, 8 - r, r * 2 - 2, r * 2);
      });
    });
  });
  drawMap(scene, "coin", COIN, COIN_PAL);
  drawWith(scene, "debris", 2, 2, (g) => {
    g.fillStyle(16777215, 1);
    g.fillRect(0, 0, 2, 2);
  });
  drawMap(scene, "icon_lock", LOCK, { K: 2759959, Y: 14207922 });
  drawMap(scene, "icon_forge", ICON_FORGE, ICON_PAL);
  drawMap(scene, "icon_skills", ICON_SKILLS, ICON_PAL);
  drawMap(scene, "icon_map", ICON_MAP, ICON_PAL);
  drawMap(scene, "icon_house", ICON_HOUSE, ICON_PAL);
  drawMap(scene, "icon_bag", ICON_BAG, ICON_PAL);
  drawMap(scene, "icon_market", ICON_MARKET, ICON_PAL);
  drawMap(scene, "icon_gear", ICON_GEAR, ICON_PAL);
  drawMap(scene, "icon_trophy", ICON_TROPHY, ICON_PAL);
  PALETTES.forEach((h, id) => {
    const pal = {
      K: 2759959,
      B: h.color,
      D: h.dark,
      H: h.light,
      W: 16777215,
      M: 8006443,
      F: 9067051,
      S: 16769126,
      O: 16747562,
      L: 3877408
    };
    for (const dir of ["down", "up", "side"]) {
      for (const f of [0, 1]) drawMap(scene, `hero${id}_${dir}_${f}`, heroRows(dir, f), pal);
    }
  });
  drawMap(scene, "crystal", CRYSTAL, CRYSTAL_PAL);
  drawMap(scene, "cage", CAGE, CAGE_PAL);
  drawMap(scene, "cage_open", CAGE_OPEN, CAGE_PAL);
  drawMap(scene, "role_attacker", ROLE_ATTACKER, ROLE_PAL);
  drawMap(scene, "role_support", ROLE_SUPPORT, ROLE_PAL);
  drawMap(scene, "role_collector", ROLE_COLLECTOR, ROLE_PAL);
  drawMap(scene, "role_specialist", ROLE_SPECIALIST, ROLE_PAL);
  drawMap(scene, "star", STAR, { Y: 15909198, K: 8014352 });
  drawMap(scene, "star_empty", STAR, { Y: 4863526, K: 2759959 });
  drawWith(scene, "spark", 4, 4, (g) => {
    g.fillStyle(16777215, 1);
    g.fillRect(1, 0, 2, 4);
    g.fillRect(0, 1, 4, 2);
  });
}
function createAnimations(scene) {
  PALETTES.forEach((_, id) => {
    for (const dir of ["down", "up", "side"]) {
      scene.anims.create({
        key: `h${id}_walk_${dir}`,
        frames: [{ key: `hero${id}_${dir}_0` }, { key: `hero${id}_${dir}_1` }],
        frameRate: 8,
        repeat: -1
      });
    }
  });
  scene.anims.create({ key: "bomb_fuse", frames: [{ key: "bomb_0" }, { key: "bomb_1" }], frameRate: 6, repeat: -1 });
  scene.anims.create({
    key: "boom",
    frames: [0, 1, 2, 3].map((i) => ({ key: `boom_${i}` })),
    frameRate: 16,
    repeat: 0
  });
}

// src/config/iconArt.js
var ICON_SHEET = "assets/icons/icons.png";
var ICON_FRAMES = { "sealed": [0, 0, 176, 176], "item_weapon_0": [178, 0, 176, 176], "item_weapon_1": [356, 0, 176, 176], "item_weapon_2": [534, 0, 176, 176], "item_weapon_3": [712, 0, 176, 176], "item_weapon_4": [890, 0, 176, 176], "item_weapon_empty": [1068, 0, 176, 176], "item_gloves_0": [1246, 0, 176, 176], "item_gloves_1": [1424, 0, 176, 176], "item_gloves_2": [1602, 0, 176, 176], "item_gloves_3": [1780, 0, 176, 176], "item_gloves_4": [0, 178, 176, 176], "item_gloves_empty": [178, 178, 176, 176], "item_helm_0": [356, 178, 176, 176], "item_helm_1": [534, 178, 176, 176], "item_helm_2": [712, 178, 176, 176], "item_helm_3": [890, 178, 176, 176], "item_helm_4": [1068, 178, 176, 176], "item_helm_empty": [1246, 178, 176, 176], "item_armor_0": [1424, 178, 176, 176], "item_armor_1": [1602, 178, 176, 176], "item_armor_2": [1780, 178, 176, 176], "item_armor_3": [0, 356, 176, 176], "item_armor_4": [178, 356, 176, 176], "item_armor_empty": [356, 356, 176, 176], "item_pants_0": [534, 356, 176, 176], "item_pants_1": [712, 356, 176, 176], "item_pants_2": [890, 356, 176, 176], "item_pants_3": [1068, 356, 176, 176], "item_pants_4": [1246, 356, 176, 176], "item_pants_empty": [1424, 356, 176, 176], "item_boots_0": [1602, 356, 176, 176], "item_boots_1": [1780, 356, 176, 176], "item_boots_2": [0, 534, 176, 176], "item_boots_3": [178, 534, 176, 176], "item_boots_4": [356, 534, 176, 176], "item_boots_empty": [534, 534, 176, 176], "item_ring_0": [712, 534, 176, 176], "item_ring_1": [890, 534, 176, 176], "item_ring_2": [1068, 534, 176, 176], "item_ring_3": [1246, 534, 176, 176], "item_ring_4": [1424, 534, 176, 176], "item_ring_empty": [1602, 534, 176, 176], "item_necklace_0": [1780, 534, 176, 176], "item_necklace_1": [0, 712, 176, 176], "item_necklace_2": [178, 712, 176, 176], "item_necklace_3": [356, 712, 176, 176], "item_necklace_4": [534, 712, 176, 176], "item_necklace_empty": [712, 712, 176, 176], "item_flask_0": [890, 712, 176, 176], "item_flask_1": [1068, 712, 176, 176], "item_flask_2": [1246, 712, 176, 176], "item_flask_3": [1424, 712, 176, 176], "item_flask_4": [1602, 712, 176, 176], "item_flask_empty": [1780, 712, 176, 176], "cage": [0, 890, 128, 128], "cage_open": [130, 890, 128, 128], "ui_bomb": [260, 890, 128, 128], "ui_heroes": [390, 890, 128, 128], "ui_chest": [520, 890, 128, 128], "icon_forge": [650, 890, 128, 128], "icon_skills": [780, 890, 128, 128], "icon_map": [910, 890, 128, 128], "icon_house": [1040, 890, 128, 128], "icon_bag": [1170, 890, 128, 128], "icon_market": [1300, 890, 128, 128], "icon_lock": [1430, 890, 128, 128], "icon_gear": [1560, 890, 128, 128], "icon_trophy": [1690, 890, 128, 128], "icon_premium": [1820, 890, 128, 128], "coin": [0, 1020, 112, 112], "crystal": [114, 1020, 112, 112], "key": [228, 1020, 112, 112], "star": [342, 1020, 112, 112], "star_empty": [456, 1020, 112, 112], "role_attacker": [570, 1020, 112, 112], "role_support": [684, 1020, 112, 112], "role_collector": [798, 1020, 112, 112], "role_specialist": [912, 1020, 112, 112], "ore_0": [1026, 1020, 112, 112], "ore_1": [1140, 1020, 112, 112], "ore_2": [1254, 1020, 112, 112], "ore_3": [1368, 1020, 112, 112], "ore_4": [1482, 1020, 112, 112], "gem_ruby": [1596, 1020, 112, 112], "gem_sapphire": [1710, 1020, 112, 112], "gem_quartz": [1824, 1020, 112, 112], "gem_emerald": [0, 1134, 112, 112], "gem_tourmaline": [114, 1134, 112, 112], "gem_topaz": [228, 1134, 112, 112], "gem_onyx": [342, 1134, 112, 112], "gem_aquamarine": [456, 1134, 112, 112], "gem_empty": [570, 1134, 112, 112] };
var ICON_SIZES = { ui_bomb: 16, ui_heroes: 16, ui_chest: 16, icon_premium: 12 };

// src/config/iconPainted.js
var PAINTED_SHEET = "assets/icons/ui_pintados.png";
var PAINTED_FRAMES = { "coin": [0, 0, 192, 192], "crystal": [194, 0, 192, 192], "key": [388, 0, 192, 192], "essence": [582, 0, 192, 192], "cage": [776, 0, 192, 192], "cage_open": [970, 0, 192, 192], "ui_bomb": [0, 194, 192, 192], "ui_heroes": [194, 194, 192, 192], "icon_bag": [388, 194, 192, 192], "icon_house": [582, 194, 192, 192], "icon_menu": [776, 194, 192, 192], "icon_map": [970, 194, 192, 192], "icon_trophy": [0, 388, 192, 192], "icon_ranking": [194, 388, 192, 192], "icon_clan": [388, 388, 192, 192], "icon_gear": [582, 388, 192, 192], "icon_skills": [776, 388, 192, 192], "icon_forge": [970, 388, 192, 192], "icon_market": [0, 582, 192, 192], "icon_premium": [194, 582, 192, 192], "ui_chest": [388, 582, 192, 192], "sealed": [582, 582, 192, 192], "icon_lock": [776, 582, 192, 192], "star": [970, 582, 192, 192], "ore_0": [0, 776, 192, 192], "ore_1": [194, 776, 192, 192], "ore_2": [388, 776, 192, 192], "ore_3": [582, 776, 192, 192], "ore_4": [776, 776, 192, 192], "gem_ruby": [970, 776, 192, 192], "gem_sapphire": [0, 970, 192, 192], "gem_quartz": [194, 970, 192, 192], "gem_emerald": [388, 970, 192, 192], "gem_tourmaline": [582, 970, 192, 192], "gem_topaz": [776, 970, 192, 192], "gem_onyx": [970, 970, 192, 192], "gem_aquamarine": [0, 1164, 192, 192], "gem_empty": [194, 1164, 192, 192], "gem_locked": [388, 1164, 192, 192], "role_attacker": [582, 1164, 192, 192], "role_support": [776, 1164, 192, 192], "role_collector": [970, 1164, 192, 192], "role_specialist": [0, 1358, 192, 192], "star_empty": [194, 1358, 192, 192] };
var PAINTED_SIZES = { "essence": 14, "icon_ranking": 16, "icon_clan": 16, "icon_menu": 18, "gem_locked": 8 };

// src/config/exclusiveArt.js
var EX_ART = ["attacker_0", "attacker_1", "attacker_2", "attacker_3", "attacker_4", "support_0", "support_1", "support_2", "support_3", "support_4", "collector_0", "collector_1", "collector_2", "collector_3", "collector_4", "specialist_0", "specialist_1", "specialist_2", "specialist_3", "specialist_4", "common_0", "common_1", "common_2", "common_3"];
var EX_CELL = 144;

// src/data/exclusive.js
var EX_CLASSES = {
  attacker: {
    name: "Demolidor",
    color: "#e8705a",
    theme: "rocha, magma e demoli\xE7\xE3o pesada",
    pieces: {
      weapon: "Martelo",
      gloves: "Manoplas",
      helm: "Capacete",
      armor: "Coura\xE7a",
      pants: "Grevas",
      boots: "Coturnos",
      ring: "Anel",
      necklace: "Medalh\xE3o",
      flask: "Cantil"
    },
    tiers: ["de Pedreira", "de Malaquita", "de Cobalto", "de Magma", "do N\xFAcleo"]
  },
  support: {
    name: "Engenheira",
    color: "#5fd4e0",
    theme: "engrenagens, oficina e energia ciano",
    pieces: {
      weapon: "Lan\xE7a-Cargas",
      gloves: "Luvas Mec\xE2nicas",
      helm: "Viseira",
      armor: "Colete",
      pants: "Perneiras",
      boots: "Botas Magn\xE9ticas",
      ring: "Anel",
      necklace: "Pingente",
      flask: "Bateria"
    },
    tiers: ["de Oficina", "de Circuito", "de Plasma", "de Solda", "da Aurora"]
  },
  collector: {
    name: "Extrator",
    color: "#f2c14e",
    theme: "garimpo, \xEDm\xE3s e ouro",
    pieces: {
      weapon: "Picareta",
      gloves: "Garras",
      helm: "Capacete-Lanterna",
      armor: "Jaqueta",
      pants: "Cal\xE7as de Garimpo",
      boots: "Botinas",
      ring: "Anel",
      necklace: "Colar",
      flask: "Frasco"
    },
    tiers: ["de Cascalho", "de Esmeralda", "de Safira", "de Ouro Real", "do Eldorado"]
  },
  specialist: {
    name: "T\xE9cnico",
    color: "#b48cff",
    theme: "cristais, lentes e feixes de luz",
    pieces: {
      weapon: "Disparador",
      gloves: "Luvas",
      helm: "Visor",
      armor: "Traje",
      pants: "Perneiras",
      boots: "Botas",
      ring: "Anel",
      necklace: "Amuleto",
      flask: "Ampola"
    },
    tiers: ["de Campo", "de F\xF3ton", "de Prisma", "das Estrelas", "do Infinito"]
  }
};
var EX_CLASS_IDS = Object.keys(EX_CLASSES);
var EX_SETS = {
  ex_attacker: { name: "Demolidor", color: "#e8705a", bonus2: { attr: "attack", pct: 0.1 }, bonus4: { attr: "penetration", flat: 8 } },
  ex_support: { name: "Engenheira", color: "#5fd4e0", bonus2: { attr: "energy", pct: 0.15 }, bonus4: { attr: "cooldown", flat: 8 } },
  ex_collector: { name: "Extrator", color: "#f2c14e", bonus2: { attr: "luck", flat: 4 }, bonus4: { attr: "speed", pct: 0.1 } },
  ex_specialist: { name: "T\xE9cnico", color: "#b48cff", bonus2: { attr: "critChance", flat: 5 }, bonus4: { attr: "critDamage", flat: 50 } }
};
var exName = (cls, slot, rarity) => {
  const c = EX_CLASSES[cls];
  return c ? `${c.pieces[slot]} ${c.tiers[Math.max(0, Math.min(4, rarity))]}` : null;
};

// src/data/items.js
var SLOTS = [
  { id: "weapon", name: "Detonador", main: "attack" },
  { id: "gloves", name: "Luvas", main: "luck" },
  { id: "helm", name: "Elmo", main: "penetration" },
  { id: "armor", name: "Peitoral", main: "energy" },
  { id: "pants", name: "Cal\xE7as", main: "critChance" },
  { id: "boots", name: "Botas", main: "speed" },
  { id: "ring", name: "Anel", main: "attack" },
  { id: "necklace", name: "Colar", main: "critDamage" },
  { id: "flask", name: "Frasco", main: "cooldown" }
];
var SLOT_IDS = SLOTS.map((s) => s.id);
var slotById = (id) => SLOTS.find((s) => s.id === id);
var GEAR_SLOTS = [
  { key: "weapon", type: "weapon", name: "Detonador" },
  { key: "gloves", type: "gloves", name: "Luvas" },
  { key: "helm", type: "helm", name: "Elmo" },
  { key: "armor", type: "armor", name: "Peitoral" },
  { key: "pants", type: "pants", name: "Cal\xE7as" },
  { key: "boots", type: "boots", name: "Botas" },
  { key: "ring", type: "ring", name: "Anel" },
  { key: "ring2", type: "ring", name: "Anel 2" },
  { key: "necklace", type: "necklace", name: "Colar" },
  { key: "flask", type: "flask", name: "Frasco" }
];
var GEAR_KEYS = GEAR_SLOTS.map((g) => g.key);
var gearSlotByKey = (k) => GEAR_SLOTS.find((g) => g.key === k);
var SETS = {
  miner: {
    name: "Minerador",
    color: "#ffd86a",
    bonus2: { attr: "luck", flat: 3 },
    bonus4: { attr: "energy", pct: 0.15 }
  },
  spark: {
    name: "Fa\xEDsca",
    color: "#ff9a4a",
    bonus2: { attr: "critChance", flat: 5 },
    bonus4: { attr: "critDamage", flat: 40 }
  },
  thunder: {
    name: "Trov\xE3o",
    color: "#8cc2f5",
    bonus2: { attr: "attack", pct: 0.15 },
    bonus4: { attr: "penetration", flat: 10 }
  }
};
var SET_IDS = Object.keys(SETS);
Object.assign(SETS, EX_SETS);
var ALL_SET_IDS = Object.keys(SETS);

// src/art/icons.js
var SHEET = "icon_sheet";
var PAINTED2 = "icon_sheet_painted";
var EX_READY = /* @__PURE__ */ new Set();
var exPending = /* @__PURE__ */ new Set();
var iconScene = null;
var itemSize = 16;
function loadIcons(scene, owned = []) {
  if (scene.sys.game.renderer.type !== Phaser.WEBGL) return;
  scene.load.image(SHEET, ICON_SHEET);
  scene.load.image(PAINTED2, PAINTED_SHEET);
  const want = new Set(EX_ART.filter((k) => k.startsWith("common_")));
  for (const it of owned) want.add(`${it.cls || "common"}_${it.rarity}`);
  for (const k of EX_ART) if (want.has(k)) scene.load.image(`ex_sheet_${k}`, `assets/icons/ex_${k}.png`);
}
function setIconScene(scene) {
  iconScene = scene;
}
function requestItemArt(k) {
  if (EX_READY.has(k) || exPending.has(k) || !EX_ART.includes(k) || !iconScene?.sys.isActive()) return;
  exPending.add(k);
  const s = iconScene;
  const key = `ex_sheet_${k}`;
  s.load.image(key, `assets/icons/ex_${k}.png`);
  s.load.once(`filecomplete-image-${key}`, () => {
    exPending.delete(k);
    cutEx(s, k);
    s.game.events.emit("item-art", k);
  });
  s.load.start();
}
function cutEx(scene, k) {
  const [cls, r] = k.split("_");
  const frames = {};
  SLOT_IDS.forEach((slot, i) => {
    frames[`ex_${cls}_${slot}_${r}`] = [i % 3 * (EX_CELL + 2), Math.floor(i / 3) * (EX_CELL + 2), EX_CELL, EX_CELL];
  });
  cutSheet(scene, `ex_sheet_${k}`, frames, Object.fromEntries(Object.keys(frames).map((key) => [key, itemSize])));
  if (scene.textures.exists(`ex_${cls}_weapon_${r}`)) EX_READY.add(k);
}
function setupIcons(scene) {
  cutSheet(scene, SHEET, ICON_FRAMES, ICON_SIZES);
  cutSheet(scene, PAINTED2, PAINTED_FRAMES, { ...ICON_SIZES, ...PAINTED_SIZES });
  itemSize = scene.textures.exists("item_weapon_0") ? scene.textures.get("item_weapon_0").get().width : 16;
  for (const k of EX_ART) if (scene.textures.exists(`ex_sheet_${k}`)) cutEx(scene, k);
  if (EX_ART.includes("common_0")) {
    for (const slot of SLOT_IDS) {
      const key = `item_${slot}_empty`;
      const srcKey = `ex_common_${slot}_0`;
      if (!scene.textures.exists(srcKey)) continue;
      const lw = scene.textures.exists(key) ? scene.textures.get(key).get().width : itemSize;
      const src = scene.textures.get(srcKey).getSourceImage();
      const cv = document.createElement("canvas");
      cv.width = src.width;
      cv.height = src.height;
      const g = cv.getContext("2d");
      g.drawImage(src, 0, 0);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = "rgba(190, 150, 240, 0.22)";
      g.fillRect(0, 0, cv.width, cv.height);
      if (scene.textures.exists(key)) scene.textures.remove(key);
      const tex = scene.textures.addCanvas(key, cv);
      tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
      fitFrame(tex, lw, lw, 0.5);
    }
  }
}
function cutSheet(scene, sheet, frames, sizes) {
  if (!scene.textures.exists(sheet)) return;
  const src = scene.textures.get(sheet).getSourceImage();
  for (const [key, [x, y, w, h]] of Object.entries(frames)) {
    let lw = sizes[key] || 8, lh = lw;
    if (scene.textures.exists(key)) {
      const f = scene.textures.get(key).get();
      lw = f.width;
      lh = f.height;
      scene.textures.remove(key);
    }
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    cv.getContext("2d").drawImage(src, x, y, w, h, 0, 0, w, h);
    const tex = scene.textures.addCanvas(key, cv);
    tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    fitFrame(tex, lw, lh, 0.5);
  }
  scene.textures.remove(sheet);
}

// src/systems/Grid.js
function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function seedFor(world, stage, difficulty) {
  return (Math.imul(world + 1, 73856093) ^ Math.imul(stage, 19349663) ^ Math.imul(difficulty + 1, 83492791)) >>> 0;
}
var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function earlyEase(gi, key) {
  const E = BALANCE.stage.earlyEase;
  if (!E || gi >= E.stages) return 1;
  const t = Math.max(0, gi - 1) / (E.stages - 1);
  return E[key] + (1 - E[key]) * t;
}
function rawStageCurve(gi) {
  const S2 = BALANCE.stage;
  const n = Math.max(0, gi - 1);
  return (1 + S2.hpGrowthPerStage * n) * Math.pow(S2.hpCompound || 1, n);
}
var lastGi = () => BALANCE.stage.stagesPerWorld * BALANCE.stage.worldsPerDifficulty;
function stageHpGrowth(gi, difficulty) {
  if (!difficulty) return rawStageCurve(gi) * earlyEase(gi, "hpMult");
  const D = BALANCE.difficulties;
  const R2 = rawStageCurve(lastGi());
  const end = D[difficulty].hp * R2;
  const start = (BALANCE.stage.difficultyStart ?? 0.3) * D[difficulty - 1].hp * R2;
  const k = Math.log(end / start) / Math.log(R2);
  return start * Math.pow(rawStageCurve(gi), k);
}
function stageGoldScale(gi, difficulty = 0) {
  const g = Math.max(1, gi);
  const D = BALANCE.difficulties[difficulty] || BALANCE.difficulties[0];
  const hp = difficulty ? stageHpGrowth(g, difficulty) : rawStageCurve(g);
  return hp * (1 + BALANCE.loot.rewardGrowthPerStage * (g - 1) * 0.25) * (D.reward / D.hp);
}
var Grid = class {
  constructor() {
    const { cols, rows, tile } = BALANCE.grid;
    this.cols = cols;
    this.rows = rows;
    this.tile = tile;
    this.originX = Math.floor((BALANCE.screen.width - cols * tile) / 2);
    this.originY = BALANCE.layout.arenaY + (BALANCE.grid.offsetY ?? Math.floor((BALANCE.layout.arenaH - rows * tile) / 2));
    const n = cols * rows;
    this.pillars = new Uint8Array(n);
    this.objects = new Array(n).fill(null);
    this.bombs = new Array(n).fill(null);
    this.tileReserved = /* @__PURE__ */ new Map();
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (BALANCE.grid.pillars && x % 2 === 1 && y % 2 === 1) this.pillars[this.idx(x, y)] = 1;
      }
    }
    this.nextId = 1;
    this.total = 0;
    this.remaining = 0;
  }
  idx(x, y) {
    return y * this.cols + x;
  }
  xy(i) {
    return [i % this.cols, Math.floor(i / this.cols)];
  }
  inBounds(x, y) {
    return x >= 0 && y >= 0 && x < this.cols && y < this.rows;
  }
  isPillar(x, y) {
    return this.pillars[this.idx(x, y)] === 1;
  }
  objectAt(x, y) {
    return this.objects[this.idx(x, y)];
  }
  bombAt(x, y) {
    return this.bombs[this.idx(x, y)];
  }
  // Pode andar: dentro da grade, sem pilar e sem objeto. Bombas não bloqueiam (simplificação).
  isWalkable(x, y) {
    if (!this.inBounds(x, y)) return false;
    const i = this.idx(x, y);
    return !this.pillars[i] && !this.objects[i];
  }
  toWorld(x, y) {
    return { x: this.originX + x * this.tile + this.tile / 2, y: this.originY + y * this.tile + this.tile / 2 };
  }
  // Cria os objetos de uma fase. Devolve a lista criada.
  // opts.endlessDepth: Abismo · opts.boss: põe o Chefe Cristal · opts.bossOnly: só o chefe (Colosso).
  generate(world, stage, difficulty, opts = {}) {
    const endlessDepth = opts.endlessDepth || 0;
    const S2 = BALANCE.stage;
    this.objects.fill(null);
    this.bombs.fill(null);
    this.tileReserved.clear();
    const rand = mulberry32(endlessDepth ? seedFor(7, endlessDepth, 9) : seedFor(world, stage, difficulty));
    const spawn = new Set(S2.spawn.map(([x, y]) => this.idx(x, y)));
    const types = Object.keys(S2.weights);
    const totalWeight = types.reduce((s, t) => s + S2.weights[t], 0);
    const gi = world * S2.stagesPerWorld + stage;
    let growth = stageHpGrowth(gi, difficulty);
    const H3 = S2.hardness;
    let armor = Math.min(H3.max, gi * H3.perStage + world * H3.perWorld + difficulty * H3.perDifficulty);
    if (endlessDepth) {
      const E = BALANCE.endless;
      growth = E.hpStart * Math.pow(E.hpGrowth, endlessDepth - 1);
      armor = Math.min(E.armorMax, E.armorStart + E.armorPerDepth * endlessDepth);
    }
    this.armor = armor;
    const list = [];
    const B = BALANCE.boss;
    const [bx, by] = B.tile;
    const [bw, bh] = B.size || [1, 1];
    const x0 = bx - Math.floor(bw / 2), y0 = by - bh + 1;
    const bossTiles = [];
    for (let yy = y0; yy <= by; yy++) for (let xx = x0; xx < x0 + bw; xx++) bossTiles.push([xx, yy]);
    const nearBoss = (x, y) => x >= x0 - 1 && x <= x0 + bw && y >= y0 - 1 && y <= by + 1;
    if (opts.boss || opts.bossOnly) {
      const hp = opts.bossHp ?? Math.max(1, Math.round(B.hp * growth));
      const boss = {
        id: this.nextId++,
        type: "boss",
        x: bx,
        y: by,
        tiles: bossTiles,
        hp,
        maxHp: hp,
        armor: opts.bossArmor ?? armor,
        pending: 0,
        reserved: 0,
        sprite: null,
        crack: null
      };
      bossTiles.forEach(([xx, yy]) => {
        this.objects[this.idx(xx, yy)] = boss;
      });
      list.push(boss);
    }
    const fill = opts.bossOnly ? 0 : S2.fillChance * (opts.boss ? B.fillMult : 1);
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const i = this.idx(x, y);
        if (this.pillars[i] || spawn.has(i) || this.objects[i]) continue;
        if ((opts.boss || opts.bossOnly) && nearBoss(x, y)) continue;
        if (rand() >= fill) continue;
        let r = rand() * totalWeight;
        let type = types[0];
        for (const t of types) {
          r -= S2.weights[t];
          if (r < 0) {
            type = t;
            break;
          }
        }
        const hp = Math.max(1, Math.round(S2.baseHp[type] * growth));
        const obj = { id: this.nextId++, type, x, y, hp, maxHp: hp, armor, pending: 0, reserved: 0, sprite: null, crack: null };
        this.objects[i] = obj;
        list.push(obj);
      }
    }
    this.total = list.length;
    this.remaining = list.length;
    return list;
  }
  // Área da explosão em cruz a partir de (x, y).
  // Para no pilar; para no primeiro objeto ou bomba de cada direção (incluindo-o).
  // "pierce" = quantos objetos a explosão atravessa por direção (Especialista).
  cross(x, y, range, pierce = 0) {
    const res = { tiles: [{ x, y }], objects: [], bombs: [], dist: /* @__PURE__ */ new Map() };
    for (const [dx, dy] of DIRS) {
      let hits = 0;
      for (let s = 1; s <= range; s++) {
        const nx = x + dx * s;
        const ny = y + dy * s;
        if (!this.inBounds(nx, ny) || this.isPillar(nx, ny)) break;
        res.tiles.push({ x: nx, y: ny });
        const i = this.idx(nx, ny);
        if (this.objects[i]) {
          const o = this.objects[i];
          if (!res.objects.includes(o)) res.objects.push(o);
          if (!res.dist.has(o) || res.dist.get(o) > s) res.dist.set(o, s);
          hits += 1;
          if (hits > pierce) break;
          continue;
        }
        if (this.bombs[i]) {
          res.bombs.push(this.bombs[i]);
          break;
        }
      }
    }
    return res;
  }
  // Quanto de HP ainda "sobra" depois de bombas plantadas e reservas dos heróis.
  effectiveHp(obj) {
    return obj.hp - obj.pending - obj.reserved;
  }
  // Tiles que vão ser atingidos por bombas já plantadas.
  dangerSet() {
    const set = /* @__PURE__ */ new Set();
    this.bombs.forEach((b) => {
      if (!b) return;
      for (const t of this.cross(b.x, b.y, b.range, b.pierce).tiles) set.add(this.idx(t.x, t.y));
    });
    return set;
  }
};

// src/systems/Items.js
var I = BALANCE.items;
var F = BALANCE.forge;
var PCT = /* @__PURE__ */ new Set(["luck", "critChance", "critDamage", "penetration", "cooldown"]);
var ATTRS = BALANCE.attributes.ids;
var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
var round2 = (v) => Math.round(v * 100) / 100;
function weighted(weights) {
  const total = weights.reduce((s, w) => s + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i];
    if (r < 0) return i;
  }
  return 0;
}
function currentItemLevel() {
  if (economy.mode === "endless") return Math.min(300, BALANCE.endless.itemLevelStart + economy.endlessDepth * 2);
  return Math.min(300, economy.globalIndex() + economy.difficulty * I.levelPerDifficulty);
}
function itemDiffFor(ilvl, difficulty = economy.difficulty) {
  if (economy.mode === "endless") return 0;
  return Math.max(0, Math.min(difficulty || 0, Math.floor((ilvl - 1) / I.levelPerDifficulty), BALANCE.difficulties.length - 1));
}
function rollItem(ilvl, world, force = {}) {
  const slot = force.slot ?? pick(SLOT_IDS);
  const rarity = force.rarity ?? weighted(I.rarityWeights);
  const main = slotById(slot).main;
  const pool = ATTRS.filter((a) => a !== main);
  const affixes = [];
  for (let i = 0; i < I.affixCount[rarity] && pool.length; i++) {
    const attr = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    affixes.push({ attr, roll: round2(0.7 + Math.random() * 0.3) });
  }
  const diff = force.diff ?? itemDiffFor(ilvl);
  if (rarity >= 4 && !force.cls) force = { ...force, cls: pick(EX_CLASS_IDS) };
  if (force.cls && EX_CLASS_IDS.includes(force.cls)) {
    return { uid: 0, slot, rarity, ilvl, world, diff, plus: 0, stars: 0, affixes, set: `ex_${force.cls}`, cls: force.cls, locked: false, tradable: true };
  }
  const set = rarity >= I.setMinRarity && Math.random() < I.setChance ? pick(SET_IDS) : null;
  return { uid: 0, slot, rarity, ilvl, world, diff, plus: 0, stars: 0, affixes, set, locked: false, tradable: true };
}
function levelMult(attr, ilvl) {
  return 1 + (PCT.has(attr) ? I.pctPerLevel : I.flatPerLevel) * (ilvl - 1);
}
function qualityMult(item) {
  return I.rarityMult[item.rarity] * (1 + I.plusBonus * item.plus) * (1 + I.starBonus * item.stars) * (item.cls ? 1 + I.exclusive.bonus : 1);
}
function itemStats(item) {
  const q = qualityMult(item);
  const main = slotById(item.slot).main;
  const out = { [main]: round2(I.base[main] * levelMult(main, item.ilvl) * q) };
  for (const a of item.affixes) {
    const v = I.base[a.attr] * levelMult(a.attr, item.ilvl) * q * I.affixMult * a.roll;
    out[a.attr] = round2((out[a.attr] || 0) + v);
  }
  return out;
}
function itemMain(item) {
  return slotById(item.slot).main;
}
function itemPower(item) {
  const w = BALANCE.attributes.powerWeights;
  const st = itemStats(item);
  return Math.round(Object.entries(st).reduce((s, [a, v]) => s + v * w[a], 0));
}
function gearBonus(items) {
  const flat = {};
  const pct2 = {};
  for (const it of items) {
    for (const [a, v] of Object.entries(itemStats(it))) flat[a] = (flat[a] || 0) + v;
  }
  for (const b of activeSetBonuses(items)) {
    if (b.flat) flat[b.attr] = (flat[b.attr] || 0) + b.flat;
    if (b.pct) pct2[b.attr] = (pct2[b.attr] || 0) + b.pct;
  }
  return { flat, pct: pct2 };
}
function setCounts(items) {
  const counts = {};
  for (const it of items) if (it.set) counts[it.set] = (counts[it.set] || 0) + 1;
  return counts;
}
function activeSetBonuses(items) {
  const out = [];
  for (const [id, n] of Object.entries(setCounts(items))) {
    if (n >= 2) out.push({ set: id, pieces: 2, ...SETS[id].bonus2 });
    if (n >= 4) out.push({ set: id, pieces: 4, ...SETS[id].bonus4 });
  }
  return out;
}
function revealSealed() {
  if (economy.sealed.length === 0) return { error: "none" };
  if (economy.bagCount() >= I.inventoryMax) return { error: "full" };
  const s = economy.sealed.shift();
  const ex = s.ex || Math.random() < I.exclusive.revealChance;
  const item = economy.addItem(rollItem(s.ilvl, s.world, { diff: s.diff, cls: ex ? pick(EX_CLASS_IDS) : void 0 }));
  economy.bump("sealedRevealed");
  economy.emit("items");
  return { item };
}
function stageGoldAt(gi, d = 0) {
  return BALANCE.altar.stageGold * stageGoldScale(Math.max(1, gi), d);
}
function itemStageGold(item) {
  const d = item.diff ?? 0;
  return stageGoldAt(item.ilvl - d * I.levelPerDifficulty, d);
}
function forgeCost(item) {
  if (item.plus >= F.maxPlus) return null;
  const d = item.diff ?? 0;
  const scale = stageGoldScale(Math.max(1, item.ilvl - d * I.levelPerDifficulty), d);
  const gold = Math.round(F.goldBase * scale * Math.pow(F.goldGrowth, item.plus) * (1 + item.rarity * F.rarityGold));
  const minerals = Math.round((F.mineralBase + F.mineralPerPlus * item.plus) * (1 + item.rarity * F.rarityMineral));
  return { gold, minerals, world: item.world };
}
function forgeChance(item) {
  return F.chance[item.plus] ?? 0;
}
function forgeBreakChance(item) {
  return item.plus >= F.breakFrom ? F.breakOnFail : 0;
}
function canAffordForge(item) {
  const c = forgeCost(item);
  return !!c && economy.gold >= c.gold && economy.minerals[c.world] >= c.minerals;
}
function forge(item) {
  const c = forgeCost(item);
  if (!c || !canAffordForge(item)) return null;
  economy.spendGold(c.gold);
  economy.minerals[c.world] -= c.minerals;
  economy.bump("forgeAttempts");
  let result;
  if (Math.random() < forgeChance(item)) {
    item.plus += 1;
    economy.bump("forgeSuccess");
    economy.stats.maxPlus = Math.max(economy.stats.maxPlus, item.plus);
    result = "success";
  } else if (Math.random() < forgeBreakChance(item)) {
    economy.removeItem(item.uid);
    result = "broke";
  } else {
    result = "fail";
  }
  economy.emit("currency");
  economy.emit("items");
  economy.emit("roster");
  return result;
}
function salvageValue(item) {
  return {
    gold: Math.round(F.salvageGold * (1 + item.ilvl * 0.1) * (1 + item.rarity) * (1 + item.plus * 0.3)),
    minerals: 1 + item.rarity + Math.floor(item.plus / 2),
    world: item.world
  };
}
function salvage(item) {
  if (item.locked) return null;
  const v = salvageValue(item);
  economy.removeItem(item.uid);
  economy.addGold(v.gold);
  economy.addMineral(v.world, v.minerals);
  economy.emit("items");
  economy.emit("roster");
  return v;
}
function salvageCommons() {
  const list = economy.items.filter((it) => it.rarity === 0 && !economy.equippedBy(it.uid) && !it.locked);
  const total = { gold: 0, count: list.length };
  list.forEach((it) => {
    total.gold += salvage(it).gold;
  });
  return total;
}
function toggleItemLock(item) {
  item.locked = !item.locked;
  economy.emit("items");
  return item.locked;
}
function compareToEquipped(item, hero, slotKey = null) {
  if (!item || !hero) return null;
  if (item.cls && item.cls !== hero.role) return null;
  const slots = GEAR_SLOTS.filter((g) => g.type === item.slot && (!slotKey || g.key === slotKey));
  if (!slots.length) return null;
  if (slots.some((g) => hero.gear?.[g.key] === item.uid)) return { verdict: "equipped", hero };
  const cur = slots.map((g) => economy.itemByUid(hero.gear?.[g.key]));
  if (cur.some((c) => !c)) return { verdict: "empty", hero, pct: 100 };
  const weakest = cur.reduce((a2, b2) => itemPower(b2) < itemPower(a2) ? b2 : a2);
  const a = itemPower(item);
  const b = itemPower(weakest);
  const pct2 = Math.round((a - b) / Math.max(1, b) * 100);
  return { verdict: a > b ? "better" : a < b ? "worse" : "same", pct: pct2, current: weakest, hero };
}

// src/data/abilities.js
var ABILITIES = {
  // Atacante
  crusher: { role: "attacker", name: "Quebra-Rocha", per: 0.06, desc: (v) => `+${pct(v)} de dano em pedras e veios` },
  double: { role: "attacker", name: "Pavio Duplo", per: 0.03, desc: (v) => `${pct(v)} de chance da bomba explodir de novo` },
  fury: { role: "attacker", name: "F\xFAria", per: 0.04, desc: (v) => `+${pct(v)} de Ataque com energia acima de 50%` },
  execute: { role: "attacker", name: "Golpe Final", per: 0.08, desc: (v) => `+${pct(v)} de dano em objetos com menos de 35% de HP` },
  blast: { role: "attacker", name: "Explos\xE3o Larga", per: 0, desc: (v, l) => l >= 5 ? "+1 de alcance na bomba (at\xE9 3 casas)" : `+1 de alcance na bomba no n\xEDvel 5 (falta${5 - l > 1 ? "m" : ""} ${5 - l})` },
  // Suporte (afetam aliados dentro da aura)
  wideAura: { role: "support", name: "Aura Ampliada", per: 0.03, bonus10: "radius", desc: (v, l) => `+${pct(v)} na aura de Ataque${l >= 10 ? " e +1 de raio" : ""}` },
  stamina: { role: "support", name: "Revigorar", per: 0.03, desc: (v) => `Aliados: ${pct(v)} de chance da bomba n\xE3o gastar energia` },
  haste: { role: "support", name: "Passo Ligeiro", per: 0.03, desc: (v) => `Aliados: +${pct(v)} de velocidade` },
  blessing: { role: "support", name: "B\xEAn\xE7\xE3o", per: 5e-3, desc: (v) => `Aliados: +${pct(v)} de Sorte` },
  quickFuse: { role: "support", name: "Pavio Curto", per: 0.02, desc: (v) => `Aliados: pavio ${pct(v)} mais curto` },
  // Coletor
  magnet: { role: "collector", name: "\xCDm\xE3", per: 0.04, bonus10: "radius", desc: (v, l) => `+${pct(v)} de coleta${l >= 10 ? " e +1 de raio" : ""}` },
  prospector: { role: "collector", name: "Garimpo", per: 0.05, desc: (v) => `${pct(v)} de chance de min\xE9rio dobrado nos veios` },
  treasure: { role: "collector", name: "Ca\xE7a-Tesouro", per: 0.015, desc: (v) => `+${pct(v)} de chance de lacrado e chave nos ba\xFAs` },
  deepPockets: { role: "collector", name: "Bolso Fundo", per: 0.04, desc: (v) => `+${pct(v)} de ouro do que destruir` },
  crystalNose: { role: "collector", name: "Faro de Cristal", per: 5e-4, desc: (v) => `${pct(v)} de chance de cristal em qualquer objeto` },
  // Especialista
  drill: { role: "specialist", name: "Broca", per: 0.03, bonus10: "pierce", desc: (v, l) => `+${pct(v)} de Penetra\xE7\xE3o${l >= 10 ? " e atravessa +1 objeto" : ""}` },
  shrapnel: { role: "specialist", name: "Estilha\xE7o", per: 0.03, desc: (v) => `${pct(v)} de chance de atingir as diagonais (40% do dano)` },
  chain: { role: "specialist", name: "Rea\xE7\xE3o em Cadeia", per: 0.06, desc: (v) => `+${pct(v)} de dano quando a bomba explode em cadeia` },
  efficient: { role: "specialist", name: "Efici\xEAncia", per: 0.03, desc: (v) => `${pct(v)} de chance da bomba n\xE3o gastar energia` },
  critBoom: { role: "specialist", name: "Detona\xE7\xE3o Cr\xEDtica", per: 0.01, desc: (v) => `+${pct(v)} de Chance cr\xEDtica` }
};
function pct(v) {
  const n = Math.round(v * 1e4) / 100;
  return `${String(n).replace(".", ",")}%`;
}
var ABILITY_IDS = Object.keys(ABILITIES);
var abilitiesForRole = (role) => ABILITY_IDS.filter((id) => ABILITIES[id].role === role);
var STARTER_ABILITIES = {
  attacker: ["crusher", "fury"],
  collector: ["deepPockets", "magnet"],
  support: ["wideAura", "haste"],
  specialist: ["drill", "chain"]
};

// src/systems/HeroStats.js
function abilityValues(hero) {
  const out = {};
  const maxed = {};
  for (const a of hero.abilities || []) {
    const def = ABILITIES[a.id];
    if (!def) continue;
    out[a.id] = def.per * a.lvl;
    maxed[a.id] = a.lvl >= BALANCE.attributes.abilityMax;
  }
  return { values: out, maxed };
}
var A = BALANCE.attributes;
var PCT2 = ["luck", "critChance", "critDamage", "penetration", "cooldown"];
function emptyAlloc() {
  return Object.fromEntries(A.ids.map((id) => [id, 0]));
}
function pointsSpent(hero) {
  return A.ids.reduce((s, id) => s + (hero.alloc?.[id] || 0), 0);
}
function pointsAvailable(hero) {
  return Math.max(0, (hero.level - 1) * A.pointsPerLevel - pointsSpent(hero));
}
var round1 = (v) => Math.round(v * 100) / 100;
function powderMult(level) {
  const u = BALANCE.upgrades.power;
  return u.compound ? Math.pow(1 + u.attackPct, level) : 1 + level * u.attackPct;
}
function computeStats(hero, accountLevel = 0, gear = [], acct = null) {
  const role = BALANCE.roles[hero.role];
  const rar = BALANCE.rarities[hero.rarity];
  const rank = BALANCE.ranks[hero.rank ?? 2];
  const L7 = BALANCE.levels;
  const star = 1 + hero.stars * BALANCE.stars.bonusPerStar;
  const pts = (id) => (hero.alloc?.[id] || 0) * A.perPoint[id];
  const b = role.base;
  const gb = gear.length ? gearBonus(gear) : { flat: {}, pct: {} };
  const ac = acct || { flat: {}, pct: {} };
  const eq = (id, v) => (v + (gb.flat[id] || 0) + (ac.flat[id] || 0)) * (1 + (gb.pct[id] || 0) + (ac.pct[id] || 0));
  const milestone = Math.pow(L7.milestoneMult || 1, Math.floor(hero.level / (L7.milestoneEvery || 1e9))) * Math.pow(1 + A.attackMilestones.pct, A.attackMilestones.levels.filter((lv) => hero.level >= lv).length);
  const attackRaw = eq("attack", (b.attack * rar.mult * rank.mult * star * (1 + L7.attackPerLevel * (hero.level - 1)) + pts("attack")) * milestone);
  const attack = attackRaw * powderMult(accountLevel);
  const energy = eq("energy", b.energy * rar.mult * rank.mult * star * (1 + L7.energyPerLevel * (hero.level - 1)) + pts("energy"));
  const starSpeed = 1 + hero.stars * BALANCE.stars.speedPerStar;
  const speed = eq("speed", b.speed * rar.speedMult * rank.mult * starSpeed * (1 + L7.speedPerLevel * (hero.level - 1)) + pts("speed"));
  const s = {
    attack: round1(attack),
    energy: Math.round(energy),
    speed: round1(speed)
  };
  const { values: ab, maxed } = abilityValues(hero);
  const abilFlat = { critChance: (ab.critBoom || 0) * 100, penetration: (ab.drill || 0) * 100 };
  for (const id of PCT2) {
    let v = eq(id, b[id] * rar.pctMult * rank.mult * star + pts(id)) + (abilFlat[id] || 0);
    if (A.caps[id] !== void 0) v = Math.min(A.caps[id], v);
    s[id] = round1(v);
  }
  s.abil = ab;
  s.moveSpeed = Math.min(A.maxMoveSpeed, A.moveBase + s.speed / A.moveDiv);
  s.range = rangeOf(hero, role, rar);
  s.bombs = rar.bombs;
  s.maxEnergy = s.energy;
  s.collect = role.collect ? round1(role.collect * rar.pctMult * star + (ab.magnet || 0)) : 0;
  s.collectRadius = (role.collectRadius || 0) + (maxed.magnet ? 1 : 0);
  s.auraPct = role.auraPct ? role.auraPct + role.auraPctPerRarity * hero.rarity + (ab.wideAura || 0) : 0;
  s.auraRadius = (role.auraRadius || 0) + (maxed.wideAura ? 1 : 0);
  s.pierce = (role.pierce || 0) + (maxed.drill ? 1 : 0);
  const w = A.powerWeights;
  const base = A.ids.reduce((sum, id) => sum + s[id] * w[id], 0);
  s.score = Math.round(base * (1 + 0.15 * (s.bombs - 1)) * (1 + 0.1 * (s.range - 1)));
  s.power = Math.round(effectivePower(s, ab));
  return s;
}
function effectivePower(s, ab = s.abil || {}) {
  const P3 = BALANCE.power;
  const crit = 1 + Math.min(100, s.critChance) / 100 * (s.critDamage / 100);
  const pen = (1 - P3.refArmor * (1 - Math.min(80, s.penetration) / 100)) / (1 - P3.refArmor);
  const bombs = 1 + P3.bombStep * (s.bombs - 1);
  const fo = A.range.falloff;
  let extra = 0;
  for (let i = 1; i < s.range; i++) extra += fo[i] ?? 0;
  const range = 1 + P3.rangeStep * extra;
  const pace = Math.pow(s.moveSpeed / P3.speedRef, P3.speedExp) * (1 + s.cooldown / 100 * P3.fuseCut);
  const abil = (1 + 0.37 * (ab.crusher || 0)) * (1 + 0.3 * (ab.fury || 0)) * (1 + 0.5 * (ab.double || 0)) * (1 + 0.15 * (ab.execute || 0)) * (1 + 0.15 * (ab.shrapnel || 0)) * (1 + 0.15 * (ab.chain || 0));
  return P3.k * s.attack * crit * pen * bombs * range * pace * abil;
}
function rangeOf(hero, role, rar) {
  const R2 = A.range;
  const fromStars = hero.stars >= R2.starStep ? 1 : 0;
  const blast = (hero.abilities || []).find((a) => a.id === "blast");
  const fromBlast = blast && blast.lvl >= R2.blastLevel ? 1 : 0;
  return Math.min(R2.max, role.range + fromStars + fromBlast);
}
function nextRangeLevel(hero) {
  return null;
}
function levelCap(hero) {
  const L7 = BALANCE.levels;
  return Math.min(L7.max, L7.awakenEvery * ((hero.awaken || 0) + 1));
}
function levelCostAt(lv, rarity = 0) {
  const L7 = BALANCE.levels;
  const early = Math.pow(L7.costGrowth, Math.min(lv, L7.softCapLevel) - 1);
  const late = lv > L7.softCapLevel ? Math.pow(lv / L7.softCapLevel, 3) * Math.pow(L7.lateGrowth ?? 1, lv - L7.softCapLevel) : 1;
  return Math.round(L7.baseCost * (1 + rarity) * early * late);
}
function levelCost(hero) {
  if (hero.level >= levelCap(hero)) return null;
  return levelCostAt(hero.level, hero.rarity);
}
function canAwakenLevel(hero) {
  return hero.level >= levelCap(hero) && hero.level < BALANCE.levels.max;
}
function awakenCost(hero) {
  const L7 = BALANCE.levels;
  const a = hero.awaken || 0;
  return {
    // Ouro = o que custariam awakenLevels níveis naquele ponto (acompanha o resto do jogo).
    gold: Math.round(levelCostAt(Math.max(hero.level, (a + 1) * L7.awakenEvery), hero.rarity) * L7.awakenLevels),
    essence: Math.round(L7.awakenEssence * (a + 1) * (a + 1) * (1 + hero.rarity))
  };
}
function abilityPointsTotal(hero) {
  return 1 + Math.floor(hero.level / A.abilityPointEvery);
}
function abilityPointsAvailable(hero) {
  const spent = (hero.abilities || []).reduce((s, a) => s + (a.lvl - 1), 0);
  return Math.max(0, abilityPointsTotal(hero) - 1 - spent);
}
function releaseEssence(hero) {
  return BALANCE.release.essence[hero.rarity] * (1 + hero.stars);
}
function resetCost(hero) {
  return A.resetCostPerLevel * hero.level;
}
function rollRank() {
  const ranks = BALANCE.ranks;
  const total = ranks.reduce((s, r2) => s + r2.weight, 0);
  let r = Math.random() * total;
  for (let i = 0; i < ranks.length; i++) {
    r -= ranks[i].weight;
    if (r < 0) return i;
  }
  return 2;
}

// src/data/skilltree.js
var REMOVED_NODES = { e2: [3e3, 2.5], e5: [3e4, 2.5], e9: [5e6, 3] };
var N = (id, name, type, per, max, x, y, req, cost, growth = 2) => ({ id, name, type, per, max, x, y, req, cost, growth });
var TREE2 = [
  N("start", "In\xEDcio", "none", 0, 1, 700, 700, [], 0),
  // ---------- Economia (esquerda) ----------
  N("e1", "Bolsa de Couro", "goldPct", 0.01, 5, 560, 640, ["start"], 500, 2.2),
  N("e3", "Olho de Lince", "chestPct", 0.01, 5, 520, 500, ["e1"], 4e3, 2.3),
  N("e4", "Cofre", "goldPct", 0.01, 5, 300, 520, ["e1"], 4e4, 2.3),
  N("e6", "Garimpeiro de Cristal", "crystalStage", 0.01, 3, 420, 420, ["e3"], 5e4, 4),
  N("e7", "Alquimia", "essencePct", 0.01, 5, 180, 450, ["e4"], 2e5, 2.5),
  N("e8", "Tesouro Real", "goldPct", 0.01, 5, 180, 590, ["e4"], 1e6, 2.5),
  N("e10", "Mapa do Tesouro", "chestPct", 0.01, 5, 320, 340, ["e6"], 5e5, 2.5),
  N("e11", "Mina de Ouro", "goldPct", 0.01, 10, 190, 320, ["e10", "e7"], 2e7, 2),
  // ---------- Esquadrão (direita) ----------
  N("s1", "Comandante I", "attackPct", 0.01, 1, 840, 640, ["start"], 3e4),
  N("s2", "F\xF4lego", "energyPct", 0.01, 5, 980, 600, ["s1", "s3"], 3e3, 2.2),
  N("s3", "C\xE1psula Turbo", "recoveryPct", 0.01, 5, 900, 500, ["start", "s1"], 4e3, 2.2),
  N("s4", "Comandante II", "attackPct", 0.01, 1, 1120, 560, ["s2"], 1e6),
  N("s5", "Pernas Leves", "speedPct", 0.01, 5, 1040, 440, ["s3", "s2"], 2e4, 2.3),
  N("s6", "Alojamento", "heroSlots", 5, 4, 900, 370, ["s3"], 3e4, 3),
  N("s7", "Comandante III", "attackPct", 0.01, 1, 1260, 520, ["s4"], 2e7),
  N("s8", "F\xF4lego II", "energyPct", 0.01, 5, 1180, 420, ["s4", "s5"], 3e5, 2.3),
  N("s9", "Comandante IV", "attackPct", 0.01, 1, 1340, 410, ["s7", "s8"], 6e8),
  N("s10", "C\xE1psula Turbo II", "recoveryPct", 0.01, 5, 1040, 310, ["s5", "s6"], 5e5, 2.3),
  N("s11", "Comandante V", "attackPct", 0.01, 1, 1300, 290, ["s9"], 1e10),
  N("s12", "Pernas Leves II", "speedPct", 0.01, 5, 1170, 270, ["s10", "s8"], 8e6, 2.3),
  N("s13", "Comandante VI", "attackPct", 0.01, 1, 1200, 150, ["s11", "s12"], 8e10),
  // ---------- Combate (baixo) ----------
  N("c1", "P\xF3lvora Fina", "attackPct", 0.01, 10, 700, 850, ["start"], 400, 2),
  N("c2", "Mira", "critChance", 1, 5, 580, 940, ["c1"], 3e3, 2.4),
  N("c3", "Pavio R\xE1pido", "cooldown", 1, 5, 820, 940, ["c1"], 3e3, 2.4),
  N("c4", "P\xF3lvora Negra", "attackPct", 0.01, 10, 700, 1030, ["c2", "c3"], 6e4, 2),
  N("c5", "Impacto", "critDamage", 1, 5, 520, 1080, ["c2", "c4"], 8e4, 2.4),
  N("c6", "Perfurante", "penetration", 1, 5, 880, 1080, ["c3", "c4"], 8e4, 2.4),
  N("c7", "Trevo", "luck", 1, 5, 700, 1180, ["c4"], 2e5, 2.5),
  N("c8", "P\xF3lvora Real", "attackPct", 0.01, 10, 600, 1260, ["c5", "c7"], 3e6, 2),
  N("c9", "Mira Perfeita", "critChance", 1, 5, 800, 1260, ["c6", "c7"], 2e6, 2.4),
  N("c10", "Dinamite Pura", "attackPct", 0.01, 10, 700, 1360, ["c8", "c9"], 5e8, 1.9),
  N("c11", "Impacto II", "critDamage", 1, 5, 460, 1220, ["c5", "c8"], 1e7, 2.4),
  N("c12", "Perfurante II", "penetration", 1, 5, 940, 1220, ["c6", "c9"], 1e7, 2.4)
];
var TREE_BY_ID = Object.fromEntries(TREE2.map((n) => [n.id, n]));
var P = (v) => `${String(Math.round(v * 1e3) / 10).replace(".", ",")}%`;
var EFFECT_TEXT = {
  none: () => "O come\xE7o de tudo",
  goldPct: (v) => `+${P(v)} de ouro`,
  chestPct: (v) => `+${P(v)} de chance de lacrado e chave nos ba\xFAs`,
  crystalStage: (v) => `${P(v)} de chance de +1 cristal por fase conclu\xEDda`,
  essencePct: (v) => `+${P(v)} de ess\xEAncia`,
  energyPct: (v) => `+${P(v)} de Energia`,
  recoveryPct: (v) => `+${P(v)} de recupera\xE7\xE3o na Casa`,
  speedPct: (v) => `+${P(v)} de Velocidade`,
  heroSlots: (v) => `+${v} vagas no elenco`,
  attackPct: (v) => `+${P(v)} de Ataque`,
  critChance: (v) => `+${v}% de Chance cr\xEDtica`,
  cooldown: (v) => `+${v}% de Recarga`,
  critDamage: (v) => `+${v}% de Dano cr\xEDtico`,
  penetration: (v) => `+${v}% de Penetra\xE7\xE3o`,
  luck: (v) => `+${v}% de Sorte`
};
function treeEffectSum(ranks, type) {
  let sum = 0;
  for (const n of TREE2) if (n.type === type && ranks[n.id]) sum += n.per * ranks[n.id];
  return sum;
}
function treeStatBonus(ranks) {
  return {
    pct: {
      attack: treeEffectSum(ranks, "attackPct"),
      energy: treeEffectSum(ranks, "energyPct"),
      speed: treeEffectSum(ranks, "speedPct")
    },
    flat: {
      critChance: treeEffectSum(ranks, "critChance"),
      critDamage: treeEffectSum(ranks, "critDamage"),
      penetration: treeEffectSum(ranks, "penetration"),
      cooldown: treeEffectSum(ranks, "cooldown"),
      luck: treeEffectSum(ranks, "luck")
    }
  };
}

// src/data/goals.js
var MISSIONS = [
  { id: "objects", stat: "objects", target: 300, text: (n) => `Destrua ${n} objetos` },
  { id: "stages", stat: "stagesCleared", target: 8, text: (n) => `Conclua ${n} fases` },
  { id: "chests", stat: "chestObjects", target: 12, text: (n) => `Exploda ${n} ba\xFAs na arena` },
  { id: "crits", stat: "crits", target: 60, text: (n) => `Acerte ${n} bombas cr\xEDticas` },
  { id: "levels", stat: "levelUps", target: 10, text: (n) => `Suba ${n} n\xEDveis de her\xF3is` },
  { id: "forge", stat: "forgeAttempts", target: 3, text: (n) => `Tente forjar ${n} vezes`, needs: "items" },
  { id: "reveal", stat: "sealedRevealed", target: 2, text: (n) => `Revele ${n} lacrados`, needs: "items" },
  { id: "summon", stat: "summons", target: 1, text: (n) => `Invoque ${n} her\xF3i` },
  { id: "abyss", stat: "endlessDepths", target: 5, text: (n) => `Des\xE7a ${n} profundidades no Abismo`, needs: "abyss" },
  { id: "colossus", stat: "colossusRuns", target: 1, text: () => "Enfrente o Colosso da semana", needs: "abyss" },
  { id: "expedition", stat: "expeditions", target: 2, text: (n) => `Colete ${n} expedi\xE7\xF5es` }
];
var ACHIEVEMENTS = [
  { id: "demolisher", name: "Demolidor", stat: "objects", tiers: [100, 1e3, 1e4, 1e5, 1e6], text: (n) => `Destrua ${n} objetos` },
  { id: "explorer", name: "Desbravador", stat: "stagesCleared", tiers: [10, 50, 200, 600, 2e3], text: (n) => `Conclua ${n} fases` },
  { id: "tycoon", name: "Magnata", stat: "totalGold", tiers: [1e4, 1e6, 1e8, 1e10, 1e12], text: (n) => `Junte ${n} de ouro no total` },
  { id: "recruiter", name: "Recrutador", stat: "summons", tiers: [5, 25, 100, 300, 1e3], text: (n) => `Invoque ${n} her\xF3is` },
  { id: "smith", name: "Ferreiro", stat: "forgeSuccess", tiers: [5, 25, 100, 400, 1e3], text: (n) => `Forje com sucesso ${n} vezes` },
  { id: "master", name: "Mestre da Forja", stat: "maxPlus", tiers: [5, 9, 12, 14, 15], text: (n) => `Leve um item at\xE9 +${n}` },
  { id: "curious", name: "Curioso", stat: "sealedRevealed", tiers: [5, 50, 200, 800, 2e3], text: (n) => `Revele ${n} lacrados` },
  { id: "hunter", name: "Ca\xE7ador de Ba\xFAs", stat: "chestsOpened", tiers: [1, 10, 50, 150, 500], text: (n) => `Abra ${n} ba\xFAs de recompensa` },
  { id: "sniper", name: "Na Mosca", stat: "crits", tiers: [50, 500, 5e3, 5e4, 5e5], text: (n) => `Acerte ${n} cr\xEDticos` },
  { id: "abyssal", name: "Abissal", stat: "endlessBest", tiers: [10, 25, 50, 75, 100], text: (n) => `Chegue \xE0 profundidade ${n} do Abismo` },
  { id: "conqueror", name: "Conquistador", stat: "worldsDone", tiers: [1, 5, 10, 18, 25], text: (n) => `Mundos conclu\xEDdos, em qualquer dificuldade: ${n}` },
  { id: "veteran", name: "Veterano", stat: "maxHeroLevel", tiers: [50, 100, 200, 350, 500], text: (n) => `Leve um her\xF3i ao n\xEDvel ${n}` },
  { id: "collector", name: "Colecionador", stat: "legendaries", tiers: [1, 3, 6, 10, 20], text: (n) => `Tenha ${n} her\xF3is Lend\xE1rios ou M\xEDticos` },
  { id: "wanderer", name: "Andarilho", stat: "expeditions", tiers: [1, 10, 50, 200, 1e3], text: (n) => `Colete ${n} expedi\xE7\xF5es` },
  { id: "titan", name: "Matador de Tit\xE3s", stat: "colossusBestEver", tiers: [1e5, 1e7, 1e9, 1e11, 1e13], text: (n) => `Cause ${n} de dano num Colosso` },
  { id: "album", name: "\xC1lbum Completo", stat: "albumCount", tiers: [10, 30, 50, 65, 73], text: (n) => `Descubra ${n} entradas do \xE1lbum` },
  { id: "sage", name: "S\xE1bio", stat: "treeRanks", tiers: [5, 20, 50, 100, 150], text: (n) => `Compre ${n} ranks na \xE1rvore` }
];
var ACH_REWARD = [5, 10, 20, 40, 80];

// src/systems/Economy.js
function rollAbilities(role) {
  const pool = abilitiesForRole(role);
  const a = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
  const b = pool[Math.floor(Math.random() * pool.length)];
  return [{ id: a, lvl: 1 }, { id: b, lvl: 1 }];
}
function sanitizeAbilities(h) {
  const list = (Array.isArray(h.abilities) ? h.abilities : []).filter((a) => a && ABILITY_IDS.includes(a.id) && ABILITIES[a.id].role === h.role).map((a) => ({ id: a.id, lvl: Phaser.Math.Clamp(Math.floor(a.lvl) || 1, 1, BALANCE.attributes.abilityMax) }));
  return list.length === 2 ? list : rollAbilities(h.role);
}
function emptyStats() {
  return {
    objects: 0,
    chestObjects: 0,
    crits: 0,
    levelUps: 0,
    forgeAttempts: 0,
    forgeSuccess: 0,
    maxPlus: 0,
    sealedRevealed: 0,
    summons: 0,
    chestsOpened: 0,
    endlessDepths: 0,
    endlessBest: 0,
    expeditions: 0,
    colossusRuns: 0,
    colossusBestEver: 0,
    colossusWeek: 0,
    colossusWeekBest: 0,
    seasonKey: 0,
    seasonBest: 0,
    playSec: 0
    // tempo de jogo com a tela aberta (ranking "Tempo online")
  };
}
function emptyProgress() {
  return DIFFICULTIES.map(() => WORLDS.map(() => 0));
}
var Economy = class extends Phaser.Events.EventEmitter {
  constructor() {
    super();
    this.reset(false);
  }
  reset(emit = true) {
    this.gold = 0;
    this.totalGold = 0;
    this.crystals = 0;
    this.cages = BALANCE.gacha.startingCages;
    this.powerLevel = 0;
    this.world = 0;
    this.stage = 1;
    this.difficulty = 0;
    this.formations = { 1: [], 2: [] };
    this.capsulesUnlocked = BALANCE.house.startUnlocked;
    this.recoveryLevel = 0;
    this.nextUid = 1;
    this.heroes = [];
    this.capsules = new Array(BALANCE.house.capsules).fill(null);
    this.progress = emptyProgress();
    this.keys = 0;
    this.rewardChests = 0;
    this.minerals = new Array(WORLDS.length).fill(0);
    this.goldRate = 0;
    this.stagesCleared = 0;
    this.autoAdvance = true;
    this.bossFail = { key: "", n: 0 };
    this.bossHold = "";
    this.pendingOffline = null;
    this.items = [];
    this.sealed = [];
    this.nextItemUid = 1;
    this.stats = emptyStats();
    this.daily = { day: "", missions: [], bonusClaimed: false };
    this.profile = { name: "", avatar: null, title: "novice", days: 0, lastDay: "" };
    this.achClaimed = {};
    this.muted = false;
    this.tutorialSeen = false;
    this.mode = "campaign";
    this.endlessDepth = 0;
    this.gems = {};
    this.album = { h: /* @__PURE__ */ new Set(), i: /* @__PURE__ */ new Set(), g: /* @__PURE__ */ new Set() };
    this.expeditions = [];
    this.pendingSeason = null;
    this.stars = {};
    this.starClaims = {};
    this.essence = 0;
    this.mythShards = 0;
    this.rosterUpgrades = 0;
    this.starSlots = 0;
    this.treeRanks = { start: 1 };
    this.journeyStep = 0;
    this.unlockSeen = [];
    this.teamsGranted = [];
    this.teamsSeen = [];
    this.premium = { until: 0, lastDaily: "", bought: 0 };
    this.clanDraft = null;
    this.pity = 0;
    this.login = { claimed: 0, last: "", cycles: 0 };
    this.legendCages = 0;
    this.pass = emptyPass();
    this.passBought = 0;
    this.pendingPassEnd = null;
    this.addStarterHeroes();
    if (emit) this.emitAll();
  }
  emitAll() {
    this.emit("gold", this.gold, 0);
    this.emit("currency");
    this.emit("upgrade", "power", this.powerLevel);
    this.emit("roster");
    this.emit("teams");
    this.emit("house");
    this.emit("map");
  }
  addStarterHeroes() {
    STARTER_HEROES.forEach((s) => {
      const h = this.addHero({ name: s.name, palette: s.palette, role: s.role, rarity: 0, rank: 2, team: 0 });
      h.abilities = STARTER_ABILITIES[s.role].map((id) => ({ id, lvl: 1 }));
      h.tradable = false;
    });
  }
  // Cria e adiciona um herói ao elenco. Devolve o herói.
  addHero({ name, palette, role, rarity, rank = 2, team = null }) {
    const hero = {
      uid: this.nextUid++,
      name,
      palette,
      role,
      rarity,
      rank,
      level: 1,
      stars: 0,
      energy: 0,
      team,
      alloc: emptyAlloc(),
      gear: {},
      awaken: 0,
      abilities: rollAbilities(role),
      gems: [null, null, null],
      locked: false,
      tradable: true
    };
    hero.energy = computeStats(hero).maxEnergy;
    this.heroes.push(hero);
    this.registerAlbum("h", `${role}:${rarity}`);
    return hero;
  }
  // ---------- Equipamento ----------
  addItem(item) {
    item.uid = this.nextItemUid++;
    this.items.push(item);
    this.registerAlbum("i", `${item.slot}:${item.rarity}`);
    return item;
  }
  itemByUid(uid) {
    return this.items.find((it) => it.uid === uid) || null;
  }
  // Herói que está usando o item (ou null).
  // Itens equipados não ficam na bolsa (só na ficha do herói) e não contam no limite do inventário.
  equippedUids() {
    const set = /* @__PURE__ */ new Set();
    for (const h of this.heroes) for (const u of Object.values(h.gear || {})) set.add(u);
    return set;
  }
  bagItems() {
    const eq = this.equippedUids();
    return this.items.filter((it) => !eq.has(it.uid));
  }
  bagCount() {
    return this.bagItems().length;
  }
  equippedBy(itemUid) {
    return this.heroes.find((h) => Object.values(h.gear || {}).includes(itemUid)) || null;
  }
  gearOf(hero) {
    return Object.values(hero.gear || {}).map((u) => this.itemByUid(u)).filter(Boolean);
  }
  // Equipa no espaço "key" (padrão: o tipo do item), tirando de quem estiver usando.
  equip(hero, item, key = item.slot) {
    if (gearSlotByKey(key)?.type !== item.slot) return;
    if (item.cls && item.cls !== hero.role) return;
    const before = computeStats(hero, 0, this.gearOf(hero)).maxEnergy;
    const owner = this.equippedBy(item.uid);
    if (owner) {
      for (const [slot, u] of Object.entries(owner.gear)) if (u === item.uid) delete owner.gear[slot];
      owner.energy = Math.min(owner.energy, computeStats(owner, 0, this.gearOf(owner)).maxEnergy);
    }
    hero.gear[key] = item.uid;
    hero.energy += Math.max(0, computeStats(hero, 0, this.gearOf(hero)).maxEnergy - before);
    this.emit("roster");
    this.emit("items");
  }
  unequip(hero, slot) {
    if (!hero.gear[slot]) return;
    delete hero.gear[slot];
    hero.energy = Math.min(hero.energy, computeStats(hero, 0, this.gearOf(hero)).maxEnergy);
    this.emit("roster");
    this.emit("items");
  }
  // Tira o herói do elenco: devolve gemas, solta itens e libera a cápsula.
  removeHero(uid) {
    const h = this.heroByUid(uid);
    if (!h) return;
    for (const key of h.gems || []) if (key) this.gems[key] = (this.gems[key] || 0) + 1;
    h.gems = [null, null, null];
    h.gear = {};
    this.heroes = this.heroes.filter((x) => x.uid !== uid);
    this.capsules = this.capsules.map((u) => u === uid ? null : u);
  }
  removeItem(uid) {
    const owner = this.equippedBy(uid);
    if (owner) {
      for (const [slot, u] of Object.entries(owner.gear)) if (u === uid) delete owner.gear[slot];
      owner.energy = Math.min(owner.energy, computeStats(owner, 0, this.gearOf(owner)).maxEnergy);
    }
    this.items = this.items.filter((it) => it.uid !== uid);
  }
  // ---------- Equipes liberadas aos poucos ----------
  // A Equipe A existe desde o início; B e C abrem ao vencer o Chefe de um mundo no Fácil.
  teamUnlocked(t) {
    if (t === 0 || t === null || t === void 0) return true;
    return this.endlessUnlocked();
  }
  // Equipe em campo pelo modo: Campanha (0), Colosso (1), Abismo (2). Formação vazia → Campanha.
  get activeTeam() {
    const t = this.mode === "colossus" ? 1 : this.mode === "endless" ? 2 : 0;
    return t && this.teamUnlocked(t) && this.teamMembers(t).length ? t : 0;
  }
  set activeTeam(v) {
  }
  // O herói está nessa equipe/formação?
  inTeam(h, t) {
    return t === 0 ? h.team === 0 : (this.formations[t] || []).includes(h.uid);
  }
  get teamsOpen() {
    let n = 0;
    for (let t = 0; t < BALANCE.teams.count; t++) if (this.teamUnlocked(t)) n++;
    return n;
  }
  // Equipes que abriram e ainda não foram comemoradas.
  freshTeams() {
    const out = [];
    for (let t = 1; t < BALANCE.teams.count; t++) if (this.teamUnlocked(t) && !this.teamsSeen.includes(t)) out.push(t);
    return out;
  }
  // Vagas por equipe: base + vagas do Comando do Esquadrão (liberadas por estrelas em Metas; máx. 9).
  get teamSlots() {
    const T2 = BALANCE.teams;
    const field = T2.starRewards.slice(0, this.starSlots).filter((r) => r === "field").length;
    return Math.min(T2.maxField, T2.startSlots + field);
  }
  // Recompensa da próxima meta de estrelas: 'field' ou 'capsule'.
  starRewardAt(i) {
    return BALANCE.teams.starRewards[i] || "field";
  }
  // Próxima vaga do Comando: quantas estrelas pede e se já pode liberar. null = todas liberadas.
  starSlotNext() {
    const list = BALANCE.teams.starSlots;
    if (this.starSlots >= list.length) return null;
    const target = list[this.starSlots];
    const have = this.totalStars();
    return { target, have, ready: have >= target, index: this.starSlots, reward: this.starRewardAt(this.starSlots) };
  }
  claimStarSlot() {
    const n = this.starSlotNext();
    if (!n || !n.ready) return false;
    this.starSlots += 1;
    if (n.reward === "capsule") this.grantStarCapsule();
    this.emit("teams");
    this.emit("house");
    return n.reward;
  }
  // ---------- Elenco ----------
  get heroSlots() {
    const R2 = BALANCE.roster;
    return R2.startSlots + this.rosterUpgrades * R2.slotsPerUpgrade + this.treeSum("heroSlots");
  }
  rosterFull() {
    return this.heroes.length >= this.heroSlots;
  }
  rosterUpgradeCost() {
    const R2 = BALANCE.roster;
    const n = this.rosterUpgrades;
    return Math.round(Math.max(R2.upgradeCost * Math.pow(R2.upgradeGrowth, n), this.bestStageGold() * (R2.stageCost || 0) * Math.pow(R2.stageGrowth || 1, n)));
  }
  buyRosterSlots() {
    if (!this.spendGold(this.rosterUpgradeCost())) return false;
    this.rosterUpgrades += 1;
    this.emit("roster");
    this.emit("house");
    return true;
  }
  addEssence(n) {
    this.essence += n;
    this.emit("currency");
  }
  // Soma dos ranks de nós da árvore com um tipo de efeito (definido em SkillTree).
  treeSum(type) {
    return treeEffectSum(this.treeRanks, type);
  }
  // ex = lacrado de equipamento exclusivo de classe (a classe é sorteada ao revelar).
  addSealed(n, ilvl, world, ex = false) {
    const diff = this.mode === "endless" ? 0 : Math.min(this.difficulty, Math.floor((ilvl - 1) / BALANCE.items.levelPerDifficulty));
    for (let i = 0; i < n; i++) this.sealed.push(ex ? { ilvl, world, diff, ex: true } : { ilvl, world, diff });
    this.emit("items");
  }
  heroByUid(uid) {
    return this.heroes.find((h) => h.uid === uid) || null;
  }
  teamMembers(team) {
    if (!team) return this.heroes.filter((h) => h.team === 0);
    return (this.formations[team] || []).map((u) => this.heroByUid(u)).filter((h) => h && !this.onExpedition(h.uid));
  }
  // Meta de estrelas de cápsula: abre a próxima cápsula da Casa (se já estão todas, dá cristais).
  grantStarCapsule() {
    const H3 = BALANCE.house;
    if (this.capsulesUnlocked < H3.capsules) this.capsulesUnlocked += 1;
    else this.addCrystals(BALANCE.teams.capsuleFallbackCrystals);
  }
  // ---------- Moedas ----------
  addGold(amount) {
    this.gold += amount;
    this.totalGold += amount;
    this.emit("gold", this.gold, amount);
  }
  spendGold(amount) {
    if (this.gold < amount) return false;
    this.gold -= amount;
    this.emit("gold", this.gold, -amount);
    return true;
  }
  addCrystals(n) {
    this.crystals += n;
    this.emit("currency");
  }
  addCages(n) {
    this.cages += n;
    this.emit("currency");
  }
  // ---------- Contadores e recordes ----------
  bump(name, n = 1) {
    this.stats[name] = (this.stats[name] || 0) + n;
  }
  getStat(name) {
    switch (name) {
      case "stagesCleared":
        return this.stagesCleared;
      case "totalGold":
        return this.totalGold;
      case "worldsDone":
        return this.progress.flat().filter((v) => v >= this.spw).length;
      case "maxHeroLevel":
        return this.heroes.reduce((m, h) => Math.max(m, h.level), 0);
      case "legendaries":
        return this.heroes.filter((h) => h.rarity >= 3).length;
      case "albumCount":
        return this.albumCount();
      case "treeRanks":
        return Object.values(this.treeRanks).reduce((s, v) => s + v, 0) - 1;
      default:
        return this.stats[name] || 0;
    }
  }
  // ---------- Abismo Sem Fim ----------
  endlessUnlocked() {
    return this.progress[0][BALANCE.endless.unlockWorld] >= this.spw;
  }
  // Mundo que a arena mostra (no Abismo, o visual troca a cada 5 profundidades).
  get arenaWorld() {
    if (this.mode === "colossus") return COLOSSI[this.colossusVariant()].world;
    if (this.mode !== "endless") return this.world;
    return Math.floor((this.endlessDepth - 1) / 5) % WORLDS.length;
  }
  // Cenário desenhado da arena (chave de HD_SCENES): o Abismo tem o seu próprio (Poço de Cristais).
  get arenaScene() {
    if (this.mode === "endless") return "abyss";
    if (this.mode === "colossus") return "colossus";
    return `${this.arenaWorld}_${this.arenaZone}`;
  }
  // Zona (0 a 2) que a arena mostra. Campanha: pela fase. Abismo: troca a cada volta nos mundos.
  get arenaZone() {
    if (this.mode === "colossus") return 2;
    if (this.mode === "endless") return Math.floor((this.endlessDepth - 1) / (5 * WORLDS.length)) % BALANCE.stage.zonesPerWorld;
    return zoneOfStage(this.stage);
  }
  // ---------- Mapa e progressão ----------
  get spw() {
    return BALANCE.stage.stagesPerWorld;
  }
  // Índice global da fase (mundo 2, fase 3 = 43). Usado no HP e nas recompensas.
  globalIndex(world = this.world, stage = this.stage) {
    return world * this.spw + stage;
  }
  worldAvailable(d, w) {
    if (d < 0 || w < 0 || d >= DIFFICULTIES.length || w >= WORLDS.length) return false;
    const prevDiffOk = d === 0 || this.progress[d - 1][w] >= this.spw;
    const prevWorldOk = w === 0 || this.progress[d][w - 1] >= this.spw;
    return prevDiffOk && prevWorldOk;
  }
  difficultyAvailable(d) {
    return this.worldAvailable(d, 0);
  }
  stageAvailable(d, w, s) {
    return this.worldAvailable(d, w) && s >= 1 && s <= Math.min(this.spw, this.progress[d][w] + 1);
  }
  // Registra a fase atual como concluída. Diz se foi a primeira vez e o que liberou.
  recordClear() {
    const { world: w, difficulty: d, stage: s } = this;
    const first = s > this.progress[d][w];
    if (first) this.progress[d][w] = s;
    this.stagesCleared += 1;
    const worldDone = first && s === this.spw;
    return {
      first,
      worldDone,
      unlockedWorld: worldDone && w + 1 < WORLDS.length && this.worldAvailable(d, w + 1) ? w + 1 : null,
      unlockedDifficulty: worldDone && d + 1 < DIFFICULTIES.length && this.worldAvailable(d + 1, w) ? d + 1 : null
    };
  }
  // Próxima fase com "avançar automaticamente". Devolve true se mudou de mundo.
  advance() {
    if (!this.autoAdvance) return false;
    const { world: w, difficulty: d, stage: s } = this;
    if (s === this.spw - 1 && this.bossHold === this.bossKey()) return false;
    if (s < this.spw && this.stageAvailable(d, w, s + 1)) {
      this.stage = s + 1;
      return false;
    }
    if (s >= this.spw && this.worldAvailable(d, w + 1)) {
      this.world = w + 1;
      this.stage = 1;
      return true;
    }
    return false;
  }
  // ---------- Chefe: derrotas e espera ----------
  bossKey(d = this.difficulty, w = this.world) {
    return `${d}-${w}`;
  }
  // Derrota no chefe atual: devolve quantas seguidas.
  noteBossFail() {
    const k = this.bossKey();
    if (this.bossFail.key !== k) this.bossFail = { key: k, n: 0 };
    this.bossFail.n++;
    this.bump("bossFails");
    return this.bossFail.n;
  }
  bossCleared() {
    this.bossFail = { key: "", n: 0 };
    this.bossHold = "";
  }
  bossOnHold() {
    return this.mode === "campaign" && this.bossHold === this.bossKey() && this.stage < this.spw;
  }
  goTo(d, w, s) {
    if (!this.stageAvailable(d, w, s)) return false;
    if (s === this.spw && this.bossHold === this.bossKey(d, w)) this.bossHold = "";
    this.mode = "campaign";
    this.difficulty = d;
    this.world = w;
    this.stage = s;
    this.emit("map");
    return true;
  }
  // ---------- Álbum ----------
  registerAlbum(cat, key) {
    if (!this.album || this.album[cat].has(key)) return;
    this.album[cat].add(key);
    this.emit("album");
  }
  albumCount() {
    return this.album.h.size + this.album.i.size + this.album.g.size;
  }
  albumAttackPct() {
    return this.albumCount() * BALANCE.album.attackPerEntry;
  }
  albumGoldPct() {
    return this.albumCount() * BALANCE.album.goldPerEntry;
  }
  // Garante que tudo que você já tem está no álbum.
  backfillAlbum() {
    this.heroes.forEach((h) => this.album.h.add(`${h.role}:${h.rarity}`));
    this.items.forEach((it) => this.album.i.add(`${it.slot}:${it.rarity}`));
    const gemKeys = [...Object.keys(this.gems), ...this.heroes.flatMap((h) => h.gems || [])];
    gemKeys.forEach((k) => {
      const g = k && parseGem(k);
      if (g) this.album.g.add(g.type);
    });
  }
  // ---------- Expedições ----------
  onExpedition(uid) {
    return this.expeditions.some((e) => e.uid === uid);
  }
  // ---------- Colosso e temporadas ----------
  // Semana local que começa na segunda-feira.
  weekIndex() {
    const days = Math.floor((Date.now() - (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4) / 864e5);
    return Math.floor((days + 3) / 7);
  }
  colossusVariant() {
    return this.weekIndex() % COLOSSI.length;
  }
  // Zera o melhor dano quando a semana muda.
  ensureColossusWeek() {
    const w = this.weekIndex();
    if (this.stats.colossusWeek !== w) {
      this.stats.colossusWeek = w;
      this.stats.colossusWeekBest = 0;
    }
  }
  seasonIndex() {
    const d = /* @__PURE__ */ new Date();
    return d.getFullYear() * 12 + d.getMonth();
  }
  // Na virada do mês, paga o prêmio pelo melhor da temporada anterior e zera.
  ensureSeason() {
    const cur = this.seasonIndex();
    if (this.stats.seasonKey === cur) return null;
    const best = this.stats.seasonKey ? this.stats.seasonBest : 0;
    this.stats.seasonKey = cur;
    this.stats.seasonBest = 0;
    if (best <= 0) return null;
    const S2 = BALANCE.season;
    const reward = {
      best,
      crystals: best * S2.crystalsPerDepth,
      essence: best * S2.essencePerDepth,
      cages: Math.floor(best / S2.cageEveryDepth)
    };
    this.addCrystals(reward.crystals);
    this.addEssence(reward.essence);
    if (reward.cages) this.addCages(reward.cages);
    this.pendingSeason = reward;
    return reward;
  }
  // ---------- Estrelas ----------
  starsOf(d, w, s) {
    return this.stars[`${d}-${w}-${s}`] || 0;
  }
  worldStars(d, w) {
    let n = 0;
    for (let s = 1; s <= this.spw; s++) n += this.starsOf(d, w, s);
    return n;
  }
  totalStars() {
    return Object.values(this.stars).reduce((a, b) => a + b, 0);
  }
  // Grava as estrelas da fase atual. Devolve quantas novas e quantos marcos foram alcançados agora.
  recordStars(n) {
    const { difficulty: d, world: w, stage: s } = this;
    const key = `${d}-${w}-${s}`;
    const gained = Math.max(0, n - (this.stars[key] || 0));
    if (gained) this.stars[key] = n;
    const total = this.worldStars(d, w);
    const ms = BALANCE.stage.starMilestones;
    const reached = ms.filter((m) => total >= m).length;
    const claimed = this.starClaims[`${d}-${w}`] || 0;
    const newMilestones = Math.max(0, reached - claimed);
    if (newMilestones) this.starClaims[`${d}-${w}`] = reached;
    return { gained, total, newMilestones };
  }
  addKeys(n) {
    this.keys += n;
    this.emit("currency");
  }
  addRewardChests(n) {
    this.rewardChests += n;
    this.emit("currency");
  }
  addMineral(w, n) {
    this.minerals[w] += n;
    this.emit("currency");
  }
  // ---------- Pólvora reforçada (Poder da conta) ----------
  powerCost() {
    const u = BALANCE.upgrades.power;
    return Math.round(u.baseCost * Math.pow(u.growth, this.powerLevel));
  }
  buyPower() {
    if (!this.spendGold(this.powerCost())) return false;
    this.powerLevel += 1;
    this.emit("upgrade", "power", this.powerLevel);
    return true;
  }
  // ---------- Casa ----------
  capsuleCost() {
    const H3 = BALANCE.house;
    if (this.capsulesUnlocked >= H3.capsules) return null;
    return Math.round(H3.capsuleBaseCost * Math.pow(H3.capsuleCostGrowth, this.capsulesUnlocked - H3.startUnlocked));
  }
  buyCapsule() {
    const cost = this.capsuleCost();
    if (cost === null || !this.spendGold(cost)) return false;
    this.capsulesUnlocked += 1;
    this.emit("house");
    return true;
  }
  // Ouro de uma fase no ponto mais avançado da conta: régua de preço da Casa (voltar ao Fácil não barateia).
  bestStageGold() {
    for (let d = DIFFICULTIES.length - 1; d >= 0; d--) {
      const p = this.progress[d];
      for (let w = p.length - 1; w >= 0; w--) {
        if (p[w] > 0) return BALANCE.altar.stageGold * stageGoldScale(w * this.spw + p[w], d);
      }
    }
    return BALANCE.altar.stageGold;
  }
  // Preço = o maior entre o valor fixo (começo do jogo) e N fases de ouro do ponto mais avançado.
  recoveryCost() {
    const u = BALANCE.house.recoveryUpgrade;
    if (this.recoveryLevel >= (u.maxLevel ?? Infinity)) return null;
    const n = this.recoveryLevel;
    return Math.round(Math.max(u.baseCost * Math.pow(u.growth, n), this.bestStageGold() * (u.stageCost || 0) * Math.pow(u.stageGrowth || 1, n)));
  }
  recoveryMult() {
    return 1 + this.recoveryLevel * BALANCE.house.recoveryUpgrade.bonus;
  }
  buyRecovery() {
    const cost = this.recoveryCost();
    if (cost === null || !this.spendGold(cost)) return false;
    this.recoveryLevel += 1;
    this.emit("house");
    return true;
  }
  // ---------- Save ----------
  toJSON() {
    return {
      gold: this.gold,
      totalGold: this.totalGold,
      crystals: this.crystals,
      cages: this.cages,
      powerLevel: this.powerLevel,
      world: this.world,
      stage: this.stage,
      difficulty: this.difficulty,
      formations: { 1: [...this.formations[1]], 2: [...this.formations[2]] },
      starCapsDone: true,
      capsulesUnlocked: this.capsulesUnlocked,
      recoveryLevel: this.recoveryLevel,
      nextUid: this.nextUid,
      heroes: this.heroes.map((h) => ({ ...h, alloc: { ...h.alloc }, gear: { ...h.gear }, gems: [...h.gems] })),
      items: this.items.map((it) => ({ ...it, affixes: it.affixes.map((a) => ({ ...a })) })),
      gems: { ...this.gems },
      stars: { ...this.stars },
      starClaims: { ...this.starClaims },
      sealed: this.sealed.map((s) => ({ ...s })),
      nextItemUid: this.nextItemUid,
      stats: { ...this.stats },
      daily: { ...this.daily, missions: this.daily.missions.map((m) => ({ ...m })) },
      profile: { ...this.profile },
      album: { h: [...this.album.h], i: [...this.album.i], g: [...this.album.g] },
      expeditions: this.expeditions.map((e) => ({ ...e, reward: { ...e.reward } })),
      achClaimed: { ...this.achClaimed },
      muted: this.muted,
      tutorialSeen: this.tutorialSeen,
      essence: this.essence,
      mythShards: this.mythShards,
      rosterUpgrades: this.rosterUpgrades,
      treeRanks: { ...this.treeRanks },
      starSlots: this.starSlots,
      progress: this.progress.map((r) => [...r]),
      keys: this.keys,
      rewardChests: this.rewardChests,
      minerals: [...this.minerals],
      goldRate: this.goldRate,
      stagesCleared: this.stagesCleared,
      autoAdvance: this.autoAdvance,
      bossFail: { ...this.bossFail },
      bossHold: this.bossHold,
      journeyStep: this.journeyStep,
      unlockSeen: [...this.unlockSeen],
      teamsGranted: [...this.teamsGranted],
      teamsSeen: [...this.teamsSeen],
      premium: { ...this.premium },
      clanDraft: this.clanDraft ? { ...this.clanDraft } : null,
      pity: this.pity,
      login: { ...this.login },
      legendCages: this.legendCages,
      pass: { ...this.pass, free: [...this.pass.free], eliteClaimed: [...this.pass.eliteClaimed] },
      passBought: this.passBought
    };
  }
  fromJSON(d) {
    const num = (v, def) => Number.isFinite(v) && v >= 0 ? v : def;
    const int = (v, def) => Math.floor(num(v, def));
    this.gold = num(d.gold, 0);
    this.totalGold = num(d.totalGold, this.gold);
    this.crystals = int(d.crystals, 0);
    this.cages = int(d.cages, BALANCE.gacha.startingCages);
    this.powerLevel = int(d.powerLevel, 0);
    this.world = int(d.world, 0);
    this.stage = Math.max(1, int(d.stage, 1));
    this.difficulty = int(d.difficulty, 0);
    this.capsulesUnlocked = Phaser.Math.Clamp(int(d.capsulesUnlocked, BALANCE.house.startUnlocked), 1, BALANCE.house.capsules);
    this.recoveryLevel = Math.min(int(d.recoveryLevel, 0), BALANCE.house.recoveryUpgrade.maxLevel ?? Infinity);
    this.capsules = new Array(BALANCE.house.capsules).fill(null);
    this.progress = emptyProgress();
    if (Array.isArray(d.progress)) {
      for (let di = 0; di < DIFFICULTIES.length; di++) {
        for (let wi = 0; wi < WORLDS.length; wi++) {
          this.progress[di][wi] = Phaser.Math.Clamp(int(d.progress?.[di]?.[wi], 0), 0, this.spw);
        }
      }
    }
    this.keys = int(d.keys, 0);
    this.rewardChests = int(d.rewardChests, 0);
    this.minerals = WORLDS.map((_, i) => int(d.minerals?.[i], 0));
    this.goldRate = num(d.goldRate, 0);
    this.stagesCleared = int(d.stagesCleared, 0);
    this.autoAdvance = d.autoAdvance !== false;
    this.bossFail = { key: typeof d.bossFail?.key === "string" ? d.bossFail.key : "", n: int(d.bossFail?.n, 0) };
    this.bossHold = typeof d.bossHold === "string" ? d.bossHold : "";
    this.pendingOffline = null;
    const oldDiff = (ilvl) => Math.max(0, Math.min(int(d.difficulty, 0), Math.floor((int(ilvl, 1) - 1) / BALANCE.items.levelPerDifficulty)));
    this.items = (Array.isArray(d.items) ? d.items : []).filter((it) => it && Number.isFinite(it.uid) && SLOT_IDS.includes(it.slot)).map((it) => ({
      uid: it.uid,
      slot: it.slot,
      rarity: Phaser.Math.Clamp(int(it.rarity, 0), 0, 4),
      ilvl: Phaser.Math.Clamp(int(it.ilvl, 1), 1, 300),
      world: Phaser.Math.Clamp(int(it.world, 0), 0, WORLDS.length - 1),
      diff: Phaser.Math.Clamp(int(it.diff, oldDiff(it.ilvl)), 0, BALANCE.difficulties.length - 1),
      plus: Phaser.Math.Clamp(int(it.plus, 0), 0, BALANCE.forge.maxPlus),
      stars: Phaser.Math.Clamp(int(it.stars, 0), 0, BALANCE.stars.max),
      affixes: (Array.isArray(it.affixes) ? it.affixes : []).filter((a) => a && BALANCE.attributes.ids.includes(a.attr)).map((a) => ({ attr: a.attr, roll: Phaser.Math.Clamp(num(a.roll, 0.85), 0.7, 1) })),
      set: it.cls && EX_CLASS_IDS.includes(it.cls) ? `ex_${it.cls}` : SET_IDS.includes(it.set) ? it.set : null,
      ...EX_CLASS_IDS.includes(it.cls) ? { cls: it.cls } : {},
      locked: !!it.locked,
      tradable: it.tradable !== false
    }));
    const arr = (v) => Array.isArray(v) ? v.map(String) : [];
    this.album = { h: new Set(arr(d.album?.h)), i: new Set(arr(d.album?.i)), g: new Set(arr(d.album?.g)) };
    this.expeditions = (Array.isArray(d.expeditions) ? d.expeditions : []).filter((e) => e && Number.isFinite(e.uid) && Number.isFinite(e.endsAt) && e.reward).slice(0, BALANCE.expeditions.slots + BALANCE.premium.expeditionSlots).map((e) => ({
      uid: e.uid,
      endsAt: e.endsAt,
      hours: num(e.hours, 1),
      reward: {
        gold: num(e.reward.gold, 0),
        crystals: int(e.reward.crystals, 0),
        essence: int(e.reward.essence, 0),
        gems: int(e.reward.gems, 0),
        gemLevel: Math.max(1, int(e.reward.gemLevel, 1)),
        sealed: int(e.reward.sealed, 0),
        ilvl: Math.max(1, int(e.reward.ilvl, 1))
      }
    }));
    this.pendingSeason = null;
    this.stars = {};
    for (const [k, v] of Object.entries(d.stars || {})) if (/^\d-\d-\d+$/.test(k) && v >= 1) this.stars[k] = Math.min(3, Math.floor(v));
    this.starClaims = {};
    for (const [k, v] of Object.entries(d.starClaims || {})) if (/^\d-\d$/.test(k) && v >= 1) this.starClaims[k] = Math.min(3, Math.floor(v));
    this.gems = {};
    for (const [k, v] of Object.entries(d.gems || {})) {
      if (parseGem(k) && Number.isFinite(v) && v > 0) this.gems[k] = Math.floor(v);
    }
    this.sealed = (Array.isArray(d.sealed) ? d.sealed : []).map((s) => ({
      ilvl: Phaser.Math.Clamp(int(s?.ilvl, 1), 1, 300),
      world: Phaser.Math.Clamp(int(s?.world, 0), 0, WORLDS.length - 1),
      diff: Phaser.Math.Clamp(int(s?.diff, oldDiff(s?.ilvl)), 0, BALANCE.difficulties.length - 1),
      ...s?.ex ? { ex: true } : {}
    }));
    this.nextItemUid = Math.max(int(d.nextItemUid, 1), this.items.reduce((m, it) => Math.max(m, it.uid), 0) + 1);
    this.stats = emptyStats();
    for (const k of Object.keys(this.stats)) this.stats[k] = num(d.stats?.[k], 0);
    {
      const pf = d.profile || {};
      this.profile = {
        name: typeof pf.name === "string" ? pf.name.slice(0, 16) : "",
        avatar: Number.isFinite(pf.avatar) ? pf.avatar : null,
        title: typeof pf.title === "string" ? pf.title : "novice",
        days: int(pf.days, 0),
        lastDay: typeof pf.lastDay === "string" ? pf.lastDay : ""
      };
    }
    const dm = Array.isArray(d.daily?.missions) ? d.daily.missions : [];
    this.daily = {
      day: String(d.daily?.day || ""),
      missions: dm.filter((m) => m && MISSIONS.some((x) => x.id === m.id)).map((m) => ({ id: m.id, base: num(m.base, 0), claimed: !!m.claimed })),
      bonusClaimed: !!d.daily?.bonusClaimed,
      colossusTries: int(d.daily?.colossusTries, 0),
      abyssEssence: int(d.daily?.abyssEssence, 0)
    };
    this.achClaimed = {};
    for (const a of ACHIEVEMENTS) this.achClaimed[a.id] = Phaser.Math.Clamp(int(d.achClaimed?.[a.id], 0), 0, a.tiers.length);
    this.muted = !!d.muted;
    this.tutorialSeen = !!d.tutorialSeen;
    this.mode = "campaign";
    this.endlessDepth = 0;
    this.essence = int(d.essence, 0);
    this.mythShards = int(d.mythShards, 0);
    this.rosterUpgrades = int(d.rosterUpgrades, 0);
    this.treeRanks = { start: 1 };
    if (d.treeRanks && typeof d.treeRanks === "object") {
      for (const [k, v] of Object.entries(d.treeRanks)) if (Number.isFinite(v) && v > 0) this.treeRanks[k] = Math.floor(v);
    }
    for (const [id, [cost, growth]] of Object.entries(REMOVED_NODES)) {
      const r = this.treeRanks[id] || 0;
      if (!r) continue;
      let back = 0;
      for (let i = 0; i < r; i++) back += Math.round(cost * Math.pow(growth, i));
      this.gold += back;
      this.treeRefund = (this.treeRefund || 0) + back;
      delete this.treeRanks[id];
    }
    const legacy = d.starSlots === void 0 ? ["s1", "s4", "s7", "s9", "s11", "s13"].filter((k) => this.treeRanks[k] > 0).length : 0;
    this.starSlots = Phaser.Math.Clamp(d.starSlots === void 0 ? legacy : int(d.starSlots, 0), 0, BALANCE.teams.starSlots.length);
    this.world = Math.min(this.world, WORLDS.length - 1);
    this.difficulty = Math.min(this.difficulty, DIFFICULTIES.length - 1);
    this.stage = Math.min(this.stage, this.spw);
    if (!this.stageAvailable(this.difficulty, this.world, this.stage)) {
      this.difficulty = 0;
      this.world = 0;
      this.stage = Math.min(this.spw, this.progress[0][0] + 1);
    }
    if (Array.isArray(d.heroes) && d.heroes.length) {
      this.heroes = d.heroes.filter((h) => h && Number.isFinite(h.uid)).map((h) => ({
        uid: h.uid,
        name: String(h.name || "Bomber"),
        palette: int(h.palette, 0),
        role: ROLE_IDS.includes(h.role) ? h.role : "attacker",
        rarity: Phaser.Math.Clamp(int(h.rarity, 0), 0, BALANCE.rarities.length - 1),
        rank: Phaser.Math.Clamp(int(h.rank, 2), 0, BALANCE.ranks.length - 1),
        alloc: Object.fromEntries(BALANCE.attributes.ids.map((id) => [id, int(h.alloc?.[id], 0)])),
        gear: Object.fromEntries(Object.entries(h.gear || {}).filter(([key, u]) => GEAR_KEYS.includes(key) && Number.isFinite(u))),
        level: Phaser.Math.Clamp(int(h.level, 1), 1, BALANCE.levels.max),
        awaken: Phaser.Math.Clamp(int(h.awaken, 0), 0, 4),
        abilities: sanitizeAbilities(h),
        gems: [0, 1, 2].map((i) => h.gems?.[i] && parseGem(h.gems[i]) ? h.gems[i] : null),
        locked: !!h.locked,
        autoPoints: !!h.autoPoints,
        tradable: h.tradable !== false,
        stars: Phaser.Math.Clamp(int(h.stars, 0), 0, BALANCE.stars.max),
        energy: num(h.energy, 0),
        team: Number.isInteger(h.team) && h.team >= 0 && h.team < BALANCE.teams.count ? h.team : null
      }));
      const used = /* @__PURE__ */ new Set();
      this.heroes.forEach((h) => {
        const spent = Object.values(h.alloc).reduce((s, v) => s + v, 0);
        if (spent > (h.level - 1) * BALANCE.attributes.pointsPerLevel) h.alloc = emptyAlloc();
        for (const [slot, u] of Object.entries(h.gear)) {
          const it = this.itemByUid(u);
          if (!it || gearSlotByKey(slot)?.type !== it.slot || used.has(u)) delete h.gear[slot];
          else used.add(u);
          if (it && it.rarity >= 4 && !it.cls) {
            it.cls = h.role;
            it.set = `ex_${h.role}`;
          }
          if (it && it.cls && it.cls !== h.role) delete h.gear[slot];
        }
        h.energy = Math.min(h.energy, computeStats(h, 0, this.gearOf(h)).maxEnergy);
      });
      const maxUid = this.heroes.reduce((m, h) => Math.max(m, h.uid), 0);
      this.nextUid = Math.max(int(d.nextUid, 1), maxUid + 1);
    } else {
      this.heroes = [];
      this.nextUid = 1;
      this.addStarterHeroes();
    }
    for (const it of this.items) {
      if (it.rarity >= 4 && !it.cls) {
        it.cls = EX_CLASS_IDS[Math.floor(Math.random() * EX_CLASS_IDS.length)];
        it.set = `ex_${it.cls}`;
      }
    }
    this.expeditions = this.expeditions.filter((e) => this.heroByUid(e.uid));
    this.expeditions.forEach((e) => {
      this.heroByUid(e.uid).team = null;
    });
    this.backfillAlbum();
    this.ensureColossusWeek();
    const veteran = this.stagesCleared >= 15;
    this.journeyStep = Number.isFinite(d.journeyStep) ? int(d.journeyStep, 0) : veteran ? 999 : 0;
    const unlockedNow = Object.entries(BALANCE.unlocks).filter(([, need]) => this.progress[0][0] >= need).map(([id]) => id);
    this.unlockSeen = Array.isArray(d.unlockSeen) ? d.unlockSeen.filter((id) => id in BALANCE.unlocks) : unlockedNow;
    const valid = (a) => Array.isArray(a) ? a.filter((t) => Number.isInteger(t) && t > 0 && t < BALANCE.teams.count) : null;
    this.teamsGranted = valid(d.teamsGranted) ?? [];
    this.teamsSeen = valid(d.teamsSeen) ?? [1, 2].filter((t) => this.teamUnlocked(t));
    const uids = new Set(this.heroes.map((h) => h.uid));
    const fm = d.formations || {};
    this.formations = { 1: [], 2: [] };
    for (const t of [1, 2]) {
      const saved = Array.isArray(fm[t]) ? fm[t] : this.heroes.filter((h) => h.team === t).map((h) => h.uid);
      this.formations[t] = [...new Set(saved.filter((u) => uids.has(u)))].slice(0, this.teamSlots);
    }
    this.heroes.forEach((h) => {
      if (h.team !== null && h.team !== 0) h.team = null;
    });
    this.heroes.filter((h) => h.team === 0).slice(this.teamSlots).forEach((h) => {
      h.team = null;
    });
    if (!d.starCapsDone) {
      for (let i = 0; i < this.starSlots; i++) if (this.starRewardAt(i) === "capsule") this.grantStarCapsule();
    }
    const cd = d.clanDraft;
    this.clanDraft = cd && typeof cd.emblem === "string" && /^[0-9a-f]{64}$/.test(cd.emblem) ? {
      name: typeof cd.name === "string" ? cd.name.slice(0, 18) : "",
      emblem: cd.emblem,
      rule: ["open", "approval", "invite"].includes(cd.rule) ? cd.rule : "approval",
      minPower: num(cd.minPower, 0),
      lang: typeof cd.lang === "string" ? cd.lang.slice(0, 2) : "pt"
    } : null;
    const pm = d.premium || {};
    this.premium = { until: num(pm.until, 0), lastDaily: typeof pm.lastDaily === "string" ? pm.lastDaily : "", bought: int(pm.bought, 0) };
    this.pity = int(d.pity, 0);
    const lg = d.login || {};
    this.login = { claimed: int(lg.claimed, 0) % BALANCE.login.days.length, last: typeof lg.last === "string" ? lg.last : "", cycles: int(lg.cycles, 0) };
    this.legendCages = int(d.legendCages, 0);
    const ps = d.pass || {};
    const idx = (a) => Array.isArray(a) ? [...new Set(a.filter((i) => Number.isInteger(i) && i >= 0 && i < BALANCE.seasonPass.levels))] : [];
    this.pass = {
      key: int(ps.key, 0),
      xp: int(ps.xp, 0),
      elite: !!ps.elite,
      free: idx(ps.free),
      eliteClaimed: idx(ps.eliteClaimed),
      day: typeof ps.day === "string" ? ps.day : "",
      dayXp: int(ps.dayXp, 0)
    };
    this.passBought = int(d.passBought, 0);
  }
};
function zoneOfStage(stage) {
  const per = BALANCE.stage.stagesPerWorld / BALANCE.stage.zonesPerWorld;
  return Math.min(BALANCE.stage.zonesPerWorld - 1, Math.floor((stage - 1) / per));
}
var emptyPass = (key = 0) => ({ key, xp: 0, elite: false, free: [], eliteClaimed: [], day: "", dayXp: 0 });
var economy = new Economy();

// src/config/theme.js
var FONT = '"Imperial Sans", "Segoe UI", Roboto, sans-serif';
var TITLE_FONT = '"Imperial Title", Georgia, serif';
function fontPx(n) {
  if (n <= 12) return n + 6;
  if (n <= 14) return n + 5;
  if (n <= 16) return n + 4;
  if (n <= 18) return n + 3;
  if (n <= 21) return n + 2;
  if (n <= 26) return n + 1;
  return n;
}
var fs = (n) => `${fontPx(n)}px`;
var COL = {
  bg: 919318,
  // fundo geral
  arena: 1313314,
  panel: 1969970,
  // janelas e painéis
  panelDark: 1313314,
  // faixas (topo, fase, abas, dock)
  card: 2758720,
  // cartões e botões secundários
  slot: 1182238,
  // encaixes escuros (slots de item, contadores)
  border: 11041312,
  // borda dourada escura
  gold: 15251530,
  // ouro claro (destaques)
  btn: 15775792,
  // botão principal (ouro)
  btnBorder: 6961670,
  btnDisabled: 2892344,
  btnDisabledBorder: 4865114,
  active: 5910154,
  // aba/alternador ligado
  activeBorder: 16767082,
  royal: 8010440,
  // botões roxos (despertar, gemas, Abismo)
  royalBorder: 13145642,
  danger: 11020868,
  dangerBorder: 4852248,
  tabActive: 3809880
};
var TXT = {
  main: "#f4ead8",
  dim: "#a898c0",
  gold: "#ffd86a",
  good: "#b8f08a",
  bad: "#ff8a8a",
  ink: "#12081c",
  // contorno escuro de texto
  onGold: "#3a1a04"
  // texto em cima de botão dourado
};

// src/config/strings.js
var TEAM_NAMES = ["Campanha", "Colosso", "Abismo"];
var L = (t) => TEAM_NAMES[t] ?? "\u2013";
var STR = {
  stageLabel: (world, stage, total, zone) => `${world}${zone ? ` \xB7 ${zone}` : ""} \xB7 Fase ${stage}/${total}`,
  teamAndDifficulty: (t, d) => `Equipe ${L(t)} \xB7 ${d}`,
  stageZone: (world, zone) => `${world}${zone ? ` \xB7 ${zone}` : ""}`,
  stageNum: (stage, total) => `Fase ${stage}/${total}`,
  progressObjects: (d, t) => `${d} / ${t} objetos`,
  starGoal: (n, goal) => n === 1 ? "1 estrela" : `${n} estrelas at\xE9 ${goal}`,
  bossClockTitle: (t) => `Chefe ${t}`,
  bossClockSub: "derrota se n\xE3o cair",
  bossClockFree: "sem limite de tempo",
  bossIn: (n) => n === 1 ? "Chefe Cristal na pr\xF3xima fase" : `Chefe Cristal em ${n} fases`,
  modeTimerSub: "tempo restante",
  colossusDmgShort: (d) => `Dano ${d}`,
  teamPowerLabel: "Poder da equipe",
  levelShort: (n) => `Nv ${n}`,
  cardAtk: (v) => `Ataque ${v}`,
  energyLabel: "Energia",
  levelTeamBtn: "Subir n\xEDvel da equipe",
  levelTeamSub: (n, cost) => `${n} ${n === 1 ? "n\xEDvel" : "n\xEDveis"} \xB7 ${cost} ouro`,
  levelTeamNoGold: (cost) => `pr\xF3ximo n\xEDvel: ${cost} ouro`,
  levelTeamOne: (name, lv, cost) => `${name} \u2192 Nv ${lv} \xB7 ${cost} ouro`,
  levelTeamMax: "equipe no n\xEDvel m\xE1ximo",
  levelTeamAwakenTitle: "Despertar dispon\xEDvel",
  levelTeamAwaken: (name) => `${name} chegou ao teto \xB7 toque para ver`,
  levelTeamDone: (n) => `+${n} ${n === 1 ? "n\xEDvel" : "n\xEDveis"} na equipe!`,
  todayMission: (i, n) => `Miss\xE3o do dia \xB7 ${i} de ${n}`,
  todayReady: "Pr\xEAmio pronto!",
  todayBonusTitle: "B\xF4nus do dia",
  todayBonusReady: "B\xF4nus pronto!",
  todayDone: "Miss\xF5es completas",
  todayRenew: (t) => `Renovam em ${t}`,
  todayTries: (n) => n === 0 ? "Sem tentativas hoje" : n === 1 ? "1 tentativa hoje" : `${n} tentativas hoje`,
  todayEssence: (u, c) => `Ess\xEAncia ${u}/${c}`,
  todayPass: "Passe de Temporada",
  todayPassLine: (l, n) => n ? `N\xEDvel ${l} \xB7 ${n} ${n === 1 ? "pr\xEAmio" : "pr\xEAmios"}` : `N\xEDvel ${l}`,
  summonQuick: "Invocar",
  summonQuickSub: (n) => n === 1 ? "1 gaiola" : `${n} gaiolas`,
  summonQuickBuy: (p) => `comprar gaiola \xB7 ${p} cristais`,
  summonQuickNone: "sem gaiolas",
  chestRailNoKey: "Voc\xEA tem ba\xFA, mas falta chave. Chaves caem de ba\xFAs na arena e a cada 5 fases.",
  stageClear: "Fase conclu\xEDda!",
  goldGained: (g) => `+${g} ouro`,
  stageExtras: (c, g, k, b, s, e) => [
    c ? `+${c} cristais` : "",
    g ? `+${g} gaiola` : "",
    k ? `+${k} chave` : "",
    b ? "+1 ba\xFA" : "",
    s ? "+1 lacrado" : "",
    e ? `+${e} ess\xEAncia` : ""
  ].filter(Boolean).join("   "),
  plusKey: "+1 chave",
  plusSealed: "+1 lacrado",
  worldUnlocked: (name) => `Novo mundo liberado: ${name}!`,
  difficultyUnlocked: (name, world) => `Dificuldade ${name} liberada em ${world}!`,
  worldEntered: (name) => `Bem-vindo a ${name}!`,
  plusCrystal: "+1 cristal",
  plusCage: "+1 gaiola",
  lucky: "Sorte! x2",
  waiting: "Todas as equipes est\xE3o descansando\u2026",
  rotated: (t) => `Equipe ${L(t)} entrou em campo!`,
  tabSub: {},
  // as legendas pequenas embaixo das abas saíram (ilegíveis no celular); as sub-abas aparecem ao abrir
  tabs: {
    items: "Itens",
    base: "Base",
    battle: "Batalha",
    heroes: "Her\xF3is",
    inventory: "Invent\xE1rio",
    forge: "Ritual",
    skills: "Habilidades",
    map: "Mapa",
    more: "Mais",
    house: "Casa",
    market: "Mercado"
  },
  locked: (name) => `${name}: em constru\xE7\xE3o, chega numa pr\xF3xima atualiza\xE7\xE3o`,
  tabLocked: (name, stage) => `${name} abre ao concluir a Fase ${stage} do S\xEDtio`,
  heroState: {
    SEARCH: "Procurando",
    WALK: "Andando",
    PLANT: "Plantando",
    FLEE: "Se afastando",
    WAIT: "Esperando",
    IDLE: "Parado",
    PAUSED: "Comemorando",
    TIRED: "Cansado",
    BENCHED: "Cansado",
    RESTING: "Descansando",
    CAPSULE: "Na c\xE1psula",
    READY: "Pronto"
  },
  emptySlot: "Vaga livre",
  // Aba Heróis
  heroesTitle: "Her\xF3is",
  cagesLabel: (n) => `Gaiolas: ${n}`,
  crystalsLabel: (n) => `Cristais: ${n}`,
  summonBtn: "Invocar",
  buyCageBtn: (p) => `Comprar \xB7 ${p} cristais`,
  noCages: "Sem gaiolas. Abra ba\xFAs ou compre com cristais.",
  notEnoughCrystals: "Cristais insuficientes",
  cageBought: "+1 gaiola!",
  upgradePowerTitle: "P\xF3lvora refor\xE7ada",
  upgradePowerPreview: (a, b) => `Ataque de todos: +${a}% \u2192 +${b}%`,
  levelMilestone: (n, lvl, mult) => `${n} chegou ao n\xEDvel ${lvl}: Ataque \xD7${mult}!`,
  upgradePowerButton: (cost) => `${cost} ouro`,
  notEnoughGold: "Ouro insuficiente",
  upgraded: (p) => `P\xF3lvora refor\xE7ada n\xEDvel ${p}!`,
  rosterTitle: (n, max) => `Elenco (${n}/${max})`,
  rosterFull: "Elenco cheio. Libere her\xF3is ou compre vagas na Casa.",
  crystalsEssence: (c, e) => `Cristais: ${c} \xB7 Ess\xEAncia: ${e}`,
  rosterSlotsTitle: "Alojamento",
  rosterSlotsValue: (n) => `Vagas no elenco: ${n}`,
  rosterSlotsBtn: (c) => `+5 \xB7 ${c} ouro`,
  rosterSlotsBought: "+5 vagas no elenco!",
  // Árvore
  treeTitle: "Habilidades",
  treeHint: "Arraste para explorar \xB7 toque num n\xF3",
  treeRank: (r, m) => `Rank ${r}/${m}`,
  treeBuy: (c) => `Comprar \xB7 ${c} ouro`,
  treeMaxed: "Completo",
  treeLocked: "Compre um n\xF3 vizinho primeiro",
  treeBought: (n) => `${n} melhorado!`,
  treeTotal: (t) => `Total: ${t}`,
  heroLine: (rarity, role, level, rank) => `${rarity} \xB7 ${role} \xB7 Nv ${level} \xB7 Rank ${rank}`,
  powerShort: (p) => `Poder ${p}`,
  // Detalhe do herói
  attr: {
    attack: "Ataque",
    energy: "Energia",
    speed: "Velocidade",
    luck: "Sorte",
    critChance: "Chance cr\xEDtica",
    critDamage: "Dano cr\xEDtico",
    penetration: "Penetra\xE7\xE3o",
    cooldown: "Recarga"
  },
  rarityRank: (rarity, role, rank) => `${rarity} \xB7 ${role} \xB7 Rank ${rank}`,
  levelLine: (lvl, cap, aw, mark, mult) => `N\xEDvel ${lvl} / ${cap}${aw ? ` \xB7 Despertar ${aw}` : ""}${mark ? ` \xB7 Marco no nv ${mark}: Ataque \xD7${mult}` : ""}`,
  awakenBtn: (g, e) => `Despertar \xB7 ${g} ouro \xB7 ${e} ess\xEAncia`,
  awakenNeed: "Falta ouro ou ess\xEAncia. Ess\xEAncia vem do Abismo (at\xE9 120 por dia), das miss\xF5es do dia, do Colosso, das expedi\xE7\xF5es e de liberar her\xF3is.",
  awakened: (name, cap) => `${name} despertou! Novo limite: n\xEDvel ${cap}`,
  equipShort: "Equip.",
  abilShort: "Habilid.",
  abilPoints: (n) => `Pontos: ${n}`,
  abilLevel: (l, m) => `Nv ${l}/${m}`,
  abilNext: (t) => `Pr\xF3ximo: ${t}`,
  abilMaxed: "N\xEDvel m\xE1ximo",
  noAbilPoints: "Sem pontos. Ganhe 1 a cada 25 n\xEDveis.",
  releaseBtn: (e) => `Liberar her\xF3i \xB7 +${e} ess\xEAncia`,
  releaseConfirm: "Toque de novo para liberar (n\xE3o tem volta)",
  releaseBlocked: "N\xE3o d\xE1 para liberar: ele est\xE1 em campo ou voc\xEA tem s\xF3 3 her\xF3is",
  released: (name, e) => `${name} foi liberado: +${e} ess\xEAncia`,
  powerBig: (p) => `Poder ${p}`,
  extraLine: (range, bombs, move) => `Alcance ${range} \xB7 Bombas ${bombs} \xB7 ${move} casas/s`,
  rangeUp: (name, r) => `${name}: alcance subiu para ${r}!`,
  passiveCollect: (c, r) => `Passiva: +${Math.round(c * 100)}% de ouro perto dele (raio ${r})`,
  passiveAura: (p, r) => `Passiva: aliados por perto ganham +${Math.round(p * 100)}% de Ataque (raio ${r})`,
  passivePierce: (n) => `Passiva: a bomba atravessa ${n} objeto`,
  passiveAttacker: "Passiva: prefere objetos resistentes",
  pointsAvail: (n) => `Pontos: ${n}`,
  resetBtn: (c) => `Resetar \xB7 ${c}`,
  resetNothing: "Nenhum ponto distribu\xEDdo",
  pointsReset: "Pontos devolvidos",
  attrCapped: "Esse atributo j\xE1 est\xE1 no m\xE1ximo",
  noPoints: "Sem pontos. Suba de n\xEDvel para ganhar 3 pontos.",
  levelUpBtn: (cost) => `Subir n\xEDvel \xB7 ${cost} ouro`,
  upLevelBtn: (cost) => `Up Level \xB7 ${cost} ouro`,
  awakenShort: (g, e) => `Despertar
${g} ouro \xB7 ${e} ess.`,
  invTab: "Invent\xE1rio",
  fuseShort: "Fundir \u2605",
  teamBtn: (l) => l,
  teamBtnNone: "Equipes",
  teamPickTitle: "Equipes do her\xF3i",
  teamPickSub: "Campanha: uma vaga s\xF3 \xB7 Colosso e Abismo: pode repetir",
  teamPickToggleOn: "\u2713 Est\xE1",
  teamPickToggleOff: "Colocar",
  teamPickNone: "Fora das equipes",
  teamPickNoneInfo: "Fica no elenco, sem entrar em campo",
  teamPickCount: (n, max) => `${n}/${max} her\xF3is`,
  teamPickHere: "\u2713 Atual",
  maxLevel: "N\xEDvel m\xE1ximo",
  fuseBtn: "Fundir estrela",
  fuseNeed: "Precisa de um duplicado fora de campo (mesma raridade e papel)",
  fuseMax: "Estrelas no m\xE1ximo",
  fused: (name) => `${name} foi fundido: +1 estrela!`,
  noTeam: "Sem",
  teamFull: "Essa equipe est\xE1 cheia",
  // Passe do Minerador
  premiumTitle: "Passe do Minerador",
  premiumSub: "30 dias de vantagens para a sua mina",
  premiumPerks: [
    (n) => `${n} cristais todo dia`,
    (p) => `+${p}% de recupera\xE7\xE3o na Casa`,
    (n) => `+${n} ${n === 1 ? "vaga" : "vagas"} de expedi\xE7\xE3o`,
    (h) => `+${h} h no limite do ganho offline`,
    () => "Abre todos os ba\xFAs de recompensa de uma vez",
    () => "Moldura dourada na barra do topo"
  ],
  premiumBuy: (price) => `Assinar \xB7 ${price}`,
  premiumRenew: (price) => `Renovar +30 dias \xB7 ${price}`,
  premiumActive: (d) => `Ativo \xB7 ${d === 1 ? "falta 1 dia" : `faltam ${d} dias`}`,
  premiumInactive: "Sem poder extra: s\xF3 conforto para quem joga todo dia.",
  premiumPrice: (price, days) => `${days} dias por apenas ${price}`,
  premiumTestNote: "Modo de teste: nenhum pagamento \xE9 feito.",
  // Passe de Temporada
  passSeason: (month, days) => `Temporada de ${month} \xB7 termina em ${days} dia${days === 1 ? "" : "s"}`,
  passXp: (into, need) => `${into.toLocaleString("pt-BR")} / ${need.toLocaleString("pt-BR")} XP`,
  passMax: "Passe completo!",
  passCollectAll: (n) => n ? `Coletar tudo (${n})` : "Nada para coletar",
  passBuyElite: (price) => `Elite \xB7 ${price}`,
  passEliteOn: "Elite ativo",
  passEliteNeeded: "Pr\xEAmio Elite: libere o Elite do m\xEAs para coletar.",
  passLocked: (lvl) => `Chegue ao n\xEDvel ${lvl} do passe para liberar.`,
  passEliteDone: "Elite liberado! Os pr\xEAmios Elite dos n\xEDveis alcan\xE7ados j\xE1 podem ser coletados.",
  passGot: "Passe de Temporada",
  passLevelUp: (n) => `Passe de Temporada: n\xEDvel ${n}!`,
  passEndTitle: "Fim da temporada do Passe!",
  passEndSub: (lvl) => `Voc\xEA chegou ao n\xEDvel ${lvl}. Os pr\xEAmios que ficaram para tr\xE1s foram entregues.`,
  passReward: {
    gold: (n) => `${n} ouro`,
    crystals: (n) => `${n} cristais`,
    keys: (n) => `${n} chave${n > 1 ? "s" : ""}`,
    essence: (n) => `${n} ess\xEAncia`,
    cages: (n) => `${n} gaiola${n > 1 ? "s" : ""}`,
    chests: (n) => `${n} ba\xFA${n > 1 ? "s" : ""}`,
    sealed: (n) => `${n} lacrado${n > 1 ? "s" : ""}`,
    gems: (n) => `${n} gema${n > 1 ? "s" : ""}`,
    legend: () => "Gaiola Lend\xE1ria"
  },
  premiumBought: "Passe do Minerador ativado!",
  premiumDailyTitle: "Passe do Minerador",
  premiumDailySub: "Presente de hoje do Passe",
  premiumDailyItem: (n) => `${n} cristais`,
  expPremiumSlot: "Vaga do Passe do Minerador",
  expPremiumBtn: "Ver o Passe",
  openAllChests: (n) => `Abrir todos (${n})`,
  chestsAllTitle: (n) => `${n} ba\xFAs abertos!`,
  teamLocked: () => "As forma\xE7\xF5es do Colosso e do Abismo liberam ao vencer o Chefe do Mundo 1 no F\xE1cil",
  teamUnlockTitle: "Forma\xE7\xF5es liberadas!",
  teamUnlockDesc: () => "Monte uma forma\xE7\xE3o para o Colosso e outra para o Abismo. O mesmo her\xF3i pode estar nas duas e na Campanha.",
  teamUnlockItem: () => "Forma\xE7\xF5es do Colosso e do Abismo",
  goalTeam: () => "Ven\xE7a o Chefe do Mundo 1 (F\xE1cil) para liberar o Colosso e o Abismo",
  close: "Fechar",
  // Invocação
  summonNew: "Novo her\xF3i!",
  joinedTeam: (t) => t === null ? "A equipe da Campanha est\xE1 cheia" : "Entrou na equipe da Campanha",
  continue: "Continuar",
  summonAgain: (n) => `Invocar de novo (${n})`,
  // Casa
  houseTitle: "Casa",
  houseInfo: "Quem est\xE1 fora de campo recupera energia aqui. Fora das c\xE1psulas, recupera a 25% da velocidade.",
  capsuleFree: "Livre",
  coreHint: "Centro dos N\xFAcleos \xB7 arraste para explorar, toque numa c\xE1psula",
  capsuleFreeTip: "C\xE1psula livre: her\xF3is cansados descansam aqui e recuperam energia mais r\xE1pido.",
  capsuleLockedTip: "Libere as c\xE1psulas anteriores primeiro (a pr\xF3xima brilha em dourado).",
  unlockCapsule: (c) => `Liberar \xB7 ${c}`,
  capsuleUnlocked: "C\xE1psula liberada!",
  outside: (n) => `Fora das c\xE1psulas: ${n} her\xF3i(s)`,
  recoveryTitle: "Recupera\xE7\xE3o",
  recoveryValue: (p) => `Velocidade na Casa: ${p}%`,
  recoveryBtn: (c) => `${c} ouro`,
  recoveryMax: "M\xE1ximo",
  recoveryUpgraded: "Recupera\xE7\xE3o melhorada!",
  // Mapa
  mapTitle: "Mapa",
  worldProgress: (done, total, st, maxSt) => `${done}/${total} fases \xB7 ${st}/${maxSt} estrelas`,
  arenaObjects: (r, t) => `Objetos: ${r}/${t}`,
  arenaTimer: (t, goal) => `${t}  \xB7  3 estrelas at\xE9 ${goal}`,
  arenaTimerLate: (t, goal) => `${t}  \xB7  2 estrelas at\xE9 ${goal}`,
  arenaTimerSlow: (t) => `${t}  \xB7  1 estrela`,
  bossTimer: (t) => `Chefe Cristal \xB7 regenera em ${t}`,
  bossRegen: "O Chefe Cristal se regenerou! Fortale\xE7a a equipe.",
  // Derrota no chefe
  bossFailTitle: "DERROTA",
  bossFailSub: (t, n) => `O Chefe Cristal resistiu aos ${t}.
Derrota ${n} seguida${n > 1 ? "s" : ""}`,
  bossFailRetry: (left) => left > 0 ? `Ele volta com a vida cheia. Se perder mais ${left} vez${left > 1 ? "es" : ""}, a equipe volta para juntar ouro na fase anterior.` : "Ele volta com a vida cheia. Tente de novo ou fortale\xE7a a equipe.",
  bossFailRetreat: (s) => `Sua equipe voltou para a Fase ${s} para juntar ouro.
Mais forte? Toque em DESAFIAR CHEFE na arena.`,
  bossFailHow: "COMO FICAR MAIS FORTE",
  bossFailHeroes: ["Her\xF3is", "Suba o n\xEDvel, desperte e invoque novos her\xF3is"],
  bossFailForge: ["Forja", "Forje e melhore os itens da equipe"],
  bossFailSkills: ["Habilidades", "Pontos na \xE1rvore deixam todos mais fortes"],
  bossFailOk: "Entendi",
  bossChallenge: "DESAFIAR CHEFE \u203A",
  bossHoldTip: "A equipe est\xE1 juntando ouro antes do chefe",
  bossStage: "Chefe Cristal!",
  // Ritual
  ritualTitle: "Ritual",
  ritualRooms: { forja: "Forja", gemas: "Gemas", camara: "Altar" },
  ritualRoomNames: { forja: "Ferreiro Brasa", gemas: "Alquimista Lume", camara: "Guardi\xE3o Runa" },
  forgePick: "Escolha um item para fortalecer na bigorna:",
  itemInfo: "Ficha",
  forgeEmpty: "Sem itens ainda. Revele lacrados no Invent\xE1rio.",
  forgeBtnIdle: "Forjar",
  forgeBtnShort: (plus) => `Forjar +${plus}`,
  forgeCostLine: (gold, min, mineral) => `Custo: ${gold} ouro \xB7 ${min} ${mineral}`,
  // Comparação de itens
  cmpBetter: (pct2) => `Superior ao atual (+${pct2}%)`,
  cmpWorse: (pct2) => `Inferior ao atual (${pct2}%)`,
  cmpSame: "Igual ao atual",
  cmpEmpty: "Espa\xE7o vazio: este item j\xE1 melhora o her\xF3i",
  cmpEquipped: "Em uso por este her\xF3i",
  cmpVs: (hero, item) => `comparado com ${item} de ${hero}`,
  cmpFor: (hero) => `para ${hero}`,
  cmpShortBetter: (pct2) => `Superior +${pct2}%`,
  cmpShortWorse: (pct2) => `Inferior ${pct2}%`,
  cmpShortSame: "Igual ao atual",
  cmpShortEmpty: "Espa\xE7o vazio",
  // Inventário
  inventoryTitle: "Invent\xE1rio",
  invHeroSub: (rar, lv) => `${rar} \xB7 N\xEDvel ${lv}`,
  invPower: (p) => `Poder ${p}`,
  invStats1: (atk, en) => `Ataque ${atk} \xB7 Energia ${en}`,
  invStats2: (cc, cd) => `Cr\xEDtico ${cc}% \xB7 Dano cr\xEDtico ${cd}%`,
  invStats3: (r, b) => `Alcance ${r} \xB7 Bombas ${b}`,
  sortBy: { rarity: "\u21C5 Raridade", slot: "\u21C5 Tipo", power: "\u21C5 Poder" },
  revealN: (n) => `Revelar lacrado (${n})`,
  revealAllBtn: (n) => `Abrir todos \xB7 faltam ${n}`,
  revealAllTitle: "Lacrados abertos!",
  revealAllCount: (n) => `${n} ${n === 1 ? "item revelado" : "itens revelados"}`,
  revealAllLeft: (n) => `Invent\xE1rio cheio: ${n === 1 ? "ficou 1 lacrado" : `ficaram ${n} lacrados`}. Desmonte itens para abrir o resto.`,
  revealAllRow: (n, name) => `${n} \xD7 ${name}`,
  equipOn: (name) => `Equipar em ${name}`,
  equippedNow: (name) => `${name} equipou o item`,
  // Mercado
  bagTitle: "BAG",
  bagSub: "Min\xE9rio forja itens (do mundo onde ca\xEDram) e funde gemas. Toque num recurso para ir aonde ele \xE9 usado.",
  bagOres: "Min\xE9rios",
  bagOreWhere: (n, name) => `Mundo ${n} \xB7 ${name}`,
  bagOther: "Outros",
  bagKeys: "Chaves",
  bagEssence: "Ess\xEAncia",
  bagSealed: "Lacrados",
  bagGems: "Gemas",
  bagTrade: "\u21C4 Trocar min\xE9rio",
  tradeTitle: "TROCA",
  bagUse: { ore: "Forja", gems: "Gemas", keys: "Ba\xFAs", essence: "Despertar", sealed: "Invent\xE1rio", myth: "Ver" },
  bagHint: "Toque num recurso para ir aonde ele \xE9 usado.",
  bagKeysNoChest: "As chaves abrem os ba\xFAs de recompensa. Os ba\xFAs caem nas fases e aparecem no campo.",
  bagKeysNoKey: "Sem chave: as chaves caem nos ba\xFAs da arena e nas recompensas.",
  bagEssenceGo: "Ess\xEAncia serve para Despertar her\xF3is: abra a ficha de um her\xF3i.",
  tradeSub: (g, r) => `"Me d\xE1 ${g} de um min\xE9rio que eu te devolvo ${r} de outro, fregu\xEAs!"`,
  tradeGive: "Voc\xEA d\xE1",
  tradeGet: "Voc\xEA recebe",
  tradeMax: "M\xE1x",
  tradeDo: "Trocar",
  tradeNeed: (n, ore) => `Precisa de pelo menos ${n} ${ore}`,
  tradeDone: (n, ore) => `+${n} ${ore}!`,
  tradeNote: (a, b, lots) => lots > 0 ? `D\xE1 para fazer at\xE9 ${lots} troca${lots > 1 ? "s" : ""} de ${a} por ${b}` : `Voc\xEA ainda n\xE3o tem ${a} para trocar`,
  marketTrade: "\u21C4 Trocar min\xE9rio",
  marketTitle: "Mercado",
  marketSoon: "EM BREVE",
  marketNpc: "Mascate Ti\xE3o",
  marketInfo: '"\xD4, fregu\xEAs! A troca de min\xE9rio j\xE1 est\xE1 aberta. Comprar e vender itens, gemas e her\xF3is com outros mineiros abre com o modo online."',
  marketFeatures: ["Comprar", "Vender", "Meus an\xFAncios"],
  marketLocked: "O Mercado abre com o modo online.",
  marketFoot: 'Itens marcados como "n\xE3o negoci\xE1vel" n\xE3o podem ir para o Mercado.',
  loginTitle: "Presente di\xE1rio",
  loginSub: "Entre um dia por vez (n\xE3o precisa ser seguido).\nNo 7\xBA dia: Gaiola Lend\xE1ria!",
  loginDay: (n) => `Dia ${n}`,
  loginLegend: "Lend\xE1rio!",
  loginCollect: "Coletar presente",
  loginGot: (n) => `Presente do dia ${n}`,
  loginNext: "Volte amanh\xE3 para o pr\xF3ximo presente.",
  legendCageTitle: "Gaiola Lend\xE1ria!",
  legendStored: "Equipe cheia: a Gaiola Lend\xE1ria ficou guardada. Libere espa\xE7o e toque em Invocar.",
  rewardCages: (n) => n === 1 ? "1 gaiola" : `${n} gaiolas`,
  rewardKeys: (n) => n === 1 ? "1 chave" : `${n} chaves`,
  comebackTitle: "Bem-vindo de volta!",
  comebackChest: (h) => `Ba\xFA de retorno (${h} fora)`,
  bossIntro: "CHEFE CRISTAL",
  bossIntroSub: (world) => `O guardi\xE3o de ${world} acordou!`,
  worldIntro: (name) => name.toUpperCase(),
  worldIntroSub: (n) => `Mundo ${n} \xB7 terra nova, min\xE9rio novo`,
  zoneIntroSub: (world, n, total) => `${world} \xB7 zona ${n} de ${total}`,
  timeOfDay: ["", "Entardecer", "Noite"],
  perfect: "PERFEITO!",
  perfectSub: "3 estrelas",
  levelPop: (lv) => `N\xEDvel ${lv}!`,
  stagePower: (have, need) => `Poder ${have} / ${need}`,
  hardStage: "Fase dif\xEDcil para esta equipe: suba o n\xEDvel dos her\xF3is ou troque a equipe.",
  starsNew: (n) => `+${n} estrela${n === 1 ? "" : "s"}`,
  starMilestone: (n) => `Marco de ${n} estrelas no mundo: +1 ba\xFA, +1 chave e +1 gema!`,
  worldCurrent: "Voc\xEA est\xE1 aqui",
  worldLockedPrev: (name) => `Conclua ${name} nesta dificuldade`,
  worldLockedDiff: (diff) => `Conclua este mundo no ${diff}`,
  worldDone: "Conclu\xEDdo",
  play: "Jogar",
  back: "Voltar",
  stageLocked: "Conclua a fase anterior primeiro",
  goingTo: (world, stage) => `Indo para ${world} \xB7 Fase ${stage}`,
  diffLocked: (prev) => `Conclua o S\xEDtio no ${prev} para liberar`,
  chestsLine: (c, k) => `Ba\xFAs: ${c}   Chaves: ${k}`,
  openChest: "Abrir ba\xFA",
  needKey: "Precisa de 1 chave. Chaves caem de ba\xFAs na arena e a cada 5 fases.",
  needChest: "Sem ba\xFAs. Ganhe um na 1\xAA vez que concluir as fases 5, 10, 15 e 20.",
  autoAdvanceOn: "Avan\xE7ar: Sim",
  autoAdvanceOff: "Avan\xE7ar: N\xE3o",
  autoAdvanceInfoOn: "Ao concluir, segue para a pr\xF3xima fase",
  autoAdvanceInfoOff: "Repete a fase atual (bom para farmar)",
  rewardChestMark: "Ba\xFA",
  // Popups de recompensa
  chestTitle: "Ba\xFA aberto!",
  offlineTitle: "Enquanto voc\xEA estava fora\u2026",
  offlineAway: (t, mined) => `Voc\xEA ficou fora ${t} \xB7 a mina rendeu ${mined}`,
  offlineGold: (n) => `+${n} ouro`,
  offlineGoldNote: (pct2) => `${pct2}% do ritmo`,
  offlineOre: (n, name) => `+${n} ${name}`,
  offlineOreNote: "min\xE9rio",
  offlineCrystals: (n) => `+${n} cristais`,
  comebackNote: "ba\xFA de retorno",
  offlinePremiumTip: (h) => `Passe do Minerador: a mina rende +${h} h com o jogo fechado e 30 cristais por dia`,
  offlineTime: (t, capped, cap) => `Voc\xEA ficou fora ${t}${capped ? ` (limite de ${cap} h)` : ""}`,
  offlineEnergy: "Os her\xF3is tamb\xE9m recuperaram energia.",
  offlineNothing: "Jogue um pouco para os bombers aprenderem o ritmo e renderem enquanto voc\xEA est\xE1 fora.",
  rewardGold: (g) => `${g} ouro`,
  rewardCrystals: (n) => `${n} cristais`,
  rewardMineral: (n, name) => `${n} ${name}`,
  rewardCage: "Uma gaiola!",
  collect: "Coletar",
  // Forja e itens
  forgeTitle: "Forja",
  sealedLabel: (n) => `Lacrados: ${n}`,
  sealedHint: "Revele para descobrir o item",
  reveal: "Revelar",
  noSealed: "Sem lacrados. Eles caem de ba\xFAs na arena, dos ba\xFAs de recompensa e \xE0s vezes ao concluir fases.",
  inventoryFull: "Invent\xE1rio cheio. Desmonte itens para liberar espa\xE7o.",
  itemsTitle: (n, max) => `Itens (${n}/${max})`,
  salvageCommons: "Desmontar Comuns livres",
  salvagedCommons: (n, g) => `${n} itens desmontados: +${g} ouro`,
  noCommons: "Nenhum item Comum livre",
  newItem: "Novo item!",
  itemName: (slot, plus) => plus > 0 ? `${slot} +${plus}` : slot,
  itemLine: (rarity, ilvl) => `${rarity} \xB7 N\xEDvel de item ${ilvl}`,
  // Equipamentos exclusivos de classe
  exLine: (rarity, cls, ilvl) => `${rarity} \xB7 Exclusivo ${cls} \xB7 Nv ${ilvl}`,
  exOnly: (cls) => `S\xF3 para ${cls}`,
  exSealedGot: "Lacrado exclusivo de classe! Revele no Invent\xE1rio.",
  exTag: "EXCLUSIVO",
  marketShowcase: "Vitrine dos jogadores (pr\xE9via)",
  marketShowcaseNote: "Equipamentos exclusivos de classe poder\xE3o ser vendidos aqui quando o modo online abrir.",
  marketSell: "Vender no Mercado",
  marketSellSoon: "A venda abre com o modo online.",
  setLine: (name, n) => `Conjunto ${name} (${n} equipado${n === 1 ? "" : "s"})`,
  setBonus: (n, text2) => `${n} pe\xE7as: ${text2}`,
  equippedOn: (name) => `Equipado em: ${name}`,
  notEquipped: "Livre (equipe pela ficha do her\xF3i)",
  forgeBtn: (plus, gold, min, mineral) => `Forjar +${plus} \xB7 ${gold} ouro \xB7 ${min} ${mineral}`,
  forgeMax: "Forja no m\xE1ximo (+15)",
  ritualTapSlot: "Toque na bigorna para escolher um item",
  ritualTapSlotGem: "Toque num espa\xE7o para escolher a gema",
  ritualTapSlotAltar: "Toque num espa\xE7o para p\xF4r as pe\xE7as",
  ritualOpenBag: "\u{1F392} Abrir mochila",
  ritualOpenGems: "\u{1F48E} Abrir bolsa de gemas",
  ritualSwap: "\u{1F392} Trocar item",
  ritualPickGem: "Escolha uma gema na bolsa para fundir.",
  ritualBagForge: "Mochila",
  ritualBagForgeHint: "Escolha o item para p\xF4r na bigorna",
  ritualBagGems: "Bolsa de gemas",
  ritualBagGemsHint: "3 gemas iguais do mesmo n\xEDvel viram 1 do n\xEDvel seguinte",
  ritualBagAltar: "Pe\xE7as para o altar",
  ritualBagHeroes: "Her\xF3is para o altar",
  forgeEmptyBag: "Escolha um item da mochila para come\xE7ar.",
  bagTabEquipped: "Equipados",
  bagTabAll: "Todos",
  bagTabForgeable: "D\xE1 p/ forjar",
  bagTabFusable: "D\xE1 p/ fundir",
  bagCantUse: "Esta pe\xE7a n\xE3o serve aqui",
  bagNothing: "Nada por aqui ainda.",
  altarKindItems: "Itens",
  altarKindHeroes: "Her\xF3is",
  altarTitleItems: "5 itens iguais \u279C 1 melhor",
  altarTitleHeroes: "3 her\xF3is iguais \u279C 1 melhor",
  altarSubPick: (n) => `Faltam ${n}: mesmo espa\xE7o e mesma raridade`,
  altarReady: "\u2713 Pronto para combinar!",
  altarConfirm: (c) => `Arriscar? ${c}% de chance`,
  altarChance: (c) => `\u{1F3B2} Chance ${c}%`,
  altarReadyChance: (c) => c >= 100 ? "\u2713 Pronto! Sucesso garantido \xB7 10% de B\xEAn\xE7\xE3o" : `\u2713 Pronto! ${c}% de chance \xB7 se falhar, as pe\xE7as voltam`,
  altarStampFail: "FALHOU",
  altarStampBless: "B\xCAN\xC7\xC3O!",
  altarFailToast: "O ritual falhou: as pe\xE7as voltaram, o ouro foi consumido. Tente de novo!",
  altarBlessItem: "B\xEAn\xE7\xE3o do Guardi\xE3o! O item saiu com +3 de forja",
  altarBlessHero: "B\xEAn\xE7\xE3o do Guardi\xE3o! O her\xF3i nasceu com 1 estrela",
  altarAuto: "\u2728 Preencher sozinho",
  altarClear: "Limpar",
  altarNeedMore: (n) => `Faltam ${n} pe\xE7a${n > 1 ? "s" : ""} no altar`,
  altarBagHint: "Escolha 5 itens do mesmo espa\xE7o e raridade",
  altarBagHintSame: (slot, r) => `S\xF3 ${slot} ${r}: toque de novo para tirar`,
  altarBagHintHeroes: "Escolha 3 her\xF3is da mesma raridade",
  altarBagHintHero: (r) => `S\xF3 her\xF3is ${r}: toque de novo para tirar`,
  altarWhyLocked: "Travado: destrave na ficha",
  altarWhyEquipped: "Equipado: tire do her\xF3i antes",
  altarWhyField: "Est\xE1 em campo",
  altarWhyBusy: "Em expedi\xE7\xE3o",
  altarWhyMatch: (slot, r) => `Precisa ser ${slot} ${r}`,
  altarWhyHeroRarity: (r) => `Precisa ser her\xF3i ${r}`,
  altarWhyFull: "O altar j\xE1 est\xE1 cheio",
  forgeChanceLbl: "SUCESSO",
  forgePickShort: "Seus itens (equipados primeiro)",
  forgeStampOk: (p) => `SUCESSO! +${p}`,
  forgeStampFail: "FALHOU",
  forgeStampBroke: "QUEBROU!",
  forgeStatLine: (a, b) => `${a}  \u279C  ${b}`,
  forgeRiskNone: "\u2713 Sem risco: sucesso garantido",
  forgeRiskBreak: (b) => `\u26A0 Se falhar: ${b}% de chance de QUEBRAR`,
  forgeRiskKeep: "Se falhar, o item fica como est\xE1",
  forgeBtnBig: (p) => `FORJAR +${p}`,
  gemFuseBtn: "FUNDIR 3 \u279C 1",
  gemsMine: "Suas gemas (verde = d\xE1 para fundir)",
  gemStamp: (l) => `NV ${l}!`,
  gemStampMany: (n) => `${n} FUS\xD5ES!`,
  gemLvlShort: (l) => `Nv ${l}`,
  gemTitleStep: (name, a, b) => `${name}  Nv ${a} \u279C Nv ${b}`,
  gemHaveLine: (h, f) => h >= 3 ? `Voc\xEA tem ${h} \xB7 d\xE1 para fundir ${f}\xD7` : `Voc\xEA tem ${h} de 3`,
  altarRecipes: "Receitas (verde = pronta)",
  altarHeroShort: "Her\xF3i",
  altarStamp: (r) => `${r.toUpperCase()}!`,
  altarSubShort: "Usa os mais fracos. Equipados, em campo e travados ficam de fora.",
  altarBtnIdle: "COMBINAR",
  forgeChance: (c, b) => c >= 100 ? "Chance de sucesso: 100%" : b > 0 ? `Chance: ${c}% \xB7 Se falhar: ${b}% de quebrar o item` : `Chance: ${c}% \xB7 Se falhar, o item fica como est\xE1`,
  forgeConfirm: (c) => `Arriscar? ${c}% de sucesso`,
  forgeSuccess: (p) => `Sucesso! Agora +${p}`,
  forgeFail: "Falhou\u2026 o item continua igual",
  forgeBroke: "O item quebrou!",
  forgeNoRes: "Faltam ouro ou min\xE9rio",
  fuseItemBtn: "Fundir",
  fuseItemNeed: "Precisa de um item igual livre (mesmo espa\xE7o, raridade e conjunto)",
  itemFused: "+1 estrela no item!",
  salvageBtn: (g) => `Desmontar \xB7 +${g}`,
  salvageConfirm: "Toque de novo para desmontar",
  salvageGets: "AO DESMONTAR VOC\xCA RECEBE",
  // Perfil do jogador
  ppLevelTag: "N\xCDVEL",
  ppLevel: (n) => `N\xEDvel de aventureiro ${n}`,
  ppMax: "N\xEDvel m\xE1ximo!",
  ppXp: "Experi\xEAncia",
  ppNextFrame: (name, lv) => `${name} no n\xEDvel ${lv}`,
  ppAllFrames: "Todas as molduras conquistadas",
  ppFrames: ["Moldura de Bronze", "Moldura de Prata", "Moldura de Ouro", "Moldura Imperial", "Moldura M\xEDtica"],
  ppAvatarHint: "toque para trocar o her\xF3i",
  ppRecords: "RECORDES",
  ppRec: {
    stage: "Fase mais alta",
    bosses: "Chefes vencidos",
    abyss: "Abismo mais fundo",
    colossus: "Melhor faixa no Colosso",
    mythic: "Her\xF3is M\xEDticos",
    summons: "Her\xF3is invocados",
    forge: "Forjas com sucesso",
    gold: "Ouro ganho",
    days: "Dias de aventura"
  },
  ppDepth: (n) => `Profundidade ${n}`,
  ppTier: (n) => `Faixa ${n}`,
  ppNameTitle: "Nome do aventureiro",
  ppNameHint: "3 a 16 letras, n\xFAmeros, espa\xE7o ou _",
  ppNameBad: "Nome: 3 a 16 letras, n\xFAmeros, espa\xE7o ou _",
  ppNameTaken: "Esse nome j\xE1 est\xE1 em uso. Escolha outro.",
  ppNameErr: "N\xE3o deu para salvar o nome agora. Tente de novo.",
  ppNameOk: "Nome atualizado!",
  ppPickAvatar: "Escolha o her\xF3i do avatar",
  ppPickTitle: "T\xEDtulos",
  ppTitleNow: "\u2713 Em uso",
  ppCardSub: (lv) => `N\xEDvel ${lv} \xB7 toque para ver o perfil`,
  autoPts: (on) => `Auto ${on ? "ON" : "OFF"}`,
  autoPtsOn: (n) => n ? `Pontos autom\xE1ticos ligados: ${n} ponto${n > 1 ? "s" : ""} distribu\xEDdo${n > 1 ? "s" : ""} por igual` : "Pontos autom\xE1ticos ligados: os pr\xF3ximos pontos v\xE3o sozinhos",
  autoPtsOff: "Pontos autom\xE1ticos desligados: distribua \xE0 m\xE3o (d\xE1 para montar um her\xF3i melhor)",
  autoPtsHint: "Auto espalha por igual \xB7 \xE0 m\xE3o voc\xEA monta melhor",
  salvageGold: (g) => `+${g} ouro`,
  salvageOre: (m, name) => `+${m} ${name}`,
  salvageAsk: "Desmontar",
  salvageLocked: "Item travado: destrave para desmontar",
  salvageConfirmTitle: "Desmontar item?",
  salvageGetsLine: (g, m, name) => `Voc\xEA recebe +${g} ouro e +${m} ${name}`,
  salvageWarn: "O item some para sempre.",
  salvageWarnEquipped: (h) => `Ele est\xE1 equipado em ${h} e sai do her\xF3i. O item some para sempre.`,
  salvageYes: "Desmontar",
  cancel: "Cancelar",
  salvagedTitle: "Item desmontado!",
  salvaged: (g, m, name) => `+${g} ouro, +${m} ${name}`,
  equipTab: "Equipamento",
  attrTab: "Atributos",
  chooseSlot: (slot) => `Escolher ${slot}`,
  unequip: "Remover",
  pickerEquipped: (name) => `${name} est\xE1 usando:`,
  pickerNothing: "Espa\xE7o vazio",
  equip: "Equipar",
  noItemsForSlot: "Nenhum item para este espa\xE7o. Revele lacrados no Invent\xE1rio.",
  usedBy: (name) => `com ${name}`,
  setsActive: (t) => `Conjuntos: ${t}`,
  noSetsActive: "Sem b\xF4nus de conjunto ativo",
  // Metas: missões, conquistas e Abismo
  goalsTitle: "Metas",
  tabMissions: "Miss\xF5es",
  tabAch: "Conquistas",
  tabAbyss: "Abismo",
  missionsReset: (t) => `Miss\xF5es de hoje \xB7 renovam em ${t}`,
  missionReward: (c, k) => `Pr\xEAmio: ${c} cristais + ${k} chave`,
  missionProgress: (a, b) => `${a}/${b}`,
  claimed: "Coletado",
  bonusTitle: "B\xF4nus do dia",
  bonusDesc: (g, e) => `Colete as 3 miss\xF5es: ${g} gaiola + ${e} ess\xEAncia`,
  missionClaimed: "Pr\xEAmio da miss\xE3o coletado!",
  bonusClaimed: "B\xF4nus do dia coletado!",
  // Comando do Esquadrão: vagas em campo liberadas por estrelas
  cmdTitle: "Comando do Esquadr\xE3o",
  cmdField: (n) => `Em campo: ${n}/5`,
  cmdNext: (t, r) => `${r === "capsule" ? "Pr\xF3xima: +1 c\xE1psula na Casa" : "Pr\xF3xima: +1 her\xF3i em campo"} \xB7 ${t} estrelas`,
  cmdMax: "Todas as metas conquistadas!",
  cmdTip: "As metas d\xE3o +1 her\xF3i em campo (at\xE9 5) ou +1 c\xE1psula na Casa (cansados recuperam mais r\xE1pido). Estrelas v\xEAm de concluir as fases r\xE1pido.",
  cmdBtn: "Liberar",
  cmdClaimed: (n, r) => r === "capsule" ? "Nova c\xE1psula na Casa!" : `Nova vaga! Agora ${n} her\xF3is em campo`,
  cmdReady: "Meta de estrelas pronta em Metas!",
  achTier: (t, m) => `N\xEDvel ${t}/${m}`,
  achBtn: (c) => `+${c} cristais`,
  achDone: "Completa",
  achClaimed: (n, c) => `${n}: +${c} cristais`,
  abyssName: "Abismo Sem Fim",
  colossusZone: "Colosso da semana",
  abyssDesc: "Des\xE7a o mais fundo que conseguir: cada profundidade \xE9 mais resistente, sem limite. 2 minutos por profundidade.",
  fullscreenOn: "Tela cheia: entrar",
  fullscreenOff: "Tela cheia: sair",
  fullscreenNo: "Este navegador n\xE3o deixa sites em tela cheia (no iPhone \xE9 assim). Em breve: instalar o jogo na tela inicial, que abre como app.",
  fullscreenFailed: "O navegador n\xE3o liberou a tela cheia aqui. Abra o jogo numa aba pr\xF3pria e tente de novo.",
  abyssRules: "Cada profundidade d\xE1 Ess\xEAncia. A cada 10, um ba\xFA de recompensa e um lacrado de n\xEDvel alto.",
  abyssEssToday: (n, cap) => `Ess\xEAncia hoje: ${n}/${cap}`,
  abyssEssCap: (cap) => `Ess\xEAncia do Abismo do dia completa (${cap}). Amanh\xE3 tem mais! Ba\xFAs e recorde continuam valendo.`,
  abyssRecord: (n) => `Seu recorde: profundidade ${n}`,
  abyssLocked: "Conclua o S\xEDtio no F\xE1cil para liberar",
  abyssGo: "Descer ao Abismo",
  abyssQuit: "Abandonar a descida",
  abyssLabel: (d) => `Abismo Sem Fim \xB7 Prof. ${d}`,
  abyssTimer: (team, t) => `Equipe ${L(team)} \xB7 ${t}`,
  abyssEndTitle: "Fim da descida",
  abyssEnd: (r, b) => `Voc\xEA limpou ${r} profundidade${r === 1 ? "" : "s"}.
Recorde: ${b}`,
  abyssNewRecord: "Novo recorde!",
  recordsTitle: "Seus recordes",
  recordsNote: "Estes n\xFAmeros s\xE3o a base do ranking online que vem depois.",
  recDepth: (n) => `Abismo: profundidade ${n}`,
  recPower: (n) => `Her\xF3i mais forte: Poder ${n}`,
  recSquad: (n) => `Poder do esquadr\xE3o (9 melhores): ${n}`,
  recStages: (n) => `Fases conclu\xEDdas: ${n}`,
  // Tela inicial e dicas
  gameTitle: "BOMBA RURAL",
  gameSubtitle: "Seus bombers trabalham. Voc\xEA enriquece.",
  playBtn: "Jogar",
  tipNext: "Pr\xF3xima",
  tipDone: "Entendi",
  tips: [
    ["Eles trabalham sozinhos", "Os bombers andam, plantam bombas e juntam ouro sem voc\xEA tocar em nada. Seu papel \xE9 deix\xE1-los mais fortes."],
    ["Invoque e evolua", "Na aba Her\xF3is voc\xEA abre gaiolas, sobe n\xEDveis e distribui pontos. Toque num her\xF3i para ver a ficha."],
    ["Energia e rod\xEDzio", "Cada bomba gasta energia. Monte 3 equipes: quando uma cansa, a outra entra, e a Casa recupera quem saiu."],
    ["Sempre tem o que fazer", "Forja e Habilidades abrem novos caminhos. O trof\xE9u no topo guarda miss\xF5es di\xE1rias, conquistas e o Abismo, e o \u2630 Mais leva ao Mapa, ao Cl\xE3 e aos Ajustes."]
  ],
  soundOn: "Som: ligado",
  soundOff: "Som: desligado",
  // Gemas, altar e travas
  tabItems: "Itens",
  tabGems: "Gemas",
  tabAltar: "Altar",
  plusGem: "+1 gema",
  gemName: (name, lvl) => `${name} Nv ${lvl}`,
  gemsHint: "3 gemas iguais do mesmo n\xEDvel viram 1 do n\xEDvel seguinte. Encaixe na ficha do her\xF3i (Equip.).",
  gemsEmpty: "Nenhuma gema ainda. Elas caem de veios, ba\xFAs da arena e ba\xFAs de recompensa.",
  gemMerge: (c, n, ore) => `Fundir \xB7 ${c}
${n} ${ore}`,
  gemCountOre: (n, ore, have) => `x${n} \xB7 ${ore}: ${have}`,
  gemNeedGold: (c) => `Falta ouro: a fus\xE3o custa ${c}`,
  gemNeedMineral: (n, ore, have) => `Falta min\xE9rio: precisa de ${n} ${ore} (voc\xEA tem ${have}). Troque no Mercado!`,
  gemMergeAll: "Fundir tudo",
  gemMerged: (name) => `Nova gema: ${name}!`,
  gemNeed: "Precisa de 3 iguais e ouro suficiente",
  gemMax: "N\xEDvel m\xE1ximo",
  socketLocked: (lv) => `N\xEDvel ${lv}`,
  socketFree: "Livre",
  socketTitle: (n) => `Encaixe ${n}`,
  socketRemove: "Remover",
  socketPut: "Encaixar",
  socketLockedMsg: (lv) => `Este encaixe abre no n\xEDvel ${lv} do her\xF3i`,
  altarHint: "Combine 5 itens iguais (espa\xE7o e raridade) ou 3 her\xF3is da mesma raridade num da raridade seguinte. Usa os mais fracos; itens equipados, em campo ou travados ficam de fora.",
  altarEmpty: "Nada para combinar ainda.",
  altarItem: (n, slot, from, to) => `${n}\xD7 ${slot} ${from} \u2192 ${to}`,
  altarHero: (n, from, to) => `${n}\xD7 her\xF3i ${from} \u2192 1 ${to} aleat\xF3rio`,
  altarHave: (h, n) => `Voc\xEA tem ${h}/${n}`,
  altarBtn: (c) => `COMBINAR \xB7 ${c}`,
  altarDone: "Combinado!",
  altarNeed: "Faltam pe\xE7as, ouro, ou voc\xEA ficaria com menos de 3 her\xF3is",
  lock: "Travar",
  unlock: "Destravar",
  lockedMsg: "Travado: n\xE3o pode ser desmontado, fundido nem usado no altar",
  unlockedMsg: "Destravado",
  tradable: "Troc\xE1vel",
  notTradable: "N\xE3o troc\xE1vel",
  // Expedições
  tabCapsules: "C\xE1psulas",
  tabExpeditions: "Expedi\xE7\xF5es",
  expHint: 'Her\xF3is sem equipe ("Sem" na ficha) podem sair em expedi\xE7\xE3o e voltar com pr\xEAmios, mesmo com o jogo fechado.',
  expFree: "Vaga livre",
  expSend: "Enviar her\xF3i",
  expBack: (t) => `Volta em ${t}`,
  expDone: "Voltou!",
  expReward: (g, c, e, gm, s) => [
    `${g} ouro`,
    c === 1 ? "1 cristal" : `${c} cristais`,
    e ? `${e} ess\xEAncia` : "",
    gm ? gm === 1 ? "1 gema" : `${gm} gemas` : "",
    s ? s === 1 ? "1 lacrado" : `${s} lacrados` : ""
  ].filter(Boolean).join(" \xB7 "),
  expPickTitle: "Mandar em expedi\xE7\xE3o",
  pickerTitle: (t, n) => `${t} \xB7 vaga ${n}`,
  pickerDetail: "Ver ficha",
  pickerRemove: "Tirar da equipe",
  pickerEmptySlot: "Vaga livre",
  pickerListTitle: "Escolha quem entra nesta vaga",
  pickerNone: "Nenhum outro her\xF3i dispon\xEDvel (os que est\xE3o em expedi\xE7\xE3o n\xE3o podem entrar).",
  pickerPower: (p) => `Poder ${p}`,
  pickerPut: "Colocar \u203A",
  pickerSwap: "Trocar \u203A",
  pickerNoTeam: "Sem equipe",
  pickerInTeam: (t) => t,
  pickerFull: "Essa equipe j\xE1 est\xE1 cheia.",
  pickerPlaced: (name, t) => `${name} entrou em ${L(t)}`,
  pickerRemoved: (name) => `${name} saiu`,
  expNoHeroes: 'Nenhum her\xF3i dispon\xEDvel. Coloque her\xF3is em "Sem" equipe na ficha deles.',
  expSent: (name, h) => `${name} partiu por ${h} h`,
  expCollected: (name) => `${name} voltou da expedi\xE7\xE3o!`,
  expBusy: "Em expedi\xE7\xE3o",
  expFull: "Todas as vagas de expedi\xE7\xE3o est\xE3o ocupadas",
  expHours: (h) => `${h} h`,
  expTeamBlocked: "Este her\xF3i est\xE1 em expedi\xE7\xE3o",
  // Desafios e álbum
  tabChallenges: "Desafios",
  tabAlbum: "\xC1lbum",
  seasonLine: (month, days) => `Temporada de ${month} \xB7 termina em ${days} dia${days === 1 ? "" : "s"}`,
  seasonBest: (s, b) => `Melhor da temporada: ${s} \xB7 Recorde: ${b}`,
  seasonPrize: (c, e, g) => `Pr\xEAmio no fim do m\xEAs: ${c} cristais, ${e} ess\xEAncia${g ? `, ${g} gaiola` : ""}`,
  seasonTitle: "Fim da temporada do Abismo!",
  seasonResult: (b) => `Voc\xEA chegou \xE0 profundidade ${b} no m\xEAs passado.`,
  colossusTitle: (n) => `Colosso da semana: ${n}`,
  colossusDesc: "Ele n\xE3o cai: cause o m\xE1ximo de dano em 2 minutos. O pr\xEAmio cresce com o dano.",
  colossusTries: (t, m) => `Tentativas hoje: ${t}/${m}`,
  colossusWeekBest: (d) => `Melhor da semana: ${d}`,
  colossusNext: (d) => `Pr\xF3xima faixa de pr\xEAmio: ${d} de dano`,
  colossusGo: "Enfrentar o Colosso",
  colossusNoTries: "Sem tentativas hoje. Volte amanh\xE3!",
  colossusLabel: (n) => `${n}`,
  colossusTimer: (team, t) => `${L(team)} \xB7 ${t}`,
  colossusDamage: (d) => `Dano: ${d}`,
  colossusEndTitle: "Fim do combate",
  colossusEnd: (d, best) => `Dano causado: ${d}
Melhor da semana: ${best}`,
  colossusNewBest: "Novo recorde da semana!",
  busyChallenge: "Termine o desafio atual primeiro",
  albumHeroes: (n, t) => `Her\xF3is ${n}/${t}`,
  albumItems: (n, t) => `Itens ${n}/${t}`,
  albumGems: (n, t) => `Gemas ${n}/${t}`,
  albumBonus: (a, g) => `B\xF4nus do \xE1lbum: +${a}% Ataque e +${g}% ouro (cada descoberta soma)`,
  recColossus: (n) => `Maior dano no Colosso: ${n}`,
  // Configurações
  settingsTitle: "Configura\xE7\xF5es",
  autosaveInfo: "O jogo salva sozinho a cada 10 segundos e quando voc\xEA sai.",
  resetButton: "Reiniciar progresso",
  resetConfirm: "Toque de novo para confirmar",
  resetDone: "Progresso reiniciado",
  account: (nick) => `Conta: ${nick} \xB7 progresso salvo na nuvem`,
  accountGuest: "Sem conta: o progresso fica s\xF3 neste aparelho.",
  accountLogin: "Entrar ou criar conta",
  accountLogout: "Sair da conta",
  accountDelete: "Excluir conta",
  accountDeleteConfirm: "Toque de novo para excluir",
  accountDeleteFail: "N\xE3o foi poss\xEDvel excluir agora. Verifique a internet.",
  testTitle: "Testar fase (c\xF3pia do seu jogo, o progresso real fica guardado)",
  testBoss: "Chefe",
  testBossExit: "Sair do teste e voltar ao meu jogo",
  testOn: (world, stage) => `Modo de teste: ${world}, fase ${stage}. Seu progresso real est\xE1 guardado (Configura\xE7\xF5es \u2192 Sair do teste).`,
  // ---------- Jornada do Mineiro ----------
  journeyTitle: "Jornada do Mineiro",
  journeyTasks: {
    stage1: "Conclua a Fase 1",
    level2: "Suba um her\xF3i ao n\xEDvel 2 (Her\xF3is \u2192 toque nele)",
    stage3: "Conclua a Fase 3",
    summon: "Invoque um her\xF3i",
    reveal: "Revele o item lacrado no Invent\xE1rio",
    equip: "Equipe um item num her\xF3i (aba Equip.)",
    level10: "Leve um her\xF3i ao n\xEDvel 10: +5% de Ataque!",
    stage6: "Conclua a Fase 6",
    tree: "Compre uma melhoria em Habilidades",
    stage10: "Conclua a Fase 10",
    expedition: "Mande um her\xF3i em expedi\xE7\xE3o (Casa)",
    boss: "Derrote o Chefe Cristal da Fase 24"
  },
  // O que o jogador fez para ganhar o prêmio (mostrado na janela da recompensa).
  journeyDidTasks: {
    stage1: "Voc\xEA concluiu a Fase 1",
    level2: "Voc\xEA subiu um her\xF3i ao n\xEDvel 2",
    stage3: "Voc\xEA concluiu a Fase 3",
    summon: "Voc\xEA invocou um her\xF3i",
    reveal: "Voc\xEA revelou um item lacrado",
    equip: "Voc\xEA equipou um item num her\xF3i",
    level10: "Voc\xEA levou um her\xF3i ao n\xEDvel 10",
    stage6: "Voc\xEA concluiu a Fase 6",
    tree: "Voc\xEA comprou uma melhoria em Habilidades",
    stage10: "Voc\xEA concluiu a Fase 10",
    expedition: "Voc\xEA mandou um her\xF3i em expedi\xE7\xE3o",
    boss: "Voc\xEA derrotou o Chefe Cristal"
  },
  journeyWhy: (task) => `TAREFA CONCLU\xCDDA
\u2713 ${task}`,
  journeyNextTip: (task) => `PR\xD3XIMA TAREFA
${task}`,
  // Fragmentos Míticos
  mythTitle: "Fragmentos M\xEDticos",
  mythForm: "Formar M\xEDtico",
  mythFormBtn: "FORMAR M\xCDTICO",
  mythHow: "Fragmentos M\xEDticos caem dos chefes no Dif\xEDcil, Muito Dif\xEDcil e Inferno (1\xAA vit\xF3ria), das faixas altas do Colosso e das profundezas do Abismo. Junte 100!",
  mythModalTitle: "Her\xF3i M\xEDtico",
  mythModalSub: (n, need) => `Voc\xEA juntou ${n}/${need} Fragmentos M\xEDticos.
Escolha a classe do seu her\xF3i M\xEDtico:`,
  mythPickClass: "Toque numa classe para escolher",
  mythFormedTitle: "M\xCDTICO FORMADO!",
  mythGot: (n) => `+${n} Fragmento${n > 1 ? "s" : ""} M\xEDtico${n > 1 ? "s" : ""}`,
  bagMyth: "Frag. M\xEDtico",
  // Janela dos Fragmentos Míticos (Bag e Heróis)
  mythWinTitle: "FRAGMENTOS M\xCDTICOS",
  mythLeft: (n) => `Faltam ${n} fragmento${n > 1 ? "s" : ""}`,
  mythReady: "Pronto! Forme seu her\xF3i M\xEDtico",
  mythRosterFull: "Equipe cheia: libere uma vaga de her\xF3i para formar o M\xEDtico",
  mythReward: "Recompensa: 1 her\xF3i M\xCDTICO da classe que voc\xEA escolher",
  mythWhere: "ONDE ENCONTRAR",
  mythTapGo: "toque em Ir",
  mythGo: "Ir \u203A",
  mythSrcBoss: "Chefes \xB7 1\xAA vit\xF3ria",
  mythSrcBossHow: (a, b, c) => `Dif\xEDcil +${a} \xB7 M. Dif\xEDcil +${b} \xB7 Inferno +${c}`,
  mythSrcBossLeft: (n, s) => `Restam ${n} chefe${n > 1 ? "s" : ""} \xB7 at\xE9 ${s} fragmentos`,
  mythSrcBossDone: "Todos os chefes vencidos \u2713",
  mythSrcBossLock: "Conclua o S\xEDtio no Normal para liberar",
  mythSrcCol: "Colosso da semana",
  mythSrcColHow: (t) => `+1 por faixa de dano a partir da ${t}\xAA`,
  mythSrcColNow: (t, left, max) => `Sua melhor faixa: ${t} \xB7 Tentativas hoje: ${left}/${max}`,
  mythSrcAbyss: "Abismo Sem Fim",
  mythSrcAbyssHow: (every, from) => `+1 a cada ${every} profund. \xB7 +1 por recorde (${from}+)`,
  mythSrcAbyssNow: (n, cap, best) => `Hoje: ${n}/${cap} \xB7 Seu recorde: ${best}`,
  mythSrcAbyssCap: (cap, best) => `Limite de hoje ${cap}/${cap} \u2713 \xB7 Recorde: ${best}`,
  mythSrcGoBoss: "Ven\xE7a o chefe (\xFAltima fase) de cada mundo",
  mythSrcGoCol: "Colosso: cause o m\xE1ximo de dano em 2 minutos",
  mythSrcGoAbyss: "Abismo: des\xE7a o mais fundo que puder",
  mythEarned: (b, c, a, f) => `J\xE1 ganhos: Chefes ${b} \xB7 Colosso ${c} \xB7 Abismo ${a}${f ? ` \xB7 M\xEDticos formados: ${f}` : ""}`,
  mythAlso: "Sorte extra: um M\xEDtico tamb\xE9m pode sair nas Gaiolas e no Altar",
  bagMythSub: "Toque para ver onde encontrar",
  journeyBar: (i, n, task) => `Jornada ${i}/${n}: ${task}`,
  journeyReady: "Tarefa conclu\xEDda! Toque para pegar o pr\xEAmio",
  journeyClaimTitle: (i, n) => `Jornada ${i}/${n} conclu\xEDda!`,
  journeyDoneTitle: "Jornada do Mineiro completa!",
  journeyDoneSub: "Agora o desafio \xE9 seu: Abismo, Colosso e os outros mundos te esperam.",
  journeyNext: (task) => `Pr\xF3xima: ${task}`,
  journeyStart: "Siga a Jornada do Mineiro na barra de baixo!",
  rewardSealed: (n) => `${n} item lacrado`,
  goalRange: (name, r, lv, k) => `Pr\xF3ximo: alcance ${r} para ${name} no n\xEDvel ${lv} (faltam ${k})`,
  goalBoss: (k) => `Pr\xF3ximo: Chefe Cristal em ${k} ${k === 1 ? "fase" : "fases"}`,
  goalBossNow: "Agora: derrote o Chefe Cristal!",
  goalAbyss: "Pr\xF3ximo: conclua o Mundo 1 para abrir o Abismo",
  unlockTitle: "Nova \xE1rea liberada!",
  unlockDesc: {
    inventory: "Invent\xE1rio: revele itens lacrados, vista seus her\xF3is e organize a bolsa.",
    forge: "Ritual: o Ferreiro fortalece itens, a Alquimista funde gemas e o Guardi\xE3o sobe a raridade.",
    skills: "Habilidades: gaste pontos na \xE1rvore e deixe toda a equipe mais forte.",
    house: "Casa: c\xE1psulas recuperam energia e expedi\xE7\xF5es trazem pr\xEAmios enquanto voc\xEA joga."
  },
  // ---------- Clã (prévia até o modo online) ----------
  clanTitle: "Cl\xE3",
  clanSoon: "O Cl\xE3 abre com o modo online. Por enquanto \xE9 s\xF3 uma pr\xE9via.",
  clanNotice: "Em breve: o Cl\xE3 abre com o modo online. Os dados abaixo s\xE3o um exemplo.",
  clanInfo: (lv, n, max, leader) => `N\xEDvel ${lv} \xB7 ${n}/${max} membros \xB7 l\xEDder: ${leader}`,
  clanLeague: (league, pos, total) => `${league} \xB7 ${pos}\xBA de ${total}`,
  clanBonus: (p) => `+${p}% ouro para todos`,
  clanTabs: ["Colosso", "Membros", "Ranking", "Pedidos"],
  clanWeekDamage: "Dano do cl\xE3 esta semana",
  clanEnds: (t) => `termina em ${t}`,
  clanAttacked: (n) => `${n} atacaram hoje`,
  clanNextChest: (left, reward) => `Faltam ${left} para o pr\xF3ximo ba\xFA: ${reward} para cada membro`,
  clanAllChests: "Todos os ba\xFAs da semana liberados!",
  clanYourBest: "Seu melhor dano esta semana",
  clanYourRank: (n) => `${n}\xBA no cl\xE3`,
  clanTriesToday: "Tentativas hoje",
  clanAttack: "Atacar o Colosso",
  clanTriesLeft: (n, t) => `${n} de ${t} tentativas`,
  clanTopTitle: "Quem mais causou dano",
  clanTopTries: "tentativas de hoje",
  clanYou: "Voc\xEA",
  clanRoles: { leader: "L\xEDder", vet: "Veterano", member: "Membro" },
  clanAsked: (name) => `${name} pediu ajuda`,
  clanAskWhat: (h, n, max, c) => `Expedi\xE7\xE3o de ${h} h \xB7 voc\xEA ganha ${c} cristal (${n}/${max} hoje)`,
  clanAskShort: (h, c) => `Expedi\xE7\xE3o de ${h} h \xB7 voc\xEA ganha ${c} cristal`,
  clanHelp: (m) => `Ajudar \xB7 \u2212${m} min`,
  clanMemberLine: (lv, power, seen) => `N\xEDvel ${lv} \xB7 Poder ${power} \xB7 ${seen}`,
  clanInvite: "Convidar amigo",
  clanLeave: "Sair do cl\xE3",
  clanLeaveTitle: "Sair do cl\xE3?",
  clanLeaveLines: (h) => [
    "\u2022 Seu dano desta semana continua contando para o cl\xE3.",
    "\u2022 Voc\xEA n\xE3o recebe os ba\xFAs do Colosso que ainda faltam.",
    `\u2022 S\xF3 pode entrar em outro cl\xE3 depois de ${h} h.`,
    "\u2022 Se voc\xEA for o l\xEDder, a lideran\xE7a passa para o veterano mais ativo."
  ],
  clanStay: "Ficar",
  clanLeaveConfirm: "Sair do cl\xE3",
  clanLeftPreview: "Pr\xE9via: no modo online voc\xEA sai do cl\xE3 de verdade.",
  clanRankTitle: (league, t) => `${league} \xB7 a semana termina em ${t}`,
  clanRankLine: (n) => `${n} membros`,
  clanRankFoot: "Os 5 primeiros sobem de liga e os 5 \xFAltimos descem.",
  clanHelpsToday: (n, max, c) => `Ajudas hoje: ${n}/${max} \xB7 cada ajuda d\xE1 +${c} cristal`,
  clanAskHelp: "Pedir ajuda na minha expedi\xE7\xE3o",
  // Procura e criação de clã (prévia)
  clanNoticeSearch: "Em breve: o Cl\xE3 abre com o modo online. Os cl\xE3s abaixo s\xE3o exemplos.",
  clanNoticeCreate: "Em breve: o Cl\xE3 abre com o modo online. Por enquanto \xE9 s\xF3 uma pr\xE9via.",
  clanInviteTag: "CONVITE",
  clanInviteFrom: (n) => `${n} te chamou`,
  clanInviteTo: (c, l) => `para o cl\xE3 ${c} \xB7 ${l}`,
  clanAccept: "Aceitar",
  clanRefuse: "Recusar",
  clanPreviewInside: "Pr\xE9via: \xE9 assim que fica a tela do seu cl\xE3.",
  clanSearchHint: "Buscar cl\xE3 pelo nome",
  clanFilters: { slots: "Com vaga", open: "Aberto", power: "Perto do meu poder", lang: "Portugu\xEAs" },
  clanSuggested: "Cl\xE3s sugeridos",
  clanSuggestedNote: "dano no Colosso esta semana",
  clanCardInfo: (lv, n, max, act) => `N\xEDvel ${lv} \xB7 ${n}/${max} membros \xB7 ${act}`,
  clanRuleOpen: "Aberto a todos",
  clanRuleMin: (p) => `Poder m\xEDn. ${p}`,
  clanJoin: "Entrar",
  clanAskJoin: "Pedir para entrar",
  clanFull: "Cheio",
  clanFullMsg: "Este cl\xE3 est\xE1 cheio.",
  clanWeakMsg: (p) => `Este cl\xE3 pede Poder da equipe ${p} ou mais.`,
  clanNoResults: "Nenhum cl\xE3 com esses filtros. Tente tirar algum.",
  clanCreateMine: "Criar meu cl\xE3",
  clanCreateCost: (c) => `${c} cristais`,
  clanMore: "Mais cl\xE3s \u203A",
  clanCreateTitle: "Criar cl\xE3",
  clanBack: "Voltar",
  clanNameLabel: "Nome do cl\xE3",
  clanNamePrompt: "Nome do cl\xE3 (at\xE9 18 letras):",
  clanNameDefault: "Meu Cl\xE3",
  clanSeenRanking: "Assim aparece no ranking:",
  clanSeenField: "no campo",
  clanEmblemTitle: "Emblema \xB7 toque nos quadrados para pintar",
  clanTools: { brush: "Pincel", fill: "Balde", eraser: "Borracha", mirror: "Espelhar", undo: "Desfazer", clear: "Limpar" },
  clanCurrentColor: "cor atual",
  clanEmptyColor: "\u2715 = vazio\n(fica a cor\ndo fundo)",
  clanModels: "Come\xE7ar de um modelo",
  clanRules: { open: "Aberto a todos", approval: "Com aprova\xE7\xE3o", invite: "S\xF3 convite" },
  clanMinPower: "Poder m\xEDn.",
  clanLang: "Idioma",
  clanLangs: { pt: "Portugu\xEAs \u25BE", en: "English \u25BE", es: "Espa\xF1ol \u25BE" },
  clanCreate: "Criar cl\xE3",
  clanDraftSaved: "Rascunho do cl\xE3 guardado. Ele ser\xE1 criado quando o modo online chegar.",
  // ☰ Mais
  moreTitle: "Mais",
  moreGoals: "Metas",
  morePass: "Passe de Temporada",
  morePremium: "Passe do Minerador",
  moreRecords: "Recordes",
  moreFullscreen: "Tela cheia",
  moreFriends: "Amigos",
  moreEvents: "Eventos",
  moreShop: "Loja",
  moreRanking: "Ranking",
  rankTitle: "Ranking",
  rankHead: "Temporada Beta \xB7 os melhores exploradores",
  rankStages: "Fases",
  rankBoards: { stages: "Fases", power: "Poder", abyss: "Abismo", level: "N\xEDvel", colossus: "Colosso", time: "Tempo" },
  rankAbyssN: (n) => `Prof. ${n}`,
  rankLevelN: (n) => `N\xEDvel ${n}`,
  rankMeBoard: (pos, nick, val) => `Voc\xEA: ${pos}\xBA lugar \xB7 ${nick} \xB7 ${val}`,
  profPos: (pos, board) => `${pos}\xBA lugar em ${board}`,
  profTeam: "Equipe principal \xB7 toque num her\xF3i",
  profBack: "\u2039 Equipe",
  profHeroLine: (lvl, pw) => `N\xEDvel ${lvl} \xB7 Poder ${pw}`,
  profLevel: (lvl, aw) => `N\xEDvel ${lvl}${aw ? ` \xB7 Despertar ${aw}` : ""}`,
  profPower: (pw) => `Poder ${pw}`,
  profLevelShort: (lvl) => `N\xEDvel ${lvl}`,
  profNoItem: "Toque num item para ver os atributos",
  profNoTeam: "Este jogador ainda n\xE3o mostrou a equipe.",
  profSet: (name) => `Conjunto ${name}`,
  rankStagesN: (n) => `${n} ${n === 1 ? "fase" : "fases"}`,
  rankPower: "Poder",
  rankMe: (pos, nick, st) => `Voc\xEA: ${pos}\xBA lugar \xB7 ${nick} \xB7 ${st} fases`,
  rankGuest: "Entre com uma conta para aparecer no ranking e ver os outros jogadores do beta.",
  rankLoading: "Carregando ranking\u2026",
  rankEmpty: "Ainda n\xE3o h\xE1 jogadores no ranking.",
  rankError: "N\xE3o foi poss\xEDvel carregar o ranking. Verifique a internet.",
  moreSoon: "Chega com o modo online.",
  moreSoonTag: "Em breve",
  moreSub: {
    ranking: "Beta online",
    map: "mundos e fases",
    clan: "Colosso em grupo",
    goals: "miss\xF5es e desafios",
    pass: (n) => `n\xEDvel ${n}`,
    premiumOn: (d) => `ativo \xB7 ${d} ${d === 1 ? "dia" : "dias"}`,
    premiumOff: "vantagens",
    records: "seus n\xFAmeros",
    settings: "som e progresso",
    fsOn: "entrar",
    fsOff: "sair"
  }
};

// src/systems/Gems.js
var G = BALANCE.gems;
function gemValue(type, lvl) {
  const attr = GEMS[type].attr;
  return Math.round(G.base[attr] * Math.pow(G.growth, lvl - 1) * 100) / 100;
}
function gemCount(key) {
  return economy.gems[key] || 0;
}
function dropGemLevel() {
  if (economy.mode === "endless") return Math.min(G.maxLevel, 1 + Math.floor(economy.endlessDepth / 15));
  return Math.min(G.maxLevel, 1 + Math.floor(economy.globalIndex() / G.levelPerStages) + economy.difficulty);
}
function addGem(type, lvl, n = 1) {
  const k = gemKey(type, lvl);
  economy.gems[k] = (economy.gems[k] || 0) + n;
  economy.registerAlbum?.("g", type);
  economy.emit("gems");
}
function addRandomGem(lvl = dropGemLevel()) {
  const type = GEM_IDS[Math.floor(Math.random() * GEM_IDS.length)];
  addGem(type, lvl);
  return gemKey(type, lvl);
}
function mergeCost(lvl) {
  return Math.round(G.mergeGold * Math.pow(G.mergeGoldGrowth, lvl - 1));
}
function mergeMineral(lvl) {
  const world = Math.min(economy.minerals.length - 1, Math.floor((lvl - 1) / G.mineralTierLevels));
  return { world, n: Math.round(G.mergeMineralBase * Math.pow(G.mergeMineralGrowth, lvl - 1)) };
}
function mergeBlock(key) {
  const g = parseGem(key);
  if (!g) return "count";
  if (g.lvl >= G.maxLevel) return "max";
  if (gemCount(key) < G.mergeCount) return "count";
  if (economy.gold < mergeCost(g.lvl)) return "gold";
  const m = mergeMineral(g.lvl);
  if (economy.minerals[m.world] < m.n) return "mineral";
  return null;
}
function canMerge(key) {
  return mergeBlock(key) === null;
}
function mergeGem(key) {
  if (!canMerge(key)) return null;
  const g = parseGem(key);
  economy.spendGold(mergeCost(g.lvl));
  const m = mergeMineral(g.lvl);
  economy.minerals[m.world] -= m.n;
  economy.emit("currency");
  economy.gems[key] -= G.mergeCount;
  if (economy.gems[key] <= 0) delete economy.gems[key];
  addGem(g.type, g.lvl + 1);
  return gemKey(g.type, g.lvl + 1);
}
function mergeAll(key) {
  let n = 0;
  while (canMerge(key) && n < 1e3) {
    mergeGem(key);
    n += 1;
  }
  return n;
}
function gemStacks() {
  return Object.entries(economy.gems).filter(([, n]) => n > 0).map(([key, n]) => ({ key, n, ...parseGem(key) })).filter((g) => g.type).sort((a, b) => b.lvl - a.lvl || GEM_IDS.indexOf(a.type) - GEM_IDS.indexOf(b.type));
}
function socketsOpen(hero) {
  return G.sockets.filter((lv) => hero.level >= lv).length;
}
function socketGem(hero, i, key) {
  if (i >= socketsOpen(hero) || gemCount(key) <= 0) return false;
  unsocketGem(hero, i, false);
  economy.gems[key] -= 1;
  if (economy.gems[key] <= 0) delete economy.gems[key];
  hero.gems[i] = key;
  economy.emit("gems");
  economy.emit("roster");
  return true;
}
function unsocketGem(hero, i, emit = true) {
  const key = hero.gems?.[i];
  if (!key) return;
  economy.gems[key] = (economy.gems[key] || 0) + 1;
  hero.gems[i] = null;
  if (emit) {
    economy.emit("gems");
    economy.emit("roster");
  }
}
function heroGemFlat(hero) {
  const flat = {};
  for (const key of hero.gems || []) {
    const g = key && parseGem(key);
    if (!g) continue;
    const attr = GEMS[g.type].attr;
    flat[attr] = (flat[attr] || 0) + gemValue(g.type, g.lvl);
  }
  return flat;
}

// src/systems/Bonus.js
function extraBonus(hero) {
  const t = treeStatBonus(economy.treeRanks);
  const flat = { ...t.flat };
  for (const [a, v] of Object.entries(heroGemFlat(hero))) flat[a] = (flat[a] || 0) + v;
  const pct2 = { ...t.pct };
  const album = economy.albumAttackPct ? economy.albumAttackPct() : 0;
  if (album) pct2.attack = (pct2.attack || 0) + album;
  return { flat, pct: pct2 };
}

// src/systems/Roster.js
function statsOf(hero) {
  return computeStats(hero, economy.powerLevel, economy.gearOf(hero), extraBonus(hero));
}
function levelUp(hero) {
  const cost = levelCost(hero);
  if (cost === null || !economy.spendGold(cost)) return false;
  const before = computeStats(hero).maxEnergy;
  hero.level += 1;
  economy.bump("levelUps");
  hero.energy += computeStats(hero).maxEnergy - before;
  if (hero.autoPoints) autoAllocate(hero, false);
  economy.emit("roster");
  return true;
}
function autoAllocate(hero, emit = true) {
  const ids = BALANCE.attributes.ids;
  const caps = BALANCE.attributes.caps;
  const before = computeStats(hero).maxEnergy;
  let n = 0;
  const capped = /* @__PURE__ */ new Set();
  while (pointsAvailable(hero) > 0 && capped.size < ids.length) {
    let best = null;
    for (const id of ids) {
      if (capped.has(id)) continue;
      if (best === null || (hero.alloc[id] || 0) < (hero.alloc[best] || 0)) best = id;
    }
    if (caps[best] !== void 0 && statsOf(hero)[best] >= caps[best]) {
      capped.add(best);
      continue;
    }
    hero.alloc[best] = (hero.alloc[best] || 0) + 1;
    n++;
  }
  if (n) {
    hero.energy += computeStats(hero).maxEnergy - before;
    if (emit) economy.emit("roster");
  }
  return n;
}
function setAutoPoints(hero, on) {
  hero.autoPoints = !!on;
  const n = on ? autoAllocate(hero, false) : 0;
  economy.emit("roster");
  return n;
}
function fusionCandidates(hero, onField = /* @__PURE__ */ new Set()) {
  return economy.heroes.filter((h) => h.uid !== hero.uid && h.rarity === hero.rarity && h.role === hero.role && !onField.has(h.uid) && !h.locked && !economy.onExpedition(h.uid)).sort((a, b) => a.level - b.level || a.stars - b.stars);
}
function canFuse(hero, onField) {
  return hero.stars < BALANCE.stars.max && fusionCandidates(hero, onField).length > 0;
}
function fuse(hero, onField) {
  if (!canFuse(hero, onField)) return null;
  const food = fusionCandidates(hero, onField)[0];
  economy.removeHero(food.uid);
  hero.stars += 1;
  economy.emit("roster");
  economy.emit("teams");
  economy.emit("items");
  economy.emit("gems");
  return food;
}
function assignTeam(hero, team) {
  if (team === 1 || team === 2) return setFormation(hero, team, true);
  if (team === hero.team) return true;
  if (team !== null && economy.onExpedition(hero.uid)) return false;
  if (team !== null && economy.teamMembers(0).length >= economy.teamSlots) return false;
  hero.team = team;
  economy.emit("roster");
  economy.emit("teams");
  return true;
}
function setFormation(hero, t, on) {
  const list = economy.formations[t];
  const has = list.includes(hero.uid);
  if (on === has) return true;
  if (on) {
    if (!economy.teamUnlocked(t) || economy.onExpedition(hero.uid) || list.length >= economy.teamSlots) return false;
    list.push(hero.uid);
  } else list.splice(list.indexOf(hero.uid), 1);
  economy.emit("roster");
  economy.emit("teams");
  return true;
}
function placeInTeam(hero, team, replace = null) {
  if (!hero || economy.onExpedition(hero.uid) || !economy.teamUnlocked(team)) return false;
  if (replace && replace.uid === hero.uid) return true;
  if (team === 1 || team === 2) {
    const list = economy.formations[team];
    const a = replace ? list.indexOf(replace.uid) : -1;
    const b = list.indexOf(hero.uid);
    if (a >= 0) {
      if (b >= 0) list[b] = replace.uid;
      list[a] = hero.uid;
    } else if (b < 0) {
      if (list.length >= economy.teamSlots) return false;
      list.push(hero.uid);
    }
    economy.emit("roster");
    economy.emit("teams");
    return true;
  }
  if (replace) {
    const from = hero.team;
    const a = economy.heroes.indexOf(replace);
    const b = economy.heroes.indexOf(hero);
    if (a >= 0 && b >= 0) {
      economy.heroes[a] = hero;
      economy.heroes[b] = replace;
    }
    hero.team = team;
    replace.team = from === team ? team : from;
  } else {
    if (hero.team === team) return true;
    if (economy.teamMembers(team).length >= economy.teamSlots) return false;
    hero.team = team;
  }
  economy.emit("roster");
  economy.emit("teams");
  return true;
}
function teamLetter(team) {
  return team === 0 ? "\u2605" : "\u2013";
}
function allocate(hero, attr) {
  if (pointsAvailable(hero) <= 0) return false;
  const cap = BALANCE.attributes.caps[attr];
  if (cap !== void 0 && statsOf(hero)[attr] >= cap) return false;
  const before = computeStats(hero).maxEnergy;
  hero.alloc[attr] = (hero.alloc[attr] || 0) + 1;
  if (attr === "energy") hero.energy += computeStats(hero).maxEnergy - before;
  economy.emit("roster");
  return true;
}
function resetPoints(hero) {
  if (pointsSpent(hero) === 0) return false;
  if (!economy.spendGold(resetCost(hero))) return false;
  hero.alloc = emptyAlloc();
  hero.autoPoints = false;
  hero.energy = Math.min(hero.energy, computeStats(hero).maxEnergy);
  economy.emit("roster");
  return true;
}
function canAwaken(hero) {
  if (!canAwakenLevel(hero)) return false;
  const c = awakenCost(hero);
  return economy.gold >= c.gold && economy.essence >= c.essence;
}
function awaken(hero) {
  if (!canAwaken(hero)) return false;
  const c = awakenCost(hero);
  economy.spendGold(c.gold);
  economy.essence -= c.essence;
  hero.awaken = (hero.awaken || 0) + 1;
  economy.emit("currency");
  economy.emit("roster");
  return true;
}
function upgradeAbility(hero, index) {
  const a = hero.abilities?.[index];
  if (!a || a.lvl >= BALANCE.attributes.abilityMax || abilityPointsAvailable(hero) <= 0) return false;
  a.lvl += 1;
  economy.emit("roster");
  return true;
}
function abilityResetCost(hero) {
  return BALANCE.attributes.abilityResetCost * ((hero.awaken || 0) + 1);
}
function resetAbilities(hero) {
  if (!hero.abilities.some((a) => a.lvl > 1)) return false;
  if (!economy.spendGold(abilityResetCost(hero))) return false;
  hero.abilities.forEach((a) => {
    a.lvl = 1;
  });
  economy.emit("roster");
  return true;
}
function canRelease(hero, onField = /* @__PURE__ */ new Set()) {
  return economy.heroes.length > 3 && !onField.has(hero.uid) && !hero.locked && !economy.onExpedition(hero.uid);
}
function releaseHero(hero, onField) {
  if (!canRelease(hero, onField)) return 0;
  const ess = Math.round(releaseEssence(hero) * (1 + economy.treeSum("essencePct")));
  economy.removeHero(hero.uid);
  economy.addEssence(ess);
  economy.emit("gems");
  economy.emit("roster");
  economy.emit("teams");
  economy.emit("items");
  return ess;
}
function toggleHeroLock(hero) {
  hero.locked = !hero.locked;
  economy.emit("roster");
  return hero.locked;
}

// src/systems/Sfx.js
var ctx = null;
var muted = false;
var last = {};
function tone(freq, dur, type = "square", vol = 0.08, slideTo = null, delay = 0) {
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}
function noise(dur, vol = 0.12) {
  const n = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = ctx.createBufferSource();
  const g = ctx.createGain();
  g.gain.value = vol;
  src.buffer = buf;
  src.connect(g).connect(ctx.destination);
  src.start();
}
var SOUNDS = {
  boom: () => {
    noise(0.16, 0.1);
    tone(90, 0.18, "sine", 0.16, 40);
  },
  crit: () => {
    noise(0.22, 0.14);
    tone(120, 0.25, "sine", 0.2, 40);
    tone(700, 0.15, "square", 0.05, 220);
  },
  coin: () => tone(1050, 0.06, "square", 0.03, 1500),
  click: () => tone(520, 0.04, "square", 0.04),
  clear: () => {
    tone(523, 0.12, "square", 0.06);
    tone(659, 0.12, "square", 0.06, null, 0.1);
    tone(784, 0.2, "square", 0.06, null, 0.2);
  },
  reward: () => {
    tone(659, 0.1, "triangle", 0.1);
    tone(880, 0.1, "triangle", 0.1, null, 0.09);
    tone(1175, 0.22, "triangle", 0.1, null, 0.18);
  },
  fail: () => tone(200, 0.3, "sawtooth", 0.07, 70),
  boss: () => {
    noise(0.4, 0.12);
    tone(110, 0.5, "sawtooth", 0.08, 55);
    tone(82, 0.6, "square", 0.06, 41, 0.25);
  },
  fanfare: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 0.35 : 0.12, "square", 0.06, null, i * 0.11));
  },
  perfect: () => {
    [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.14, "triangle", 0.09, null, i * 0.07));
  },
  level: () => {
    tone(523, 0.08, "square", 0.05);
    tone(784, 0.08, "square", 0.05, null, 0.07);
    tone(1047, 0.18, "triangle", 0.08, null, 0.14);
  }
};
var GAP_MS = { boom: 60, crit: 60, coin: 70 };
var Sfx = {
  setMuted(v) {
    muted = !!v;
  },
  // Chamar dentro de um toque: navegadores só liberam áudio depois de um gesto.
  unlock() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx && AC) ctx = new AC();
      if (ctx && ctx.state === "suspended") ctx.resume();
    } catch (e) {
      ctx = null;
    }
  },
  play(name) {
    if (muted || !ctx || ctx.state !== "running" || !SOUNDS[name]) return;
    const now = performance.now();
    if (now - (last[name] || 0) < (GAP_MS[name] || 30)) return;
    last[name] = now;
    try {
      SOUNDS[name]();
    } catch (e) {
    }
  }
};

// src/ui/skin.js
var S = 2;
var PLAIN = { size: 24, cut: 9 };
var THIN = { size: 12, cut: 4 };
var THIN_MAX = 26;
var ORNATE = { size: 64, cut: 28 };
var ORNATE_MIN_W = 140;
var ORNATE_MIN_H = 70;
var rgb = (c) => [c >> 16 & 255, c >> 8 & 255, c & 255];
var lit = ([r, g, b], t) => [r + (255 - r) * t, g + (255 - g) * t, b + (235 - b) * t];
var drk = ([r, g, b], t) => [r * (1 - t), g * (1 - t), b * (1 - t * 0.7)];
var css = ([r, g, b], a = 1) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${a})`;
var INK = [14, 7, 22];
var GOLD_LIGHT = [255, 242, 176];
var GOLD = [224, 168, 48];
var GOLD_DARK = [138, 90, 16];
var luminance = (c) => {
  const [r, g, b] = rgb(c);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};
function rr(ctx2, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx2.beginPath();
  ctx2.moveTo(x + r, y);
  ctx2.lineTo(x + w - r, y);
  ctx2.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx2.lineTo(x + w, y + h - r);
  ctx2.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx2.lineTo(x + r, y + h);
  ctx2.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx2.lineTo(x, y + r);
  ctx2.quadraticCurveTo(x, y, x + r, y);
  ctx2.closePath();
}
function vgrad(ctx2, y0, y1, stops) {
  const g = ctx2.createLinearGradient(0, y0, 0, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}
function arabesque(ctx2, u) {
  const g = ctx2.createLinearGradient(0, 0, 22 * u, 22 * u);
  g.addColorStop(0, css(GOLD_LIGHT));
  g.addColorStop(0.5, css(GOLD));
  g.addColorStop(1, css(GOLD_DARK));
  ctx2.strokeStyle = g;
  ctx2.fillStyle = g;
  ctx2.lineCap = "round";
  ctx2.lineWidth = 1.6 * u;
  ctx2.beginPath();
  ctx2.moveTo(2 * u, 22 * u);
  ctx2.lineTo(2 * u, 7 * u);
  ctx2.quadraticCurveTo(2 * u, 2 * u, 7 * u, 2 * u);
  ctx2.lineTo(22 * u, 2 * u);
  ctx2.stroke();
  ctx2.lineWidth = 1.1 * u;
  ctx2.beginPath();
  ctx2.moveTo(5.5 * u, 17 * u);
  ctx2.quadraticCurveTo(5.5 * u, 5.5 * u, 17 * u, 5.5 * u);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.moveTo(10 * u, 2.6 * u);
  ctx2.quadraticCurveTo(12.5 * u, 7 * u, 16.5 * u, 4 * u);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.moveTo(2.6 * u, 10 * u);
  ctx2.quadraticCurveTo(7 * u, 12.5 * u, 4 * u, 16.5 * u);
  ctx2.stroke();
  ctx2.beginPath();
  ctx2.moveTo(6 * u, 3 * u);
  ctx2.lineTo(8.5 * u, 5.5 * u);
  ctx2.lineTo(6 * u, 8 * u);
  ctx2.lineTo(3.5 * u, 5.5 * u);
  ctx2.closePath();
  ctx2.fill();
  ctx2.beginPath();
  ctx2.arc(19.5 * u, 2 * u, 1.1 * u, 0, Math.PI * 2);
  ctx2.fill();
  ctx2.beginPath();
  ctx2.arc(2 * u, 19.5 * u, 1.1 * u, 0, Math.PI * 2);
  ctx2.fill();
}
function paintCard(ctx2, w, h, o, u, ornate, thin) {
  const fill = o.fill == null ? null : rgb(o.fill);
  const st = o.stroke == null ? null : rgb(o.stroke);
  const r = 5 * u;
  if (thin) {
    const r2 = 3 * u;
    if (fill && o.fa > 0) {
      ctx2.globalAlpha = o.fa;
      rr(ctx2, 0, 0, w, h, r2);
      ctx2.fillStyle = vgrad(ctx2, 0, h, [[0, css(drk(fill, 0.2))], [1, css(lit(fill, 0.06))]]);
      ctx2.fill();
    }
    if (st) {
      ctx2.globalAlpha = o.sa;
      rr(ctx2, 0.6 * u, 0.6 * u, w - 1.2 * u, h - 1.2 * u, r2);
      ctx2.strokeStyle = css(st);
      ctx2.lineWidth = 1.2 * u;
      ctx2.stroke();
    }
    ctx2.globalAlpha = 1;
    return;
  }
  if (st) {
    const bw = (o.sw >= 5 ? 2.6 : o.sw >= 4 ? 2.2 : 1.8) * u;
    ctx2.globalAlpha = o.sa;
    rr(ctx2, 1.7 * u, 1.7 * u, w - 3.4 * u, h - 3.4 * u, r + 0.5 * u);
    ctx2.strokeStyle = css(INK, 0.95);
    ctx2.lineWidth = 2.6 * u;
    ctx2.stroke();
    rr(ctx2, 0.5 * u, 0.5 * u, w - u, h - u, r + u);
    ctx2.strokeStyle = css(lit(st, 0.25), 0.55);
    ctx2.lineWidth = 0.9 * u;
    ctx2.stroke();
    const inset = 3 * u;
    if (fill && o.fa > 0) {
      ctx2.globalAlpha = o.fa;
      rr(ctx2, inset, inset, w - 2 * inset, h - 2 * inset, r);
      ctx2.fillStyle = vgrad(ctx2, inset, h - inset, [[0, css(lit(fill, 0.1))], [0.45, css(fill)], [1, css(drk(fill, 0.28))]]);
      ctx2.fill();
      ctx2.globalAlpha = o.fa * 0.5;
      ctx2.fillStyle = "rgba(255,240,210,0.07)";
      rr(ctx2, inset + bw, inset + bw, w - 2 * (inset + bw), Math.min(h * 0.45, 40 * u), r * 0.7);
      ctx2.fill();
    }
    ctx2.globalAlpha = o.sa;
    rr(ctx2, inset + bw / 2, inset + bw / 2, w - 2 * inset - bw, h - 2 * inset - bw, r);
    ctx2.strokeStyle = vgrad(ctx2, inset, h - inset, [[0, css(lit(st, 0.4))], [0.5, css(st)], [1, css(drk(st, 0.35))]]);
    ctx2.lineWidth = bw;
    ctx2.stroke();
    if (ornate) {
      ctx2.globalAlpha = o.sa;
      ctx2.save();
      ctx2.translate(inset - 0.5 * u, inset - 0.5 * u);
      arabesque(ctx2, u);
      ctx2.restore();
      ctx2.save();
      ctx2.translate(w - inset + 0.5 * u, h - inset + 0.5 * u);
      ctx2.rotate(Math.PI);
      arabesque(ctx2, u);
      ctx2.restore();
    }
  } else if (fill && o.fa > 0) {
    ctx2.globalAlpha = o.fa;
    rr(ctx2, 0, 0, w, h, r);
    ctx2.fillStyle = vgrad(ctx2, 0, h, [[0, css(lit(fill, 0.08))], [0.5, css(fill)], [1, css(drk(fill, 0.22))]]);
    ctx2.fill();
  }
  ctx2.globalAlpha = 1;
}
function paintButton(ctx2, w, h, o, u) {
  const face = rgb(o.color);
  const bd = rgb(o.border);
  const r = 8 * u, lip = 3.5 * u, pad = 2.2 * u;
  rr(ctx2, 0.5 * u, 0.5 * u, w - u, h - u, r + u);
  ctx2.fillStyle = css(INK);
  ctx2.fill();
  ctx2.strokeStyle = css(GOLD, o.disabled ? 0.25 : 0.55);
  ctx2.lineWidth = 0.9 * u;
  ctx2.stroke();
  rr(ctx2, pad, pad + lip * 0.4, w - 2 * pad, h - 2 * pad - lip * 0.4, r);
  ctx2.fillStyle = css(drk(face, 0.6));
  ctx2.fill();
  const fh = h - 2 * pad - lip;
  rr(ctx2, pad, pad, w - 2 * pad, fh, r);
  ctx2.fillStyle = vgrad(ctx2, pad, pad + fh, [[0, css(lit(face, 0.45))], [0.42, css(face)], [0.58, css(drk(face, 0.12))], [1, css(drk(face, 0.28))]]);
  ctx2.fill();
  ctx2.strokeStyle = css(bd);
  ctx2.lineWidth = 1.4 * u;
  ctx2.stroke();
  rr(ctx2, pad + 3 * u, pad + 1.6 * u, w - 2 * pad - 6 * u, fh * 0.38, r * 0.6);
  ctx2.fillStyle = `rgba(255,255,255,${o.disabled ? 0.05 : 0.2})`;
  ctx2.fill();
}
function canvasTex(scene, key, tw, th, paint) {
  if (scene.textures.exists(key)) return key;
  const cv = document.createElement("canvas");
  cv.width = Math.max(2, Math.round(tw));
  cv.height = Math.max(2, Math.round(th));
  paint(cv.getContext("2d"), cv.width, cv.height);
  scene.textures.addCanvas(key, cv).setFilter(Phaser.Textures.FilterMode.LINEAR);
  return key;
}
var styleKey = (o) => `${o.fill ?? "n"}_${(o.fa ?? 1).toFixed(2)}_${o.stroke ?? "n"}_${o.sw || 0}_${(o.sa ?? 1).toFixed(2)}`;
var cutFor = (T2, w, h) => Math.max(1, Math.min(T2.cut, Math.floor(Math.min(w, h) / 2)));
var isOrnate = (o, w, h) => o.stroke != null && o.ornate !== false && w >= ORNATE_MIN_W && h >= ORNATE_MIN_H;
function kindOf(o, w, h) {
  if (Math.min(w, h) < THIN_MAX) return "t";
  return isOrnate(o, w, h) ? "o" : "p";
}
var KIND = { t: THIN, p: PLAIN, o: ORNATE };
function cardTex(scene, o, kind) {
  const T2 = KIND[kind];
  const key = `skn_${kind}_${styleKey(o)}`;
  return canvasTex(scene, key, T2.size * S, T2.size * S, (ctx2, w, h) => paintCard(ctx2, w, h, o, S, kind === "o", kind === "t"));
}
var BTN = { w: 48, h: 40, cutX: 12, top: 12, bottom: 14 };
function buttonTex(scene, color, border, disabled) {
  const key = `skb_${color}_${border}_${disabled ? 1 : 0}`;
  return canvasTex(scene, key, BTN.w * S, BTN.h * S, (ctx2, w, h) => paintButton(ctx2, w, h, { color, border, disabled }, S));
}
var nineOK = (scene) => scene.sys.game.renderer.type === Phaser.WEBGL && Phaser.GameObjects.NineSlice;
var LogicalNine = class extends Phaser.GameObjects.NineSlice {
  constructor(scene, x, y, key, w, h, cut) {
    super(scene, x, y, key, null, w * S, h * S, cut.l * S, cut.r * S, cut.t * S, cut.b * S);
    this.setScale(1 / S);
  }
  setLogicalSize(w, h) {
    this.setSize(w * S, h * S);
    return this;
  }
};
var SkinNine = class extends LogicalNine {
  constructor(scene, x, y, w, h, fill, alpha = 1, opts = {}) {
    const o = { fill, fa: fill == null ? 0 : alpha, stroke: null, sw: 0, sa: 1, ornate: opts.ornate };
    const kind = kindOf(o, w, h);
    const key = cardTex(scene, o, kind);
    const c = cutFor(KIND[kind], w, h);
    super(scene, x, y, key, w, h, { l: c, r: c, t: c, b: c });
    this.o = o;
    this.boxW = w;
    this.boxH = h;
    this.kind = kind;
    this.cut = c;
    scene.add.existing(this);
  }
  redraw() {
    const kind = kindOf(this.o, this.boxW, this.boxH);
    const key = cardTex(this.scene, this.o, kind);
    const c = cutFor(KIND[kind], this.boxW, this.boxH);
    if (this.texture.key !== key || kind !== this.kind || c !== this.cut) {
      this.kind = kind;
      this.cut = c;
      this.setTexture(key);
      this.setSlices(this.boxW * S, this.boxH * S, c * S, c * S, c * S, c * S);
    }
    return this;
  }
  setStrokeStyle(sw = 1, color = 16777215, alpha = 1) {
    this.o.stroke = sw > 0 ? color : null;
    this.o.sw = sw;
    this.o.sa = alpha;
    return this.redraw();
  }
  setFillStyle(color, alpha = 1) {
    this.o.fill = color ?? null;
    this.o.fa = color == null ? 0 : alpha;
    return this.redraw();
  }
  resize(w, h) {
    this.boxW = w;
    this.boxH = h;
    this.cut = -1;
    this.setLogicalSize(w, h);
    this.redraw();
    if (this.input?.hitArea) this.input.hitArea.setSize(this.width, this.height);
    return this;
  }
  get fillColor() {
    return this.o.fill;
  }
  get strokeColor() {
    return this.o.stroke;
  }
};
var SkinImage = class extends Phaser.GameObjects.Image {
  constructor(scene, x, y, w, h, fill, alpha = 1, opts = {}) {
    super(scene, x, y, "__DEFAULT");
    this.boxW = w;
    this.boxH = h;
    this.o = { fill, fa: fill == null ? 0 : alpha, stroke: null, sw: 0, sa: 1, ornate: opts.ornate };
    this.redraw();
    scene.add.existing(this);
  }
  redraw() {
    const kind = kindOf(this.o, this.boxW, this.boxH);
    const tw = Math.max(4, Math.round(this.boxW)), th = Math.max(4, Math.round(this.boxH));
    const key = canvasTex(this.scene, `ski_${tw}x${th}_${kind}_${styleKey(this.o)}`, tw, th, (ctx2, w, h) => paintCard(ctx2, w, h, this.o, 1, kind === "o", kind === "t"));
    if (this.texture.key !== key) {
      this.setTexture(key);
      if (this.input?.hitArea) this.input.hitArea.setSize(this.frame.width, this.frame.height);
    }
    this.setDisplaySize(this.boxW, this.boxH);
    return this;
  }
  setStrokeStyle(sw = 1, color = 16777215, alpha = 1) {
    this.o.stroke = sw > 0 ? color : null;
    this.o.sw = sw;
    this.o.sa = alpha;
    return this.redraw();
  }
  setFillStyle(color, alpha = 1) {
    this.o.fill = color ?? null;
    this.o.fa = color == null ? 0 : alpha;
    return this.redraw();
  }
  resize(w, h) {
    this.boxW = w;
    this.boxH = h;
    return this.redraw();
  }
  get fillColor() {
    return this.o.fill;
  }
  get strokeColor() {
    return this.o.stroke;
  }
};
function frame(scene, x, y, w, h, fill, alpha = 1, opts) {
  return nineOK(scene) ? new SkinNine(scene, x, y, w, h, fill, alpha, opts) : new SkinImage(scene, x, y, w, h, fill, alpha, opts);
}
function buttonFace(scene, w, h, color, border, disabled = false) {
  const key = buttonTex(scene, color, border, disabled);
  if (nineOK(scene)) return new LogicalNine(scene, 0, 0, key, w, h, { l: BTN.cutX, r: BTN.cutX, t: BTN.top, b: BTN.bottom });
  return scene.add.image(0, 0, key).setDisplaySize(w, h);
}
function setButtonFace(img, color, border, disabled = false) {
  const key = buttonTex(img.scene, color, border, disabled);
  if (img.texture.key === key) return img;
  img.setTexture(key);
  if (img.setSlices) img.setSlices(img.width, img.height, BTN.cutX * S, BTN.cutX * S, BTN.top * S, BTN.bottom * S);
  return img;
}
function ironBand(scene, x, y, w, h, fill = COL.panelDark) {
  return frame(scene, x, y, w, h, fill, 1, { ornate: false }).setOrigin(0).setStrokeStyle(4, COL.border);
}
function goldBandKey(scene) {
  return canvasTex(scene, "sk_goldband", 256, 8, (ctx2, w, h) => {
    const g = ctx2.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "rgba(200,150,42,0)");
    g.addColorStop(0.15, "rgba(200,150,42,1)");
    g.addColorStop(0.5, "rgba(255,240,168,1)");
    g.addColorStop(0.85, "rgba(200,150,42,1)");
    g.addColorStop(1, "rgba(200,150,42,0)");
    ctx2.fillStyle = g;
    ctx2.fillRect(0, 2, w, 4);
    ctx2.fillStyle = "rgba(255,200,80,0.25)";
    ctx2.fillRect(0, 0, w, 8);
  });
}
function royalGlowKey(scene) {
  return canvasTex(scene, "sk_royalglow", 256, 128, (ctx2, w, h) => {
    const g = ctx2.createRadialGradient(w / 2, 0, 4, w / 2, 0, w * 0.6);
    g.addColorStop(0, "rgba(120,50,170,0.55)");
    g.addColorStop(1, "rgba(120,50,170,0)");
    ctx2.fillStyle = g;
    ctx2.fillRect(0, 0, w, h);
  });
}

// src/ui/Button.js
var Button = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y, w, h, label, onClick, opts = {}) {
    super(scene, x, y);
    this.color = opts.color ?? COL.btn;
    this.borderColor = opts.border ?? COL.btnBorder;
    this.enabled = true;
    this.onClick = onClick;
    this.onDisabledClick = opts.onDisabledClick;
    this.w = w;
    this.h = h;
    this.bg = buttonFace(scene, w, h, this.color, this.borderColor);
    this.label = scene.add.text(0, 0, label, {
      fontFamily: FONT,
      fontStyle: "bold",
      fontSize: fs(opts.fontSize || 26),
      color: TXT.main,
      align: "center",
      wordWrap: { width: w - 24 }
    }).setOrigin(0.5, 0.6);
    this.add([this.bg, this.label]);
    this.paintLabel();
    this.bg.setInteractive({ useHandCursor: true });
    this.bg.on("pointerdown", () => this.setScale(0.96));
    this.bg.on("pointerout", () => this.setScale(1));
    this.bg.on("pointerup", () => {
      this.setScale(1);
      if (this.enabled) {
        Sfx.play("click");
        this.onClick?.();
      } else this.onDisabledClick?.();
    });
    scene.add.existing(this);
  }
  // Cor do texto conforme o fundo do botão.
  paintLabel() {
    const state = `${this.enabled}_${this.color}`;
    if (state === this.labelState) return;
    this.labelState = state;
    if (!this.enabled) {
      this.label.setColor(TXT.dim).setShadow(0, 2, "rgba(0,0,0,0.6)", 0).setAlpha(0.8);
      return;
    }
    const light = luminance(this.color) > 0.5;
    if (light) this.label.setColor(TXT.onGold).setShadow(0, 1, "rgba(255,240,190,0.6)", 0);
    else this.label.setColor(TXT.gold).setShadow(0, 2, "rgba(8,2,16,0.75)", 0);
    this.label.setAlpha(1);
  }
  setEnabled(v) {
    this.enabled = v;
    setButtonFace(this.bg, v ? this.color : COL.btnDisabled, v ? this.borderColor : COL.btnDisabledBorder, !v);
    this.paintLabel();
    return this;
  }
  setLabel(text2) {
    this.label.setText(text2);
    return this;
  }
  setColors(color, border) {
    this.color = color;
    this.borderColor = border;
    return this.setEnabled(this.enabled);
  }
};

// src/ui/widgets.js
var OFFSCREEN = -1e4;
function txt(scene, x, y, str, size, color = TXT.main, bold = false) {
  const title = color === TXT.gold && size >= 30;
  return scene.add.text(x, y, str, {
    fontFamily: title ? TITLE_FONT : FONT,
    fontStyle: bold && !title ? "bold" : "normal",
    fontSize: fs(size),
    color
  });
}
function fit(text2, maxW) {
  text2.setScale(1);
  if (text2.width > maxW) text2.setScale(maxW / text2.width);
  return text2;
}
var ProgressBar = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y, w, h, color = 7328619) {
    super(scene, x, y);
    this.w = w;
    this.bg = frame(scene, 0, 0, w, h, 787988).setOrigin(0, 0.5).setStrokeStyle(2, 6965784, 0.9);
    this.fill = scene.add.rectangle(2, 0, w - 4, h - 4, color).setOrigin(0, 0.5);
    this.shine = scene.add.rectangle(2, -(h - 4) / 4, w - 4, Math.max(1, (h - 4) / 3), 16777215, 0.22).setOrigin(0, 0.5);
    this.add([this.bg, this.fill, this.shine]);
    scene.add.existing(this);
  }
  setValue(ratio, color) {
    this.fill.scaleX = Phaser.Math.Clamp(ratio, 0, 1);
    this.shine.scaleX = this.fill.scaleX;
    if (color !== void 0) this.fill.setFillStyle(color);
    return this;
  }
};
function energyColor(ratio) {
  if (ratio >= 0.6) return 7328619;
  if (ratio >= BALANCE.teams.readyRatio) return 15251530;
  return 14702139;
}
var Stars = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y, scale = 2) {
    super(scene, x, y);
    const step = 8 * scale + 2;
    this.icons = [0, 1, 2].map((i) => scene.add.image(i * step, 0, "star_empty").setScale(scale).setOrigin(0, 0.5));
    this.add(this.icons);
    scene.add.existing(this);
  }
  setCount(n) {
    this.icons.forEach((img, i) => img.setTexture(i < n ? "star" : "star_empty"));
    return this;
  }
};
var Modal = class extends Phaser.GameObjects.Container {
  constructor(scene, depth = 300, alpha = 0.72) {
    const dy = BALANCE.layout.modalDY || 0;
    super(scene, 0, dy);
    const { width, height } = BALANCE.screen;
    this.backdrop = scene.add.rectangle(0, -dy, width, height, 0, alpha).setOrigin(0).setInteractive();
    this.add(this.backdrop);
    this.setDepth(depth).setVisible(false).setX(OFFSCREEN);
    scene.add.existing(this);
  }
  // Fechado, fica fora da tela: botões escondidos dentro de containers ainda recebem toques.
  open() {
    this.setX(0).setVisible(true).setAlpha(0);
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({ targets: this, alpha: 1, duration: 150 });
  }
  close() {
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      duration: 120,
      onComplete: () => this.setVisible(false).setX(OFFSCREEN)
    });
  }
  get isOpen() {
    return this.visible;
  }
};
function card(scene, x, y, w, h, border = COL.border, fill = COL.card) {
  return frame(scene, x, y, w, h, fill).setOrigin(0).setStrokeStyle(3, border);
}
var RAR_TINT = [12105928, 6279242, 4889328, 16291374, 15219290];
var RAR_ALPHA = [0.28, 0.5, 0.55, 0.6, 0.65];
function rarityBack(scene, x, y, size) {
  if (!scene.textures.exists("rar_back")) {
    const n = 128;
    const cv = scene.textures.createCanvas("rar_back", n, n);
    const g = cv.getContext();
    const grad = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(0.55, "rgba(255,255,255,0.55)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, n, n);
    cv.refresh();
  }
  return scene.add.image(x, y, "rar_back").setDisplaySize(size, size).setVisible(false);
}
function setRarityBack(img, rarity) {
  if (rarity === null || rarity === void 0) return img.setVisible(false);
  return img.setVisible(true).setTint(RAR_TINT[rarity] ?? 16777215).setAlpha(RAR_ALPHA[rarity] ?? 0.4);
}

// src/ui/format.js
var UNITS = [["K", 1e3], ["M", 1e6], ["B", 1e9], ["T", 1e12]];
function fmt(n) {
  n = Math.floor(n);
  if (n < 1e3) return String(n);
  let suffix = "";
  let v = n;
  for (const [s, val] of UNITS) {
    if (n >= val) {
      suffix = s;
      v = n / val;
    }
  }
  const str = v < 10 ? v.toFixed(2) : v < 100 ? v.toFixed(1) : String(Math.floor(v));
  return str.replace(".", ",") + suffix;
}
function fmtShort(n) {
  return fmt(n).replace(/(,\d*?)0+([KMBT])$/, "$1$2").replace(/,([KMBT])$/, "$1");
}

// src/ui/compareText.js
var CMP_COLOR = { better: "#7fe07a", empty: "#7fe07a", worse: "#ff6b5a", same: "#d8cce8", equipped: "#ffd86a" };
var CMP_TINT = { better: 8380538, empty: 8380538, worse: 16739162, same: 14208232, equipped: 15251530 };
function cmpLong(c) {
  if (!c) return "";
  return { better: STR.cmpBetter(c.pct), worse: STR.cmpWorse(c.pct), same: STR.cmpSame, empty: STR.cmpEmpty, equipped: STR.cmpEquipped }[c.verdict];
}
function cmpShort(c) {
  if (!c) return "";
  return { better: STR.cmpShortBetter(c.pct), worse: STR.cmpShortWorse(c.pct), same: STR.cmpShortSame, empty: STR.cmpShortEmpty, equipped: STR.cmpEquipped }[c.verdict];
}
var cmpColor = (c) => c ? CMP_COLOR[c.verdict] : TXT.dim;

// src/ui/ArtButton.js
var ArtButton = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y, w, h, label, onClick, { art = "fs_btn_blue", fontSize = 20, onDisabledClick } = {}) {
    super(scene, x, y);
    const tex = scene.textures.get(art).getSourceImage();
    const k = h / tex.height;
    this.bg = scene.add.nineslice(0, 0, art, null, w / k, tex.height, tex.width * 0.2, tex.width * 0.2, 0, 0).setScale(k);
    this.gold = art.includes("gold");
    this.label = txt(scene, 0, -2, label, fontSize, this.gold ? "#3a1c00" : "#ffffff", true).setOrigin(0.5).setAlign("center");
    if (!this.gold) this.label.setStroke("#1e0a36", 4);
    this.w = w;
    this.add([this.bg, this.label]);
    this.enabled = true;
    this.bg.setInteractive({ useHandCursor: true });
    this.bg.on("pointerdown", () => this.setScale(0.96));
    this.bg.on("pointerout", () => this.setScale(1));
    this.bg.on("pointerup", () => {
      this.setScale(1);
      if (this.enabled) {
        Sfx.play("click");
        onClick?.();
      } else onDisabledClick?.();
    });
    scene.add.existing(this);
  }
  setLabel(t) {
    this.label.setText(t);
    fit(this.label, this.w - 24);
    return this;
  }
  setEnabled(v) {
    this.enabled = v;
    this.bg.setAlpha(v ? 1 : 0.55);
    this.label.setAlpha(v ? 1 : 0.6);
    return this;
  }
  // Despertar: tom roxo no botão dourado; resto: cor normal da arte.
  setColors(color) {
    if (color === COL.royal) this.bg.setTint(14201087);
    else this.bg.clearTint();
    return this;
  }
};

// src/ui/visualCenter.js
var CACHE = /* @__PURE__ */ new Map();
function visualBox(frame2) {
  const key = `${frame2.texture.key}:${frame2.name}`;
  if (CACHE.has(key)) return CACHE.get(key);
  let out = { cx: 0.5, cy: 0.5, w: 1, h: 1 };
  try {
    const src = frame2.source;
    const x0 = Math.round(frame2.u0 * src.width), y0 = Math.round(frame2.v0 * src.height);
    const w = Math.round((frame2.u1 - frame2.u0) * src.width), h = Math.round((frame2.v1 - frame2.v0) * src.height);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.drawImage(src.image, x0, y0, w, h, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (d[(y * w + x) * 4 + 3] > 40) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX >= 0) out = { cx: (minX + maxX + 1) / 2 / w, cy: (minY + maxY + 1) / 2 / h, w: (maxX - minX + 1) / w, h: (maxY - minY + 1) / h };
  } catch (e) {
  }
  CACHE.set(key, out);
  return out;
}
function centerArt(img, x, y, size) {
  const b = visualBox(img.frame);
  const k = size / Math.max(b.w * img.frame.width, b.h * img.frame.height);
  img.setScale(k);
  img.x = x - (b.cx - img.originX) * img.displayWidth;
  img.y = y - (b.cy - img.originY) * img.displayHeight;
  return img;
}

// src/ui/itemText.js
var PCT3 = /* @__PURE__ */ new Set(["luck", "critChance", "critDamage", "penetration", "cooldown"]);
function attrText(attr, v) {
  const n = v >= 100 ? Math.round(v) : Math.round(v * 10) / 10;
  return `+${String(n).replace(".", ",")}${PCT3.has(attr) ? "%" : ""} ${STR.attr[attr]}`;
}
function itemTitle(item) {
  return STR.itemName(item.cls ? exName(item.cls, item.slot, item.rarity) : slotById(item.slot).name, item.plus);
}
function itemSubtitle(item) {
  if (item.cls) return STR.exLine(RARITY_NAMES[item.rarity], EX_CLASSES[item.cls].name, item.ilvl);
  return STR.itemLine(RARITY_NAMES[item.rarity], item.ilvl);
}
var itemClass = (item) => item?.cls ? EX_CLASSES[item.cls] : null;
var canWear = (item, hero) => !item?.cls || !hero || item.cls === hero.role;
function itemStatLines(item) {
  const st = itemStats(item);
  const main = itemMain(item);
  const lines = [{ text: attrText(main, st[main]), main: true }];
  for (const [a, v] of Object.entries(st)) if (a !== main) lines.push({ text: attrText(a, v), main: false });
  return lines;
}
function bonusText(b) {
  if (b.pct) return `+${Math.round(b.pct * 100)}% ${STR.attr[b.attr]}`;
  return attrText(b.attr, b.flat);
}
function setBonusLines(setId) {
  const s = SETS[setId];
  return [STR.setBonus(2, bonusText(s.bonus2)), STR.setBonus(4, bonusText(s.bonus4))];
}
function itemIcon(item) {
  const k = `${item.cls || "common"}_${item.rarity}`;
  if (EX_ART.includes(k)) {
    if (EX_READY.has(k)) return `ex_${item.cls || "common"}_${item.slot}_${item.rarity}`;
    requestItemArt(k);
  }
  return `item_${item.slot}_${item.rarity}`;
}

// src/ui/ItemPicker.js
var W = BALANCE.screen.width;
var PER_PAGE = 5;
var WX = 30;
var WW = W - 60;
var WTOP = 116;
var WH = 1116;
var X0 = 84;
var X1 = W - 84;
var XW = X1 - X0;
var EQ_Y = 262;
var LIST_Y = 440;
var ROW_GAP = 8;
var BOT_Y = 1124;
var ART = ["window", "crest", "title", "equipped", "row", "row_sel", "btn_red", "prev", "next", "up", "down", "divider", "chest"];
var ITEM_PICKER_ART = ART.map((n) => [`ep_${n}`, `assets/ui/escolher/${n}.webp`]);
var STROKE = "#1e0a36";
function raritySquare(s, x, y, size) {
  const g = s.add.graphics({ x, y });
  g.set = (r) => {
    const c = r === null || r === void 0 ? 5917296 : RARITY_COLORS[r];
    const h = size / 2;
    g.clear();
    g.fillStyle(c, 0.12).fillRoundedRect(-h - 6, -h - 6, size + 12, size + 12, 15);
    g.fillStyle(c, 0.24).fillRoundedRect(-h - 3, -h - 3, size + 6, size + 6, 12);
    g.fillStyle(1312800, 0.92).fillRoundedRect(-h, -h, size, size, 10);
    g.fillStyle(c, 0.16).fillRoundedRect(-h + 3, -h + 3, size - 6, size - 6, 8);
    g.lineStyle(3, c, 1).strokeRoundedRect(-h, -h, size, size, 10);
    return g;
  };
  return g.set(null);
}
function band(s, key, x, y, w, h, cut = 0.22) {
  const t = s.textures.get(key).getSourceImage();
  const k = h / t.height;
  return s.add.nineslice(x, y, key, null, w / k, t.height, t.width * cut, t.width * 0.08, 0, 0).setOrigin(0).setScale(k);
}
var ItemPicker = class extends Modal {
  constructor(scene, onChanged) {
    super(scene, 360);
    const s = scene;
    this.onChanged = onChanged;
    this.page = 0;
    const win = s.textures.get("ep_window").getSourceImage();
    const KWIN = 0.78;
    this.panel = s.add.nineslice(WX, WTOP, "ep_window", null, WW / KWIN, WH / KWIN, 110, 110, 110, 110).setOrigin(0).setScale(KWIN).setInteractive();
    const crest = s.add.image(W / 2, WTOP + 8, "ep_crest").setOrigin(0.5, 0.72);
    crest.setScale(290 / crest.width);
    const plate = s.add.image(W / 2, WTOP + 88, "ep_title");
    plate.setScale((XW - 70) / plate.width);
    this.title = txt(s, W / 2, WTOP + 86, "", 25, TXT.gold, true).setOrigin(0.5).setStroke(STROKE, 6);
    this.add([this.panel, crest, plate, this.title]);
    const EH = 132;
    this.eqBg = band(s, "ep_equipped", X0, EQ_Y, XW, EH, 0.24);
    this.eqBack = raritySquare(s, X0 + 73, EQ_Y + EH / 2, 80);
    this.eqIcon = s.add.image(X0 + 73, EQ_Y + EH / 2, "item_boots_empty").setScale(4);
    this.eqLabel = txt(s, X0 + 138, EQ_Y + 36, "", 15, "#e2d4ff", true).setOrigin(0, 0.5);
    this.eqName = txt(s, X0 + 138, EQ_Y + 65, "", 19, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE, 4);
    this.eqStat = txt(s, X0 + 138, EQ_Y + 94, "", 15, TXT.gold, true).setOrigin(0, 0.5);
    this.removeBtn = new ArtButton(s, X1 - 86, EQ_Y + EH / 2, 128, 50, STR.unequip, () => this.doRemove(), { art: "ep_btn_red", fontSize: 18 });
    this.add([this.eqBg, this.eqBack, this.eqIcon, this.eqLabel, this.eqName, this.eqStat, this.removeBtn]);
    const div = s.add.image(W / 2, EQ_Y + EH + 22, "ep_divider");
    div.setScale((XW - 40) / div.width);
    this.add(div);
    const RH = 120;
    this.rows = [];
    for (let i = 0; i < PER_PAGE; i++) {
      const y = LIST_Y + i * (RH + ROW_GAP);
      const bg = band(s, "ep_row", X0, y, XW, RH, 0.22);
      const sel = band(s, "ep_row_sel", X0 - 4, y - 4, XW + 8, RH + 8, 0.22).setVisible(false);
      const back = raritySquare(s, X0 + 67, y + RH / 2, 72);
      const icon = s.add.image(X0 + 67, y + RH / 2, "item_ring_0").setScale(3.7);
      const name = txt(s, X0 + 124, y + 33, "", 18, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE, 3);
      const stat = txt(s, X0 + 124, y + 59, "", 15, TXT.gold, true).setOrigin(0, 0.5);
      const badge = s.add.image(X0 + 134, y + 85, "ep_up").setDisplaySize(22, 22);
      const extra = txt(s, X0 + 150, y + 85, "", 13, TXT.dim, true).setOrigin(0, 0.5);
      const btn = new ArtButton(s, X1 - 82, y + RH / 2, 116, 50, STR.equip, () => this.doEquip(row.item), { art: "fs_btn_gold", fontSize: 18 });
      bg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
        if (row.item) {
          Sfx.play("click");
          this.doEquip(row.item);
        }
      });
      const row = { bg, sel, back, icon, name, stat, badge, extra, btn, item: null, cx: X0 + 67, cy: y + RH / 2 };
      this.add([bg, sel, back, icon, name, stat, badge, extra, btn]);
      this.rows.push(row);
    }
    this.emptyChest = s.add.image(W / 2, 700, "ep_chest");
    this.emptyChest.setScale(170 / this.emptyChest.width);
    this.empty = txt(s, W / 2, 820, STR.noItemsForSlot, 19, "#e2d4ff", true).setOrigin(0.5, 0).setAlign("center").setWordWrapWidth(XW - 40);
    this.add([this.emptyChest, this.empty]);
    const arrow = (x, key, d) => {
      const b = s.add.image(x, BOT_Y, key).setDisplaySize(52, 52).setInteractive({ useHandCursor: true });
      b.on("pointerdown", () => b.setScale(b.scaleX * 0.94, b.scaleY * 0.94));
      b.on("pointerout", () => b.setDisplaySize(52, 52));
      b.on("pointerup", () => {
        b.setDisplaySize(52, 52);
        Sfx.play("click");
        this.turn(d);
      });
      return b;
    };
    this.prevBtn = arrow(190, "ep_prev", -1);
    this.pageText = txt(s, 252, BOT_Y, "", 20, "#e2d4ff", true).setOrigin(0.5);
    this.nextBtn = arrow(314, "ep_next", 1);
    this.closeBtn = new ArtButton(s, 492, BOT_Y, 150, 56, STR.close, () => this.close(), { art: "fs_btn_blue", fontSize: 19 });
    this.add([this.prevBtn, this.pageText, this.nextBtn, this.closeBtn]);
    this.backdrop.on("pointerup", () => this.close());
  }
  // key = espaço do herói (ex.: 'ring2'); o tipo do item vem de GEAR_SLOTS.
  show(hero, key) {
    this.hero = hero;
    this.slot = key;
    this.type = gearSlotByKey(key).type;
    this.page = 0;
    this.refresh();
    this.open();
  }
  itemsForSlot() {
    return economy.items.filter((it) => it.slot === this.type && it.uid !== this.hero.gear[this.slot] && (!it.cls || it.cls === this.hero.role)).sort((a, b) => itemPower(b) - itemPower(a));
  }
  pages() {
    return Math.max(1, Math.ceil(this.itemsForSlot().length / PER_PAGE));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, this.pages());
    this.refresh();
  }
  refresh() {
    const h = this.hero;
    const slotDef = gearSlotByKey(this.slot);
    fit(this.title.setText(STR.chooseSlot(slotDef.name)), XW - 120);
    const cur = economy.itemByUid(h.gear[this.slot]);
    this.eqLabel.setText(STR.pickerEquipped(h.name));
    fit(this.eqLabel, XW - 260);
    centerArt(this.eqIcon.setTexture(cur ? itemIcon(cur) : `item_${this.type}_empty`).setAlpha(cur ? 1 : 0.6), X0 + 73, EQ_Y + 66, 60);
    this.eqBack.set(cur ? cur.rarity : null);
    fit(this.eqName.setText(cur ? itemTitle(cur) : STR.pickerNothing).setColor(cur ? RARITY_TEXT[cur.rarity] : TXT.dim), XW - 290);
    fit(this.eqStat.setText(cur ? itemStatLines(cur)[0].text : ""), XW - 270);
    this.removeBtn.setVisible(!!cur);
    const list = this.itemsForSlot();
    this.page = Math.min(this.page, this.pages() - 1);
    const slice = list.slice(this.page * PER_PAGE, (this.page + 1) * PER_PAGE);
    this.empty.setVisible(list.length === 0);
    this.emptyChest.setVisible(list.length === 0);
    this.pageText.setText(`${this.page + 1}/${this.pages()}`);
    [this.prevBtn, this.nextBtn, this.pageText].forEach((o) => o.setVisible(list.length > PER_PAGE));
    this.rows.forEach((r) => {
      const it = slice.shift() || null;
      r.item = it;
      [r.bg, r.icon, r.name, r.stat, r.extra, r.btn, r.badge].forEach((o) => o.setVisible(!!it));
      r.back.set(it ? it.rarity : null).setVisible(!!it);
      if (!it) {
        r.sel.setVisible(false);
        return;
      }
      centerArt(r.icon.setTexture(itemIcon(it)), r.cx, r.cy, 54);
      fit(r.name.setText(`${itemTitle(it)}${it.stars ? " " + "\u2605".repeat(it.stars) : ""}`), XW - 270).setColor(RARITY_TEXT[it.rarity]);
      fit(r.stat.setText(itemStatLines(it)[0].text), XW - 270);
      const owner = economy.equippedBy(it.uid);
      const c = compareToEquipped(it, h, this.slot);
      const up = c && (c.verdict === "better" || c.verdict === "empty");
      const down = c && c.verdict === "worse";
      r.sel.setVisible(!!up);
      r.badge.setVisible(!!(up || down)).setTexture(down ? "ep_down" : "ep_up").setDisplaySize(22, 22);
      const parts = [cmpShort(c)];
      if (it.set) parts.push(SETS[it.set].name);
      if (owner) parts.push(STR.usedBy(owner.name));
      r.extra.setX(up || down ? X0 + 150 : X0 + 124);
      fit(r.extra.setText(parts.filter(Boolean).join(" \xB7 ")).setColor(cmpColor(c)), XW - 290);
    });
  }
  doEquip(item) {
    if (!item) return;
    economy.equip(this.hero, item, this.slot);
    this.onChanged?.();
    this.close();
  }
  doRemove() {
    economy.unequip(this.hero, this.slot);
    this.onChanged?.();
    this.refresh();
  }
};

// src/ui/gemText.js
function gemLabel(key) {
  const g = parseGem(key);
  return g ? STR.gemName(GEMS[g.type].name, g.lvl) : "";
}
function gemEffect(key) {
  const g = parseGem(key);
  return g ? attrText(GEMS[g.type].attr, gemValue(g.type, g.lvl)) : "";
}

// src/ui/GemPicker.js
var W2 = BALANCE.screen.width;
var PER_PAGE2 = 7;
var ROW_H = 96;
var GemPicker = class extends Modal {
  constructor(scene, onChanged) {
    super(scene, 360);
    const s = scene;
    this.onChanged = onChanged;
    this.page = 0;
    this.panel = frame(s, 40, 150, W2 - 80, 1e3, COL.panel).setOrigin(0).setStrokeStyle(4, COL.gold);
    this.panel.setInteractive();
    this.title = txt(s, 70, 200, "", 28, TXT.gold).setOrigin(0, 0.5);
    this.closeBtn = new Button(s, W2 - 130, 200, 140, 56, STR.close, () => this.close(), { fontSize: 20, color: COL.card, border: COL.border });
    this.current = txt(s, 70, 262, "", 19, TXT.dim).setOrigin(0, 0.5);
    this.removeBtn = new Button(s, W2 - 150, 262, 180, 52, STR.socketRemove, () => this.doRemove(), {
      fontSize: 20,
      color: COL.danger,
      border: COL.dangerBorder
    });
    this.empty = txt(s, W2 / 2, 560, STR.gemsEmpty, 21, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W2 - 160);
    this.add([this.panel, this.title, this.closeBtn, this.current, this.removeBtn, this.empty]);
    this.rows = [];
    for (let i = 0; i < PER_PAGE2; i++) {
      const y = 300 + i * ROW_H;
      const bg = frame(s, 64, y, W2 - 128, ROW_H - 8, COL.card).setOrigin(0).setStrokeStyle(3, COL.border);
      const icon = s.add.image(108, y + 44, "gem_ruby").setScale(6);
      const name = txt(s, 150, y + 26, "", 22, TXT.main).setOrigin(0, 0.5);
      const eff = txt(s, 150, y + 58, "", 18, TXT.gold).setOrigin(0, 0.5);
      const row = { bg, icon, name, eff, key: null };
      row.btn = new Button(s, W2 - 150, y + 44, 150, 60, STR.socketPut, () => this.doPut(row.key), { fontSize: 20 });
      this.add([bg, icon, name, eff, row.btn]);
      this.rows.push(row);
    }
    this.pageText = txt(s, W2 / 2, 1e3 + 95, "", 22, TXT.dim).setOrigin(0.5);
    this.prevBtn = new Button(s, 240, 1095, 120, 54, "<", () => this.turn(-1), { fontSize: 26, color: COL.card, border: COL.border });
    this.nextBtn = new Button(s, 480, 1095, 120, 54, ">", () => this.turn(1), { fontSize: 26, color: COL.card, border: COL.border });
    this.add([this.pageText, this.prevBtn, this.nextBtn]);
  }
  show(hero, i) {
    this.hero = hero;
    this.i = i;
    this.page = 0;
    this.refresh();
    this.open();
  }
  pages() {
    return Math.max(1, Math.ceil(gemStacks().length / PER_PAGE2));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, this.pages());
    this.refresh();
  }
  refresh() {
    const cur = this.hero.gems[this.i];
    this.title.setText(STR.socketTitle(this.i + 1));
    fit(this.current.setText(cur ? `${gemLabel(cur)}: ${gemEffect(cur)}` : STR.socketFree), 380);
    this.removeBtn.setVisible(!!cur);
    const stacks = gemStacks();
    this.page = Math.min(this.page, this.pages() - 1);
    this.empty.setVisible(stacks.length === 0);
    this.pageText.setText(`${this.page + 1}/${this.pages()}`);
    [this.prevBtn, this.nextBtn, this.pageText].forEach((o) => o.setVisible(stacks.length > PER_PAGE2));
    const slice = stacks.slice(this.page * PER_PAGE2, (this.page + 1) * PER_PAGE2);
    this.rows.forEach((r, i) => {
      const g = slice[i] || null;
      r.key = g ? g.key : null;
      [r.bg, r.icon, r.name, r.eff, r.btn].forEach((o) => o.setVisible(!!g));
      if (!g) return;
      r.icon.setTexture(`gem_${g.type}`);
      r.name.setText(`${gemLabel(g.key)}  x${g.n}`);
      r.eff.setText(gemEffect(g.key));
    });
  }
  doPut(key) {
    if (key && socketGem(this.hero, this.i, key)) {
      this.onChanged?.();
      this.close();
    }
  }
  doRemove() {
    unsocketGem(this.hero, this.i);
    this.onChanged?.();
    this.refresh();
  }
};

// src/ui/HeroDetail.js
var W3 = BALANCE.screen.width;
var KW = 704 / 466;
var PX = 8;
var PW = 704;
var PTOP = 24;
var PH = 1270;
var CX0 = 100;
var CX1 = 620;
var CW = CX1 - CX0;
var BX0 = 154;
var BX1 = 566;
var SHOW_X = 252;
var SHOW_TOP = 256;
var SHOW_W = 240;
var SHOW_FEET = SHOW_TOP + 0.715 * 600 * (SHOW_W / 516);
var PORTRAIT_SCALE = 7.4;
var INFO_X = 390;
var INFO_W = CX1 - INFO_X;
var CT = 596;
var ATTR_Y = CT + 50;
var ATTR_H = 42;
var BTN_Y = 1050;
var ART2 = ["window", "stage", "name", "power", "tab", "tab_sel", "row", "plus", "btn_gold", "btn_blue", "slot", "badge"];
var HERO_SHEET_ART = ART2.map((n) => [`fs_${n}`, `assets/ui/ficha/${n}.webp`]);
var FEET = /* @__PURE__ */ new Map();
function feetOf(f) {
  const key = `${f.texture.key}:${f.name}`;
  if (FEET.has(key)) return FEET.get(key);
  let out = { x: 0.5, y: 0.9 };
  try {
    const img = f.source.image;
    const sw = f.source.width, sh = f.source.height;
    const x0 = Math.round(f.u0 * sw), y0 = Math.round(f.v0 * sh);
    const w = Math.round((f.u1 - f.u0) * sw), h = Math.round((f.v1 - f.v0) * sh);
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");
    g.drawImage(img, x0, y0, w, h, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h).data;
    let bottom = -1;
    for (let y = h - 1; y >= 0 && bottom < 0; y--) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 60) {
      bottom = y;
      break;
    }
    if (bottom > 0) {
      const xs = [];
      for (let y = Math.max(0, bottom - Math.round(h * 0.18)); y <= bottom; y++) {
        for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 60) xs.push(x);
      }
      xs.sort((a, b) => a - b);
      out = { x: (xs[xs.length >> 1] + 0.5) / w, y: (bottom - Math.round(h * 0.02)) / h };
    }
  } catch (e) {
  }
  FEET.set(key, out);
  return out;
}
var PCT4 = /* @__PURE__ */ new Set(["luck", "critChance", "critDamage", "penetration", "cooldown"]);
function fmtNum(v, pct2) {
  const s = Number.isInteger(v) ? String(v) : v.toFixed(pct2 ? 2 : 1);
  return (pct2 ? `${s}%` : s).replace(".", ",");
}
var HeroDetail = class extends Modal {
  constructor(scene) {
    super(scene, 300);
    this.hero = null;
    const s = scene;
    const ab = (x, y, w, h, label, fn, o = {}) => new ArtButton(s, x, y, w, h, label, fn, { ...o, art: `fs_${o.art || "btn_blue"}` });
    const win = s.textures.get("fs_window").getSourceImage();
    this.view = "attr";
    const TY = 220;
    this.add(this.panel = s.add.nineslice(PX, PTOP, "fs_window", null, PW / KW, PH / KW, win.width / 2, win.width / 2, 215, 100).setOrigin(0).setScale(KW).setInteractive());
    this.tabBtns = [["attr", STR.attrTab], ["equip", STR.invTab], ["abil", STR.abilShort]].map(([id, label], i) => {
      const x = BX0 + i * 104;
      const bg = s.add.image(x, TY, "fs_tab").setOrigin(0, 0.5).setDisplaySize(96, 46).setInteractive({ useHandCursor: true });
      const t = fit(txt(s, x + 48, TY - 1, label, 16, "#ffffff", true).setOrigin(0.5).setStroke("#1e0a36", 4), 80);
      bg.on("pointerup", () => {
        Sfx.play("click");
        this.setView(id);
      });
      this.add([bg, t]);
      return { viewId: id, bg, t };
    });
    this.closeBtn = ab(BX1 - 46, TY, 92, 46, STR.close, () => this.close(), { fontSize: 16 });
    this.stage = s.add.image(SHOW_X, SHOW_TOP, "fs_stage").setOrigin(0.5, 0);
    this.stage.setScale(SHOW_W / this.stage.width);
    this.glow = s.add.ellipse(SHOW_X, SHOW_FEET, 120, 24, 16777215, 0.35);
    this.portrait = s.add.sprite(SHOW_X, SHOW_FEET - 80, "hero0_down_0").setScale(PORTRAIT_SCALE);
    this.stars = new Stars(s, INFO_X + 4, 284, 3);
    const plate = s.add.image(INFO_X + INFO_W / 2, 350, "fs_name");
    plate.setScale(INFO_W / plate.width);
    this.nameText = txt(s, INFO_X + INFO_W / 2, 358, "", 22, "#ffffff", true).setOrigin(0.5).setStroke("#1e0a36", 5);
    this.roleIcon = s.add.image(INFO_X + 12, 416, "role_attacker").setScale(2.6);
    this.rarityText = txt(s, INFO_X + 30, 416, "", 16, TXT.main, true).setOrigin(0, 0.5);
    this.lockBtn = ab(BX1 - 46, 284, 92, 36, STR.lock, () => {
      const locked = toggleHeroLock(this.hero);
      scene.toast.show(locked ? STR.lockedMsg : STR.unlockedMsg, 1800);
      this.refresh();
    }, { fontSize: 14 });
    this.levelText = txt(s, INFO_X + 4, 436, "", 15, "#e2d4ff").setOrigin(0, 0);
    const banner = s.add.image(INFO_X + INFO_W / 2, 524, "fs_power");
    banner.setScale(INFO_W / banner.width);
    this.powerText = txt(s, INFO_X + INFO_W * 0.62, 524, "", 24, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 6);
    this.passiveText = txt(s, SHOW_X, SHOW_TOP + 282, "", 14, "#e2d4ff").setOrigin(0.5, 0.5).setAlign("center");
    this.add([
      this.stage,
      this.glow,
      this.portrait,
      plate,
      this.nameText,
      this.roleIcon,
      this.rarityText,
      this.stars,
      this.lockBtn,
      this.levelText,
      banner,
      this.powerText,
      this.passiveText,
      this.closeBtn
    ]);
    this.pointsText = txt(s, CX0 + 4, CT + 6, "", 20, TXT.gold, true).setOrigin(0, 0.5);
    const toggleAuto = () => {
      const h = this.hero;
      if (!h) return;
      const on = !h.autoPoints;
      const n = setAutoPoints(h, on);
      scene.toast.show(on ? STR.autoPtsOn(n) : STR.autoPtsOff, 2400);
      this.refresh();
    };
    this.autoOn = ab(CX0 + 232, CT + 6, 116, 44, STR.autoPts(true), toggleAuto, { art: "btn_gold", fontSize: 16 });
    this.autoOff = ab(CX0 + 232, CT + 6, 116, 44, STR.autoPts(false), toggleAuto, { fontSize: 16 });
    this.resetBtn = ab(CX1 - 86, CT + 6, 172, 44, "", () => this.doReset(), {
      fontSize: 16,
      onDisabledClick: () => scene.toast.show(
        this.hero && pointsSpent(this.hero) === 0 ? STR.resetNothing : STR.notEnoughGold,
        1400
      )
    });
    this.add([this.pointsText, this.autoOn, this.autoOff, this.resetBtn]);
    const rowTex = s.textures.get("fs_row").getSourceImage();
    const kr = (ATTR_H - 6) / rowTex.height;
    this.attrRows = BALANCE.attributes.ids.map((id, i) => {
      const y = ATTR_Y + i * ATTR_H;
      const stripe = s.add.nineslice(CX0, y, "fs_row", null, (CW - 50) / kr, rowTex.height, 30, 30, 0, 0).setOrigin(0, 0.5).setScale(kr);
      const label = txt(s, CX0 + 26, y, STR.attr[id], 18, "#ecdfff").setOrigin(0, 0.5);
      const value = txt(s, CX1 - 74, y, "", 18, TXT.main, true).setOrigin(1, 0.5);
      const plus = this.plusButton(s, CX1 - 19, y, () => this.doAllocate(id), () => this.onPlusDisabled(id), 38);
      this.add([stripe, label, value, plus]);
      return { id, value, plus, stripe, label };
    });
    this.extraText = txt(s, W3 / 2, ATTR_Y + 8 * ATTR_H - 4, "", 16, "#e2d4ff").setOrigin(0.5);
    this.add(this.extraText);
    this.attrView = [
      this.pointsText,
      this.autoOn,
      this.autoOff,
      this.resetBtn,
      this.extraText,
      ...this.attrRows.flatMap((r) => [r.stripe, r.label, r.value, r.plus])
    ];
    this.picker = new ItemPicker(scene, () => this.refresh());
    const cw = 96, ch = 94;
    const gx = CX0 + (CW - (5 * cw + 40)) / 2;
    this.slotCells = GEAR_SLOTS.map((sl, i) => {
      const x = gx + i % 5 * (cw + 10);
      const y = CT - 12 + Math.floor(i / 5) * (ch + 34);
      const bg = s.add.image(x, y, "fs_slot").setOrigin(0).setDisplaySize(cw, ch).setInteractive({ useHandCursor: true });
      const back = rarityBack(s, x + cw / 2, y + ch / 2, 70);
      const icon = s.add.image(x + cw / 2, y + ch / 2, `item_${sl.type}_empty`).setScale(4.2);
      const label = fit(txt(s, x + cw / 2, y + ch + 13, sl.name, 14, "#e2d4ff", true).setOrigin(0.5), cw);
      bg.on("pointerup", () => this.picker.show(this.hero, sl.key));
      this.add([bg, back, icon, label]);
      return { slot: sl.key, type: sl.type, name: sl.name, bg, back, icon, label };
    });
    this.gemPicker = new GemPicker(scene, () => this.refresh());
    const sw = (CW - 20) / 3;
    this.socketCells = [0, 1, 2].map((i) => {
      const x = CX0 + i * (sw + 10);
      const y = CT + 262;
      const bg = s.add.nineslice(x, y, "fs_btn_blue", null, sw / 0.55, 72 / 0.55, 40, 40, 0, 0).setOrigin(0).setScale(0.55).setAlpha(0.9);
      const icon = s.add.image(x + 42, y + 36, "gem_empty").setScale(4);
      const label = txt(s, x + 70, y + 36, "", 15, TXT.main, true).setOrigin(0, 0.5);
      const eff = txt(s, x + 70, y + 47, "", 13, TXT.gold).setOrigin(0, 0.5);
      bg.setInteractive({ useHandCursor: true });
      bg.on("pointerup", () => {
        const need = BALANCE.gems.sockets[i];
        if (this.hero.level < need) scene.toast.show(STR.socketLockedMsg(need), 1600);
        else this.gemPicker.show(this.hero, i);
      });
      this.add([bg, icon, label, eff]);
      return { bg, icon, label, eff, w: sw };
    });
    this.setsText = txt(s, W3 / 2, CT + 372, "", 16, TXT.good).setOrigin(0.5).setAlign("center").setWordWrapWidth(CW);
    this.add(this.setsText);
    this.equipView = [
      this.setsText,
      ...this.slotCells.flatMap((c) => [c.bg, c.icon, c.label]),
      ...this.socketCells.flatMap((c) => [c.bg, c.icon, c.label, c.eff])
    ];
    this.abilPoints = txt(s, CX0 + 4, CT + 6, "", 22, TXT.gold, true).setOrigin(0, 0.5);
    this.abilReset = ab(CX1 - 95, CT + 6, 190, 44, "", () => this.doAbilReset(), { fontSize: 16 });
    this.add([this.abilPoints, this.abilReset]);
    this.abilCards = [0, 1].map((i) => {
      const y = CT + 40 + i * 154;
      const bg = frame(s, CX0, y, CW, 146, 1838132).setOrigin(0).setStrokeStyle(3, 10119896);
      const name = txt(s, CX0 + 18, y + 24, "", 21, TXT.gold, true).setOrigin(0, 0.5);
      const lvl = txt(s, CX1 - 96, y + 24, "", 17, TXT.main).setOrigin(1, 0.5);
      const desc = txt(s, CX0 + 18, y + 58, "", 15, TXT.main).setOrigin(0, 0.5).setWordWrapWidth(CW - 130);
      const next = txt(s, CX0 + 18, y + 104, "", 14, TXT.good).setOrigin(0, 0.5).setWordWrapWidth(CW - 130);
      const plus = this.plusButton(s, CX1 - 46, y + 74, () => this.doAbil(i), () => scene.toast.show(STR.noAbilPoints, 1800), 62);
      this.add([bg, name, lvl, desc, next, plus]);
      return { bg, name, lvl, desc, next, plus };
    });
    this.releaseBtn = new Button(s, W3 / 2, CT + 384, CW - 40, 50, "", () => this.doRelease(), {
      fontSize: 18,
      color: COL.danger,
      border: COL.dangerBorder,
      onDisabledClick: () => scene.toast.show(STR.releaseBlocked, 2e3)
    });
    this.add(this.releaseBtn);
    this.abilView = [
      this.abilPoints,
      this.abilReset,
      this.releaseBtn,
      ...this.abilCards.flatMap((c) => [c.bg, c.name, c.lvl, c.desc, c.next, c.plus])
    ];
    this.levelBtn = ab(CX0 + 125, BTN_Y, 250, 64, "", () => this.doLevelUp(), {
      art: "btn_gold",
      fontSize: 19,
      onDisabledClick: () => {
        const h = this.hero;
        if (!h) return;
        if (h.level >= BALANCE.levels.max) scene.toast.show(STR.maxLevel, 1400);
        else if (canAwakenLevel(h)) scene.toast.show(STR.awakenNeed, 2200);
        else scene.toast.show(STR.notEnoughGold, 1400);
      }
    });
    this.teamBtn = ab(CX0 + 250 + 10 + 66, BTN_Y, 132, 64, "", () => this.teamChooser.show(this.hero), { fontSize: 17 });
    this.fuseBtn = ab(CX1 - 59, BTN_Y, 118, 64, STR.fuseShort, () => this.doFuse(), {
      fontSize: 17,
      onDisabledClick: () => scene.toast.show(this.hero && this.hero.stars >= BALANCE.stars.max ? STR.fuseMax : STR.fuseNeed, 2200)
    });
    this.add([this.levelBtn, this.teamBtn, this.fuseBtn]);
    this.teamChooser = new TeamChooser(s, (t) => this.doTeam(t));
  }
  // Põe os pés do herói no meio do disco do pedestal. O desenho não fica no meio do quadro (arma de lado, pés
  // mais para um canto), então mede onde estão os pés no quadro parado e desloca o retrato por isso.
  placePortrait() {
    const p = this.portrait;
    const f = p.texture.get(HD_HEROES.idleFrame) || p.frame;
    const m = feetOf(f);
    const dw = p.displayWidth, dh = p.displayHeight;
    p.x = SHOW_X - (m.x - p.originX) * dw;
    p.y = SHOW_FEET - (m.y - p.originY) * dh;
    this.glow.setPosition(SHOW_X, SHOW_FEET);
  }
  // Botão "+" (gema azul pintada com o sinal por cima).
  plusButton(s, x, y, onClick, onDisabled, size = 40) {
    const b = new ArtButton(s, x, y, size, size, "+", onClick, { art: "fs_plus", fontSize: size > 50 ? 30 : 24, onDisabledClick: onDisabled });
    b.bg.destroy();
    b.bg = s.add.image(0, 0, "fs_plus").setDisplaySize(size, size).setInteractive({ useHandCursor: true });
    b.addAt(b.bg, 0);
    b.bg.on("pointerdown", () => b.setScale(0.94));
    b.bg.on("pointerout", () => b.setScale(1));
    b.bg.on("pointerup", () => {
      b.setScale(1);
      if (b.enabled) {
        Sfx.play("click");
        onClick();
      } else onDisabled?.();
    });
    b.w = size + 30;
    return b;
  }
  show(hero) {
    this.hero = hero;
    this.view = "attr";
    this.releaseArmed = false;
    this.refresh();
    this.open();
  }
  setView(id) {
    this.view = id;
    this.releaseArmed = false;
    this.refresh();
  }
  refreshAbil(h) {
    const pts = abilityPointsAvailable(h);
    this.abilPoints.setText(STR.abilPoints(pts)).setColor(pts > 0 ? TXT.good : TXT.dim);
    const rc = abilityResetCost(h);
    this.abilReset.setLabel(STR.resetBtn(fmt(rc))).setEnabled(h.abilities.some((a) => a.lvl > 1) && economy.gold >= rc);
    const max = BALANCE.attributes.abilityMax;
    this.abilCards.forEach((c, i) => {
      const a = h.abilities[i];
      const def = ABILITIES[a.id];
      c.name.setText(def.name);
      c.lvl.setText(STR.abilLevel(a.lvl, max));
      c.desc.setText(def.desc(def.per * a.lvl, a.lvl));
      c.next.setText(a.lvl < max ? STR.abilNext(def.desc(def.per * (a.lvl + 1), a.lvl + 1)) : STR.abilMaxed);
      c.plus.setEnabled(pts > 0 && a.lvl < max);
    });
    const ess = releaseEssence(h);
    this.releaseBtn.setLabel(this.releaseArmed ? STR.releaseConfirm : STR.releaseBtn(ess)).setEnabled(canRelease(h, this.onField()));
  }
  refreshEquip(h) {
    this.slotCells.forEach((c) => {
      const it = economy.itemByUid(h.gear?.[c.slot]);
      c.icon.setTexture(it ? itemIcon(it) : `item_${c.type}_empty`);
      setRarityBack(c.back, it ? it.rarity : null);
      fit(c.label.setText(it ? it.plus ? `${c.name} +${it.plus}` : c.name : c.name).setColor(it ? TXT.main : "#e2d4ff"), 96);
    });
    this.socketCells.forEach((c, i) => {
      const need = BALANCE.gems.sockets[i];
      const key = h.gems?.[i];
      const open = h.level >= need;
      c.icon.setTexture(key ? `gem_${key.split(":")[0]}` : open || !this.scene.textures.exists("gem_locked") ? "gem_empty" : "gem_locked").setAlpha(open ? 1 : 0.75);
      fit(c.label.setText(key ? gemLabel(key) : open ? STR.socketFree : STR.socketLocked(need)), c.w - 90).setColor(key ? TXT.main : "#e2d4ff").setY(c.bg.y + (key ? 25 : 36));
      fit(c.eff.setText(key ? gemEffect(key) : ""), c.w - 90);
    });
    const bonuses = activeSetBonuses(economy.gearOf(h));
    this.setsText.setText(bonuses.length ? STR.setsActive(bonuses.map((b) => `${SETS[b.set].name} ${b.pieces}: ${bonusText(b)}`).join(" \xB7 ")) : STR.noSetsActive).setColor(bonuses.length ? TXT.good : TXT.dim);
  }
  onField() {
    return new Set(this.scene.battle.field.keys());
  }
  passive(h, st) {
    if (st.collect > 0) return STR.passiveCollect(st.collect, st.collectRadius);
    if (st.auraPct > 0) return STR.passiveAura(st.auraPct, st.auraRadius);
    if (st.pierce > 0) return STR.passivePierce(st.pierce);
    return STR.passiveAttacker;
  }
  refresh() {
    const h = this.hero;
    if (!h || !economy.heroByUid(h.uid)) {
      if (this.isOpen) this.close();
      return;
    }
    const st = statsOf(h);
    this.lockBtn.setLabel(h.locked ? STR.unlock : STR.lock);
    this.lockBtn.bg.setTint(h.locked ? 16767120 : 16777215);
    setHeroPortrait(this.portrait, h);
    this.placePortrait();
    this.glow.setFillStyle(RARITY_COLORS[h.rarity], h.rarity > 0 ? 0.45 : 0.2);
    fit(this.nameText.setText(h.name), INFO_W - 60);
    const rank = BALANCE.ranks[h.rank].name;
    this.rarityText.setText(STR.rarityRank(RARITY_NAMES[h.rarity], ROLES2[h.role].name, rank)).setColor(RARITY_TEXT[h.rarity]);
    this.roleIcon.setTexture(`role_${h.role}`);
    fit(this.rarityText, INFO_W - 30);
    this.stars.setCount(h.stars);
    const LV = BALANCE.levels;
    const mark = (Math.floor(h.level / LV.milestoneEvery) + 1) * LV.milestoneEvery;
    this.levelText.setText(STR.levelLine(
      h.level,
      levelCap(h),
      h.awaken || 0,
      mark <= LV.max ? mark : null,
      String(LV.milestoneMult).replace(".", ",")
    ).replace(" \xB7 ", "\n"));
    fit(this.levelText, INFO_W - 4);
    this.powerText.setText(STR.powerBig(fmt(st.power)));
    fit(this.passiveText.setText(this.passive(h, st)), SHOW_W);
    const pts = pointsAvailable(h);
    fit(this.pointsText.setText(STR.pointsAvail(pts)).setColor(pts > 0 ? TXT.good : TXT.dim), 160);
    const rc = resetCost(h);
    this.resetBtn.setLabel(STR.resetBtn(fmt(rc))).setEnabled(pointsSpent(h) > 0 && economy.gold >= rc);
    const caps = BALANCE.attributes.caps;
    this.attrRows.forEach((r) => {
      const v = st[r.id];
      let text2 = fmtNum(v, PCT4.has(r.id));
      if (r.id === "energy") text2 = `${Math.floor(h.energy)} / ${v}`;
      const bonus = h.alloc?.[r.id] || 0;
      r.value.setText(bonus ? `${text2}  (+${bonus})` : text2).setColor(bonus ? TXT.good : TXT.main);
      const capped = caps[r.id] !== void 0 && v >= caps[r.id];
      r.plus.setEnabled(pts > 0 && !capped);
    });
    fit(this.extraText.setText(STR.extraLine(st.range, st.bombs, st.moveSpeed.toFixed(1).replace(".", ","), nextRangeLevel(h))), W3 - 60);
    this.attrView.forEach((o) => o.setVisible(this.view === "attr"));
    if (this.view === "attr" && this.hero) {
      this.autoOn.setVisible(!!this.hero.autoPoints);
      this.autoOff.setVisible(!this.hero.autoPoints);
    }
    this.equipView.forEach((o) => o.setVisible(this.view === "equip"));
    this.abilView.forEach((o) => o.setVisible(this.view === "abil"));
    this.tabBtns.forEach((b) => {
      const on = b.viewId === this.view;
      b.bg.setTexture(on ? "fs_tab_sel" : "fs_tab").setDisplaySize(on ? 124 : 122, on ? 52 : 48);
      b.t.setColor(on ? "#fff3c4" : "#ecdfff");
    });
    if (this.view === "equip") this.refreshEquip(h);
    if (this.view === "abil") this.refreshAbil(h);
    const cost = levelCost(h);
    if (canAwakenLevel(h)) {
      const ac = awakenCost(h);
      this.levelBtn.setLabel(STR.awakenShort(fmt(ac.gold), fmt(ac.essence))).setColors(COL.royal, COL.royalBorder).setEnabled(canAwaken(h));
    } else {
      this.levelBtn.setLabel(cost === null ? STR.maxLevel : STR.upLevelBtn(fmt(cost))).setColors(COL.btn, COL.btnBorder).setEnabled(cost !== null && economy.gold >= cost);
    }
    this.fuseBtn.setEnabled(canFuse(h, this.onField()));
    const ins = [0, 1, 2].filter((t) => economy.inTeam(h, t));
    this.teamBtn.setLabel(ins.length === 1 ? TEAM_NAMES[ins[0]] : ins.length ? `${STR.teamBtnNone} (${ins.length})` : STR.teamBtnNone);
    if (this.teamChooser.isOpen) this.teamChooser.refresh();
  }
  onPlusDisabled(id) {
    const h = this.hero;
    if (!h) return;
    if (pointsAvailable(h) <= 0) this.scene.toast.show(STR.noPoints, 1800);
    else this.scene.toast.show(STR.attrCapped, 1400);
  }
  doAllocate(id) {
    if (allocate(this.hero, id)) this.refresh();
  }
  doReset() {
    if (resetPoints(this.hero)) {
      this.scene.toast.show(STR.pointsReset, 1200);
      this.refresh();
    }
  }
  doLevelUp() {
    const h = this.hero;
    if (canAwakenLevel(h)) {
      if (awaken(h)) {
        this.scene.toast.show(STR.awakened(h.name, levelCap(h)), 2e3);
        this.scene.cameras.main.flash(260, 180, 120, 255);
        this.refresh();
      }
      return;
    }
    const before = statsOf(h).range;
    if (levelUp(h)) {
      this.levelBurst(h.level);
      const after = statsOf(h).range;
      if (after > before) {
        this.scene.toast.show(STR.rangeUp(h.name, after), 2200);
        this.scene.cameras.main.flash(180, 255, 200, 120);
      } else if (h.level % BALANCE.levels.milestoneEvery === 0) {
        this.scene.toast.show(STR.levelMilestone(h.name, h.level, String(BALANCE.levels.milestoneMult).replace(".", ",")), 2200);
        this.scene.cameras.main.flash(180, 255, 200, 120);
      }
    }
  }
  // Comemoração ao subir de nível: faíscas, "Nível X!" subindo e o retrato pula.
  levelBurst(level) {
    const s = this.scene;
    const x = this.x + SHOW_X;
    const y = this.y + SHOW_FEET - 120;
    if (!this.burst) {
      this.burst = s.add.particles(0, 0, "spark", {
        speed: { min: 90, max: 300 },
        lifespan: 650,
        scale: { start: 2.6, end: 0 },
        gravityY: 240,
        tint: [15251530, 16773544, 16777215],
        emitting: false
      }).setDepth(this.depth + 1);
      this.once("destroy", () => this.burst?.destroy());
    }
    const big = level % 10 === 0;
    this.burst.explode(big ? 36 : 16, x, y);
    Sfx.play("level");
    if (!this.pop) {
      this.pop = txt(s, x, y - 70, "", 32, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 8).setDepth(this.depth + 2);
      this.once("destroy", () => this.pop?.destroy());
    }
    const pop = this.pop;
    s.tweens.killTweensOf(pop);
    pop.setText(STR.levelPop(level)).setPosition(x, y - 70).setAlpha(1).setVisible(true).setScale(big ? 1.25 : 1);
    s.tweens.add({ targets: pop, y: y - 130, alpha: 0, duration: 800, ease: "Quad.easeOut", onComplete: () => pop.setVisible(false) });
    if (this.portraitBase === void 0) this.portraitBase = this.portrait.scale;
    const base = this.portraitBase;
    s.tweens.killTweensOf(this.portrait);
    this.portrait.setScale(base * 1.12);
    s.tweens.add({ targets: this.portrait, scale: base, duration: 220, ease: "Back.easeOut" });
  }
  doAbil(i) {
    if (upgradeAbility(this.hero, i)) this.refresh();
  }
  doAbilReset() {
    if (resetAbilities(this.hero)) {
      this.scene.toast.show(STR.pointsReset, 1200);
      this.refresh();
    }
  }
  doRelease() {
    if (!this.releaseArmed) {
      this.releaseArmed = true;
      this.refresh();
      this.scene.time.delayedCall(3e3, () => {
        if (this.releaseArmed) {
          this.releaseArmed = false;
          this.refresh();
        }
      });
      return;
    }
    this.releaseArmed = false;
    const name = this.hero.name;
    const ess = releaseHero(this.hero, this.onField());
    if (ess) {
      this.scene.toast.show(STR.released(name, ess), 2e3);
      this.close();
    }
  }
  doFuse() {
    const food = fuse(this.hero, this.onField());
    if (food) {
      this.scene.toast.show(STR.fused(food.name), 1800);
      this.scene.cameras.main.flash(200, 200, 160, 255);
      this.refresh();
    }
  }
  // Liga/desliga o herói numa equipe: Campanha (entra/sai) ou formação do Colosso/Abismo.
  doTeam(t) {
    const h = this.hero;
    const on = !economy.inTeam(h, t);
    const ok = t === 0 ? assignTeam(h, on ? 0 : null) : setFormation(h, t, on);
    if (!ok) this.scene.toast.show(economy.onExpedition(h.uid) ? STR.expTeamBlocked : STR.teamFull, 1800);
    this.refresh();
  }
};
var TeamChooser = class extends Modal {
  constructor(scene, onPick) {
    super(scene, 320, 0.6);
    const s = scene;
    const TOP7 = 330, H3 = 560, X07 = 90, XW5 = W3 - 180;
    this.add(frame(s, W3 / 2, TOP7 + H3 / 2, W3 - 140, H3, COL.panel).setStrokeStyle(4, COL.border).setInteractive());
    this.title = txt(s, W3 / 2, TOP7 + 48, STR.teamPickTitle, 28, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 5);
    this.sub = txt(s, W3 / 2, TOP7 + 86, "", 18, TXT.main, true).setOrigin(0.5);
    this.hint = txt(s, W3 / 2, TOP7 + 114, STR.teamPickSub, 14, TXT.dim).setOrigin(0.5);
    this.add([this.title, this.sub, this.hint]);
    const icons = ["pp_ic_stage", "pp_ic_colossus", "pp_ic_abyss"];
    this.rows = [0, 1, 2].map((t, i) => {
      const y = TOP7 + 144 + i * 100;
      const bg = frame(s, X07, y, XW5, 88, COL.card).setOrigin(0).setStrokeStyle(3, COL.border).setInteractive({ useHandCursor: true });
      const ic = s.add.image(X07 + 44, y + 44, icons[t]);
      ic.setScale(54 / Math.max(ic.width, ic.height));
      const name = txt(s, X07 + 86, y + 30, TEAM_NAMES[t], 22, TXT.main, true).setOrigin(0, 0.5);
      const info = txt(s, X07 + 86, y + 60, "", 15, TXT.dim).setOrigin(0, 0.5);
      const tag = txt(s, X07 + XW5 - 24, y + 44, "", 18, TXT.good, true).setOrigin(1, 0.5);
      const lock = s.add.image(X07 + XW5 - 40, y + 44, "icon_lock");
      lock.setScale(36 / lock.height).setVisible(false);
      bg.on("pointerup", () => {
        Sfx.play("click");
        if (!economy.teamUnlocked(t)) {
          s.toast.show(STR.teamLocked(), 2200);
          return;
        }
        onPick(t);
      });
      this.add([bg, ic, name, info, tag, lock]);
      return { t, bg, name, info, tag, lock };
    });
    this.add(new Button(s, W3 / 2, TOP7 + H3 - 54, 220, 60, STR.close, () => this.close(), { fontSize: 20, color: COL.card, border: COL.border }));
    this.backdrop.on("pointerup", () => this.close());
  }
  show(hero) {
    this.hero = hero;
    this.refresh();
    this.open();
  }
  refresh() {
    const h = this.hero;
    if (!h) return;
    this.sub.setText(h.name);
    this.rows.forEach((r) => {
      const here = economy.inTeam(h, r.t);
      const locked = !economy.teamUnlocked(r.t);
      r.bg.setFillStyle(here ? 3810392 : COL.card).setStrokeStyle(here ? 5 : 3, here ? COL.gold : COL.border);
      r.name.setColor(locked ? TXT.dim : here ? TXT.gold : TXT.main);
      r.info.setText(locked ? STR.teamLocked() : STR.teamPickCount(economy.teamMembers(r.t).length, economy.teamSlots));
      fit(r.info, W3 - 180 - 220);
      r.tag.setText(locked ? "" : here ? STR.teamPickToggleOn : STR.teamPickToggleOff).setColor(here ? TXT.good : TXT.gold);
      r.lock.setVisible(locked);
    });
  }
};

// src/systems/Gacha.js
function pick2(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function rollRarity() {
  const chances = BALANCE.rarities.map((r2) => r2.summonChance);
  const total = chances.reduce((s, c) => s + c, 0);
  let r = Math.random() * total;
  for (let i = 0; i < chances.length; i++) {
    r -= chances[i];
    if (r < 0) return i;
  }
  return 0;
}
function uniqueName(role) {
  const first = FEMALE_ROLES.has(role) ? NAME_FIRST_F : NAME_FIRST_M;
  const used = new Set(economy.heroes.map((h) => h.name));
  for (let i = 0; i < 30; i++) {
    const n = `${pick2(first)} ${pick2(NAME_LAST)}`;
    if (!used.has(n)) return n;
  }
  return `${pick2(first)} ${pick2(NAME_LAST)} ${economy.nextUid}`;
}
function teamWithFreeSlot() {
  return economy.teamMembers(0).length < economy.teamSlots ? 0 : null;
}
function createRandomHero(rarity, roleWanted = null) {
  const role = roleWanted && ROLE_IDS.includes(roleWanted) ? roleWanted : pick2(ROLE_IDS);
  return economy.addHero({
    name: uniqueName(role),
    palette: Math.floor(Math.random() * PALETTES.length),
    role,
    rarity,
    rank: rollRank(),
    team: teamWithFreeSlot()
  });
}
function summon() {
  if (economy.cages <= 0 || economy.rosterFull()) return null;
  economy.cages -= 1;
  const G2 = BALANCE.gacha;
  let rarity = rollRarity();
  if (economy.stats.summons === 0) rarity = Math.max(rarity, G2.firstRarity);
  if (economy.pity >= G2.pityEvery - 1) rarity = Math.max(rarity, 3);
  economy.pity = rarity >= 3 ? 0 : economy.pity + 1;
  const hero = createRandomHero(rarity);
  economy.bump("summons");
  economy.emit("currency");
  economy.emit("roster");
  economy.emit("teams");
  return hero;
}
function buyCage() {
  const price = BALANCE.gacha.cageCrystalPrice;
  if (economy.crystals < price) return false;
  economy.crystals -= price;
  economy.cages += 1;
  economy.emit("currency");
  return true;
}

// src/systems/Login.js
var LOGIN_DAYS = () => BALANCE.login.days;
function loginAvailable() {
  return economy.login.last !== todayKey();
}
function loginIndex() {
  return economy.login.claimed % LOGIN_DAYS().length;
}
function goldUnit() {
  const gi = economy.globalIndex();
  return Math.max(BALANCE.login.goldMin, Math.round(BALANCE.rewardChest.goldPerStage * gi * BALANCE.difficulties[economy.difficulty].reward));
}
function loginReward(i) {
  const r = LOGIN_DAYS()[i];
  return {
    gold: r.gold ? r.gold * goldUnit() : 0,
    crystals: r.crystals || 0,
    cages: r.cages || 0,
    keys: r.keys || 0,
    legend: r.legend || 0
  };
}
function claimLogin() {
  if (!loginAvailable()) return null;
  const i = loginIndex();
  const r = loginReward(i);
  if (r.gold) economy.addGold(r.gold);
  if (r.crystals) economy.addCrystals(r.crystals);
  if (r.cages) economy.addCages(r.cages);
  if (r.keys) economy.addKeys(r.keys);
  let hero = null;
  if (r.legend) {
    if (economy.rosterFull()) economy.legendCages += r.legend;
    else hero = summonLegend();
  }
  economy.login.last = todayKey();
  economy.login.claimed += 1;
  if (economy.login.claimed >= LOGIN_DAYS().length) {
    economy.login.claimed = 0;
    economy.login.cycles += 1;
  }
  addPassXp(passXp("login"));
  economy.emit("currency");
  return { day: i + 1, reward: r, hero };
}
function summonLegend() {
  if (economy.rosterFull()) return null;
  const hero = createRandomHero(3);
  economy.bump("summons");
  economy.emit("roster");
  economy.emit("teams");
  return hero;
}

// src/systems/SeasonPass.js
var SP = () => BALANCE.seasonPass;
var xpForLevel = (n) => SP().xpBase + SP().xpStep * n;
function passLevel() {
  let xp = economy.pass.xp;
  let lvl = 0;
  while (lvl < SP().levels && xp >= xpForLevel(lvl)) {
    xp -= xpForLevel(lvl);
    lvl++;
  }
  const need = lvl < SP().levels ? xpForLevel(lvl) : 0;
  return { level: lvl, into: lvl < SP().levels ? xp : 0, need, max: lvl >= SP().levels };
}
function passDaysLeft() {
  const now = /* @__PURE__ */ new Date();
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return Math.max(1, Math.ceil((end - now) / 864e5));
}
var passMonthName = () => (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR", { month: "long" });
function ensurePass() {
  const cur = economy.seasonIndex();
  const p = economy.pass;
  if (p.key === cur) return null;
  let leftover = null;
  if (p.key) {
    const { level } = passLevel();
    const got = [];
    for (let i = 0; i < level; i++) {
      if (!p.free.includes(i)) got.push(grant(SP().free[i]));
      if (p.elite && !p.eliteClaimed.includes(i)) got.push(grant(SP().elite[i]));
    }
    if (got.length) leftover = { level, rewards: merge(got) };
  }
  economy.pass = emptyPass(cur);
  economy.pendingPassEnd = leftover;
  economy.emit("pass");
  return leftover;
}
function addPassXp(n, src) {
  ensurePass();
  const p = economy.pass;
  if (src === "stage" || src === "boss") {
    const today = todayKey();
    if (p.day !== today) {
      p.day = today;
      p.dayXp = 0;
    }
    n = Math.max(0, Math.min(n, SP().xp.stageDailyCap - p.dayXp));
    p.dayXp += n;
  }
  if (n <= 0) return 0;
  const before = passLevel().level;
  p.xp += n;
  const after = passLevel().level;
  economy.emit("pass");
  if (after > before) economy.emit("pass-level", after);
  return n;
}
var passXp = (key) => SP().xp[key];
function cellState(track, i) {
  const p = economy.pass;
  const reached = i < passLevel().level;
  if (track === "free") return p.free.includes(i) ? "claimed" : reached ? "ready" : "locked";
  if (p.eliteClaimed.includes(i)) return "claimed";
  if (!reached) return "locked";
  return p.elite ? "ready" : "elite";
}
function claimableCount() {
  let n = 0;
  for (let i = 0; i < SP().levels; i++) {
    if (cellState("free", i) === "ready") n++;
    if (cellState("elite", i) === "ready") n++;
  }
  return n;
}
function claimCell(track, i) {
  ensurePass();
  if (cellState(track, i) !== "ready") return null;
  const p = economy.pass;
  (track === "free" ? p.free : p.eliteClaimed).push(i);
  const r = grant((track === "free" ? SP().free : SP().elite)[i]);
  economy.emit("pass");
  economy.emit("currency");
  return r;
}
function claimAll() {
  ensurePass();
  const got = [];
  for (let i = 0; i < SP().levels; i++) {
    for (const t of ["free", "elite"]) {
      const r = claimCell(t, i);
      if (r) got.push(r);
    }
  }
  return got.length ? merge(got) : null;
}
function buyElite() {
  if (!SP().testMode) return false;
  ensurePass();
  if (economy.pass.elite) return false;
  economy.pass.elite = true;
  economy.passBought = (economy.passBought || 0) + 1;
  economy.emit("pass");
  return true;
}
function rewardValue(r) {
  return { ...r, gold: r.gold ? r.gold * goldUnit() : 0 };
}
function grant(def) {
  const r = rewardValue(def);
  const out = { gold: 0, crystals: 0, keys: 0, essence: 0, cages: 0, chests: 0, sealed: 0, gemKeys: [], heroes: [], legendStored: 0 };
  if (r.gold) {
    economy.addGold(r.gold);
    out.gold = r.gold;
  }
  if (r.crystals) {
    economy.addCrystals(r.crystals);
    out.crystals = r.crystals;
  }
  if (r.keys) {
    economy.addKeys(r.keys);
    out.keys = r.keys;
  }
  if (r.essence) {
    economy.addEssence(r.essence);
    out.essence = r.essence;
  }
  if (r.cages) {
    economy.addCages(r.cages);
    out.cages = r.cages;
  }
  if (r.chests) {
    economy.addRewardChests(r.chests);
    out.chests = r.chests;
  }
  if (r.sealed) {
    economy.addSealed(r.sealed, currentItemLevel(), economy.world);
    out.sealed = r.sealed;
  }
  for (let k = 0; k < (r.gems || 0); k++) out.gemKeys.push(addRandomGem(dropGemLevel()));
  for (let k = 0; k < (r.legend || 0); k++) {
    const h = summonLegend();
    if (h) out.heroes.push(h);
    else {
      economy.legendCages += 1;
      out.legendStored++;
    }
  }
  return out;
}
function merge(list) {
  const out = { gold: 0, crystals: 0, keys: 0, essence: 0, cages: 0, chests: 0, sealed: 0, gemKeys: [], heroes: [], legendStored: 0 };
  for (const r of list) {
    for (const k of ["gold", "crystals", "keys", "essence", "cages", "chests", "sealed", "legendStored"]) out[k] += r[k];
    out.gemKeys.push(...r.gemKeys);
    out.heroes.push(...r.heroes);
  }
  return out;
}

// src/systems/Goals.js
function todayKey() {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function msToReset() {
  const d = /* @__PURE__ */ new Date();
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return next - d;
}
function eligible(m) {
  if (m.needs === "items") return economy.items.length + economy.sealed.length > 0;
  if (m.needs === "abyss") return economy.endlessUnlocked();
  return true;
}
function ensureDaily() {
  if (economy.daily.day === todayKey() && economy.daily.missions.length) return;
  const pool = MISSIONS.filter(eligible);
  const picks = [];
  while (picks.length < BALANCE.daily.count && pool.length) {
    picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  }
  economy.daily = {
    day: todayKey(),
    missions: picks.map((m) => ({ id: m.id, base: economy.getStat(m.stat), claimed: false })),
    bonusClaimed: false,
    colossusTries: 0,
    abyssEssence: 0
  };
}
function missionView(i) {
  const m = economy.daily.missions[i];
  if (!m) return null;
  const def = MISSIONS.find((x) => x.id === m.id);
  const progress = Math.min(def.target, Math.max(0, economy.getStat(def.stat) - m.base));
  return { def, progress, target: def.target, done: progress >= def.target, claimed: m.claimed };
}
function claimMission(i) {
  const v = missionView(i);
  if (!v || !v.done || v.claimed) return false;
  economy.daily.missions[i].claimed = true;
  economy.addCrystals(BALANCE.daily.rewardCrystals);
  economy.addKeys(BALANCE.daily.rewardKeys);
  addPassXp(passXp("mission"));
  return true;
}
function bonusReady() {
  const ms = economy.daily.missions;
  return ms.length > 0 && ms.every((m) => m.claimed) && !economy.daily.bonusClaimed;
}
function claimBonus() {
  if (!bonusReady()) return false;
  economy.daily.bonusClaimed = true;
  economy.addCages(BALANCE.daily.bonusCages);
  economy.addEssence(BALANCE.daily.bonusEssence);
  addPassXp(passXp("bonus"));
  return true;
}
function achView(a) {
  const tier = economy.achClaimed[a.id] || 0;
  const done = tier >= a.tiers.length;
  const target = a.tiers[Math.min(tier, a.tiers.length - 1)];
  const value = economy.getStat(a.stat);
  return { tier, max: a.tiers.length, target, value, done, claimable: !done && value >= target, reward: ACH_REWARD[Math.min(tier, 4)] };
}
function claimAch(a) {
  const v = achView(a);
  if (!v.claimable) return 0;
  economy.achClaimed[a.id] = v.tier + 1;
  economy.addCrystals(v.reward);
  return v.reward;
}
function claimableCount2() {
  let n = 0;
  economy.daily.missions.forEach((_, i) => {
    const v = missionView(i);
    if (v.done && !v.claimed) n += 1;
  });
  if (bonusReady()) n += 1;
  for (const a of ACHIEVEMENTS) if (achView(a).claimable) n += 1;
  if (economy.starSlotNext()?.ready) n += 1;
  return n;
}
function abyssEssenceLeft() {
  ensureDaily();
  return Math.max(0, (BALANCE.endless.essenceDailyCap ?? Infinity) - (economy.daily.abyssEssence || 0));
}
function grantAbyssEssence(n) {
  const g = Math.max(0, Math.min(n, abyssEssenceLeft()));
  economy.daily.abyssEssence = (economy.daily.abyssEssence || 0) + g;
  if (g) economy.addEssence(g);
  return g;
}

// src/systems/Premium.js
var P2 = () => BALANCE.premium;
var DAY = 864e5;
function premiumActive(now = Date.now()) {
  return (economy.premium?.until || 0) > now;
}
function premiumDaysLeft(now = Date.now()) {
  return premiumActive(now) ? Math.ceil((economy.premium.until - now) / DAY) : 0;
}
var premiumOfflineHours = () => premiumActive() ? P2().offlineHours : 0;
var premiumRecoveryBonus = () => premiumActive() ? P2().recoveryBonus : 0;
var expeditionSlots = () => BALANCE.expeditions.slots + (premiumActive() ? P2().expeditionSlots : 0);
var canOpenAllChests = () => premiumActive();
function buyPass() {
  if (!P2().testMode) return false;
  const now = Date.now();
  economy.premium.until = Math.max(now, economy.premium.until || 0) + P2().days * DAY;
  economy.premium.bought = (economy.premium.bought || 0) + 1;
  economy.emit("premium");
  economy.emit("currency");
  return true;
}
function premiumDailyAvailable() {
  return premiumActive() && economy.premium.lastDaily !== todayKey();
}
function claimPremiumDaily() {
  if (!premiumDailyAvailable()) return 0;
  economy.premium.lastDaily = todayKey();
  economy.addCrystals(P2().dailyCrystals);
  return P2().dailyCrystals;
}

// src/ui/ItemDetail.js
var W4 = BALANCE.screen.width;
var ART3 = ["window", "crest", "ring", "ribbon", "stats", "set", "tray", "lock", "unlock", "confirm", "warn"];
var ITEM_CARD_ART = ART3.map((n) => [`ic_${n}`, `assets/ui/item/${n}.webp`]);
var WTOP2 = 110;
var WH2 = 1080;
var X02 = 84;
var X12 = W4 - 84;
var XW2 = X12 - X02;
var RING_Y = 338;
var RING_D = 214;
var RING_C = [0.4984, 0.5117];
var STROKE2 = "#1e0a36";
var STATS_Y = 674;
var STATS_H = 134;
function band2(s, key, x, y, w, h, cutL = 0.2, cutR = 0.06) {
  const t = s.textures.get(key).getSourceImage();
  const k = h / t.height;
  return s.add.nineslice(x, y, key, null, w / k, t.height, t.width * cutL, t.width * cutR, 0, 0).setOrigin(0).setScale(k);
}
function cornerWindow(s, key, x, y, w, h, corner = 100, k = 0.8) {
  return s.add.nineslice(x, y, key, null, w / k, h / k, corner, corner, corner, corner).setOrigin(0).setScale(k);
}
var ItemDetail = class extends Modal {
  constructor(scene) {
    super(scene, 350);
    const s = scene;
    this.item = null;
    this.panel = cornerWindow(s, "ic_window", 40, WTOP2, W4 - 80, WH2).setInteractive();
    const crest = s.add.image(W4 / 2, WTOP2 + 4, "ic_crest").setOrigin(0.5, 0.7);
    crest.setScale(250 / crest.width);
    this.header = txt(s, X02 + 16, 204, "", 24, TXT.gold, true).setOrigin(0, 0.5).setStroke(STROKE2, 5);
    this.lockBtn = s.add.image(X12 - 160, 204, "ic_lock").setDisplaySize(54, 54).setInteractive({ useHandCursor: true });
    this.lockBtn.on("pointerup", () => {
      Sfx.play("click");
      this.doLock();
    });
    this.closeBtn = new ArtButton(s, X12 - 64, 204, 116, 52, STR.close, () => this.close(), { art: "fs_btn_blue", fontSize: 18 });
    this.glow = s.add.circle(W4 / 2, RING_Y, RING_D * 0.56, 16777215, 0.2);
    this.glow2 = s.add.circle(W4 / 2, RING_Y, RING_D * 0.68, 16777215, 0.1);
    this.ring = s.add.image(W4 / 2, RING_Y, "ic_ring");
    this.ring.setScale(RING_D / this.ring.width);
    this.ringCx = W4 / 2 + (RING_C[0] - 0.5) * this.ring.displayWidth;
    this.ringCy = RING_Y + (RING_C[1] - 0.5) * this.ring.displayHeight;
    this.icon = s.add.image(this.ringCx, this.ringCy, "item_ring_0");
    this.lockIcon = s.add.image(W4 / 2 + RING_D * 0.36, RING_Y - RING_D * 0.34, "icon_lock").setScale(3.6);
    const rib = s.add.image(W4 / 2, 506, "ic_ribbon");
    rib.setScale(440 / rib.width);
    this.title = txt(s, W4 / 2, 506 + (0.33 - 0.5) * rib.displayHeight, "", 24, "#ffffff", true).setOrigin(0.5).setStroke(STROKE2, 6);
    this.sub = txt(s, W4 / 2, 566, "", 18, TXT.main, true).setOrigin(0.5).setStroke(STROKE2, 4);
    this.stars = new Stars(s, W4 / 2 - 41, 594, 3);
    this.add([
      this.panel,
      crest,
      this.header,
      this.lockBtn,
      this.closeBtn,
      this.glow2,
      this.glow,
      this.ring,
      this.icon,
      this.lockIcon,
      rib,
      this.title,
      this.sub,
      this.stars
    ]);
    this.cmpBg = frame(s, W4 / 2, 636, XW2, 50, 1182238, 0.85).setStrokeStyle(3, 16777215);
    this.cmpArrow = s.add.triangle(X02 + 30, 636, 0, 18, 9, 0, 18, 18, 16777215);
    this.cmpText = txt(s, W4 / 2 + 10, 626, "", 19, TXT.main, true).setOrigin(0.5);
    this.cmpSub = txt(s, W4 / 2 + 10, 649, "", 14, TXT.dim).setOrigin(0.5);
    this.add([this.cmpBg, this.cmpArrow, this.cmpText, this.cmpSub]);
    this.add(band2(s, "ic_stats", X02, STATS_Y, XW2, STATS_H, 0.08, 0.08));
    this.statLines = [0, 1, 2, 3].map((i) => {
      const t = txt(s, W4 / 2, STATS_Y + 26 + i * 26, "", 19, TXT.main, true).setOrigin(0.5);
      this.add(t);
      return t;
    });
    this.setBg = band2(s, "ic_set", X02, 794, XW2, 112, 0.25, 0.06);
    this.setTitle = txt(s, X02 + 142, 818, "", 18, TXT.main, true).setOrigin(0, 0.5);
    this.setB2 = txt(s, X02 + 142, 846, "", 15, TXT.dim).setOrigin(0, 0.5);
    this.setB4 = txt(s, X02 + 142, 870, "", 15, TXT.dim).setOrigin(0, 0.5);
    this.equipped = txt(s, W4 / 2, 914, "", 16, "#e2d4ff").setOrigin(0.5);
    this.add([this.setBg, this.setTitle, this.setB2, this.setB4, this.equipped]);
    this.salvBg = band2(s, "ic_tray", X02, 938, XW2, 92, 0.27, 0.06);
    this.salvTitle = txt(s, X02 + 116 + (XW2 - 116) / 2, 960, STR.salvageGets, 14, "#e2c88a", true).setOrigin(0.5);
    this.salvGoldIcon = s.add.image(0, 996, "coin");
    this.salvGold = txt(s, 0, 996, "", 20, TXT.gold, true).setOrigin(0, 0.5);
    this.salvOreIcon = s.add.image(0, 996, "ore_0");
    this.salvOre = txt(s, 0, 996, "", 20, TXT.main, true).setOrigin(0, 0.5);
    this.add([this.salvBg, this.salvTitle, this.salvGoldIcon, this.salvGold, this.salvOreIcon, this.salvOre]);
    const BY = 1086;
    this.salvageBtn = new ArtButton(s, W4 / 2, BY, 260, 60, STR.salvageAsk, () => this.askSalvage(), {
      art: "ep_btn_red",
      fontSize: 20,
      onDisabledClick: () => scene.toast.show(STR.salvageLocked, 1800)
    });
    this.equipBtn = new ArtButton(s, W4 / 2 - 124, BY, 236, 60, "", () => this.doEquip(), { art: "fs_btn_gold", fontSize: 17 });
    this.revealAllBtn = new ArtButton(s, W4 / 2 - 124, BY, 236, 60, "", () => this.scene.doRevealAll(), { art: "fs_btn_gold", fontSize: 17 });
    this.add([this.salvageBtn, this.equipBtn, this.revealAllBtn]);
    this.BY = BY;
    this.confirm = new SalvageConfirm(scene, () => this.doSalvage());
  }
  // Com quem comparar: o herói do Inventário, o dono do item ou o 1º da equipe ativa.
  compareHero(it) {
    if (this.equipHero) return this.equipHero;
    const inv = this.scene.panels?.inventory;
    if (inv?.isOpen) return inv.hero();
    return economy.equippedBy(it.uid) || economy.teamMembers(economy.activeTeam)[0] || economy.heroes[0] || null;
  }
  refreshCompare(it) {
    const h = this.compareHero(it);
    const c = compareToEquipped(it, h);
    const show = !!c;
    [this.cmpBg, this.cmpArrow, this.cmpText, this.cmpSub].forEach((o) => o.setVisible(show));
    if (!show) return;
    const tint = CMP_TINT[c.verdict];
    this.cmpBg.setStrokeStyle(3, tint);
    this.cmpText.setText(cmpLong(c)).setColor(cmpColor(c));
    fit(this.cmpText, XW2 - 80);
    const up = c.verdict === "better" || c.verdict === "empty";
    const down = c.verdict === "worse";
    this.cmpArrow.setVisible(up || down).setFillStyle(tint).setAngle(down ? 180 : 0);
    const sub = c.current ? STR.cmpVs(c.hero.name, itemTitle(c.current)) : STR.cmpFor(c.hero.name);
    fit(this.cmpSub.setText(sub), XW2 - 80);
  }
  // Equipar no herói escolhido no Inventário (no espaço certo; anel vai no espaço livre).
  doEquip() {
    const h = this.equipHero;
    const it = this.item;
    if (!h || !it) return;
    const slots = GEAR_SLOTS.filter((g) => g.type === it.slot);
    const key = (slots.find((g) => !h.gear?.[g.key]) || slots[0])?.key;
    if (!key) return;
    economy.equip(h, it, key);
    this.scene.toast.show(STR.equippedNow(h.name), 1400);
    this.close();
  }
  show(item, header = "", { equipHero = null, fromReveal = false } = {}) {
    this.item = item;
    this.equipHero = equipHero;
    this.fromReveal = fromReveal;
    this.headerLabel = header;
    this.refresh();
    this.open();
    const rgb2 = Phaser.Display.Color.IntegerToRGB(RARITY_COLORS[item.rarity]);
    if (header) this.scene.cameras.main.flash(220, rgb2.r, rgb2.g, rgb2.b);
  }
  refresh() {
    const it = this.item;
    if (!it || !economy.itemByUid(it.uid)) {
      if (this.isOpen) this.close();
      return;
    }
    this.header.setText(this.headerLabel || "");
    this.refreshCompare(it);
    const owner0 = economy.equippedBy(it.uid);
    const canEquip = this.equipHero && (!owner0 || owner0.uid !== this.equipHero.uid);
    const wear = canWear(it, this.equipHero);
    this.equipBtn.setVisible(!!canEquip);
    if (canEquip) {
      this.equipBtn.setLabel(wear ? STR.equip : STR.exOnly(itemClass(it).name));
      this.equipBtn.setEnabled(wear);
    }
    const left = economy.sealed.length;
    const showAll = this.fromReveal && !canEquip && left > 0 && premiumActive();
    this.revealAllBtn.setVisible(showAll);
    if (showAll) this.revealAllBtn.setLabel(STR.revealAllBtn(left));
    this.icon.setTexture(itemIcon(it));
    centerArt(this.icon, this.ringCx, this.ringCy, RING_D * 0.46);
    const rc = RARITY_COLORS[it.rarity];
    this.glow.setFillStyle(rc, it.rarity > 0 ? 0.32 : 0.14);
    this.glow2.setFillStyle(rc, it.rarity > 0 ? 0.16 : 0.06);
    fit(this.title.setText(itemTitle(it)), 270);
    fit(this.sub.setText(itemSubtitle(it)).setColor(RARITY_TEXT[it.rarity]), XW2 - 20);
    this.stars.setCount(it.stars);
    const lines = itemStatLines(it);
    const n = Math.min(lines.length, this.statLines.length);
    const top = STATS_Y + STATS_H / 2 - (n - 1) * 26 / 2;
    this.statLines.forEach((t, i) => {
      const l = lines[i];
      t.setText(l ? l.text : "").setColor(l && l.main ? TXT.gold : TXT.main).setY(top + i * 26);
      fit(t, XW2 - 40);
    });
    const owner = economy.equippedBy(it.uid);
    if (it.set) {
      const set = SETS[it.set];
      const n2 = owner ? setCounts(economy.gearOf(owner))[it.set] || 0 : 0;
      const [b2, b4] = setBonusLines(it.set);
      this.setTitle.setText(STR.setLine(set.name, n2)).setColor(set.color);
      this.setB2.setText(b2).setColor(n2 >= 2 ? TXT.good : TXT.dim);
      this.setB4.setText(b4).setColor(n2 >= 4 ? TXT.good : TXT.dim);
      [this.setTitle, this.setB2, this.setB4].forEach((t) => fit(t, XW2 - 160));
    } else {
      [this.setTitle, this.setB2, this.setB4].forEach((t) => t.setText(""));
    }
    this.setBg.setVisible(!!it.set);
    this.layout(!!it.set);
    fit(this.equipped.setText(`${owner ? STR.equippedOn(owner.name) : STR.notEquipped} \xB7 ${it.tradable === false ? STR.notTradable : STR.tradable}`), XW2 - 10);
    this.lockBtn.setTexture(it.locked ? "ic_lock" : "ic_unlock").setDisplaySize(54, 54);
    this.lockIcon.setVisible(!!it.locked);
    this.salvageBtn.setEnabled(!it.locked);
    const pair = this.equipBtn.visible || this.revealAllBtn.visible;
    this.salvageBtn.setX(pair ? W4 / 2 + 124 : W4 / 2);
    this.refreshSalvage(it);
  }
  // Monta a parte de baixo de cima para baixo (sem conjunto, sobe tudo) e ajusta a altura da janela.
  layout(hasSet) {
    let y = STATS_Y + STATS_H + 12;
    if (hasSet) {
      this.setBg.y = y;
      [this.setTitle, this.setB2, this.setB4].forEach((t, i) => {
        t.y = y + 28 + i * 27;
      });
      y += 124;
    }
    this.equipped.y = y + 14;
    y += 40;
    this.salvBg.y = y;
    this.salvTitle.y = y + 24;
    [this.salvGoldIcon, this.salvGold, this.salvOreIcon, this.salvOre].forEach((o) => {
      o.y = y + 60;
    });
    y += 92 + 50;
    [this.salvageBtn, this.equipBtn, this.revealAllBtn].forEach((b) => {
      b.y = y;
    });
    const bottom = y + 30 + 76;
    this.panel.setSize(this.panel.width, (bottom - WTOP2) / this.panel.scaleY);
  }
  // O que o desmonte rende, centralizado na caixa: [moeda] +N ouro   [minério] +N Nome
  refreshSalvage(it) {
    const v = salvageValue(it);
    this.salvGold.setText(STR.salvageGold(fmt(v.gold)));
    this.salvOre.setText(STR.salvageOre(v.minerals, WORLDS[v.world].mineral.name));
    this.salvGoldIcon.setTexture("coin");
    this.salvGoldIcon.setScale(40 / this.salvGoldIcon.height);
    this.salvOreIcon.setTexture(`ore_${v.world}`).setDisplaySize(40, 40);
    const wGold = 46 + this.salvGold.width, wOre = 46 + this.salvOre.width, gap = 30;
    let x = X02 + 116 + (XW2 - 116) / 2 - (wGold + gap + wOre) / 2;
    this.salvGoldIcon.setX(x + 20);
    this.salvGold.setX(x + 46);
    x += wGold + gap;
    this.salvOreIcon.setX(x + 20);
    this.salvOre.setX(x + 46);
  }
  doLock() {
    const locked = toggleItemLock(this.item);
    this.scene.toast.show(locked ? STR.lockedMsg : STR.unlockedMsg, 1800);
    this.refresh();
  }
  askSalvage() {
    const it = this.item;
    if (!it || it.locked) return;
    this.confirm.show(it, salvageValue(it), economy.equippedBy(it.uid));
  }
  doSalvage() {
    const it = this.item;
    const v = it && salvage(it);
    if (!v) return;
    this.close();
    const ui = this.scene;
    ui.cameras.main.flash(160, 255, 200, 120);
    ui.rewardModal.show({
      top: { icon: itemIcon(it) },
      ribbon: "red",
      title: STR.salvagedTitle,
      subtitle: itemTitle(it),
      items: [
        { icon: "coin", text: STR.salvageGold(fmt(v.gold)), color: TXT.gold },
        { icon: `ore_${v.world}`, text: STR.salvageOre(v.minerals, WORLDS[v.world].mineral.name), color: TXT.main }
      ]
    });
  }
};
var SalvageConfirm = class extends Modal {
  constructor(scene, onYes) {
    super(scene, 380, 0.6);
    const s = scene;
    const TOP7 = 380, H3 = 520, CX02 = 70;
    this.add(cornerWindow(s, "ic_confirm", CX02, TOP7, W4 - CX02 * 2, H3, 90, 0.8).setInteractive());
    const warn = s.add.image(W4 / 2, TOP7 + 84, "ic_warn");
    warn.setScale(84 / warn.width);
    this.add(warn);
    this.add(txt(s, W4 / 2, TOP7 + 160, STR.salvageConfirmTitle, 28, "#ff9a8a", true).setOrigin(0.5).setStroke(STROKE2, 6));
    this.icon = s.add.image(W4 / 2 - 120, TOP7 + 222, "item_ring_0");
    this.name = txt(s, W4 / 2 - 80, TOP7 + 222, "", 21, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE2, 4);
    this.gets = txt(s, W4 / 2, TOP7 + 276, "", 18, TXT.gold, true).setOrigin(0.5);
    this.warn = txt(s, W4 / 2, TOP7 + 306, "", 16, "#ffb070", true).setOrigin(0.5, 0).setAlign("center").setWordWrapWidth(W4 - 220);
    this.add([this.icon, this.name, this.gets, this.warn]);
    this.add(new ArtButton(s, W4 / 2 - 112, TOP7 + H3 - 110, 200, 60, STR.cancel, () => this.close(), { art: "fs_btn_blue", fontSize: 20 }));
    this.add(new ArtButton(s, W4 / 2 + 112, TOP7 + H3 - 110, 200, 60, STR.salvageYes, () => {
      this.close();
      onYes();
    }, { art: "ep_btn_red", fontSize: 20 }));
    this.backdrop.on("pointerup", () => this.close());
  }
  show(it, v, owner) {
    this.icon.setTexture(itemIcon(it));
    fit(this.name.setText(itemTitle(it)).setColor(RARITY_TEXT[it.rarity]), 300);
    const total = 64 + 14 + this.name.displayWidth;
    const x0 = W4 / 2 - total / 2;
    centerArt(this.icon, x0 + 32, this.name.y, 60);
    this.name.setX(x0 + 78);
    fit(this.gets.setText(STR.salvageGetsLine(fmt(v.gold), v.minerals, WORLDS[v.world].mineral.name)), W4 - 220);
    this.warn.setText(owner ? STR.salvageWarnEquipped(owner.name) : STR.salvageWarn);
    this.open();
  }
};

// src/config/online.js
var ONLINE = {
  url: "https://sskbpynlfvdwhcvcndlm.supabase.co",
  key: "sb_publishable_f1lpLPk8gzO6M8hgLX7cJQ_w8Six99l",
  pushEveryMs: 45e3,
  // save na nuvem no máximo a cada 45 s (e sempre ao sair/minimizar)
  beta: true
  // esconde as ferramentas de teste (aparecem com ?teste na URL)
};

// src/systems/Cloud.js
var client = null;
var user = null;
var profile = null;
var pending = null;
var lastPush = 0;
var timer = null;
var lastShowcase = null;
function sb() {
  if (!client && window.supabase?.createClient) {
    client = window.supabase.createClient(ONLINE.url, ONLINE.key, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: "bomba-rural-auth" }
    });
  }
  return client;
}
var Cloud = {
  get user() {
    return user;
  },
  get profile() {
    return profile;
  },
  get online() {
    return !!user;
  },
  async session() {
    const c = sb();
    if (!c) return null;
    try {
      const { data } = await c.auth.getSession();
      user = data.session?.user || null;
    } catch (e) {
      user = null;
    }
    return user;
  },
  // Perfil do jogador; na primeira entrada cria com o apelido escolhido no cadastro.
  async ensureProfile() {
    if (!user) return null;
    const c = sb();
    const { data } = await c.from("profiles").select("*").eq("id", user.id).maybeSingle();
    if (data) {
      profile = data;
      return profile;
    }
    const nick = (user.user_metadata?.nickname || `Explorador${String(Math.floor(Math.random() * 9e3) + 1e3)}`).slice(0, 16);
    const ins = await c.from("profiles").insert({ id: user.id, nickname: nick }).select().single();
    if (ins.error) {
      const alt = `${nick.slice(0, 12)}${Math.floor(Math.random() * 900) + 100}`;
      const r2 = await c.from("profiles").insert({ id: user.id, nickname: alt }).select().single();
      profile = r2.data || null;
    } else profile = ins.data;
    return profile;
  },
  async nicknameFree(nick) {
    const c = sb();
    if (!c) return true;
    const { data, error } = await c.rpc("nickname_available", { nick });
    return error ? true : !!data;
  },
  // Troca o apelido (perfil do jogador). Devolve 'ok' | 'taken' | 'error'.
  async setNickname(nick) {
    if (!user) return "error";
    if (!await this.nicknameFree(nick)) return "taken";
    const { data, error } = await sb().from("profiles").update({ nickname: nick }).eq("id", user.id).select().maybeSingle();
    if (error || !data) return "error";
    profile = data;
    return "ok";
  },
  async signIn(email, password) {
    const { data, error } = await sb().auth.signInWithPassword({ email, password });
    if (error) throw error;
    user = data.user;
    return user;
  },
  // Cria a conta. Se o projeto pedir confirmação por e-mail, volta sem sessão (needsConfirm).
  async signUp(email, password, nickname) {
    const { data, error } = await sb().auth.signUp({
      email,
      password,
      options: { data: { nickname }, emailRedirectTo: location.origin + location.pathname }
    });
    if (error) throw error;
    user = data.session ? data.user : null;
    return { needsConfirm: !data.session };
  },
  async resetPassword(email) {
    const { error } = await sb().auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (error) throw error;
  },
  async signOut() {
    await this.flush();
    try {
      await sb()?.auth.signOut();
    } catch (e) {
    }
    user = null;
    profile = null;
  },
  async deleteAccount() {
    const { error } = await sb().rpc("delete_my_account");
    if (error) throw error;
    try {
      await sb().auth.signOut();
    } catch (e) {
    }
    user = null;
    profile = null;
  },
  // Save da nuvem: { data, client_saved_at } ou null.
  async loadSave() {
    if (!user) return null;
    const { data, error } = await sb().from("saves").select("data, client_saved_at").eq("user_id", user.id).maybeSingle();
    if (error) throw error;
    return data;
  },
  // Chamado a cada save local: guarda e envia no máximo a cada pushEveryMs.
  queue(saveObj, stats) {
    if (!user) return;
    pending = { saveObj, stats };
    const wait = lastPush + ONLINE.pushEveryMs - Date.now();
    if (wait <= 0) this.flush();
    else if (!timer) timer = setTimeout(() => {
      timer = null;
      this.flush();
    }, wait);
  },
  async flush() {
    if (!user || !pending) return;
    const { saveObj, stats } = pending;
    pending = null;
    lastPush = Date.now();
    const c = sb();
    try {
      await c.from("saves").upsert({
        user_id: user.id,
        data: saveObj,
        save_version: saveObj.version || 0,
        client_saved_at: saveObj.savedAt || Date.now()
      });
      if (profile && stats) {
        const row = {
          stages_cleared: stats.stages,
          best_power: stats.power,
          play_seconds: stats.play,
          abyss_best: stats.abyss,
          max_hero_level: stats.heroLvl,
          colossus_week: stats.colWeek,
          colossus_week_dmg: stats.colDmg,
          stars_total: stats.stars,
          premium_until: stats.premiumUntil || 0,
          pass_elite_season: stats.eliteSeason || 0
        };
        const sc = JSON.stringify(stats.showcase || null);
        if (sc !== lastShowcase) {
          row.showcase = stats.showcase;
        }
        const r = await c.from("profiles").update(row).eq("id", user.id);
        if (!r.error && row.showcase !== void 0) lastShowcase = sc;
      }
    } catch (e) {
      pending = pending || { saveObj, stats };
    }
  }
};

// src/systems/SaveSystem.js
function migrate(data) {
  if (!data.version) data.version = 1;
  if (data.version < 2) {
    data.cages = data.cages ?? BALANCE.gacha.startingCages;
    data.version = 2;
  }
  if (data.version < 3) {
    (data.heroes || []).forEach((h) => {
      h.rank = 2;
      h.alloc = {};
      h.energy = 1e9;
    });
    data.version = 3;
  }
  if (data.version < 4) {
    const spw = BALANCE.stage.stagesPerWorld;
    const g = Math.max(1, data.stage || 1);
    const world = Math.min(4, Math.floor((g - 1) / spw));
    const stage = g - world * spw > spw ? spw : g - world * spw;
    const progress = [0, 1, 2, 3, 4].map(() => [0, 0, 0, 0, 0]);
    for (let w = 0; w < world; w++) progress[0][w] = spw;
    progress[0][world] = Math.max(0, stage - 1);
    data.world = world;
    data.stage = stage;
    data.difficulty = 0;
    data.progress = progress;
    data.stagesCleared = g - 1;
    data.version = 4;
  }
  if (data.version < 5) {
    data.items = [];
    data.sealed = [];
    (data.heroes || []).forEach((h) => {
      h.gear = {};
    });
    data.version = 5;
  }
  if (data.version < 6) {
    (data.progress || []).forEach((row) => row.forEach((v, i) => {
      if (v >= 20) row[i] = 24;
    }));
    const starters = { "Pavio Curto": ["crusher", "fury"], "Dona Dinamite": ["deepPockets", "magnet"], "Z\xE9 Estopim": ["wideAura", "haste"] };
    (data.heroes || []).forEach((h) => {
      h.awaken = 0;
      if (starters[h.name]) h.abilities = starters[h.name].map((id) => ({ id, lvl: 1 }));
    });
    data.version = 6;
  }
  if (data.version < 7) {
    data.version = 7;
  }
  if (data.version < 8) {
    const starters = ["Pavio Curto", "Dona Dinamite", "Z\xE9 Estopim"];
    (data.heroes || []).forEach((h) => {
      h.gems = [null, null, null];
      if (starters.includes(h.name) && h.tradable === void 0) h.tradable = false;
    });
    data.gems = data.gems || {};
    data.version = 8;
  }
  if (data.version < 9) {
    data.stars = data.stars || {};
    (data.progress || []).forEach((row, d) => row.forEach((n, w) => {
      for (let s = 1; s <= n; s++) data.stars[`${d}-${w}-${s}`] = data.stars[`${d}-${w}-${s}`] || 1;
    }));
    data.starClaims = data.starClaims || {};
    data.version = 9;
  }
  if (data.version < 10) {
    data.version = 10;
  }
  if (data.version < 12) {
    const used = new Set((data.heroes || []).map((h) => h.name));
    (data.heroes || []).forEach((h) => {
      if (!FEMALE_ROLES.has(h.role) || typeof h.name !== "string") return;
      const [first, ...rest] = h.name.split(" ");
      const f = h.name === "Z\xE9 Estopim" ? "Lia" : NAME_TO_F[first];
      if (!f) return;
      let n = [f, ...rest].join(" ");
      if (used.has(n)) n = `${n} ${h.uid ?? ""}`.trim();
      used.delete(h.name);
      used.add(n);
      h.name = n;
    });
    data.version = 12;
  }
  if (data.version < 13) {
    const used = new Set((data.heroes || []).map((h) => h.name));
    (data.heroes || []).forEach((h) => {
      if (FEMALE_ROLES.has(h.role) || typeof h.name !== "string") return;
      const [first, ...rest] = h.name.split(" ");
      const m = h.name === "Dona Dinamite" ? "Z\xE9" : NAME_TO_M[first];
      if (!m) return;
      let n = [m, ...rest].join(" ");
      if (used.has(n)) n = `${n} ${h.uid ?? ""}`.trim();
      used.delete(h.name);
      used.add(n);
      h.name = n;
    });
    data.version = 13;
  }
  return data;
}
var SaveSystem = {
  lastSavedAt: null,
  onSaved: null,
  // Devolve true se carregou. Guarda a hora do último save em lastSavedAt.
  load(economy2) {
    try {
      const raw = localStorage.getItem(BALANCE.save.key);
      if (!raw) return false;
      const data = migrate(JSON.parse(raw));
      economy2.fromJSON(data);
      this.lastSavedAt = Number.isFinite(data.savedAt) ? data.savedAt : null;
      return true;
    } catch (e) {
      return false;
    }
  },
  save(economy2) {
    try {
      const data = { ...economy2.toJSON(), version: BALANCE.save.version, savedAt: Date.now() };
      localStorage.setItem(BALANCE.save.key, JSON.stringify(data));
      this.onSaved?.(data, economy2);
    } catch (e) {
    }
  },
  clear() {
    try {
      localStorage.removeItem(BALANCE.save.key);
    } catch (e) {
    }
  },
  start(economy2) {
    setInterval(() => this.save(economy2), BALANCE.save.intervalMs);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") this.save(economy2);
    });
    window.addEventListener("pagehide", () => this.save(economy2));
  }
};

// src/systems/PlayerProfile.js
var PROFILE = {
  maxLevel: 100,
  xpK: 16,
  // XP total para chegar ao nível L = xpK · (L − 1)²
  frames: [1, 10, 25, 50, 80]
  // nível que libera cada moldura: bronze, prata, ouro, imperial, mítica
};
function profileOf() {
  var _a;
  (_a = economy).profile ?? (_a.profile = { name: "", avatar: null, title: "novice", days: 0, lastDay: "" });
  return economy.profile;
}
function touchDay() {
  const p = profileOf();
  const t = todayKey();
  if (p.lastDay !== t) {
    p.lastDay = t;
    p.days = (p.days || 0) + 1;
  }
}
function displayName() {
  return (Cloud.profile?.nickname || profileOf().name || "Aventureiro").slice(0, 16);
}
function uniqueStages() {
  return economy.progress.reduce((s, row) => s + row.reduce((a, v) => a + v, 0), 0);
}
function bossesBeaten() {
  let n = 0;
  economy.progress.forEach((row) => row.forEach((v) => {
    if (v >= economy.spw) n++;
  }));
  return n;
}
function bestPlus() {
  return economy.items.reduce((m, it) => Math.max(m, it.plus || 0), economy.stats.maxPlus || 0);
}
function mythicHeroes() {
  return economy.heroes.filter((h) => h.rarity >= 4).length;
}
function colossusBestTier() {
  const best = economy.stats.colossusBestEver || 0;
  return BALANCE.colossus.tiers.filter((t) => best >= t).length;
}
function playerXp() {
  const st = economy.stats;
  return Math.floor(
    uniqueStages() * 20 + bossesBeaten() * 100 + (st.endlessBest || 0) * 30 + (st.levelUps || 0) * 2 + (st.summons || 0) * 5 + (st.forgeSuccess || 0) * 5 + (st.mythFormed || 0) * 1e3 + (st.objects || 0) / 50 + (profileOf().days || 0) * 50
  );
}
var xpAt = (L7) => PROFILE.xpK * (L7 - 1) * (L7 - 1);
function playerLevel() {
  const xp = playerXp();
  let L7 = Math.max(1, Math.min(PROFILE.maxLevel, Math.floor(Math.sqrt(xp / PROFILE.xpK)) + 1));
  while (L7 < PROFILE.maxLevel && xp >= xpAt(L7 + 1)) L7++;
  const max = L7 >= PROFILE.maxLevel;
  return { level: L7, xp, cur: max ? 1 : xp - xpAt(L7), need: max ? 1 : xpAt(L7 + 1) - xpAt(L7), max };
}
function frameTier(level = playerLevel().level) {
  let t = 0;
  PROFILE.frames.forEach((lv, i) => {
    if (level >= lv) t = i;
  });
  return t;
}
var TITLES = [
  { id: "novice", name: "Aprendiz Explorador", how: "Come\xE7a com ele", ok: () => true },
  { id: "normal", name: "Desbravador", how: "Libere a dificuldade Normal", ok: () => economy.difficultyAvailable(1) },
  { id: "hard", name: "Veterano do Dif\xEDcil", how: "Libere a dificuldade Dif\xEDcil", ok: () => economy.difficultyAvailable(2) },
  { id: "vhard", name: "Her\xF3i do Muito Dif\xEDcil", how: "Libere a dificuldade Muito Dif\xEDcil", ok: () => economy.difficultyAvailable(3) },
  { id: "inferno", name: "Explorador do Inferno", how: "Libere a dificuldade Inferno", ok: () => economy.difficultyAvailable(4) },
  { id: "boss", name: "Ca\xE7ador de Chefes", how: "Ven\xE7a 10 chefes", ok: () => bossesBeaten() >= 10 },
  { id: "abyss", name: "Senhor do Abismo", how: "Chegue \xE0 profundidade 50 no Abismo", ok: () => (economy.stats.endlessBest || 0) >= 50 },
  { id: "colossus", name: "Domador do Colosso", how: "Alcance a faixa 8 no Colosso", ok: () => colossusBestTier() >= 8 },
  { id: "forge", name: "Mestre Forjador", how: "Forje um item at\xE9 +10", ok: () => bestPlus() >= 10 },
  { id: "summon", name: "Grande Invocador", how: "Invoque 300 her\xF3is", ok: () => (economy.stats.summons || 0) >= 300 },
  { id: "mythic", name: "Dono de M\xEDtico", how: "Tenha um her\xF3i M\xEDtico", ok: () => mythicHeroes() > 0 || (economy.stats.mythFormed || 0) > 0 }
];
function currentTitle() {
  const t = TITLES.find((x) => x.id === profileOf().title);
  return t && t.ok() ? t : TITLES[0];
}
function avatarHero() {
  const p = profileOf();
  const h = economy.heroes.find((x) => x.uid === p.avatar);
  if (h) return h;
  return [...economy.heroes].sort((a, b) => b.rarity - a.rarity || b.level - a.level)[0] || null;
}
function highestStage() {
  for (let d = DIFFICULTIES.length - 1; d >= 0; d--) {
    for (let w = WORLDS.length - 1; w >= 0; w--) {
      const s = economy.progress[d][w];
      if (s > 0) return { d, w, s, text: `${DIFFICULTY_SHORT[d]} \xB7 ${w + 1}-${s}` };
    }
  }
  return { d: 0, w: 0, s: 0, text: "\u2014" };
}

// src/ui/textPrompt.js
function askText({ title, value = "", max = 16, hint = "" }) {
  return new Promise((resolve) => {
    const wrap = document.createElement("div");
    wrap.style.cssText = 'position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:rgba(8,2,16,.72);font-family:"Imperial Sans",Nunito,sans-serif';
    wrap.innerHTML = `
      <div style="width:min(88vw,380px);background:linear-gradient(#3a1660,#24093e);border:3px solid #e8b84a;
        border-radius:16px;padding:18px 18px 14px;box-shadow:0 0 0 2px #6a2aa0,0 10px 40px #000a;color:#fff">
        <div style="font:900 20px 'Imperial Title','Lilita One',sans-serif;color:#ffd86a;text-align:center;margin-bottom:10px"></div>
        <input maxlength="${max}" style="width:100%;box-sizing:border-box;font:800 18px inherit;padding:10px 12px;border-radius:10px;
          border:2px solid #b8862a;background:#160628;color:#fff;outline:none">
        <div class="hint" style="font-size:13px;color:#d8c8f0;margin:8px 2px 0;min-height:16px"></div>
        <div style="display:flex;gap:10px;margin-top:12px">
          <button data-no style="flex:1;padding:10px;border-radius:10px;border:2px solid #8a6ad8;background:#3a2068;color:#fff;font:800 16px inherit">Cancelar</button>
          <button data-ok style="flex:1;padding:10px;border-radius:10px;border:2px solid #fff0b0;background:linear-gradient(#ffd86a,#e0a020);color:#3a1c00;font:900 16px inherit">Salvar</button>
        </div>
      </div>`;
    wrap.querySelector("div > div").textContent = title;
    const input = wrap.querySelector("input");
    const hintEl = wrap.querySelector(".hint");
    input.value = value;
    hintEl.textContent = hint;
    const done = (v) => {
      wrap.remove();
      resolve(v);
    };
    wrap.querySelector("[data-no]").onclick = () => done(null);
    wrap.querySelector("[data-ok]").onclick = () => done(input.value);
    input.onkeydown = (e) => {
      if (e.key === "Enter") done(input.value);
      if (e.key === "Escape") done(null);
    };
    wrap.setHint = (t) => {
      hintEl.textContent = t;
    };
    document.body.appendChild(wrap);
    setTimeout(() => input.focus(), 50);
  });
}

// src/ui/PlayerProfileModal.js
var W5 = BALANCE.screen.width;
var PIECES = [
  "window",
  "crest",
  "frame0",
  "frame1",
  "frame2",
  "frame3",
  "frame4",
  "badge",
  "name",
  "ribbon",
  "xp",
  "xp_fill",
  "plaque",
  "pedestal",
  "medal",
  "medal_lock",
  "quill",
  "divider",
  "ic_stage",
  "ic_abyss",
  "ic_colossus",
  "ic_bosses",
  "ic_mythic",
  "ic_gold",
  "ic_days",
  "ic_forge",
  "ic_summons"
];
var PROFILE_ART = PIECES.map((n) => [`pp_${n}`, `assets/ui/perfil/${n}.webp`]);
var FRAME_IN = [[0.497, 0.497, 52], [0.497, 0.503, 52], [0.52, 0.487, 52], [0.491, 0.549, 49], [0.5, 0.53, 52]];
var INK2 = "#4a2a10";
var STROKE3 = "#1e0a36";
var Avatar = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y, r) {
    super(scene, x, y);
    this.r = r;
    this.bg = scene.add.circle(0, 0, r, 2361662);
    this.glow = scene.add.circle(0, r * 0.15, r * 0.8, 16777215, 0.12);
    this.hero = scene.add.sprite(0, 0, "hero0_down_0");
    this.frame = scene.add.image(0, 0, "pp_frame0");
    this.add([this.bg, this.frame, this.glow, this.hero]);
    scene.add.existing(this);
  }
  set(hero, tier) {
    const [fx, fy, fr] = FRAME_IN[tier];
    this.frame.setTexture(`pp_frame${tier}`);
    const k = this.r / fr;
    this.frame.setScale(k);
    this.frame.x = -(fx - 0.5) * this.frame.displayWidth;
    this.frame.y = -(fy - 0.5) * this.frame.displayHeight;
    this.hero.setVisible(!!hero);
    if (hero) {
      setHeroPortrait(this.hero, hero);
      this.hero.setScale(this.r * 1.75 / this.hero.height);
      this.hero.y = this.r * 0.05;
      this.glow.setFillStyle(RARITY_COLORS[hero.rarity], hero.rarity > 0 ? 0.28 : 0.12);
    }
    return this;
  }
};
var PlayerProfileModal = class extends Modal {
  constructor(scene) {
    super(scene, 400, 0.78);
    const s = scene;
    const WX3 = 30, WY = 70, WW4 = W5 - 60, WH4 = 1130;
    this.add(cornerWindow(s, "pp_window", WX3, WY, WW4, WH4, 80, 0.92).setInteractive());
    const crest = s.add.image(W5 / 2, WY + 6, "pp_crest").setOrigin(0.5, 0.42);
    crest.setScale(176 / crest.width);
    const shieldY = WY + 6 + (0.517 - 0.42) * crest.displayHeight;
    this.lvTag = txt(s, W5 / 2, shieldY - 24, STR.ppLevelTag, 15, "#ffe8a0", true).setOrigin(0.5).setStroke(STROKE3, 4);
    this.lvNum = s.add.text(W5 / 2, shieldY + 10, "1", { fontFamily: TITLE_FONT, fontSize: fs(44), color: "#ffffff" }).setOrigin(0.5).setStroke(STROKE3, 8);
    this.add([crest, this.lvTag, this.lvNum]);
    const AX = 186, AY = 322;
    this.avatar = new Avatar(s, AX, AY, 74);
    this.avatar.bg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
      Sfx.play("click");
      this.avatarPicker.show();
    });
    this.frameName = txt(s, AX, AY + 118, "", 15, "#e2d4ff", true).setOrigin(0.5).setStroke(STROKE3, 3);
    this.avatarHint = txt(s, AX, AY + 140, STR.ppAvatarHint, 13, TXT.dim).setOrigin(0.5);
    this.add([this.avatar, this.frameName, this.avatarHint]);
    const RX = 318, RW = 274;
    const plate = s.add.image(RX + RW / 2, 252, "pp_name");
    plate.setScale(RW / plate.width);
    this.name = txt(s, RX + RW / 2, 252, "", 23, "#ffffff", true).setOrigin(0.5).setStroke(STROKE3, 5);
    this.quill = s.add.image(RX + RW + 28, 252, "pp_quill").setDisplaySize(46, 46).setInteractive({ useHandCursor: true });
    this.quill.on("pointerup", () => {
      Sfx.play("click");
      this.editName();
    });
    const rib = s.add.image(RX + RW / 2 + 14, 326, "pp_ribbon");
    rib.setScale((RW + 40) / rib.width).setInteractive({ useHandCursor: true });
    rib.on("pointerup", () => {
      Sfx.play("click");
      this.titlePicker.show();
    });
    this.title = txt(s, RX + RW / 2 + 14, 318, "", 16, INK2, true).setOrigin(0.5);
    this.xpLabel = txt(s, RX + 6, 384, STR.ppXp, 15, "#ffe8a0", true).setOrigin(0, 0.5).setStroke(STROKE3, 3);
    this.xpNum = txt(s, RX + RW + 50, 384, "", 14, "#e2d4ff").setOrigin(1, 0.5);
    const XW5 = RW + 50;
    const xp = s.add.image(RX + XW5 / 2, 414, "pp_xp");
    xp.setScale(XW5 / xp.width);
    this.xpFill = s.add.image(RX + XW5 * 0.035, 414, "pp_xp_fill").setOrigin(0, 0.5);
    this.xpFill.setScale(XW5 * 0.93 / this.xpFill.width, xp.displayHeight * 0.5 / this.xpFill.height);
    this.xpFillW = this.xpFill.displayWidth;
    this.xpNext = txt(s, RX + XW5 / 2, 446, "", 13, "#d8c8f0").setOrigin(0.5);
    this.xpNextW = XW5;
    this.add([plate, this.name, this.quill, rib, this.title, this.xpLabel, this.xpNum, this.xpFill, xp, this.xpNext]);
    const div = s.add.image(W5 / 2, 488, "pp_divider");
    div.setScale((WW4 - 120) / div.width);
    const head = s.add.text(W5 / 2, 522, STR.ppRecords, { fontFamily: TITLE_FONT, fontSize: fs(26), color: "#ffd86a" }).setOrigin(0.5).setStroke(STROKE3, 6);
    this.add([div, head]);
    const PW2 = 292, PH2 = 92, PX0 = 60, GAP5 = 16;
    const pl = s.textures.get("pp_plaque").getSourceImage();
    const kp = PH2 / pl.height;
    this.records = ["stage", "bosses", "abyss", "colossus", "mythic", "summons", "forge", "gold", "days"].map((id, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const x = i === 8 ? W5 / 2 - PW2 / 2 : PX0 + col * (PW2 + GAP5);
      const y = 552 + row * (PH2 + 10);
      const bg = s.add.nineslice(x, y, "pp_plaque", null, PW2 / kp, pl.height, 175, 30, 0, 0).setOrigin(0).setScale(kp);
      const ic = s.add.image(x + 0.147 * pl.width * kp, y + PH2 / 2, `pp_ic_${id}`);
      ic.setScale(50 / Math.max(ic.width, ic.height));
      const val = txt(s, x + 104, y + 34, "", 20, INK2, true).setOrigin(0, 0.5);
      const lab = txt(s, x + 104, y + 62, STR.ppRec[id], 13, "#6a4a2a", true).setOrigin(0, 0.5);
      fit(lab, PW2 - 118);
      this.add([bg, ic, val, lab]);
      return { id, val, w: PW2 - 118 };
    });
    this.add(new ArtButton(s, W5 / 2, 1122, 200, 60, STR.close, () => this.close(), { art: "fs_btn_blue", fontSize: 20 }));
    this.backdrop.on("pointerup", () => this.close());
    this.avatarPicker = new AvatarPicker(s, () => this.refresh());
    this.titlePicker = new TitlePicker(s, () => this.refresh());
  }
  show() {
    this.refresh();
    this.open();
  }
  refresh() {
    const lv = playerLevel();
    const tier = frameTier(lv.level);
    this.lvNum.setText(String(lv.level));
    this.avatar.set(avatarHero(), tier);
    this.frameName.setText(STR.ppFrames[tier]);
    fit(this.name.setText(displayName()), 240);
    fit(this.title.setText(currentTitle().name), 250);
    this.xpNum.setText(lv.max ? STR.ppMax : `${fmtShort(lv.cur)} / ${fmtShort(lv.need)} XP`);
    this.xpFill.setCrop(0, 0, this.xpFill.width * Math.min(1, lv.cur / lv.need), this.xpFill.height);
    const nextTier = PROFILE.frames[tier + 1];
    fit(this.xpNext.setText(nextTier ? STR.ppNextFrame(STR.ppFrames[tier + 1], nextTier) : STR.ppAllFrames), this.xpNextW);
    const st = economy.stats;
    const v = {
      stage: highestStage().text,
      bosses: fmt(bossesBeaten()),
      abyss: st.endlessBest ? STR.ppDepth(st.endlessBest) : "\u2014",
      colossus: colossusBestTier() ? STR.ppTier(colossusBestTier()) : "\u2014",
      mythic: fmt(mythicHeroes()),
      summons: fmt(st.summons || 0),
      forge: fmt(st.forgeSuccess || 0),
      gold: fmtShort(economy.totalGold),
      days: fmt(profileOf().days || 1)
    };
    this.records.forEach((r) => fit(r.val.setText(v[r.id]), r.w));
  }
  async editName() {
    const cur = displayName();
    const v = await askText({ title: STR.ppNameTitle, value: cur, max: 16, hint: STR.ppNameHint });
    if (v === null) return;
    const nick = v.trim().replace(/\s+/g, " ");
    if (!/^[A-Za-zÀ-ÿ0-9_ ]{3,16}$/.test(nick)) {
      this.scene.toast.show(STR.ppNameBad, 2200);
      return;
    }
    if (Cloud.online) {
      const r = await Cloud.setNickname(nick);
      if (r === "taken") {
        this.scene.toast.show(STR.ppNameTaken, 2200);
        return;
      }
      if (r !== "ok") {
        this.scene.toast.show(STR.ppNameErr, 2200);
        return;
      }
    }
    profileOf().name = nick;
    SaveSystem.save(economy);
    this.refresh();
    economy.emit("profile");
    this.scene.toast.show(STR.ppNameOk, 1600);
  }
};
var AvatarPicker = class extends Modal {
  constructor(scene, onPick) {
    super(scene, 410, 0.6);
    const s = scene;
    this.onPick = onPick;
    this.page = 0;
    this.add(cornerWindow(s, "pp_window", 40, 190, W5 - 80, 900, 80, 0.92).setInteractive());
    this.add(txt(s, W5 / 2, 268, STR.ppPickAvatar, 24, "#ffd86a", true).setOrigin(0.5).setStroke(STROKE3, 5));
    this.cells = [];
    for (let i = 0; i < 12; i++) {
      const c = i % 3, r = Math.floor(i / 3);
      const x = 172 + c * 188, y = 380 + r * 160;
      const av = new Avatar(s, x, y, 52);
      const nm = txt(s, x, y + 72, "", 14, TXT.main, true).setOrigin(0.5).setStroke(STROKE3, 3);
      av.bg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
        if (!av.heroRef) return;
        Sfx.play("click");
        profileOf().avatar = av.heroRef.uid;
        SaveSystem.save(economy);
        this.close();
        this.onPick();
        economy.emit("profile");
      });
      this.add([av, nm]);
      this.cells.push({ av, nm });
    }
    this.prevBtn = new ArtButton(s, 200, 1010, 90, 54, "\u2039", () => this.turn(-1), { art: "fs_btn_blue", fontSize: 26 });
    this.pageTxt = txt(s, 282, 1010, "", 18, "#e2d4ff", true).setOrigin(0.5);
    this.nextBtn = new ArtButton(s, 364, 1010, 90, 54, "\u203A", () => this.turn(1), { art: "fs_btn_blue", fontSize: 26 });
    this.add([
      this.prevBtn,
      this.pageTxt,
      this.nextBtn,
      new ArtButton(s, 530, 1010, 150, 56, STR.close, () => this.close(), { art: "fs_btn_blue", fontSize: 18 })
    ]);
    this.backdrop.on("pointerup", () => this.close());
  }
  heroList() {
    return [...economy.heroes].sort((a, b) => b.rarity - a.rarity || b.level - a.level);
  }
  pages() {
    return Math.max(1, Math.ceil(this.heroList().length / 12));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, this.pages());
    this.refresh();
  }
  show() {
    this.page = 0;
    this.refresh();
    this.open();
  }
  refresh() {
    const tier = frameTier();
    const cur = avatarHero();
    const l = this.heroList().slice(this.page * 12, this.page * 12 + 12);
    this.cells.forEach((c, i) => {
      const h = l[i] || null;
      c.av.heroRef = h;
      c.av.setVisible(!!h);
      c.nm.setVisible(!!h);
      if (!h) return;
      c.av.set(h, h === cur ? tier : 0);
      fit(c.nm.setText(h.name).setColor(h === cur ? "#ffd86a" : RARITY_TEXT[h.rarity]), 170);
    });
    const many = this.pages() > 1;
    [this.prevBtn, this.nextBtn, this.pageTxt].forEach((o) => o.setVisible(many));
    this.pageTxt.setText(`${this.page + 1}/${this.pages()}`);
  }
};
var TitlePicker = class extends Modal {
  constructor(scene, onPick) {
    super(scene, 410, 0.6);
    const s = scene;
    this.add(cornerWindow(s, "pp_window", 40, 120, W5 - 80, 1040, 80, 0.92).setInteractive());
    this.add(txt(s, W5 / 2, 196, STR.ppPickTitle, 24, "#ffd86a", true).setOrigin(0.5).setStroke(STROKE3, 5));
    const rib = s.textures.get("pp_ribbon").getSourceImage();
    this.rows = TITLES.map((t, i) => {
      const y = 256 + i * 72;
      const bg = s.add.image(W5 / 2, y + 26, "pp_ribbon");
      bg.setScale(420 / rib.width, 62 / rib.height).setInteractive({ useHandCursor: true });
      const name = txt(s, W5 / 2, y + 18, t.name, 17, INK2, true).setOrigin(0.5);
      const how = txt(s, W5 / 2, y + 40, t.how, 12, "#6a4a2a", true).setOrigin(0.5);
      const lock = s.add.image(W5 / 2 + 196, y + 26, "pp_medal_lock").setDisplaySize(36, 40);
      const on = s.add.image(W5 / 2 - 196, y + 26, "pp_medal").setDisplaySize(36, 40);
      bg.on("pointerup", () => {
        if (!t.ok()) {
          s.toast.show(t.how, 1800);
          return;
        }
        Sfx.play("click");
        profileOf().title = t.id;
        SaveSystem.save(economy);
        this.close();
        onPick();
        economy.emit("profile");
      });
      fit(how, 330);
      this.add([bg, name, how, lock, on]);
      return { t, bg, name, how, lock, on };
    });
    this.add(new ArtButton(s, W5 / 2, 1076, 200, 58, STR.close, () => this.close(), { art: "fs_btn_blue", fontSize: 19 }));
    this.backdrop.on("pointerup", () => this.close());
  }
  show() {
    const cur = currentTitle().id;
    this.rows.forEach((r) => {
      const ok = r.t.ok();
      r.bg.setAlpha(ok ? 1 : 0.45);
      r.name.setAlpha(ok ? 1 : 0.6);
      r.how.setVisible(!ok || r.t.id === cur);
      r.how.setText(r.t.id === cur ? STR.ppTitleNow : r.t.how);
      r.lock.setVisible(!ok);
      r.on.setVisible(r.t.id === cur);
    });
    this.open();
  }
};

// src/scenes/PreloadScene.js
var PreloadScene = class extends Phaser.Scene {
  constructor() {
    super("Preload");
  }
  preload() {
    const W33 = this.scale.width, H3 = this.scale.height;
    const bw = Math.round(W33 * 0.6), bh = Math.round(H3 * 0.012);
    const x = (W33 - bw) / 2, y = Math.round(H3 * 0.55);
    const title = this.add.text(W33 / 2, y - bh * 4, "Bomba Rural", { fontFamily: '"Imperial Title", Georgia, serif', fontSize: `${Math.round(W33 * 0.075)}px`, color: "#ffd86a" }).setOrigin(0.5).setStroke("#3a1a04", Math.round(W33 * 0.01));
    const back = this.add.rectangle(x, y, bw, bh, 1182238).setOrigin(0, 0.5).setStrokeStyle(Math.max(2, bh * 0.2), 8016920);
    const fill = this.add.rectangle(x + 2, y, 0, bh - 4, 15775792).setOrigin(0, 0.5);
    this.load.on("progress", (v) => {
      fill.width = Math.max(0, (bw - 4) * v);
    });
    this.load.once("complete", () => {
      title.destroy();
      back.destroy();
      fill.destroy();
    });
    for (const a of ASSET_MANIFEST) {
      if (a.file) this.load.image(a.key, `assets/${a.file}`);
    }
    loadHd(this, economy.arenaScene, economy.heroes);
    loadIcons(this, economy.items);
    this.load.image("bag_icon", "assets/ui/bag/icon.png");
    for (const [k, f] of [...HERO_SHEET_ART, ...ITEM_PICKER_ART, ...ITEM_CARD_ART, ...PROFILE_ART]) this.load.image(k, f);
    this.load.on("loaderror", (file) => console.warn("Arte n\xE3o encontrada, usando a gerada:", file.key));
  }
  create() {
    for (const [k] of [...HERO_SHEET_ART, ...ITEM_PICKER_ART, ...ITEM_CARD_ART, ...PROFILE_ART]) if (this.textures.exists(k)) this.textures.get(k).setFilter(Phaser.Textures.FilterMode.LINEAR);
    setupHd(this);
    generateAllTextures(this);
    setupIcons(this);
    createAnimations(this);
    for (const [key, alt] of [["bag_icon", "ui_chest"], ["essence", "star"], ["icon_ranking", "icon_trophy"], ["icon_clan", "icon_trophy"]]) {
      if (this.textures.exists(key) || !this.textures.exists(alt)) continue;
      const src = this.textures.get(alt).getSourceImage();
      if (src instanceof HTMLCanvasElement) this.textures.addCanvas(key, src);
      else this.textures.addImage(key, src);
    }
    if (this.textures.exists("bag_icon")) this.textures.get("bag_icon").setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.scene.start("Battle");
  }
};

// src/systems/MythShards.js
var M = BALANCE.mythShards;
var shardsNeed = () => M.need;
var shardCount = () => economy.mythShards || 0;
function addShards(n, origin = "") {
  n = Math.floor(n);
  if (n <= 0) return 0;
  economy.mythShards = (economy.mythShards || 0) + n;
  economy.bump("mythShards", n);
  if (origin) economy.bump(`mythShards_${origin}`, n);
  economy.emit("currency");
  return n;
}
function bossShards(d, first) {
  return addShards((first ? M.bossFirst : M.bossRepeat)[d] || 0, "boss");
}
function colossusShards(tier) {
  return addShards(Math.max(0, tier - M.colossusFromTier + 1), "colossus");
}
function abyssShards(depth, newRecord) {
  if (depth < M.abyssFrom) return 0;
  const want = (depth % M.abyssEvery === 0 ? 1 : 0) + (newRecord ? M.abyssRecord : 0);
  if (!want) return 0;
  const day = todayKey();
  if (economy.stats.mythAbyssDay !== day) {
    economy.stats.mythAbyssDay = day;
    economy.stats.mythAbyssToday = 0;
  }
  const left = Math.max(0, M.abyssDailyCap - (economy.stats.mythAbyssToday || 0));
  const n = Math.min(want, left);
  economy.stats.mythAbyssToday = (economy.stats.mythAbyssToday || 0) + n;
  return addShards(n, "abyss");
}
var canFormMythic = () => shardCount() >= M.need && !economy.rosterFull();
function formMythic(role) {
  if (!canFormMythic()) return null;
  economy.mythShards -= M.need;
  const hero = createRandomHero(4, role);
  economy.bump("mythFormed");
  economy.emit("roster");
  economy.emit("teams");
  economy.emit("currency");
  return hero;
}

// src/systems/Bombs.js
var BombSystem = class {
  constructor(scene, grid) {
    this.scene = scene;
    this.grid = grid;
    this.bombPool = scene.add.group({ classType: Phaser.GameObjects.Sprite, maxSize: 80 });
    this.boomPool = scene.add.group({ classType: Phaser.GameObjects.Sprite, maxSize: 300 });
  }
  // O herói planta uma bomba no tile onde está.
  plant(hero) {
    const { grid } = this;
    const st = hero.stats;
    const attack = hero.attack;
    const ab = st.abil;
    const aura = hero.aura;
    const range = hero.range;
    const fo = BALANCE.attributes.range.falloff;
    const pierce = hero.pierce;
    const hit = grid.cross(hero.tx, hero.ty, range, pierce);
    const planned = hit.objects.map((o) => {
      const dmg = hero.dmgVs(o, attack) * (fo[(hit.dist.get(o) || 1) - 1] ?? 0.25);
      o.pending += dmg;
      return { o, dmg };
    });
    const p = grid.toWorld(hero.tx, hero.ty);
    const painted = this.scene.anims.exists("bombp_fuse");
    const sprite = this.bombPool.get(p.x, p.y, painted ? "bombp" : "bomb_0");
    if (sprite) {
      if (painted) sprite.setTexture("bombp", 0);
      sprite.setActive(true).setVisible(true).setScale(0).setDepth(this.scene.depthFor(hero.ty, 2));
      sprite.play(painted ? "bombp_fuse" : "bomb_fuse");
      this.scene.tweens.add({ targets: sprite, scale: BALANCE.grid.spriteScale, duration: 120, ease: "Back.easeOut" });
    }
    const bomb = {
      x: hero.tx,
      y: hero.ty,
      attack,
      range,
      pierce,
      owner: hero,
      penetration: st.penetration / 100,
      critChance: st.critChance / 100,
      critDamage: st.critDamage / 100,
      crusher: ab.crusher || 0,
      execute: ab.execute || 0,
      chainBonus: ab.chain || 0,
      shrapnel: ab.shrapnel || 0,
      double: ab.double || 0,
      chained: false,
      echo: false,
      planned,
      sprite,
      exploded: false,
      timer: null
    };
    grid.bombs[grid.idx(bomb.x, bomb.y)] = bomb;
    const fuse2 = BALANCE.bomb.fuseMs * (1 - st.cooldown / 100) * (1 - aura.fusePct);
    bomb.timer = this.scene.time.delayedCall(fuse2, () => this.explode(bomb));
    if (painted && sprite) {
      bomb.warn = this.scene.time.delayedCall(Math.max(0, fuse2 - 400), () => {
        if (bomb.sprite === sprite && !bomb.exploded) sprite.play("bombp_warn");
      });
    }
    return bomb;
  }
  // Dano de uma bomba num objeto, com dureza, crítico e habilidades.
  damageFor(bomb, o, mult) {
    let dmg = bomb.attack * (1 - o.armor * (1 - bomb.penetration)) * mult;
    if (bomb.crusher && (o.type === "rock" || o.type === "vein")) dmg *= 1 + bomb.crusher;
    if (bomb.execute && o.hp / o.maxHp < 0.35) dmg *= 1 + bomb.execute;
    if (bomb.chained && bomb.chainBonus) dmg *= 1 + bomb.chainBonus;
    return dmg;
  }
  explode(bomb) {
    if (bomb.exploded) return;
    bomb.exploded = true;
    bomb.timer?.remove(false);
    bomb.warn?.remove(false);
    const { grid, scene } = this;
    if (!bomb.echo) {
      grid.bombs[grid.idx(bomb.x, bomb.y)] = null;
      this.hideBomb(bomb);
      bomb.planned.forEach((t) => {
        t.o.pending = Math.max(0, t.o.pending - t.dmg);
      });
    }
    if (scene.stageClearing) {
      if (!bomb.echo) bomb.owner.onBombExploded();
      return;
    }
    const crit = Math.random() < bomb.critChance;
    const mult = crit ? 1 + bomb.critDamage : 1;
    const hit = grid.cross(bomb.x, bomb.y, bomb.range, bomb.pierce);
    hit.tiles.forEach((t) => {
      const d = Math.abs(t.x - bomb.x) + Math.abs(t.y - bomb.y);
      this.showBoom(t.x, t.y, crit, d, bomb.range);
    });
    const fo = BALANCE.attributes.range.falloff;
    hit.objects.forEach((o) => scene.damageObject(o, this.damageFor(bomb, o, mult * (fo[(hit.dist.get(o) || 1) - 1] ?? 0.25)), bomb.owner, crit));
    hit.bombs.forEach((b) => scene.time.delayedCall(BALANCE.bomb.chainDelayMs, () => {
      b.chained = true;
      this.explode(b);
    }));
    if (bomb.shrapnel && Math.random() < bomb.shrapnel) {
      for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const x = bomb.x + dx;
        const y = bomb.y + dy;
        if (!grid.inBounds(x, y) || grid.isPillar(x, y)) continue;
        this.showBoom(x, y, false, 1, 2);
        const o = grid.objectAt(x, y);
        if (o) scene.damageObject(o, this.damageFor(bomb, o, mult) * 0.4, bomb.owner, crit);
      }
    }
    if (!bomb.echo && bomb.double && Math.random() < bomb.double) {
      const echo = { ...bomb, echo: true, exploded: false, timer: null, chained: false };
      scene.time.delayedCall(320, () => this.explode(echo));
    }
    if (bomb.echo) return;
    Sfx.play(crit ? "crit" : "boom");
    if (crit) {
      economy.bump("crits");
      scene.cameras.main.shake(BALANCE.juice.shakeMs * 1.5, BALANCE.juice.shakeIntensity * 2);
    } else {
      scene.cameras.main.shake(BALANCE.juice.shakeMs, BALANCE.juice.shakeIntensity);
    }
    bomb.owner.onBombExploded();
  }
  hideBomb(bomb) {
    if (!bomb.sprite) return;
    bomb.sprite.stop();
    this.scene.tweens.killTweensOf(bomb.sprite);
    this.bombPool.killAndHide(bomb.sprite);
    bomb.sprite = null;
  }
  // d = distância do centro (0 = onde estava a bomba); range = alcance da bomba.
  showBoom(x, y, crit, d = 0, range = 1) {
    const painted = this.scene.anims.exists("boomp_center");
    const go = () => {
      const p = this.grid.toWorld(x, y);
      const s = this.boomPool.get(p.x, p.y, painted ? "boomp" : "boom_0");
      if (!s) return;
      const base = BALANCE.grid.spriteScale;
      const fall = painted ? 1.65 - 0.3 * Math.min(1, d / Math.max(1, range)) : 1;
      const k = fall * (crit ? 1.18 : 1) * (painted ? Phaser.Math.FloatBetween(0.92, 1.08) : 1);
      s.setActive(true).setVisible(true).setScale(base * k).setAngle(painted ? Phaser.Math.Between(0, 3) * 90 + Phaser.Math.Between(-12, 12) : 0).setFlipX(painted && Math.random() < 0.5).setDepth(this.scene.depthFor(y, d === 0 ? 8.5 : 8));
      if (crit) s.setTint(painted ? 16752784 : 16756896);
      else s.clearTint();
      s.play({ key: painted ? "boomp_center" : "boom", frameRate: painted ? Phaser.Math.Between(17, 22) : 16 });
      s.once("animationcomplete", () => this.boomPool.killAndHide(s));
    };
    if (painted && d > 0) this.scene.time.delayedCall(d * 28, go);
    else go();
  }
  // Some com todas as bombas (fim de fase), sem explodir.
  clearAll() {
    this.grid.bombs.forEach((b) => {
      if (!b) return;
      b.exploded = true;
      b.timer?.remove(false);
      this.hideBomb(b);
    });
    this.grid.bombs.fill(null);
  }
};

// src/systems/Loot.js
var HUD = BALANCE.layout.hud;
var LootSystem = class {
  constructor(scene) {
    this.scene = scene;
    this.pool = scene.add.group({ classType: Phaser.GameObjects.Image, maxSize: 140 });
  }
  goldFor(obj, collectMult) {
    const L7 = BALANCE.loot;
    if (economy.mode === "endless") {
      return Math.max(1, Math.round(L7.goldPerHp * obj.maxHp * L7.typeMult[obj.type] * 0.5 * collectMult * (1 + economy.treeSum("goldPct"))));
    }
    const gi = economy.globalIndex();
    const stageMult = 1 + L7.rewardGrowthPerStage * (gi - 1) * 0.25;
    const diffMult = BALANCE.difficulties[economy.difficulty].reward / BALANCE.difficulties[economy.difficulty].hp;
    const treeMult = 1 + economy.treeSum("goldPct") + economy.albumGoldPct();
    return Math.max(1, Math.round(L7.goldPerHp * obj.maxHp * L7.typeMult[obj.type] * stageMult * diffMult * collectMult * treeMult));
  }
  drop(obj, x, y, owner) {
    const collectMult = this.scene.collectMult(obj);
    const luck = owner ? owner.luckNow / 100 : 0;
    const ab = owner ? owner.stats.abil : {};
    const lucky = Math.random() < luck;
    const amount = Math.round(this.goldFor(obj, collectMult) * (lucky ? 2 : 1) * (1 + (ab.deepPockets || 0)));
    economy.addGold(amount);
    this.scene.stageGold += amount;
    this.scene.tickGold += amount;
    const coins = Phaser.Math.Clamp(Math.ceil(amount / 3), 1, BALANCE.loot.maxCoinsPerDrop);
    for (let i = 0; i < coins; i++) this.fly("coin", x, y, i, HUD.gold, "coin-arrive");
    this.scene.game.events.emit("gold-gain", amount);
    if (lucky) this.floatText(x, y - 26, STR.lucky, "#8fe07a");
    if (ab.crystalNose && Math.random() < ab.crystalNose) {
      economy.addCrystals(1);
      this.fly("crystal", x, y, 2, HUD.crystal, "crystal-arrive");
    }
    const gemChance = obj.type === "vein" ? BALANCE.gems.veinChance : obj.type === "chest" ? BALANCE.gems.chestChance : 0;
    if (gemChance && Math.random() < gemChance + luck * 0.5) {
      const key = addRandomGem();
      this.fly(`gem_${key.split(":")[0]}`, x, y, 5, HUD.bag, "gem-arrive");
      this.floatText(x, y - 140, STR.plusGem, "#ffa0d8");
    }
    if (obj.type === "vein" && Math.random() < (BALANCE.loot.veinMineralChance ?? 1) + luck) {
      const dbl = lucky || Math.random() < (ab.prospector || 0);
      const n = BALANCE.loot.veinMineral * (dbl ? 2 : 1);
      economy.addMineral(economy.arenaWorld, n);
      this.fly(`ore_${economy.arenaWorld}`, x, y, 1, HUD.ore, "ore-arrive");
    }
    if (obj.type === "chest") {
      const bonus = luck + economy.treeSum("chestPct") + (ab.treasure || 0);
      if (Math.random() < sealedChestChance(bonus)) {
        const ex = economy.mode === "endless" && Math.random() < BALANCE.items.exclusive.abyssChance;
        economy.addSealed(1, currentItemLevel(), economy.arenaWorld, ex);
        this.fly("sealed", x, y, 4, HUD.bag, "sealed-arrive");
        this.floatText(x, y - 112, STR.plusSealed, "#e8c890");
      }
      if (Math.random() < BALANCE.loot.chestKeyChance + bonus) {
        economy.addKeys(1);
        this.fly("key", x, y, 3, HUD.bag, "key-arrive");
        this.floatText(x, y - 84, STR.plusKey, "#ffe066");
      }
      if (Math.random() < BALANCE.loot.chestCrystalChance + luck * BALANCE.loot.chestLuckShare.crystal) {
        economy.addCrystals(1);
        this.fly("crystal", x, y, 1, HUD.crystal, "crystal-arrive");
        this.floatText(x, y - 28, STR.plusCrystal, "#9fe8ff");
      }
      if (Math.random() < BALANCE.loot.chestCageChance + luck * BALANCE.loot.chestLuckShare.cage) {
        economy.addCages(1);
        this.fly("cage", x, y, 2, HUD.cage, "cage-arrive");
        this.floatText(x, y - 56, STR.plusCage, TXT.main);
      }
    }
  }
  // Recompensa da fase concluída (voa do centro da arena).
  stageReward(crystals, cages, keys = 0) {
    if (keys > 0) economy.addKeys(keys);
    const L7 = BALANCE.layout;
    const x = BALANCE.screen.width / 2;
    const y = L7.arenaY + L7.arenaH / 2 + 60;
    if (crystals > 0) {
      economy.addCrystals(crystals);
      for (let i = 0; i < crystals; i++) this.fly("crystal", x, y, i, HUD.crystal, "crystal-arrive");
    }
    if (cages > 0) {
      economy.addCages(cages);
      for (let i = 0; i < cages; i++) this.fly("cage", x, y, i + 1, HUD.cage, "cage-arrive");
    }
  }
  fly(key, x, y, i, target, event) {
    const { scene } = this;
    const img = this.pool.get(x, y, key);
    if (!img) return;
    img.setTexture(key).setActive(true).setVisible(true).setScale(3).setDepth(3e3).setAlpha(1);
    const jumpX = x + Phaser.Math.Between(-22, 22);
    scene.tweens.add({
      targets: img,
      x: jumpX,
      y: y - Phaser.Math.Between(24, 40),
      duration: 180,
      ease: "Quad.easeOut",
      delay: i * 40,
      onComplete: () => {
        scene.tweens.add({
          targets: img,
          x: target[0],
          y: target[1],
          scale: 2,
          duration: BALANCE.loot.coinFlyMs,
          ease: "Cubic.easeIn",
          onComplete: () => {
            this.pool.killAndHide(img);
            scene.game.events.emit(event);
          }
        });
      }
    });
  }
  floatText(x, y, text2, color = TXT.gold) {
    const t = this.scene.add.text(x, y - 10, text2, {
      fontFamily: FONT,
      fontSize: fs(22),
      color,
      stroke: "#12081c",
      strokeThickness: 5
    }).setOrigin(0.5).setDepth(3100);
    this.scene.tweens.add({
      targets: t,
      y: y - 50,
      alpha: 0,
      duration: 800,
      ease: "Quad.easeOut",
      onComplete: () => t.destroy()
    });
  }
};
function sealedChestChance(bonus) {
  const I2 = BALANCE.items;
  return Math.min(I2.chestSealedMax ?? 1, I2.chestSealedChance + bonus * (I2.chestSealedLuckShare ?? 1));
}

// src/systems/Pathfinding.js
var DIRS2 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function bfs(grid, sx, sy) {
  const n = grid.cols * grid.rows;
  const dist = new Int32Array(n).fill(-1);
  const prev = new Int32Array(n).fill(-1);
  const start = grid.idx(sx, sy);
  const queue2 = new Int32Array(n);
  let head = 0;
  let tail = 0;
  dist[start] = 0;
  queue2[tail++] = start;
  while (head < tail) {
    const cur = queue2[head++];
    const cx = cur % grid.cols;
    const cy = (cur - cx) / grid.cols;
    for (const [dx, dy] of DIRS2) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (!grid.isWalkable(nx, ny)) continue;
      const ni = grid.idx(nx, ny);
      if (dist[ni] !== -1) continue;
      dist[ni] = dist[cur] + 1;
      prev[ni] = cur;
      queue2[tail++] = ni;
    }
  }
  return { dist, prev, start };
}
function buildPath(prev, start, target) {
  const path = [];
  let c = target;
  while (c !== start && c !== -1) {
    path.push(c);
    c = prev[c];
  }
  return path.reverse();
}

// src/systems/BomberAI.js
var STATE = {
  SEARCH: "SEARCH",
  WALK: "WALK",
  PLANT: "PLANT",
  FLEE: "FLEE",
  WAIT: "WAIT",
  IDLE: "IDLE",
  PAUSED: "PAUSED",
  TIRED: "TIRED"
};
var HERO_OFFSET_Y = -8;
var AURA_COLOR = 7336191;
var Bomber = class {
  constructor(scene, hero, tx, ty) {
    this.scene = scene;
    this.grid = scene.grid;
    this.hero = hero;
    this.uid = hero.uid;
    this.tx = tx;
    this.ty = ty;
    this.dir = "down";
    this.state = STATE.PAUSED;
    this.activeBombs = 0;
    this.plan = null;
    this.token = 0;
    this.leaving = false;
    this.refreshStats();
    const p = this.grid.toWorld(tx, ty);
    this.body = scene.add.container(p.x, p.y).setDepth(scene.depthFor(ty, 5));
    if (this.stats.auraRadius) {
      const r = (this.stats.auraRadius + 0.5) * this.grid.tile;
      this.ring = scene.add.circle(0, 0, r, AURA_COLOR, 0.08).setStrokeStyle(3, AURA_COLOR, 0.6).setVisible(false).setAlpha(0);
      this.body.add(this.ring);
    }
    if (hero.rarity > 0) {
      this.glow = scene.add.ellipse(0, 14, 40, 14, RARITY_COLORS[hero.rarity], 0.55);
      this.body.add(this.glow);
      scene.tweens.add({ targets: this.glow, alpha: 0.25, duration: 700, yoyo: true, repeat: -1 });
    }
    this.buff = scene.add.container(0, 0);
    if (scene.textures.exists("fx_glow")) {
      this.buff.add(scene.add.image(0, HERO_OFFSET_Y, "fx_glow").setScale(2.6).setTint(AURA_COLOR).setAlpha(0.7));
    }
    this.buff.add(scene.add.ellipse(0, 15, 50, 18, AURA_COLOR, 0.28).setStrokeStyle(3, AURA_COLOR, 1));
    this.buff.setVisible(false).setAlpha(0);
    this.buffed = false;
    this.body.add(this.buff);
    this.sheet = heroSheet(scene, hero);
    this.sprite = this.sheet ? scene.add.sprite(0, HERO_OFFSET_Y, this.sheet, HD_HEROES.idleFrame) : scene.add.sprite(0, HERO_OFFSET_Y, this.tex("down", 0));
    this.baseScale = this.sheet ? HD_HEROES.fieldScale : BALANCE.grid.spriteScale;
    this.sprite.setScale(this.baseScale);
    this.body.add(this.sprite);
  }
  tex(dir, f) {
    return `hero${this.hero.palette}_${dir}_${f}`;
  }
  anim(name) {
    return heroAnim(this.hero, name);
  }
  refreshStats() {
    this.stats = statsOf(this.hero);
  }
  // Ponto no meio do boneco (para o toque no campo).
  get center() {
    return { x: this.body.x, y: this.body.y + HERO_OFFSET_Y - 8 };
  }
  // Mostra a área da aura por alguns segundos (só Engenheiros têm). Devolve false se não tem aura.
  showAura(ms = 3e3) {
    if (!this.ring || this.dead) return false;
    const tw = this.scene.tweens;
    tw.killTweensOf(this.ring);
    this.ring.setVisible(true);
    tw.add({ targets: this.ring, alpha: 1, duration: 180 });
    tw.add({ targets: this.ring, alpha: 0, delay: ms, duration: 450, onComplete: () => this.ring?.setVisible(false) });
    return true;
  }
  // Liga/desliga o brilho de "recebendo aura" (pulsa enquanto estiver ligado).
  setBuffed(on) {
    if (this.dead || on === this.buffed) return;
    this.buffed = on;
    const tw = this.scene.tweens;
    tw.killTweensOf(this.buff);
    if (on) {
      this.buff.setVisible(true).setAlpha(0.35);
      tw.add({ targets: this.buff, alpha: 0.85, duration: 650, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    } else {
      tw.add({ targets: this.buff, alpha: 0, duration: 250, onComplete: () => this.buff.setVisible(false) });
    }
  }
  // Efeitos de Suportes próximos (o maior de cada tipo vale, não acumula).
  get aura() {
    return this.scene.auraEffects(this);
  }
  // Ataque com aura e Fúria (energia acima de 50%).
  get attack() {
    const fury = this.stats.abil.fury && this.hero.energy > this.stats.maxEnergy * 0.5 ? this.stats.abil.fury : 0;
    return this.stats.attack * (1 + this.aura.attackPct + fury);
  }
  get luckNow() {
    return this.stats.luck + this.aura.luck * 100;
  }
  get range() {
    return this.stats.range;
  }
  get pierce() {
    return this.stats.pierce;
  }
  get speed() {
    return Math.min(BALANCE.attributes.maxMoveSpeed, this.stats.moveSpeed * (1 + this.aura.speedPct));
  }
  get maxBombs() {
    return this.stats.bombs;
  }
  get hasEnergy() {
    return this.hero.energy >= BALANCE.hero.energyPerBomb;
  }
  // Dano esperado (sem crítico) contra um objeto, já descontando a dureza.
  dmgVs(o, attack = this.attack) {
    return attack * (1 - o.armor * (1 - this.stats.penetration / 100));
  }
  setState(s) {
    this.state = s;
    this.scene.game.events.emit("hero-state", this.uid, s);
  }
  // Executa "fn" depois de "ms", só se o herói não foi resetado nesse meio-tempo.
  later(ms, fn) {
    const t = this.token;
    this.scene.time.delayedCall(ms, () => {
      if (t === this.token) fn();
    });
  }
  // ---------- Decisão ----------
  think() {
    if (this.leaving) return;
    if (this.scene.stageClearing) {
      this.setState(STATE.PAUSED);
      return;
    }
    if (!this.hasEnergy) {
      this.exhaust();
      return;
    }
    if (this.activeBombs >= this.maxBombs) {
      this.setState(STATE.WAIT);
      return;
    }
    this.refreshStats();
    this.setState(STATE.SEARCH);
    const plan = this.choosePlan();
    if (!plan) {
      this.setState(STATE.IDLE);
      this.later(BALANCE.hero.idleRetryMs, () => this.think());
      return;
    }
    this.reserve(plan);
    this.plan = plan;
    this.setState(STATE.WALK);
    this.walk(plan.path, () => this.plant());
  }
  // Valor de um objeto para este herói (papel muda as preferências).
  valueOf(o, eff, dmg) {
    const A4 = BALANCE.ai;
    let v = A4.valueByType[o.type];
    const rb = A4.roleBonus[this.hero.role];
    if (rb) {
      if (rb[o.type]) v *= rb[o.type];
      if (rb.highHp) v *= 1 + rb.highHp * Math.max(0, Math.ceil(eff / dmg) - 1);
    }
    if (eff <= dmg) v *= A4.finishBonus;
    return v;
  }
  // Escolhe o tile onde plantar: maior valor atingido dividido pela distância.
  choosePlan() {
    const { grid } = this;
    const { dist, prev, start } = bfs(grid, this.tx, this.ty);
    const attack = this.attack;
    let best = null;
    for (let i = 0; i < dist.length; i++) {
      if (dist[i] < 0 || grid.bombs[i]) continue;
      const owner = grid.tileReserved.get(i);
      if (owner !== void 0 && owner !== this.uid) continue;
      const [x, y] = grid.xy(i);
      const hit = grid.cross(x, y, this.range, this.pierce);
      let value = 0;
      const targets = [];
      for (const o of hit.objects) {
        const eff = grid.effectiveHp(o);
        if (eff > 0) {
          const dmg = this.dmgVs(o, attack);
          value += this.valueOf(o, eff, dmg);
          targets.push({ o, dmg });
        }
      }
      if (value <= 0) continue;
      const score = value / (dist[i] + BALANCE.ai.distanceBias);
      if (!best || score > best.score) best = { i, x, y, score, targets };
    }
    if (best) best.path = buildPath(prev, start, best.i);
    return best;
  }
  reserve(plan) {
    this.grid.tileReserved.set(plan.i, this.uid);
    plan.targets.forEach((t) => {
      t.o.reserved += t.dmg;
    });
  }
  release() {
    const plan = this.plan;
    if (!plan) return;
    if (this.grid.tileReserved.get(plan.i) === this.uid) this.grid.tileReserved.delete(plan.i);
    plan.targets.forEach((t) => {
      t.o.reserved = Math.max(0, t.o.reserved - t.dmg);
    });
    this.plan = null;
  }
  // ---------- Ações ----------
  walk(path, done) {
    const t = this.token;
    const step = () => {
      if (t !== this.token) return;
      if (!path.length) {
        this.stand();
        done();
        return;
      }
      const next = path.shift();
      const [nx, ny] = this.grid.xy(next);
      this.face(nx - this.tx, ny - this.ty);
      const p = this.grid.toWorld(nx, ny);
      this.body.setDepth(this.scene.depthFor(Math.max(ny, this.ty), 5));
      this.scene.tweens.add({
        targets: this.body,
        x: p.x,
        y: p.y,
        duration: 1e3 / this.speed,
        onComplete: () => {
          if (t !== this.token) return;
          this.tx = nx;
          this.ty = ny;
          this.body.setDepth(this.scene.depthFor(ny, 5));
          step();
        }
      });
    };
    step();
  }
  plant() {
    const { grid } = this;
    this.release();
    if (this.scene.stageClearing) {
      this.setState(STATE.PAUSED);
      return;
    }
    if (!this.hasEnergy) {
      this.exhaust();
      return;
    }
    const stillUseful = !grid.bombAt(this.tx, this.ty) && grid.cross(this.tx, this.ty, this.range, this.pierce).objects.some((o) => grid.effectiveHp(o) > 0);
    if (!stillUseful) {
      this.think();
      return;
    }
    this.setState(STATE.PLANT);
    this.scene.bombs.plant(this);
    this.activeBombs += 1;
    const save = (this.stats.abil.efficient || 0) + this.aura.energySave;
    if (Math.random() >= save) this.hero.energy = Math.max(0, this.hero.energy - BALANCE.hero.energyPerBomb);
    this.scene.game.events.emit("hero-energy", this.uid);
    if (this.sheet) {
      this.cancelStand();
      this.sprite.setFlipX(false).play(this.anim("plant"));
    } else this.scene.tweens.add({ targets: this.sprite, scaleY: BALANCE.grid.spriteScale * 0.8, duration: 90, yoyo: true });
    this.later(BALANCE.hero.plantMs * Phaser.Math.Clamp(2.2 / this.speed, 0.5, 1.2), () => this.flee());
  }
  // Vai para o tile seguro mais próximo (fora das cruzes das bombas).
  flee() {
    this.setState(STATE.FLEE);
    const { grid } = this;
    const danger = grid.dangerSet();
    const here = grid.idx(this.tx, this.ty);
    if (!danger.has(here)) {
      this.afterFlee();
      return;
    }
    const { dist, prev, start } = bfs(grid, this.tx, this.ty);
    let best = -1;
    for (let i = 0; i < dist.length; i++) {
      if (dist[i] < 0 || danger.has(i) || grid.bombs[i]) continue;
      if (best === -1 || dist[i] < dist[best]) best = i;
    }
    if (best === -1) {
      this.afterFlee();
      return;
    }
    this.walk(buildPath(prev, start, best), () => this.afterFlee());
  }
  afterFlee() {
    if (!this.hasEnergy) {
      this.exhaust();
      return;
    }
    if (this.activeBombs < this.maxBombs) this.think();
    else this.setState(STATE.WAIT);
  }
  onBombExploded() {
    if (this.dead) return;
    this.activeBombs = Math.max(0, this.activeBombs - 1);
    if (this.state === STATE.WAIT) this.think();
  }
  // Sem energia: volta para a entrada e sai do campo.
  exhaust() {
    if (this.leaving) return;
    this.leaving = true;
    this.release();
    this.setState(STATE.TIRED);
    const { grid } = this;
    const { dist, prev, start } = bfs(grid, this.tx, this.ty);
    let best = -1;
    for (const [x, y] of BALANCE.stage.spawn) {
      const i = grid.idx(x, y);
      if (dist[i] >= 0 && (best === -1 || dist[i] < dist[best])) best = i;
    }
    const path = best === -1 ? [] : buildPath(prev, start, best);
    this.walk(path, () => this.fadeOut());
  }
  fadeOut() {
    const t = this.token;
    this.face(0, 1);
    if (this.sheet) {
      this.cancelStand();
      this.sprite.setFlipX(false).play(this.anim("tired"), true);
    }
    this.scene.tweens.add({
      targets: this.body,
      y: this.body.y + 24,
      alpha: 0,
      duration: 350,
      onComplete: () => {
        if (t === this.token) this.scene.onBomberLeft(this);
      }
    });
  }
  // ---------- Visual ----------
  face(dx, dy) {
    const prevDir = this.dir;
    if (dx > 0) {
      this.dir = "side";
      this.sprite.setFlipX(false);
    } else if (dx < 0) {
      this.dir = "side";
      this.sprite.setFlipX(true);
    } else if (dy < 0) {
      this.dir = "up";
      this.sprite.setFlipX(false);
    } else {
      this.dir = "down";
      this.sprite.setFlipX(false);
    }
    this.standTimer?.remove(false);
    this.standTimer = null;
    const key = this.sheet ? this.anim(`walk_${this.dir}`) : `h${this.hero.palette}_walk_${this.dir}`;
    const cur = this.sprite.anims.currentAnim;
    if (cur?.key !== key || !this.sprite.anims.isPlaying) {
      const walking = this.sprite.anims.isPlaying && cur?.key.includes("_walk_");
      const at3 = walking ? this.sprite.anims.currentFrame?.index - 1 || 0 : prevDir === this.dir ? 0 : 1;
      this.sprite.play({ key, startFrame: Math.max(0, at3) });
    }
    const cur2 = this.sprite.anims.currentAnim;
    const fps = cur2?.frameRate || 9;
    const n = cur2?.frames.length || 4;
    this.sprite.anims.timeScale = Phaser.Math.Clamp(this.speed * n / fps, 0.6, 2);
    this.walkMotion(true);
  }
  // Ação com animação própria (plantar, cansar, comemorar): cancela a parada pendente e o balanço da caminhada.
  cancelStand() {
    this.standTimer?.remove(false);
    this.standTimer = null;
    this.walkMotion(false);
    this.sprite.anims.timeScale = 1;
  }
  // Balanço do corpo ao andar (feito em código): sobe e desce a cada passo e inclina de leve para o lado
  // em que anda — deixa a caminhada macia entre um desenho e outro.
  walkMotion(on) {
    if (!this.sheet) return;
    const sp = this.sprite;
    if (!on) {
      this.bobTween?.remove();
      this.bobTween = null;
      this.bobLean = null;
      if (sp.y !== HERO_OFFSET_Y || sp.angle !== 0) this.scene.tweens.add({ targets: sp, y: HERO_OFFSET_Y, angle: 0, duration: 120, ease: "Sine.easeOut" });
      return;
    }
    const lean = this.dir === "side" ? sp.flipX ? -2.5 : 2.5 : 0;
    if (this.bobTween && this.bobLean === lean) return;
    this.bobTween?.remove();
    this.bobLean = lean;
    const stepMs = 1e3 / this.speed / 2;
    sp.y = HERO_OFFSET_Y;
    this.scene.tweens.add({ targets: sp, angle: lean, duration: 140, ease: "Sine.easeOut" });
    this.bobTween = this.scene.tweens.add({
      targets: sp,
      y: HERO_OFFSET_Y - 1.2,
      duration: stepMs / 2,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut"
    });
  }
  stand(now = false) {
    if (this.sheet) {
      const t = this.token;
      const doStand = () => {
        this.standTimer = null;
        if (t !== this.token && !now) return;
        this.walkMotion(false);
        if (this.dir === "down") {
          this.sprite.setFlipX(false).play(this.anim("idle"), true);
        } else {
          this.sprite.stop();
          this.sprite.setFrame(this.dir === "up" ? HD_HEROES.standUp ?? 5 : HD_HEROES.standSide ?? 9);
          this.standTimer = this.scene.time.delayedCall(1600, () => {
            this.standTimer = null;
            if (this.sprite.anims.isPlaying) return;
            this.dir = "down";
            this.sprite.setFlipX(false).play(this.anim("idle"), true);
          });
        }
        this.sprite.anims.timeScale = 1;
      };
      this.standTimer?.remove(false);
      if (now) doStand();
      else this.standTimer = this.scene.time.delayedCall(140, doStand);
      return;
    }
    this.sprite.stop();
    this.sprite.setTexture(this.tex(this.dir, 0));
  }
  celebrate() {
    this.dir = "down";
    this.sprite.setFlipX(false);
    if (this.sheet) {
      this.cancelStand();
      this.sprite.play(this.anim("cheer"), true);
      return;
    }
    this.stand();
    this.scene.tweens.add({
      targets: this.sprite,
      y: HERO_OFFSET_Y - 14,
      duration: 160,
      yoyo: true,
      repeat: 2,
      ease: "Quad.easeOut"
    });
  }
  stopAll() {
    this.token += 1;
    this.scene.tweens.killTweensOf(this.body);
    this.scene.tweens.killTweensOf(this.sprite);
    this.standTimer?.remove(false);
    this.standTimer = null;
    this.bobTween = null;
    this.release();
    this.activeBombs = 0;
    this.sprite.setY(HERO_OFFSET_Y).setScale(this.baseScale).setAngle(0);
  }
  // Coloca num tile (entrada em campo ou nova fase).
  placeAt(tx, ty) {
    this.stopAll();
    this.leaving = false;
    this.tx = tx;
    this.ty = ty;
    const p = this.grid.toWorld(tx, ty);
    this.dir = "down";
    this.sprite.setFlipX(false);
    this.body.setPosition(p.x, p.y).setDepth(this.scene.depthFor(ty, 5)).setAlpha(0);
    this.stand();
    this.scene.tweens.add({ targets: this.body, alpha: 1, duration: 250 });
    this.setState(STATE.PAUSED);
  }
  // Para tudo (fim de fase) sem mudar de lugar.
  halt() {
    if (this.leaving) return;
    this.stopAll();
    const p = this.grid.toWorld(this.tx, this.ty);
    this.body.setPosition(p.x, p.y).setAlpha(1);
    this.setState(STATE.PAUSED);
  }
  destroy() {
    this.dead = true;
    this.stopAll();
    if (this.glow) this.scene.tweens.killTweensOf(this.glow);
    if (this.ring) this.scene.tweens.killTweensOf(this.ring);
    this.scene.tweens.killTweensOf(this.buff);
    this.body.destroy();
  }
};

// src/systems/Energy.js
function maxEnergy(hero) {
  return computeStats(hero, 0, economy.gearOf(hero), extraBonus(hero)).maxEnergy;
}
function recoverRate(hero) {
  return maxEnergy(hero) / BALANCE.house.recoverSecs * (economy.recoveryMult() + economy.treeSum("recoveryPct") + premiumRecoveryBonus());
}
function assignCapsules(onField, priorityTeam) {
  const caps = economy.capsules;
  for (let i = 0; i < caps.length; i++) {
    const uid = caps[i];
    if (uid === null) continue;
    const h = economy.heroByUid(uid);
    if (!h || onField.has(uid) || h.energy >= maxEnergy(h) || i >= economy.capsulesUnlocked || economy.onExpedition(uid)) caps[i] = null;
  }
  const inCap = new Set(caps.filter((u) => u !== null));
  const candidates = economy.heroes.filter((h) => !onField.has(h.uid) && !inCap.has(h.uid) && h.energy < maxEnergy(h) && !economy.onExpedition(h.uid)).sort((a, b) => {
    const pa = economy.inTeam(a, priorityTeam) ? 0 : a.team !== null ? 1 : 2;
    const pb = economy.inTeam(b, priorityTeam) ? 0 : b.team !== null ? 1 : 2;
    return pa - pb || a.energy / maxEnergy(a) - b.energy / maxEnergy(b);
  });
  for (let i = 0; i < economy.capsulesUnlocked && candidates.length; i++) {
    if (caps[i] === null) caps[i] = candidates.shift().uid;
  }
}
function recover(dt, onField) {
  const inCap = new Set(economy.capsules.filter((u) => u !== null));
  for (const h of economy.heroes) {
    if (onField.has(h.uid)) continue;
    const max = maxEnergy(h);
    if (h.energy >= max) continue;
    const mult = inCap.has(h.uid) ? 1 : BALANCE.house.outsideRate;
    h.energy = Math.min(max, h.energy + recoverRate(h) * dt * mult);
  }
}
function applyOfflineRecovery(seconds) {
  const secs = Math.min(Math.max(0, seconds), (BALANCE.house.offlineCapHours + premiumOfflineHours()) * 3600);
  if (secs <= 0) return;
  const none = /* @__PURE__ */ new Set();
  const steps = 20;
  for (let i = 0; i < steps; i++) {
    assignCapsules(none, economy.activeTeam);
    recover(secs / steps, none);
  }
}

// src/scenes/BattleScene.js
var DEBRIS_TYPES = ["rock", "vein", "tree", "chest", "boss"];
var BOSS_SCALE = 9;
var BOSS_IMPACT_FRAME = "16";
var manhattan = (a, b) => Math.abs(a.tx - b.x) + Math.abs(a.ty - b.y);
var BattleScene = class extends Phaser.Scene {
  constructor() {
    super("Battle");
  }
  create() {
    setupCamera(this);
    const ts = window.__TIME_SCALE || 1;
    this.time.timeScale = ts;
    this.tweens.timeScale = ts;
    this.anims.globalTimeScale = ts;
    this.grid = new Grid();
    this.stageClearing = false;
    this.stageGold = 0;
    this.field = /* @__PURE__ */ new Map();
    this.benched = /* @__PURE__ */ new Set();
    this.waiting = false;
    this.tickGold = 0;
    this.themeWorld = -1;
    this.themeKey = null;
    this.drawArena();
    this.bombs = new BombSystem(this, this.grid);
    this.loot = new LootSystem(this);
    this.debris = {};
    for (const type of DEBRIS_TYPES) {
      this.debris[type] = this.add.particles(0, 0, "debris", {
        speed: { min: 80, max: 200 },
        angle: { min: 200, max: 340 },
        gravityY: 600,
        lifespan: 520,
        scale: { start: 3, end: 1 },
        emitting: false
      }).setDepth(2900);
    }
    this.buildAmbienceLayers();
    this.buildStage();
    this.scene.launch("UI");
    this.time.delayedCall(2500, () => prefetchGroups(this, this.prefetchOrder()));
    setIconScene(this);
    const onHeroArt = () => {
      for (const b of [...this.field.values()]) if (!b.sheet) {
        this.removeBomber(b, false);
      }
      this.queueSync();
    };
    this.game.events.on("hero-art", onHeroArt);
    this.events.once("shutdown", () => this.game.events.off("hero-art", onHeroArt));
    this.time.addEvent({ delay: 250, loop: true, callback: () => this.updateAuraGlow() });
    this.input.on("pointerdown", (p) => this.tapField(p));
    this.time.addEvent({
      delay: BALANCE.teams.checkEverySec * 1e3,
      loop: true,
      callback: () => this.energyTick(BALANCE.teams.checkEverySec)
    });
    this.time.delayedCall(400, () => this.syncField());
    const onTeams = () => this.queueSync();
    economy.on("teams", onTeams);
    this.events.once("shutdown", () => economy.off("teams", onTeams));
  }
  // Profundidade de desenho: linhas de baixo ficam na frente.
  depthFor(tileY, layer) {
    return 100 + tileY * 10 + layer;
  }
  drawArena() {
    const { grid } = this;
    const w = grid.cols * grid.tile;
    const h = grid.rows * grid.tile;
    const L7 = BALANCE.layout;
    this.surround = this.add.rectangle(0, L7.arenaY, BALANCE.screen.width, L7.arenaH, 2771490).setOrigin(0).setDepth(0);
    this.edge = this.add.rectangle(grid.originX - 3, grid.originY - 3, w + 6, h + 6, 919318, 0.55).setOrigin(0).setDepth(0.5);
    this.tiles = [];
    for (let y = 0; y < grid.rows; y++) {
      for (let x = 0; x < grid.cols; x++) {
        const p = grid.toWorld(x, y);
        const pillar = grid.isPillar(x, y);
        const img = this.add.image(p.x, p.y, pillar ? "pillar_w0" : "floor_w0_0").setScale(BALANCE.grid.spriteScale).setDepth(pillar ? this.depthFor(y, 1) : 1);
        this.tiles.push({ img, pillar, variant: (x * 7 + y * 3) % 5 === 0 ? 1 : 0 });
      }
    }
    this.drawDecor();
  }
  // Árvores e pedras decorativas na borda (não bloqueiam nada; só enfeite).
  drawDecor() {
    const { grid } = this;
    const L7 = BALANCE.layout;
    const left = grid.originX;
    const right = grid.originX + grid.cols * grid.tile;
    const top = grid.originY;
    const bottom = grid.originY + grid.rows * grid.tile;
    const rand = mulberry32(4242);
    const S2 = BALANCE.grid.spriteScale;
    this.decor = [];
    const put = (x, y, kind, scale, depth) => {
      const img = this.add.image(x, y, `${kind}_w0`).setScale(scale).setDepth(depth).setFlipX(rand() < 0.5).setTint(10132122);
      this.decor.push({ img, kind });
    };
    for (let y = top + 10; y < bottom + 10; y += 44) {
      for (const cx of [left / 2, right + (BALANCE.screen.width - right) / 2]) {
        const kind = rand() < 0.72 ? "tree" : "rock";
        put(cx + (rand() - 0.5) * 10, y + (rand() - 0.5) * 12, kind, S2 * (kind === "tree" ? 1.15 + rand() * 0.25 : 0.75 + rand() * 0.2), this.depthFor(Math.round((y - top) / grid.tile), 0.5));
      }
    }
    for (let x = left + 20; x < right; x += 46) {
      put(x + (rand() - 0.5) * 14, Math.max(L7.arenaY + 22, top - 14) + (rand() - 0.5) * 6, "tree", S2 * (1.05 + rand() * 0.2), 50);
    }
    for (let x = left + 10; x < right; x += 58) {
      put(x + (rand() - 0.5) * 18, bottom + 22 + (rand() - 0.5) * 4, "rock", S2 * (0.55 + rand() * 0.15), 2e3);
    }
  }
  // Troca chão, blocos e cores dos detritos para o mundo atual.
  applyTheme(world, zone = 2, key = `${world}_${zone}`) {
    if (this.themeKey === key) return;
    const prev = this.themeKey;
    this.themeKey = key;
    this.themeWorld = world;
    this.tiles.forEach((t) => t.img.setTexture(t.pillar ? `pillar_w${world}` : `floor_w${world}_${t.variant}`));
    this.decor.forEach((d) => d.img.setTexture(`${d.kind}_w${world}`));
    this.buildHdScene(key);
    if (!groupLoaded(key)) {
      ensureGroup(this, key, () => {
        if (this.themeKey !== key) return;
        this.buildHdScene(key);
        this.refreshObjectArt();
        this.setAmbience();
      });
    }
    const bossG = `boss_${world}`;
    if (!groupLoaded(bossG)) ensureGroup(this, bossG, () => {
      if (this.themeWorld === world) this.refreshObjectArt();
    });
    if (prev && prev.split("_")[0] === String(world) && economy.mode === "campaign") {
      this.game.events.emit("zone-changed", world, zone);
    }
    const th = WORLDS[world].theme;
    this.surround.setFillStyle(Phaser.Display.Color.ValueToColor(th.tree.g).darken(18).color);
    this.debris.rock.setParticleTint(th.debris.rock);
    this.debris.tree.setParticleTint(th.debris.tree);
    this.debris.vein.setParticleTint(WORLDS[world].mineral.color);
    this.debris.chest.setParticleTint(11039804);
    this.debris.boss.setParticleTint(WORLDS[world].mineral.light);
    if (key === "abyss") {
      this.surround.setFillStyle(856866);
      this.debris.rock.setParticleTint(3821688);
      this.debris.tree.setParticleTint(5427434);
      this.debris.vein.setParticleTint(5427434);
    }
  }
  // Cenário desenhado em pixel art 32 px (quando o mundo tem um): fundo inteiro + partes animadas.
  // Sem ele, o mundo usa o chão em tiles antigo.
  buildHdScene(key) {
    (this.hdLayer || []).forEach((o) => {
      this.tweens.killTweensOf(o);
      o.destroy();
    });
    this.hdLayer = [];
    this.hdLights = [];
    const sc = HD_SCENES[key];
    const on = !!(sc && this.textures.exists(sc.map));
    this.tiles.forEach((t) => t.img.setVisible(!on));
    this.decor.forEach((d) => d.img.setVisible(!on));
    this.surround.setVisible(!on);
    this.edge.setVisible(!on);
    if (!on) return;
    const S2 = sc.scale ?? 1.5;
    const ox = this.grid.originX - sc.arena.x * S2;
    const oy = this.grid.originY - sc.arena.y * S2;
    const add = (o) => {
      this.hdLayer.push(o);
      return o;
    };
    this.mapRect = new Phaser.Geom.Rectangle(ox, oy, 720 * S2, 801 * S2);
    add(this.add.image(ox, oy, sc.map).setOrigin(0).setScale(S2 / (sc.res || 1)).setDepth(0));
    for (const part of [sc.water, sc.hoist]) {
      if (part && this.anims.exists(part.anim)) {
        const spr = add(animSprite(this, ox + part.x * S2, oy + part.y * S2, part.anim).setOrigin(0).setScale(S2 / (part.res || 1)).setDepth(0.2).play(part.anim));
        if (part.add) spr.setBlendMode(Phaser.BlendModes.ADD);
      }
    }
    const light = (x, y, r, tint, alpha) => add(this.add.image(ox + x * S2, oy + y * S2, "fx_glow").setScale(S2 * r / 16).setTint(tint).setAlpha(alpha).setBlendMode(Phaser.BlendModes.ADD).setDepth(0.6));
    sc.lamps.forEach(([x, y, r], i) => {
      const g = light(x, y, r, sc.lampTint ?? 16756816, 0.9);
      this.hdLights.push(g);
      if (sc.calm) {
        this.tweens.add({ targets: g, alpha: 0.45, scale: g.scale * 0.85, duration: 1400 + i % 5 * 260, delay: i * 370 % 1800, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      } else {
        this.tweens.add({ targets: g, alpha: 0.6, scale: g.scale * 0.92, duration: 140 + i * 23, yoyo: true, repeat: -1, ease: "Stepped", easeParams: [3] });
      }
    });
    sc.goldGlow.forEach(([x, y, r]) => {
      const g = light(x, y, r, sc.glowTint ?? 16769632, 0.8);
      this.tweens.add({ targets: g, alpha: 0.35, scale: g.scale * 1.15, duration: 1100, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    });
    const spark = sc.spark || "fx_spark";
    if (this.anims.exists(spark)) {
      sc.sparks.forEach(([x, y]) => {
        add(animSprite(this, ox + x * S2, oy + y * S2, spark).setScale(S2).setDepth(0.5).play({ key: spark, repeat: -1, repeatDelay: Phaser.Math.Between(1800, 5200), delay: Phaser.Math.Between(0, 4e3) }));
      });
    }
    const cartAnim = sc.cart?.anim || "fx_cart";
    if (sc.cart && this.anims.exists(cartAnim)) {
      const cart = add(animSprite(this, -60, oy + sc.cart.y * S2, cartAnim).setOrigin(0).setScale(S2).setDepth(0.4).play(cartAnim));
      this.tweens.add({ targets: cart, x: BALANCE.screen.width + 20, duration: 11e3, delay: 2500, repeat: -1, repeatDelay: 9e3 });
    }
    if (sc.colossus) this.colossusArena(add, sc, ox, oy, S2);
    else if (sc.painted) this.paintedLife(add);
  }
  // Cor da arena conforme o Colosso da semana (Gelo ciano, Âmbar dourado, Ferro laranja, Ametista roxo).
  colossusTint() {
    const w = COLOSSI[economy.colossusVariant()]?.world;
    return { 1: 16758336, 2: 7332095, 3: 16742960, 4: 12611839 }[w] ?? 16767072;
  }
  // Grande Arena dos Colossos: brasão do chão pulsando na cor do Colosso e dois holofotes varrendo o campo.
  colossusArena(add, sc, ox, oy, S2) {
    const tint = this.colossusTint();
    const [ex, ey, er] = sc.emblem;
    const glow = add(this.add.image(ox + ex * S2, oy + ey * S2, "fx_glow").setScale(S2 * er / 16).setTint(tint).setAlpha(0.35).setBlendMode(Phaser.BlendModes.ADD).setDepth(0.6));
    this.tweens.add({ targets: glow, alpha: 0.12, scale: glow.scale * 0.9, duration: 1600, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    this.hdLights.forEach((l) => l.setTint(tint));
    if (!this.textures.exists("fx_beam")) {
      const w = 160, h = 900;
      const c = this.textures.createCanvas("fx_beam", w, h);
      const g = c.getContext();
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "rgba(255,255,255,0.9)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(w / 2 - 10, 0);
      g.lineTo(w / 2 + 10, 0);
      g.lineTo(w, h);
      g.lineTo(0, h);
      g.closePath();
      g.fill();
      c.refresh();
    }
    const r = this.mapRect;
    [[r.x + 40, -1], [r.x + r.width - 40, 1]].forEach(([x, side], i) => {
      const beam = add(this.add.image(x, r.y, "fx_beam").setOrigin(0.5, 0).setTint(tint).setAlpha(0.2).setBlendMode(Phaser.BlendModes.ADD).setDepth(2300).setAngle(side * 28));
      this.tweens.add({ targets: beam, angle: side * 4, duration: 3800 + i * 700, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    });
    this.colossusBeams = true;
  }
  // Entrada no Colosso: arena escurece, holofotes acendem, confete dourado e a faixa "COLOSSO DA SEMANA".
  colossusIntro() {
    const W33 = BALANCE.screen.width;
    const L7 = BALANCE.layout;
    const tint = this.colossusTint();
    const shade = this.add.rectangle(0, L7.arenaY, W33, L7.arenaH, 0, 0.7).setOrigin(0).setDepth(2900);
    this.tweens.add({ targets: shade, alpha: 0, delay: 700, duration: 900, onComplete: () => shade.destroy() });
    [-1, 1].forEach((side) => {
      if (!this.textures.exists("fx_beam")) return;
      const b = this.add.image(W33 / 2 + side * 250, L7.arenaY - 20, "fx_beam").setOrigin(0.5, 0).setTint(tint).setBlendMode(Phaser.BlendModes.ADD).setDepth(2950).setAlpha(0).setAngle(side * 35);
      this.tweens.add({ targets: b, alpha: 0.5, angle: side * -12, duration: 900, ease: "Sine.easeOut" });
      this.tweens.add({ targets: b, alpha: 0, delay: 1500, duration: 700, onComplete: () => b.destroy() });
    });
    if (!this.textures.exists("fx_confetti")) {
      const c = this.textures.createCanvas("fx_confetti", 6, 10);
      c.getContext().fillStyle = "#ffffff";
      c.getContext().fillRect(0, 0, 6, 10);
      c.refresh();
    }
    const colors = [16767072, 12611839, 16777215, tint];
    for (let i = 0; i < 70; i++) {
      const p = this.add.image(Phaser.Math.Between(20, W33 - 20), L7.arenaY - Phaser.Math.Between(10, 200), "fx_confetti").setTint(colors[i % colors.length]).setDepth(2960).setAngle(Phaser.Math.Between(0, 360)).setScale(Phaser.Math.FloatBetween(1, 1.8));
      this.tweens.add({
        targets: p,
        y: L7.arenaY + Phaser.Math.Between(300, L7.arenaH),
        x: p.x + Phaser.Math.Between(-80, 80),
        angle: p.angle + Phaser.Math.Between(-540, 540),
        alpha: 0,
        duration: Phaser.Math.Between(1800, 3200),
        delay: Phaser.Math.Between(300, 1100),
        ease: "Sine.easeIn",
        onComplete: () => p.destroy()
      });
    }
    const name = COLOSSI[economy.colossusVariant()]?.name || "";
    const mk = (y, str, size, color) => this.add.text(W33 / 2, y, str, {
      fontFamily: '"Imperial Title", Georgia, serif',
      fontSize: `${size}px`,
      color
    }).setOrigin(0.5).setStroke("#1a0830", 10).setShadow(0, 0, "#000000", 12, true, true).setDepth(2970).setScale(0);
    const t1 = mk(L7.arenaY + L7.arenaH * 0.36, "COLOSSO DA SEMANA", 46, "#ffd860");
    const t2 = mk(L7.arenaY + L7.arenaH * 0.36 + 58, name, 32, "#ffffff");
    [t1, t2].forEach((t, i) => {
      this.tweens.add({ targets: t, scale: 1, duration: 420, delay: 350 + i * 160, ease: "Back.easeOut" });
      this.tweens.add({ targets: t, alpha: 0, y: t.y - 30, delay: 2300, duration: 500, onComplete: () => t.destroy() });
    });
    Sfx.play("fanfare");
  }
  // Cenário pintado: vida por cima da imagem parada — sombras de nuvem passando e borboletas voando pelo campo.
  paintedLife(add) {
    const r = this.mapRect;
    if (!this.textures.exists("soft_blob")) {
      const c = this.textures.createCanvas("soft_blob", 128, 128);
      const ctx2 = c.getContext();
      const g = ctx2.createRadialGradient(64, 64, 8, 64, 64, 64);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(0.55, "rgba(0,0,0,0.6)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx2.fillStyle = g;
      ctx2.fillRect(0, 0, 128, 128);
      c.refresh();
    }
    if (!this.textures.exists("butterfly")) {
      const c = this.textures.createCanvas("butterfly", 20, 16);
      const ctx2 = c.getContext();
      const wing = (x, y, rx, ry, col) => {
        ctx2.beginPath();
        ctx2.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
        ctx2.fillStyle = col;
        ctx2.fill();
        ctx2.lineWidth = 1;
        ctx2.strokeStyle = "#4a2030";
        ctx2.stroke();
      };
      wing(5.5, 5.5, 4.5, 4.5, "#ff8ac8");
      wing(14.5, 5.5, 4.5, 4.5, "#ff8ac8");
      wing(6.5, 11.5, 3.2, 3, "#ffd35a");
      wing(13.5, 11.5, 3.2, 3, "#ffd35a");
      ctx2.fillStyle = "#ffffff";
      ctx2.beginPath();
      ctx2.arc(4.5, 4.5, 1.3, 0, Math.PI * 2);
      ctx2.arc(15.5, 4.5, 1.3, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = "#3a1a24";
      ctx2.fillRect(9, 2, 2, 12);
      c.refresh();
    }
    for (let i = 0; i < 2; i++) {
      const sh = add(this.add.image(r.x - 260, r.y + r.height * (0.25 + 0.45 * i), "soft_blob").setDisplaySize(420, 300).setAlpha(0.18).setDepth(0.3));
      this.tweens.add({ targets: sh, x: r.x + r.width + 260, y: sh.y + 80, duration: 26e3 + i * 7e3, delay: i * 11e3, repeat: -1 });
    }
    const nb = HD_SCENES[this.themeKey]?.butterflies === false ? 0 : 3;
    for (let i = 0; i < nb; i++) {
      const b = add(this.add.image(r.x + r.width * Math.random(), r.y + 80 + (r.height - 160) * Math.random(), "butterfly").setScale(1.6).setDepth(2400));
      this.tweens.add({ targets: b, scaleX: 0.4, duration: 110, yoyo: true, repeat: -1, delay: i * 40 });
      const hop = () => {
        if (!b.active) return;
        const tx = Phaser.Math.Clamp(b.x + Phaser.Math.Between(-160, 160), r.x + 60, r.x + r.width - 60);
        const ty = Phaser.Math.Clamp(b.y + Phaser.Math.Between(-120, 120), r.y + 70, r.y + r.height - 60);
        this.tweens.add({
          targets: b,
          x: tx,
          y: ty,
          duration: Phaser.Math.Between(2200, 4200),
          ease: "Sine.easeInOut",
          onUpdate: (tw) => {
            b.y += Math.sin(tw.elapsed / 160) * 0.35;
          },
          onComplete: hop
        });
      };
      hop();
    }
  }
  // Objeto com animação parada (brilho, folhas balançando) quando a arte tem.
  objectSprite(type, x, y) {
    const key = this.objectTexture(type);
    const spr = this.add.sprite(x, y, key);
    const idle = this.anims.get(`${key}_idle`);
    if (idle) spr.play({ key: idle.key, startFrame: Phaser.Math.Between(0, idle.frames.length - 1) });
    else if (type === "tree" && HD_SCENES[this.themeKey]?.sway) {
      this.tweens.add({
        targets: spr,
        angle: { from: -3.5, to: 3.5 },
        duration: Phaser.Math.Between(1500, 2200),
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
        delay: Phaser.Math.Between(0, 1500)
      });
    }
    return spr;
  }
  objectTexture(type) {
    if (type === "chest") {
      const ck = HD_SCENES[this.themeKey]?.objects?.chest;
      return ck && this.textures.exists(ck) ? ck : "chest";
    }
    const zoneKey = HD_SCENES[this.themeKey]?.objects?.[type];
    if (zoneKey && this.textures.exists(zoneKey)) return zoneKey;
    const legacy = `${type}_w${economy.arenaWorld}`;
    if (this.textures.exists(legacy)) return legacy;
    for (const sc of Object.values(HD_SCENES)) {
      const k = sc.objects?.[type];
      if (k && this.textures.exists(k)) return k;
    }
    return legacy;
  }
  // Arte da zona chegou depois de a fase começar: troca o desenho dos objetos que já estão em campo.
  refreshObjectArt() {
    this.grid.objects.forEach((o) => {
      if (!o?.sprite || o.type === "boss") return;
      const key = this.objectTexture(o.type);
      const k = o.dmgStage ? `${key}_d${o.dmgStage}` : key;
      if (!this.textures.exists(k)) return;
      o.sprite.stop();
      o.sprite.setTexture(k);
      const idle = !o.dmgStage && this.anims.get(`${key}_idle`);
      if (idle) o.sprite.play({ key: idle.key, startFrame: Phaser.Math.Between(0, idle.frames.length - 1) });
    });
  }
  // Ordem de download dos cenários: zonas seguintes deste mundo, depois os próximos mundos.
  // Só o mundo atual e o começo do próximo: não enche a memória do celular com cenários longe.
  prefetchOrder() {
    if (economy.mode === "endless") return ["abyss"];
    if (economy.mode === "colossus") return ["colossus"];
    const w = economy.world;
    const z = economy.arenaZone;
    const out = [`${w}_${z}`];
    if (z < 2) out.push(`${w}_${z + 1}`);
    else if (w + 1 < WORLDS.length) out.push(`${w + 1}_0`);
    return out;
  }
  // ---------- Clima, hora do dia e arena do chefe ----------
  buildAmbienceLayers() {
    const W33 = BALANCE.screen.width;
    const Hs = BALANCE.screen.height;
    this.tintLayer = this.add.rectangle(0, 0, W33, Hs, 16777215).setOrigin(0).setDepth(2800).setBlendMode(Phaser.BlendModes.MULTIPLY).setVisible(false);
    if (!this.textures.exists("vignette")) {
      const c = this.textures.createCanvas("vignette", 256, 256);
      const ctx2 = c.getContext();
      const g = ctx2.createRadialGradient(128, 128, 60, 128, 128, 182);
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,1)");
      ctx2.fillStyle = g;
      ctx2.fillRect(0, 0, 256, 256);
      c.refresh();
    }
    const L7 = BALANCE.layout;
    this.vignette = this.add.image(W33 / 2, L7.arenaY + L7.arenaH / 2, "vignette").setDisplaySize(W33 * 1.05, L7.arenaH * 1.05).setDepth(2810).setAlpha(0).setVisible(false);
    this.weather = null;
  }
  setAmbience() {
    const world = economy.arenaWorld;
    const zone = economy.arenaZone;
    const info = ZONES[world]?.[zone] || {};
    const boss = this.isBossStage();
    const phase = 0;
    this.dayPhase = phase;
    const tint = boss ? 16762040 : [16777215, 16767152, 8688848][phase];
    this.tintLayer.setFillStyle(tint).setVisible(tint !== 16777215);
    this.tweens.killTweensOf(this.vignette);
    if (boss) {
      this.vignette.setVisible(true).setTint(5900810).setAlpha(0.55);
      this.tweens.add({ targets: this.vignette, alpha: 0.8, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    } else if (phase === 2) {
      this.vignette.setVisible(true).setTint(659504).setAlpha(0.6);
    } else {
      this.vignette.setVisible(false);
    }
    (this.hdLights || []).forEach((g) => g.setDepth(phase === 2 || boss ? 2805 : 0.6));
    const sceneWeather = HD_SCENES[economy.arenaScene]?.weather;
    this.setWeather(boss ? "boss" : economy.mode === "endless" ? sceneWeather || "motes" : info.weather, phase);
  }
  setWeather(kind, phase) {
    this.weather?.destroy();
    this.weather = null;
    if (!kind) return;
    const r = this.mapRect || new Phaser.Geom.Rectangle(0, BALANCE.layout.arenaY, BALANCE.screen.width, BALANCE.layout.arenaH);
    const top = new Phaser.Geom.Rectangle(r.x, r.y - 20, r.width, 10);
    const all = new Phaser.Geom.Rectangle(r.x, r.y, r.width, r.height);
    const left = new Phaser.Geom.Rectangle(r.x - 20, r.y, 10, r.height);
    const bottom = new Phaser.Geom.Rectangle(r.x, r.y + r.height - 10, r.width, 10);
    const zone = (rect) => ({ type: "random", source: rect });
    const ADD = Phaser.BlendModes.ADD;
    const C = {
      snow: { emitZone: zone(top), speedY: { min: 25, max: 55 }, speedX: { min: -18, max: 18 }, scale: { min: 0.5, max: 1.1 }, lifespan: 26e3, frequency: 90, tint: 16777215, alpha: { start: 0.95, end: 0.6 } },
      petals: { emitZone: zone(top), speedY: { min: 18, max: 34 }, speedX: { min: 8, max: 30 }, scale: { min: 0.6, max: 0.9 }, lifespan: 3e4, frequency: 700, tint: [16761048, 16777215, 16773280], rotate: { min: 0, max: 360 } },
      leaves: { emitZone: zone(top), speedY: { min: 20, max: 40 }, speedX: { min: -10, max: 30 }, scale: { min: 0.7, max: 1.1 }, lifespan: 26e3, frequency: 520, tint: [14182954, 15245360, 11550762, 13152320], rotate: { start: 0, end: 540 } },
      chaff: { emitZone: zone(left), speedX: { min: 30, max: 60 }, speedY: { min: -6, max: 10 }, scale: { min: 0.4, max: 0.8 }, lifespan: 16e3, frequency: 600, tint: [14990408, 16046200], alpha: 0.85 },
      dust: { emitZone: zone(left), speedX: { min: 40, max: 80 }, speedY: { min: -8, max: 8 }, scale: { min: 0.4, max: 0.9 }, lifespan: 12e3, frequency: 420, tint: 15257768, alpha: { start: 0.5, end: 0 } },
      sand: { emitZone: zone(left), speedX: { min: 60, max: 120 }, speedY: { min: -6, max: 12 }, scale: { min: 0.4, max: 1 }, lifespan: 9e3, frequency: 160, tint: [14721120, 13137992], alpha: { start: 0.6, end: 0 } },
      fireflies: { emitZone: zone(all), speed: { min: 4, max: 16 }, scale: { start: 0.9, end: 0.2 }, lifespan: { min: 2200, max: 4200 }, frequency: phase === 2 ? 160 : 520, tint: 14221176, blendMode: ADD, alpha: { start: 1, end: 0 } },
      spores: { emitZone: zone(bottom), speedY: { min: -14, max: -30 }, speedX: { min: -8, max: 8 }, scale: { min: 0.5, max: 0.9 }, lifespan: 3e4, frequency: 450, tint: [16767120, 13172624], blendMode: ADD, alpha: { start: 0.9, end: 0 } },
      glints: { emitZone: zone(all), speed: 0, scale: { start: 1.2, end: 0 }, lifespan: 700, frequency: 260, tint: [16777215, 11069695], blendMode: ADD },
      embers: { emitZone: zone(bottom), speedY: { min: -30, max: -70 }, speedX: { min: -12, max: 12 }, scale: { start: 0.9, end: 0.2 }, lifespan: 16e3, frequency: 260, tint: [16747056, 16760896, 16734752], blendMode: ADD, alpha: { start: 1, end: 0 } },
      motes: { emitZone: zone(all), speedY: { min: -8, max: -22 }, speedX: { min: -6, max: 6 }, scale: { start: 0.9, end: 0 }, lifespan: { min: 3e3, max: 6e3 }, frequency: 220, tint: [11832575, 9105663, 16777215], blendMode: ADD },
      abyss: { emitZone: zone(all), speedY: { min: -6, max: -18 }, speedX: { min: -5, max: 5 }, scale: { start: 0.8, end: 0 }, lifespan: { min: 4e3, max: 7e3 }, frequency: 300, tint: [7336191, 11202815, 10384106], blendMode: ADD, alpha: { start: 0.9, end: 0 } },
      boss: { emitZone: zone(bottom), speedY: { min: -40, max: -90 }, speedX: { min: -14, max: 14 }, scale: { start: 1, end: 0.2 }, lifespan: 12e3, frequency: 120, tint: [16734768, 16751168, 16765024], blendMode: ADD, alpha: { start: 1, end: 0 } }
    }[kind];
    if (!C) return;
    this.weather = this.add.particles(0, 0, "spark", C).setDepth(2850);
    if (C.lifespan > 5e3) this.weather.fastForward(Math.min(2e4, C.lifespan));
  }
  // Chefe sem tempo-limite (primeiros mundos do Fácil, para aprender).
  bossFree() {
    return economy.difficulty === 0 && economy.world <= (BALANCE.boss.freeUntilWorld ?? -1);
  }
  // Derrota no chefe: a fase recomeça (objetos e chefe novos). Depois de `retreatAfter` derrotas seguidas,
  // com o avanço automático, a equipe volta para a fase anterior e junta ouro até o jogador desafiar de novo.
  bossFailed() {
    const n = economy.noteBossFail();
    const retreat = n >= BALANCE.boss.retreatAfter && economy.autoAdvance;
    if (retreat) {
      economy.bossHold = economy.bossKey();
      economy.stage = economy.spw - 1;
    }
    Sfx.play("fail");
    this.interrupt();
    this.restage();
    SaveSystem.save(economy);
    this.game.events.emit("boss-fail", { n, retreat });
  }
  // Botão "Desafiar chefe": sai da espera e vai para a fase do chefe.
  challengeBoss() {
    if (economy.mode !== "campaign" || !economy.stageAvailable(economy.difficulty, economy.world, economy.spw)) return false;
    economy.bossHold = "";
    economy.stage = economy.spw;
    this.interrupt();
    this.restage();
    SaveSystem.save(economy);
    economy.emit("map");
    return true;
  }
  // Fase de chefe: última fase do mundo, na campanha.
  isBossStage() {
    return economy.mode === "campaign" && economy.stage === BALANCE.stage.stagesPerWorld;
  }
  // Opções de geração da fase conforme o modo.
  stageOptions() {
    if (economy.mode === "endless") return { endlessDepth: economy.endlessDepth };
    if (economy.mode === "colossus") {
      return { bossOnly: true, bossHp: BALANCE.colossus.hp, bossArmor: COLOSSI[economy.colossusVariant()].armor };
    }
    return { boss: this.isBossStage() };
  }
  // Barra de vida acima do objeto (aparece no primeiro dano; no chefe, desde o início).
  ensureBar(o) {
    if (o.bar || economy.mode === "colossus") return;
    if (o.type === "boss" && HD_BOSSBAR && this.textures.exists("ui_boss_bar") && this.textures.exists("ui_boss_fill")) {
      this.bossBar(o);
      return;
    }
    const big = o.type === "boss";
    const w = big ? 150 : 36;
    const y = o.sprite.y - (big ? 9 * BOSS_SCALE + 6 : 28);
    const depth = 2800;
    o.bar = {
      bg: this.add.rectangle(o.sprite.x - w / 2, y, w, big ? 12 : 6, 1182238).setOrigin(0, 0.5).setDepth(depth),
      fill: this.add.rectangle(o.sprite.x - w / 2, y, w, big ? 12 : 6, big ? 14702139 : 7328619).setOrigin(0, 0.5).setDepth(depth + 1)
    };
  }
  // Barra pintada do chefe: um pouco mais estreita que ele, acima do ponto mais alto que ele alcança
  // (punhos levantados no golpe), para não encostar nele. O recheio desce animado de 100% até 5%
  // (a partir daí o próximo golpe destrói o chefe e a barra some junto).
  bossBar(o) {
    const B = HD_BOSSBAR;
    const spr = o.sprite;
    const f = spr.frame;
    const dispW = f.width * BOSS_SCALE;
    const dispH = f.height * BOSS_SCALE;
    const pivot = f.customPivot ? f.pivotY : 0.5;
    const topFrac = HD_BOSSES?.[spr.texture.key]?.top ?? 0;
    const bodyW = dispW * (HD_BOSSES?.[spr.texture.key] ? 0.94 : 1);
    const s = bodyW * 0.88 / B.w;
    const reach = spr.y - (pivot - topFrac) * dispH;
    const x = spr.x;
    const y = reach - 6 - B.h * s / 2;
    const depth = 2800;
    const bg = this.add.image(x, y, "ui_boss_bar").setScale(s).setDepth(depth);
    const fill = this.add.image(x, y, "ui_boss_fill").setScale(s).setDepth(depth + 1);
    fill.setCrop(0, 0, B.w, B.h);
    o.bar = { bg, fill, painted: true, shown: 1 };
    bg.setAlpha(0);
    fill.setAlpha(0);
    this.tweens.add({ targets: [bg, fill], alpha: 1, duration: 400, delay: 300 });
  }
  updateBar(o) {
    if (!o.bar) return;
    const r = Phaser.Math.Clamp(o.hp / o.maxHp, 0, 1);
    if (o.bar.painted) {
      const B = HD_BOSSBAR;
      const to = o.hp > 0 ? Math.max(0.05, r) : 0;
      const setW = (v) => o.bar?.fill.setCrop(0, 0, B.x0 + (B.x1 - B.x0) * v, B.h);
      if (o.bar.tween) o.bar.tween.stop();
      o.bar.tween = this.tweens.addCounter({
        from: o.bar.shown,
        to,
        duration: 260,
        ease: "Sine.easeOut",
        onUpdate: (t) => {
          o.bar && (o.bar.shown = t.getValue());
          setW(t.getValue());
        }
      });
      return;
    }
    o.bar.fill.scaleX = r;
    if (o.type !== "boss") o.bar.fill.setFillStyle(r > 0.5 ? 7328619 : r > 0.25 ? 15251530 : 14702139);
  }
  clearBar(o) {
    if (!o.bar) return;
    o.bar.tween?.stop();
    o.bar.bg.destroy();
    o.bar.fill.destroy();
    o.bar = null;
  }
  buildStage() {
    this.grid.objects.forEach((o) => {
      if (!o) return;
      if (o.sprite) this.tweens.killTweensOf(o.sprite);
      o.sprite?.destroy();
      o.shadow?.destroy();
      o.crack?.destroy();
      o.fx?.forEach((f) => {
        this.tweens.killTweensOf(f);
        f.destroy();
      });
      o.fx = null;
      this.clearBar(o);
    });
    this.applyTheme(economy.arenaWorld, economy.arenaZone, economy.arenaScene);
    releaseGroups(this, /* @__PURE__ */ new Set([this.themeKey, ...this.prefetchOrder(), `boss_${this.themeWorld}`, `boss_${economy.world}`]));
    if (this.stageBuiltOnce) prefetchGroups(this, this.prefetchOrder());
    this.stageBuiltOnce = true;
    const objs = this.grid.generate(economy.world, economy.stage, economy.difficulty, this.stageOptions());
    const spawnTile = BALANCE.stage.spawn[0];
    this.boss = null;
    objs.forEach((o) => {
      const p = this.grid.toWorld(o.x, o.y);
      if (o.type === "boss") {
        const groundY = p.y + this.grid.tile / 2 - 4;
        const cy = groundY - 8.3 * BOSS_SCALE;
        if (!this.anims.exists(`${this.objectTexture("boss")}_slam`)) {
          o.shadow = this.add.ellipse(p.x, groundY - 2, 150, 30, 0, 0.38).setDepth(this.depthFor(o.y, 0.5));
        }
        o.groundY = groundY;
        o.sprite = this.objectSprite("boss", p.x, cy).setScale(0).setDepth(this.depthFor(o.y, 9));
        this.tweens.add({ targets: o.sprite, scale: BOSS_SCALE, duration: 500, ease: "Back.easeOut" });
        this.boss = o;
        if (HD_BOSSES?.[o.sprite.texture.key]?.final) this.finalBossFx(o, p.x, cy, groundY);
        this.ensureBar(o);
        return;
      }
      o.sprite = this.objectSprite(o.type, p.x, p.y).setScale(0).setDepth(this.depthFor(o.y, 1));
      const d = Math.abs(o.x - spawnTile[0]) + Math.abs(o.y - spawnTile[1]);
      this.tweens.add({
        targets: o.sprite,
        scale: BALANCE.grid.spriteScale,
        duration: 220,
        delay: d * 25,
        ease: "Back.easeOut"
      });
    });
    this.bossTime = BALANCE.boss.timeSec;
    this.stageStart = this.time.now;
    this.setAmbience();
    this.stageGold = 0;
    this.stageClearing = false;
    this.game.events.emit("stage-start");
    this.emitProgress();
  }
  emitProgress() {
    const { total, remaining } = this.grid;
    this.game.events.emit("stage-progress", total - remaining, total);
  }
  // ---------- Quem está em campo ----------
  onFieldSet() {
    return new Set(this.field.keys());
  }
  freeSpawnTile() {
    const taken = new Set([...this.field.values()].map((b) => this.grid.idx(b.tx, b.ty)));
    for (const [x, y] of BALANCE.stage.spawn) {
      if (!taken.has(this.grid.idx(x, y))) return [x, y];
    }
    return BALANCE.stage.spawn[0];
  }
  spawnBomber(hero, delay = 300) {
    const [x, y] = this.freeSpawnTile();
    const b = new Bomber(this, hero, x, y);
    this.field.set(hero.uid, b);
    b.placeAt(x, y);
    b.later(delay, () => b.think());
    this.game.events.emit("field-changed");
    return b;
  }
  removeBomber(b, bench) {
    this.field.delete(b.uid);
    if (bench) this.benched.add(b.uid);
    b.destroy();
    this.game.events.emit("field-changed");
  }
  // Chamado pelo herói cansado depois de sair do campo.
  onBomberLeft(b) {
    this.removeBomber(b, true);
    this.queueSync();
  }
  queueSync() {
    if (this.syncQueued) return;
    this.syncQueued = true;
    this.time.delayedCall(30, () => {
      this.syncQueued = false;
      this.syncField();
    });
  }
  heroReady(h) {
    return h.energy >= BALANCE.teams.readyRatio * maxEnergy(h);
  }
  // Coloca/tira heróis para bater com a equipe ativa. Sem ninguém em campo, gira a equipe.
  syncField() {
    if (this.stageClearing) return;
    const team = economy.activeTeam;
    for (const b of [...this.field.values()]) {
      const h = economy.heroByUid(b.uid);
      if (!h || h !== b.hero || !economy.inTeam(h, team)) this.removeBomber(b, false);
    }
    this.fillFromTeam(team);
    if (this.field.size === 0) this.tryRotate();
    else this.setWaiting(false);
  }
  fillFromTeam(team) {
    for (const h of economy.teamMembers(team)) {
      if (this.field.size >= economy.teamSlots) break;
      if (this.benched.has(h.uid)) {
        if (h.energy < maxEnergy(h) * 0.99) continue;
        this.benched.delete(h.uid);
      }
      if (this.field.has(h.uid) || !this.heroReady(h)) continue;
      this.spawnBomber(h, 300 + this.field.size * 150);
    }
  }
  // Campo vazio: espera alguém da equipe do modo recuperar (as equipes não giram mais; 05/12).
  tryRotate() {
    const t = economy.activeTeam;
    if (economy.teamMembers(t).some((h) => this.heroReady(h))) {
      this.benched.clear();
      this.fillFromTeam(t);
      this.setWaiting(false);
      return;
    }
    this.setWaiting(true);
  }
  setWaiting(v) {
    if (this.waiting === v) return;
    this.waiting = v;
    this.game.events.emit("waiting", v);
  }
  energyTick(dt) {
    if (this.boss && !this.stageClearing && economy.mode === "campaign" && !this.bossFree()) {
      this.bossTime -= dt;
      if (this.bossTime <= 0) this.bossFailed();
    }
    if (economy.mode === "colossus" && !this.stageClearing) {
      this.colossusTime -= dt;
      if (this.colossusTime <= 0) this.endColossus();
    }
    if (economy.mode === "endless" && !this.stageClearing) {
      this.endlessTime -= dt;
      this.game.events.emit("endless-tick");
      if (this.endlessTime <= 0) this.endEndless();
    }
    const k = BALANCE.offline.rateSmoothing;
    economy.goldRate = economy.goldRate * (1 - k) + this.tickGold / dt * k;
    this.tickGold = 0;
    const onField = this.onFieldSet();
    assignCapsules(onField, economy.activeTeam);
    recover(dt, onField);
    this.game.events.emit("energy-tick");
    if (!this.stageClearing && (this.field.size === 0 || this.field.size < economy.teamSlots)) this.syncField();
  }
  // ---------- Efeitos de papel ----------
  updateAuraGlow() {
    for (const b of this.field.values()) b.setBuffed(!b.leaving && this.auraEffects(b).attackPct > 0);
  }
  tapField(p) {
    const reach = this.grid.tile * 0.9;
    let best = null;
    let bestD = reach;
    for (const b of this.field.values()) {
      if (!b.ring) continue;
      const c = b.center;
      const d = Math.hypot(p.worldX - c.x, p.worldY - c.y);
      if (d < bestD) {
        bestD = d;
        best = b;
      }
    }
    best?.showAura();
  }
  // Efeitos de aura dos Suportes próximos: o maior de cada tipo vale, não acumula.
  auraEffects(bomber) {
    const fx = { attackPct: 0, energySave: 0, speedPct: 0, luck: 0, fusePct: 0 };
    for (const s of this.field.values()) {
      if (s === bomber || !s.stats.auraRadius) continue;
      if (Math.abs(s.tx - bomber.tx) + Math.abs(s.ty - bomber.ty) > s.stats.auraRadius) continue;
      const ab = s.stats.abil;
      fx.attackPct = Math.max(fx.attackPct, s.stats.auraPct);
      fx.energySave = Math.max(fx.energySave, ab.stamina || 0);
      fx.speedPct = Math.max(fx.speedPct, ab.haste || 0);
      fx.luck = Math.max(fx.luck, ab.blessing || 0);
      fx.fusePct = Math.max(fx.fusePct, ab.quickFuse || 0);
    }
    return fx;
  }
  collectMult(obj) {
    let mult = 1;
    for (const c of this.field.values()) {
      if (c.stats.collect > 0 && manhattan(c, obj) <= c.stats.collectRadius) mult += c.stats.collect;
    }
    return mult;
  }
  // ---------- Dano e destruição ----------
  // Número de dano subindo do objeto. Crítico: maior, laranja, com "CRÍTICO" em cima e um pulo.
  // Os textos são reaproveitados (pool): criar e destruir um texto por golpe gerava centenas de texturas
  // por minuto e pesava na memória do celular.
  dmgText(crit) {
    this.dmgPool = this.dmgPool || { n: [], c: [], t: [] };
    const list = crit ? this.dmgPool.c : this.dmgPool.n;
    let t = list.find((x) => !x.visible);
    if (!t) {
      if (list.length >= (crit ? 12 : 30)) return null;
      t = this.add.text(0, 0, "", {
        fontFamily: FONT,
        fontStyle: "bold",
        fontSize: fs(crit ? 32 : 23),
        color: crit ? "#ffb040" : "#fff4d6",
        stroke: crit ? "#5a0e04" : "#12081c",
        strokeThickness: crit ? 7 : 5
      }).setOrigin(0.5).setDepth(3150).setVisible(false);
      list.push(t);
    }
    return t;
  }
  critTag() {
    const list = this.dmgPool.t;
    let t = list.find((x) => !x.visible);
    if (!t) {
      if (list.length >= 12) return null;
      t = this.add.text(0, 0, "CR\xCDTICO", {
        fontFamily: FONT,
        fontStyle: "bold",
        fontSize: fs(15),
        color: "#ff6a3a",
        stroke: "#2a0602",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(3151).setVisible(false);
      list.push(t);
    }
    return t;
  }
  showDamage(o, dmg, crit) {
    if (!o.sprite) return;
    const t = this.dmgText(crit);
    if (!t) return;
    const p = o.type === "boss" ? o.sprite.getCenter() : this.grid.toWorld(o.x, o.y);
    const x = p.x + Phaser.Math.Between(-10, 10), y = p.y - 18;
    const n = dmg >= 100 ? fmt(dmg) : dmg >= 10 ? String(Math.round(dmg)) : (Math.round(dmg * 10) / 10).toString().replace(".", ",");
    t.setText(crit ? `${n}!` : n).setPosition(x, y).setAlpha(1).setScale(1).setVisible(true);
    const parts = [t];
    if (crit) {
      const tag = this.critTag();
      if (tag) {
        tag.setPosition(x, y - 26).setAlpha(1).setScale(0.6).setVisible(true);
        parts.push(tag);
      }
      t.setScale(0.4);
      this.tweens.add({ targets: parts, scale: 1.15, duration: 140, ease: "Back.easeOut" });
    }
    this.tweens.add({ targets: parts, y: `-=${crit ? 62 : 40}`, duration: crit ? 900 : 650, ease: "Quad.easeOut" });
    this.tweens.add({
      targets: parts,
      alpha: 0,
      delay: crit ? 520 : 360,
      duration: crit ? 380 : 290,
      onComplete: () => parts.forEach((q) => q.setVisible(false))
    });
  }
  damageObject(o, dmg, owner, crit = false) {
    if (o.hp <= 0) return;
    if (dmg > 0) this.showDamage(o, dmg, crit);
    if (economy.mode === "colossus" && o.type === "boss") this.colossusDamage += Math.min(dmg, o.hp);
    o.hp -= dmg;
    if (o.hp <= 1e-3) {
      o.hp = 0;
      this.destroyObject(o, owner);
      return;
    }
    if (o.type === "boss" && this.anims.exists(`${o.sprite.texture.key}_slam`)) o.sprite.setTint(16754832);
    else o.sprite.setTintFill(16777215);
    this.time.delayedCall(70, () => o.sprite?.clearTint());
    this.ensureBar(o);
    this.updateBar(o);
    if (o.type === "boss") {
      this.bossSlam(o);
      return;
    }
    const ratio = o.hp / o.maxHp;
    const key = this.objectTexture(o.type);
    if (isHd(this, key)) {
      const stage = ratio <= 0.34 ? 2 : ratio <= 0.67 ? 1 : 0;
      if (stage && o.dmgStage !== stage && this.textures.exists(`${key}_d${stage}`)) {
        o.dmgStage = stage;
        o.sprite.stop();
        o.sprite.setTexture(`${key}_d${stage}`);
      }
      return;
    }
    const crackKey = ratio <= 0.34 ? "crack_2" : ratio <= 0.67 ? "crack_1" : null;
    if (crackKey) {
      if (!o.crack) {
        o.crack = this.add.image(o.sprite.x, o.sprite.y, crackKey).setScale(BALANCE.grid.spriteScale).setDepth(o.sprite.depth + 0.5);
      } else {
        o.crack.setTexture(crackKey);
      }
    }
  }
  // Chefe pintado: não sai do lugar. Bate no chão em golpes alternados: um ataque recebido faz o golpe,
  // o seguinte só o faz piscar, o próximo golpeia de novo (os ataques durante o golpe não contam).
  bossSlam(o) {
    const spr = o.sprite;
    const key = spr.texture.key;
    const slam = this.anims.get(`${key}_slam`);
    if (!slam || o.slamming) return;
    if (o.slamRest) {
      o.slamRest = false;
      return;
    }
    o.slamming = true;
    spr.play(slam.key);
    spr.off("animationupdate").on("animationupdate", (anim, frame2) => {
      if (anim.key === slam.key && String(frame2.textureFrame) === BOSS_IMPACT_FRAME) this.bossImpact(o);
    });
    spr.off("animationcomplete").on("animationcomplete", (anim) => {
      if (anim.key !== slam.key || !o.sprite) return;
      o.slamming = false;
      o.slamRest = true;
      const idle = this.anims.get(`${key}_idle`);
      if (idle) spr.play(idle.key);
    });
  }
  // Chefe final (Soberano de Ametista): aura de luz pulsando atrás dele e brilhos lilases subindo o tempo todo.
  // Só visual: nada disso causa dano.
  finalBossFx(o, x, cy, groundY) {
    o.fx = [];
    const depth = o.sprite.depth - 0.2;
    const glow = (key, size) => {
      if (this.textures.exists(key)) return;
      const c = this.textures.createCanvas(key, size, size);
      const g = c.context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.35, "rgba(255,255,255,0.55)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.context.fillStyle = g;
      c.context.fillRect(0, 0, size, size);
      c.refresh();
      c.setFilter(Phaser.Textures.FilterMode.LINEAR);
    };
    glow("fx_aura", 256);
    glow("fx_mote", 32);
    {
      const aura = this.add.image(x, cy - 10, "fx_aura").setDisplaySize(300, 330).setTint(11563263).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0).setDepth(depth);
      this.tweens.add({ targets: aura, alpha: 0.6, duration: 500, delay: 300 });
      this.tweens.add({
        targets: aura,
        scaleX: aura.scaleX * 1.12,
        scaleY: aura.scaleY * 1.12,
        duration: 1300,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut",
        delay: 800
      });
      const floor = this.add.image(x, groundY - 6, "fx_aura").setDisplaySize(260, 70).setTint(13668607).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.5).setDepth(this.depthFor(o.y, 0.6));
      this.tweens.add({ targets: floor, alpha: 0.25, duration: 1300, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      const motes = this.add.particles(0, 0, "fx_mote", {
        x: { min: x - 110, max: x + 110 },
        y: { min: groundY - 40, max: groundY },
        speedY: { min: -35, max: -70 },
        speedX: { min: -8, max: 8 },
        lifespan: 2600,
        frequency: 110,
        scale: { start: 0.55, end: 0 },
        alpha: { start: 0.95, end: 0 },
        tint: [14199039, 16769184, 11563263],
        blendMode: Phaser.BlendModes.ADD
      }).setDepth(o.sprite.depth + 0.3);
      o.fx.push(aura, floor, motes);
    }
  }
  // Punhos no chão: tremida curta e poeira dos dois lados.
  bossImpact(o) {
    if (!o.sprite) return;
    if (o.fx?.length) {
      this.cameras.main.flash(220, 200, 150, 255);
      const y2 = o.groundY ?? o.sprite.y + 60;
      for (let i = 0; i < 2; i++) {
        const ring = this.add.ellipse(o.sprite.x, y2 - 6, 60, 22).setStrokeStyle(6 - i * 2, i ? 16769184 : 14196991).setBlendMode(Phaser.BlendModes.ADD).setDepth(this.depthFor(o.y, 0.7));
        this.tweens.add({
          targets: ring,
          scaleX: 9,
          scaleY: 9,
          alpha: 0,
          duration: 700 + i * 200,
          delay: i * 120,
          ease: "Cubic.easeOut",
          onComplete: () => ring.destroy()
        });
      }
    }
    this.cameras.main.shake(140, 4e-3);
    const y = o.groundY ?? o.sprite.y + 60;
    this.debris.boss.explode(6, o.sprite.x - 55, y - 6);
    this.debris.boss.explode(6, o.sprite.x + 55, y - 6);
  }
  destroyObject(o, owner) {
    const { grid } = this;
    (o.tiles || [[o.x, o.y]]).forEach(([x2, y2]) => {
      grid.objects[grid.idx(x2, y2)] = null;
    });
    o.shadow?.destroy();
    grid.remaining -= 1;
    economy.bump("objects");
    if (o.type === "chest") economy.bump("chestObjects");
    const { x, y } = o.sprite;
    this.debris[o.type].explode(BALANCE.juice.debrisCount, x, y);
    if (o.type === "boss") {
      this.tweens.killTweensOf(o.sprite);
      o.sprite.off("animationupdate").off("animationcomplete");
      o.fx?.forEach((f) => {
        this.tweens.killTweensOf(f);
        f.destroy();
      });
      o.fx = null;
      this.cameras.main.shake(400, 0.012);
      this.debris.boss.explode(40, x, y);
      this.boss = null;
    }
    o.sprite.destroy();
    o.sprite = null;
    o.crack?.destroy();
    o.crack = null;
    this.clearBar(o);
    this.loot.drop(o, x, y, owner);
    this.emitProgress();
    if (grid.remaining <= 0) this.stageClear();
  }
  // ---------- Fim de fase ----------
  stageClear() {
    if (this.stageClearing) return;
    this.stageClearing = true;
    this.bombs.clearAll();
    for (const b of [...this.field.values()]) {
      if (b.leaving) this.removeBomber(b, true);
      else {
        b.halt();
        b.celebrate();
      }
    }
    Sfx.play("clear");
    if (economy.mode === "endless") {
      this.endlessCleared();
      return;
    }
    const elapsed = this.stageElapsed();
    const stars = this.starsFor(elapsed);
    const st = economy.recordStars(stars);
    if (st.gained) economy.addCrystals(st.gained * BALANCE.stage.starCrystal);
    if (st.newMilestones) {
      economy.addRewardChests(st.newMilestones);
      economy.addKeys(st.newMilestones);
      for (let i = 0; i < st.newMilestones; i++) addRandomGem();
    }
    const wasBoss = this.isBossStage();
    if (wasBoss) economy.bossCleared();
    addPassXp(passXp("stage") + (wasBoss ? passXp("boss") : 0), "stage");
    const L7 = BALANCE.loot;
    const rec = economy.recordClear();
    const n = economy.stagesCleared;
    const crystals = (rec.first ? L7.stageClearCrystals : 0) + (Math.random() < economy.treeSum("crystalStage") ? 1 : 0);
    const cages = (rec.first && economy.stage % L7.cageEveryStages === 0 ? 1 : 0) + (wasBoss && rec.first ? BALANCE.boss.cages || 0 : 0);
    const keys = n % L7.keyEveryStages === 0 ? 1 : 0;
    const chest = rec.first && economy.stage % L7.rewardChestEvery === 0 ? 1 : 0;
    if (chest) economy.addRewardChests(chest);
    if (wasBoss && rec.first) {
      economy.addCrystals(BALANCE.boss.crystals);
      addRandomGem();
    }
    const mythShards = wasBoss ? bossShards(economy.difficulty, rec.first) : 0;
    const normalSealed = Math.random() < BALANCE.items.stageSealedChance ? 1 : 0;
    if (normalSealed) economy.addSealed(1, currentItemLevel(), economy.world);
    const X2 = BALANCE.items.exclusive;
    const exSealed = wasBoss ? rec.first ? X2.bossFirst : Math.random() < X2.bossChance ? 1 : 0 : 0;
    if (exSealed) economy.addSealed(exSealed, currentItemLevel(), economy.world, true);
    const sealed = normalSealed + exSealed;
    this.loot.stageReward(crystals, cages, keys);
    this.game.events.emit("stage-clear", {
      gold: this.stageGold,
      crystals,
      cages,
      keys,
      chest,
      sealed,
      exSealed,
      stars,
      starsGained: st.gained,
      milestones: st.newMilestones,
      worldStars: st.total,
      boss: wasBoss,
      time: elapsed,
      mythShards,
      ...rec
    });
    this.stageTimer = this.time.delayedCall(BALANCE.stage.clearPauseMs, () => this.nextStage());
  }
  // Segundos desde o início da fase (no relógio do jogo).
  stageElapsed() {
    return Math.max(0, (this.time.now - (this.stageStart ?? this.time.now)) / 1e3);
  }
  // Tempo-alvo das estrelas para a fase atual: [3★, 2★] em segundos.
  starPars() {
    const S2 = BALANCE.stage;
    const gi = economy.world * S2.stagesPerWorld + economy.stage;
    const ease = economy.mode === "campaign" && economy.difficulty === 0 ? earlyEase(gi, "parMult") : 1;
    const p3 = (this.grid.total * S2.starPar3PerObject + (this.isBossStage() ? S2.starBossExtraSec : 0)) * ease;
    return [p3, p3 * (S2.starPar2Mult || 2)];
  }
  starsFor(sec) {
    const [p3, p2] = this.starPars();
    return sec <= p3 ? 3 : sec <= p2 ? 2 : 1;
  }
  nextStage() {
    const worldChanged = economy.advance();
    SaveSystem.save(economy);
    if (worldChanged) this.game.events.emit("world-changed", economy.world);
    this.buildStage();
    const bombers = [...this.field.values()];
    bombers.forEach((b) => b.placeAt(...this.spawnTileFor(b, bombers)));
    bombers.forEach((b, i) => b.later(600 + i * 150, () => b.think()));
    this.syncField();
  }
  spawnTileFor(b, list) {
    return BALANCE.stage.spawn[list.indexOf(b) % BALANCE.stage.spawn.length];
  }
  // Recria a arena e recoloca quem está em campo.
  restage() {
    this.buildStage();
    const stay = [...this.field.values()];
    stay.forEach((b) => b.placeAt(...this.spawnTileFor(b, stay)));
    stay.forEach((b, i) => b.later(500 + i * 150, () => b.think()));
    this.syncField();
  }
  // Para a fase atual no meio (troca de modo ou de fase).
  interrupt() {
    this.stageTimer?.remove(false);
    this.stageClearing = true;
    this.bombs.clearAll();
    for (const b of [...this.field.values()]) if (b.leaving) this.removeBomber(b, true);
  }
  // ---------- Colosso da semana ----------
  colossusTriesLeft() {
    return Math.max(0, BALANCE.colossus.attemptsPerDay - (economy.daily.colossusTries || 0));
  }
  startColossus() {
    if (!economy.endlessUnlocked() || economy.mode !== "campaign" || this.colossusTriesLeft() <= 0) return false;
    economy.ensureColossusWeek();
    economy.daily.colossusTries = (economy.daily.colossusTries || 0) + 1;
    economy.mode = "colossus";
    this.colossusDamage = 0;
    this.colossusTime = BALANCE.colossus.timeSec;
    this.interrupt();
    this.restage();
    this.colossusIntro();
    SaveSystem.save(economy);
    return true;
  }
  endColossus() {
    if (economy.mode !== "colossus") return;
    const C = BALANCE.colossus;
    const damage = Math.round(this.colossusDamage);
    const tier = C.tiers.filter((t) => damage >= t).length;
    const crystals = tier * C.crystalsPerTier;
    const essence = tier * C.essencePerTier;
    const gemKey2 = tier >= C.gemFromTier ? addRandomGem(Math.min(BALANCE.gems.maxLevel, 1 + Math.floor(tier / 2))) : null;
    if (crystals) economy.addCrystals(crystals);
    if (essence) economy.addEssence(essence);
    const mythShards = colossusShards(tier);
    economy.ensureColossusWeek();
    const newBest = damage > economy.stats.colossusWeekBest;
    if (newBest) economy.stats.colossusWeekBest = damage;
    economy.stats.colossusBestEver = Math.max(economy.stats.colossusBestEver, damage);
    economy.bump("colossusRuns");
    economy.mode = "campaign";
    this.interrupt();
    this.restage();
    SaveSystem.save(economy);
    this.game.events.emit("colossus-end", {
      damage,
      tier,
      crystals,
      essence,
      gemKey: gemKey2,
      newBest,
      mythShards,
      weekBest: economy.stats.colossusWeekBest,
      nextTier: C.tiers[tier] ?? null
    });
  }
  // ---------- Abismo Sem Fim ----------
  startEndless() {
    if (!economy.endlessUnlocked() || economy.mode !== "campaign") return false;
    economy.mode = "endless";
    economy.endlessDepth = 1;
    this.endlessTime = BALANCE.endless.timeLimitSec;
    this.interrupt();
    this.restage();
    return true;
  }
  endlessCleared() {
    const E = BALANCE.endless;
    const d = economy.endlessDepth;
    economy.bump("endlessDepths");
    const newRecord = d > economy.stats.endlessBest;
    if (newRecord) economy.stats.endlessBest = d;
    economy.ensureSeason();
    if (d > economy.stats.seasonBest) economy.stats.seasonBest = d;
    const wasLeft = abyssEssenceLeft();
    const essence = grantAbyssEssence(Math.round((E.essencePerDepth + Math.floor(d / 5)) * (1 + economy.treeSum("essencePct"))));
    if (wasLeft > 0 && abyssEssenceLeft() === 0) this.game.events.emit("abyss-essence-cap");
    const chest = d % E.chestEvery === 0 ? 1 : 0;
    if (chest) {
      economy.addRewardChests(1);
      economy.addSealed(1, currentItemLevel(), economy.arenaWorld);
    }
    const mythShards = abyssShards(d, newRecord);
    this.game.events.emit("stage-clear", {
      gold: this.stageGold,
      crystals: 0,
      cages: 0,
      keys: 0,
      chest,
      sealed: chest,
      essence,
      newRecord,
      mythShards
    });
    this.stageTimer = this.time.delayedCall(BALANCE.stage.clearPauseMs, () => {
      economy.endlessDepth += 1;
      this.endlessTime = E.timeLimitSec;
      SaveSystem.save(economy);
      this.restage();
    });
  }
  // Fim da descida (tempo esgotado ou desistência): volta para a campanha.
  endEndless() {
    if (economy.mode !== "endless") return;
    const reached = economy.endlessDepth - 1;
    economy.mode = "campaign";
    this.interrupt();
    SaveSystem.save(economy);
    this.restage();
    this.game.events.emit("endless-end", { reached, best: economy.stats.endlessBest });
  }
  // Vai para uma fase escolhida no Mapa.
  goToStage(d, w, s) {
    if (!economy.goTo(d, w, s)) return false;
    this.stageTimer?.remove(false);
    this.stageClearing = true;
    this.bombs.clearAll();
    const bombers = [...this.field.values()];
    bombers.forEach((b) => {
      if (b.leaving) this.removeBomber(b, true);
    });
    SaveSystem.save(economy);
    this.buildStage();
    const stay = [...this.field.values()];
    stay.forEach((b) => b.placeAt(...this.spawnTileFor(b, stay)));
    stay.forEach((b, i) => b.later(500 + i * 150, () => b.think()));
    this.syncField();
    return true;
  }
  // Recomeça do zero (botão "Reiniciar progresso").
  restartRun() {
    this.stageTimer?.remove(false);
    this.bombs.clearAll();
    for (const b of [...this.field.values()]) this.removeBomber(b, false);
    this.benched.clear();
    this.buildStage();
    this.syncField();
  }
};

// src/systems/Rewards.js
var between = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1));
function canOpenChest() {
  return economy.rewardChests > 0 && economy.keys > 0;
}
function openRewardChest() {
  if (!canOpenChest()) return null;
  const R2 = BALANCE.rewardChest;
  economy.rewardChests -= 1;
  economy.keys -= 1;
  economy.bump("chestsOpened");
  const gi = economy.globalIndex();
  const gold = Math.round(R2.goldPerStage * gi * BALANCE.difficulties[economy.difficulty].reward);
  const crystals = between(R2.crystals);
  const minerals = between(R2.minerals);
  const cage = Math.random() < R2.cageChance ? 1 : 0;
  economy.addGold(gold);
  economy.addCrystals(crystals);
  economy.addMineral(economy.world, minerals);
  if (cage) economy.addCages(cage);
  const sealed = BALANCE.items.rewardChestSealed;
  economy.addSealed(sealed, currentItemLevel(), economy.world, Math.random() < BALANCE.items.exclusive.rewardChestChance);
  const gem = addRandomGem();
  economy.emit("currency");
  return { gold, crystals, minerals, cage, sealed, gem, world: economy.world };
}

// src/ui/Panel.js
var Panel = class extends Phaser.GameObjects.Container {
  constructor(scene, title, onClose) {
    const L7 = BALANCE.layout;
    super(scene, 0, L7.tabsY);
    this.openY = L7.arenaY;
    this.closedY = L7.tabsY;
    this.w = BALANCE.screen.width;
    this.h = L7.tabsY - L7.arenaY;
    this.isOpen = false;
    const bg = frame(scene, 0, 0, this.w, this.h, COL.panel, 0.98).setOrigin(0);
    bg.setInteractive();
    const glow = scene.add.image(this.w / 2, 0, royalGlowKey(scene)).setOrigin(0.5, 0).setDisplaySize(this.w, 320);
    const edge = scene.add.image(this.w / 2, 0, goldBandKey(scene)).setOrigin(0.5, 0.25).setDisplaySize(this.w, 10);
    this.titleText = scene.add.text(24, 44, title, {
      fontFamily: TITLE_FONT,
      fontSize: fs(38),
      color: TXT.gold
    }).setOrigin(0, 0.5).setStroke(TXT.ink, 6).setShadow(0, 0, "rgba(255,176,42,0.55)", 14, false, true);
    const close = new Button(scene, this.w - 90, 44, 150, 64, STR.close, onClose, {
      fontSize: 22,
      color: COL.card,
      border: COL.border
    });
    this.closeBtn = close;
    this.add([bg, glow, edge, this.titleText, close]);
    this.setVisible(false).setDepth(100).setX(-1e4);
    scene.add.existing(this);
  }
  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.setVisible(true).setX(0);
    this.scene.tweens.killTweensOf(this);
    this.y = this.closedY;
    this.scene.tweens.add({ targets: this, y: this.openY, duration: 220, ease: "Cubic.easeOut" });
    this.onOpen?.();
  }
  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      y: this.closedY,
      duration: 180,
      ease: "Cubic.easeIn",
      onComplete: () => {
        this.setVisible(false).setX(-1e4);
        this.onClosed?.();
      }
    });
  }
};

// src/ui/MapPanel.js
var W6 = BALANCE.screen.width;
var CARD_Y = 145;
var CARD_H = 116;
var NODE_R = 30;
var TRAIL_X = 40;
var TRAIL_Y = 196;
var PER_ZONE = BALANCE.stage.stagesPerWorld / BALANCE.stage.zonesPerWorld;
var MapPanel = class extends Panel {
  constructor(scene, { onClose, onTravel, onOpenChest }) {
    super(scene, STR.mapTitle, onClose);
    this.onTravel = onTravel;
    this.viewDiff = economy.difficulty;
    this.viewWorld = null;
    this.worldsView = scene.add.container(0, 0);
    this.stagesView = scene.add.container(0, 0).setVisible(false);
    this.add([this.worldsView, this.stagesView]);
    this.buildWorldsView(scene, onOpenChest);
    this.buildStagesView(scene);
    this.onOpen = () => {
      this.viewDiff = economy.difficulty;
      this.showWorlds();
    };
  }
  // ---------- Lista de mundos ----------
  buildWorldsView(s, onOpenChest) {
    const v = this.worldsView;
    const bw = 126;
    const x0 = (W6 - (5 * bw + 4 * 6)) / 2 + bw / 2;
    this.diffBtns = DIFFICULTY_SHORT.map((name, d) => {
      const b = new Button(s, x0 + d * (bw + 6), 100, bw, 56, name, () => this.pickDiff(d), {
        fontSize: 19,
        color: COL.card,
        border: COL.border,
        onDisabledClick: () => s.toast.show(STR.diffLocked(DIFFICULTIES[d - 1]), 2e3)
      });
      v.add(b);
      return b;
    });
    this.worldCards = WORLDS.map((wd, w) => {
      const y = CARD_Y + w * (CARD_H + 10);
      const bg = card(s, 24, y, W6 - 48, CARD_H);
      const ore = s.add.image(74, y + 46, `ore_${w}`).setScale(5);
      const oreCount = txt(s, 74, y + 92, "", 16, TXT.dim).setOrigin(0.5);
      const name = txt(s, 124, y + 28, wd.name, 24, TXT.main).setOrigin(0, 0.5);
      const prog = txt(s, 124, y + 60, "", 18, TXT.dim).setOrigin(0, 0.5);
      const bar = new ProgressBar(s, 124, y + 90, 330, 12, COL.gold);
      const status = txt(s, 590, y + 58, "", 17, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(200);
      const lock = s.add.image(590, y + 34, "icon_lock").setScale(4);
      const play = new Button(s, 590, y + 58, 170, 64, STR.play, () => this.showStages(w), { fontSize: 24 });
      bg.setInteractive({ useHandCursor: true });
      bg.on("pointerup", () => {
        if (economy.worldAvailable(this.viewDiff, w)) this.showStages(w);
      });
      v.add([bg, ore, oreCount, name, prog, bar, status, lock, play]);
      return { bg, ore, oreCount, name, prog, bar, status, lock, play };
    });
    const by = 790;
    v.add(card(s, 24, by, W6 - 48, 126, COL.gold));
    v.add(s.add.image(66, by + 34, "ui_chest").setScale(3));
    this.chestText = txt(s, 100, by + 34, "", 22, TXT.main).setOrigin(0, 0.5);
    this.openBtn = new Button(s, 190, by + 88, 300, 52, STR.openChest, onOpenChest, {
      fontSize: 21,
      color: 3547214,
      border: 11041312,
      onDisabledClick: () => s.toast.show(economy.rewardChests <= 0 ? STR.needChest : STR.needKey, 2400)
    });
    this.autoBtn = new Button(s, 530, by + 46, 280, 60, "", () => this.toggleAuto(), {
      fontSize: 21,
      color: COL.card,
      border: COL.border
    });
    this.autoInfo = txt(s, 530, by + 100, "", 15, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(290);
    v.add([this.chestText, this.openBtn, this.autoBtn, this.autoInfo]);
  }
  pickDiff(d) {
    if (!economy.difficultyAvailable(d)) return;
    this.viewDiff = d;
    this.refresh();
  }
  toggleAuto() {
    economy.autoAdvance = !economy.autoAdvance;
    this.refresh();
  }
  showWorlds() {
    this.viewWorld = null;
    this.worldsView.setVisible(true);
    this.stagesView.setVisible(false);
    this.titleText.setText(STR.mapTitle);
    this.refresh();
  }
  // ---------- Trilha de fases (uma ilustração por zona) ----------
  buildStagesView(s) {
    const v = this.stagesView;
    this.backBtn = new Button(s, 100, 104, 150, 56, STR.back, () => this.showWorlds(), {
      fontSize: 21,
      color: COL.card,
      border: COL.border
    });
    this.stageHeader = txt(s, 420, 104, "", 24, TXT.gold).setOrigin(0.5);
    v.add([this.backBtn, this.stageHeader]);
    this.viewZone = 0;
    this.zoneBtns = [0, 1, 2].map((z) => {
      const b = new Button(s, 132 + z * 228, 160, 218, 52, "", () => {
        this.viewZone = z;
        this.refresh();
      }, {
        fontSize: 18,
        color: COL.card,
        border: COL.border
      });
      v.add(b);
      return b;
    });
    this.trailBg = frame(s, TRAIL_X, TRAIL_Y, 640, 560, 1182238).setOrigin(0).setStrokeStyle(3, COL.border);
    this.trailImg = s.add.image(TRAIL_X, TRAIL_Y, "__DEFAULT").setOrigin(0).setVisible(false);
    v.add([this.trailBg, this.trailImg]);
    this.nodes = [];
    for (let i = 0; i < PER_ZONE; i++) {
      const ring = s.add.circle(0, 0, NODE_R + 8, 16777215, 0).setStrokeStyle(4, 16777215, 0.9).setVisible(false);
      const circle = s.add.circle(0, 0, NODE_R, COL.card).setStrokeStyle(4, 1182238);
      const label = txt(s, 0, 0, "", 22, TXT.main, true).setOrigin(0.5);
      const lock = s.add.image(0, 0, "icon_lock").setScale(2);
      const chest = s.add.image(0, 0, "ui_chest").setScale(2);
      const stars = [-16, 0, 16].map(() => s.add.image(0, 0, "star_empty").setScale(2));
      circle.setInteractive({ useHandCursor: true });
      const node = { ring, circle, label, lock, chest, stars, stage: 0 };
      circle.on("pointerup", () => this.tapStage(node.stage));
      v.add([ring, circle, label, lock, chest, ...stars]);
      this.nodes.push(node);
    }
    s.tweens.add({ targets: this.nodes.map((n) => n.ring), scale: 1.12, duration: 600, yoyo: true, repeat: -1 });
    this.stageFooter = txt(s, W6 / 2, 790, "", 20, TXT.dim).setOrigin(0.5);
    this.stageOre = s.add.image(0, 790, "ore_0").setScale(3);
    v.add([this.stageFooter, this.stageOre]);
  }
  placeNodes(w, z) {
    const tr = HD_TRAILS?.[`${w}_${z}`];
    this.nodes.forEach((n, i) => {
      const p = tr ? tr.nodes[i] : [80 + i % 4 * 160, 500 - Math.floor(i / 4) * 260 - i % 2 * 60];
      const x = TRAIL_X + p[0];
      const y = TRAIL_Y + p[1];
      n.pos = { x, y };
      n.ring.setPosition(x, y);
      n.circle.setPosition(x, y);
      n.lock.setPosition(x, y + 18);
      n.chest.setPosition(x + 26, y - 26);
      n.stars.forEach((st, k) => st.setPosition(x + (k - 1) * 16, y + 40));
    });
  }
  showStages(w) {
    if (!economy.worldAvailable(this.viewDiff, w)) return;
    this.viewWorld = w;
    const here = economy.difficulty === this.viewDiff && economy.world === w;
    const next = Math.min(BALANCE.stage.stagesPerWorld, economy.progress[this.viewDiff][w] + 1);
    this.viewZone = zoneOfStage(here ? economy.stage : next);
    const g = `trails_${w}`;
    if (!groupLoaded(g)) ensureGroup(this.scene.battle, g, () => {
      if (this.viewWorld === w) this.refresh();
    });
    this.worldsView.setVisible(false);
    this.stagesView.setVisible(true);
    this.titleText.setText("");
    this.refresh();
  }
  tapStage(s) {
    const d = this.viewDiff;
    const w = this.viewWorld;
    if (!economy.stageAvailable(d, w, s)) {
      this.scene.toast.show(STR.stageLocked, 1400);
      return;
    }
    this.onTravel(d, w, s);
  }
  // ---------- Atualização ----------
  refresh() {
    if (this.viewWorld === null) this.refreshWorlds();
    else this.refreshStages();
  }
  refreshWorlds() {
    const d = this.viewDiff;
    const spw = BALANCE.stage.stagesPerWorld;
    this.diffBtns.forEach((b, i) => {
      const ok = economy.difficultyAvailable(i);
      b.setEnabled(ok);
      if (ok) b.setColors(i === d ? COL.btn : COL.card, i === d ? COL.btnBorder : COL.border);
      b.label.setColor(ok ? DIFFICULTY_COLORS[i] : TXT.dim);
      if (i === d && ok) b.label.setColor(TXT.main);
    });
    this.worldCards.forEach((c, w) => {
      const ok = economy.worldAvailable(d, w);
      const done = economy.progress[d][w];
      const here = economy.difficulty === d && economy.world === w;
      c.oreCount.setText(`x${fmt(economy.minerals[w])}`);
      fit(c.prog.setText(STR.worldProgress(done, spw, economy.worldStars(d, w), spw * 3)), 330);
      c.bar.setValue(done / spw);
      c.bg.setStrokeStyle(here ? 4 : 3, here ? COL.gold : COL.border).setAlpha(ok ? 1 : 0.55);
      c.name.setColor(ok ? TXT.main : TXT.dim);
      c.lock.setVisible(!ok);
      c.play.setVisible(ok);
      c.status.setVisible(!ok || here);
      if (!ok) {
        const prevWorldOk = w === 0 || economy.progress[d][w - 1] >= spw;
        c.status.setText(prevWorldOk ? STR.worldLockedDiff(DIFFICULTIES[d - 1]) : STR.worldLockedPrev(WORLDS[w - 1].name)).setY(CARD_Y + w * (CARD_H + 10) + 84);
      } else if (here) {
        c.status.setText(STR.worldCurrent).setColor(TXT.gold).setY(CARD_Y + w * (CARD_H + 10) + 104);
      }
      if (!ok) c.status.setColor(TXT.dim);
      c.play.setY(CARD_Y + w * (CARD_H + 10) + (here ? 48 : 58));
    });
    this.chestText.setText(STR.chestsLine(economy.rewardChests, economy.keys));
    const many = Math.min(economy.rewardChests, economy.keys);
    this.openBtn.setLabel(canOpenAllChests() && many > 1 ? STR.openAllChests(many) : STR.openChest).setEnabled(canOpenChest());
    this.autoBtn.setLabel(economy.autoAdvance ? STR.autoAdvanceOn : STR.autoAdvanceOff).setColors(economy.autoAdvance ? COL.btn : COL.card, economy.autoAdvance ? COL.btnBorder : COL.border);
    this.autoInfo.setText(economy.autoAdvance ? STR.autoAdvanceInfoOn : STR.autoAdvanceInfoOff);
  }
  refreshStages() {
    const d = this.viewDiff;
    const w = this.viewWorld;
    const z = this.viewZone;
    const done = economy.progress[d][w];
    const every = BALANCE.loot.rewardChestEvery;
    fit(this.stageHeader.setText(`${WORLDS[w].name} \xB7 ${DIFFICULTIES[d]}`), 440);
    this.zoneBtns.forEach((b, i) => {
      const first = i * PER_ZONE + 1;
      const open = economy.stageAvailable(d, w, first);
      const on = i === z;
      b.setLabel(open ? ZONES[w][i].name : `${ZONES[w][i].name}`);
      b.setColors(on ? COL.btn : COL.card, on ? COL.btnBorder : COL.border);
      b.setAlpha(open ? 1 : 0.5);
      fit(b.label, 200);
    });
    const tr = HD_TRAILS?.[`${w}_${z}`];
    const has = tr && this.scene.textures.exists(tr.key);
    this.trailImg.setVisible(!!has);
    if (has) this.trailImg.setTexture(tr.key);
    this.placeNodes(w, z);
    this.nodes.forEach((n, i) => {
      const s = z * PER_ZONE + i + 1;
      n.stage = s;
      const cleared2 = s <= done;
      const available = economy.stageAvailable(d, w, s);
      const here = economy.difficulty === d && economy.world === w && economy.stage === s;
      const fill = cleared2 ? COL.gold : available ? COL.btn : 2892344;
      n.circle.setFillStyle(fill).setStrokeStyle(4, s === BALANCE.stage.stagesPerWorld ? 14170714 : 1182238);
      n.label.setText(String(s)).setColor(cleared2 ? "#12081c" : available ? TXT.main : TXT.dim).setPosition(n.pos.x, n.pos.y - (available ? 0 : 7));
      n.lock.setVisible(!available);
      n.ring.setVisible(here);
      n.chest.setVisible(s % every === 0 && s > done);
      const st = economy.starsOf(d, w, s);
      n.stars.forEach((img, k) => img.setVisible(cleared2).setTexture(k < st ? "star" : "star_empty"));
    });
    this.stageFooter.setText(`${WORLDS[w].mineral.name}: ${fmt(economy.minerals[w])}`);
    this.stageOre.setTexture(`ore_${w}`).setX(W6 / 2 - this.stageFooter.width / 2 - 24);
  }
};

// src/ui/RewardModal.js
var SW = BALANCE.screen.width;
var MAX_ROWS = 6;
var WIN_W = 600;
var X03 = (SW - WIN_W) / 2;
var CX = SW / 2;
var MID = 640;
var ICON_ZONE = 250;
var ROW_H2 = 76;
var ROW_GAP2 = 12;
var RIBBONS = {
  red: [12597547, 9051170, 4852240],
  purple: [9063128, 5909146, 2756672],
  blue: [3832536, 2051226, 795728],
  green: [3844170, 2058794, 667664],
  gold: [15247408, 11563024, 4860420],
  crimson: [14170714, 9050672, 4196376]
};
function ensureTextures(scene) {
  if (!scene.textures.exists("rw_bg")) {
    const c = scene.textures.createCanvas("rw_bg", 300, 540);
    const ctx2 = c.getContext();
    const g = ctx2.createRadialGradient(150, 150, 10, 150, 200, 420);
    g.addColorStop(0, "#7a34c8");
    g.addColorStop(0.42, "#2c1254");
    g.addColorStop(0.8, "#170a2a");
    g.addColorStop(1, "#120820");
    ctx2.fillStyle = g;
    ctx2.fillRect(0, 0, 300, 540);
    c.refresh();
  }
  if (!scene.textures.exists("rw_rays")) {
    const N3 = 800;
    const c = scene.textures.createCanvas("rw_rays", N3, N3);
    const ctx2 = c.getContext();
    const r = N3 / 2;
    ctx2.fillStyle = "rgba(255,214,110,0.28)";
    const rays = 16;
    for (let i = 0; i < rays; i++) {
      const a0 = i / rays * Math.PI * 2;
      const a1 = a0 + Math.PI * 2 / rays * 0.42;
      ctx2.beginPath();
      ctx2.moveTo(r, r);
      ctx2.arc(r, r, r, a0, a1);
      ctx2.closePath();
      ctx2.fill();
    }
    ctx2.globalCompositeOperation = "destination-in";
    const fade = ctx2.createRadialGradient(r, r, 0, r, r, r);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(0.35, "rgba(0,0,0,0.9)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    ctx2.fillStyle = fade;
    ctx2.fillRect(0, 0, N3, N3);
    c.refresh();
  }
}
var RewardModal = class extends Modal {
  constructor(scene) {
    super(scene, 450, 0.8);
    const s = scene;
    ensureTextures(s);
    this.bg = s.add.image(X03, 0, "rw_bg").setOrigin(0);
    this.rays = s.add.image(CX, 0, "rw_rays").setDisplaySize(980, 980).setAlpha(0.9);
    this.maskG = s.make.graphics({ x: 0, y: BALANCE.layout.modalDY || 0 }, false);
    this.rays.setMask(this.maskG.createGeometryMask());
    this.win = frame(s, X03, 0, WIN_W, 400, null).setOrigin(0).setStrokeStyle(4, COL.gold);
    this.win.setInteractive();
    this.add([this.bg, this.rays, this.win]);
    this.glow = s.add.circle(CX, 0, 110, 16765024, 0.22);
    this.top = s.add.image(CX, 0, "ui_chest");
    this.decor = [
      ["coin", -205, -95, 54],
      ["coin", 175, -125, 44],
      ["crystal", -150, 85, 48],
      ["coin", 200, 70, 48],
      ["crystal", 120, -80, 38]
    ].map(([k, dx, dy, size]) => ({ img: s.add.image(CX + dx, 0, k), dx, dy, size }));
    this.sparks = [[-170, -10], [205, -20], [-40, -130], [70, 120], [-235, 60]].map(([dx, dy], i) => ({
      img: s.add.rectangle(CX + dx, 0, i % 2 ? 7 : 10, i % 2 ? 7 : 10, 16774064).setAngle(45),
      dx,
      dy
    }));
    this.add([this.glow, ...this.decor.map((d) => d.img), ...this.sparks.map((p) => p.img), this.top]);
    this.ribbon = s.add.graphics();
    this.title = s.add.text(CX, 0, "", { fontFamily: TITLE_FONT, fontSize: fs(34), color: "#fff4d0" }).setOrigin(0.5).setStroke("#4a0a10", 6);
    this.subtitle = txt(s, CX, 0, "", 20, "#d8c8f0").setOrigin(0.5, 0).setAlign("center").setWordWrapWidth(WIN_W - 70);
    this.add([this.ribbon, this.title, this.subtitle]);
    this.rows = [];
    for (let i = 0; i < MAX_ROWS; i++) {
      const bg = frame(s, X03 + 30, 0, WIN_W - 60, ROW_H2, 2364220).setOrigin(0).setStrokeStyle(3, 8016920);
      const icon = s.add.image(X03 + 66, 0, "coin");
      const label = txt(s, X03 + 104, 0, "", 27, TXT.main, true).setOrigin(0, 0.5);
      const note = txt(s, X03 + WIN_W - 48, 0, "", 16, TXT.dim).setOrigin(1, 0.5);
      this.add([bg, icon, label, note]);
      this.rows.push({ bg, icon, label, note });
    }
    this.tipBg = frame(s, X03 + 30, 0, WIN_W - 60, 70, 3810320).setOrigin(0).setStrokeStyle(3, 16767082);
    this.tipIcon = s.add.image(X03 + 66, 0, "icon_premium");
    this.tipText = txt(s, X03 + 102, 0, "", 17, TXT.gold, true).setOrigin(0, 0.5).setWordWrapWidth(WIN_W - 170);
    this.tipArrow = txt(s, X03 + WIN_W - 50, 0, "\u203A", 30, TXT.gold, true).setOrigin(0.5);
    this.tipBg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
      const t = this.tip;
      if (!t?.onTap) return;
      this.done();
      t.onTap();
    });
    this.add([this.tipBg, this.tipIcon, this.tipText, this.tipArrow]);
    this.btn = new Button(s, CX, 0, 440, 92, STR.collect, () => this.done(), { fontSize: 32 });
    this.add(this.btn);
  }
  // Ajusta uma imagem para caber num quadrado de "size" (os ícones têm tamanhos de textura diferentes).
  fitIcon(img, key, frameName, size) {
    if (frameName) img.setTexture(key, frameName);
    else img.setTexture(key);
    const f = img.frame;
    img.setScale(size / Math.max(f.width, f.height));
  }
  drawRibbon(y, w, color) {
    const [main, dark, edge] = RIBBONS[color] || RIBBONS.red;
    const g = this.ribbon.clear();
    const h = 70;
    const x = CX - w / 2;
    for (const side of [-1, 1]) {
      const bx = side < 0 ? x - 34 : x + w - 22;
      g.fillStyle(dark, 1).lineStyle(4, 16767082, 1);
      const pts = side < 0 ? [[bx, y + 12], [bx + 56, y + 12], [bx + 56, y + h + 12], [bx, y + h + 12], [bx + 18, y + 12 + h / 2]] : [[bx, y + 12], [bx + 56, y + 12], [bx + 38, y + 12 + h / 2], [bx + 56, y + h + 12], [bx, y + h + 12]];
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]);
      pts.slice(1).forEach(([px, py]) => g.lineTo(px, py));
      g.closePath();
      g.fillPath();
      g.strokePath();
    }
    g.fillStyle(main, 1).fillRoundedRect(x, y, w, h, 10);
    g.fillStyle(dark, 1).fillRoundedRect(x, y + h * 0.62, w, h * 0.38, { tl: 0, tr: 0, bl: 10, br: 10 });
    g.lineStyle(4, 16767082, 1).strokeRoundedRect(x, y, w, h, 10);
    g.fillStyle(edge, 0.9).fillRect(x + 6, y + h + 2, w - 12, 6);
    this.title.setStroke("#" + edge.toString(16).padStart(6, "0"), 6);
  }
  show({ title, subtitle = "", items = [], top = null, ribbon = "red", tip = null }, onClose) {
    this.onClose = onClose;
    this.tip = tip;
    const n = Math.min(MAX_ROWS, items.length);
    this.title.setText(title).setScale(1);
    if (this.title.width > WIN_W - 150) this.title.setScale((WIN_W - 150) / this.title.width);
    this.subtitle.setText(subtitle || "");
    const subH = subtitle ? this.subtitle.height + 22 : 8;
    const rowsH = n * (ROW_H2 + ROW_GAP2);
    let tipBox = 70;
    if (tip) {
      this.tipText.setScale(1).setWordWrapWidth(WIN_W - (tip.onTap ? 190 : 150)).setText(tip.text);
      tipBox = Math.max(70, Math.ceil(this.tipText.height) + 22);
    }
    const tipH = tip ? tipBox + 14 : 0;
    const H3 = ICON_ZONE + 86 + subH + rowsH + tipH + 132;
    const y0 = Math.max(16, MID - H3 / 2);
    this.bg.setPosition(X03, y0).setDisplaySize(WIN_W, H3);
    this.win.setPosition(X03, y0);
    this.win.resize(WIN_W, H3);
    this.maskG.clear().fillStyle(16777215).fillRect(X03 + 4, y0 + 4, WIN_W - 8, H3 - 8);
    const iy = y0 + 136;
    this.rays.setY(iy);
    this.glow.setY(iy);
    const t = top || { icon: "ui_chest" };
    this.fitIcon(this.top, t.icon, t.frame, t.size || 220);
    this.top.setY(iy);
    this.decor.forEach((d) => {
      this.fitIcon(d.img, d.img.texture.key, null, d.size);
      d.img.setY(iy + d.dy);
    });
    this.sparks.forEach((p) => p.img.setY(iy + p.dy));
    const ry = y0 + ICON_ZONE;
    const rw = Math.min(WIN_W - 70, Math.max(360, this.title.displayWidth + 110));
    this.drawRibbon(ry, rw, ribbon);
    this.title.setY(ry + 35);
    this.subtitle.setY(ry + 86);
    let y = ry + 86 + subH;
    this.rows.forEach((r, i) => {
      const it = items[i];
      const show = i < n;
      [r.bg, r.icon, r.label, r.note].forEach((o) => o.setVisible(show));
      if (!show) return;
      r.bg.setY(y);
      this.fitIcon(r.icon, it.icon, it.frame, 52);
      r.icon.setY(y + ROW_H2 / 2);
      r.note.setText(it.note || "").setY(y + ROW_H2 / 2);
      r.label.setText(it.text).setColor(it.color || TXT.main).setY(y + ROW_H2 / 2);
      fit(r.label, WIN_W - 140 - (it.note ? r.note.width + 16 : 0));
      [r.bg, r.icon, r.label, r.note].forEach((o) => o.setAlpha(0));
      this.scene.tweens.add({ targets: [r.bg, r.icon, r.label, r.note], alpha: 1, duration: 220, delay: 180 + i * 110 });
      y += ROW_H2 + ROW_GAP2;
    });
    [this.tipBg, this.tipIcon, this.tipText, this.tipArrow].forEach((o) => o.setVisible(!!tip));
    if (tip) {
      this.tipBg.setY(y + 2);
      this.tipBg.resize?.(WIN_W - 60, tipBox);
      const cy = y + 2 + tipBox / 2;
      this.fitIcon(this.tipIcon, tip.icon || "icon_premium", tip.frame, 44);
      this.tipIcon.setY(cy);
      this.tipText.setY(cy);
      this.tipArrow.setY(cy - 2).setVisible(!!tip.onTap);
      y += tipH;
    }
    this.btn.setY(y0 + H3 - 74);
    this.open();
    this.animate();
  }
  // Raios girando, ícone balançando, moedas flutuando e faíscas piscando (param ao fechar).
  animate() {
    const tw = this.scene.tweens;
    this.stopAnims();
    const add = (cfg) => this.anims.push(tw.add(cfg));
    this.anims = [];
    this.rays.setAngle(0);
    add({ targets: this.rays, angle: 360, duration: 26e3, repeat: -1 });
    const baseS = this.top.scale;
    this.top.setScale(baseS * 0.6);
    add({ targets: this.top, scale: baseS, duration: 380, ease: "Back.easeOut" });
    add({ targets: this.top, y: this.top.y - 8, duration: 1300, yoyo: true, repeat: -1, ease: "Sine.easeInOut", delay: 380 });
    add({ targets: this.glow, scale: 1.25, alpha: 0.08, duration: 1100, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    this.decor.forEach((d, i) => add({ targets: d.img, y: d.img.y - 10, angle: i % 2 ? 10 : -10, duration: 1200 + i * 170, yoyo: true, repeat: -1, ease: "Sine.easeInOut" }));
    this.sparks.forEach((p, i) => {
      p.img.setAlpha(0.2);
      add({ targets: p.img, alpha: 1, scale: 1.4, duration: 600 + i * 90, yoyo: true, repeat: -1, delay: i * 140 });
    });
  }
  stopAnims() {
    (this.anims || []).forEach((a) => a.stop());
    this.anims = [];
  }
  close() {
    this.stopAnims();
    super.close();
  }
  done() {
    this.close();
    this.onClose?.();
  }
};

// src/systems/Altar.js
var A2 = BALANCE.altar;
var MAX_RARITY = 4;
function itemRecipeCost(rarity, items = []) {
  const unit = items.length ? Math.max(...items.map(itemStageGold)) : stageGoldAt(economy.globalIndex(), economy.difficulty);
  return Math.max(Math.round(A2.itemMinGold * Math.pow(A2.itemMinGrowth, rarity)), Math.round(unit * A2.itemStages[rarity]));
}
function heroRecipeCost(rarity) {
  const unit = stageGoldAt(economy.globalIndex(), economy.difficulty);
  return Math.max(Math.round(A2.heroMinGold * Math.pow(A2.heroMinGrowth, rarity)), Math.round(unit * A2.heroStages[rarity]));
}
function freeItems(slot, rarity) {
  return economy.items.filter((it) => it.slot === slot && it.rarity === rarity && !it.cls && !it.locked && !economy.equippedBy(it.uid)).sort((a, b) => itemPower(a) - itemPower(b));
}
function freeHeroes(rarity, onField) {
  return economy.heroes.filter((h) => h.rarity === rarity && !h.locked && !onField.has(h.uid) && !economy.onExpedition(h.uid)).sort((a, b) => computeStats(a).power - computeStats(b).power);
}
function recipes(onField = /* @__PURE__ */ new Set()) {
  const out = [];
  for (let r = 0; r < MAX_RARITY; r++) {
    const hs = freeHeroes(r, onField).length;
    if (hs > 0) out.push({ kind: "hero", rarity: r, have: hs, need: A2.heroes, cost: heroRecipeCost(r) });
  }
  for (const slot of SLOT_IDS) {
    for (let r = 0; r < MAX_RARITY; r++) {
      const n = freeItems(slot, r).length;
      if (n > 0) out.push({ kind: "item", slot, rarity: r, have: n, need: A2.items, cost: itemRecipeCost(r, freeItems(slot, r).slice(0, A2.items)) });
    }
  }
  return out.sort((a, b) => (b.have >= b.need) - (a.have >= a.need) || b.have / b.need - a.have / a.need || b.rarity - a.rarity);
}
function canCombine(rec, onField = /* @__PURE__ */ new Set()) {
  if (economy.gold < rec.cost) return false;
  if (rec.kind === "item") return freeItems(rec.slot, rec.rarity).length >= A2.items;
  return freeHeroes(rec.rarity, onField).length >= A2.heroes && economy.heroes.length - (A2.heroes - 1) >= 3;
}
var altarChance = (rarity) => A2.chance?.[rarity] ?? 1;
function roll(rarity) {
  const ok = Math.random() < altarChance(rarity);
  return { ok, bless: ok && Math.random() < (A2.blessChance || 0) };
}
function bless(out) {
  if (out.item) out.item.plus = Math.min(BALANCE.forge.maxPlus, (out.item.plus || 0) + (A2.blessForge || 3));
  if (out.hero) out.hero.stars = Math.max(out.hero.stars || 0, 1);
  out.bless = true;
  return out;
}
function altarItemOk(it) {
  return !!it && !it.cls && !it.locked && !economy.equippedBy(it.uid) && it.rarity < MAX_RARITY;
}
function altarHeroOk(h, onField = /* @__PURE__ */ new Set()) {
  return !!h && !h.locked && !onField.has(h.uid) && !economy.onExpedition(h.uid) && h.rarity < MAX_RARITY;
}
function chosenCost(kind, uids) {
  if (!uids.length) return null;
  if (kind === "item") {
    const items = uids.map((u) => economy.itemByUid(u)).filter(Boolean);
    return items.length ? itemRecipeCost(items[0].rarity, items) : null;
  }
  const h = economy.heroes.find((x) => x.uid === uids[0]);
  return h ? heroRecipeCost(h.rarity) : null;
}
function combineChosen(kind, uids, onField = /* @__PURE__ */ new Set()) {
  if (kind === "item") {
    const items = uids.map((u) => economy.itemByUid(u));
    if (items.length !== A2.items || items.some((it) => !altarItemOk(it))) return null;
    const { slot, rarity: rarity2 } = items[0];
    if (items.some((it) => it.slot !== slot || it.rarity !== rarity2)) return null;
    const cost2 = itemRecipeCost(rarity2, items);
    if (economy.gold < cost2) return null;
    economy.spendGold(cost2);
    const r02 = roll(rarity2);
    if (!r02.ok) {
      economy.emit("items");
      return { fail: true };
    }
    const best = items.reduce((a, b) => b.ilvl > a.ilvl ? b : a);
    items.forEach((it) => economy.removeItem(it.uid));
    const item = economy.addItem(rollItem(best.ilvl, best.world, { slot, rarity: rarity2 + 1, diff: best.diff }));
    const out2 = r02.bless ? bless({ item }) : { item };
    economy.emit("items");
    return out2;
  }
  const hs = uids.map((u) => economy.heroes.find((h) => h.uid === u));
  if (hs.length !== A2.heroes || hs.some((h) => !altarHeroOk(h, onField))) return null;
  const rarity = hs[0].rarity;
  if (hs.some((h) => h.rarity !== rarity) || economy.heroes.length - (A2.heroes - 1) < 3) return null;
  const cost = heroRecipeCost(rarity);
  if (economy.gold < cost) return null;
  economy.spendGold(cost);
  const r0 = roll(rarity);
  if (!r0.ok) {
    economy.emit("roster");
    return { fail: true };
  }
  hs.forEach((h) => economy.removeHero(h.uid));
  const hero = createRandomHero(rarity + 1);
  const out = r0.bless ? bless({ hero }) : { hero };
  economy.emit("roster");
  economy.emit("teams");
  economy.emit("items");
  economy.emit("gems");
  return out;
}
function autoPick(kind, onField, ref = null) {
  if (kind === "item") {
    const groups2 = recipes(onField).filter((r) => r.kind === "item" && (!ref || r.slot === ref.slot && r.rarity === ref.rarity));
    const g2 = groups2.find((r) => r.have >= r.need) || groups2[0];
    return g2 ? freeItems(g2.slot, g2.rarity).slice(0, A2.items).map((it) => it.uid) : [];
  }
  const groups = recipes(onField).filter((r) => r.kind === "hero" && (ref === null || r.rarity === ref));
  const g = groups.find((r) => r.have >= r.need) || groups[0];
  return g ? freeHeroes(g.rarity, onField).slice(0, A2.heroes).map((h) => h.uid) : [];
}

// src/ui/RoomView.js
var RoomView = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.parts = [];
    this.name = null;
    scene.add.existing(this);
  }
  // Troca a sala mostrada. Retorna false se a arte não existe (modo Canvas): aí fica vazio.
  setRoom(name) {
    if (this.name === name) return true;
    this.name = name;
    this.parts.forEach((p) => {
      this.scene.tweens.killTweensOf(p);
      p.destroy();
    });
    this.parts = [];
    const r = HD_ROOMS?.[name];
    const s = this.scene;
    if (!r || !s.textures.exists(r.key)) return false;
    const add = (o) => {
      this.add(o);
      this.parts.push(o);
      return o;
    };
    add(s.add.image(0, 0, r.key).setOrigin(0));
    if (r.fx && s.anims.exists(r.fx.anim)) add(animSprite(s, r.fx.x, r.fx.y, r.fx.anim).setOrigin(0).play(r.fx.anim));
    if (r.npc && s.anims.exists(r.npc.anim)) {
      this.npc = add(animSprite(s, r.npc.x, r.npc.y, r.npc.anim).setOrigin(0).play(r.npc.anim));
    } else this.npc = null;
    if (r.fg && s.textures.exists(r.fg.key)) add(s.add.image(r.fg.x, r.fg.y, r.fg.key).setOrigin(0));
    (r.lamps || []).forEach(([lx, ly, rad, tint], i) => {
      const g = add(s.add.image(lx, ly, "fx_glow").setScale(rad / 16).setTint(tint).setAlpha(0.75).setBlendMode(Phaser.BlendModes.ADD));
      s.tweens.add({ targets: g, alpha: 0.5, duration: 160 + i * 37, yoyo: true, repeat: -1, ease: "Stepped", easeParams: [3] });
    });
    this.info = r;
    return true;
  }
  // Pulinho do personagem (ao forjar, combinar...).
  cheer() {
    if (!this.npc) return;
    const y = this.info.npc.y;
    this.scene.tweens.killTweensOf(this.npc);
    this.npc.y = y;
    this.scene.tweens.add({ targets: this.npc, y: y - 14, duration: 120, yoyo: true, ease: "Quad.easeOut" });
  }
  get width() {
    return this.info?.w ?? 672;
  }
  get height() {
    return this.info?.h ?? 360;
  }
};

// src/ui/BagDrawer.js
var COLS = 5;
var ROWS = 4;
var CELL = 120;
var GAP = 12;
var STROKE4 = "#12081c";
var BagDrawer = class extends Phaser.GameObjects.Container {
  // w, h: área do painel. top: onde a gaveta começa.
  constructor(scene, w, h, top) {
    super(scene, 0, 0);
    this.w = w;
    this.h = h;
    this.top = top;
    this.page = 0;
    this.tab = null;
    this.shade = scene.add.rectangle(0, 0, w, h, 0, 0.55).setOrigin(0).setInteractive();
    this.shade.on("pointerup", () => this.hide());
    this.sheet = scene.add.container(0, top);
    const sh = h - top;
    const bg = frame(scene, 8, 0, w - 16, sh + 20, COL.panel).setOrigin(0).setStrokeStyle(5, COL.gold).setInteractive();
    const handle = scene.add.rectangle(w / 2, 14, 90, 8, 13145642).setOrigin(0.5);
    this.title = scene.add.text(32, 50, "", { fontFamily: TITLE_FONT, fontSize: fs(30), color: TXT.gold }).setOrigin(0, 0.5).setStroke(STROKE4, 6);
    this.closeBtn = new Button(scene, w - 92, 50, 140, 56, STR.close, () => this.hide(), { fontSize: 20, color: COL.card, border: COL.border });
    this.sheet.add([bg, handle, this.title, this.closeBtn]);
    this.tabBtns = [];
    const gx = (w - (COLS * CELL + (COLS - 1) * GAP)) / 2;
    this.cells = [];
    for (let i = 0; i < COLS * ROWS; i++) {
      const x = gx + i % COLS * (CELL + GAP), y = 150 + Math.floor(i / COLS) * (CELL + GAP);
      const cbg = card(scene, x, y, CELL, CELL, COL.border, 1182238);
      const back = rarityBack(scene, x + CELL / 2, y + CELL / 2, CELL - 12);
      const icon = scene.add.image(x + CELL / 2, y + CELL / 2 - 4, "item_ring_0").setDisplaySize(84, 84);
      const hero = scene.add.sprite(x + CELL / 2, y + CELL / 2 + 2, "hero0_down_0").setScale(2.2).setVisible(false);
      const tl = txt(scene, x + 10, y + 16, "", 16, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE4, 4);
      const tr = txt(scene, x + CELL - 10, y + 16, "", 15, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE4, 4);
      const bottom = txt(scene, x + CELL / 2, y + CELL - 15, "", 14, TXT.main, true).setOrigin(0.5).setStroke(STROKE4, 4);
      const dim = scene.add.rectangle(x + 3, y + 3, CELL - 6, CELL - 6, 656914, 0.62).setOrigin(0);
      const check = scene.add.circle(x + CELL - 16, y + CELL - 18, 13, 6279242).setStrokeStyle(3, 797192);
      const checkT = txt(scene, x + CELL - 16, y + CELL - 19, "\u2713", 16, "#0c2a08", true).setOrigin(0.5);
      cbg.setInteractive({ useHandCursor: true });
      const c = { bg: cbg, back, icon, hero, tl, tr, bottom, dim, check, checkT, entry: null };
      cbg.on("pointerup", () => this.tap(c));
      this.sheet.add([cbg, back, icon, hero, tl, tr, bottom, dim, check, checkT]);
      this.cells.push(c);
    }
    const gy = 150 + ROWS * (CELL + GAP);
    this.empty = txt(scene, w / 2, 150 + 2 * (CELL + GAP), "", 20, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(w - 120);
    this.hint = txt(scene, w / 2, gy + 14, "", 16, TXT.dim, true).setOrigin(0.5).setAlign("center").setWordWrapWidth(w - 80);
    this.prevBtn = new Button(scene, w / 2 - 150, gy + 72, 120, 56, "\u25C0", () => this.turn(-1), { fontSize: 22, color: COL.card, border: COL.border });
    this.pageText = txt(scene, w / 2, gy + 72, "", 20, TXT.main, true).setOrigin(0.5);
    this.nextBtn = new Button(scene, w / 2 + 150, gy + 72, 120, 56, "\u25B6", () => this.turn(1), { fontSize: 22, color: COL.card, border: COL.border });
    this.sheet.add([this.empty, this.hint, this.prevBtn, this.pageText, this.nextBtn]);
    this.add([this.shade, this.sheet]);
    this.setVisible(false).setDepth(50);
  }
  // opts: { title, hint, tabs: [{ id, label }], tab, entries(tab) → [entry], onPick(entry) → true para fechar }
  // entry: { id, icon | hero, rarity, tl, tr, bottom, ok, why, chosen }
  show(opts) {
    this.opts = opts;
    this.tab = opts.tab ?? opts.tabs?.[0]?.id ?? null;
    this.page = 0;
    this.title.setText(opts.title || "");
    this.buildTabs();
    this.refresh();
    if (this.visible) return;
    const s = this.scene;
    this.setVisible(true);
    this.shade.setAlpha(0);
    this.sheet.y = this.h;
    s.tweens.add({ targets: this.shade, alpha: 1, duration: 160 });
    s.tweens.add({ targets: this.sheet, y: this.top, duration: 240, ease: "Cubic.easeOut" });
  }
  hide() {
    if (!this.visible) return;
    const s = this.scene;
    s.tweens.add({ targets: this.shade, alpha: 0, duration: 140 });
    s.tweens.add({ targets: this.sheet, y: this.h, duration: 180, ease: "Cubic.easeIn", onComplete: () => this.setVisible(false) });
  }
  get isOpen() {
    return this.visible;
  }
  buildTabs() {
    this.tabBtns.forEach((b) => b.destroy());
    this.tabBtns = [];
    const tabs = this.opts.tabs || [];
    if (!tabs.length) return;
    const gap = 8, tw = Math.min(150, (this.w - 48 - gap * (tabs.length - 1)) / tabs.length);
    const x0 = (this.w - (tabs.length * tw + (tabs.length - 1) * gap)) / 2;
    tabs.forEach((t, i) => {
      const b = new Button(this.scene, x0 + tw / 2 + i * (tw + gap), 108, tw, 48, t.label, () => {
        this.tab = t.id;
        this.page = 0;
        this.refresh();
      }, {
        fontSize: 16,
        color: COL.card,
        border: COL.border
      });
      b.tabId = t.id;
      this.sheet.add(b);
      this.tabBtns.push(b);
    });
  }
  entriesNow() {
    return this.opts ? this.opts.entries(this.tab) : [];
  }
  // (o nome list é do Container)
  turn(d) {
    const pages = Math.max(1, Math.ceil(this.entriesNow().length / (COLS * ROWS)));
    this.page = Phaser.Math.Wrap(this.page + d, 0, pages);
    this.refresh();
  }
  tap(c) {
    const e = c.entry;
    if (!e) return;
    if (!e.ok && !e.chosen) {
      this.scene.toast.show(e.why || STR.bagCantUse, 1800);
      return;
    }
    Sfx.play("click");
    const close = this.opts.onPick(e);
    if (close) this.hide();
    else this.refresh();
  }
  refresh() {
    if (!this.opts) return;
    this.tabBtns.forEach((b) => {
      const on = b.tabId === this.tab;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    const list = this.entriesNow();
    const per = COLS * ROWS;
    const pages = Math.max(1, Math.ceil(list.length / per));
    this.page = Math.min(this.page, pages - 1);
    const slice = list.slice(this.page * per, (this.page + 1) * per);
    this.cells.forEach((c, i) => {
      const e = slice[i] || null;
      c.entry = e;
      const show = !!e;
      [c.bg, c.tl, c.tr, c.bottom].forEach((o) => o.setVisible(show));
      setRarityBack(c.back, e && e.rarity !== void 0 ? e.rarity : null);
      c.icon.setVisible(show && !e.hero);
      c.hero.setVisible(show && !!e.hero);
      c.dim.setVisible(show && !e.ok && !e.chosen);
      c.check.setVisible(show && !!e.chosen);
      c.checkT.setVisible(show && !!e.chosen);
      if (!e) return;
      if (e.hero) {
        c.hero.heroBaseScale = 3;
        setHeroPortrait(c.hero, e.hero);
      } else c.icon.setTexture(e.icon).setDisplaySize(84, 84);
      c.tl.setText(e.tl || "");
      c.tr.setText(e.tr || "").setColor(e.trColor || TXT.main);
      fit(c.bottom.setText(e.bottom || ""), CELL - 12);
      c.bg.setStrokeStyle(e.chosen ? 5 : 3, e.chosen ? COL.gold : e.rarity > 0 ? e.border ?? COL.border : COL.border);
    });
    this.empty.setText(list.length ? "" : this.opts.empty || STR.bagNothing);
    this.hint.setText(this.opts.hint || "");
    fit(this.hint, this.w - 80);
    [this.prevBtn, this.nextBtn].forEach((b) => b.setVisible(pages > 1));
    this.pageText.setText(pages > 1 ? `${this.page + 1}/${pages}` : "");
  }
};

// src/ui/RitualPanel.js
var W7 = BALANCE.screen.width;
var TOP = 84;
var ROOM_H = 560;
var STROKE5 = "#12081c";
var GREEN = "#8fe07a";
var RED = "#ff7a6a";
var A3 = BALANCE.altar;
var CARD_Y2 = 640;
var CARD_H2 = 190;
var COST_Y = CARD_Y2 + CARD_H2 + 34;
var BTN_Y2 = COST_Y + 86;
var SUB_Y = BTN_Y2 + 104;
var bigText = (s, x, y, str, size, color) => s.add.text(x, y, str, { fontFamily: TITLE_FONT, fontSize: fs(size), color }).setOrigin(0.5).setStroke(STROKE5, Math.max(5, Math.round(size / 5)));
var hex = (c) => `#${c.toString(16).padStart(6, "0")}`;
function fadeKey(scene) {
  const key = "ritual_fade";
  if (scene.textures.exists(key)) return key;
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 160;
  const g = cv.getContext("2d");
  const grd = g.createLinearGradient(0, 0, 0, 160);
  grd.addColorStop(0, "rgba(255,255,255,0)");
  grd.addColorStop(1, "rgba(255,255,255,1)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 4, 160);
  scene.textures.addCanvas(key, cv);
  return key;
}
var RitualPanel = class extends Panel {
  constructor(scene, { onClose, onGemMerged, onCombined, onItem }) {
    super(scene, STR.ritualTitle, onClose);
    this.view = "forja";
    this.onItem = onItem;
    this.onGemMerged = onGemMerged;
    this.onCombined = onCombined;
    this.busy = false;
    const s = scene;
    this.tintBg = s.add.rectangle(0, TOP, W7, this.h - TOP, 1969970).setOrigin(0);
    this.add(this.tintBg);
    this.room = new RoomView(s, 0, TOP);
    this.add(this.room);
    this.paintBg = s.add.image(0, TOP, "__WHITE").setOrigin(0).setVisible(false);
    this.npc = s.add.sprite(0, 0, "__WHITE").setOrigin(0.5, 1).setVisible(false);
    this.add([this.paintBg, this.npc]);
    this.fade = s.add.image(W7 / 2, TOP + ROOM_H - 160, fadeKey(s)).setOrigin(0.5, 0).setDisplaySize(W7 + 4, 162).setTint(1969970);
    this.add(this.fade);
    this.cards = { forja: [], gemas: [], camara: [] };
    this.roomName = txt(s, 22, TOP + 26, "", 20, TXT.gold, true).setOrigin(0, 0.5).setStroke(STROKE5, 6);
    this.add(this.roomName);
    this.roomBtns = ["forja", "gemas", "camara"].map((id, i) => {
      const b = new Button(s, 236 + i * 118, 44, 112, 52, STR.ritualRooms[id], () => {
        if (this.busy) return;
        this.bag.hide();
        this.view = id;
        this.refresh();
      }, { fontSize: 18, color: COL.card, border: COL.border });
      b.viewId = id;
      this.add(b);
      return b;
    });
    this.sparks = s.add.particles(0, 0, "spark", {
      speed: { min: 120, max: 360 },
      angle: { min: 200, max: 340 },
      lifespan: 700,
      gravityY: 600,
      scale: { start: 3, end: 0 },
      tint: [16765024, 16747056, 16777215],
      emitting: false
    });
    this.views = {};
    this.buildForge(s);
    this.buildGems(s);
    this.buildAltar(s);
    this.add(this.sparks);
    this.stamp = bigText(s, W7 / 2, 300, "", 58, "#ffe27a").setVisible(false);
    this.add(this.stamp);
    this.bag = new BagDrawer(s, W7, this.h, 330);
    this.add(this.bag);
    this.onOpen = () => {
      this.bag.setVisible(false);
      this.refresh();
    };
    this.onClosed = () => this.releaseArt();
  }
  // Ao fechar: solta o cenário e o personagem da memória (garantido mesmo se a animação de fechar for cortada).
  releaseArt() {
    if (this.isOpen) return;
    if (this.breath) {
      this.breath.stop();
      this.breath = null;
    }
    this.freeRoomArt(null);
  }
  close() {
    super.close();
    this.scene.time.delayedCall(400, () => this.releaseArt());
  }
  // ---------- peças comuns ----------
  // Espaço da bancada: moldura com o brilho da raridade, ícone e "+" quando vazio. Tocar abre a Mochila.
  slot(s, v, x, y, size, onTap) {
    const glow = s.add.circle(0, 0, size * 0.62, 16777215, 0);
    const bg = card(s, -size / 2, -size / 2, size, size, 13145642, 1182238);
    const back = rarityBack(s, 0, 0, size - 12);
    const icon = s.add.image(0, 0, "item_ring_0").setDisplaySize(size * 0.74, size * 0.74);
    const hero = s.add.sprite(0, size * 0.04, "hero0_down_0").setScale(size / 52).setVisible(false);
    const plus = bigText(s, 0, -6, "+", Math.round(size * 0.42), "#c8962a").setAlpha(0.85);
    const badge = bigText(s, -size / 2 + 16, -size / 2 + 18, "", Math.max(18, Math.round(size * 0.2)), "#ffe27a").setOrigin(0, 0.5);
    const shadow = s.add.ellipse(0, size * 0.46, size * 0.6, size * 0.14, 0, 0.35).setVisible(false);
    const c = s.add.container(x, y, [shadow, glow, bg, back, icon, hero, plus, badge]);
    bg.setInteractive({ useHandCursor: true });
    bg.on("pointerup", () => {
      if (!this.busy) {
        Sfx.play("click");
        onTap();
      }
    });
    v.add(c);
    const sl = { c, glow, bg, back, icon, hero, plus, badge, shadow, size, floating: false, get x() {
      return c.x;
    }, get y() {
      return c.y;
    } };
    sl.setFloating = (on) => {
      sl.floating = on;
      bg.setAlpha(on ? 1e-3 : 1);
      back.setAlpha(on ? 0 : 1);
      shadow.setVisible(on);
      if (on && !sl.bob) sl.bob = s.tweens.add({ targets: [icon, hero, glow], y: "-=6", duration: 1300, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      if (!on && sl.bob) {
        sl.bob.stop();
        sl.bob = null;
        icon.setY(0);
        glow.setY(0);
        hero.setY(size * 0.04);
      }
    };
    sl.set = (tex, rarity, label = "", heroObj = null) => {
      const filled = !!tex || !!heroObj;
      icon.setVisible(!!tex && !heroObj).setAlpha(1);
      hero.setVisible(!!heroObj);
      plus.setVisible(!filled);
      if (tex && !heroObj) icon.setTexture(tex).setDisplaySize(size * 0.74, size * 0.74);
      if (heroObj) {
        hero.heroBaseScale = size / 52;
        setHeroPortrait(hero, heroObj);
      }
      setRarityBack(back, filled && rarity !== null ? rarity : null);
      glow.setFillStyle(filled && rarity !== null ? RARITY_COLORS[rarity] : 16777215, filled && rarity !== null ? 0.3 : sl.floating ? 0.16 : 0);
      bg.setStrokeStyle(4, filled && rarity !== null && rarity > 0 ? RARITY_COLORS[rarity] : 13145642);
      badge.setText(label);
    };
    return sl;
  }
  // Cartão escuro com borda na cor da sala.
  box(s, v, y, h) {
    const c = card(s, 24, y, W7 - 48, h, COL.gold, 1182238);
    v.add(c);
    const room = Object.keys(this.views).find((k) => this.views[k] === v);
    if (room) this.cards[room].push(c);
  }
  // ---------- sala pintada ----------
  roomArt(view = this.view) {
    return RITUAL_ART?.[view] || null;
  }
  ensureRoomArt(view, cb) {
    const art = this.roomArt(view);
    const s = this.scene;
    if (!art) {
      cb(false);
      return;
    }
    const bgKey = `ritual_${view}`, npcKey = `ritual_${view}_npc`;
    const need = [];
    if (!s.textures.exists(bgKey)) need.push(() => s.load.image(bgKey, art.bg));
    if (art.npcSheet && !s.textures.exists(npcKey)) need.push(() => s.load.spritesheet(npcKey, art.npcSheet.file, { frameWidth: art.npcSheet.fw, frameHeight: art.npcSheet.fh }));
    const done = () => {
      [bgKey, npcKey].forEach((k) => s.textures.exists(k) && s.textures.get(k).setFilter(Phaser.Textures.FilterMode.LINEAR));
      if (art.npcSheet && s.textures.exists(npcKey) && !s.anims.exists(`${npcKey}_idle`)) {
        const f = (n2, d) => ({ key: npcKey, frame: n2, duration: d });
        const n = art.npcSheet.frames;
        if (n >= 18) {
          const row = (r, d) => [0, 1, 2, 3, 4, 5].map((k) => f(r * 6 + k, d));
          const breathe = [...row(0, 170), ...row(0, 170).reverse()];
          s.anims.create({ key: `${npcKey}_idle`, frames: [...breathe, ...breathe, ...row(2, 150), ...breathe], repeat: -1 });
          s.anims.create({ key: `${npcKey}_cheer`, frames: [...row(1, 95), f(10, 220), f(9, 110), f(8, 110), f(0, 120)], repeat: 0 });
        }
        const more = n >= 12;
        if (n < 18) s.anims.create({ key: `${npcKey}_idle`, frames: more ? [f(0, 1600), f(1, 240), f(0, 1100), f(9, 160), f(0, 1300), f(2, 260), f(3, 260), f(0, 1200), f(10, 280), f(11, 280), f(8, 900)] : [f(0, 1800), f(1, 260), f(0, 1400), f(2, 160), f(0, 1600), f(3, 300), f(0, 900)], repeat: -1 });
        if (n < 18) s.anims.create({ key: `${npcKey}_cheer`, frames: [f(4, 90), f(5, 110), f(6, 260), f(5, 110), f(6, 220), f(7, 160), f(4, 120)], repeat: 0 });
      }
      cb(s.textures.exists(bgKey));
    };
    if (!need.length) {
      done();
      return;
    }
    need.forEach((f) => f());
    s.load.once("complete", done);
    s.load.start();
  }
  // Libera da memória as salas pintadas que não estão na tela (cenário + personagem ≈ 15–25 MB cada no celular).
  freeRoomArt(keep = null) {
    const s = this.scene;
    for (const v of Object.keys(RITUAL_ART || {})) {
      if (v === keep) continue;
      const bgKey = `ritual_${v}`, npcKey = `ritual_${v}_npc`;
      if (this.paintBg.texture?.key === bgKey) this.paintBg.setTexture("__WHITE").setVisible(false);
      if (this.npc.texture?.key === npcKey) {
        this.npc.stop();
        this.npc.setTexture("__WHITE").setVisible(false);
      }
      [`${npcKey}_idle`, `${npcKey}_cheer`].forEach((a) => s.anims.exists(a) && s.anims.remove(a));
      [bgKey, npcKey].forEach((k) => s.textures.exists(k) && s.textures.remove(k));
    }
  }
  // Mostra a sala pintada (se existe) ou a antiga; aplica as cores e a posição da bancada.
  applyRoom() {
    const view = this.view;
    this.freeRoomArt(view);
    const art = this.roomArt(view);
    const accent = art?.accent ?? COL.gold;
    const dark = art?.dark ?? 1969970;
    this.tintBg.setFillStyle(dark);
    this.fade.setTint(dark);
    const lift = (c, k) => (Math.min(255, (c >> 16 & 255) * k) << 16 | Math.min(255, (c >> 8 & 255) * k) << 8 | Math.min(255, (c & 255) * k)) >>> 0;
    const cardFill = art ? lift(dark, 1.7) : 1182238;
    this.cards[view].forEach((c) => c.setStrokeStyle(3, accent).setFillStyle(cardFill));
    const btnFill = art ? lift(dark, 2.6) : COL.card;
    [this.fBagBtn, this.gBagBtn, this.aClearBtn, this.fInfo].forEach((b) => b?.setColors(btnFill, art ? accent : COL.border));
    const hot = art ? lift(accent, 0.62) : COL.royal;
    [this.gemAllBtn, this.aAutoBtn].forEach((b) => b?.setColors(hot, art ? accent : COL.royalBorder));
    this.theme = art ? { on: hot, onBorder: 16777215, off: btnFill, offBorder: accent } : null;
    this.sparks.setParticleTint?.(accent);
    const painted = !!art && this.scene.textures.exists(`ritual_${view}`);
    this.room.setVisible(!painted);
    this.paintBg.setVisible(painted);
    this.npc.setVisible(false);
    if (painted) {
      this.paintBg.setTexture(`ritual_${view}`).setDisplaySize(W7, ROOM_H);
      const npcKey = `ritual_${view}_npc`;
      if (art.npcSheet && this.scene.textures.exists(npcKey)) {
        const sc = 1 / art.npcSheet.res;
        this.npc.setTexture(npcKey, 0).setScale(sc).setPosition(art.npc[0] * W7, TOP + art.npc[1] * ROOM_H).setVisible(true);
        this.npc.play(`${npcKey}_idle`, true);
        if (this.breath) this.breath.stop();
        this.npc.npcScale = sc;
        this.breath = this.scene.tweens.add({ targets: this.npc, scaleY: sc * 1.018, scaleX: sc * 0.995, duration: 1500, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      }
    } else if (this.room.setRoom(view)) {
      const k = ROOM_H / 360;
      this.room.setScale(k).setX((W7 - 672 * k) / 2);
    }
    if (view === "gemas") {
      const yi = painted && art.gemIn ? TOP + art.gemIn * ROOM_H : 250;
      const yo = painted && art.gemOut ? TOP + art.gemOut * ROOM_H : 452;
      const gx = painted && art.gemX ? art.gemX * W7 : W7 / 2;
      const gap = painted && art.gemGap ? art.gemGap : 146;
      const k = painted && art.gemSize ? art.gemSize / 124 : 1;
      this.gIn.forEach((sl, i) => {
        sl.c.setPosition(gx + (i - 1) * gap, yi).setScale(k);
        sl.base = k;
        sl.setFloating(painted);
      });
      this.gOut.c.setPosition(gx, yo);
      this.gOut.setFloating(painted);
      this.gArrow.setX(gx).setVisible(!painted);
      this.gOutLvl.setX(gx - (painted ? 70 : 96));
      this.gOut.bg.setFillStyle(1182238, painted ? 0.5 : 1);
      this.gArrow.setY((yi + yo) / 2 + 6);
      this.gOutLvl.setY(yo);
      this.gHint.setY(painted ? TOP + ROOM_H - 30 : 566);
    }
    if (view === "camara") {
      this.aCenter = painted ? { x: art.stage[0] * W7, y: TOP + art.stage[1] * ROOM_H } : { x: W7 / 2, y: 368 };
      this.aR = painted && art.ring ? art.ring : 168;
      [this.aRing, this.aRing2].forEach((r) => r.setVisible(!painted).setPosition(this.aCenter.x, this.aCenter.y));
      this.aBeam.setPosition(this.aCenter.x, this.aCenter.y - 200);
      this.aOut.c.setPosition(this.aCenter.x, this.aCenter.y);
      this.aOut.setFloating(painted);
      this.aSlots.forEach((sl) => sl.setFloating(painted));
      this.aHint.setY(painted ? TOP + ROOM_H - 24 : 600);
    }
    if (view === "forja") {
      const sx = painted ? art.stage[0] * W7 : W7 / 2;
      const sy = painted ? TOP + art.stage[1] * ROOM_H : 370;
      const k = painted && art.slot ? art.slot / 200 : 1;
      this.fSlot.c.setPosition(sx, sy).setScale(k);
      this.fSlot.base = k;
      this.fSlot.setFloating(painted);
      const ny = painted ? TOP + ROOM_H - 30 : 506;
      this.fName.setY(ny);
      this.fHint.setY(ny);
    }
  }
  // Personagem comemora (sala pintada) ou o pulinho da sala antiga.
  cheer() {
    const view = this.view;
    const key = `ritual_${view}_npc`;
    if (this.npc.visible && this.scene.anims.exists(`${key}_cheer`)) {
      this.npc.play(`${key}_cheer`);
      const y0 = this.npc.y;
      this.scene.tweens.add({ targets: this.npc, y: y0 - 14, duration: 180, yoyo: true, ease: "Quad.easeOut", onComplete: () => this.npc.setY(y0) });
      this.npc.once("animationcomplete", () => this.npc.play(`${key}_idle`, true));
    } else this.room.cheer();
  }
  // Custo com o que você tem: ícone + "1,2K" / "12 / 340 Pirita" (vermelho se falta).
  costChip(s, v, x, y) {
    const icon = s.add.image(x, y, "coin").setDisplaySize(38, 38);
    const t = txt(s, x + 26, y, "", 22, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE5, 4);
    v.add([icon, t]);
    return {
      t,
      set: (key, text2, ok) => {
        icon.setTexture(key).setDisplaySize(38, 38);
        t.setText(text2).setColor(ok ? TXT.main : RED);
      },
      setVisible: (on) => {
        icon.setVisible(on);
        t.setVisible(on);
      }
    };
  }
  // Carimbo do resultado na bancada.
  showStamp(text2, color, good, y = 300) {
    const s = this.scene;
    const t = this.stamp;
    s.tweens.killTweensOf(t);
    t.setText(text2).setColor(color).setVisible(true).setAlpha(1).setScale(0.3).setAngle(good ? -4 : 3).setY(y);
    s.tweens.add({ targets: t, scale: 1, duration: 260, ease: "Back.easeOut" });
    s.tweens.add({ targets: t, alpha: 0, y: y - 50, delay: 1150, duration: 380, onComplete: () => t.setVisible(false) });
    if (good) {
      const ring = s.add.circle(W7 / 2, y + 60, 30, 16769658, 0).setStrokeStyle(8, 16769658, 0.9);
      this.add(ring);
      s.tweens.add({ targets: ring, scale: 6, alpha: 0, duration: 560, ease: "Cubic.easeOut", onComplete: () => ring.destroy() });
    }
  }
  pop(sl) {
    const b = sl.base || 1;
    sl.c.setScale(b);
    this.scene.tweens.add({ targets: sl.c, scale: b * 1.12, duration: 110, yoyo: true });
  }
  itemEntry(it, ok, why, chosen = false) {
    const owner = economy.equippedBy(it.uid);
    return {
      id: it.uid,
      item: it,
      icon: itemIcon(it),
      rarity: it.rarity,
      border: RARITY_COLORS[it.rarity],
      tl: it.plus ? `+${it.plus}` : "",
      tr: it.locked ? "\u{1F512}" : owner ? "E" : "",
      trColor: "#ffe27a",
      bottom: `Nv ${it.ilvl}`,
      ok,
      why,
      chosen
    };
  }
  // ---------- Forja ----------
  buildForge(s) {
    const v = this.views.forja = s.add.container(0, 0);
    this.add(v);
    this.sel = null;
    this.fSlot = this.slot(s, v, W7 / 2, 370, 200, () => this.openForgeBag());
    this.fName = txt(s, W7 / 2, 506, "", 22, TXT.main, true).setOrigin(0.5).setStroke(STROKE5, 6);
    this.fHint = txt(s, W7 / 2, 506, STR.ritualTapSlot, 20, "#ffe27a", true).setOrigin(0.5).setStroke(STROKE5, 6);
    v.add([this.fName, this.fHint]);
    s.tweens.add({ targets: this.fHint, alpha: 0.45, duration: 800, yoyo: true, repeat: -1 });
    this.box(s, v, CARD_Y2, CARD_H2);
    this.gauge = s.add.graphics();
    this.gaugePct = bigText(s, 112, CARD_Y2 + 86, "", 32, TXT.main);
    this.gaugeLbl = txt(s, 112, CARD_Y2 + 118, STR.forgeChanceLbl, 11, TXT.dim, true).setOrigin(0.5);
    this.fStep = bigText(s, 214, CARD_Y2 + 46, "", 32, "#ffe27a").setOrigin(0, 0.5);
    this.fStat = txt(s, 214, CARD_Y2 + 92, "", 19, TXT.main, true).setOrigin(0, 0.5);
    this.fRisk = txt(s, 214, CARD_Y2 + 134, "", 17, TXT.dim, true).setOrigin(0, 0.5);
    this.fInfo = new Button(s, W7 - 74, CARD_Y2 + 44, 64, 52, "\u24D8", () => {
      const it = this.selected();
      if (it) this.onItem(it);
    }, {
      fontSize: 24,
      color: COL.card,
      border: COL.border
    });
    this.fEmpty = txt(s, W7 / 2, CARD_Y2 + CARD_H2 / 2, STR.forgeEmptyBag, 20, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W7 - 120);
    v.add([this.gauge, this.gaugePct, this.gaugeLbl, this.fStep, this.fStat, this.fRisk, this.fInfo, this.fEmpty]);
    this.fGold = this.costChip(s, v, 120, COST_Y);
    this.fOre = this.costChip(s, v, 380, COST_Y);
    this.forgeBtn = new Button(s, W7 / 2, BTN_Y2, W7 - 100, 100, "", () => this.doForge(), {
      fontSize: 32,
      onDisabledClick: () => {
        const it = this.selected();
        s.toast.show(!it ? STR.ritualTapSlot : it.plus >= BALANCE.forge.maxPlus ? STR.forgeMax : STR.forgeNoRes, 1600);
      }
    });
    this.fBagBtn = new Button(s, W7 / 2, SUB_Y, 360, 70, STR.ritualOpenBag, () => this.openForgeBag(), { fontSize: 22, color: COL.card, border: COL.border });
    v.add([this.forgeBtn, this.fBagBtn]);
  }
  openForgeBag() {
    const tabs = [{ id: "eq", label: STR.bagTabEquipped }, { id: "all", label: STR.bagTabAll }, { id: "ok", label: STR.bagTabForgeable }];
    this.bag.show({
      title: STR.ritualBagForge,
      tabs,
      tab: economy.items.some((it) => economy.equippedBy(it.uid)) ? "eq" : "all",
      hint: STR.ritualBagForgeHint,
      empty: STR.forgeEmpty,
      entries: (tab) => this.sortedItems().filter((it) => tab === "all" || (tab === "eq" ? !!economy.equippedBy(it.uid) : it.plus < BALANCE.forge.maxPlus && canAffordForge(it))).map((it) => this.itemEntry(it, it.plus < BALANCE.forge.maxPlus, STR.forgeMax, it.uid === this.sel)),
      onPick: (e) => {
        this.sel = e.id;
        this.refresh();
        this.pop(this.fSlot);
        return true;
      }
    });
  }
  sortedItems() {
    const eq = (it) => economy.equippedBy(it.uid) ? 1 : 0;
    return [...economy.items].sort((a, b) => eq(b) - eq(a) || b.rarity - a.rarity || itemPower(b) - itemPower(a) || a.uid - b.uid);
  }
  selected() {
    return this.sel !== null ? economy.itemByUid(this.sel) : null;
  }
  drawGauge(chance) {
    const g = this.gauge.clear();
    const cx = 112, cy = CARD_Y2 + CARD_H2 / 2, r = 64;
    const col = chance >= 1 ? 6279242 : chance >= 0.5 ? 15775792 : 14702139;
    g.lineStyle(14, 2758720, 1).beginPath().arc(cx, cy, r, 0, Math.PI * 2).strokePath();
    g.lineStyle(14, col, 1).beginPath().arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(1e-3, chance)).strokePath();
    g.lineStyle(2, 13145642, 0.9).strokeCircle(cx, cy, r + 9).strokeCircle(cx, cy, r - 9);
    this.gaugePct.setY(cy - 8).setColor(hex(col));
    this.gaugeLbl.setY(cy + 22);
  }
  doForge() {
    const it = this.selected();
    if (!it || this.busy) return;
    const chance = forgeChance(it);
    if (chance < 1 && !this.armed) {
      this.armed = true;
      this.forgeBtn.setLabel(STR.forgeConfirm(Math.round(chance * 100)));
      this.scene.time.delayedCall(2500, () => {
        if (this.armed) {
          this.armed = false;
          this.refresh();
        }
      });
      return;
    }
    this.armed = false;
    this.busy = true;
    this.forgeBtn.setEnabled(false);
    const s = this.scene;
    const cam = s.cameras.main;
    const sl = this.fSlot;
    const sx0 = sl.c.x;
    [0, 1, 2].forEach((k) => s.time.delayedCall(k * 300, () => {
      Sfx.play("boom");
      this.sparks.explode(12 + k * 8, sl.x, sl.y + 40);
      cam.shake(90, 4e-3 + k * 2e-3);
      s.tweens.add({ targets: sl.c, scaleX: (sl.base || 1) * 1.1, scaleY: (sl.base || 1) * 0.9, duration: 70, yoyo: true });
    }));
    s.time.delayedCall(950, () => {
      const r = forge(it);
      if (r === "success") {
        Sfx.play("reward");
        this.sparks.explode(50, sl.x, sl.y);
        this.showStamp(STR.forgeStampOk(it.plus), "#ffe27a", true, 250);
        this.cheer();
      } else if (r === "fail") {
        Sfx.play("fail");
        this.showStamp(STR.forgeStampFail, "#d8d0e8", false, 250);
        s.tweens.add({ targets: sl.c, x: sl.x + 10, duration: 50, yoyo: true, repeat: 3, onComplete: () => sl.c.setX(sx0) });
      } else if (r === "broke") {
        Sfx.play("fail");
        cam.shake(300, 0.012);
        this.showStamp(STR.forgeStampBroke, RED, false, 250);
        sl.icon.setTint(16738906);
        s.tweens.add({ targets: sl.icon, alpha: 0, angle: 25, y: 60, duration: 600, onComplete: () => sl.icon.clearTint().setAlpha(1).setAngle(0).setY(0) });
        this.sel = null;
      }
      this.scene.saveSoon?.();
      s.time.delayedCall(r === "broke" ? 700 : 350, () => {
        this.busy = false;
        this.refresh();
      });
    });
  }
  refreshForge() {
    const it = this.selected();
    this.fSlot.set(it ? itemIcon(it) : null, it ? it.rarity : null, it && it.plus ? `+${it.plus}` : "");
    this.fName.setVisible(!!it);
    this.fHint.setVisible(!it);
    [this.gauge, this.gaugePct, this.gaugeLbl, this.fStep, this.fStat, this.fRisk, this.fInfo].forEach((o) => o.setVisible(!!it));
    this.fEmpty.setVisible(!it).setText(economy.items.length ? STR.forgeEmptyBag : STR.forgeEmpty);
    this.fGold.setVisible(!!it);
    this.fOre.setVisible(!!it);
    this.fBagBtn.setLabel(it ? STR.ritualSwap : STR.ritualOpenBag);
    if (!it) {
      this.forgeBtn.setLabel(STR.forgeBtnIdle).setEnabled(false);
      return;
    }
    fit(this.fName.setText(itemTitle(it)).setColor(RARITY_TEXT[it.rarity]), W7 - 80);
    if (it.plus >= BALANCE.forge.maxPlus) {
      this.drawGauge(1);
      this.gaugePct.setText("MAX");
      this.fStep.setText(`+${it.plus}`);
      this.fStat.setText(STR.forgeMax);
      this.fRisk.setText("");
      this.fGold.setVisible(false);
      this.fOre.setVisible(false);
      this.forgeBtn.setLabel(STR.forgeMax).setEnabled(false);
      return;
    }
    const chance = forgeChance(it);
    const brk = forgeBreakChance(it);
    this.drawGauge(chance);
    this.gaugePct.setText(`${Math.round(chance * 100)}%`);
    this.fStep.setText(`+${it.plus}  \u279C  +${it.plus + 1}`);
    const main = itemMain(it);
    const now = itemStats(it)[main];
    const next = itemStats({ ...it, plus: it.plus + 1 })[main];
    fit(this.fStat.setText(STR.forgeStatLine(attrText(main, now), attrText(main, next))), W7 - 214 - 44);
    if (chance >= 1) this.fRisk.setText(STR.forgeRiskNone).setColor(GREEN);
    else if (brk > 0) this.fRisk.setText(STR.forgeRiskBreak(Math.round(brk * 100))).setColor(RED);
    else this.fRisk.setText(STR.forgeRiskKeep).setColor(TXT.dim);
    fit(this.fRisk, W7 - 214 - 44);
    const cost = forgeCost(it);
    const have = economy.minerals[cost.world];
    this.fGold.set("coin", fmt(cost.gold), economy.gold >= cost.gold);
    this.fOre.set(`ore_${cost.world}`, `${cost.minerals} / ${fmt(have)} ${WORLDS[cost.world].mineral.name}`, have >= cost.minerals);
    fit(this.fOre.t, W7 - 380 - 60);
    if (!this.armed) this.forgeBtn.setLabel(STR.forgeBtnBig(it.plus + 1));
    this.forgeBtn.setEnabled(canAffordForge(it) && !this.busy);
  }
  // ---------- Gemas ----------
  buildGems(s) {
    const v = this.views.gemas = s.add.container(0, 0);
    this.add(v);
    this.gemSel = null;
    this.gIn = [-1, 0, 1].map((k) => this.slot(s, v, W7 / 2 + k * 150, 250, 124, () => this.openGemBag()));
    this.gArrow = bigText(s, W7 / 2, 350, "\u25BC", 34, "#ffe27a");
    this.gOut = this.slot(s, v, W7 / 2, 452, 150, () => this.openGemBag());
    this.gOutLvl = bigText(s, W7 / 2 - 96, 452, "", 24, "#ffe27a").setOrigin(1, 0.5);
    this.gHint = txt(s, W7 / 2, 566, STR.ritualTapSlotGem, 20, "#ffe27a", true).setOrigin(0.5).setStroke(STROKE5, 6);
    v.add([this.gArrow, this.gOutLvl, this.gHint]);
    s.tweens.add({ targets: this.gHint, alpha: 0.45, duration: 800, yoyo: true, repeat: -1 });
    this.box(s, v, CARD_Y2, CARD_H2);
    this.gTitle = bigText(s, 48, CARD_Y2 + 42, "", 28, TXT.main).setOrigin(0, 0.5);
    this.gEff = txt(s, 48, CARD_Y2 + 90, "", 20, TXT.gold, true).setOrigin(0, 0.5).setStroke(STROKE5, 4);
    this.gHave = txt(s, 48, CARD_Y2 + 136, "", 18, TXT.dim, true).setOrigin(0, 0.5);
    this.gEmpty = txt(s, W7 / 2, CARD_Y2 + CARD_H2 / 2, STR.gemsEmpty, 20, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W7 - 120);
    v.add([this.gTitle, this.gEff, this.gHave, this.gEmpty]);
    this.gGold = this.costChip(s, v, 120, COST_Y);
    this.gOre = this.costChip(s, v, 380, COST_Y);
    const bw = W7 - 100;
    this.gemBtn = new Button(s, 50 + bw * 0.32, BTN_Y2, bw * 0.64, 100, STR.gemFuseBtn, () => this.doMerge(false), {
      fontSize: 30,
      onDisabledClick: () => this.gemWhy()
    });
    this.gemAllBtn = new Button(s, W7 - 50 - bw * 0.17, BTN_Y2, bw * 0.34, 100, STR.gemMergeAll, () => this.doMerge(true), {
      fontSize: 20,
      color: COL.royal,
      border: COL.royalBorder,
      onDisabledClick: () => this.gemWhy()
    });
    this.gBagBtn = new Button(s, W7 / 2, SUB_Y, 360, 70, STR.ritualOpenGems, () => this.openGemBag(), { fontSize: 22, color: COL.card, border: COL.border });
    v.add([this.gemBtn, this.gemAllBtn, this.gBagBtn]);
  }
  openGemBag() {
    this.bag.show({
      title: STR.ritualBagGems,
      tabs: [{ id: "all", label: STR.bagTabAll }, { id: "ok", label: STR.bagTabFusable }],
      tab: gemStacks().some((g) => canMerge(g.key)) ? "ok" : "all",
      hint: STR.ritualBagGemsHint,
      empty: STR.gemsEmpty,
      entries: (tab) => gemStacks().filter((g) => tab === "all" || canMerge(g.key)).map((g) => ({
        id: g.key,
        icon: `gem_${g.type}`,
        rarity: null,
        tl: "",
        tr: `x${g.n}`,
        trColor: g.n >= 3 ? GREEN : TXT.main,
        bottom: STR.gemLvlShort(g.lvl),
        ok: true,
        chosen: g.key === this.gemSel
      })),
      onPick: (e) => {
        this.gemSel = e.id;
        this.refresh();
        this.gIn.forEach((sl) => this.pop(sl));
        return true;
      }
    });
  }
  gemWhy() {
    const key = this.gemSel;
    const g = key && parseGem(key);
    if (!g) {
      this.scene.toast.show(STR.ritualTapSlotGem, 1600);
      return;
    }
    const why = mergeBlock(key);
    const m = mergeMineral(g.lvl);
    const msg = why === "gold" ? STR.gemNeedGold(fmt(mergeCost(g.lvl))) : why === "mineral" ? STR.gemNeedMineral(m.n, WORLDS[m.world].mineral.name, fmt(economy.minerals[m.world])) : why === "max" ? STR.gemMax : STR.gemNeed;
    this.scene.toast.show(msg, 2400);
  }
  doMerge(all) {
    const key = this.gemSel;
    if (!key || this.busy || !canMerge(key)) return;
    const g = parseGem(key);
    const s = this.scene;
    this.busy = true;
    this.gemBtn.setEnabled(false);
    this.gemAllBtn.setEnabled(false);
    const out = this.gOut;
    this.gIn.forEach((sl, k) => {
      const ghost = s.add.image(sl.x, sl.y, sl.icon.texture.key).setDisplaySize(90, 90);
      this.views.gemas.add(ghost);
      sl.icon.setAlpha(0.2);
      s.tweens.add({ targets: ghost, x: out.x, y: out.y, scale: ghost.scale * 0.5, delay: k * 70, duration: 380, ease: "Cubic.easeIn", onComplete: () => ghost.destroy() });
    });
    s.time.delayedCall(540, () => {
      const n = all ? mergeAll(key) : mergeGem(key) ? 1 : 0;
      if (n > 0) {
        Sfx.play("reward");
        this.sparks.explode(36, out.x, out.y);
        const flash = s.add.circle(out.x, out.y, 60, 16777215, 0.9);
        this.views.gemas.add(flash);
        s.tweens.add({ targets: flash, scale: 2.4, alpha: 0, duration: 380, onComplete: () => flash.destroy() });
        this.pop(out);
        this.showStamp(n > 1 ? STR.gemStampMany(n) : STR.gemStamp(g.lvl + 1), "#ffe27a", true, 330);
        this.cheer();
        if (gemCount(key) < 3 && gemCount(gemKey(g.type, g.lvl + 1)) > 0) this.gemSel = gemKey(g.type, g.lvl + 1);
        this.onGemMerged?.();
      }
      s.time.delayedCall(380, () => {
        this.busy = false;
        this.refresh();
      });
    });
  }
  refreshGems() {
    if (this.gemSel && gemCount(this.gemSel) <= 0) this.gemSel = null;
    if (!this.gemSel) this.gemSel = (gemStacks().find((x) => canMerge(x.key)) || null)?.key || null;
    const key = this.gemSel;
    const g = key && parseGem(key);
    this.gHint.setVisible(!g);
    [this.gTitle, this.gEff, this.gHave].forEach((o) => o.setVisible(!!g));
    this.gEmpty.setVisible(!g).setText(gemStacks().length ? STR.ritualPickGem : STR.gemsEmpty);
    this.gGold.setVisible(!!g);
    this.gOre.setVisible(!!g);
    if (!g) {
      this.gIn.forEach((sl) => sl.set(null, null));
      this.gOut.set(null, null);
      this.gOutLvl.setText("");
      this.gemBtn.setEnabled(false);
      this.gemAllBtn.setEnabled(false);
      return;
    }
    const have = gemCount(key);
    const maxed = g.lvl >= BALANCE.gems.maxLevel;
    const tex = `gem_${g.type}`;
    this.gIn.forEach((sl, k) => {
      sl.set(k < have ? tex : null, null, k === 0 ? STR.gemLvlShort(g.lvl) : "");
      sl.glow.setFillStyle(GEMS[g.type].color, k < have ? 0.3 : 0);
    });
    this.gOut.set(maxed ? null : tex, null);
    this.gOut.glow.setFillStyle(GEMS[g.type].color, 0.4);
    this.gOut.icon.setAlpha(have >= 3 ? 1 : 0.35);
    this.gOutLvl.setText(maxed ? "MAX" : STR.gemLvlShort(g.lvl + 1));
    fit(this.gTitle.setText(maxed ? gemLabel(key) : STR.gemTitleStep(GEMS[g.type].name, g.lvl, g.lvl + 1)).setColor(hex(GEMS[g.type].light)), W7 - 96);
    fit(this.gEff.setText(maxed ? gemEffect(key) : `${gemEffect(key)}  \u279C  ${gemEffect(gemKey(g.type, g.lvl + 1))}`), W7 - 96);
    this.gHave.setText(STR.gemHaveLine(have, Math.floor(have / 3))).setColor(have >= 3 ? GREEN : RED);
    if (maxed) {
      this.gGold.setVisible(false);
      this.gOre.setVisible(false);
    } else {
      const c = mergeCost(g.lvl);
      const m = mergeMineral(g.lvl);
      const hv = economy.minerals[m.world];
      this.gGold.set("coin", fmt(c), economy.gold >= c);
      this.gOre.set(`ore_${m.world}`, `${m.n} / ${fmt(hv)} ${WORLDS[m.world].mineral.name}`, hv >= m.n);
      fit(this.gOre.t, W7 - 380 - 60);
    }
    const ok = canMerge(key) && !this.busy;
    this.gemBtn.setLabel(maxed ? STR.gemMax : STR.gemFuseBtn).setEnabled(ok);
    this.gemAllBtn.setEnabled(ok);
  }
  // ---------- Altar ----------
  buildAltar(s) {
    const v = this.views.camara = s.add.container(0, 0);
    this.add(v);
    this.altarKind = "item";
    this.chosen = [];
    this.kindBtns = [["item", STR.altarKindItems], ["hero", STR.altarKindHeroes]].map(([k, label], i) => {
      const b = new Button(s, W7 - 202 + i * 128, TOP + 34, 120, 48, label, () => {
        if (this.busy || this.altarKind === k) return;
        this.altarKind = k;
        this.chosen = [];
        this.refresh();
      }, { fontSize: 17, color: COL.card, border: COL.border });
      b.kind = k;
      v.add(b);
      return b;
    });
    this.aCenter = { x: W7 / 2, y: 368 };
    this.aRing = s.add.circle(this.aCenter.x, this.aCenter.y, 168, 0, 0.22).setStrokeStyle(5, 13145642, 0.85);
    this.aRing2 = s.add.circle(this.aCenter.x, this.aCenter.y, 148, 0, 0).setStrokeStyle(2, 13145642, 0.5);
    this.aBeam = s.add.rectangle(this.aCenter.x, this.aCenter.y - 200, 150, 400, 16777215, 0);
    v.add([this.aRing, this.aRing2, this.aBeam]);
    this.aSlots = [0, 1, 2, 3, 4].map((k) => this.slot(s, v, 0, 0, 98, () => this.tapAltarSlot(k)));
    this.aOut = this.slot(s, v, this.aCenter.x, this.aCenter.y, 132, () => this.openAltarBag());
    this.aHint = txt(s, W7 / 2, 600, STR.ritualTapSlotAltar, 20, "#ffe27a", true).setOrigin(0.5).setStroke(STROKE5, 6);
    v.add(this.aHint);
    s.tweens.add({ targets: this.aHint, alpha: 0.45, duration: 800, yoyo: true, repeat: -1 });
    this.box(s, v, CARD_Y2, CARD_H2);
    this.aTitle = bigText(s, 48, CARD_Y2 + 42, "", 26, TXT.main).setOrigin(0, 0.5);
    this.aSub = txt(s, 48, CARD_Y2 + 88, "", 17, TXT.dim, true).setOrigin(0, 0.5);
    this.aBarBg = s.add.rectangle(48, CARD_Y2 + 140, W7 - 96 - 110, 20, 2758720).setOrigin(0, 0.5).setStrokeStyle(2, 13145642);
    this.aBar = s.add.rectangle(50, CARD_Y2 + 140, 10, 16, 6279242).setOrigin(0, 0.5);
    this.aCount = txt(s, W7 - 48, CARD_Y2 + 140, "", 22, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE5, 4);
    v.add([this.aTitle, this.aSub, this.aBarBg, this.aBar, this.aCount]);
    this.aGold = this.costChip(s, v, 120, COST_Y);
    this.aChance = txt(s, W7 - 60, COST_Y, "", 22, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE5, 4);
    v.add(this.aChance);
    this.altarBtn = new Button(s, W7 / 2, BTN_Y2, W7 - 100, 100, STR.altarBtnIdle, () => this.doCombine(), {
      fontSize: 30,
      onDisabledClick: () => this.altarWhy()
    });
    this.aAutoBtn = new Button(s, W7 / 2 - 150, SUB_Y, 270, 70, STR.altarAuto, () => this.autoFill(), { fontSize: 20, color: COL.royal, border: COL.royalBorder });
    this.aClearBtn = new Button(s, W7 / 2 + 150, SUB_Y, 270, 70, STR.altarClear, () => {
      this.chosen = [];
      this.refresh();
    }, { fontSize: 20, color: COL.card, border: COL.border });
    v.add([this.altarBtn, this.aAutoBtn, this.aClearBtn]);
  }
  onField() {
    return new Set(this.scene.battle.field.keys());
  }
  need() {
    return this.altarKind === "item" ? A3.items : A3.heroes;
  }
  chosenObjs() {
    return this.altarKind === "item" ? this.chosen.map((u) => economy.itemByUid(u)).filter(Boolean) : this.chosen.map((u) => economy.heroes.find((h) => h.uid === u)).filter(Boolean);
  }
  tapAltarSlot(k) {
    if (k < this.chosen.length) {
      this.chosen.splice(k, 1);
      this.refresh();
      return;
    }
    this.openAltarBag();
  }
  openAltarBag() {
    const field = this.onField();
    const first = this.chosenObjs()[0] || null;
    const full = () => this.chosen.length >= this.need();
    const pick3 = (e) => {
      const i = this.chosen.indexOf(e.id);
      if (i >= 0) this.chosen.splice(i, 1);
      else if (!full()) this.chosen.push(e.id);
      this.refresh();
      return full();
    };
    if (this.altarKind === "item") {
      this.bag.show({
        title: STR.ritualBagAltar,
        hint: first ? STR.altarBagHintSame(slotById(first.slot).name, RARITY_NAMES[first.rarity]) : STR.altarBagHint,
        empty: STR.altarEmpty,
        entries: () => {
          const ref = this.chosenObjs()[0] || null;
          return this.sortedItems().filter((it) => !it.cls && it.rarity < 4).sort((a, b) => altarItemOk(b) - altarItemOk(a) || b.rarity - a.rarity).map((it) => {
            const chosen = this.chosen.includes(it.uid);
            let ok = altarItemOk(it);
            let why = it.locked ? STR.altarWhyLocked : STR.altarWhyEquipped;
            if (ok && ref && (it.slot !== ref.slot || it.rarity !== ref.rarity)) {
              ok = false;
              why = STR.altarWhyMatch(slotById(ref.slot).name, RARITY_NAMES[ref.rarity]);
            }
            if (ok && full() && !chosen) {
              ok = false;
              why = STR.altarWhyFull;
            }
            return this.itemEntry(it, ok, why, chosen);
          });
        },
        onPick: pick3
      });
    } else {
      this.bag.show({
        title: STR.ritualBagHeroes,
        hint: first ? STR.altarBagHintHero(RARITY_NAMES[first.rarity]) : STR.altarBagHintHeroes,
        empty: STR.altarEmpty,
        entries: () => {
          const ref = this.chosenObjs()[0] || null;
          return [...economy.heroes].filter((h) => h.rarity < 4).sort((a, b) => altarHeroOk(b, field) - altarHeroOk(a, field) || a.rarity - b.rarity || computeStats(a).power - computeStats(b).power).map((h) => {
            const chosen = this.chosen.includes(h.uid);
            let ok = altarHeroOk(h, field);
            let why = h.locked ? STR.altarWhyLocked : field.has(h.uid) ? STR.altarWhyField : STR.altarWhyBusy;
            if (ok && ref && h.rarity !== ref.rarity) {
              ok = false;
              why = STR.altarWhyHeroRarity(RARITY_NAMES[ref.rarity]);
            }
            if (ok && full() && !chosen) {
              ok = false;
              why = STR.altarWhyFull;
            }
            return { id: h.uid, hero: h, rarity: h.rarity, border: RARITY_COLORS[h.rarity], tl: "", tr: h.locked ? "\u{1F512}" : "", bottom: `Nv ${h.level}`, ok, why, chosen };
          });
        },
        onPick: pick3
      });
    }
  }
  autoFill() {
    if (this.busy) return;
    const field = this.onField();
    const first = this.chosenObjs()[0] || null;
    const ref = this.altarKind === "item" ? first : first ? first.rarity : null;
    this.chosen = autoPick(this.altarKind, field, ref);
    if (!this.chosen.length) this.scene.toast.show(STR.altarEmpty, 1600);
    this.refresh();
  }
  altarWhy() {
    const n = this.chosen.length, need = this.need();
    if (n < need) {
      this.scene.toast.show(STR.altarNeedMore(need - n), 1800);
      return;
    }
    this.scene.toast.show(STR.altarNeed, 2200);
  }
  doCombine() {
    const field = this.onField();
    if (this.busy || this.chosen.length !== this.need()) return;
    const objs = this.chosenObjs();
    if (!objs.length) return;
    const rarity = objs[0].rarity;
    const chance = altarChance(rarity);
    if (chance < 1 && !this.altarArmed) {
      this.altarArmed = true;
      this.altarBtn.setLabel(STR.altarConfirm(Math.round(chance * 100)));
      this.scene.time.delayedCall(2500, () => {
        if (this.altarArmed) {
          this.altarArmed = false;
          this.refresh();
        }
      });
      return;
    }
    this.altarArmed = false;
    const s = this.scene;
    this.busy = true;
    this.altarBtn.setEnabled(false);
    const col = RARITY_COLORS[rarity + 1];
    const C = this.aCenter;
    this.cheer();
    this.aSlots.forEach((sl, k) => {
      if (k >= this.chosen.length) return;
      const src = sl.hero.visible ? sl.hero : sl.icon;
      const ghost = s.add.image(sl.x, sl.y, src.texture.key, src.frame.name).setDisplaySize(70, 70);
      this.views.camara.add(ghost);
      s.tweens.add({ targets: ghost, x: C.x, y: C.y, alpha: 0.2, delay: k * 60, duration: 380, ease: "Cubic.easeIn", onComplete: () => ghost.destroy() });
      sl.c.setAlpha(0.35);
    });
    this.aBeam.setFillStyle(col, 0);
    [0, 1, 2].forEach((k) => s.time.delayedCall(420 + k * 360, () => {
      Sfx.play("click");
      s.tweens.add({ targets: this.aBeam, fillAlpha: 0.25 + k * 0.15, duration: 140, yoyo: true });
      s.tweens.add({ targets: this.aOut.c, x: C.x + (k % 2 ? 6 : -6), duration: 50, yoyo: true, repeat: 1, onComplete: () => this.aOut.c.setX(C.x) });
    }));
    s.time.delayedCall(1560, () => {
      const r = combineChosen(this.altarKind, this.chosen, field);
      this.aSlots.forEach((sl) => sl.c.setAlpha(1));
      let wait = 900;
      if (r && !r.fail) {
        const bless2 = !!r.bless;
        Sfx.play(bless2 ? "perfect" : "fanfare");
        this.aBeam.setFillStyle(bless2 ? 16769658 : col, 0.7);
        s.tweens.add({ targets: this.aBeam, fillAlpha: 0, duration: 700 });
        this.sparks.explode(bless2 ? 80 : 44, C.x, C.y);
        if (r.item) this.aOut.set(itemIcon(r.item), r.item.rarity, r.item.plus ? `+${r.item.plus}` : "");
        this.aOut.icon.setAlpha(1);
        this.aSlots.forEach((sl) => sl.set(null, null));
        this.pop(this.aOut);
        if (bless2) {
          s.cameras.main.flash(260, 255, 230, 140);
          this.showStamp(STR.altarStampBless, "#ffe27a", true, 170);
          wait = 1400;
        } else this.showStamp(STR.altarStamp(RARITY_NAMES[rarity + 1]), RARITY_TEXT[rarity + 1], true, 170);
        this.chosen = [];
      } else if (r && r.fail) {
        Sfx.play("fail");
        s.cameras.main.shake(220, 8e-3);
        this.showStamp(STR.altarStampFail, "#d8d0e8", false, 170);
        s.toast.show(STR.altarFailToast, 2400);
        wait = 1100;
      } else Sfx.play("fail");
      this.scene.saveSoon?.();
      s.time.delayedCall(wait, () => {
        this.busy = false;
        this.refresh();
        if (r && !r.fail) this.onCombined?.(r);
      });
    });
  }
  refreshAltar() {
    const field = this.onField();
    this.chosen = this.chosen.filter((u) => this.altarKind === "item" ? altarItemOk(economy.itemByUid(u)) : altarHeroOk(economy.heroes.find((h) => h.uid === u), field));
    const t = this.theme;
    this.kindBtns.forEach((b) => {
      const on = b.kind === this.altarKind;
      if (t) b.setColors(on ? t.on : t.off, on ? t.onBorder : t.offBorder);
      else b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    const need = this.need();
    const objs = this.chosenObjs();
    const first = objs[0] || null;
    const rarity = first ? first.rarity : null;
    this.aSlots.forEach((sl, k) => {
      const on = k < need;
      sl.c.setVisible(on);
      if (!on) return;
      const ang = -Math.PI / 2 + Math.PI * 2 * k / need;
      const R2 = this.aR || 168;
      sl.c.setPosition(this.aCenter.x + Math.cos(ang) * R2, this.aCenter.y + Math.sin(ang) * R2);
      const o = objs[k];
      if (!o) sl.set(null, null);
      else if (this.altarKind === "item") sl.set(itemIcon(o), o.rarity, o.plus ? `+${o.plus}` : "");
      else sl.set(null, o.rarity, "", o);
    });
    if (first && this.altarKind === "item") this.aOut.set(itemIcon({ slot: first.slot, rarity: first.rarity + 1 }), first.rarity + 1);
    else if (first) this.aOut.set("ui_heroes", first.rarity + 1);
    else this.aOut.set(null, null);
    this.aOut.icon.setAlpha(objs.length >= need ? 1 : 0.45);
    this.aHint.setVisible(!objs.length);
    const n = objs.length;
    if (first) {
      const from = RARITY_NAMES[rarity], to = RARITY_NAMES[rarity + 1];
      fit(this.aTitle.setText(this.altarKind === "item" ? STR.altarItem(need, slotById(first.slot).name, from, to) : STR.altarHero(need, from, to)).setColor(RARITY_TEXT[rarity + 1]), W7 - 96);
    } else this.aTitle.setText(this.altarKind === "item" ? STR.altarTitleItems : STR.altarTitleHeroes).setColor(TXT.main);
    fit(this.aSub.setText(n >= need ? STR.altarReadyChance(Math.round(altarChance(rarity) * 100)) : STR.altarSubPick(need - n)).setColor(n >= need ? GREEN : TXT.dim), W7 - 96);
    this.aBar.width = Math.max(4, (W7 - 96 - 114) * n / need);
    this.aBar.setFillStyle(n >= need ? 6279242 : 13145642);
    this.aCount.setText(`${n}/${need}`).setColor(n >= need ? GREEN : TXT.main);
    const cost = chosenCost(this.altarKind, this.chosen);
    this.aGold.setVisible(cost !== null);
    if (cost !== null) this.aGold.set("coin", fmt(cost), economy.gold >= cost);
    if (first) {
      const ch = altarChance(rarity);
      this.aChance.setVisible(true).setText(STR.altarChance(Math.round(ch * 100))).setColor(ch >= 1 ? GREEN : ch >= 0.7 ? "#ffe27a" : RED);
    } else this.aChance.setVisible(false);
    if (!this.altarArmed) this.altarBtn.setLabel(cost !== null ? STR.altarBtn(fmt(cost)) : STR.altarBtnIdle);
    const ok = n === need && cost !== null && economy.gold >= cost && !this.busy && (this.altarKind === "item" || economy.heroes.length - (need - 1) >= 3);
    this.altarBtn.setEnabled(ok);
    this.aClearBtn.setEnabled(n > 0);
  }
  refresh() {
    if (this.busy) return;
    for (const [id, c] of Object.entries(this.views)) c.setVisible(id === this.view);
    this.roomBtns.forEach((b) => {
      const on = b.viewId === this.view;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    this.applyRoom();
    if (this.roomArt() && !this.scene.textures.exists(`ritual_${this.view}`) && !this.loadingArt) {
      this.loadingArt = true;
      this.ensureRoomArt(this.view, () => {
        this.loadingArt = false;
        this.refresh();
      });
    }
    this.roomName.setText(STR.ritualRoomNames[this.view]);
    if (this.view === "forja") this.refreshForge();
    else if (this.view === "gemas") this.refreshGems();
    else this.refreshAltar();
    if (this.bag?.isOpen) this.bag.refresh();
  }
};

// src/ui/InventoryPanel.js
var W8 = BALANCE.screen.width;
var SLOT = 82;
var SLOT_GAP = 8;
var DOLL_Y = 158;
var BAG_COLS = 7;
var BAG_ROWS = 2 + Math.max(0, Math.floor((BALANCE.layout.tabsY - BALANCE.layout.arenaY - 930) / (86 + 6)));
var CELL2 = 86;
var BAG_Y = 640;
var SORTS = ["rarity", "slot", "power"];
var InventoryPanel = class extends Panel {
  constructor(scene, { onClose, onReveal, onItem, onSlot, onSalvageCommons }) {
    super(scene, STR.inventoryTitle, onClose);
    this.heroIdx = 0;
    this.page = 0;
    this.sort = "rarity";
    const s = scene;
    this.prevHero = new Button(s, 70, 112, 70, 54, "<", () => this.turnHero(-1), { fontSize: 26, color: COL.card, border: COL.border });
    this.nextHero = new Button(s, W8 - 70, 112, 70, 54, ">", () => this.turnHero(1), { fontSize: 26, color: COL.card, border: COL.border });
    this.heroName = txt(s, W8 / 2, 100, "", 24, TXT.main, true).setOrigin(0.5);
    this.heroSub = txt(s, W8 / 2, 128, "", 17, TXT.dim).setOrigin(0.5);
    this.add([this.prevHero, this.nextHero, this.heroName, this.heroSub]);
    const left = GEAR_SLOTS.slice(0, 5);
    const right = GEAR_SLOTS.slice(5);
    this.slotCells = [];
    [[left, 28], [right, W8 - 28 - SLOT]].forEach(([list, x]) => {
      list.forEach((sl, i) => {
        const y = DOLL_Y + i * (SLOT + SLOT_GAP);
        const bg = card(s, x, y, SLOT, SLOT, COL.border, 1182238);
        const back = rarityBack(s, x + SLOT / 2, y + SLOT / 2 - 4, SLOT - 10);
        const icon = s.add.image(x + SLOT / 2, y + SLOT / 2 - 4, `item_${sl.type}_empty`).setScale(5);
        const plus = txt(s, x + 6, y + 12, "", 15, TXT.main).setOrigin(0, 0.5).setStroke("#12081c", 4);
        const label = txt(s, x + SLOT / 2, y + SLOT - 9, sl.name, 12, TXT.dim).setOrigin(0.5);
        fit(label, SLOT - 6);
        bg.setInteractive({ useHandCursor: true });
        bg.on("pointerup", () => {
          const h = this.hero();
          if (h) onSlot(h, sl.key);
        });
        this.add([bg, back, icon, plus, label]);
        this.slotCells.push({ key: sl.key, type: sl.type, bg, back, icon, plus, label });
      });
    });
    const cx = W8 / 2;
    this.pedestal = s.add.ellipse(cx, DOLL_Y + 300, 200, 40, 1182238, 0.6);
    this.glow = s.add.circle(cx, DOLL_Y + 190, 120, 16777215, 0.06);
    this.portrait = s.add.sprite(cx, DOLL_Y + 196, "hero0_down_0").setScale(6 / 0.65);
    this.add([this.glow, this.pedestal, this.portrait]);
    this.portrait.setInteractive({ useHandCursor: true });
    this.portrait.on("pointerup", () => {
      const h = this.hero();
      const cheer = h && heroAnim(h, "cheer");
      if (!cheer || !s.anims.exists(cheer)) return;
      this.portrait.play({ key: cheer, repeat: 1 });
      this.portrait.once("animationcomplete", () => {
        this.portrait.play({ key: heroAnim(h, "idle") });
      });
    });
    this.statLines = [0, 1, 2].map((i) => {
      const t = txt(s, cx, DOLL_Y + 336 + i * 24, "", 17, TXT.main).setOrigin(0.5);
      this.add(t);
      return t;
    });
    this.powerText = txt(s, cx, DOLL_Y + 30, "", 22, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 6);
    this.add(this.powerText);
    this.bagTitle = txt(s, 24, BAG_Y - 22, "", 21, TXT.gold).setOrigin(0, 0.5);
    this.pageText = txt(s, W8 - 140, BAG_Y - 22, "", 18, TXT.dim).setOrigin(0.5);
    this.prevBtn = new Button(s, W8 - 196, BAG_Y - 22, 50, 40, "<", () => this.turn(-1), { fontSize: 22, color: COL.card, border: COL.border });
    this.nextBtn = new Button(s, W8 - 84, BAG_Y - 22, 50, 40, ">", () => this.turn(1), { fontSize: 22, color: COL.card, border: COL.border });
    this.sortBtn = new Button(s, 330, BAG_Y - 22, 150, 40, "", () => this.cycleSort(), { fontSize: 16, color: COL.card, border: COL.border });
    this.add([this.bagTitle, this.pageText, this.prevBtn, this.nextBtn, this.sortBtn]);
    const gx = (W8 - (BAG_COLS * CELL2 + (BAG_COLS - 1) * 6)) / 2;
    this.cells = [];
    for (let i = 0; i < BAG_COLS * BAG_ROWS; i++) {
      const x = gx + i % BAG_COLS * (CELL2 + 6);
      const y = BAG_Y + Math.floor(i / BAG_COLS) * (CELL2 + 6);
      const bg = card(s, x, y, CELL2, CELL2, COL.border, 1182238);
      const back = rarityBack(s, x + CELL2 / 2, y + CELL2 / 2, CELL2 - 8);
      const icon = s.add.image(x + CELL2 / 2, y + CELL2 / 2, "item_ring_0").setScale(5);
      const plus = txt(s, x + 6, y + 12, "", 15, TXT.main).setOrigin(0, 0.5).setStroke("#12081c", 4);
      const owner = frame(s, x + CELL2 - 12, y + 12, 12, 12, 16777215).setStrokeStyle(2, 1182238);
      const lock = s.add.image(x + 12, y + CELL2 - 12, "icon_lock").setScale(2);
      const arrow = s.add.triangle(x + CELL2 - 14, y + CELL2 - 14, 0, 14, 7, 0, 14, 14, 8380538).setStrokeStyle(2, 1182238);
      const ex = s.add.rectangle(x + CELL2 / 2, y + CELL2 - 9, 11, 11, 16777215).setAngle(45).setStrokeStyle(2, 1182238);
      bg.setInteractive({ useHandCursor: true });
      const cell = { bg, back, icon, plus, owner, lock, arrow, ex, item: null };
      bg.on("pointerup", () => {
        if (cell.item) onItem(cell.item, this.hero());
      });
      this.add([bg, back, icon, plus, owner, lock, arrow, ex]);
      this.cells.push(cell);
    }
    const by = BAG_Y + BAG_ROWS * (CELL2 + 6) + 36;
    this.revealBtn = new Button(s, 190, by, 330, 62, "", onReveal, {
      fontSize: 19,
      color: COL.active,
      border: COL.activeBorder,
      onDisabledClick: () => s.toast.show(economy.sealed.length ? STR.inventoryFull : STR.noSealed, 2400)
    });
    this.salvageBtn = new Button(s, 530, by, 330, 62, STR.salvageCommons, onSalvageCommons, {
      fontSize: 17,
      color: COL.card,
      border: COL.border
    });
    this.add([this.revealBtn, this.salvageBtn]);
    this.onOpen = () => this.refresh();
  }
  heroes() {
    const team = new Set(economy.teamMembers(economy.activeTeam).map((h) => h.uid));
    return [...economy.heroes].sort((a, b) => team.has(b.uid) - team.has(a.uid) || b.rarity - a.rarity || b.level - a.level);
  }
  hero() {
    const list = this.heroes();
    if (!list.length) return null;
    this.heroIdx = Phaser.Math.Wrap(this.heroIdx, 0, list.length);
    return list[this.heroIdx];
  }
  // Mostra um herói específico (ex.: aberto pela ficha do herói).
  showHero(h) {
    const i = this.heroes().findIndex((x) => x.uid === h.uid);
    if (i >= 0) this.heroIdx = i;
    this.refresh();
  }
  turnHero(d) {
    this.heroIdx += d;
    this.refresh();
  }
  sorted() {
    const by = {
      rarity: (a, b) => b.rarity - a.rarity || itemPower(b) - itemPower(a),
      slot: (a, b) => GEAR_SLOTS.findIndex((g) => g.type === a.slot) - GEAR_SLOTS.findIndex((g) => g.type === b.slot) || b.rarity - a.rarity,
      power: (a, b) => itemPower(b) - itemPower(a)
    }[this.sort];
    return economy.bagItems().sort((a, b) => by(a, b) || a.uid - b.uid);
  }
  pages() {
    return Math.max(1, Math.ceil(economy.bagCount() / (BAG_COLS * BAG_ROWS)));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, this.pages());
    this.refresh();
  }
  cycleSort() {
    this.sort = SORTS[(SORTS.indexOf(this.sort) + 1) % SORTS.length];
    this.page = 0;
    this.refresh();
  }
  refresh() {
    const h = this.hero();
    this.prevHero.setVisible(this.heroes().length > 1);
    this.nextHero.setVisible(this.heroes().length > 1);
    if (h) {
      const st = statsOf(h);
      fit(this.heroName.setText(h.name).setColor(RARITY_TEXT[h.rarity]), 420);
      this.heroSub.setText(STR.invHeroSub(RARITY_NAMES[h.rarity], h.level));
      setHeroPortrait(this.portrait, h);
      this.glow.setFillStyle(RARITY_COLORS[h.rarity], 0.12);
      this.powerText.setText(STR.invPower(fmt(st.power)));
      this.statLines[0].setText(STR.invStats1(fmt(st.attack), Math.round(st.maxEnergy)));
      this.statLines[1].setText(STR.invStats2(Math.round(st.critChance), Math.round(st.critDamage)));
      this.statLines[2].setText(STR.invStats3(st.range, st.bombs));
      this.slotCells.forEach((c) => {
        const it = economy.itemByUid(h.gear?.[c.key]);
        c.icon.setTexture(it ? itemIcon(it) : `item_${c.type}_empty`);
        setRarityBack(c.back, it ? it.rarity : null);
        c.plus.setText(it && it.plus ? `+${it.plus}` : "");
        c.bg.setStrokeStyle(3, it && it.rarity > 0 ? RARITY_COLORS[it.rarity] : COL.border);
        c.label.setColor(it ? TXT.main : TXT.dim);
      });
    }
    this.bagTitle.setText(STR.itemsTitle(economy.bagCount(), BALANCE.items.inventoryMax));
    this.page = Math.min(this.page, this.pages() - 1);
    this.pageText.setText(`${this.page + 1}/${this.pages()}`);
    this.sortBtn.setLabel(STR.sortBy[this.sort]);
    const per = BAG_COLS * BAG_ROWS;
    const list = this.sorted().slice(this.page * per, (this.page + 1) * per);
    this.cells.forEach((c, i) => {
      const it = list[i] || null;
      c.item = it;
      c.icon.setVisible(!!it);
      setRarityBack(c.back, it ? it.rarity : null);
      c.plus.setVisible(!!it && it.plus > 0);
      const owner = it ? economy.equippedBy(it.uid) : null;
      c.owner.setVisible(!!owner);
      c.lock.setVisible(!!it && it.locked);
      c.ex.setVisible(!!it?.cls);
      if (it?.cls) c.ex.setFillStyle(Phaser.Display.Color.HexStringToColor(EX_CLASSES[it.cls].color).color);
      c.bg.setStrokeStyle(3, it && it.rarity > 0 ? RARITY_COLORS[it.rarity] : COL.border);
      const cmp = it && h ? compareToEquipped(it, h) : null;
      const v = cmp?.verdict;
      c.arrow.setVisible(v === "better" || v === "empty" || v === "worse");
      if (c.arrow.visible) c.arrow.setFillStyle(CMP_TINT[v]).setAngle(v === "worse" ? 180 : 0);
      if (!it) return;
      c.icon.setTexture(itemIcon(it));
      c.plus.setText(`+${it.plus}`);
      if (owner) c.owner.setFillStyle(PALETTES[owner.palette].color);
    });
    this.revealBtn.setLabel(STR.revealN(economy.sealed.length)).setEnabled(economy.sealed.length > 0 && economy.bagCount() < BALANCE.items.inventoryMax);
  }
};

// src/ui/MarketPanel.js
var W9 = BALANCE.screen.width;
var ROOM_Y = 92;
var MarketPanel = class extends Panel {
  constructor(scene, { onClose }) {
    super(scene, STR.marketTitle, onClose);
    const s = scene;
    this.room = new RoomView(s, 24, ROOM_Y);
    this.add(this.room);
    this.room.setRoom("mercado");
    const sign = this.room.info?.sign || [336, 118];
    this.sign = txt(s, 24 + sign[0], ROOM_Y + sign[1], STR.marketSoon, 28, "#fff1c8", true).setOrigin(0.5).setStroke("#3a2410", 8);
    this.add(this.sign);
    s.tweens.add({ targets: this.sign, angle: { from: -2, to: 2 }, duration: 1400, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    const y = ROOM_Y + 380;
    this.add(card(s, 24, y, W9 - 48, 150, COL.gold));
    this.add(txt(s, 48, y + 30, STR.marketNpc, 22, TXT.gold, true).setOrigin(0, 0.5));
    this.tradeBtn = new Button(s, W9 - 160, y + 32, 236, 50, STR.marketTrade, () => s.resourcesModal?.show("trade"), { fontSize: 19 });
    this.add(this.tradeBtn);
    this.add(txt(s, 48, y + 62, STR.marketInfo, 18, TXT.main).setOrigin(0, 0).setWordWrapWidth(W9 - 96));
    const opts = STR.marketFeatures;
    opts.forEach((label, i) => {
      const bx = 24 + (W9 - 48) / opts.length * (i + 0.5);
      const b = new Button(s, bx, y + 220, (W9 - 48) / opts.length - 12, 70, label, () => s.toast.show(STR.marketLocked, 2200), {
        fontSize: 18,
        color: COL.card,
        border: COL.border
      });
      b.setAlpha(0.55);
      this.add(b);
    });
    this.add(txt(s, W9 / 2, y + 296, STR.marketFoot, 17, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W9 - 80));
    const vy = y + 340;
    const SAMPLE = [
      { item: { slot: "weapon", rarity: 3, ilvl: 120, plus: 7, stars: 0, cls: "attacker", affixes: [] }, price: 480, seller: "Pavio_Real" },
      { item: { slot: "helm", rarity: 2, ilvl: 88, plus: 3, stars: 0, cls: "support", affixes: [] }, price: 150, seller: "Engrenagem" },
      { item: { slot: "boots", rarity: 4, ilvl: 210, plus: 0, stars: 1, cls: "collector", affixes: [] }, price: 1200, seller: "Garimpeira" }
    ];
    this.add(txt(s, 24, vy, STR.marketShowcase, 22, TXT.gold, true).setOrigin(0, 0.5));
    SAMPLE.forEach((o, i) => {
      const ry = vy + 30 + i * 92;
      const bg = card(s, 24, ry, W9 - 48, 84, RARITY_COLORS[o.item.rarity], 1182238);
      const icon = s.add.image(70, ry + 42, itemIcon(o.item)).setDisplaySize(70, 70);
      const name = fit(txt(s, 118, ry + 26, itemTitle(o.item), 20, RARITY_TEXT[o.item.rarity], true).setOrigin(0, 0.5), 360);
      const sub = fit(txt(s, 118, ry + 56, `${itemSubtitle(o.item)} \xB7 ${o.seller}`, 15, TXT.dim).setOrigin(0, 0.5), 360);
      const price = new Button(s, W9 - 110, ry + 42, 150, 56, `    ${o.price}`, () => s.toast.show(STR.marketLocked, 2200), {
        fontSize: 18,
        color: COL.card,
        border: COL.border
      });
      price.setAlpha(0.7);
      const gem = s.add.image(W9 - 160, ry + 42, "crystal").setDisplaySize(30, 30).setAlpha(0.85);
      this.add([bg, icon, name, sub, price, gem]);
    });
    this.add(txt(s, W9 / 2, vy + 316, STR.marketShowcaseNote, 16, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W9 - 80));
    this.onOpen = () => this.room.setRoom("mercado");
  }
  refresh() {
  }
};

// src/ui/clanEmblem.js
var EMBLEM_SIZE = 8;
var EMBLEM_COLORS = [
  null,
  // 0 vazio
  1182238,
  // 1 preto
  5921386,
  // 2 cinza
  16050904,
  // 3 branco
  14697786,
  // 4 vermelho
  16747056,
  // 5 laranja
  16767082,
  // 6 amarelo
  13145642,
  // 7 ouro
  9429114,
  // 8 verde-claro
  3840586,
  // 9 verde
  4903136,
  // a ciano
  3836632,
  // b azul
  1714794,
  // c azul-marinho
  8010440,
  // d roxo
  14700736,
  // e magenta
  8014368
  // f marrom
];
var EMPTY_EMBLEM = "0".repeat(64);
var M2 = (rows) => rows.join("");
var EMBLEM_MODELS = [
  { name: "Estrela", pattern: M2(["00066000", "00066000", "66666666", "06666660", "00666600", "06600660", "66000066", "00000000"]) },
  { name: "Cristal", pattern: M2(["00aaaa00", "0a3aaba0", "a3aaaaba", "0aaaaab0", "00aaab00", "000ab000", "00000000", "00000000"]) },
  { name: "Chama", pattern: M2(["00040000", "00440000", "00454040", "04455440", "04566540", "04566540", "00455400", "00044000"]) },
  { name: "Bomba", pattern: M2(["00000650", "0000f000", "0011f100", "01211110", "12111111", "11111111", "01111110", "00111100"]) },
  { name: "Picareta", pattern: M2(["02222220", "23322332", "000ff000", "000ff000", "000ff000", "000ff000", "000ff000", "00000000"]) },
  { name: "Lua", pattern: M2(["00033300", "00330000", "03300000", "03300000", "03300000", "00330000", "00033300", "00000000"]) }
];
function emblemOf(model, bg) {
  const p = EMBLEM_MODELS.find((m) => m.name === model)?.pattern || EMPTY_EMBLEM;
  return p.replace(/0/g, bg);
}
var cellAt = (pattern, i) => parseInt(pattern[i], 16) || 0;
function paintEmblem(g, pattern, size, frame2 = true) {
  g.clear();
  const pad = frame2 ? Math.max(2, Math.round(size * 0.07)) : 0;
  const cell = (size - pad * 2) / EMBLEM_SIZE;
  const o = -size / 2;
  if (frame2) {
    g.fillStyle(5911560).fillRect(o - 1, o - 1, size + 2, size + 2);
    g.fillStyle(13145642).fillRect(o, o, size, size);
    g.fillStyle(1708584).fillRect(o + pad, o + pad, size - pad * 2, size - pad * 2);
  }
  for (let i = 0; i < 64; i++) {
    const c = EMBLEM_COLORS[cellAt(pattern, i)];
    if (c === null) continue;
    const x = o + pad + i % 8 * cell, y = o + pad + Math.floor(i / 8) * cell;
    g.fillStyle(c).fillRect(Math.floor(x), Math.floor(y), Math.ceil(cell), Math.ceil(cell));
  }
  return g;
}
function drawEmblem(scene, x, y, size, pattern, frame2 = true) {
  return paintEmblem(scene.add.graphics({ x, y }), pattern, size, frame2);
}

// src/data/clanPreview.js
var CLAN_PREVIEW = {
  name: "Lanterna Azul",
  level: 7,
  emblem: emblemOf("Estrela", "b"),
  league: "Liga Ouro",
  leaguePos: 12,
  leagueSize: 50,
  goldBonusPct: 8,
  weekDamage: 24e8,
  attackedToday: 14,
  chestReward: ["20 cristais", "30 cristais", "40 cristais + 1 gaiola", "40 cristais + 2 gaiolas", "60 cristais + 3 gaiolas"],
  members: [
    { name: "Tio Pavio", role: "leader", level: 312, power: "1,8M", seen: "online", damage: 512e6, tries: 3, hero: { role: "specialist", palette: 3, rarity: 4 } },
    { name: "Marina Fa\xEDsca", role: "vet", level: 287, power: "1,5M", seen: "online", damage: 401e6, tries: 2, hero: { role: "support", palette: 5, rarity: 4 } },
    { name: "Rafa Roj\xE3o", role: "member", level: 260, power: "1,2M", seen: "h\xE1 1 h", damage: 312e6, tries: 1, hero: { role: "collector", palette: 1, rarity: 3 } },
    { name: "Bia Brasa", role: "vet", level: 251, power: "1,1M", seen: "h\xE1 20 min", damage: 266e6, tries: 2, hero: { role: "attacker", palette: 4, rarity: 3 } },
    { name: "Chico Chispa", role: "member", level: 240, power: "980K", seen: "h\xE1 3 h", damage: 205e6, tries: 0, hero: { role: "attacker", palette: 2, rarity: 3 } },
    { name: "Lia Labareda", role: "member", level: 222, power: "870K", seen: "online", damage: 171e6, tries: 3, hero: { role: "support", palette: 6, rarity: 2 } },
    { name: "Juca Picareta", role: "member", level: 210, power: "760K", seen: "h\xE1 5 h", damage: 14e7, tries: 1, hero: { role: "collector", palette: 0, rarity: 2 } },
    { name: "Nina N\xE9on", role: "member", level: 198, power: "690K", seen: "ontem", damage: 118e6, tries: 0, hero: { role: "specialist", palette: 7, rarity: 2 } },
    { name: "T\xE9o Turbina", role: "member", level: 185, power: "610K", seen: "h\xE1 2 h", damage: 96e6, tries: 2, hero: { role: "attacker", palette: 1, rarity: 2 } },
    { name: "Rosa Rubi", role: "member", level: 170, power: "540K", seen: "h\xE1 8 h", damage: 77e6, tries: 1, hero: { role: "support", palette: 4, rarity: 1 } },
    { name: "Duda D\xEDnamo", role: "member", level: 158, power: "470K", seen: "ontem", damage: 52e6, tries: 0, hero: { role: "collector", palette: 5, rarity: 1 } },
    { name: "Caio Cristal", role: "member", level: 141, power: "390K", seen: "h\xE1 2 dias", damage: 31e6, tries: 0, hero: { role: "specialist", palette: 2, rarity: 1 } }
  ],
  memberCount: 18,
  ranking: [
    ["Picaretas de Ouro", 20, 98e8, emblemOf("Picareta", "7")],
    ["Fundo do Po\xE7o", 20, 81e8, emblemOf("Cristal", "d")],
    ["Turma da Fa\xEDsca", 19, 74e8, emblemOf("Chama", "1")],
    ["Cristal Bruto", 20, 62e8, emblemOf("Cristal", "c")],
    ["Os Garimpeiros", 18, 55e8, emblemOf("Picareta", "f")],
    ["Vale do Rubi", 20, 49e8, emblemOf("Estrela", "4")],
    ["Estrela Mineira", 17, 41e8, emblemOf("Estrela", "9")],
    ["Brasa Viva", 19, 36e8, emblemOf("Chama", "c")],
    ["Rocha Firme", 16, 3e9, emblemOf("Bomba", "2")],
    ["Lua de Prata", 18, 27e8, emblemOf("Lua", "c")],
    ["Trem Bala", 15, 25e8, emblemOf("Bomba", "9")]
  ],
  requests: [
    { name: "Bia Brasa", hours: 8, hero: { role: "attacker", palette: 4, rarity: 3 } },
    { name: "Nina N\xE9on", hours: 4, hero: { role: "specialist", palette: 7, rarity: 2 } },
    { name: "T\xE9o Turbina", hours: 8, hero: { role: "attacker", palette: 1, rarity: 2 } },
    { name: "Rosa Rubi", hours: 1, hero: { role: "support", palette: 4, rarity: 1 } }
  ],
  helpsToday: 3
};
var CLAN_INVITE = { from: "Marina Fa\xEDsca", clan: "Lanterna Azul", league: "Liga Ouro", emblem: CLAN_PREVIEW.emblem };
var CLAN_SEARCH = [
  { name: "Cristal Bruto", level: 9, members: 17, active: "ativo hoje", league: "Liga Ouro", damage: 62e8, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Cristal", "c") },
  { name: "Turma da Fa\xEDsca", level: 8, members: 19, active: "ativo hoje", league: "Liga Ouro", damage: 74e8, rule: "approval", minPower: 5e4, lang: "pt", emblem: emblemOf("Chama", "1") },
  { name: "Estrela Mineira", level: 6, members: 12, active: "ativo hoje", league: "Liga Prata", damage: 19e8, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Estrela", "9") },
  { name: "Lua de Prata", level: 5, members: 9, active: "ativo ontem", league: "Liga Prata", damage: 82e7, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Lua", "c") },
  { name: "Picaretas de Ouro", level: 12, members: 20, active: "ativo hoje", league: "Liga Diamante", damage: 98e8, rule: "approval", minPower: 2e6, lang: "pt", emblem: emblemOf("Picareta", "7") },
  { name: "Rocha Firme", level: 4, members: 16, active: "ativo hoje", league: "Liga Bronze", damage: 3e8, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Bomba", "2") },
  { name: "Os Garimpeiros", level: 7, members: 18, active: "ativo hoje", league: "Liga Prata", damage: 12e8, rule: "approval", minPower: 2e4, lang: "pt", emblem: emblemOf("Picareta", "f") },
  { name: "Brasa Viva", level: 6, members: 14, active: "ativo h\xE1 2 dias", league: "Liga Prata", damage: 64e7, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Chama", "c") },
  { name: "Deep Miners", level: 10, members: 18, active: "ativo hoje", league: "Liga Ouro", damage: 51e8, rule: "open", minPower: 1e5, lang: "en", emblem: emblemOf("Cristal", "b") },
  { name: "Trem Bala", level: 3, members: 8, active: "ativo hoje", league: "Liga Bronze", damage: 11e7, rule: "open", minPower: 0, lang: "pt", emblem: emblemOf("Bomba", "9") }
];

// src/systems/Difficulty.js
function stageWeight(world, stage, difficulty) {
  const S2 = BALANCE.stage;
  const H3 = S2.hardness;
  const gi = world * S2.stagesPerWorld + stage;
  const growth = stageHpGrowth(gi, difficulty);
  const armor = Math.min(H3.max, gi * H3.perStage + world * H3.perWorld + difficulty * H3.perDifficulty);
  return growth / (1 - armor);
}
function recommendedPower(world = economy.world, stage = economy.stage, difficulty = economy.difficulty) {
  const P3 = BALANCE.power;
  const w = stageWeight(world, stage, difficulty);
  const boss = stage === BALANCE.stage.stagesPerWorld ? P3.bossMult : 1;
  return Math.round(P3.k * P3.need * w * P3.heroes * boss);
}
function teamPower(team = economy.activeTeam) {
  const P3 = BALANCE.power;
  const list = economy.teamMembers(team).map((h) => ({ h, s: statsOf(h) }));
  let total = 0;
  for (const { h, s } of list) {
    let aura = 0, haste = 0, fuse2 = 0;
    for (const o of list) {
      if (o.h === h) continue;
      aura = Math.max(aura, o.s.auraPct || 0);
      haste = Math.max(haste, o.s.abil?.haste || 0);
      fuse2 = Math.max(fuse2, o.s.abil?.quickFuse || 0);
    }
    const boost = 1 + P3.auraCover * (aura + 0.3 * haste + 0.5 * fuse2);
    total += s.power * boost;
  }
  return Math.round(total);
}

// src/ui/ClanSearch.js
var W10 = BALANCE.screen.width;
var PER_PAGE3 = 5;
var CARD_Y3 = 412;
var CARD_H3 = 126;
var CARD_GAP = 134;
var ClanSearch = class extends Phaser.GameObjects.Container {
  constructor(scene, { onAccept, onCreate, soon }) {
    super(scene, 0, 0);
    const s = scene;
    this.soon = soon;
    this.page = 0;
    this.filters = { slots: true, open: true, power: false, lang: true };
    this.add(card(s, 20, 92, W10 - 40, 44, COL.gold, 2759176));
    this.add(txt(s, W10 / 2, 114, STR.clanNoticeSearch, 15, TXT.gold).setOrigin(0.5));
    this.add(card(s, 20, 146, W10 - 40, 104, COL.gold));
    this.add(drawEmblem(s, 62, 198, 66, CLAN_INVITE.emblem));
    this.add(txt(s, 110, 166, STR.clanInviteTag, 13, TXT.gold, true).setOrigin(0, 0.5));
    this.add(fit(txt(s, 110, 192, STR.clanInviteFrom(CLAN_INVITE.from), 19, TXT.main, true).setOrigin(0, 0.5), 320));
    this.add(fit(txt(s, 110, 222, STR.clanInviteTo(CLAN_INVITE.clan, CLAN_INVITE.league), 13, TXT.dim).setOrigin(0, 0.5), 320));
    this.add(new Button(s, 496, 198, 124, 56, STR.clanAccept, onAccept, { fontSize: 18 }));
    this.add(new Button(s, 626, 198, 116, 56, STR.clanRefuse, soon, { fontSize: 17, color: COL.card, border: COL.border }));
    const box = s.add.rectangle(20, 262, W10 - 40, 54, 787988).setOrigin(0).setStrokeStyle(2, 8016920);
    box.setInteractive({ useHandCursor: true }).on("pointerup", soon);
    const lens = s.add.graphics({ x: 48, y: 289 });
    lens.lineStyle(3, 11049152).strokeCircle(-2, -2, 8).lineBetween(4, 4, 11, 11);
    this.add([box, lens, txt(s, 72, 289, STR.clanSearchHint, 19, "#6a5a80").setOrigin(0, 0.5)]);
    let fx = 20;
    this.filterBtns = [["slots", 136], ["open", 112], ["power", 214], ["lang", 146]].map(([id, w]) => {
      const b = new Button(s, fx + w / 2, 346, w, 40, "", () => {
        this.filters[id] = !this.filters[id];
        this.page = 0;
        this.refresh();
      }, { fontSize: 15 });
      b.filterId = id;
      fx += w + 10;
      this.add(b);
      return b;
    });
    this.add(txt(s, 24, 390, STR.clanSuggested, 19, TXT.gold, true).setOrigin(0, 0.5));
    this.add(txt(s, W10 - 24, 390, STR.clanSuggestedNote, 14, TXT.dim).setOrigin(1, 0.5));
    this.cards = Array.from({ length: PER_PAGE3 }, (_, i) => {
      const y = CARD_Y3 + i * CARD_GAP;
      const bg = card(s, 20, y, W10 - 40, CARD_H3);
      const emb = drawEmblem(s, 66, y + 52, 72, "0".repeat(64));
      const name = txt(s, 116, y + 26, "", 21, TXT.main, true).setOrigin(0, 0.5);
      const info = txt(s, 116, y + 54, "", 14, TXT.dim).setOrigin(0, 0.5);
      const chips = [0, 1, 2].map(() => {
        const r = s.add.rectangle(0, y + 90, 10, 28, 0).setOrigin(0, 0.5);
        const t = txt(s, 0, y + 90, "", 13, TXT.main, true).setOrigin(0, 0.5);
        return { r, t };
      });
      const btn = new Button(s, 598, y + 52, 176, 58, "", soon, { fontSize: 17 });
      const c = { bg, emb, name, info, chips, btn, all: [bg, emb, name, info, ...chips.flatMap((k) => [k.r, k.t]), btn] };
      this.add(c.all);
      return c;
    });
    this.empty = txt(s, W10 / 2, CARD_Y3 + 60, STR.clanNoResults, 18, TXT.dim).setOrigin(0.5).setVisible(false);
    this.add(this.empty);
    this.createBtn = new Button(s, 232, 1140, 424, 72, STR.clanCreateMine, onCreate, { fontSize: 22 });
    this.createBtn.label.setY(-12);
    this.add([this.createBtn, txt(s, 232, 1158, STR.clanCreateCost(100), 14, TXT.onGold).setOrigin(0.5)]);
    this.moreBtn = new Button(s, 578, 1140, 244, 72, STR.clanMore, () => {
      this.page += 1;
      this.refresh();
    }, { fontSize: 19, color: COL.card, border: COL.border });
    this.add(this.moreBtn);
  }
  clanList() {
    const f = this.filters;
    const power = teamPower();
    return CLAN_SEARCH.filter((c) => (!f.slots || c.members < BALANCE.clan.maxMembers) && (!f.open || c.rule === "open") && (!f.power || c.minPower <= power) && (!f.lang || c.lang === "pt"));
  }
  chip(k, x, label, fill, border, color) {
    k.t.setText(label).setColor(color).setX(x + 8);
    k.r.setX(x).setSize(k.t.width + 16, 28).setFillStyle(fill).setStrokeStyle(2, border);
    return x + k.t.width + 24;
  }
  refresh() {
    this.filterBtns.forEach((b) => {
      const on = this.filters[b.filterId];
      b.setLabel(`${on ? "\u2713 " : ""}${STR.clanFilters[b.filterId]}`);
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    const list = this.clanList();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE3));
    if (this.page >= pages) this.page = 0;
    const shown = list.slice(this.page * PER_PAGE3, this.page * PER_PAGE3 + PER_PAGE3);
    const power = teamPower();
    this.empty.setVisible(!shown.length);
    this.moreBtn.setEnabled(pages > 1);
    this.cards.forEach((c, i) => {
      const k = shown[i];
      c.all.forEach((o) => o.setVisible(!!k));
      if (!k) return;
      paintEmblem(c.emb, k.emblem, 72);
      fit(c.name.setText(k.name), 300);
      c.info.setText(STR.clanCardInfo(k.level, k.members, BALANCE.clan.maxMembers, k.active));
      const full = k.members >= BALANCE.clan.maxMembers;
      const weak = k.minPower > power;
      let x = this.chip(c.chips[0], 116, k.league, 3811848, 11041312, TXT.gold);
      x = this.chip(c.chips[1], x, `\u{1F4A5} ${fmtShort(k.damage)}`, 2757640, 9062944, "#ffb070");
      this.chip(
        c.chips[2],
        x,
        k.minPower ? STR.clanRuleMin(fmtShort(k.minPower)) : STR.clanRuleOpen,
        weak ? 2756106 : 1058318,
        weak ? 9058858 : 3832378,
        weak ? "#ff9a8a" : TXT.good
      );
      if (full) {
        c.btn.setLabel(STR.clanFull).setEnabled(false);
        c.btn.onDisabledClick = () => this.scene.toast.show(STR.clanFullMsg, 1600);
      } else if (weak) {
        c.btn.setLabel(k.rule === "open" ? STR.clanJoin : STR.clanAskJoin).setEnabled(false);
        c.btn.onDisabledClick = () => this.scene.toast.show(STR.clanWeakMsg(fmtShort(k.minPower)), 2e3);
      } else {
        c.btn.setLabel(k.rule === "open" ? STR.clanJoin : STR.clanAskJoin).setEnabled(true);
        if (k.rule === "open") c.btn.setColors(COL.btn, COL.btnBorder);
        else c.btn.setColors(COL.royal, COL.royalBorder);
      }
    });
  }
};

// src/ui/ClanCreate.js
var W11 = BALANCE.screen.width;
var GX = 26;
var GY = 306;
var CELL3 = 54;
var GAP2 = 2;
var STEP = CELL3 + GAP2;
var TOOLS = ["brush", "fill", "eraser", "mirror", "undo", "clear"];
var TOOL_ICON = { brush: "\u270E", fill: "\u{1FAA3}", eraser: "\u232B", mirror: "\u21CB", undo: "\u21B6", clear: "\u{1F5D1}" };
var POWER_STEPS = [0, 1e4, 2e4, 5e4, 1e5, 25e4, 5e5, 1e6, 2e6, 5e6];
var LANGS = ["pt", "en", "es"];
var STARTER = EMBLEM_MODELS[1].pattern.replace(/0/g, "d");
var ClanCreate = class extends Phaser.GameObjects.Container {
  constructor(scene, { soon }) {
    super(scene, 0, 0);
    const s = scene;
    this.soon = soon;
    const d = economy.clanDraft;
    this.draft = {
      name: d?.name || STR.clanNameDefault,
      emblem: d?.emblem || STARTER,
      rule: d?.rule || "approval",
      minPower: d?.minPower ?? 5e4,
      lang: d?.lang || "pt"
    };
    this.tool = "brush";
    this.mirror = false;
    this.color = 10;
    this.undo = [];
    this.add(card(s, 20, 92, W11 - 40, 44, COL.gold, 2759176));
    this.add(txt(s, W11 / 2, 114, STR.clanNoticeCreate, 15, TXT.gold).setOrigin(0.5));
    this.add(card(s, 20, 146, W11 - 40, 118, COL.gold));
    this.pvBig = drawEmblem(s, 80, 205, 92, EMPTY_EMBLEM);
    this.add(txt(s, 146, 166, STR.clanNameLabel, 14, TXT.dim).setOrigin(0, 0.5));
    const nameBox = s.add.rectangle(146, 178, 420, 50, 787988).setOrigin(0).setStrokeStyle(2, 8016920);
    nameBox.setInteractive({ useHandCursor: true }).on("pointerup", () => this.askName());
    this.nameText = txt(s, 160, 203, "", 20, TXT.main, true).setOrigin(0, 0.5);
    this.nameCount = txt(s, 554, 203, "", 13, TXT.dim).setOrigin(1, 0.5);
    this.add([this.pvBig, nameBox, this.nameText, this.nameCount]);
    this.add(txt(s, 146, 243, STR.clanSeenRanking, 14, TXT.dim).setOrigin(0, 0.5));
    this.pvSmall = drawEmblem(s, 352, 243, 30, EMPTY_EMBLEM);
    this.pvSmallName = txt(s, 374, 243, "", 16, TXT.main, true).setOrigin(0, 0.5);
    this.add([this.pvSmall, this.pvSmallName]);
    this.add(txt(s, 630, 162, STR.clanSeenField, 12, TXT.dim).setOrigin(0.5));
    this.add(s.add.circle(630, 210, 32, 1182238, 0.85).setStrokeStyle(2, 13145642));
    this.pvField = drawEmblem(s, 630, 210, 40, EMPTY_EMBLEM);
    this.add(this.pvField);
    this.add(txt(s, 24, 286, STR.clanEmblemTitle, 19, TXT.gold, true).setOrigin(0, 0.5));
    const side = 8 * STEP - GAP2;
    this.add(s.add.rectangle(GX - 8, GY - 8, side + 16, side + 16, 656914).setOrigin(0).setStrokeStyle(3, 13145642));
    this.cells = Array.from({ length: 64 }, (_, i) => {
      const r = s.add.rectangle(GX + i % 8 * STEP, GY + Math.floor(i / 8) * STEP, CELL3, CELL3, 0).setOrigin(0);
      this.add(r);
      return r;
    });
    this.cursor = s.add.rectangle(0, 0, CELL3 + 6, CELL3 + 6).setOrigin(0).setStrokeStyle(3, 16777215).setVisible(false);
    this.add(this.cursor);
    const zone = s.add.rectangle(GX, GY, side, side, 0, 0).setOrigin(0).setInteractive({ useHandCursor: true });
    zone.on("pointerdown", (p, x, y) => this.strokeStart(x, y));
    zone.on("pointermove", (p, x, y) => {
      if (p.isDown && this.painting) this.strokeAt(x, y);
    });
    zone.on("pointerup", () => this.strokeEnd());
    zone.on("pointerout", () => this.strokeEnd());
    this.add(zone);
    this.toolBtns = TOOLS.map((t, k) => {
      const b = new Button(s, 603, GY - 6 + 29 + k * 75, 194, 58, `${TOOL_ICON[t]}  ${STR.clanTools[t]}`, () => this.useTool(t), {
        fontSize: 18,
        color: COL.card,
        border: COL.border
      });
      b.tool = t;
      this.add(b);
      return b;
    });
    const py = GY + 8 * STEP + 22;
    this.add(s.add.rectangle(20, py, 96, 100, COL.slot).setOrigin(0).setStrokeStyle(2, 8016920));
    this.curSwatch = s.add.rectangle(68, py + 40, 60, 60, 0).setStrokeStyle(3, 16777215);
    this.curX = txt(s, 68, py + 40, "\u2715", 30, "#ff6a5a", true).setOrigin(0.5);
    this.add([this.curSwatch, this.curX, txt(s, 68, py + 86, STR.clanCurrentColor, 12, TXT.dim).setOrigin(0.5)]);
    this.swatches = EMBLEM_COLORS.map((c, k) => {
      const x = 136 + k % 8 * 58 + 22, y = py + 2 + Math.floor(k / 8) * 54 + 22;
      const r = s.add.rectangle(x, y, 44, 44, c ?? 2759230).setStrokeStyle(2, 5914648);
      r.setInteractive({ useHandCursor: true }).on("pointerup", () => this.pickColor(k));
      this.add(r);
      if (c === null) this.add(txt(s, x, y, "\u2715", 24, "#ff6a5a", true).setOrigin(0.5));
      return r;
    });
    this.add(txt(s, 610, py + 4, STR.clanEmptyColor, 12, TXT.dim));
    const my = py + 112;
    this.add(txt(s, 24, my + 12, STR.clanModels, 19, TXT.gold, true).setOrigin(0, 0.5));
    EMBLEM_MODELS.forEach((m, k) => {
      const x = 20 + k * 80 + 33, y = my + 30 + 33;
      const box = s.add.rectangle(x, y, 66, 66, 3811920).setStrokeStyle(2, 5914648);
      box.setInteractive({ useHandCursor: true }).on("pointerup", () => this.applyModel(m.pattern));
      this.add([box, drawEmblem(s, x, y, 50, m.pattern, false), txt(s, x, y + 46, m.name, 12, TXT.dim).setOrigin(0.5)]);
    });
    const ry = my + 136;
    this.ruleBtns = ["open", "approval", "invite"].map((r, k) => {
      const b = new Button(s, 20 + 113 + k * 227, ry + 25, 224, 50, STR.clanRules[r], () => {
        this.draft.rule = r;
        this.changed();
      }, {
        fontSize: 17,
        color: COL.card,
        border: COL.border
      });
      b.rule = r;
      this.add(b);
      return b;
    });
    const pyy = ry + 86;
    this.add(txt(s, 20, pyy, STR.clanMinPower, 16, TXT.main, true).setOrigin(0, 0.5));
    this.add(new Button(s, 150, pyy, 44, 44, "\u2212", () => this.stepPower(-1), { fontSize: 24, color: COL.card, border: COL.border }));
    this.powerText = txt(s, 205, pyy, "", 20, TXT.gold, true).setOrigin(0.5);
    this.add(this.powerText);
    this.add(new Button(s, 260, pyy, 44, 44, "+", () => this.stepPower(1), { fontSize: 24, color: COL.card, border: COL.border }));
    this.add(txt(s, 470, pyy, STR.clanLang, 15, TXT.dim).setOrigin(1, 0.5));
    this.langBtn = new Button(s, 595, pyy, 210, 46, "", () => {
      this.draft.lang = LANGS[(LANGS.indexOf(this.draft.lang) + 1) % LANGS.length];
      this.changed();
    }, { fontSize: 17, color: COL.card, border: COL.border });
    this.add(this.langBtn);
    this.createBtn = new Button(s, W11 / 2, ry + 151, W11 - 40, 70, STR.clanCreate, () => {
      this.save();
      this.scene.toast.show(STR.clanDraftSaved, 2600);
    }, { fontSize: 24 });
    this.createBtn.label.setY(-12);
    this.add([this.createBtn, txt(s, W11 / 2, ry + 169, STR.clanCreateCost(100), 14, TXT.onGold).setOrigin(0.5)]);
  }
  // ---------- Pintura ----------
  cellFrom(x, y) {
    const c = Math.floor(x / STEP), r = Math.floor(y / STEP);
    if (c < 0 || c > 7 || r < 0 || r > 7) return -1;
    return r * 8 + c;
  }
  setCell(pattern, i, v) {
    return pattern.slice(0, i) + v.toString(16) + pattern.slice(i + 1);
  }
  pushUndo() {
    this.undo.push(this.draft.emblem);
    if (this.undo.length > 40) this.undo.shift();
  }
  strokeStart(x, y) {
    const i = this.cellFrom(x, y);
    if (i < 0) return;
    this.pushUndo();
    if (this.tool === "fill") {
      this.flood(i);
      this.changed();
      return;
    }
    this.painting = true;
    this.strokeAt(x, y);
  }
  strokeAt(x, y) {
    const i = this.cellFrom(x, y);
    if (i < 0) return;
    const v = this.tool === "eraser" ? 0 : this.color;
    let p = this.setCell(this.draft.emblem, i, v);
    if (this.mirror) p = this.setCell(p, Math.floor(i / 8) * 8 + (7 - i % 8), v);
    this.cursor.setPosition(GX + i % 8 * STEP - 3, GY + Math.floor(i / 8) * STEP - 3).setVisible(true);
    if (p !== this.draft.emblem) {
      this.draft.emblem = p;
      this.changed(false);
    }
  }
  strokeEnd() {
    if (!this.painting) return;
    this.painting = false;
    this.cursor.setVisible(false);
    if (this.undo[this.undo.length - 1] === this.draft.emblem) this.undo.pop();
    this.saveSoon();
  }
  // Balde: pinta a área da mesma cor ligada ao quadrado tocado (e o espelho dela, se ligado).
  flood(start) {
    const v = this.tool === "fill" ? this.color : 0;
    let p = this.draft.emblem;
    const fillFrom = (st) => {
      const from = cellAt(p, st);
      if (from === v) return;
      const stack = [st], seen = /* @__PURE__ */ new Set();
      while (stack.length) {
        const i = stack.pop();
        if (seen.has(i) || cellAt(p, i) !== from) continue;
        seen.add(i);
        p = this.setCell(p, i, v);
        const r = Math.floor(i / 8), c = i % 8;
        if (c > 0) stack.push(i - 1);
        if (c < 7) stack.push(i + 1);
        if (r > 0) stack.push(i - 8);
        if (r < 7) stack.push(i + 8);
      }
    };
    fillFrom(start);
    if (this.mirror) fillFrom(Math.floor(start / 8) * 8 + (7 - start % 8));
    this.draft.emblem = p;
  }
  useTool(t) {
    if (t === "mirror") {
      this.mirror = !this.mirror;
      this.refresh();
      return;
    }
    if (t === "undo") {
      if (!this.undo.length) return;
      this.draft.emblem = this.undo.pop();
      this.changed();
      return;
    }
    if (t === "clear") {
      this.pushUndo();
      this.draft.emblem = EMPTY_EMBLEM;
      this.changed();
      return;
    }
    this.tool = t;
    this.refresh();
  }
  pickColor(k) {
    Sfx.play("click");
    this.color = k;
    if (k === 0) this.tool = "eraser";
    else if (this.tool === "eraser") this.tool = "brush";
    this.refresh();
  }
  applyModel(pattern) {
    Sfx.play("click");
    this.pushUndo();
    this.draft.emblem = pattern;
    this.changed();
  }
  stepPower(dir) {
    const i = POWER_STEPS.findIndex((v) => v >= this.draft.minPower);
    const k = Math.max(0, Math.min(POWER_STEPS.length - 1, (i < 0 ? POWER_STEPS.length - 1 : i) + dir));
    this.draft.minPower = POWER_STEPS[k];
    this.changed();
  }
  askName() {
    const v = window.prompt(STR.clanNamePrompt, this.draft.name);
    if (typeof v !== "string") return;
    const name = v.replace(/\s+/g, " ").trim().slice(0, 18);
    if (name) {
      this.draft.name = name;
      this.changed();
    }
  }
  // ---------- Estado ----------
  changed(save = true) {
    this.refresh();
    if (save) this.saveSoon();
  }
  saveSoon() {
    economy.clanDraft = { ...this.draft };
  }
  save() {
    this.saveSoon();
    SaveSystem.save(economy);
  }
  refresh() {
    const e = this.draft.emblem;
    this.cells.forEach((r, i) => {
      const c2 = EMBLEM_COLORS[cellAt(e, i)];
      r.setFillStyle(c2 ?? ((i % 8 + Math.floor(i / 8)) % 2 ? 2366006 : 1708584));
    });
    paintEmblem(this.pvBig, e, 92);
    paintEmblem(this.pvSmall, e, 30);
    paintEmblem(this.pvField, e, 40);
    fit(this.nameText.setText(this.draft.name), 370);
    this.nameCount.setText(`${this.draft.name.length}/18`);
    fit(this.pvSmallName.setText(this.draft.name), 180);
    this.toolBtns.forEach((b) => {
      const on = b.tool === this.tool || b.tool === "mirror" && this.mirror;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
      if (b.tool === "mirror") b.setLabel(`${TOOL_ICON.mirror}  ${STR.clanTools.mirror}${this.mirror ? " \u2713" : ""}`);
    });
    const c = EMBLEM_COLORS[this.color];
    this.curSwatch.setFillStyle(c ?? 2759230);
    this.curX.setVisible(c === null);
    this.swatches.forEach((r, k) => r.setStrokeStyle(k === this.color ? 4 : 2, k === this.color ? 16767082 : 5914648));
    this.ruleBtns.forEach((b) => {
      const on = b.rule === this.draft.rule;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    this.powerText.setText(this.draft.minPower ? fmtShort(this.draft.minPower) : "0");
    this.langBtn.setLabel(STR.clanLangs[this.draft.lang]);
  }
};

// src/ui/ClanPanel.js
var W12 = BALANCE.screen.width;
var VIEW_Y = 392;
function weekLeft() {
  const tz = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
  const next = ((economy.weekIndex() + 1) * 7 - 3) * 864e5 + tz;
  const ms = Math.max(0, next - Date.now());
  const d = Math.floor(ms / 864e5);
  const h = Math.floor(ms % 864e5 / 36e5);
  return d > 0 ? `${d} d ${h} h` : `${h} h ${Math.floor(ms % 36e5 / 6e4)} min`;
}
var ClanPanel = class extends Panel {
  constructor(scene, { onClose }) {
    super(scene, STR.clanTitle, () => this.page === "create" ? this.setPage("search") : onClose());
    const s = scene;
    this.view = "colossus";
    this.soon = () => {
      Sfx.play("click");
      s.toast.show(STR.clanSoon, 2200);
    };
    this.pc = s.add.container(0, 0);
    this.add(this.pc);
    this.search = new ClanSearch(s, {
      soon: this.soon,
      onAccept: () => {
        this.setPage("clan");
        s.toast.show(STR.clanPreviewInside, 2400);
      },
      onCreate: () => this.setPage("create")
    });
    this.create = new ClanCreate(s, { soon: this.soon });
    this.add([this.search, this.create]);
    this.page = "search";
    this.leaveModal = new ClanLeaveModal(s, () => {
      this.setPage("search");
      s.toast.show(STR.clanLeftPreview, 2400);
    });
    this.buildHeader(s);
    const ids = ["colossus", "members", "ranking", "requests"];
    this.tabBtns = ids.map((id, i) => {
      const b = new Button(s, 105 + i * 170, 352, 162, 56, STR.clanTabs[i], () => {
        this.view = id;
        this.refresh();
      }, {
        fontSize: 21,
        color: COL.card,
        border: COL.border
      });
      b.viewId = id;
      this.pc.add(b);
      return b;
    });
    this.views = Object.fromEntries(ids.map((id) => [id, s.add.container(0, 0)]));
    this.pc.add(Object.values(this.views));
    this.buildColossus(s);
    this.buildMembers(s);
    this.buildRanking(s);
    this.buildRequests(s);
    this.onOpen = () => this.refresh();
  }
  avatar(s, x, y, hero, scale = 2.4) {
    const img = s.add.sprite(x, y, "hero0_down_0").setScale(scale);
    img.heroData = hero;
    return img;
  }
  // ---------- Cabeçalho: emblema, nome, liga e bônus ----------
  buildHeader(s) {
    const C = CLAN_PREVIEW;
    const y = 92;
    this.pc.add(card(s, 20, y, W12 - 40, 160));
    this.pc.add(drawEmblem(s, 76, y + 76, 96, C.emblem));
    this.pc.add(txt(s, 136, y + 34, C.name, 28, TXT.main, true).setOrigin(0, 0.5));
    this.pc.add(txt(s, 136, y + 70, STR.clanInfo(C.level, C.memberCount, BALANCE.clan.maxMembers, C.members[0].name), 17, TXT.dim).setOrigin(0, 0.5));
    const chip = (x, label, fill, border, color) => {
      const t = txt(s, x + 12, y + 114, label, 16, color, true).setOrigin(0, 0.5);
      const bg = s.add.rectangle(x, y + 114, t.width + 24, 34, fill).setOrigin(0, 0.5).setStrokeStyle(2, border);
      this.pc.add([bg, t]);
      return x + t.width + 34;
    };
    const nx = chip(136, STR.clanLeague(C.league, C.leaguePos, C.leagueSize), 3811848, 15251530, TXT.gold);
    chip(nx, STR.clanBonus(C.goldBonusPct), 928314, 4894944, "#9fe8ff");
    this.pc.add(card(s, 20, 262, W12 - 40, 50, COL.gold, 2759176));
    this.pc.add(txt(s, W12 / 2, 287, STR.clanNotice, 16, TXT.gold).setOrigin(0.5).setWordWrapWidth(W12 - 80).setAlign("center"));
  }
  // ---------- Colosso do clã ----------
  buildColossus(s) {
    const v = this.views.colossus;
    const y = VIEW_Y;
    v.add(card(s, 20, y, W12 - 40, 360, COL.gold));
    v.add(s.add.rectangle(36, y + 14, 200, 200, 1182238).setOrigin(0).setStrokeStyle(2, 5911560));
    const glow = s.add.circle(136, y + 130, 80, 16734760, 0.22);
    v.add(glow);
    s.tweens.add({ targets: glow, alpha: 0.08, scale: 1.15, duration: 1400, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    this.boss = s.add.image(136, y + 118, "boss_w0");
    this.boss.setScale(160 / this.boss.width);
    v.add(this.boss);
    this.cName = txt(s, 254, y + 30, "", 26, "#ffb070").setOrigin(0, 0.5);
    this.cName.setFontFamily(TITLE_FONT).setStroke("#3a1404", 5);
    this.cTip = txt(s, 254, y + 70, "", 15, TXT.dim).setOrigin(0, 0.5).setWordWrapWidth(410);
    v.add([this.cName, this.cTip]);
    v.add(txt(s, 254, y + 110, STR.clanWeekDamage, 16, TXT.dim).setOrigin(0, 0.5));
    this.cDmg = txt(s, 254, y + 144, "", 32, TXT.gold, true).setOrigin(0, 0.5);
    v.add(this.cDmg);
    this.cEnds = txt(s, 254, y + 192, "", 16, TXT.main, true).setOrigin(0, 0.5);
    this.cAtt = txt(s, 0, y + 192, "", 16, TXT.main, true).setOrigin(0, 0.5);
    this.cEndsBg = s.add.rectangle(244, y + 192, 10, 34, COL.slot).setOrigin(0, 0.5).setStrokeStyle(2, 8016920);
    this.cAttBg = s.add.rectangle(0, y + 192, 10, 34, COL.slot).setOrigin(0, 0.5).setStrokeStyle(2, 8016920);
    v.add([this.cEndsBg, this.cAttBg, this.cEnds, this.cAtt]);
    const BX = 60, BW = 600, by = y + 262;
    this.trail = new ProgressBar(s, BX, by, BW, 22, 14708794);
    v.add(this.trail);
    this.chests = BALANCE.clan.milestones.map((m, i) => {
      const x = BX + BW / (BALANCE.clan.milestones.length - 1) * i;
      const ring = s.add.circle(x, by, 23, 1707308).setStrokeStyle(3, 9069600);
      const icon = s.add.image(x, by, "ui_chest").setScale(1.3);
      const ok = s.add.circle(x + 17, by + 17, 10, 3840570).setStrokeStyle(2, 1182238);
      const okT = txt(s, x + 17, by + 16, "\u2713", 13, "#ffffff", true).setOrigin(0.5);
      const lbl = txt(s, x, by + 40, fmt(m), 13, TXT.dim).setOrigin(0.5);
      v.add([ring, icon, ok, okT, lbl]);
      ring.setInteractive({ useHandCursor: true }).on("pointerup", this.soon);
      return { ring, icon, ok, okT, lbl, x };
    });
    this.cNext = txt(s, W12 / 2, y + 334, "", 15, TXT.good).setOrigin(0.5);
    v.add(this.cNext);
    const py = y + 372;
    v.add(card(s, 20, py, W12 - 40, 104));
    v.add(txt(s, 40, py + 22, STR.clanYourBest, 15, TXT.dim).setOrigin(0, 0.5));
    this.myDmg = txt(s, 40, py + 52, "", 26, "#ffb070", true).setOrigin(0, 0.5);
    this.myRank = txt(s, 0, py + 56, "", 16, TXT.dim).setOrigin(0, 0.5);
    v.add([this.myDmg, this.myRank]);
    v.add(txt(s, 40, py + 84, STR.clanTriesToday, 14, TXT.dim).setOrigin(0, 0.5));
    this.myTries = [0, 1, 2].map((i) => s.add.circle(168 + i * 16, py + 84, 6, 16747072).setStrokeStyle(1, 3807748));
    v.add(this.myTries);
    this.attackBtn = new Button(s, 500, py + 52, 330, 70, STR.clanAttack, this.soon, { fontSize: 23 });
    this.attackSub = txt(s, 500, py + 72, "", 14, TXT.onGold).setOrigin(0.5);
    v.add([this.attackBtn, this.attackSub]);
    const ty = py + 120;
    v.add(txt(s, 24, ty, STR.clanTopTitle, 19, TXT.gold, true).setOrigin(0, 0.5));
    v.add(txt(s, W12 - 24, ty, STR.clanTopTries, 14, TXT.dim).setOrigin(1, 0.5));
    this.topRows = [0, 1, 2, 3].map((i) => {
      const ry = ty + 40 + i * 54;
      const bg = s.add.rectangle(20, ry, W12 - 40, 50, 16777215, i % 2 ? 0 : 0.03).setOrigin(0, 0.5);
      const rk = txt(s, 46, ry, "", 19, TXT.dim, true).setOrigin(0.5);
      const av = this.avatar(s, 90, ry, null, 2.2);
      const nm = txt(s, 120, ry - 9, "", 18, TXT.main, true).setOrigin(0, 0.5);
      const role = txt(s, 120, ry + 13, "", 12, TXT.dim).setOrigin(0, 0.5);
      const bar = new ProgressBar(s, 290, ry, 230, 14, 14708794);
      const dv = txt(s, 610, ry, "", 17, "#ffb070", true).setOrigin(1, 0.5);
      const dots = [0, 1, 2].map((k) => s.add.circle(632 + k * 16, ry, 6, 16747072).setStrokeStyle(1, 3807748));
      v.add([bg, rk, av, nm, role, bar, dv, ...dots]);
      return { bg, rk, av, nm, role, bar, dv, dots };
    });
    const hy = ty + 40 + 4 * 54 + 4;
    v.add(card(s, 20, hy, W12 - 40, 84));
    const r = CLAN_PREVIEW.requests[0];
    v.add(this.avatar(s, 60, hy + 42, r.hero, 2.2));
    v.add(txt(s, 96, hy + 26, STR.clanAsked(r.name), 18, TXT.main, true).setOrigin(0, 0.5));
    v.add(txt(s, 96, hy + 56, STR.clanAskWhat(r.hours, CLAN_PREVIEW.helpsToday, BALANCE.clan.helpsPerDay, BALANCE.clan.helpCrystals), 14, TXT.dim).setOrigin(0, 0.5));
    v.add(new Button(s, 594, hy + 42, 196, 54, STR.clanHelp(BALANCE.clan.helpMinutes), this.soon, { fontSize: 17, color: 3840736, border: 932454 }));
  }
  // Jogador + membros de exemplo, do maior dano para o menor.
  roster() {
    const mine = economy.stats.colossusWeek === economy.weekIndex() ? economy.stats.colossusWeekBest : 0;
    const best = [...economy.heroes].sort((a, b) => statsOf(b).power - statsOf(a).power)[0];
    const tries = Math.min(3, economy.daily.colossusTries || 0);
    const me = { name: STR.clanYou, role: "member", damage: mine, tries, hero: best, me: true };
    return [...CLAN_PREVIEW.members, me].sort((a, b) => b.damage - a.damage);
  }
  refreshColossus() {
    const col = COLOSSI[economy.colossusVariant()];
    if (this.scene.textures.exists(`boss_w${col.world}`)) {
      this.boss.setTexture(`boss_w${col.world}`);
      this.boss.setScale(160 / this.boss.width);
    }
    this.cName.setText(col.name);
    this.cTip.setText(col.tip);
    const list = this.roster();
    const me = list.find((m) => m.me);
    const total = CLAN_PREVIEW.weekDamage + me.damage;
    const M3 = BALANCE.clan.milestones;
    this.cDmg.setText(`${fmt(total)} / ${fmt(M3[M3.length - 1])}`);
    this.cEnds.setText(STR.clanEnds(weekLeft()));
    this.cEndsBg.setSize(this.cEnds.width + 20, 34);
    this.cEnds.setX(254);
    const ax = 254 + this.cEnds.width + 30;
    this.cAttBg.setX(ax - 10);
    this.cAtt.setText(STR.clanAttacked(CLAN_PREVIEW.attackedToday)).setX(ax);
    this.cAttBg.setSize(this.cAtt.width + 20, 34);
    const seg = 1 / (M3.length - 1);
    let p = 0;
    for (let i = 0; i < M3.length; i++) {
      if (total >= M3[i]) {
        p = i * seg;
        continue;
      }
      const lo = i ? M3[i - 1] : 0;
      p = i ? (i - 1) * seg + (total - lo) / (M3[i] - lo) * seg : 0;
      break;
    }
    this.trail.setValue(Math.min(1, p));
    const next = M3.findIndex((m) => total < m);
    this.chests.forEach((c, i) => {
      const done = total >= M3[i];
      c.ring.setStrokeStyle(3, done ? 7328619 : i === next ? 16767082 : 9069600).setFillStyle(done ? 1980962 : 1707308);
      c.icon.setAlpha(done || i === next ? 1 : 0.45);
      c.ok.setVisible(done);
      c.okT.setVisible(done);
      c.lbl.setColor(i === next ? TXT.gold : TXT.dim);
    });
    this.cNext.setText(next < 0 ? STR.clanAllChests : STR.clanNextChest(fmt(M3[next] - total), CLAN_PREVIEW.chestReward[next]));
    this.myDmg.setText(fmt(me.damage));
    this.myRank.setText(`\xB7 ${STR.clanYourRank(list.indexOf(me) + 1)}`).setX(48 + this.myDmg.width);
    const left = Math.max(0, BALANCE.colossus.attemptsPerDay - (economy.daily.colossusTries || 0));
    this.myTries.forEach((d, i) => d.setFillStyle(i < me.tries ? 16747072 : 2759226).setStrokeStyle(1, i < me.tries ? 3807748 : 4864602));
    this.attackBtn.label.setY(-12);
    this.attackSub.setText(STR.clanTriesLeft(left, BALANCE.colossus.attemptsPerDay));
    const myPos = list.indexOf(me);
    const show = myPos < 4 ? list.slice(0, 4) : [...list.slice(0, 3), me];
    const top = list[0].damage || 1;
    this.topRows.forEach((r, i) => {
      const m = show[i];
      const pos = list.indexOf(m) + 1;
      r.rk.setText(String(pos)).setColor(pos === 1 ? "#ffd86a" : pos === 2 ? "#d8e0f0" : pos === 3 ? "#e0985a" : TXT.dim);
      r.bg.setFillStyle(m.me ? 16767082 : 16777215, m.me ? 0.12 : i % 2 ? 0 : 0.03).setStrokeStyle(m.me ? 2 : 0, 13145642);
      if (m.hero) setHeroPortrait(r.av.setVisible(true), m.hero);
      else r.av.setVisible(false);
      fit(r.nm.setText(m.name), 165);
      r.role.setText(STR.clanRoles[m.role]);
      r.bar.setValue(m.damage / top);
      r.dv.setText(fmt(m.damage));
      r.dots.forEach((d, k) => d.setFillStyle(k < m.tries ? 16747072 : 2759226).setStrokeStyle(1, k < m.tries ? 3807748 : 4864602));
    });
  }
  // ---------- Membros ----------
  buildMembers(s) {
    const v = this.views.members;
    this.memberRows = Array.from({ length: 10 }, (_, i) => {
      const y = VIEW_Y + 30 + i * 70;
      const bg = s.add.rectangle(20, y, W12 - 40, 64, 16777215, i % 2 ? 0 : 0.04).setOrigin(0, 0.5);
      const av = this.avatar(s, 60, y, null, 2.4);
      const nm = txt(s, 100, y - 13, "", 20, TXT.main, true).setOrigin(0, 0.5);
      const role = txt(s, 0, y - 12, "", 13, TXT.gold).setOrigin(0, 0.5);
      const line = txt(s, 100, y + 15, "", 14, TXT.dim).setOrigin(0, 0.5);
      const dv = txt(s, W12 - 36, y - 8, "", 18, "#ffb070", true).setOrigin(1, 0.5);
      const dl = txt(s, W12 - 36, y + 15, "Colosso", 12, TXT.dim).setOrigin(1, 0.5);
      v.add([bg, av, nm, role, line, dv, dl]);
      return { bg, av, nm, role, line, dv };
    });
    const by = VIEW_Y + 30 + 10 * 70 + 30;
    v.add(new Button(s, W12 / 2 - 170, by, 320, 60, STR.clanInvite, this.soon, { fontSize: 20 }));
    v.add(new Button(s, W12 / 2 + 170, by, 320, 60, STR.clanLeave, () => this.leaveModal.show(), { fontSize: 20, color: COL.danger, border: COL.dangerBorder }));
  }
  refreshMembers() {
    const list = this.roster();
    this.memberRows.forEach((r, i) => {
      const m = list[i];
      Object.values(r).forEach((o) => o.setVisible?.(!!m));
      if (!m) return;
      r.bg.setFillStyle(m.me ? 16767082 : 16777215, m.me ? 0.12 : i % 2 ? 0 : 0.04);
      if (m.hero) setHeroPortrait(r.av, m.hero);
      else r.av.setVisible(false);
      fit(r.nm.setText(m.name), 260);
      r.role.setText(STR.clanRoles[m.role]).setX(108 + r.nm.displayWidth);
      r.line.setText(m.me ? STR.clanMemberLine(economy.heroes.reduce((a, h) => Math.max(a, h.level), 0), fmt(teamPower()), "online") : STR.clanMemberLine(m.level, m.power, m.seen));
      r.line.setColor(m.me || m.seen === "online" ? TXT.good : TXT.dim);
      r.dv.setText(fmt(m.damage));
    });
  }
  // ---------- Ranking da liga ----------
  buildRanking(s) {
    const v = this.views.ranking;
    this.rankTitle = txt(s, 24, VIEW_Y + 10, "", 18, TXT.gold, true).setOrigin(0, 0.5);
    v.add(this.rankTitle);
    this.rankRows = Array.from({ length: 12 }, (_, i) => {
      const y = VIEW_Y + 56 + i * 60;
      const bg = s.add.rectangle(20, y, W12 - 40, 56, 16777215, i % 2 ? 0 : 0.04).setOrigin(0, 0.5);
      const rk = txt(s, 48, y, "", 20, TXT.dim, true).setOrigin(0.5);
      const sh = s.add.container(100, y);
      const nm = txt(s, 136, y - 10, "", 19, TXT.main, true).setOrigin(0, 0.5);
      const line = txt(s, 136, y + 14, "", 13, TXT.dim).setOrigin(0, 0.5);
      const dv = txt(s, W12 - 36, y, "", 18, "#ffb070", true).setOrigin(1, 0.5);
      v.add([bg, rk, sh, nm, line, dv]);
      return { bg, rk, sh, nm, line, dv };
    });
    v.add(txt(s, W12 / 2, VIEW_Y + 56 + 12 * 60, STR.clanRankFoot, 15, TXT.dim).setOrigin(0.5));
  }
  refreshRanking() {
    const C = CLAN_PREVIEW;
    const me = this.roster().find((m) => m.me);
    this.rankTitle.setText(STR.clanRankTitle(C.league, weekLeft()));
    const rows = [
      ...C.ranking.map(([name, n, dmg, emblem]) => ({ name, n, dmg, emblem })),
      { name: C.name, n: C.memberCount, dmg: C.weekDamage + me.damage, emblem: C.emblem, mine: true }
    ].sort((a, b) => b.dmg - a.dmg);
    this.rankRows.forEach((r, i) => {
      const c = rows[i];
      Object.values(r).forEach((o) => o.setVisible(!!c));
      if (!c) return;
      r.rk.setText(String(i + 1)).setColor(i === 0 ? "#ffd86a" : i === 1 ? "#d8e0f0" : i === 2 ? "#e0985a" : TXT.dim);
      r.bg.setFillStyle(c.mine ? 16767082 : 16777215, c.mine ? 0.12 : i % 2 ? 0 : 0.04);
      r.sh.removeAll(true);
      r.sh.add(drawEmblem(this.scene, 0, 0, 40, c.emblem));
      fit(r.nm.setText(c.name), 300);
      r.line.setText(STR.clanRankLine(c.n));
      r.dv.setText(fmt(c.dmg));
    });
  }
  // ---------- Pedidos de ajuda ----------
  buildRequests(s) {
    const v = this.views.requests;
    const C = CLAN_PREVIEW;
    v.add(txt(s, 24, VIEW_Y + 10, STR.clanHelpsToday(C.helpsToday, BALANCE.clan.helpsPerDay, BALANCE.clan.helpCrystals), 17, TXT.gold, true).setOrigin(0, 0.5));
    C.requests.forEach((r, i) => {
      const y = VIEW_Y + 40 + i * 100;
      v.add(card(s, 20, y, W12 - 40, 90));
      const av = this.avatar(s, 62, y + 45, r.hero, 2.4);
      av.heroData = r.hero;
      v.add(av);
      v.add(txt(s, 100, y + 28, STR.clanAsked(r.name), 19, TXT.main, true).setOrigin(0, 0.5));
      v.add(txt(s, 100, y + 60, STR.clanAskShort(r.hours, BALANCE.clan.helpCrystals), 14, TXT.dim).setOrigin(0, 0.5));
      v.add(new Button(s, 594, y + 45, 196, 56, STR.clanHelp(BALANCE.clan.helpMinutes), this.soon, { fontSize: 17, color: 3840736, border: 932454 }));
    });
    const by = VIEW_Y + 40 + C.requests.length * 100 + 50;
    v.add(new Button(s, W12 / 2, by, W12 - 120, 66, STR.clanAskHelp, this.soon, { fontSize: 21 }));
  }
  setPage(p) {
    this.page = p;
    this.refresh();
  }
  refresh() {
    const p = this.page;
    this.pc.setVisible(p === "clan");
    this.search.setVisible(p === "search");
    this.create.setVisible(p === "create");
    this.titleText.setText(p === "create" ? STR.clanCreateTitle : STR.clanTitle);
    this.closeBtn.setLabel(p === "create" ? STR.clanBack : STR.close);
    if (p === "search") {
      this.search.refresh();
      return;
    }
    if (p === "create") {
      this.create.refresh();
      return;
    }
    for (const [id, c] of Object.entries(this.views)) c.setVisible(id === this.view);
    this.tabBtns.forEach((b) => {
      const on = b.viewId === this.view;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    Object.values(this.views).forEach((v) => v.each((o) => {
      if (o.heroData) setHeroPortrait(o, o.heroData);
    }));
    if (this.view === "colossus") this.refreshColossus();
    else if (this.view === "members") this.refreshMembers();
    else if (this.view === "ranking") this.refreshRanking();
  }
};
var ClanLeaveModal = class extends Modal {
  constructor(scene, onLeave) {
    super(scene, 360);
    const s = scene;
    const C = CLAN_PREVIEW;
    const panel = frame(s, 60, 400, W12 - 120, 470, COL.panel).setOrigin(0).setStrokeStyle(4, COL.gold);
    panel.setInteractive();
    const title = txt(s, W12 / 2, 450, STR.clanLeaveTitle, 34, TXT.gold).setOrigin(0.5);
    const emb = drawEmblem(s, W12 / 2 - 110, 510, 52, C.emblem);
    const name = txt(s, W12 / 2 - 74, 510, C.name, 24, TXT.main, true).setOrigin(0, 0.5);
    const lines = txt(s, 96, 552, STR.clanLeaveLines(BALANCE.clan.rejoinHours).join("\n"), 17, TXT.dim).setWordWrapWidth(W12 - 192).setLineSpacing(10);
    const stay = new Button(s, W12 / 2 - 140, 806, 240, 66, STR.clanStay, () => this.close(), { fontSize: 22 });
    const leave = new Button(s, W12 / 2 + 140, 806, 240, 66, STR.clanLeaveConfirm, () => {
      this.close();
      onLeave();
    }, {
      fontSize: 21,
      color: COL.danger,
      border: COL.dangerBorder
    });
    this.add([panel, title, emb, name, lines, stay, leave]);
    this.backdrop.on("pointerup", () => this.close());
  }
  show() {
    this.open();
  }
};

// src/ui/MorePanel.js
var W13 = BALANCE.screen.width;
var COLS2 = 3;
var TW = 212;
var TH = 196;
var GAP3 = 12;
var TOP2 = 100;
var MorePanel = class extends Panel {
  // tiles: [{ id, icon | draw(scene, x, y), label, sub(): string, dot(): bool, onTap(), soon }]
  constructor(scene, { onClose, tiles, top = TOP2 }) {
    super(scene, STR.moreTitle, onClose);
    const s = scene;
    this.tiles = tiles.map((t, i) => {
      const x = 20 + i % COLS2 * (TW + GAP3), y = top + Math.floor(i / COLS2) * (TH + GAP3);
      const bg = card(s, x, y, TW, TH, t.soon ? COL.border : COL.gold, t.soon ? 1970736 : COL.card);
      const cx = x + TW / 2;
      const glow = s.add.circle(cx, y + 74, 46, t.soon ? 3811920 : 5910154, t.soon ? 0.35 : 0.45);
      const icon = t.draw ? t.draw(s, cx, y + 74) : s.add.image(cx, y + 74, t.icon).setDisplaySize(t.size ?? 80, t.size ?? 80);
      if (t.soon) icon.setAlpha(0.45);
      const label = fit(txt(s, cx, y + 140, t.label, 21, t.soon ? TXT.dim : TXT.main, true).setOrigin(0.5), TW - 20);
      const sub = txt(s, cx, y + 168, "", 14, t.soon ? TXT.gold : TXT.dim).setOrigin(0.5);
      const dot = s.add.circle(x + TW - 22, y + 22, 11, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
      bg.setInteractive({ useHandCursor: true });
      bg.on("pointerdown", () => this.press(parts, 0.95));
      bg.on("pointerout", () => this.press(parts, 1));
      bg.on("pointerup", () => {
        this.press(parts, 1);
        Sfx.play("click");
        if (t.soon) {
          s.toast.show(STR.moreSoon, 2e3);
          return;
        }
        t.onTap();
      });
      const parts = [glow, icon, label, sub];
      this.add([bg, ...parts, dot]);
      return { t, sub, dot };
    });
    this.onOpen = () => this.refresh();
  }
  press(parts, k) {
    parts.forEach((o) => {
      o.baseScale ?? (o.baseScale = o.scale);
      o.setScale(o.baseScale * k);
    });
  }
  refresh() {
    this.tiles.forEach(({ t, sub, dot }) => {
      fit(sub.setText(t.soon ? STR.moreSoonTag : t.sub?.() ?? ""), TW - 16);
      dot.setVisible(!!t.dot?.());
    });
  }
};
function ensureMenuIcon(scene) {
  if (scene.textures.exists("icon_menu")) return;
  const c = scene.textures.createCanvas("icon_menu", 18, 16);
  const g = c.getContext();
  for (const y of [1, 6, 11]) {
    g.fillStyle = "#3a1a04";
    g.fillRect(0, y, 18, 5);
    g.fillStyle = "#e8a830";
    g.fillRect(1, y + 1, 16, 3);
    g.fillStyle = "#ffe08a";
    g.fillRect(1, y + 1, 16, 1);
    g.fillStyle = "#b87818";
    g.fillRect(1, y + 3, 16, 1);
  }
  c.refresh();
}
function drawFullscreenIcon(scene, x, y, k = 1) {
  const g = scene.add.graphics({ x, y });
  g.lineStyle(6 * k, 16767082);
  const a = 24 * k, b = 12 * k;
  g.beginPath();
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    g.moveTo(sx * a, sy * (a - b));
    g.lineTo(sx * a, sy * a);
    g.lineTo(sx * (a - b), sy * a);
  }
  g.strokePath();
  return g;
}

// src/art/bigArt.js
function freeArt(scene, key, img) {
  if (!scene.textures.exists(key)) return;
  if (img && img.texture?.key === key) img.setTexture("__DEFAULT");
  scene.textures.remove(key);
}
function restoreArt(scene, key, url, img, w, h, done) {
  const apply = () => {
    scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.LINEAR);
    if (img && img.texture?.key !== key) img.setTexture(key).setDisplaySize(w, h);
    done?.();
  };
  if (scene.textures.exists(key)) {
    apply();
    return true;
  }
  scene.load.image(key, url);
  scene.load.once(`filecomplete-image-${key}`, apply);
  scene.load.start();
  return false;
}

// src/systems/SkillTree.js
function rankOf(id) {
  return economy.treeRanks[id] || 0;
}
function nodeReachable(id) {
  const n = TREE_BY_ID[id];
  if (!n) return false;
  if (n.req.length === 0) return true;
  return n.req.some((r) => rankOf(r) > 0);
}
function nodeCost(id) {
  const n = TREE_BY_ID[id];
  const r = rankOf(id);
  if (r >= n.max) return null;
  return Math.round(n.cost * Math.pow(n.growth, r));
}
function canBuyNode(id) {
  const c = nodeCost(id);
  return c !== null && nodeReachable(id) && economy.gold >= c;
}
function buyNode(id) {
  if (!canBuyNode(id)) return false;
  economy.spendGold(nodeCost(id));
  economy.treeRanks[id] = rankOf(id) + 1;
  economy.emit("tree");
  economy.emit("roster");
  economy.emit("teams");
  return true;
}

// src/ui/SkillTreePanel.js
var W14 = BALANCE.screen.width;
var L2 = BALANCE.layout;
var VIEW_TOP = 84;
var VIEW_H = 690 + Math.max(0, BALANCE.layout.tabsY - BALANCE.layout.arenaY - 930);
var NODE_R2 = 34;
var BRANCH_COLORS = { e: 15251530, s: 7328619, c: 16738906, start: 16050904 };
var SPACE_KEY = "space_bg";
var SPACE_SIZE = 1250;
var PARALLAX = 0.4;
var TWINKLE_PARALLAX = 0.7;
var branchOf = (id) => id === "start" ? "start" : id[0];
var SkillTreePanel = class extends Panel {
  constructor(scene, { onClose }) {
    super(scene, STR.treeTitle, onClose);
    this.selected = "start";
    this.hint = txt(scene, 24, 76, STR.treeHint, 16, TXT.dim).setOrigin(0, 0.5);
    this.add(this.hint);
    this.dragZone = scene.add.rectangle(0, VIEW_TOP, W14, VIEW_H, 461336, 1).setOrigin(0).setInteractive();
    this.space = scene.add.container(0, 0);
    this.twinkles = scene.add.container(0, 0);
    this.canvas = scene.add.container(0, 0);
    this.lines = scene.add.graphics();
    this.canvas.add(this.lines);
    this.viewFrame = frame(scene, 0, VIEW_TOP - 2, W14, VIEW_H + 4, null).setOrigin(0).setStrokeStyle(4, 13145642);
    this.add([this.dragZone, this.space, this.twinkles, this.canvas, this.viewFrame]);
    this.nodes = TREE2.map((n) => {
      const color = BRANCH_COLORS[branchOf(n.id)];
      const halo = scene.add.circle(n.x, n.y, NODE_R2 + 22, color, 0.16);
      const ring = scene.add.circle(n.x, n.y, NODE_R2 + 7, color, 0).setStrokeStyle(4, color, 1);
      const circle = scene.add.circle(n.x, n.y, NODE_R2, 1778760).setStrokeStyle(3, 10465535, 0.45);
      const label = txt(scene, n.x, n.y, "", 18, TXT.main).setOrigin(0.5).setShadow(0, 2, "#000", 0);
      circle.setInteractive({ useHandCursor: true });
      circle.on("pointerup", (p) => this.tapNode(n.id, p));
      this.canvas.add([halo, ring, circle, label]);
      return { n, halo, ring, circle, label };
    });
    const by = VIEW_TOP + VIEW_H + 8;
    this.add(card(scene, 24, by, W14 - 48, 140, COL.gold));
    this.infoName = txt(scene, 48, by + 28, "", 24, TXT.gold).setOrigin(0, 0.5);
    this.infoRank = txt(scene, W14 - 48, by + 28, "", 19, TXT.main).setOrigin(1, 0.5);
    this.infoDesc = txt(scene, 48, by + 64, "", 18, TXT.main).setOrigin(0, 0.5).setWordWrapWidth(400);
    this.infoTotal = txt(scene, 48, by + 100, "", 16, TXT.good).setOrigin(0, 0.5).setWordWrapWidth(400);
    this.buyBtn = new Button(scene, 565, by + 88, 230, 70, "", () => this.doBuy(), {
      fontSize: 19,
      onDisabledClick: () => {
        const id = this.selected;
        if (nodeCost(id) === null) return;
        scene.toast.show(nodeReachable(id) ? STR.notEnoughGold : STR.treeLocked, 1600);
      }
    });
    this.add([this.infoName, this.infoRank, this.infoDesc, this.infoTotal, this.buyBtn]);
    this.setupDrag(scene);
    this.onClosed = () => freeArt(this.scene, SPACE_KEY, this.spaceImg);
    this.onOpen = () => {
      this.ensureSpace();
      this.centerOn(TREE_BY_ID[this.selected]);
      this.refresh();
    };
  }
  // Máscara: só mostra a árvore dentro da área (em coordenadas da tela, painel aberto).
  ensureMask() {
    if (this.maskGfx) return;
    this.maskGfx = this.scene.make.graphics({ x: 0, y: 0 }, false);
    this.maskGfx.fillStyle(16777215);
    this.maskGfx.fillRect(0, L2.arenaY + VIEW_TOP, W14, VIEW_H);
    const m = this.maskGfx.createGeometryMask();
    this.canvas.setMask(m);
    this.space.setMask(m);
    this.twinkles.setMask(m);
  }
  // A imagem do espaço só carrega na primeira vez que a árvore abre.
  ensureSpace() {
    const s = this.scene;
    if (this.spaceImg) {
      restoreArt(s, SPACE_KEY, "assets/ui/space_bg.jpg", this.spaceImg, SPACE_SIZE, SPACE_SIZE);
      return;
    }
    if (!s.textures.exists(SPACE_KEY)) {
      if (this.spaceLoading) return;
      this.spaceLoading = true;
      s.load.image(SPACE_KEY, "assets/ui/space_bg.jpg");
      s.load.once(`filecomplete-image-${SPACE_KEY}`, () => {
        this.spaceLoading = false;
        this.ensureSpace();
      });
      s.load.start();
      return;
    }
    s.textures.get(SPACE_KEY).setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.spaceImg = s.add.image(0, 0, SPACE_KEY).setOrigin(0).setDisplaySize(SPACE_SIZE, SPACE_SIZE).setAlpha(0);
    this.space.add(this.spaceImg);
    s.tweens.add({ targets: this.spaceImg, alpha: 1, duration: 400 });
    const rnd = new Phaser.Math.RandomDataGenerator(["arvore"]);
    const tint = [16777215, 12571903, 16773320, 14205183];
    for (let i = 0; i < 34; i++) {
      const glow = s.textures.exists("fx_glow");
      const st = glow ? s.add.image(rnd.between(0, 1200), rnd.between(0, 1250), "fx_glow").setScale(rnd.realInRange(0.25, 0.6)) : s.add.circle(rnd.between(0, 1200), rnd.between(0, 1250), rnd.realInRange(1.5, 3), 16777215);
      st.setTint?.(rnd.pick(tint));
      st.setBlendMode(Phaser.BlendModes.ADD).setAlpha(rnd.realInRange(0.2, 0.9));
      this.twinkles.add(st);
      s.tweens.add({
        targets: st,
        alpha: rnd.realInRange(0.05, 0.3),
        duration: rnd.between(900, 2600),
        yoyo: true,
        repeat: -1,
        delay: rnd.between(0, 2e3),
        ease: "Sine.easeInOut"
      });
    }
    this.moveCanvas(this.canvas.x, this.canvas.y);
  }
  setupDrag(scene) {
    let start = null;
    this.dragDist = 0;
    this.dragZone.on("pointerdown", (p) => {
      start = { x: p.worldX, y: p.worldY, cx: this.canvas.x, cy: this.canvas.y };
      this.dragDist = 0;
    });
    scene.input.on("pointermove", (p) => {
      if (!start || !p.isDown || !this.isOpen) return;
      const dx = p.worldX - start.x;
      const dy = p.worldY - start.y;
      this.dragDist = Math.max(this.dragDist, Math.abs(dx) + Math.abs(dy));
      this.moveCanvas(start.cx + dx, start.cy + dy);
    });
    scene.input.on("pointerup", () => {
      start = null;
    });
    this.nodes.forEach((v) => v.circle.on("pointerdown", (p) => {
      start = { x: p.worldX, y: p.worldY, cx: this.canvas.x, cy: this.canvas.y };
      this.dragDist = 0;
    }));
  }
  moveCanvas(x, y) {
    const minX = W14 - 1420;
    const minY = VIEW_TOP + VIEW_H - 1440;
    this.canvas.setPosition(Phaser.Math.Clamp(x, minX, 0), Phaser.Math.Clamp(y, minY, VIEW_TOP));
    const cx = this.canvas.x, cy = this.canvas.y - VIEW_TOP;
    this.space.setPosition(-215 + cx * PARALLAX, VIEW_TOP - 40 + cy * PARALLAX);
    this.twinkles.setPosition(-60 + cx * TWINKLE_PARALLAX, VIEW_TOP - 60 + cy * TWINKLE_PARALLAX);
  }
  centerOn(n) {
    this.moveCanvas(W14 / 2 - n.x, VIEW_TOP + VIEW_H / 2 - n.y);
  }
  tapNode(id, p) {
    if (this.dragDist > 12) return;
    const top = L2.arenaY + VIEW_TOP;
    if (p.worldY < top || p.worldY > top + VIEW_H) return;
    this.selected = id;
    this.refresh();
  }
  doBuy() {
    const n = TREE_BY_ID[this.selected];
    if (buyNode(n.id)) {
      this.scene.toast.show(STR.treeBought(n.name), 1200);
      this.scene.cameras.main.flash(120, 255, 230, 150);
      this.refresh();
    }
  }
  refresh() {
    this.ensureMask();
    const g = this.lines;
    g.clear();
    for (const n2 of TREE2) {
      for (const r2 of n2.req) {
        const a = TREE_BY_ID[r2];
        const lit2 = rankOf(r2) > 0 && rankOf(n2.id) > 0;
        const c = BRANCH_COLORS[branchOf(n2.id)];
        if (lit2) {
          g.lineStyle(14, c, 0.22);
          g.lineBetween(a.x, a.y, n2.x, n2.y);
          g.lineStyle(4, Phaser.Display.Color.ValueToColor(c).lighten(25).color, 0.95);
          g.lineBetween(a.x, a.y, n2.x, n2.y);
        } else {
          g.lineStyle(3, 10465535, 0.3);
          g.lineBetween(a.x, a.y, n2.x, n2.y);
        }
      }
    }
    this.nodes.forEach((v) => {
      const r2 = rankOf(v.n.id);
      const reach = nodeReachable(v.n.id);
      const full = r2 >= v.n.max;
      const color = BRANCH_COLORS[branchOf(v.n.id)];
      v.circle.setFillStyle(full ? color : r2 > 0 ? 3813230 : reach ? 1778760 : 790564);
      v.circle.setStrokeStyle(3, r2 > 0 ? color : 10465535, r2 > 0 ? 0.9 : reach ? 0.55 : 0.25);
      v.halo.setVisible(r2 > 0).setAlpha(full ? 0.3 : 0.16);
      v.label.setText(v.n.max > 1 || !r2 ? `${r2}/${v.n.max}` : "\u2713").setColor(full ? "#1a1430" : reach ? TXT.main : "#8a90b0");
      v.ring.setStrokeStyle(4, color, v.n.id === this.selected ? 1 : 0);
      v.circle.setAlpha(reach || r2 > 0 ? 1 : 0.6);
    });
    const n = TREE_BY_ID[this.selected];
    const r = rankOf(n.id);
    fit(this.infoName.setText(n.name), 420);
    this.infoRank.setText(STR.treeRank(r, n.max));
    this.infoDesc.setText(EFFECT_TEXT[n.type](n.per));
    this.infoTotal.setText(r > 0 && n.max > 1 ? STR.treeTotal(EFFECT_TEXT[n.type](n.per * r)) : "");
    const cost = nodeCost(n.id);
    this.buyBtn.setLabel(cost === null ? STR.treeMaxed : STR.treeBuy(fmt(cost))).setEnabled(canBuyNode(n.id));
  }
};

// src/ui/GoalsPanel.js
var W15 = BALANCE.screen.width;
var PER_PAGE4 = 5;
function duration(ms) {
  const m = Math.floor(ms / 6e4);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}
var GoalsPanel = class extends Panel {
  constructor(scene, { onClose, onDescend, onQuit, onColossus }) {
    super(scene, STR.goalsTitle, onClose);
    const s = scene;
    this.view = "missions";
    this.page = 0;
    this.tabBtns = [["missions", STR.tabMissions], ["ach", STR.tabAch], ["abyss", STR.tabChallenges], ["album", STR.tabAlbum]].map(([id, label], i) => {
      const b = new Button(s, 105 + i * 170, 104, 162, 56, label, () => {
        this.view = id;
        this.refresh();
      }, {
        fontSize: 21,
        color: COL.card,
        border: COL.border
      });
      b.viewId = id;
      b.dot = s.add.circle(105 + i * 170 + 70, 80, 10, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
      this.add([b, b.dot]);
      return b;
    });
    this.views = {
      missions: s.add.container(0, 0),
      ach: s.add.container(0, 0),
      abyss: s.add.container(0, 0),
      album: s.add.container(0, 0)
    };
    this.add(Object.values(this.views));
    this.buildMissions(s);
    this.buildAch(s);
    this.buildAbyss(s, onDescend, onQuit, onColossus);
    this.buildAlbum(s);
    this.onOpen = () => this.refresh();
  }
  toast(msg) {
    Sfx.play("reward");
    this.scene.toast.show(msg, 1600);
    this.refresh();
  }
  // ---------- Missões ----------
  buildMissions(s) {
    const v = this.views.missions;
    const D = BALANCE.daily;
    this.resetText = txt(s, 24, 162, "", 19, TXT.dim).setOrigin(0, 0.5);
    v.add(this.resetText);
    this.mRows = [0, 1, 2].map((i) => {
      const y2 = 190 + i * 128;
      const bg = card(s, 24, y2, W15 - 48, 116);
      const text2 = txt(s, 48, y2 + 28, "", 22, TXT.main).setOrigin(0, 0.5);
      const bar = new ProgressBar(s, 48, y2 + 62, 370, 12, COL.gold);
      const prog = txt(s, 430, y2 + 62, "", 17, TXT.dim).setOrigin(0, 0.5);
      const reward = txt(s, 48, y2 + 92, STR.missionReward(D.rewardCrystals, D.rewardKeys), 16, "#9fe8ff").setOrigin(0, 0.5);
      const btn = new Button(s, 590, y2 + 58, 180, 64, STR.collect, () => {
        if (claimMission(i)) this.toast(STR.missionClaimed);
      }, { fontSize: 22 });
      v.add([bg, text2, bar, prog, reward, btn]);
      return { bg, text: text2, bar, prog, reward, btn };
    });
    const y = 190 + 3 * 128 + 6;
    v.add(card(s, 24, y, W15 - 48, 110, COL.gold));
    v.add(txt(s, 48, y + 34, STR.bonusTitle, 24, TXT.gold).setOrigin(0, 0.5));
    v.add(txt(s, 48, y + 76, STR.bonusDesc(D.bonusCages, D.bonusEssence), 17, TXT.main).setOrigin(0, 0.5).setWordWrapWidth(420));
    this.bonusBtn = new Button(s, 590, y + 55, 180, 64, STR.collect, () => {
      if (claimBonus()) this.toast(STR.bonusClaimed);
    }, { fontSize: 22 });
    v.add(this.bonusBtn);
    const cy = y + 130;
    v.add(card(s, 24, cy, W15 - 48, 236, COL.gold));
    v.add(s.add.image(58, cy + 36, "star").setScale(3));
    v.add(txt(s, 84, cy + 36, STR.cmdTitle, 24, TXT.gold).setOrigin(0, 0.5));
    this.cmdField = txt(s, W15 - 48, cy + 36, "", 19, TXT.main).setOrigin(1, 0.5);
    this.cmdNext = txt(s, 48, cy + 78, "", 19, TXT.main).setOrigin(0, 0.5);
    this.cmdBar = new ProgressBar(s, 48, cy + 114, 370, 14, COL.gold);
    this.cmdProg = txt(s, 430, cy + 114, "", 17, TXT.dim).setOrigin(0, 0.5);
    this.cmdTip = txt(s, 48, cy + 184, STR.cmdTip, 17, TXT.dim).setOrigin(0, 0.5).setWordWrapWidth(W15 - 96);
    this.cmdBtn = new Button(s, 590, cy + 100, 180, 64, STR.cmdBtn, () => {
      const r = economy.claimStarSlot();
      if (r) this.toast(STR.cmdClaimed(economy.teamSlots, r));
    }, { fontSize: 22 });
    v.add([this.cmdField, this.cmdNext, this.cmdBar, this.cmdProg, this.cmdTip, this.cmdBtn]);
  }
  refreshMissions() {
    ensureDaily();
    this.resetText.setText(STR.missionsReset(duration(msToReset())));
    this.mRows.forEach((r, i) => {
      const m = missionView(i);
      Object.values(r).forEach((o) => o.setVisible(!!m));
      if (!m) return;
      fit(r.text.setText(m.def.text(m.target)), 430);
      r.bar.setValue(m.progress / m.target, m.done ? 7328619 : COL.gold);
      r.prog.setText(STR.missionProgress(m.progress, m.target));
      r.btn.setLabel(m.claimed ? STR.claimed : STR.collect).setEnabled(m.done && !m.claimed);
    });
    this.bonusBtn.setLabel(economy.daily.bonusClaimed ? STR.claimed : STR.collect).setEnabled(bonusReady());
    const n = economy.starSlotNext();
    this.cmdField.setText(STR.cmdField(economy.teamSlots));
    fit(this.cmdNext.setText(n ? STR.cmdNext(n.target, n.reward) : STR.cmdMax), 430);
    this.cmdBar.setVisible(!!n);
    this.cmdProg.setVisible(!!n);
    if (n) {
      this.cmdBar.setValue(Math.min(1, n.have / n.target), n.ready ? 7328619 : COL.gold);
      this.cmdProg.setText(STR.missionProgress(Math.min(n.have, n.target), n.target));
    }
    this.cmdBtn.setVisible(!!n).setEnabled(!!n && n.ready);
  }
  // ---------- Conquistas ----------
  buildAch(s) {
    const v = this.views.ach;
    this.aRows = [];
    for (let i = 0; i < PER_PAGE4; i++) {
      const y = 150 + i * 126;
      const bg = card(s, 24, y, W15 - 48, 116);
      const name = txt(s, 48, y + 26, "", 23, TXT.gold).setOrigin(0, 0.5);
      const tier = txt(s, 470, y + 26, "", 17, TXT.dim).setOrigin(1, 0.5);
      const text2 = txt(s, 48, y + 58, "", 18, TXT.main).setOrigin(0, 0.5);
      const bar = new ProgressBar(s, 48, y + 92, 340, 12, COL.gold);
      const prog = txt(s, 400, y + 92, "", 16, TXT.dim).setOrigin(0, 0.5);
      const row = { bg, name, tier, text: text2, bar, prog, ach: null };
      row.btn = new Button(s, 590, y + 58, 180, 64, "", () => {
        const c = row.ach && claimAch(row.ach);
        if (c) this.toast(STR.achClaimed(row.ach.name, c));
      }, { fontSize: 20 });
      v.add([bg, name, tier, text2, bar, prog, row.btn]);
      this.aRows.push(row);
    }
    const py = 150 + PER_PAGE4 * 126 + 30;
    this.pageText = txt(s, W15 / 2, py, "", 22, TXT.dim).setOrigin(0.5);
    v.add([
      new Button(s, 240, py, 120, 54, "<", () => this.turn(-1), { fontSize: 26, color: COL.card, border: COL.border }),
      this.pageText,
      new Button(s, 480, py, 120, 54, ">", () => this.turn(1), { fontSize: 26, color: COL.card, border: COL.border })
    ]);
  }
  // Coletáveis primeiro, completas por último.
  achSorted() {
    const key = (a) => {
      const v = achView(a);
      return v.claimable ? 0 : v.done ? 2 : 1;
    };
    return [...ACHIEVEMENTS].sort((a, b) => key(a) - key(b));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, Math.ceil(ACHIEVEMENTS.length / PER_PAGE4));
    this.refresh();
  }
  refreshAch() {
    const pages = Math.ceil(ACHIEVEMENTS.length / PER_PAGE4);
    this.pageText.setText(`${this.page + 1}/${pages}`);
    const list = this.achSorted().slice(this.page * PER_PAGE4, (this.page + 1) * PER_PAGE4);
    this.aRows.forEach((r, i) => {
      const a = list[i] || null;
      r.ach = a;
      [r.bg, r.name, r.tier, r.text, r.bar, r.prog, r.btn].forEach((o) => o.setVisible(!!a));
      if (!a) return;
      const v = achView(a);
      r.name.setText(a.name);
      r.tier.setText(STR.achTier(v.tier, v.max));
      fit(r.text.setText(a.text(fmt(v.target))), 430);
      r.bar.setValue(v.done ? 1 : v.value / v.target, v.done || v.claimable ? 7328619 : COL.gold);
      r.prog.setText(v.done ? "" : `${fmt(Math.min(v.value, v.target))}/${fmt(v.target)}`);
      r.btn.setLabel(v.done ? STR.achDone : STR.achBtn(v.reward)).setEnabled(v.claimable);
    });
  }
  // ---------- Desafios: Abismo (temporada), Colosso e recordes ----------
  buildAbyss(s, onDescend, onQuit, onColossus) {
    const v = this.views.abyss;
    v.add(card(s, 24, 146, W15 - 48, 268, 8010440));
    v.add(txt(s, 48, 174, STR.abyssName, 27, "#c8b0ff").setOrigin(0, 0.5));
    this.abyssEssText = txt(s, W15 - 48, 174, "", 17, "#c8b0ff").setOrigin(1, 0.5);
    v.add(this.abyssEssText);
    v.add(txt(s, 48, 196, STR.abyssDesc, 17, TXT.main).setWordWrapWidth(W15 - 96));
    this.seasonText = txt(s, 48, 260, "", 18, TXT.gold).setOrigin(0, 0.5);
    this.seasonBestText = txt(s, 48, 288, "", 18, TXT.main).setOrigin(0, 0.5);
    this.seasonPrizeText = txt(s, 48, 316, "", 16, TXT.good).setOrigin(0, 0.5);
    this.goBtn = new Button(s, W15 / 2, 368, W15 - 120, 64, STR.abyssGo, () => {
      if (economy.mode === "endless") onQuit();
      else onDescend();
    }, {
      fontSize: 24,
      color: COL.royal,
      border: COL.royalBorder,
      onDisabledClick: () => s.toast.show(economy.mode !== "campaign" ? STR.busyChallenge : STR.abyssLocked, 2200)
    });
    v.add([this.seasonText, this.seasonBestText, this.seasonPrizeText, this.goBtn]);
    v.add(card(s, 24, 428, W15 - 48, 268, 14170714));
    this.colTitle = txt(s, 48, 456, "", 24, "#ff9aa8").setOrigin(0, 0.5);
    v.add(txt(s, 48, 478, STR.colossusDesc, 17, TXT.main).setWordWrapWidth(W15 - 96));
    this.colTip = txt(s, 48, 540, "", 16, TXT.good).setOrigin(0, 0.5);
    this.colTries = txt(s, 48, 570, "", 18, TXT.main).setOrigin(0, 0.5);
    this.colBest = txt(s, 48, 598, "", 18, TXT.gold).setOrigin(0, 0.5);
    this.colBtn = new Button(s, W15 / 2, 650, W15 - 120, 64, STR.colossusGo, () => onColossus(), {
      fontSize: 24,
      color: COL.danger,
      border: COL.dangerBorder,
      onDisabledClick: () => {
        if (!economy.endlessUnlocked()) s.toast.show(STR.abyssLocked, 2200);
        else if (economy.mode !== "campaign") s.toast.show(STR.busyChallenge, 2e3);
        else s.toast.show(STR.colossusNoTries, 2e3);
      }
    });
    v.add([this.colTitle, this.colTip, this.colTries, this.colBest, this.colBtn]);
    v.add(card(s, 24, 710, W15 - 48, 200, COL.gold));
    v.add(txt(s, 48, 734, STR.recordsTitle, 21, TXT.gold).setOrigin(0, 0.5));
    this.recLines = [0, 1, 2, 3].map((i) => {
      const t = txt(s, 48, 766 + i * 30, "", 17, TXT.main).setOrigin(0, 0.5);
      v.add(t);
      return t;
    });
    v.add(txt(s, 48, 888, STR.recordsNote, 14, TXT.dim).setOrigin(0, 0.5));
  }
  refreshAbyss() {
    const unlocked = economy.endlessUnlocked();
    const inRun = economy.mode === "endless";
    economy.ensureSeason();
    economy.ensureColossusWeek();
    const now = /* @__PURE__ */ new Date();
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const days = Math.max(1, Math.ceil((end - now) / 864e5));
    const month = now.toLocaleDateString("pt-BR", { month: "long" });
    this.seasonText.setText(STR.seasonLine(month, days));
    const sb2 = economy.stats.seasonBest;
    this.seasonBestText.setText(STR.seasonBest(sb2, economy.stats.endlessBest));
    const S2 = BALANCE.season;
    this.seasonPrizeText.setText(STR.seasonPrize(sb2 * S2.crystalsPerDepth, sb2 * S2.essencePerDepth, Math.floor(sb2 / S2.cageEveryDepth)));
    const cap = BALANCE.endless.essenceDailyCap;
    this.abyssEssText.setText(unlocked && cap ? STR.abyssEssToday(cap - abyssEssenceLeft(), cap) : "").setColor(abyssEssenceLeft() === 0 ? TXT.good : "#c8b0ff");
    this.goBtn.setLabel(inRun ? STR.abyssQuit : STR.abyssGo).setEnabled(unlocked && (inRun || economy.mode === "campaign")).setColors(inRun ? COL.danger : COL.royal, inRun ? COL.dangerBorder : COL.royalBorder);
    const col = COLOSSI[economy.colossusVariant()];
    const left = this.scene.battle.colossusTriesLeft();
    const C = BALANCE.colossus;
    this.colTitle.setText(STR.colossusTitle(col.name));
    fit(this.colTip.setText(col.tip), W15 - 96);
    const best = economy.stats.colossusWeekBest;
    const next = C.tiers.find((t) => t > best);
    this.colTries.setText(`${STR.colossusTries(left, C.attemptsPerDay)}  \xB7  ${next ? STR.colossusNext(fmt(next)) : ""}`);
    fit(this.colTries, W15 - 96);
    this.colBest.setText(STR.colossusWeekBest(fmt(best)));
    this.colBtn.setEnabled(unlocked && economy.mode === "campaign" && left > 0);
    const powers = economy.heroes.map((h) => statsOf(h).power).sort((a, b) => b - a);
    const squad = powers.slice(0, 9).reduce((sum, p) => sum + p, 0);
    const lines = [
      `${STR.recDepth(economy.stats.endlessBest)} \xB7 ${STR.recStages(fmt(economy.stagesCleared))}`,
      STR.recColossus(fmt(economy.stats.colossusBestEver)),
      STR.recPower(fmt(powers[0] || 0)),
      STR.recSquad(fmt(squad))
    ];
    this.recLines.forEach((t, i) => fit(t.setText(lines[i]), W15 - 96));
  }
  // ---------- Álbum ----------
  buildAlbum(s) {
    const v = this.views.album;
    const cell = 56;
    this.albHeroTitle = txt(s, 30, 162, "", 21, TXT.gold).setOrigin(0, 0.5);
    v.add(this.albHeroTitle);
    this.albHero = [];
    ROLE_IDS.forEach((role, r) => {
      for (let k = 0; k < 5; k++) {
        const x = 30 + k * (cell + 6);
        const y = 186 + r * (cell + 6);
        const bg = frame(s, x, y, cell, cell, COL.panelDark).setOrigin(0).setStrokeStyle(3, RARITY_COLORS[k]);
        const icon = s.add.image(x + cell / 2, y + cell / 2, `role_${role}`).setScale(4);
        v.add([bg, icon]);
        this.albHero.push({ key: `${role}:${k}`, bg, icon });
      }
    });
    this.albGemTitle = txt(s, 400, 162, "", 21, TXT.gold).setOrigin(0, 0.5);
    v.add(this.albGemTitle);
    this.albGem = GEM_IDS.map((g, i) => {
      const x = 400 + i % 2 * 150;
      const y = 186 + Math.floor(i / 2) * (cell + 6);
      const bg = frame(s, x, y, 142, cell, COL.panelDark).setOrigin(0).setStrokeStyle(2, COL.border);
      const icon = s.add.image(x + 28, y + cell / 2, `gem_${g}`).setScale(4);
      const name = txt(s, x + 54, y + cell / 2, GEMS[g].name, 15, TXT.main).setOrigin(0, 0.5);
      fit(name, 84);
      v.add([bg, icon, name]);
      return { key: g, bg, icon, name };
    });
    this.albItemTitle = txt(s, 30, 448, "", 21, TXT.gold).setOrigin(0, 0.5);
    v.add(this.albItemTitle);
    const ic = 64;
    this.albItem = [];
    for (let k = 0; k < 5; k++) {
      SLOT_IDS.forEach((slot, j) => {
        const x = 30 + j * (ic + 4);
        const y = 472 + k * (ic + 4);
        const bg = frame(s, x, y, ic, ic, COL.panelDark).setOrigin(0).setStrokeStyle(2, RARITY_COLORS[k]);
        const icon = s.add.image(x + ic / 2, y + ic / 2, `item_${slot}_${k}`).setScale(4);
        v.add([bg, icon]);
        this.albItem.push({ key: `${slot}:${k}`, bg, icon });
      });
    }
    this.albBonus = txt(s, W15 / 2, 836, "", 18, TXT.good).setOrigin(0.5).setAlign("center").setWordWrapWidth(W15 - 60);
    v.add(this.albBonus);
  }
  refreshAlbum() {
    const A4 = economy.album;
    const mark = (c, found) => {
      c.icon.setTintFill?.(1182238);
      if (found) c.icon.clearTint();
      c.icon.setAlpha(found ? 1 : 0.35);
      c.bg.setAlpha(found ? 1 : 0.5);
    };
    this.albHero.forEach((c) => mark(c, A4.h.has(c.key)));
    this.albGem.forEach((c) => {
      mark(c, A4.g.has(c.key));
      c.name.setAlpha(A4.g.has(c.key) ? 1 : 0.4);
    });
    this.albItem.forEach((c) => mark(c, A4.i.has(c.key)));
    this.albHeroTitle.setText(STR.albumHeroes(A4.h.size, this.albHero.length));
    this.albGemTitle.setText(STR.albumGems(A4.g.size, this.albGem.length));
    this.albItemTitle.setText(STR.albumItems(A4.i.size, this.albItem.length));
    const pct2 = (v) => String(Math.round(v * 1e3) / 10).replace(".", ",");
    this.albBonus.setText(STR.albumBonus(pct2(economy.albumAttackPct()), pct2(economy.albumGoldPct())));
  }
  // Abre direto numa categoria (atalhos da faixa "Hoje").
  showView(id) {
    this.view = id;
    this.page = 0;
    this.refresh();
  }
  // Destaca um cartão dos Desafios (vindo da janela dos Fragmentos Míticos): contorno piscando 3 vezes.
  spotlight(kind) {
    const y = kind === "colossus" ? 428 : 146;
    const s = this.scene;
    const r = s.add.rectangle(24, y, W15 - 48, 268).setOrigin(0).setStrokeStyle(6, 16747176).setAlpha(0);
    this.views.abyss.add(r);
    s.tweens.add({ targets: r, alpha: 1, duration: 260, yoyo: true, repeat: 2, delay: 200, onComplete: () => r.destroy() });
  }
  refresh() {
    for (const [id, c] of Object.entries(this.views)) c.setVisible(id === this.view);
    ensureDaily();
    const ready = {
      missions: economy.daily.missions.some((m, i) => {
        const v = missionView(i);
        return v && v.done && !v.claimed;
      }) || bonusReady() || !!economy.starSlotNext()?.ready,
      ach: ACHIEVEMENTS.some((a) => achView(a).claimable)
    };
    this.tabBtns.forEach((b) => {
      const on = b.viewId === this.view;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
      b.dot.setVisible(!!ready[b.viewId]);
    });
    if (this.view === "missions") this.refreshMissions();
    else if (this.view === "ach") this.refreshAch();
    else if (this.view === "album") this.refreshAlbum();
    else this.refreshAbyss();
  }
};

// src/ui/Intro.js
var W16 = BALANCE.screen.width;
var TitleOverlay = class extends Modal {
  constructor(scene, onPlay) {
    super(scene, 600, 0.78);
    const s = scene;
    const title = txt(s, W16 / 2, 360, STR.gameTitle, 76, TXT.gold).setOrigin(0.5).setStroke("#12081c", 14);
    const sub = txt(s, W16 / 2, 440, STR.gameSubtitle, 22, TXT.main).setOrigin(0.5);
    const heroes = [0, 1, 2].map((i) => setHeroPortrait(s.add.sprite(W16 / 2 + (i - 1) * 130, 590, "hero0_down_0"), { palette: [0, 5, 1][i], rarity: 2, role: ["support", "attacker", "collector"][i] }).setScale(9));
    const bomb = s.add.image(W16 / 2, 735, "ui_bomb").setScale(6);
    const btn = new Button(s, W16 / 2, 900, 380, 110, STR.playBtn, () => {
      this.close();
      onPlay();
    }, { fontSize: 40 });
    this.add([title, sub, ...heroes, bomb, btn]);
    heroes.forEach((h, i) => s.tweens.add({
      targets: h,
      y: 574,
      duration: 420,
      yoyo: true,
      repeat: -1,
      delay: i * 140,
      ease: "Sine.easeInOut"
    }));
    s.tweens.add({ targets: bomb, scale: 6.6, duration: 300, yoyo: true, repeat: -1 });
    this.anim = [...heroes, bomb];
  }
  close() {
    this.anim.forEach((o) => this.scene.tweens.killTweensOf(o));
    super.close();
  }
};
var TipsModal = class extends Modal {
  constructor(scene) {
    super(scene, 590, 0.7);
    const s = scene;
    this.card = frame(s, W16 / 2, 640, W16 - 100, 420, COL.panel).setStrokeStyle(5, COL.gold);
    this.card.setInteractive();
    this.step = txt(s, W16 / 2, 470, "", 18, TXT.dim).setOrigin(0.5);
    this.title = txt(s, W16 / 2, 520, "", 32, TXT.gold).setOrigin(0.5);
    this.body = txt(s, W16 / 2, 630, "", 21, TXT.main).setOrigin(0.5).setAlign("center").setWordWrapWidth(W16 - 180);
    this.btn = new Button(s, W16 / 2, 780, 320, 76, "", () => this.next(), { fontSize: 26 });
    this.add([this.card, this.step, this.title, this.body, this.btn]);
  }
  show(tips, onDone) {
    this.tips = tips;
    this.onDone = onDone;
    this.i = 0;
    this.render();
    this.open();
  }
  render() {
    const [t, b] = this.tips[this.i];
    this.step.setText(`${this.i + 1}/${this.tips.length}`);
    this.title.setText(t);
    this.body.setText(b);
    this.btn.setLabel(this.i === this.tips.length - 1 ? STR.tipDone : STR.tipNext);
  }
  next() {
    this.i += 1;
    if (this.i >= this.tips.length) {
      this.close();
      this.onDone?.();
      return;
    }
    this.render();
  }
};

// src/systems/Journey.js
var cleared = () => economy.progress[0][0];
var maxLevel = () => economy.heroes.reduce((m, h) => Math.max(m, h.level), 0);
var hasGear = () => economy.heroes.some((h) => Object.values(h.gear || {}).some(Boolean));
var JOURNEY = [
  { id: "stage1", count: () => [cleared(), 1], reward: { gold: 40 } },
  { id: "level2", count: () => [maxLevel(), 2], reward: { gold: 60 }, hint: "heroes" },
  { id: "stage3", count: () => [cleared(), 3], reward: { cages: 1 } },
  { id: "summon", count: () => [economy.stats.summons, 1], reward: { crystals: 5, sealed: 1 }, hint: "heroes" },
  { id: "reveal", count: () => [economy.stats.sealedRevealed, 1], reward: { gold: 100 }, hint: "inventory" },
  { id: "equip", count: () => [hasGear() ? 1 : 0, 1], reward: { gold: 120 }, hint: "inventory" },
  { id: "level10", count: () => [maxLevel(), 10], reward: { crystals: 10 }, hint: "heroes" },
  { id: "stage6", count: () => [cleared(), 6], reward: { gold: 300 } },
  { id: "tree", count: () => [economy.getStat("treeRanks"), 1], reward: { crystals: 10 }, hint: "skills" },
  { id: "stage10", count: () => [cleared(), 10], reward: { cages: 1 } },
  { id: "expedition", count: () => [economy.expeditions.length || economy.stats.expeditions ? 1 : 0, 1], reward: { gold: 500 }, hint: "house" },
  { id: "boss", count: () => [cleared(), BALANCE.stage.stagesPerWorld], reward: { crystals: 30, cages: 2 } }
];
function journeyStep() {
  return JOURNEY[economy.journeyStep] || null;
}
function stepComplete(step = journeyStep()) {
  if (!step) return false;
  const [cur, target] = step.count();
  return cur >= target;
}
function claimStep() {
  const step = journeyStep();
  if (!step || !stepComplete(step)) return null;
  const r = step.reward;
  if (r.gold) economy.addGold(r.gold);
  if (r.crystals) economy.addCrystals(r.crystals);
  if (r.cages) economy.addCages(r.cages);
  if (r.sealed) economy.addSealed(r.sealed, 1, 0);
  economy.journeyStep += 1;
  economy.emit("currency");
  economy.emit("items");
  return { step, index: economy.journeyStep, reward: r };
}
var TAB_UNLOCK = BALANCE.unlocks;
function tabUnlocked(id) {
  const need = TAB_UNLOCK[id];
  return need === void 0 || cleared() >= need;
}
function newlyUnlockedTabs() {
  return Object.keys(TAB_UNLOCK).filter((id) => tabUnlocked(id) && !economy.unlockSeen.includes(id));
}
function markTabSeen(id) {
  if (!economy.unlockSeen.includes(id)) economy.unlockSeen.push(id);
}
function nextGoals() {
  const out = [];
  const best = [...economy.heroes].sort((a, b) => b.level - a.level)[0];
  if (best) {
    const lv = nextRangeLevel(best);
    if (lv) out.push(STR.goalRange(best.name, statsOf(best).range + 1, lv, lv - best.level));
  }
  if (economy.mode === "campaign") {
    const left = BALANCE.stage.stagesPerWorld - economy.stage;
    if (left > 0) out.push(STR.goalBoss(left));
    else out.push(STR.goalBossNow);
  }
  if (!economy.endlessUnlocked()) out.push(STR.goalTeam());
  return out;
}

// src/systems/Expeditions.js
var X = BALANCE.expeditions;
function eligibleHeroes() {
  return economy.heroes.filter((h) => h.team === null && !economy.onExpedition(h.uid));
}
function previewReward(hero, hours) {
  const gi = economy.globalIndex();
  return {
    gold: Math.round(statsOf(hero).score * X.goldPerPowerHour * hours * (1 + gi / 24)),
    crystals: X.crystalsPerHour * hours,
    essence: Math.floor(hours / 2) * X.essencePer2h,
    gems: Math.floor(hours / X.gemEveryHours),
    gemLevel: dropGemLevel(),
    sealed: Math.floor(hours / X.sealedEveryHours),
    ilvl: currentItemLevel()
  };
}
function canSend() {
  return economy.expeditions.length < expeditionSlots();
}
function send(hero, hours) {
  if (!canSend() || hero.team !== null || economy.onExpedition(hero.uid)) return false;
  economy.expeditions.push({ uid: hero.uid, endsAt: Date.now() + hours * 36e5, hours, reward: previewReward(hero, hours) });
  economy.capsules = economy.capsules.map((u) => u === hero.uid ? null : u);
  economy.emit("expeditions");
  economy.emit("roster");
  return true;
}
function msLeft(e) {
  return Math.max(0, e.endsAt - Date.now());
}
function isDone(e) {
  return msLeft(e) <= 0;
}
function readyCount() {
  return economy.expeditions.filter(isDone).length;
}
function collect(i) {
  const e = economy.expeditions[i];
  if (!e || !isDone(e)) return null;
  const r = e.reward;
  economy.expeditions.splice(i, 1);
  economy.addGold(r.gold);
  economy.addCrystals(r.crystals);
  if (r.essence) economy.addEssence(r.essence);
  const gems = [];
  for (let k = 0; k < r.gems; k++) gems.push(addRandomGem(r.gemLevel));
  if (r.sealed) economy.addSealed(r.sealed, r.ilvl, economy.world);
  economy.bump("expeditions");
  economy.emit("expeditions");
  economy.emit("roster");
  return { ...r, gemKeys: gems, hero: economy.heroByUid(e.uid) };
}

// src/ui/ExpeditionPicker.js
var W17 = BALANCE.screen.width;
var PER_PAGE5 = 6;
var ROW_H3 = 118;
var ExpeditionPicker = class extends Modal {
  constructor(scene, onPick) {
    super(scene, 360);
    const s = scene;
    this.page = 0;
    this.panel = frame(s, 40, 150, W17 - 80, 1e3, COL.panel).setOrigin(0).setStrokeStyle(4, COL.gold);
    this.panel.setInteractive();
    this.title = txt(s, 70, 200, STR.expPickTitle, 28, TXT.gold).setOrigin(0, 0.5);
    this.closeBtn = new Button(s, W17 - 130, 200, 140, 56, STR.close, () => this.close(), { fontSize: 20, color: COL.card, border: COL.border });
    this.empty = txt(s, W17 / 2, 560, STR.expNoHeroes, 21, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W17 - 160);
    this.add([this.panel, this.title, this.closeBtn, this.empty]);
    this.rows = [];
    for (let i = 0; i < PER_PAGE5; i++) {
      const y = 250 + i * ROW_H3;
      const bg = frame(s, 64, y, W17 - 128, ROW_H3 - 10, COL.card).setOrigin(0).setStrokeStyle(3, COL.border);
      const portrait = s.add.sprite(104, y + 40, "hero0_down_0").setScale(3);
      const name = txt(s, 140, y + 24, "", 20, TXT.main).setOrigin(0, 0.5);
      const power = txt(s, 140, y + 50, "", 16, TXT.gold).setOrigin(0, 0.5);
      const row = { bg, portrait, name, power, hero: null };
      row.btns = BALANCE.expeditions.hours.map((h, k) => {
        const b = new Button(s, 150 + k * 170, y + 84, 156, 38, "", () => {
          if (row.hero) {
            onPick(row.hero, h);
            this.close();
          }
        }, {
          fontSize: 15,
          color: COL.btn,
          border: COL.btnBorder
        });
        b.hours = h;
        return b;
      });
      this.add([bg, portrait, name, power, ...row.btns]);
      this.rows.push(row);
    }
    this.pageText = txt(s, W17 / 2, 1095, "", 22, TXT.dim).setOrigin(0.5);
    this.prevBtn = new Button(s, 240, 1095, 120, 54, "<", () => this.turn(-1), { fontSize: 26, color: COL.card, border: COL.border });
    this.nextBtn = new Button(s, 480, 1095, 120, 54, ">", () => this.turn(1), { fontSize: 26, color: COL.card, border: COL.border });
    this.add([this.pageText, this.prevBtn, this.nextBtn]);
  }
  show() {
    this.page = 0;
    this.refresh();
    this.open();
  }
  heroListSorted() {
    return eligibleHeroes().sort((a, b) => statsOf(b).power - statsOf(a).power);
  }
  turn(d) {
    const pages = Math.max(1, Math.ceil(this.heroList().length / PER_PAGE5));
    this.page = Phaser.Math.Wrap(this.page + d, 0, pages);
    this.refresh();
  }
  heroList() {
    return this.heroListSorted();
  }
  refresh() {
    const all = this.heroList();
    const pages = Math.max(1, Math.ceil(all.length / PER_PAGE5));
    this.page = Math.min(this.page, pages - 1);
    this.empty.setVisible(all.length === 0);
    this.pageText.setText(`${this.page + 1}/${pages}`);
    [this.prevBtn, this.nextBtn, this.pageText].forEach((o) => o.setVisible(pages > 1));
    const slice = all.slice(this.page * PER_PAGE5, (this.page + 1) * PER_PAGE5);
    this.rows.forEach((r, i) => {
      const h = slice[i] || null;
      r.hero = h;
      [r.bg, r.portrait, r.name, r.power, ...r.btns].forEach((o) => o.setVisible(!!h));
      if (!h) return;
      r.bg.setStrokeStyle(3, h.rarity > 0 ? RARITY_COLORS[h.rarity] : COL.border);
      setHeroPortrait(r.portrait, h);
      fit(r.name.setText(h.name), 440);
      r.power.setText(STR.powerShort(fmt(statsOf(h).power)));
      r.btns.forEach((b) => b.setLabel(`${STR.expHours(b.hours)} \xB7 ${fmt(previewReward(h, b.hours).gold)}`));
    });
  }
};

// src/ui/AuthGate.js
var GUEST_KEY = "bomba-rural-convidado";
var CSS = `
#auth{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(ellipse at 50% 30%,#3a1d63 0%,#1a0d2e 55%,#0e0716 100%);
  font-family:'Imperial Sans',system-ui,sans-serif;color:#f4ead8;touch-action:auto;-webkit-user-select:auto;user-select:auto}
#auth *{box-sizing:border-box}
#auth [hidden]{display:none!important}
#auth button{font-family:inherit}
#auth .card{width:min(92vw,440px);padding:26px 24px 20px;border-radius:18px;
  background:linear-gradient(180deg,#2c1650,#1d0e36);border:2px solid #c9a24a;
  box-shadow:0 0 0 4px #1a0d2e,0 0 0 6px #5a3408,0 18px 50px rgba(0,0,0,.6)}
#auth h1{margin:0 0 4px;text-align:center;font:34px 'Imperial Title',serif;color:#ffd86a;letter-spacing:2px;
  text-shadow:0 3px 0 #5a2a00}
#auth .sub{text-align:center;color:#c8b8e8;font-size:14px;margin-bottom:16px}
#auth .tabs{display:flex;gap:8px;margin-bottom:14px}
#auth .tab{flex:1;padding:10px;border-radius:10px;border:1px solid #6a4a9a;background:#241040;color:#c8b8e8;
  font-weight:600;font-size:16px;cursor:pointer}
#auth .tab.on{background:#4a2a7a;color:#ffd86a;border-color:#c9a24a}
#auth label{display:block;font-size:13px;color:#c8b8e8;margin:10px 0 4px}
#auth input[type=text],#auth input[type=email],#auth input[type=password]{width:100%;padding:12px;border-radius:10px;
  border:1px solid #6a4a9a;background:#140a26;color:#fff;font-size:16px;outline:none}
#auth input:focus{border-color:#ffd86a}
#auth .check{display:flex;gap:8px;align-items:flex-start;margin-top:12px;font-size:13px;color:#d8cce8}
#auth .check input{margin-top:2px;width:18px;height:18px;accent-color:#c9a24a}
#auth a{color:#ffd86a}
#auth .go{width:100%;margin-top:16px;padding:14px;border-radius:12px;border:none;cursor:pointer;
  background:linear-gradient(180deg,#ffe58a,#e0a62a);color:#3a1a00;font-weight:700;font-size:19px;box-shadow:0 4px 0 #8a5a10}
#auth .go:disabled{opacity:.6}
#auth .link{display:block;width:100%;margin-top:10px;background:none;border:none;color:#c8b8e8;font-size:14px;
  text-decoration:underline;cursor:pointer}
#auth .guest{margin-top:16px;padding-top:12px;border-top:1px solid #4a2a7a;text-align:center}
#auth .guest button{width:100%;padding:12px;border-radius:12px;border:1px solid #6a4a9a;background:#241040;color:#f4ead8;
  font-weight:600;font-size:16px;cursor:pointer}
#auth .guest small{display:block;margin-top:6px;color:#a898c8;font-size:12px}
#auth .msg{min-height:20px;margin-top:10px;font-size:14px;text-align:center}
#auth .msg.err{color:#ff8a7a}#auth .msg.ok{color:#9fe08a}
#auth .beta{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:8px;background:#c9a24a;color:#2a1400;
  font:700 12px system-ui;vertical-align:middle;letter-spacing:1px}
`;
var ERR = (e) => {
  const m = String(e?.message || e || "").toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("email not confirmed")) return "Confirme seu e-mail pelo link que enviamos antes de entrar.";
  if (m.includes("already registered") || m.includes("already been registered")) return 'Este e-mail j\xE1 tem conta. Use "Entrar".';
  if (m.includes("password") && m.includes("6")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (m.includes("rate limit") || m.includes("too many")) return "Muitas tentativas. Espere alguns minutos e tente de novo.";
  if (m.includes("invalid") && m.includes("email")) return "E-mail inv\xE1lido.";
  if (m.includes("fetch") || m.includes("network")) return "Sem conex\xE3o. Verifique a internet.";
  return "N\xE3o foi poss\xEDvel concluir. Tente de novo.";
};
function showAuthGate() {
  return new Promise((resolve) => {
    const st = document.createElement("style");
    st.textContent = CSS;
    document.head.appendChild(st);
    const root = document.createElement("div");
    root.id = "auth";
    root.innerHTML = `
      <div class="card">
        <h1>Bomba Rural<span class="beta">BETA</span></h1>
        <div class="sub">Entre para salvar seu progresso na nuvem e jogar em qualquer aparelho.</div>
        <div class="tabs"><button class="tab on" data-t="in">Entrar</button><button class="tab" data-t="up">Criar conta</button></div>
        <form autocomplete="on">
          <div class="only-up" hidden>
            <label for="a-nick">Apelido no jogo (3 a 16 letras ou n\xFAmeros)</label>
            <input id="a-nick" type="text" maxlength="16" autocomplete="nickname" placeholder="Ex.: Pavio Curto">
          </div>
          <label for="a-mail">E-mail</label>
          <input id="a-mail" type="email" autocomplete="email" placeholder="seu@email.com" required>
          <label for="a-pass">Senha</label>
          <input id="a-pass" type="password" autocomplete="current-password" placeholder="m\xEDnimo 6 caracteres" required minlength="6">
          <div class="only-up check" hidden>
            <input id="a-terms" type="checkbox"><span>Li e aceito a <a href="privacidade.html" target="_blank" rel="noopener">Pol\xEDtica de Privacidade</a>.</span>
          </div>
          <button class="go" type="submit">Entrar</button>
          <button class="link only-in" type="button" data-forgot>Esqueci minha senha</button>
          <div class="msg"></div>
        </form>
        <div class="guest"><button type="button" data-guest>Jogar sem conta</button>
          <small>O progresso fica salvo s\xF3 neste aparelho. D\xE1 para criar a conta depois nas Configura\xE7\xF5es e levar o progresso junto.</small></div>
      </div>`;
    document.body.appendChild(root);
    const $ = (s) => root.querySelector(s);
    const msg = (t, ok) => {
      const m = $(".msg");
      m.textContent = t || "";
      m.className = "msg" + (t ? ok ? " ok" : " err" : "");
    };
    let mode = "in";
    const setMode = (m) => {
      mode = m;
      root.querySelectorAll(".tab").forEach((b) => b.classList.toggle("on", b.dataset.t === m));
      root.querySelectorAll(".only-up").forEach((e) => {
        e.hidden = m !== "up";
      });
      root.querySelectorAll(".only-in").forEach((e) => {
        e.hidden = m !== "in";
      });
      $(".go").textContent = m === "up" ? "Criar conta" : "Entrar";
      $("#a-pass").autocomplete = m === "up" ? "new-password" : "current-password";
      msg("");
    };
    root.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.t)));
    const done = (r) => {
      root.remove();
      st.remove();
      resolve(r);
    };
    $("[data-guest]").addEventListener("click", () => {
      try {
        localStorage.setItem(GUEST_KEY, "1");
      } catch (e) {
      }
      done("guest");
    });
    $("[data-forgot]").addEventListener("click", async () => {
      const email = $("#a-mail").value.trim();
      if (!email) {
        msg('Digite seu e-mail acima e toque de novo em "Esqueci minha senha".');
        return;
      }
      try {
        await Cloud.resetPassword(email);
        msg("Enviamos um link para trocar a senha no seu e-mail.", true);
      } catch (e) {
        msg(ERR(e));
      }
    });
    $("form").addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const email = $("#a-mail").value.trim();
      const pass = $("#a-pass").value;
      const go = $(".go");
      go.disabled = true;
      try {
        if (mode === "in") {
          await Cloud.signIn(email, pass);
          try {
            localStorage.removeItem(GUEST_KEY);
          } catch (e) {
          }
          done("user");
          return;
        }
        const nick = $("#a-nick").value.trim().replace(/\s+/g, " ");
        if (!/^[A-Za-zÀ-ÿ0-9_ ]{3,16}$/.test(nick)) {
          msg("Apelido: 3 a 16 letras, n\xFAmeros, espa\xE7o ou _.");
          return;
        }
        if (!$("#a-terms").checked) {
          msg("Para criar a conta, aceite a Pol\xEDtica de Privacidade.");
          return;
        }
        if (pass.length < 6) {
          msg("A senha precisa ter pelo menos 6 caracteres.");
          return;
        }
        if (!await Cloud.nicknameFree(nick)) {
          msg("Esse apelido j\xE1 est\xE1 em uso. Escolha outro.");
          return;
        }
        const r = await Cloud.signUp(email, pass, nick);
        if (r.needsConfirm) {
          setMode("in");
          $("#a-mail").value = email;
          msg("Conta criada! Abra o link que enviamos para o seu e-mail e depois toque em Entrar.", true);
          return;
        }
        try {
          localStorage.removeItem(GUEST_KEY);
        } catch (e) {
        }
        done("user");
      } catch (e) {
        msg(ERR(e));
      } finally {
        go.disabled = false;
      }
    });
  });
}

// src/systems/Showcase.js
var itemOut = (it) => ({
  s: it.slot,
  q: it.rarity,
  i: it.ilvl,
  p: it.plus || 0,
  t: it.stars || 0,
  set: it.set || null,
  ...it.cls ? { c: it.cls } : {},
  a: (it.affixes || []).map((x) => [x.attr, x.roll])
});
function buildShowcase() {
  const team = economy.teamMembers(economy.activeTeam);
  const list = (team.length ? team : [...economy.heroes].sort((a, b) => b.level - a.level)).slice(0, 6);
  return {
    v: 1,
    heroes: list.map((h) => {
      let power = 0;
      try {
        power = Math.round(statsOf(h).power || 0);
      } catch (e) {
      }
      const gear = {};
      for (const [k, uid] of Object.entries(h.gear || {})) {
        const it = economy.itemByUid(uid);
        if (it) gear[k] = itemOut(it);
      }
      return {
        n: h.name,
        r: h.role,
        q: h.rarity,
        pa: h.palette || 0,
        l: h.level,
        s: h.stars || 0,
        rk: h.rank || 0,
        aw: h.awaken || 0,
        pw: power,
        g: gear
      };
    })
  };
}
var showcaseItem = (g) => ({
  slot: g.s,
  rarity: g.q,
  ilvl: g.i,
  plus: g.p,
  stars: g.t,
  set: g.set,
  ...g.c ? { cls: g.c } : {},
  affixes: (g.a || []).map(([attr, roll2]) => ({ attr, roll: roll2 }))
});

// src/ui/badges.js
var BADGE_ART = ["badge_vip"];
var badgeKey = (n) => `rk_${n}`;
function badgesOf(p) {
  if (!p) return [];
  const out = [];
  if ((p.premium_until || 0) > Date.now()) out.push("badge_vip");
  return out;
}
function badgeSlot(scene, container, h) {
  const items = BADGE_ART.map((n) => {
    const img = scene.add.image(0, 0, badgeKey(n)).setOrigin(0.5).setVisible(false);
    container.add(img);
    return { n, img };
  });
  return {
    set(list, x, y, align = 0) {
      const shown = items.filter((it) => list.includes(it.n) && scene.textures.exists(badgeKey(it.n)));
      items.forEach((it) => it.img.setVisible(false));
      const widths = shown.map((it) => {
        const t = scene.textures.get(badgeKey(it.n)).getSourceImage();
        return h * t.width / t.height;
      });
      const total = widths.reduce((a, b) => a + b, 0) + Math.max(0, shown.length - 1) * 6;
      let cx = align === 0.5 ? x - total / 2 : x;
      shown.forEach((it, i) => {
        const w = widths[i];
        it.img.setVisible(true).setDisplaySize(w, h).setPosition(cx + w / 2, y);
        cx += w + 6;
      });
      return total;
    }
  };
}

// src/ui/ProfileModal.js
var W18 = BALANCE.screen.width;
var X04 = 36;
var Y0 = 40;
var WW2 = W18 - 72;
var WH3 = 1196;
var IX = X04 + 40;
var IW = WW2 - 80;
var PLATE_Y = Y0 + 166;
var SUB_Y2 = Y0 + 220;
var STAT_Y = Y0 + 238;
var STAT_W = (IW - 24) / 3;
var STAT_H = 98;
var GRID_Y = 540;
var CARD_W = STAT_W;
var CARD_H4 = 224;
var SLOT2 = 106;
var SLOT_STEP = (IW - SLOT2) / 4;
var ART4 = ["window", "stat", "card", "slot", "desc", "pedestal"];
var KEY2 = (n) => `pf_${n}`;
var fmtDur = (sec) => {
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60);
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
};
function nine(s, key, x, y, w, h, l, r, t, b, k = 1) {
  return s.add.nineslice(x, y, key, null, w / k, h / k, l, r, t, b).setOrigin(0).setScale(k);
}
var ProfileModal = class extends Modal {
  constructor(scene) {
    super(scene, 420, 0.75);
    this.built = false;
  }
  ensureArt(cb) {
    const s = this.scene;
    const missing = ART4.filter((n) => !s.textures.exists(KEY2(n)));
    if (!missing.length) {
      cb();
      return;
    }
    missing.forEach((n) => s.load.image(KEY2(n), `assets/ui/profile/${n}.png`));
    s.load.once("complete", () => {
      ART4.forEach((n) => s.textures.exists(KEY2(n)) && s.textures.get(KEY2(n)).setFilter(Phaser.Textures.FilterMode.LINEAR));
      cb();
    });
    s.load.start();
  }
  build() {
    if (this.built) return;
    this.built = true;
    const s = this.scene;
    this.add(nine(s, KEY2("window"), X04, Y0, WW2, WH3, 90, 90, 150, 90, 1));
    if (s.textures.exists("rk_footer")) {
      const t = s.textures.get("rk_footer").getSourceImage();
      const k = 92 / t.height;
      this.add(s.add.nineslice(W18 / 2, PLATE_Y, "rk_footer", null, (WW2 - 60) / k, t.height, 130, 130, 0, 0).setScale(k));
    }
    this.name = s.add.text(W18 / 2, PLATE_Y, "", { fontFamily: TITLE_FONT, fontSize: fs(34), color: "#fff3c4" }).setOrigin(0.5).setStroke("#2a0c40", 7);
    this.sub = txt(s, W18 / 2, SUB_Y2, "", 18, "#e8d8ff").setOrigin(0.5).setStroke("#1a0830", 4);
    this.add([this.name, this.sub]);
    this.badges = badgeSlot(s, this, 46);
    this.statBoxes = [0, 1, 2, 3, 4, 5].map((i) => {
      const x = IX + i % 3 * (STAT_W + 12), y = STAT_Y + Math.floor(i / 3) * (STAT_H + 4);
      const b = nine(s, KEY2("stat"), x, y, STAT_W, STAT_H, 60, 60, 44, 30, 0.56);
      const l = txt(s, x + STAT_W / 2, y + 47, "", 14, "#e8dcff", true).setOrigin(0.5).setStroke("#1a0830", 3);
      const v = txt(s, x + STAT_W / 2, y + 72, "", 21, TXT.gold, true).setOrigin(0.5).setStroke("#1a0830", 4);
      this.add([b, l, v]);
      return { l, v };
    });
    this.sectionTitle = txt(s, IX, GRID_Y - 26, "", 20, TXT.gold, true).setOrigin(0, 0.5).setStroke("#1a0830", 4);
    this.add(this.sectionTitle);
    this.team = [0, 1, 2, 3, 4, 5].map((i) => {
      const x = IX + i % 3 * (CARD_W + 12), y = GRID_Y + Math.floor(i / 3) * (CARD_H4 + 32);
      const b = s.add.image(x, y, KEY2("card")).setOrigin(0).setDisplaySize(CARD_W, CARD_H4);
      const glow = s.add.circle(x + CARD_W / 2, y + CARD_H4 * 0.36, 50, 16777215, 0.18);
      const por = s.add.sprite(x + CARD_W / 2, y + CARD_H4 * 0.37, "hero0_down_0").setScale(3.4);
      const nm = txt(s, x + CARD_W / 2, y + CARD_H4 * 0.816, "", 15, TXT.main, true).setOrigin(0.5).setStroke("#1a0830", 5);
      const ln = txt(s, x + 6, y + CARD_H4 + 15, "", 14, "#f0e4ff", true).setOrigin(0, 0.5).setStroke("#1a0830", 4);
      const pw = txt(s, x + CARD_W - 6, y + CARD_H4 + 15, "", 14, TXT.gold, true).setOrigin(1, 0.5).setStroke("#1a0830", 4);
      b.setInteractive({ useHandCursor: true });
      b.on("pointerup", () => this.showHero(i));
      this.add([b, glow, por, ln, pw, nm]);
      return { parts: [b, glow, por, ln, pw, nm], b, glow, por, ln, pw, nm };
    });
    this.heroParts = [];
    const hp = (o) => {
      this.heroParts.push(o);
      this.add(o);
      return o;
    };
    this.backBtn = hp(new Button(s, IX + 104, GRID_Y - 26, 160, 44, STR.profBack, () => this.showTeam(), { fontSize: 18, color: COL.card, border: COL.border }));
    const pcx = IX + 128, feet = GRID_Y + 150;
    const ped = hp(s.add.image(pcx, feet, KEY2("pedestal")).setOrigin(0.5, 0.5));
    ped.setScale(208 / ped.width);
    this.bigPor = hp(s.add.sprite(pcx, feet - 58, "hero0_down_0").setScale(5.8));
    const tx = IX + 250;
    this.tx0 = tx;
    this.hName = hp(txt(s, tx, GRID_Y + 40, "", 26, TXT.gold, true).setOrigin(0, 0.5).setStroke("#1a0830", 5));
    this.hRole = hp(txt(s, tx, GRID_Y + 76, "", 18, TXT.main, true).setOrigin(0, 0.5).setStroke("#1a0830", 4));
    this.hLvl = hp(txt(s, tx, GRID_Y + 106, "", 18, TXT.main).setOrigin(0, 0.5).setStroke("#1a0830", 4));
    this.hPow = hp(txt(s, tx, GRID_Y + 138, "", 21, TXT.gold, true).setOrigin(0, 0.5).setStroke("#1a0830", 4));
    this.slots = GEAR_SLOTS.map((g, i) => {
      const x = IX + i % 5 * SLOT_STEP, y = GRID_Y + 232 + Math.floor(i / 5) * (SLOT2 + 8);
      const b = hp(s.add.image(x, y, KEY2("slot")).setOrigin(0).setDisplaySize(SLOT2, SLOT2));
      const tint = hp(s.add.circle(x + SLOT2 / 2, y + SLOT2 / 2, SLOT2 * 0.33, 16777215, 0));
      const ic = hp(s.add.image(x + SLOT2 / 2, y + SLOT2 / 2, `item_${g.type}_empty`).setDisplaySize(SLOT2 * 0.68, SLOT2 * 0.68));
      const pl = hp(txt(s, x + SLOT2 - 16, y + SLOT2 - 20, "", 15, "#ffe28a", true).setOrigin(1, 0.5).setStroke("#12081c", 4));
      b.setInteractive({ useHandCursor: true });
      b.on("pointerup", () => this.showItem(g.key));
      return { g, b, tint, ic, pl };
    });
    const iy = GRID_Y + 232 + 2 * (SLOT2 + 8) + 6, IH = 134;
    hp(nine(s, KEY2("desc"), IX - 12, iy, IW + 24, IH, 150, 150, 40, 40, IH / 172));
    const tl = IX + 92;
    this.textW = IW - 184;
    this.iTitle = hp(txt(s, tl, iy + 30, "", 19, TXT.main, true).setOrigin(0, 0.5).setStroke("#1a0830", 4));
    this.iSub = hp(txt(s, tl, iy + 53, "", 14, "#d8c8f0").setOrigin(0, 0.5));
    this.iLines = [0, 1, 2, 3, 4, 5].map((k) => hp(txt(s, tl + k % 2 * (this.textW / 2 + 6), iy + 77 + Math.floor(k / 2) * 21, "", 14, TXT.main).setOrigin(0, 0.5)));
    this.msg = txt(s, W18 / 2, GRID_Y + 200, "", 22, "#d8c8f0").setOrigin(0.5).setAlign("center").setWordWrapWidth(IW - 40);
    this.add(this.msg);
    this.add(new Button(s, W18 / 2, Y0 + WH3 - 44, 240, 62, STR.close, () => this.close(), { fontSize: 23, color: COL.card, border: COL.border }));
  }
  // id do jogador, apelido, texto da posição no ranking aberto e os selos dele
  show(id, nick, posText, badges = []) {
    this.open();
    this.ensureArt(() => {
      this.build();
      this.fill(id, nick, posText, badges);
    });
  }
  async fill(id, nick, posText, badges) {
    this.data = null;
    this.name.setText(nick || "").setX(W18 / 2);
    fit(this.name, WW2 - 240 - badges.length * 100);
    const bw = this.badges.set(badges, 0, 0);
    this.name.setX(W18 / 2 - (bw ? (bw + 12) / 2 : 0));
    this.badges.set(badges, this.name.x + this.name.displayWidth / 2 + 12, PLATE_Y);
    this.sub.setText(posText || "");
    this.statBoxes.forEach((b) => {
      b.l.setText("");
      b.v.setText("");
    });
    this.showTeam();
    this.msg.setText(STR.rankLoading).setVisible(true);
    this.team.forEach((t) => t.parts.forEach((o) => o.setVisible(false)));
    try {
      const { data, error } = await sb().from("profiles").select("nickname, stages_cleared, best_power, play_seconds, abyss_best, max_hero_level, colossus_week, colossus_week_dmg, showcase").eq("id", id).maybeSingle();
      if (error || !data) throw error || new Error("none");
      this.data = data;
      const wk = economy.weekIndex();
      const vals = [
        [STR.rankBoards.stages, fmt(data.stages_cleared)],
        [STR.rankBoards.power, fmtShort(data.best_power)],
        [STR.rankBoards.abyss, String(data.abyss_best)],
        [STR.rankBoards.level, String(data.max_hero_level)],
        [STR.rankBoards.colossus, data.colossus_week === wk ? fmtShort(data.colossus_week_dmg) : "0"],
        [STR.rankBoards.time, fmtDur(data.play_seconds)]
      ];
      this.statBoxes.forEach((b, i) => {
        fit(b.l.setText(vals[i][0]), STAT_W - 50);
        fit(b.v.setText(vals[i][1]), STAT_W - 46);
      });
      this.msg.setVisible(false);
      this.showTeam();
    } catch (e) {
      this.msg.setText(STR.rankError).setVisible(true);
    }
  }
  heroes() {
    return this.data?.showcase?.heroes || [];
  }
  showTeam() {
    this.heroParts.forEach((o) => o.setVisible(false));
    this.sectionTitle.setVisible(true).setText(STR.profTeam);
    const hs = this.heroes();
    this.team.forEach((t, i) => {
      const h = hs[i];
      t.parts.forEach((o) => o.setVisible(!!h));
      if (!h) return;
      t.glow.setFillStyle(RARITY_COLORS[h.q] ?? 16777215, 0.32);
      setHeroPortrait(t.por, { role: h.r, rarity: h.q, palette: h.pa });
      fit(t.nm.setText(h.n).setColor(RARITY_TEXT[h.q] || TXT.main), CARD_W * 0.62);
      fit(t.ln.setText(STR.profLevelShort(h.l)), CARD_W / 2 - 8);
      fit(t.pw.setText(fmtShort(h.pw)), CARD_W / 2 - 8);
    });
    if (this.data && !hs.length) this.msg.setText(STR.profNoTeam).setVisible(true);
  }
  showHero(i) {
    const h = this.heroes()[i];
    if (!h) return;
    this.hero = h;
    this.sectionTitle.setVisible(false);
    this.team.forEach((t) => t.parts.forEach((o) => o.setVisible(false)));
    this.heroParts.forEach((o) => o.setVisible(true));
    setHeroPortrait(this.bigPor, { role: h.r, rarity: h.q, palette: h.pa });
    fit(this.hName.setText(h.n).setColor(RARITY_TEXT[h.q] || TXT.gold), IX + IW - this.tx0);
    fit(this.hRole.setText(`${RARITY_NAMES[h.q] || ""} \xB7 ${ROLES2[h.r]?.name || ""}`).setColor(RARITY_TEXT[h.q] || TXT.main), IX + IW - this.tx0);
    this.hLvl.setText(STR.profLevel(h.l, h.aw));
    this.hPow.setText(STR.profPower(fmtShort(h.pw)));
    this.slots.forEach((sl) => {
      const g = h.g?.[sl.g.key];
      const key = g ? itemIcon(showcaseItem(g)) : `item_${sl.g.type}_empty`;
      if (this.scene.textures.exists(key)) sl.ic.setTexture(key).setDisplaySize(SLOT2 * 0.68, SLOT2 * 0.68);
      sl.ic.setAlpha(g ? 1 : 0.3);
      sl.tint.setFillStyle(g ? RARITY_COLORS[g.q] ?? 16777215 : 16777215, g ? 0.38 : 0);
      sl.pl.setText(g && g.p ? `+${g.p}` : "");
    });
    const first = GEAR_SLOTS.find((g) => h.g?.[g.key]);
    this.showItem(first ? first.key : null);
  }
  showItem(key) {
    const g = key && this.hero?.g?.[key];
    this.slots.forEach((sl) => sl.b.setTint(sl.g.key === key && g ? 16773296 : 16777215));
    if (!g) {
      this.iTitle.setText(STR.profNoItem).setColor("#d8c8f0");
      this.iSub.setText("");
      this.iLines.forEach((t) => t.setText(""));
      return;
    }
    const it = showcaseItem(g);
    fit(this.iTitle.setText(itemTitle(it)).setColor(RARITY_TEXT[it.rarity] || TXT.main), this.textW);
    const set = it.set && SETS[it.set] ? ` \xB7 ${STR.profSet(SETS[it.set].name)}` : "";
    fit(this.iSub.setText(itemSubtitle(it) + set), this.textW);
    const lines = itemStatLines(it);
    this.iLines.forEach((t, k) => {
      const l = lines[k];
      fit(t.setText(l ? l.text : "").setColor(l?.main ? TXT.gold : TXT.main), this.textW / 2 - 6);
    });
  }
};

// src/ui/RankingPanel.js
var W19 = BALANCE.screen.width;
var ART5 = ["bg", "banner", "podium", "medal_gold", "medal_silver", "medal_bronze", "crown", "row", "row_me", "footer"];
var KEY3 = (n) => `rk_${n}`;
var LIST_Y2 = 688;
var ROW_H4 = 50;
var LIST_N = 9;
var POD = { y: 452, w: 600 };
var BOARDS = [
  { id: "stages", col: "stages_cleared", show: (n) => STR.rankStagesN(n) },
  { id: "power", col: "best_power", show: (n) => fmtShort(n) },
  { id: "abyss", col: "abyss_best", show: (n) => STR.rankAbyssN(n) },
  { id: "level", col: "max_hero_level", show: (n) => STR.rankLevelN(n) },
  { id: "colossus", col: "colossus_week_dmg", week: true, show: (n) => fmtShort(n) },
  { id: "time", col: "play_seconds", show: (n) => fmtDur(n) }
];
var STEPS = [
  // lugar, x relativo e topo do degrau (px da arte, de 326)
  { place: 1, fx: 0.5, top: 4, medal: "medal_gold" },
  { place: 2, fx: 0.18, top: 78, medal: "medal_silver" },
  { place: 3, fx: 0.81, top: 99, medal: "medal_bronze" }
];
var RankingPanel = class extends Panel {
  constructor(scene, { onClose }) {
    super(scene, STR.rankTitle, onClose);
    this.built = false;
    this.board = BOARDS[0];
    this.profile = new ProfileModal(scene);
    this.onOpen = () => this.ensureArt(() => {
      this.build();
      this.load();
    });
  }
  // A arte da tela só é baixada na primeira vez que o ranking abre.
  ensureArt(cb) {
    const s = this.scene;
    const missing = ART5.filter((n) => !s.textures.exists(KEY3(n)));
    if (!this.triedBadges) {
      this.triedBadges = true;
      BADGE_ART.filter((n) => !s.textures.exists(badgeKey(n))).forEach((n) => missing.push(n));
    }
    if (!missing.length) {
      cb();
      return;
    }
    missing.forEach((n) => s.load.image(KEY3(n), `assets/ui/ranking/${n}.${n === "bg" ? "jpg" : "png"}`));
    s.load.once("complete", () => {
      ART5.forEach((n) => s.textures.exists(KEY3(n)) && s.textures.get(KEY3(n)).setFilter(Phaser.Textures.FilterMode.LINEAR));
      cb();
    });
    s.load.start();
  }
  build() {
    if (this.built) return;
    this.built = true;
    const s = this.scene;
    const bg = s.add.image(W19 / 2, 0, KEY3("bg")).setOrigin(0.5, 0);
    bg.setScale(W19 / bg.width);
    this.addAt(bg, 1);
    this.titleText.setVisible(false);
    const ban = s.add.image(W19 / 2, 30, KEY3("banner")).setOrigin(0.5, 0);
    ban.setScale(520 / ban.width);
    const banMid = 30 + ban.displayHeight * 0.6;
    const title = s.add.text(W19 / 2, banMid, STR.rankTitle, { fontFamily: TITLE_FONT, fontSize: fs(40), color: "#fff3c4" }).setOrigin(0.5).setStroke("#3a1060", 7).setShadow(0, 3, "rgba(0,0,0,0.45)", 4, true, true);
    this.add([ban, title]);
    const slice = (key, x, y, w, h, edge) => {
      const t = s.textures.get(key).getSourceImage();
      const kk = h / t.height;
      return s.add.nineslice(x, y, key, null, w / kk, t.height, edge, edge, 0, 0).setScale(kk);
    };
    this.slice = slice;
    this.chips = BOARDS.map((b, i) => {
      const x = 21 + 55 + i * 113, y = 30 + ban.displayHeight + 32;
      const off = slice(KEY3("row"), x, y, 110, 50, 60);
      const on = slice(KEY3("row_me"), x, y, 116, 50 * 197 / 143, 64).setVisible(false);
      const label = txt(s, x, y, STR.rankBoards[b.id], 17, "#e8d8ff", true).setOrigin(0.5).setStroke("#1a0830", 4);
      fit(label, 96);
      off.setInteractive({ useHandCursor: true });
      off.on("pointerup", () => {
        if (this.board !== b) {
          this.board = b;
          this.paintChips();
          this.load();
        }
      });
      this.add([off, on, label]);
      return { b, off, on, label };
    });
    this.paintChips();
    const pod = s.add.image(W19 / 2, POD.y, KEY3("podium")).setOrigin(0.5, 0);
    const k = POD.w / pod.width;
    pod.setScale(k);
    this.add(pod);
    this.podium = STEPS.map((st) => {
      const x = W19 / 2 - POD.w / 2 + POD.w * st.fx;
      const topY = POD.y + st.top * k;
      const medal = s.add.image(x, topY - 4, KEY3(st.medal)).setOrigin(0.5, 1);
      medal.setScale(98 / medal.width);
      const discY = medal.y - medal.displayHeight * 0.6;
      const num = s.add.text(x, discY, String(st.place), { fontFamily: TITLE_FONT, fontSize: fs(38), color: "#3a1a04" }).setOrigin(0.5).setStroke("#fff2c0", 4);
      const frontY = POD.y + (st.place === 1 ? 0.52 : 0.64) * pod.displayHeight;
      const plate = slice(KEY3("row"), x, frontY, st.place === 1 ? 176 : 168, 70, 70);
      const name = txt(s, x, frontY - 11, "", 20, "#ffffff", true).setOrigin(0.5).setStroke("#1a0830", 5);
      const stg = txt(s, x, frontY + 15, "", 15, "#ffd86a", true).setOrigin(0.5).setStroke("#1a0830", 4);
      plate.setInteractive({ useHandCursor: true });
      plate.on("pointerup", () => this.openProfile(st.place - 1));
      this.add([medal, num, plate, name, stg]);
      const badges = badgeSlot(s, this, 30);
      if (st.place === 1) {
        const crown = s.add.image(x, medal.y - medal.displayHeight - 8, KEY3("crown")).setOrigin(0.5, 1);
        crown.setScale(84 / crown.width);
        this.add(crown);
        s.tweens.add({ targets: crown, y: crown.y - 8, angle: { from: -4, to: 4 }, duration: 1400, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
        s.tweens.add({ targets: medal, scale: medal.scale * 1.05, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      }
      return { medal, num, plate, name, stg, badges, frontY, x, place: st.place };
    });
    this.rows = [];
    for (let i = 0; i < LIST_N; i++) {
      const y = LIST_Y2 + i * ROW_H4 + ROW_H4 / 2;
      const fr = slice(KEY3("row"), W19 / 2, y, 676, ROW_H4 - 4, 90);
      const frMe = slice(KEY3("row_me"), W19 / 2, y, 700, (ROW_H4 - 4) * 197 / 143, 95).setVisible(false);
      const pos = txt(s, 70, y, "", 22, "#ffe9a8", true).setOrigin(0.5).setStroke("#2a0c40", 4);
      const name = txt(s, 104, y, "", 21, TXT.main, true).setOrigin(0, 0.5).setStroke("#2a0c40", 4);
      const st = txt(s, 612, y, "", 20, TXT.gold, true).setOrigin(1, 0.5).setStroke("#2a0c40", 4);
      const pw = txt(s, 640, y, "\u203A", 26, "#e8d8ff", true).setOrigin(0.5).setStroke("#2a0c40", 4);
      [fr, frMe].forEach((f) => {
        f.setInteractive({ useHandCursor: true });
        f.on("pointerup", () => this.openProfile(i + 3));
      });
      this.add([fr, frMe, pos, name, st, pw]);
      this.rows.push({ fr, frMe, pos, name, st, pw, y, badges: badgeSlot(s, this, 30) });
    }
    const fy = LIST_Y2 + LIST_N * ROW_H4 + 46;
    this.footer = slice(KEY3("footer"), W19 / 2, fy, 690, 84, 130);
    this.me = txt(s, W19 / 2, fy, "", 21, "#fff3c4", true).setOrigin(0.5).setStroke("#2a0c40", 5);
    this.msg = txt(s, W19 / 2, LIST_Y2 + 150, "", 24, "#e8d8ff").setOrigin(0.5).setAlign("center").setWordWrapWidth(W19 - 120).setStroke("#1a0830", 4);
    this.loginBtn = new Button(s, W19 / 2, LIST_Y2 + 290, W19 - 180, 84, STR.accountLogin, () => {
      SaveSystem.save(economy);
      try {
        localStorage.removeItem(GUEST_KEY);
      } catch (e) {
      }
      window.location.reload();
    }, { fontSize: 24, color: COL.card, border: COL.border });
    this.add([this.footer, this.me, this.msg, this.loginBtn]);
  }
  paintChips() {
    this.chips?.forEach((c) => {
      const on = c.b === this.board;
      c.on.setVisible(on);
      c.off.setVisible(!on);
      c.label.setColor(on ? "#ffe28a" : "#e8d8ff");
    });
  }
  openProfile(i) {
    const d = this.entries?.[i];
    if (!d) return;
    this.profile.show(d.id, d.nickname, STR.profPos(i + 1, STR.rankBoards[this.board.id]), badgesOf(d));
  }
  setPodium(list, meId) {
    this.podium.forEach((p) => {
      const d = list[p.place - 1];
      p.medal.setAlpha(d ? 1 : 0.45);
      p.num.setAlpha(d ? 1 : 0.45);
      p.plate.setAlpha(d ? 1 : 0.6);
      fit(p.name.setText(d ? d.nickname : "\u2014").setColor(d && d.id === meId ? "#ffe28a" : "#ffffff"), 150);
      fit(p.stg.setText(d ? this.board.show(d[this.board.col]) : ""), 150);
      p.badges.set(badgesOf(d), p.x, p.frontY - 50, 0.5);
    });
  }
  setRows(list, meId) {
    this.rows.forEach((r, i) => {
      const d = list[i + 3];
      const vis = !!d;
      const mine = vis && d.id === meId;
      r.fr.setVisible(vis && !mine);
      r.frMe.setVisible(mine);
      [r.pos, r.name, r.st, r.pw].forEach((o) => o.setVisible(vis));
      const bl = vis ? badgesOf(d) : [];
      if (!vis) {
        r.badges.set([], 0, 0);
        return;
      }
      r.pos.setText(String(i + 4));
      fit(r.name.setText(d.nickname).setColor(mine ? "#ffe28a" : TXT.main), 330 - bl.length * 68);
      r.badges.set(bl, r.name.x + r.name.displayWidth + 10, r.y);
      fit(r.st.setText(this.board.show(d[this.board.col])), 200);
    });
  }
  async load() {
    this.loginBtn.setVisible(false);
    this.msg.setVisible(false);
    this.setRows([], null);
    if (!Cloud.online) {
      this.setPodium([], null);
      this.footer.setVisible(false);
      this.me.setVisible(false);
      this.msg.setText(STR.rankGuest).setVisible(true);
      this.loginBtn.setVisible(true);
      return;
    }
    this.footer.setVisible(true);
    this.me.setVisible(true).setText(STR.rankLoading);
    SaveSystem.save(economy);
    try {
      await Cloud.flush();
    } catch (e) {
    }
    try {
      const c = sb();
      const B = this.board;
      const wk = economy.weekIndex();
      let q = c.from("profiles").select("id, nickname, stages_cleared, best_power, play_seconds, abyss_best, max_hero_level, colossus_week, colossus_week_dmg, premium_until, pass_elite_season");
      if (B.week) q = q.eq("colossus_week", wk).gt(B.col, 0);
      q = q.order(B.col, { ascending: false });
      if (B.col !== "stages_cleared") q = q.order("stages_cleared", { ascending: false });
      if (B.col !== "best_power") q = q.order("best_power", { ascending: false });
      const { data, error } = await q.limit(3 + LIST_N);
      if (error) throw error;
      this.entries = data;
      const meId = Cloud.user?.id;
      let me = data.find((p) => p.id === meId);
      if (!me && meId) {
        const r = await c.from("profiles").select("id, nickname, stages_cleared, best_power, play_seconds, abyss_best, max_hero_level, colossus_week, colossus_week_dmg, premium_until, pass_elite_season").eq("id", meId).maybeSingle();
        me = r.data;
      }
      const myVal = me ? B.week && me.colossus_week !== wk ? 0 : me[B.col] : 0;
      let pos = data.findIndex((p) => p.id === meId) + 1;
      if (!pos && me) {
        let a = c.from("profiles").select("id", { count: "exact", head: true }).gt(B.col, myVal);
        if (B.week) a = a.eq("colossus_week", wk);
        pos = ((await a).count || 0) + 1;
      }
      this.setPodium(data, meId);
      this.setRows(data, meId);
      fit(this.me.setText(me ? STR.rankMeBoard(pos, me.nickname, B.show(myVal)) : ""), 600);
      if (!data.length) this.msg.setText(STR.rankEmpty).setVisible(true);
    } catch (e) {
      this.me.setText("");
      this.msg.setText(STR.rankError).setVisible(true);
    }
  }
};

// src/ui/Toast.js
var Toast = class extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.bg = frame(scene, 0, 0, 100, 64, 1182238, 0.92).setStrokeStyle(3, 11041312);
    this.text = scene.add.text(0, 0, "", {
      fontFamily: FONT,
      fontSize: fs(22),
      color: TXT.main,
      align: "center",
      wordWrap: { width: 620 }
    }).setOrigin(0.5);
    this.add([this.bg, this.text]);
    this.setDepth(500).setAlpha(0).setVisible(false);
    scene.add.existing(this);
  }
  show(message, ms = 1800) {
    this.text.setText(message);
    this.bg.resize(this.text.width + 48, this.text.height + 28);
    this.scene.tweens.killTweensOf(this);
    this.setVisible(true).setAlpha(0).setScale(0.9);
    this.scene.tweens.add({ targets: this, alpha: 1, scale: 1, duration: 150 });
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      delay: ms,
      duration: 250,
      onComplete: () => this.setVisible(false)
    });
  }
};

// src/ui/Dock.js
var L3 = BALANCE.layout;
var W20 = BALANCE.screen.width;
var PAD = 14;
var ROW_Y = L3.dockY + 68;
var CARDS_Y = L3.dockY + 128;
var CARDS_H = 196;
var ACT_Y = L3.dockY + 334;
var ACT_H = 80;
var Dock = class {
  constructor(scene, statusOf, onTap, actions = {}) {
    this.scene = scene;
    this.statusOf = statusOf;
    this.onTap = onTap;
    this.actions = actions;
    this.viewTeam = null;
    this.band = ironBand(scene, 0, L3.dockY, W20, L3.dockH);
    this.layer = scene.add.container(0, 0);
    this.cards = [];
    this.built = -1;
    this.buildTeamRow();
    this.buildToday();
    this.refresh();
  }
  // ---------- Equipes (Campanha / Colosso / Abismo) e Poder ----------
  buildTeamRow() {
    const s = this.scene;
    this.teamChips = [0, 1, 2].map((t) => {
      const x = PAD + t * 70;
      const bg = frame(s, x, ROW_Y, 62, 48, 1182238).setOrigin(0).setStrokeStyle(3, 4863e3);
      const label = s.add.image(x + 31, ROW_Y + 24, ["pp_ic_stage", "pp_ic_colossus", "pp_ic_abyss"][t]);
      label.setScale(38 / Math.max(label.width, label.height));
      const lock = s.add.image(x + 56, ROW_Y + 4, "icon_lock").setScale(2.6);
      const field = s.add.circle(x + 8, ROW_Y + 8, 6, 7328619).setStrokeStyle(2, 1182238);
      bg.setInteractive({ useHandCursor: true }).on("pointerup", () => this.tapTeam(t));
      return { bg, label, lock, field };
    });
    const px = PAD + 3 * 70 + 6;
    const pw = W20 - PAD - px;
    this.powerBg = frame(s, px, ROW_Y, pw, 48, 1182238).setOrigin(0).setStrokeStyle(3, 8016920);
    this.powerLabel = txt(s, px + 18, ROW_Y + 24, STR.teamPowerLabel, 17, TXT.dim).setOrigin(0, 0.5);
    this.powerNeed = txt(s, px + pw - 14, ROW_Y + 25, "", 18, TXT.dim, true).setOrigin(1, 0.5);
    this.powerHave = txt(s, px + pw - 14, ROW_Y + 24, "", 24, TXT.good, true).setOrigin(1, 0.5);
    this.powerBg.setInteractive({ useHandCursor: true }).on("pointerup", () => this.actions.onPowerTap?.(this.powerState));
  }
  tapTeam(t) {
    if (!economy.teamUnlocked(t)) {
      this.actions.onTeamLocked?.(t);
      return;
    }
    this.viewTeam = t === economy.activeTeam ? null : t;
    this.refresh();
  }
  shownTeam() {
    const t = this.viewTeam ?? economy.activeTeam;
    return economy.teamUnlocked(t) ? t : economy.activeTeam;
  }
  refreshTeamRow() {
    const shown = this.shownTeam();
    this.teamChips.forEach((c, t) => {
      const open = economy.teamUnlocked(t);
      const onField = t === economy.activeTeam;
      const viewing = t === shown;
      c.lock.setVisible(!open);
      c.field.setVisible(open && onField && economy.mode !== "idle");
      if (viewing) c.bg.setFillStyle(15775792).setStrokeStyle(3, 6961670);
      else c.bg.setFillStyle(1182238).setStrokeStyle(3, open ? 8016920 : 3811864);
      c.label.setAlpha(open ? 1 : 0.4);
    });
    const have = teamPower(shown);
    if (economy.mode === "campaign" && shown === 0) {
      const need = recommendedPower();
      const state = have >= need ? "good" : have >= need * BALANCE.power.warn ? "close" : "hard";
      this.powerState = state;
      this.powerNeed.setText(`/ ${fmt(need)}`).setVisible(true);
      this.powerHave.setText(fmt(have)).setColor({ good: "#7fe07a", close: "#ffd34d", hard: "#ff6b5a" }[state]);
      this.powerHave.setX(this.powerNeed.x - this.powerNeed.displayWidth - 8);
    } else {
      this.powerState = null;
      this.powerNeed.setVisible(false);
      this.powerHave.setText(fmt(have)).setColor(TXT.gold).setX(this.powerNeed.x);
    }
  }
  // ---------- Faixa "Hoje" ----------
  // Esquerda: missão do dia em andamento (dourada quando o prêmio está pronto). Direita: desafios do dia,
  // trocando sozinho entre Colosso, Abismo e Passe. Só mostra e leva ao lugar: nada é feito por aqui.
  buildToday() {
    const s = this.scene;
    const gap = 10;
    const w = (W20 - PAD * 2 - gap) / 2;
    this.todayMission = this.todayChip(PAD, w, () => this.actions.onMissionTap?.());
    this.todayChallenge = this.todayChip(PAD + w + gap, w, () => this.actions.onChallengeTap?.(this.challengeKind));
    this.dots = [0, 1, 2].map(() => s.add.circle(0, ACT_Y + 16, 5, 5916280));
    this.page = 0;
    s.time.addEvent({ delay: 4e3, loop: true, callback: () => {
      this.page += 1;
      this.refreshToday();
    } });
  }
  todayChip(x, w, onTap) {
    const s = this.scene;
    const c = { x, w };
    c.glow = s.add.rectangle(x + w / 2, ACT_Y + ACT_H / 2, w + 10, ACT_H + 10, 16762960, 0.25).setVisible(false);
    c.bg = frame(s, x, ACT_Y, w, ACT_H, COL.card).setOrigin(0).setStrokeStyle(3, 8016920);
    c.icon = s.add.image(x + 38, ACT_Y + ACT_H / 2, "icon_trophy").setScale(3.4);
    c.title = txt(s, x + 72, ACT_Y + 17, "", 15, TXT.dim).setOrigin(0, 0.5);
    c.main = txt(s, x + 72, ACT_Y + 40, "", 19, TXT.main, true).setOrigin(0, 0.5);
    c.count = txt(s, x + w - 14, ACT_Y + 40, "", 17, TXT.gold, true).setOrigin(1, 0.5);
    c.bar = new ProgressBar(s, x + 72, ACT_Y + 63, w - 86, 11);
    c.bg.setInteractive({ useHandCursor: true }).on("pointerup", onTap);
    return c;
  }
  setChip(c, { icon, iconFrame, scale = 3.4, title, main, count = "", ratio = 0, ready = false }) {
    if (iconFrame) c.icon.setTexture(icon, iconFrame).setDisplaySize(54, 54);
    else c.icon.setTexture(icon).setScale(scale * 1.2);
    fit(c.title.setText(title).setColor(ready ? TXT.gold : TXT.dim), c.w - 120);
    c.count.setText(count);
    fit(c.main.setText(main).setColor(ready ? TXT.gold : TXT.main), c.w - 86 - (count ? c.count.width + 10 : 0));
    c.bar.setValue(ratio, ready ? 16762950 : 7328619);
    c.bg.setFillStyle(ready ? 4598031 : COL.card).setStrokeStyle(3, ready ? 16767082 : 8016920);
    c.glow.setVisible(ready);
    if (ready && !c.pulse) c.pulse = this.scene.tweens.add({ targets: c.glow, alpha: 0.05, duration: 700, yoyo: true, repeat: -1 });
    else if (!ready && c.pulse) {
      c.pulse.stop();
      c.pulse = null;
    }
  }
  refreshToday() {
    const t = this.actions.today?.();
    if (!t) return;
    this.setChip(this.todayMission, t.mission);
    const list = t.challenges;
    const cur = list[this.page % list.length];
    this.challengeKind = cur.kind;
    this.setChip(this.todayChallenge, cur);
    const c = this.todayChallenge;
    this.dots.forEach((d, k) => {
      d.setVisible(k < list.length && list.length > 1);
      d.setPosition(c.x + c.w - 16 - (list.length - 1 - k) * 13, ACT_Y + 16);
      d.setFillStyle(k === this.page % list.length ? 16767082 : 5916280);
    });
  }
  // ---------- Cartões ----------
  build(n) {
    this.layer.removeAll(true);
    this.cards = [];
    this.built = n;
    const s = this.scene;
    const kind = n <= 3 ? "big" : n <= 6 ? "mid" : "small";
    const gap = kind === "big" ? 10 : 6;
    const cols = n <= 3 ? 3 : n;
    const cw = (W20 - PAD * 2 - (cols - 1) * gap) / cols;
    for (let i = 0; i < n; i++) {
      const x0 = PAD + i * (cw + gap);
      const y0 = CARDS_Y;
      const ch = CARDS_H;
      const bg = frame(s, x0, y0, cw, ch, COL.card).setOrigin(0).setStrokeStyle(3, COL.border);
      const c = { bg, hero: null, kind };
      const cx = x0 + cw / 2;
      const big = kind === "big";
      const mid = kind === "mid";
      const scale = big ? 4.1 : mid ? 3.8 : Math.min(3.1, (cw - 10) / 16);
      const H3 = 20 * scale;
      const top = big ? 36 : 36 + Math.max(0, (112 - H3) / 2);
      const py = y0 + top + 0.7 * H3;
      const footY = top + H3;
      c.lvBg = frame(s, cx, y0 + 18, big ? 70 : Math.min(60, cw - 10), 26, 1182238).setStrokeStyle(2, 8016920);
      c.lv = txt(s, cx, y0 + 18, "", big ? 15 : 13, TXT.gold, true).setOrigin(0.5);
      c.shadow = s.add.ellipse(cx, y0 + footY - 2, big ? 64 : cw * 0.5, big ? 12 : 10, 0, 0.35);
      c.portrait = s.add.sprite(cx, py, "hero0_down_0").setScale(scale);
      c.home = s.add.image(cx, y0 + footY - H3 * 0.3, "icon_house").setDisplaySize(big ? 62 : mid ? 46 : 38, big ? 62 : mid ? 46 : 38);
      c.parts = [c.shadow, c.portrait, c.home, c.lvBg, c.lv];
      if (big) {
        c.role = s.add.image(x0 + 24, y0 + 22, "role_attacker").setScale(3.2);
        c.name = txt(s, cx, y0 + 140, "", 16, TXT.main, true).setOrigin(0.5);
        c.parts.push(c.role, c.name);
      }
      c.atk = txt(s, cx, y0 + (big ? 162 : 160), "", big ? 15 : mid ? 14 : 12, "#ffb66b", true).setOrigin(0.5);
      c.bar = new ProgressBar(s, x0 + 10, y0 + 180, cw - 20, big ? 12 : 10);
      c.empty = txt(s, cx, y0 + ch / 2, big ? STR.emptySlot : "\u2013", big ? 18 : 22, TXT.dim).setOrigin(0.5);
      c.parts.push(c.atk, c.bar);
      c.nameW = cw - 16;
      bg.setInteractive({ useHandCursor: true });
      bg.on("pointerup", () => this.onTap(this.shownTeam(), i, c.hero));
      this.layer.add([bg, ...c.parts, c.empty]);
      this.cards.push(c);
    }
  }
  refresh() {
    const slots = economy.teamSlots;
    if (slots !== this.built) this.build(slots);
    if (this.viewTeam === economy.activeTeam) this.viewTeam = null;
    const team = this.shownTeam();
    const members = economy.teamMembers(team);
    this.refreshTeamRow();
    this.cards.forEach((c, i) => {
      const h = members[i] || null;
      c.hero = h;
      c.parts.forEach((o) => o.setVisible(!!h));
      c.empty.setVisible(!h);
      if (!h) {
        c.bg.setStrokeStyle(3, COL.border).setAlpha(0.6).setFillStyle(COL.card);
        return;
      }
      c.bg.setStrokeStyle(3, h.rarity > 0 ? RARITY_COLORS[h.rarity] : COL.border).setAlpha(1);
      const s = this.scene;
      setHeroPortrait(c.portrait, h);
      const ratio = h.energy / maxEnergy(h);
      c.bar.setValue(ratio, energyColor(ratio));
      const away = team === economy.activeTeam && !this.scene.battle.field.has(h.uid) && economy.mode !== "idle";
      const tired = heroAnim(h, "tired");
      const playing = c.portrait.anims?.currentAnim?.key;
      if (away && s.anims.exists(tired)) {
        if (playing !== tired) c.portrait.play(tired);
      } else if (playing === tired) {
        c.portrait.stop();
        setHeroPortrait(c.portrait, h);
      }
      c.portrait.setAlpha(1);
      c.shadow.setAlpha(away ? 0.2 : 0.35);
      c.home.setVisible(false);
      c.bg.setFillStyle(away ? 4855334 : COL.card);
      c.lv.setText(STR.levelShort(h.level));
      c.atk.setText(STR.cardAtk(fmt(statsOf(h).attack)));
      fit(c.atk, c.nameW);
      if (c.kind === "big") {
        fit(c.name.setText(h.name), c.nameW);
        c.role.setTexture(`role_${h.role}`);
      }
    });
    this.refreshToday();
  }
  // Compatível com quem chamava os botões antigos (ouro e gaiolas mudaram).
  refreshActions() {
    this.refreshToday();
  }
};

// src/ui/TeamPicker.js
var W21 = BALANCE.screen.width;
var PER_PAGE6 = 6;
var ROW_H5 = 104;
var LIST_Y3 = 420;
var TeamPicker = class extends Modal {
  constructor(scene, { onDetail, onDone }) {
    super(scene, 360);
    const s = scene;
    this.onDetail = onDetail;
    this.onDone = onDone;
    this.page = 0;
    this.panel = frame(s, 40, 120, W21 - 80, 1060, COL.panel).setOrigin(0).setStrokeStyle(4, COL.gold);
    this.panel.setInteractive();
    this.title = txt(s, 70, 170, "", 28, TXT.gold).setOrigin(0, 0.5);
    this.closeBtn = new Button(s, W21 - 130, 170, 140, 56, STR.close, () => this.close(), { fontSize: 20, color: COL.card, border: COL.border });
    this.add([this.panel, this.title, this.closeBtn]);
    this.curBg = frame(s, 64, 214, W21 - 128, 120, COL.card).setOrigin(0).setStrokeStyle(3, COL.border);
    this.curPortrait = s.add.sprite(112, 276, "hero0_down_0").setScale(3.2);
    this.curName = txt(s, 160, 250, "", 22, TXT.main, true).setOrigin(0, 0.5);
    this.curInfo = txt(s, 160, 280, "", 16, TXT.dim).setOrigin(0, 0.5);
    this.curPower = txt(s, 160, 306, "", 16, TXT.gold).setOrigin(0, 0.5);
    this.detailBtn = new Button(s, 560, 248, 170, 50, STR.pickerDetail, () => {
      const h = this.current;
      this.close();
      if (h) this.onDetail(h);
    }, {
      fontSize: 18,
      color: COL.royal,
      border: COL.royalBorder
    });
    this.removeBtn = new Button(s, 560, 304, 170, 46, STR.pickerRemove, () => this.removeCurrent(), {
      fontSize: 16,
      color: COL.card,
      border: COL.border
    });
    this.emptyCur = txt(s, W21 / 2, 274, STR.pickerEmptySlot, 22, TXT.dim).setOrigin(0.5);
    this.curParts = [this.curPortrait, this.curName, this.curInfo, this.curPower, this.detailBtn, this.removeBtn];
    this.add([this.curBg, ...this.curParts, this.emptyCur]);
    this.listTitle = txt(s, 70, 380, STR.pickerListTitle, 21, TXT.main, true).setOrigin(0, 0.5);
    this.none = txt(s, W21 / 2, 640, STR.pickerNone, 20, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W21 - 160);
    this.add([this.listTitle, this.none]);
    this.rows = [];
    for (let i = 0; i < PER_PAGE6; i++) {
      const y = LIST_Y3 + i * ROW_H5;
      const bg = frame(s, 64, y, W21 - 128, ROW_H5 - 10, COL.card).setOrigin(0).setStrokeStyle(3, COL.border);
      const portrait = s.add.sprite(108, y + 46, "hero0_down_0").setScale(2.7);
      const name = txt(s, 150, y + 26, "", 20, TXT.main, true).setOrigin(0, 0.5);
      const info = txt(s, 150, y + 52, "", 15, TXT.dim).setOrigin(0, 0.5);
      const power = txt(s, 150, y + 74, "", 15, TXT.gold).setOrigin(0, 0.5);
      const tagBg = frame(s, W21 - 84, y + 30, 120, 34, 1182238).setOrigin(1, 0.5).setStrokeStyle(2, 8016920);
      const tag = txt(s, W21 - 144, y + 30, "", 15, TXT.dim, true).setOrigin(0.5);
      const go = txt(s, W21 - 96, y + 68, STR.pickerPut, 16, TXT.good, true).setOrigin(1, 0.5);
      const row = { bg, portrait, name, info, power, tagBg, tag, go, hero: null };
      bg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
        if (row.hero) this.pick(row.hero);
      });
      this.add([bg, portrait, name, info, power, tagBg, tag, go]);
      this.rows.push(row);
    }
    this.pageText = txt(s, W21 / 2, 1110, "", 22, TXT.dim).setOrigin(0.5);
    this.prevBtn = new Button(s, 240, 1110, 120, 54, "<", () => this.turn(-1), { fontSize: 26, color: COL.card, border: COL.border });
    this.nextBtn = new Button(s, 480, 1110, 120, 54, ">", () => this.turn(1), { fontSize: 26, color: COL.card, border: COL.border });
    this.add([this.pageText, this.prevBtn, this.nextBtn]);
  }
  // team: 0..2 · slot: posição do cartão · current: herói da vaga (ou null)
  show(team, slot, current) {
    this.team = team;
    this.slot = slot;
    this.current = current || null;
    this.page = 0;
    this.refresh();
    this.open();
  }
  candidates() {
    return economy.heroes.filter((h) => !economy.inTeam(h, this.team) && !economy.onExpedition(h.uid)).map((h) => ({ h, p: statsOf(h).power })).sort((a, b) => b.p - a.p).map((x) => x.h);
  }
  turn(d) {
    const pages = Math.max(1, Math.ceil(this.candidates().length / PER_PAGE6));
    this.page = Phaser.Math.Wrap(this.page + d, 0, pages);
    this.refresh();
  }
  pick(h) {
    if (!placeInTeam(h, this.team, this.current)) {
      this.scene.toast.show(STR.pickerFull, 1600);
      return;
    }
    this.close();
    this.onDone?.(STR.pickerPlaced(h.name, this.team));
  }
  removeCurrent() {
    const h = this.current;
    if (!h) return;
    if (this.team === 0) assignTeam(h, null);
    else setFormation(h, this.team, false);
    this.close();
    this.onDone?.(STR.pickerRemoved(h.name));
  }
  heroInfo(h) {
    return `${RARITY_NAMES[h.rarity]} \xB7 ${ROLES2[h.role]?.name ?? ""} \xB7 ${STR.levelShort(h.level)}`;
  }
  refresh() {
    this.title.setText(STR.pickerTitle(TEAM_NAMES[this.team], this.slot + 1));
    const cur = this.current;
    this.curParts.forEach((o) => o.setVisible(!!cur));
    this.emptyCur.setVisible(!cur);
    if (cur) {
      setHeroPortrait(this.curPortrait, cur);
      fit(this.curName.setText(cur.name), 300);
      this.curInfo.setText(this.heroInfo(cur)).setColor(RARITY_TEXT[cur.rarity]);
      this.curPower.setText(STR.pickerPower(fmt(statsOf(cur).power)));
      this.curBg.setStrokeStyle(3, cur.rarity > 0 ? RARITY_COLORS[cur.rarity] : COL.border);
    } else this.curBg.setStrokeStyle(3, COL.border);
    const all = this.candidates();
    const pages = Math.max(1, Math.ceil(all.length / PER_PAGE6));
    this.page = Math.min(this.page, pages - 1);
    this.none.setVisible(all.length === 0);
    this.pageText.setText(`${this.page + 1}/${pages}`);
    [this.prevBtn, this.nextBtn, this.pageText].forEach((o) => o.setVisible(pages > 1));
    const slice = all.slice(this.page * PER_PAGE6, (this.page + 1) * PER_PAGE6);
    this.rows.forEach((r, i) => {
      const h = slice[i] || null;
      r.hero = h;
      [r.bg, r.portrait, r.name, r.info, r.power, r.tagBg, r.tag, r.go].forEach((o) => o.setVisible(!!h));
      if (!h) return;
      setHeroPortrait(r.portrait, h);
      r.bg.setStrokeStyle(3, h.rarity > 0 ? RARITY_COLORS[h.rarity] : COL.border);
      fit(r.name.setText(h.name), 300);
      r.info.setText(this.heroInfo(h)).setColor(RARITY_TEXT[h.rarity]);
      r.power.setText(STR.pickerPower(fmt(statsOf(h).power)));
      const ins = [0, 1, 2].filter((t) => economy.inTeam(h, t));
      fit(r.tag.setText(ins.length ? ins.map((t) => TEAM_NAMES[t]).join(" \xB7 ") : STR.pickerNoTeam), 110);
      r.tag.setColor(ins.length ? TXT.gold : TXT.dim);
      r.go.setText(cur ? STR.pickerSwap : STR.pickerPut);
    });
  }
};

// src/ui/HeroesPanel.js
var W22 = BALANCE.screen.width;
var LIST_Y4 = 400;
var ROW_H6 = 104;
var PER_PAGE7 = Math.max(5, Math.floor((BALANCE.layout.tabsY - BALANCE.layout.arenaY - LIST_Y4 - 20) / ROW_H6));
var HeroesPanel = class extends Panel {
  constructor(scene, { onClose, onSummon, onBuyCage, onBuyPower, onHero }) {
    super(scene, STR.heroesTitle, onClose);
    this.page = 0;
    this.add(card(scene, 24, 90, W22 - 48, 140, COL.gold));
    this.add(scene.add.image(80, 160, "cage").setScale(5));
    this.cagesText = txt(scene, 136, 132, "", 28, TXT.main, true).setOrigin(0, 0.5);
    this.crystalsText = txt(scene, 136, 176, "", 20, "#9fe8ff").setOrigin(0, 0.5);
    this.summonBtn = new Button(scene, 565, 126, 230, 58, STR.summonBtn, onSummon, {
      fontSize: 24,
      onDisabledClick: () => scene.toast.show(economy.rosterFull() ? STR.rosterFull : STR.noCages, 2200)
    });
    this.buyBtn = new Button(scene, 565, 194, 230, 52, "", onBuyCage, {
      fontSize: 18,
      color: COL.royal,
      border: COL.royalBorder,
      onDisabledClick: () => scene.toast.show(STR.notEnoughCrystals, 1200)
    });
    this.add([this.cagesText, this.crystalsText, this.summonBtn, this.buyBtn]);
    this.add(card(scene, 24, 245, W22 - 48, 100));
    this.add(scene.add.image(68, 295, "ui_bomb").setScale(3));
    this.add(txt(scene, 106, 276, STR.upgradePowerTitle, 24, TXT.gold, true).setOrigin(0, 0.5));
    this.powerPreview = txt(scene, 106, 314, "", 18, TXT.good).setOrigin(0, 0.5);
    this.powerBtn = new Button(scene, 565, 295, 230, 64, "", onBuyPower, {
      fontSize: 22,
      onDisabledClick: () => scene.toast.show(STR.notEnoughGold, 1200)
    });
    this.add([this.powerPreview, this.powerBtn]);
    const RY = 372;
    this.rosterTitle = txt(scene, 24, RY, "", 24, TXT.gold, true).setOrigin(0, 0.5);
    this.pageText = txt(scene, 590, RY, "", 20, TXT.dim, true).setOrigin(0.5);
    this.prevBtn = new Button(scene, 520, RY, 64, 48, "<", () => this.turn(-1), { fontSize: 24, color: COL.card, border: COL.border });
    this.nextBtn = new Button(scene, 660, RY, 64, 48, ">", () => this.turn(1), { fontSize: 24, color: COL.card, border: COL.border });
    this.add([this.rosterTitle, this.pageText, this.prevBtn, this.nextBtn]);
    this.rows = [];
    for (let i = 0; i < PER_PAGE7; i++) {
      const y = LIST_Y4 + i * ROW_H6;
      const bg = card(scene, 24, y, W22 - 48, ROW_H6 - 8);
      const portrait = scene.add.sprite(76, y + 46, "hero0_down_0").setScale(3);
      const role = scene.add.image(100, y + 72, "role_attacker").setScale(3.4);
      const name = txt(scene, 128, y + 22, "", 22, TXT.main, true).setOrigin(0, 0.5);
      const line = txt(scene, 128, y + 50, "", 17, TXT.dim).setOrigin(0, 0.5);
      const stars = new Stars(scene, 128, y + 76, 2);
      const bar = new ProgressBar(scene, 210, y + 76, 300, 12);
      const badge = frame(scene, 650, y + 46, 64, 64, COL.panelDark).setStrokeStyle(3, COL.border);
      const badgeText = txt(scene, 650, y + 46, "", 30, TXT.gold, true).setOrigin(0.5);
      const power = txt(scene, 600, y + 22, "", 20, TXT.gold).setOrigin(1, 0.5);
      bg.setInteractive({ useHandCursor: true });
      const row = { bg, portrait, role, name, line, stars, bar, badge, badgeText, power, hero: null };
      bg.on("pointerup", () => {
        if (row.hero) onHero(row.hero);
      });
      this.add([bg, portrait, role, name, line, stars, bar, badge, badgeText, power]);
      this.rows.push(row);
    }
    this.onOpen = () => this.refresh();
  }
  sorted() {
    const teamKey = (t) => t === null ? 9 : t;
    return [...economy.heroes].sort((a, b) => teamKey(a.team) - teamKey(b.team) || b.rarity - a.rarity || b.stars - a.stars || b.level - a.level || a.uid - b.uid);
  }
  pages() {
    return Math.max(1, Math.ceil(economy.heroes.length / PER_PAGE7));
  }
  turn(d) {
    this.page = Phaser.Math.Wrap(this.page + d, 0, this.pages());
    this.refresh();
  }
  refresh() {
    const cagePrice = BALANCE.gacha.cageCrystalPrice;
    this.cagesText.setText(STR.cagesLabel(economy.cages));
    fit(this.crystalsText.setText(STR.crystalsEssence(fmt(economy.crystals), fmt(economy.essence))), 290);
    this.summonBtn.setEnabled(economy.cages > 0 && !economy.rosterFull());
    this.buyBtn.setLabel(STR.buyCageBtn(cagePrice)).setEnabled(economy.crystals >= cagePrice);
    const lvl = economy.powerLevel;
    const pct2 = (l) => Math.round((powderMult(l) - 1) * 100);
    this.powerPreview.setText(STR.upgradePowerPreview(pct2(lvl), pct2(lvl + 1)));
    const cost = economy.powerCost();
    this.powerBtn.setLabel(STR.upgradePowerButton(fmt(cost))).setEnabled(economy.gold >= cost);
    const list = this.sorted();
    this.page = Math.min(this.page, this.pages() - 1);
    this.rosterTitle.setText(STR.rosterTitle(list.length, economy.heroSlots)).setColor(economy.rosterFull() ? TXT.bad : TXT.gold);
    this.pageText.setText(`${this.page + 1}/${this.pages()}`);
    const slice = list.slice(this.page * PER_PAGE7, this.page * PER_PAGE7 + PER_PAGE7);
    this.rows.forEach((r, i) => {
      const h = slice[i] || null;
      r.hero = h;
      [r.bg, r.portrait, r.role, r.name, r.line, r.stars, r.bar, r.badge, r.badgeText, r.power].forEach((o) => o.setVisible(!!h));
      if (!h) return;
      r.bg.setStrokeStyle(3, h.rarity > 0 ? RARITY_COLORS[h.rarity] : COL.border);
      setHeroPortrait(r.portrait, h);
      r.role.setTexture(`role_${h.role}`);
      fit(r.name.setText(h.name), 330);
      r.power.setText(STR.powerShort(fmt(statsOf(h).power)));
      fit(r.line.setText(STR.heroLine(RARITY_NAMES[h.rarity], ROLES2[h.role].name, h.level, BALANCE.ranks[h.rank].name)), 480).setColor(RARITY_TEXT[h.rarity]);
      r.stars.setCount(h.stars);
      const ratio = h.energy / maxEnergy(h);
      r.bar.setValue(ratio, energyColor(ratio));
      if (economy.onExpedition(h.uid)) r.badgeText.setText("Exp").setColor("#9fe8ff");
      else r.badgeText.setText(teamLetter(h.team)).setColor(h.team === null ? TXT.dim : TXT.gold);
    });
  }
};

// src/config/coreArt.js
var CORE_PARTS = { "pod_back": [0, 0, 260, 380], "pod_front": [268, 0, 260, 380], "pod_locked": [536, 0, 260, 380], "pod_glow": [804, 0, 260, 380], "soft_glow": [1072, 0, 256, 256] };
var CORE_ROOM = { "w": 1e3, "h": 1100, "core": [500, 600], "pod": [130, 190], "docks": [[500, 930], [731, 853], [269, 853], [855, 657], [145, 657], [812, 435], [188, 435], [623, 290], [377, 290]] };

// src/ui/HousePanel.js
var W23 = BALANCE.screen.width;
var L4 = BALANCE.layout;
var VIEW_TOP2 = 104;
var VIEW_H2 = 630 + Math.max(0, BALANCE.layout.tabsY - BALANCE.layout.arenaY - 930);
var CARD_H5 = 72;
var ROOM_KEY = "core_room";
var PARTS_KEY = "core_parts";
var R = CORE_ROOM;
var [POD_W, POD_H] = R.pod;
var MOTE_PARALLAX = 1.25;
var HERO_SCALE = 4.2;
var HousePanel = class extends Panel {
  constructor(scene, { onClose, onBuyCapsule, onBuyRecovery, onHero, onSend, onCollect }) {
    super(scene, STR.houseTitle, onClose);
    this.view = "caps";
    const v = scene.add.container(0, 0);
    this.views = { caps: v };
    this.add(v);
    this.onBuyCapsule = onBuyCapsule;
    this.onHero = onHero;
    v.add(txt(scene, 24, 86, STR.coreHint, 17, TXT.dim).setOrigin(0, 0.5));
    this.buildCore(scene, v);
    const by = VIEW_TOP2 + VIEW_H2;
    this.outsideText = txt(scene, 24, by + 16, "", 19, TXT.dim).setOrigin(0, 0.5);
    v.add(this.outsideText);
    const row = (y, title) => {
      v.add(card(scene, 24, y, W23 - 48, CARD_H5, COL.gold));
      v.add(txt(scene, 44, y + 22, title, 23, TXT.gold, true).setOrigin(0, 0.5));
      return txt(scene, 44, y + 50, "", 18, TXT.good).setOrigin(0, 0.5);
    };
    const ry = by + 30;
    this.recoveryText = row(ry, STR.recoveryTitle);
    this.recoveryBtn = new Button(scene, 565, ry + CARD_H5 / 2, 230, CARD_H5 - 14, "", onBuyRecovery, {
      fontSize: 22,
      onDisabledClick: () => scene.toast.show(STR.notEnoughGold, 1200)
    });
    v.add([this.recoveryText, this.recoveryBtn]);
    const sy = ry + CARD_H5 + 8;
    this.rosterText = row(sy, STR.rosterSlotsTitle);
    this.rosterBtn = new Button(scene, 565, sy + CARD_H5 / 2, 230, CARD_H5 - 14, "", () => {
      if (economy.buyRosterSlots()) scene.toast.show(STR.rosterSlotsBought, 1400);
      else scene.toast.show(STR.notEnoughGold, 1200);
    }, { fontSize: 22 });
    v.add([this.rosterText, this.rosterBtn]);
    this.tabBtns = [["caps", STR.tabCapsules, 200, 140], ["exp", STR.tabExpeditions, 372, 180]].map(([id, label, x, w]) => {
      const b = new Button(scene, x, 44, w, 52, label, () => {
        this.view = id;
        this.refresh();
      }, {
        fontSize: 19,
        color: COL.card,
        border: COL.border
      });
      b.viewId = id;
      this.add(b);
      return b;
    });
    this.buildExpeditions(scene, onSend, onCollect);
    this.onOpen = () => {
      this.ensureCore();
      this.centerCore();
      this.refresh();
    };
    this.onClosed = () => freeArt(this.scene, ROOM_KEY, this.roomImg);
  }
  refresh() {
    for (const [id, c] of Object.entries(this.views)) c.setVisible(id === this.view);
    this.tabBtns.forEach((b) => {
      const on = b.viewId === this.view;
      b.setColors(on ? COL.active : COL.card, on ? COL.activeBorder : COL.border);
    });
    if (this.view === "exp") {
      this.refreshExpeditions();
      return;
    }
    this.refreshCore();
    const onField = this.scene.battle.field;
    const inCap = new Set(economy.capsules.filter((u) => u !== null));
    const outside = economy.heroes.filter((h) => !onField.has(h.uid) && !inCap.has(h.uid) && h.energy < maxEnergy(h)).length;
    this.outsideText.setText(STR.outside(outside));
    this.recoveryText.setText(STR.recoveryValue(Math.round(economy.recoveryMult() * 100)));
    const cost = economy.recoveryCost();
    if (cost === null) this.recoveryBtn.setLabel(STR.recoveryMax).setEnabled(false);
    else this.recoveryBtn.setLabel(STR.recoveryBtn(fmt(cost))).setEnabled(economy.gold >= cost);
    this.recoveryText.setText(STR.recoveryValue(Math.round((economy.recoveryMult() + economy.treeSum("recoveryPct")) * 100)));
    this.rosterText.setText(STR.rosterSlotsValue(`${economy.heroes.length}/${economy.heroSlots}`));
    const rc = economy.rosterUpgradeCost();
    this.rosterBtn.setLabel(STR.rosterSlotsBtn(fmt(rc))).setEnabled(economy.gold >= rc);
  }
  // ---------- Centro dos Núcleos ----------
  buildCore(s, v) {
    this.dragZone = s.add.rectangle(0, VIEW_TOP2, W23, VIEW_H2, 461590, 1).setOrigin(0).setInteractive();
    this.room = s.add.container(0, VIEW_TOP2);
    this.motes = s.add.container(0, VIEW_TOP2);
    this.viewFrame = frame(s, 0, VIEW_TOP2 - 2, W23, VIEW_H2 + 4, null).setOrigin(0).setStrokeStyle(4, 13145642);
    v.add([this.dragZone, this.room, this.motes, this.viewFrame]);
    this.pods = [];
    this.setupCoreDrag(s);
  }
  // A arte da sala só carrega na primeira vez que a Casa abre.
  ensureCore() {
    const s = this.scene;
    if (this.roomImg) {
      restoreArt(s, ROOM_KEY, "assets/ui/core_room.webp", this.roomImg, R.w, R.h);
      return;
    }
    const ready = () => s.textures.exists(ROOM_KEY) && s.textures.exists(PARTS_KEY);
    if (!ready()) {
      if (this.coreLoading) return;
      this.coreLoading = true;
      if (!s.textures.exists(ROOM_KEY)) s.load.image(ROOM_KEY, "assets/ui/core_room.webp");
      if (!s.textures.exists(PARTS_KEY)) s.load.image(PARTS_KEY, "assets/ui/core_parts.png");
      s.load.once("complete", () => {
        this.coreLoading = false;
        if (ready()) {
          this.ensureCore();
          this.centerCore();
          this.refresh();
        }
      });
      s.load.start();
      return;
    }
    s.textures.get(ROOM_KEY).setFilter(Phaser.Textures.FilterMode.LINEAR);
    const pt = s.textures.get(PARTS_KEY);
    pt.setFilter(Phaser.Textures.FilterMode.LINEAR);
    for (const [name, [x, y, w, h]] of Object.entries(CORE_PARTS)) if (!pt.has(name)) pt.add(name, 0, x, y, w, h);
    this.roomImg = s.add.image(0, 0, ROOM_KEY).setOrigin(0).setDisplaySize(R.w, R.h).setAlpha(0);
    this.room.add(this.roomImg);
    s.tweens.add({ targets: this.roomImg, alpha: 1, duration: 350 });
    const [cx, cy] = R.core;
    const pulse = s.add.image(cx, cy - 210, PARTS_KEY, "soft_glow").setDisplaySize(260, 260).setTint(6351103).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.5);
    const floor = s.add.image(cx, cy, PARTS_KEY, "soft_glow").setDisplaySize(620, 420).setTint(2795775).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0.18);
    this.room.add([floor, pulse]);
    s.tweens.add({ targets: pulse, alpha: 0.85, scaleX: pulse.scaleX * 1.15, scaleY: pulse.scaleY * 1.15, duration: 1300, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    s.tweens.add({ targets: floor, alpha: 0.32, duration: 1300, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    const order = R.docks.map((d, i) => i).sort((a, b) => R.docks[a][1] - R.docks[b][1]);
    this.pods = [];
    for (const i of order) {
      const [dx, dy] = R.docks[i];
      const c = s.add.container(dx, dy);
      const top = -POD_H + 12;
      const glow = s.add.image(0, top, PARTS_KEY, "pod_glow").setOrigin(0.5, 0).setDisplaySize(POD_W, POD_H).setBlendMode(Phaser.BlendModes.ADD).setVisible(false);
      const back = s.add.image(0, top, PARTS_KEY, "pod_back").setOrigin(0.5, 0).setDisplaySize(POD_W, POD_H);
      const fill = s.add.rectangle(0, top + 162, 76, 120, 7328619, 0.22).setOrigin(0.5, 1).setBlendMode(Phaser.BlendModes.ADD);
      const hero = s.add.sprite(0, top + 98, "hero0_down_0").setScale(HERO_SCALE).setVisible(false);
      const front = s.add.image(0, top, PARTS_KEY, "pod_front").setOrigin(0.5, 0).setDisplaySize(POD_W, POD_H);
      const locked = s.add.image(0, top, PARTS_KEY, "pod_locked").setOrigin(0.5, 0).setDisplaySize(POD_W, POD_H);
      const free = txt(s, 0, top + 96, STR.capsuleFree, 22, "#9fe8ff").setOrigin(0.5).setStroke("#12081c", 5).setAlpha(0.8);
      const name = txt(s, 0, 30, "", 17, TXT.main, true).setOrigin(0.5).setStroke("#12081c", 5);
      const bar = new ProgressBar(s, -50, 50, 100, 10);
      const price = txt(s, 0, 36, "", 18, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 5);
      c.add([glow, back, fill, hero, front, locked, free, name, bar, price]);
      this.room.add(c);
      s.tweens.add({ targets: hero, y: top + 94, duration: 1500 + i * 130, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
      this.pods[i] = { i, c, glow, back, fill, hero, front, locked, free, name, bar, price, top, uid: null };
    }
    const rnd = new Phaser.Math.RandomDataGenerator(["nucleos"]);
    for (let k = 0; k < 26; k++) {
      const x = rnd.between(80, R.w - 80), y = rnd.between(120, R.h - 80);
      const m = s.textures.exists("fx_glow") ? s.add.image(x, y, "fx_glow").setScale(rnd.realInRange(0.2, 0.45)) : s.add.circle(x, y, 2, 16777215);
      m.setTint?.(rnd.pick([6351103, 11072767, 8440063])).setBlendMode(Phaser.BlendModes.ADD).setAlpha(0);
      this.motes.add(m);
      s.tweens.add({
        targets: m,
        y: y - rnd.between(60, 140),
        alpha: { from: 0, to: rnd.realInRange(0.4, 0.9) },
        duration: rnd.between(2200, 4200),
        delay: rnd.between(0, 3e3),
        repeat: -1,
        yoyo: false,
        ease: "Sine.easeOut",
        onRepeat: () => m.setAlpha(0)
      });
    }
    this.ensureCoreMask();
    this.moveRoom(this.room.x, this.room.y);
  }
  // Máscara: só mostra a sala dentro da área (coordenadas da tela, painel aberto).
  ensureCoreMask() {
    if (this.coreMask) return;
    const g = this.scene.make.graphics({ x: 0, y: 0 }, false);
    g.fillStyle(16777215).fillRect(0, L4.arenaY + VIEW_TOP2, W23, VIEW_H2);
    this.coreMask = g.createGeometryMask();
    this.room.setMask(this.coreMask);
    this.motes.setMask(this.coreMask);
  }
  moveRoom(x, y) {
    this.room.setPosition(Phaser.Math.Clamp(x, W23 - R.w, 0), Phaser.Math.Clamp(y, VIEW_TOP2 + VIEW_H2 - R.h, VIEW_TOP2));
    const ox = this.room.x, oy = this.room.y - VIEW_TOP2;
    this.motes.setPosition(ox * MOTE_PARALLAX + 40, VIEW_TOP2 + oy * MOTE_PARALLAX + 40);
  }
  // Abre olhando a próxima cápsula a liberar (ou o núcleo, se já liberou todas).
  centerCore() {
    const next = R.docks[economy.capsulesUnlocked];
    const [cx, cy] = R.core;
    const tx = next ? (cx + next[0]) / 2 : cx;
    const ty = next ? (cy + 100 + next[1] - 80) / 2 : cy + 60;
    this.moveRoom(W23 / 2 - tx, VIEW_TOP2 + VIEW_H2 / 2 - ty);
  }
  setupCoreDrag(s) {
    let start = null;
    this.coreDrag = 0;
    this.dragZone.on("pointerdown", (p) => {
      start = { x: p.worldX, y: p.worldY, rx: this.room.x, ry: this.room.y };
      this.coreDrag = 0;
    });
    s.input.on("pointermove", (p) => {
      if (!start || !p.isDown || !this.isOpen || this.view !== "caps") return;
      const dx = p.worldX - start.x, dy = p.worldY - start.y;
      this.coreDrag = Math.max(this.coreDrag, Math.abs(dx) + Math.abs(dy));
      this.moveRoom(start.rx + dx, start.ry + dy);
    });
    s.input.on("pointerup", (p) => {
      const was = start;
      start = null;
      if (!was || this.coreDrag > 12 || !this.isOpen || this.view !== "caps") return;
      this.tapCore(p.worldX, p.worldY);
    });
  }
  // Toque na sala: acha a cápsula da frente para trás.
  tapCore(wx, wy) {
    const top = this.y + VIEW_TOP2;
    if (wy < top || wy > top + VIEW_H2) return;
    const rx = wx - this.x - this.room.x, ry = wy - this.y - this.room.y;
    const hit = [...this.pods].filter(Boolean).sort((a, b) => R.docks[b.i][1] - R.docks[a.i][1]).find((p) => Math.abs(rx - p.c.x) < POD_W / 2 && ry > p.c.y + p.top - 10 && ry < p.c.y + 60);
    if (!hit) return;
    const s = this.scene;
    s.tweens.add({ targets: hit.c, scale: 0.95, duration: 70, yoyo: true });
    const unlocked = economy.capsulesUnlocked;
    if (hit.i === unlocked) {
      this.onBuyCapsule();
      return;
    }
    if (hit.i > unlocked) {
      s.toast.show(STR.capsuleLockedTip, 1800);
      return;
    }
    const h = hit.uid !== null ? economy.heroByUid(hit.uid) : null;
    if (h) {
      Sfx.play("click");
      this.onHero(h);
      return;
    }
    s.toast.show(STR.capsuleFreeTip, 2200);
  }
  refreshCore() {
    this.ensureCore();
    if (!this.roomImg) return;
    const unlocked = economy.capsulesUnlocked;
    const nextCost = economy.capsuleCost();
    for (const p of this.pods) {
      if (!p) continue;
      const open = p.i < unlocked;
      const uid = open ? economy.capsules[p.i] : null;
      const h = uid !== null && uid !== void 0 ? economy.heroByUid(uid) : null;
      p.uid = h ? h.uid : null;
      const isNext = p.i === unlocked && nextCost !== null;
      p.back.setVisible(open);
      p.front.setVisible(open);
      p.locked.setVisible(!open).setAlpha(isNext ? 1 : 0.7);
      p.free.setVisible(open && !h);
      p.hero.setVisible(!!h);
      p.fill.setVisible(!!h);
      p.name.setVisible(!!h);
      p.bar.setVisible(!!h);
      p.price.setVisible(isNext);
      p.glow.setVisible(isNext || !!h);
      if (isNext) {
        p.glow.setTint(16762944).setAlpha(economy.gold >= nextCost ? 0.9 : 0.45);
        p.price.setText(STR.unlockCapsule(fmt(nextCost))).setColor(economy.gold >= nextCost ? TXT.gold : TXT.bad);
      }
      if (h) {
        if (p.hero.heroBaseScale === void 0) p.hero.setScale(HERO_SCALE);
        setHeroPortrait(p.hero, h);
        fit(p.name.setText(h.name), 150);
        const ratio = h.energy / maxEnergy(h);
        const col = energyColor(ratio);
        p.bar.setValue(ratio, col);
        p.fill.setFillStyle(col, 0.24).setSize(76, 4 + 118 * ratio);
        p.glow.setTint(h.rarity > 0 ? RARITY_COLORS[h.rarity] : 6351103).setAlpha(0.35);
      }
    }
  }
  // ---------- Expedições ----------
  buildExpeditions(s, onSend, onCollect) {
    const v = this.views.exp = s.add.container(0, 0);
    this.add(v);
    v.add(txt(s, 24, 100, STR.expHint, 18, TXT.dim).setWordWrapWidth(W23 - 48));
    const n = BALANCE.expeditions.slots + BALANCE.premium.expeditionSlots;
    this.expCards = Array.from({ length: n }, (_, i) => {
      const CH2 = 214;
      const y = 150 + i * (CH2 + 12);
      const premiumSlot = i >= BALANCE.expeditions.slots;
      const bg = card(s, 24, y, W23 - 48, CH2, premiumSlot ? COL.gold : COL.border);
      const portrait = s.add.sprite(86, y + 92, "hero0_down_0").setScale(4.4);
      const name = txt(s, 150, y + 30, "", 23, TXT.main).setOrigin(0, 0.5);
      const time = txt(s, 150, y + 62, "", 19, TXT.gold).setOrigin(0, 0.5);
      const bar = new ProgressBar(s, 150, y + 92, W23 - 48 - 150, 12, COL.gold);
      const reward = txt(s, 150, y + 120, "", 15, TXT.good).setOrigin(0, 0.5);
      const free = txt(s, W23 / 2, y + 66, premiumSlot ? "" : STR.expFree, 23, TXT.dim).setOrigin(0.5);
      const crown = premiumSlot ? s.add.image(60, y + 66, "icon_premium").setScale(3) : null;
      const c = { bg, portrait, name, time, bar, reward, free, crown, premiumSlot };
      c.btn = new Button(s, W23 / 2 + 40, y + CH2 - 40, 320, 52, "", () => {
        if (c.locked) {
          s.premiumModal.show();
          return;
        }
        if (c.done) onCollect(i);
        else onSend();
      }, { fontSize: 20, onDisabledClick: () => s.toast.show(c.busyMsg || STR.expFull, 1600) });
      v.add([bg, portrait, name, time, bar, reward, free, c.btn]);
      if (crown) v.add(crown);
      return c;
    });
  }
  refreshExpeditions() {
    const fmtMs = (ms) => {
      const m = Math.ceil(ms / 6e4);
      return m >= 60 ? m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h` : `${m} min`;
    };
    this.expCards.forEach((c, i) => {
      const e = economy.expeditions[i];
      const h = e ? economy.heroByUid(e.uid) : null;
      c.done = false;
      c.locked = c.premiumSlot && !premiumActive() && !h;
      [c.portrait, c.name, c.time, c.bar, c.reward].forEach((o) => o.setVisible(!!h));
      c.free.setVisible(!h);
      c.crown?.setVisible(!h);
      if (c.premiumSlot) c.free.setText(c.locked ? STR.expPremiumSlot : STR.expFree);
      if (c.locked) {
        c.btn.setLabel(STR.expPremiumBtn).setColors(14195240, 8013830).setEnabled(true);
        return;
      }
      if (!h) {
        c.btn.setLabel(STR.expSend).setColors(COL.btn, COL.btnBorder).setEnabled(true);
        return;
      }
      const left = msLeft(e);
      c.done = left <= 0;
      setHeroPortrait(c.portrait, h);
      fit(c.name.setText(h.name), 500);
      c.time.setText(c.done ? STR.expDone : STR.expBack(fmtMs(left))).setColor(c.done ? TXT.good : TXT.gold);
      c.bar.setValue(1 - left / (e.hours * 36e5), c.done ? 7328619 : COL.gold);
      const r = e.reward;
      fit(c.reward.setText(STR.expReward(fmt(r.gold), r.crystals, r.essence, r.gems, r.sealed)), W23 - 48 - 160);
      c.btn.setLabel(c.done ? STR.collect : STR.expBusy).setColors(c.done ? COL.btn : COL.card, c.done ? COL.btnBorder : COL.border).setEnabled(c.done);
      c.busyMsg = STR.expBack(fmtMs(left));
    });
  }
};

// src/ui/SummonModal.js
var W24 = BALANCE.screen.width;
var CY = 520;
var SummonModal = class extends Modal {
  constructor(scene, { onAgain, onView }) {
    super(scene, 400, 0.9);
    const s = scene;
    this.onAgain = onAgain;
    this.onView = onView;
    this.title = txt(s, W24 / 2, 230, "", 40, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 8);
    this.rays = s.add.star(W24 / 2, CY, 12, 90, 260, 16777215, 0.18);
    this.cage = s.add.image(W24 / 2, CY, "cage").setScale(12);
    this.heroImg = s.add.sprite(W24 / 2, CY, "hero0_down_0").setScale(0);
    this.sparks = s.add.particles(0, 0, "spark", {
      speed: { min: 150, max: 420 },
      lifespan: 900,
      scale: { start: 3, end: 0 },
      gravityY: 300,
      emitting: false
    });
    this.rarityText = txt(s, W24 / 2, 740, "", 46, TXT.main, true).setOrigin(0.5).setStroke("#12081c", 8);
    this.nameText = txt(s, W24 / 2, 805, "", 32, TXT.main, true).setOrigin(0.5);
    this.roleText = txt(s, W24 / 2, 850, "", 22, TXT.dim).setOrigin(0.5);
    this.teamText = txt(s, W24 / 2, 895, "", 22, TXT.good).setOrigin(0.5);
    this.continueBtn = new Button(s, W24 / 2, 1e3, W24 - 200, 84, STR.continue, () => this.finish(false), { fontSize: 28 });
    this.againBtn = new Button(s, W24 / 2, 1105, W24 - 200, 76, "", () => this.finish(true), {
      fontSize: 24,
      color: COL.card,
      border: COL.gold
    });
    this.add([
      this.title,
      this.rays,
      this.cage,
      this.sparks,
      this.heroImg,
      this.rarityText,
      this.nameText,
      this.roleText,
      this.teamText,
      this.continueBtn,
      this.againBtn
    ]);
  }
  play(hero, { title = STR.summonNew, cageTint = null } = {}) {
    const s = this.scene;
    this.hero = hero;
    this.open();
    s.tweens.killTweensOf([this.cage, this.heroImg, this.rays, this.rarityText]);
    this.title.setText(title).setAlpha(cageTint ? 1 : 0);
    this.cage.setTexture("cage").setScale(12).setAngle(0).setAlpha(1).setVisible(true);
    if (cageTint) this.cage.setTint(cageTint);
    else this.cage.clearTint();
    setHeroPortrait(this.heroImg, hero).setScale(0);
    this.rays.setVisible(false).setFillStyle(RARITY_COLORS[hero.rarity], 0.22);
    [this.rarityText, this.nameText, this.roleText, this.teamText].forEach((t) => t.setAlpha(0));
    this.continueBtn.setVisible(false);
    this.againBtn.setVisible(false);
    const shakes = 4 + hero.rarity * 2;
    s.tweens.add({
      targets: this.cage,
      angle: { from: -8, to: 8 },
      duration: 70,
      yoyo: true,
      repeat: shakes,
      onComplete: () => this.reveal()
    });
  }
  reveal() {
    const s = this.scene;
    const h = this.hero;
    const color = RARITY_COLORS[h.rarity];
    const rgb2 = Phaser.Display.Color.IntegerToRGB(color);
    s.cameras.main.flash(280, rgb2.r, rgb2.g, rgb2.b);
    this.cage.setTexture("cage_open").setAngle(0);
    s.tweens.add({ targets: this.cage, alpha: 0, scale: 14, duration: 400 });
    this.sparks.setParticleTint(color);
    this.sparks.explode(18 + h.rarity * 14, W24 / 2, CY);
    this.rays.setVisible(true).setScale(0.3);
    s.tweens.add({ targets: this.rays, scale: 1, duration: 400, ease: "Back.easeOut" });
    s.tweens.add({ targets: this.rays, angle: 360, duration: 9e3, repeat: -1 });
    s.tweens.add({ targets: this.heroImg, scale: 9, duration: 420, ease: "Back.easeOut" });
    this.title.setAlpha(1);
    this.rarityText.setText(RARITY_NAMES[h.rarity]).setColor(RARITY_TEXT[h.rarity]).setScale(0.5);
    fit(this.nameText.setText(h.name), W24 - 120);
    this.roleText.setText(`${ROLES2[h.role].name} \xB7 Rank ${BALANCE.ranks[h.rank].name} \xB7 Poder ${statsOf(h).power}`).setColor(RANK_TEXT[h.rank]);
    this.teamText.setText(STR.joinedTeam(h.team)).setColor(h.team === null ? TXT.bad : TXT.good);
    s.tweens.add({ targets: this.rarityText, alpha: 1, scale: 1, duration: 300, delay: 250, ease: "Back.easeOut" });
    s.tweens.add({ targets: [this.nameText, this.roleText, this.teamText], alpha: 1, duration: 300, delay: 450 });
    s.time.delayedCall(600, () => {
      this.continueBtn.setVisible(true);
      this.againBtn.setVisible(economy.cages > 0).setLabel(STR.summonAgain(economy.cages));
    });
  }
  finish(again) {
    this.scene.tweens.killTweensOf(this.rays);
    this.close();
    if (again) this.scene.time.delayedCall(160, () => this.onAgain());
  }
};

// src/config/seasonArt.js
var SEASON_PARTS = { "cell_free": [0, 0, 400, 164], "cell_elite": [404, 0, 400, 164], "cell_glow": [808, 0, 400, 164], "check": [1212, 0, 84, 84], "lock": [1300, 0, 84, 84], "medal_on": [1388, 0, 120, 120], "medal_off": [1512, 0, 120, 120], "bar_fill": [1636, 0, 200, 44], "badge": [1840, 0, 176, 176] };
var SEASON_LAYOUT = { "season": [640, 640], "medal": [150, 722, 62], "bar": [250, 700, 950, 52], "cols": [330, 640, 950], "well": [60, 918, 1160, 726], "btnAll": [80, 1680, 540, 150], "btnElite": [660, 1680, 540, 150], "note": [640, 1920], "close": [1196, 84, 46] };

// src/ui/SeasonPassModal.js
var W25 = BALANCE.screen.width;
var CY2 = 640;
var ART6 = "season_window";
var PARTS = "season_parts";
var ART_W = 640;
var ART_H = 1010;
var ART_X = 40;
var ART_Y = 135;
var at = (px, py) => [ART_X + px / 2, ART_Y + py / 2];
var L5 = SEASON_LAYOUT;
var ROW_H7 = 92;
var CELL_W = 200;
var CELL_H = 82;
var KIND2 = [
  ["legend", "cage", 15766074],
  ["cages", "cage"],
  ["crystals", "crystal"],
  ["gold", "coin"],
  ["keys", "key"],
  ["essence", "essence"],
  ["chests", "ui_chest"],
  ["sealed", "sealed"],
  ["gems", "gem_sapphire"]
];
function describe(def) {
  const r = rewardValue(def);
  for (const [k, icon, tint] of KIND2) {
    if (r[k]) return { icon, tint, text: k === "legend" ? STR.passReward.legend() : STR.passReward[k](k === "gold" ? fmt(r[k]) : r[k]), short: k === "legend" ? "Lend\xE1ria" : `\xD7${k === "gold" ? fmt(r[k]) : r[k]}` };
  }
  return { icon: "coin", text: "", short: "" };
}
var SeasonPassModal = class extends Modal {
  constructor(scene, { onClaim, onClaimAll, onBuy }) {
    super(scene, 430, 0.82);
    this.onClaim = onClaim;
    this.onClaimAll = onClaimAll;
    this.onBuy = onBuy;
    this.scroll = 0;
    this.load();
  }
  load() {
    const s = this.scene;
    const ready = () => s.textures.exists(ART6) && s.textures.exists(PARTS);
    if (ready()) {
      this.build();
      return;
    }
    if (!s.textures.exists(ART6)) s.load.image(ART6, "assets/ui/season_window.webp");
    if (!s.textures.exists(PARTS)) s.load.image(PARTS, "assets/ui/season_parts.png");
    s.load.once("complete", () => {
      if (ready()) this.build();
    });
    s.load.start();
  }
  build() {
    if (this.art) return;
    const s = this.scene;
    s.textures.get(ART6).setFilter(Phaser.Textures.FilterMode.LINEAR);
    const pt = s.textures.get(PARTS);
    pt.setFilter(Phaser.Textures.FilterMode.LINEAR);
    for (const [name, [x, y, w, h]] of Object.entries(SEASON_PARTS)) if (!pt.has(name)) pt.add(name, 0, x, y, w, h);
    this.art = s.add.image(W25 / 2, CY2, ART6).setDisplaySize(ART_W, ART_H).setInteractive();
    this.add(this.art);
    s.time.delayedCall(300, () => {
      if (!this.visible) freeArt(s, ART6, this.art);
    });
    const style = (size, color, stroke = "#12081c", st = 6) => ({ fontFamily: FONT, fontSize: fs(size), color, stroke, strokeThickness: st });
    const [sx, sy] = at(...L5.season);
    this.seasonText = s.add.text(sx, sy, "", style(20, "#e8dcff")).setOrigin(0.5);
    const [mx, my] = at(L5.medal[0], L5.medal[1]);
    this.levelText = s.add.text(mx, my + 6, "0", style(34, "#ffe680", "#2a1404", 7)).setOrigin(0.5);
    const [bx, by] = at(L5.bar[0], L5.bar[1]);
    this.barW = L5.bar[2] / 2;
    this.barH = L5.bar[3] / 2;
    this.barFill = s.add.image(bx + 3, by + this.barH / 2, PARTS, "bar_fill").setOrigin(0, 0.5);
    this.barText = s.add.text(bx + this.barW / 2, by + this.barH / 2, "", style(18, "#ffffff", "#12081c", 5)).setOrigin(0.5);
    this.add([this.seasonText, this.levelText, this.barFill, this.barText]);
    const [wx, wy] = at(L5.well[0], L5.well[1]);
    this.well = { x: wx + 6, y: wy + 6, w: L5.well[2] / 2 - 12, h: L5.well[3] / 2 - 12 };
    const [cf, cm, ce] = L5.cols.map((c) => at(c, 0)[0]);
    this.colX = { free: cf, mid: cm, elite: ce };
    this.track = s.add.container(0, 0);
    this.line = s.add.graphics();
    this.track.add(this.line);
    this.rows = [];
    const n = BALANCE.seasonPass.levels;
    for (let i = 0; i < n; i++) {
      const y = this.well.y + ROW_H7 / 2 + 4 + i * ROW_H7;
      const row = { y };
      for (const t of ["free", "elite"]) {
        const def = BALANCE.seasonPass[t][i];
        const d = describe(def);
        const x = this.colX[t];
        const c = {};
        c.glow = s.add.image(x, y, PARTS, "cell_glow").setDisplaySize(CELL_W + 10, CELL_H + 10).setVisible(false);
        c.card = s.add.image(x, y, PARTS, t === "free" ? "cell_free" : "cell_elite").setDisplaySize(CELL_W, CELL_H);
        c.icon = s.add.image(x - CELL_W / 2 + 46, y, d.icon).setDisplaySize(46, 46);
        if (d.tint) c.icon.setTint(d.tint);
        c.amount = fit(s.add.text(x + 20, y, d.short, style(26, t === "free" ? "#f4ead8" : "#ffe680", "#0a0820", 6)).setOrigin(0.5), CELL_W - 96);
        c.mark = s.add.image(x + CELL_W / 2 - 18, y - CELL_H / 2 + 16, PARTS, "check").setDisplaySize(34, 34).setVisible(false);
        c.text = d.text;
        this.track.add([c.glow, c.card, c.icon, c.amount, c.mark]);
        row[t] = c;
      }
      row.medal = s.add.image(cm, y, PARTS, "medal_off").setDisplaySize(58, 58);
      row.num = s.add.text(cm, y + 1, String(i + 1), style(24, "#ffffff", "#12081c", 5)).setOrigin(0.5);
      this.track.add([row.medal, row.num]);
      this.rows.push(row);
    }
    this.contentH = n * ROW_H7 + 8;
    const mg = s.make.graphics({ x: 0, y: BALANCE.layout.modalDY || 0 }, false);
    mg.fillStyle(16777215).fillRoundedRect(this.well.x, this.well.y, this.well.w, this.well.h, 14);
    this.track.setMask(mg.createGeometryMask());
    this.add(this.track);
    const hit = s.add.rectangle(this.well.x, this.well.y, this.well.w, this.well.h, 0, 0).setOrigin(0).setInteractive();
    hit.on("pointerdown", (p) => {
      this.drag = { y: p.worldY, start: this.scroll, moved: false };
      s.tweens.killTweensOf(this.track);
    });
    hit.on("pointermove", (p) => {
      if (!this.drag || !p.isDown) return;
      const dy = p.worldY - this.drag.y;
      if (Math.abs(dy) > 8) this.drag.moved = true;
      if (this.drag.moved) this.setScroll(this.drag.start - dy);
    });
    hit.on("pointerup", (p) => {
      const d = this.drag;
      this.drag = null;
      if (!d || d.moved) return;
      this.tapAt(p.worldX, p.worldY);
    });
    hit.on("pointerout", () => {
      if (this.drag?.moved) this.drag = null;
    });
    this.add(hit);
    const btn = (rect, color, stroke, cb) => {
      const [x, y] = at(rect[0] + rect[2] / 2, rect[1] + rect[3] / 2);
      const label = s.add.text(x, y - 3, "", style(26, color, stroke, 4)).setOrigin(0.5);
      const h = s.add.rectangle(x, y, rect[2] / 2, rect[3] / 2 + 8, 0, 0).setInteractive({ useHandCursor: true });
      h.on("pointerdown", () => label.setScale(label.scaleX * 0.94));
      h.on("pointerout", () => this.fitLabels());
      h.on("pointerup", () => {
        this.fitLabels();
        Sfx.play("click");
        cb();
      });
      this.add([label, h]);
      return label;
    };
    this.allLabel = btn(L5.btnAll, "#f0ffe0", "#0a3008", () => this.onClaimAll());
    this.eliteLabel = btn(L5.btnElite, "#3a1a04", "#fff0b0", () => this.onBuy());
    const [nx, ny] = at(...L5.note);
    this.note = s.add.text(nx, ny, STR.premiumTestNote, { fontFamily: FONT, fontSize: fs(16), color: "#a898c0" }).setOrigin(0.5);
    const [cx, cy] = at(L5.close[0], L5.close[1]);
    const closeHit = s.add.circle(cx, cy, 34, 0, 0).setInteractive({ useHandCursor: true });
    closeHit.on("pointerup", () => {
      Sfx.play("click");
      this.close();
    });
    this.add([this.note, closeHit]);
    const [ex, ey] = at(L5.btnElite[0], L5.btnElite[1]);
    const bm = s.make.graphics({ x: 0, y: BALANCE.layout.modalDY || 0 }, false);
    bm.fillStyle(16777215).fillRoundedRect(ex, ey, L5.btnElite[2] / 2, L5.btnElite[3] / 2, L5.btnElite[3] / 4);
    this.shine = s.add.rectangle(ex - 40, ey + 36, 40, 160, 16777215, 0.3).setAngle(18).setBlendMode(Phaser.BlendModes.ADD).setMask(bm.createGeometryMask());
    this.add(this.shine);
    s.tweens.add({ targets: this.shine, x: ex + L5.btnElite[2] / 2 + 40, duration: 1100, ease: "Sine.easeInOut", repeat: -1, repeatDelay: 2200 });
    this.pulse = s.tweens.add({ targets: { t: 0 }, t: 1, duration: 700, yoyo: true, repeat: -1, onUpdate: (tw) => {
      const a = 0.55 + 0.45 * tw.getValue();
      for (const r of this.rows) for (const t of ["free", "elite"]) if (r[t].glow.visible) r[t].glow.setAlpha(a);
    } });
    this.refresh();
  }
  fitLabels() {
    fit(this.allLabel, L5.btnAll[2] / 2 - 40);
    fit(this.eliteLabel, L5.btnElite[2] / 2 - 90);
  }
  maxScroll() {
    return Math.max(0, this.contentH - this.well.h);
  }
  setScroll(v) {
    this.scroll = Phaser.Math.Clamp(v, 0, this.maxScroll());
    this.track.y = -this.scroll;
  }
  // Coloca o próximo nível (ou o primeiro prêmio pronto) à vista.
  focusCurrent() {
    let i = passLevel().level;
    for (let k = 0; k < this.rows.length; k++) {
      if (cellState("free", k) === "ready" || cellState("elite", k) === "ready") {
        i = k;
        break;
      }
    }
    this.setScroll(Math.max(0, i - 1) * ROW_H7);
  }
  tapAt(px, py) {
    const ly = py - this.y - this.well.y + this.scroll - 4;
    const i = Math.floor(ly / ROW_H7);
    if (i < 0 || i >= this.rows.length) return;
    const row = this.rows[i];
    let t = null;
    if (Math.abs(px - this.colX.free) <= CELL_W / 2) t = "free";
    else if (Math.abs(px - this.colX.elite) <= CELL_W / 2) t = "elite";
    if (!t) return;
    const st = cellState(t, i);
    const c = row[t];
    this.scene.tweens.add({ targets: c.card, scaleX: c.card.scaleX * 0.95, scaleY: c.card.scaleY * 0.95, duration: 70, yoyo: true });
    if (st === "ready") this.onClaim(t, i);
    else if (st === "elite") this.scene.toast?.show(STR.passEliteNeeded, 2400);
    else if (st === "locked") this.scene.toast?.show(`${c.text} \xB7 ${STR.passLocked(i + 1)}`, 2400);
    else this.scene.toast?.show(c.text, 1600);
  }
  close() {
    super.close();
    this.scene.time.delayedCall(250, () => {
      if (!this.visible) freeArt(this.scene, ART6, this.art);
    });
  }
  show() {
    ensurePass();
    if (this.art) restoreArt(this.scene, ART6, "assets/ui/season_window.webp", this.art, ART_W, ART_H);
    this.open();
    if (!this.art) return;
    this.refresh();
    this.focusCurrent();
    if (this.art.texture.key !== ART6) return;
    const sx = ART_W / this.art.width, sy = ART_H / this.art.height;
    this.art.setScale(sx * 0.94, sy * 0.94);
    this.scene.tweens.add({ targets: this.art, scaleX: sx, scaleY: sy, duration: 260, ease: "Back.easeOut" });
  }
  refresh() {
    if (!this.art) return;
    const P3 = BALANCE.seasonPass;
    const lv = passLevel();
    this.seasonText.setText(STR.passSeason(passMonthName(), passDaysLeft()));
    this.levelText.setText(String(lv.level));
    const ratio = lv.max ? 1 : lv.into / lv.need;
    const fw = Math.max(this.barH, (this.barW - 6) * ratio);
    this.barFill.setDisplaySize(fw, this.barH - 6).setVisible(ratio > 0);
    this.barText.setText(lv.max ? STR.passMax : STR.passXp(lv.into, lv.need));
    const g = this.line.clear();
    const top = this.rows[0].y, bot = this.rows[this.rows.length - 1].y;
    g.fillStyle(1970742, 1).fillRoundedRect(this.colX.mid - 5, top, 10, bot - top, 5);
    if (lv.level > 1) g.fillStyle(16762944, 1).fillRoundedRect(this.colX.mid - 5, top, 10, this.rows[lv.level - 1].y - top, 5);
    this.rows.forEach((r, i) => {
      const reached = i < lv.level;
      r.medal.setFrame(reached ? "medal_on" : "medal_off").setDisplaySize(58, 58);
      r.num.setColor(reached ? "#ffe680" : "#9a8ab8");
      for (const t of ["free", "elite"]) {
        const c = r[t];
        const st = cellState(t, i);
        c.glow.setVisible(st === "ready");
        const dim = st === "claimed" ? 0.45 : st === "locked" ? 0.75 : 1;
        c.card.setAlpha(st === "claimed" ? 0.6 : 1);
        c.icon.setAlpha(dim);
        c.amount.setAlpha(dim);
        c.mark.setVisible(st === "claimed" || st === "elite" || t === "elite" && !economy.pass.elite);
        c.mark.setFrame(st === "claimed" ? "check" : "lock").setDisplaySize(34, 34);
      }
    });
    const n = claimableCount();
    this.allLabel.setText(STR.passCollectAll(n)).setAlpha(n ? 1 : 0.6);
    this.eliteLabel.setText(economy.pass.elite ? STR.passEliteOn : STR.passBuyElite(P3.priceLabel));
    this.shine.setVisible(!economy.pass.elite);
    this.fitLabels();
    this.note.setVisible(P3.testMode && !economy.pass.elite);
  }
};

// src/ui/LoginModal.js
var W26 = BALANCE.screen.width;
var CELL4 = 140;
var GAP4 = 12;
var CH = 150;
var LEGEND = 15766074;
var LoginModal = class extends Modal {
  constructor(scene, { onClaim }) {
    super(scene, 440, 0.8);
    const s = scene;
    this.onClaim = onClaim;
    this.card = frame(s, W26 / 2, 640, W26 - 60, 640, COL.panel).setStrokeStyle(5, COL.gold).setInteractive();
    this.title = txt(s, W26 / 2, 360, STR.loginTitle, 38, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 8);
    this.sub = txt(s, W26 / 2, 410, STR.loginSub, 19, TXT.dim).setOrigin(0.5).setAlign("center").setWordWrapWidth(W26 - 120);
    this.add([this.card, this.title, this.sub]);
    const x0 = W26 / 2 - (4 * CELL4 + 3 * GAP4) / 2;
    const rows = [500, 500 + CH + GAP4];
    const n = LOGIN_DAYS().length;
    this.cells = [];
    for (let i = 0; i < n; i++) {
      const big = i === n - 1;
      const col = i < 4 ? i : i - 4;
      const w = big ? CELL4 * 2 + GAP4 : CELL4;
      const x = x0 + col * (CELL4 + GAP4);
      const y = rows[i < 4 ? 0 : 1];
      const c = this.makeCell(x, y, w, i, big);
      this.cells.push(c);
    }
    this.sparks = s.add.particles(0, 0, "spark", {
      speed: { min: 120, max: 380 },
      lifespan: 850,
      scale: { start: 3, end: 0 },
      gravityY: 300,
      emitting: false,
      tint: [15251530, 16773544, 16777215]
    });
    this.btn = new Button(s, W26 / 2, 890, W26 - 200, 84, STR.loginCollect, () => this.claim(), { fontSize: 28 });
    this.add([this.sparks, this.btn]);
  }
  makeCell(x, y, w, i, big) {
    const s = this.scene;
    const cx = x + w / 2;
    const bg = frame(s, cx, y + CH / 2, w, CH, big ? 3806256 : COL.card).setStrokeStyle(3, big ? LEGEND : COL.border);
    const rays = big ? s.add.star(cx, y + 78, 10, 22, 70, LEGEND, 0.25) : null;
    const label = txt(s, cx, y + 18, STR.loginDay(i + 1), 18, big ? "#ffc070" : TXT.dim, true).setOrigin(0.5);
    const icon = s.add.image(cx, y + 74, "coin").setScale(4);
    const icon2 = s.add.image(cx + 30, y + 74, "key").setScale(4).setVisible(false);
    const amount = txt(s, cx, y + 128, "", 19, TXT.main, true).setOrigin(0.5);
    const shade = s.add.rectangle(cx, y + CH / 2, w, CH, 0, 0.55);
    const check = txt(s, cx, y + 70, "\u2713", 64, "#7fe07a", true).setOrigin(0.5).setStroke("#123010", 8);
    const parts = [bg, label, icon, icon2, amount, shade, check];
    if (rays) parts.splice(1, 0, rays);
    this.add(parts);
    return { bg, rays, label, icon, icon2, amount, shade, check, cx, cy: y + 74, big };
  }
  // Ícone e texto do prêmio de cada dia.
  fill(c, i) {
    const r = loginReward(i);
    let icon = "coin";
    let scale = 4;
    let text2 = fmt(r.gold);
    let color = TXT.gold;
    if (r.legend) {
      icon = "cage";
      scale = 6;
      text2 = STR.loginLegend;
      color = "#ffc070";
    } else if (r.cages) {
      icon = "cage";
      scale = 3.2;
      text2 = `\xD7${r.cages}`;
      color = TXT.good;
    } else if (r.crystals) {
      icon = "crystal";
      scale = 4;
      text2 = `\xD7${r.crystals}`;
      color = "#9fe8ff";
    }
    c.icon.setTexture(icon).setScale(scale).setX(r.keys ? c.cx - 26 : c.cx);
    c.icon2.setVisible(!!r.keys).setX(c.cx + 30);
    if (r.keys) text2 = `${text2} + ${r.keys}`;
    if (r.legend) c.icon.setTint(LEGEND);
    else c.icon.clearTint();
    fit(c.amount.setText(text2).setColor(color), c.big ? 260 : 130);
  }
  show() {
    const today = loginIndex();
    const avail = loginAvailable();
    this.cells.forEach((c, i) => {
      this.fill(c, i);
      const done = i < today || !avail && i === today;
      c.shade.setVisible(done);
      c.check.setVisible(done).setScale(1);
      const isToday = avail && i === today;
      c.bg.setStrokeStyle(isToday ? 5 : 3, isToday ? COL.gold : c.big ? LEGEND : COL.border);
      this.scene.tweens.killTweensOf(c.icon);
      c.icon.setAngle(0);
      if (isToday) this.scene.tweens.add({ targets: c.icon, angle: { from: -7, to: 7 }, duration: 260, yoyo: true, repeat: -1 });
      if (c.rays) {
        this.scene.tweens.killTweensOf(c.rays);
        this.scene.tweens.add({ targets: c.rays, angle: 360, duration: 8e3, repeat: -1 });
      }
    });
    this.btn.setVisible(avail);
    this.claimed = false;
    this.open();
  }
  claim() {
    if (this.claimed) return;
    this.claimed = true;
    const c = this.cells[loginIndex()];
    const res = this.onClaim();
    if (!res) {
      this.close();
      return;
    }
    this.scene.tweens.killTweensOf(c.icon);
    c.icon.setAngle(0);
    this.sparks.explode(c.big ? 50 : 28, c.cx, c.cy);
    c.shade.setVisible(true).setAlpha(0);
    c.check.setVisible(true).setScale(0);
    this.scene.tweens.add({ targets: c.shade, alpha: 0.55, duration: 250 });
    this.scene.tweens.add({ targets: c.check, scale: 1, duration: 280, ease: "Back.easeOut" });
    this.btn.setVisible(false);
    this.scene.time.delayedCall(750, () => {
      this.close();
      this.after?.(res);
    });
  }
};

// src/ui/PremiumModal.js
var W27 = BALANCE.screen.width;
var CY3 = 640;
var ART7 = "premium_window";
var ART_W2 = 640;
var ART_H2 = 1010;
var ART_X2 = 40;
var ART_Y2 = 135;
var at2 = (px, py) => [ART_X2 + px / 2, ART_Y2 + py / 2];
var STATUS = at2(640, 1592);
var BTN2 = { x: at2(640, 0)[0], y: at2(0, 1740)[1], w: 500, h: 80 };
var NOTE = at2(640, 1880);
var CLOSE = at2(1196, 84);
var PremiumModal = class extends Modal {
  constructor(scene, { onBuy }) {
    super(scene, 430, 0.82);
    this.onBuy = onBuy;
    this.buildFallback(scene);
    this.loadArt();
  }
  // Versão simples (só enquanto a arte não carregou).
  buildFallback(s) {
    const P3 = BALANCE.premium;
    const f = this.fallback = s.add.container(0, 0);
    const cardBg = frame(s, W27 / 2, CY3, W27 - 80, 1010, COL.panel).setStrokeStyle(5, COL.gold).setInteractive();
    f.add([
      cardBg,
      s.add.image(W27 / 2, CY3 - 360, "icon_premium").setScale(9),
      txt(s, W27 / 2, CY3 - 240, STR.premiumTitle, 40, TXT.gold).setOrigin(0.5).setStroke("#12081c", 6),
      txt(s, W27 / 2, CY3 - 180, STR.premiumSub, 21, TXT.dim).setOrigin(0.5)
    ]);
    const perks = [
      STR.premiumPerks[0](P3.dailyCrystals),
      STR.premiumPerks[1](Math.round(P3.recoveryBonus * 100)),
      STR.premiumPerks[2](P3.expeditionSlots),
      STR.premiumPerks[3](P3.offlineHours),
      STR.premiumPerks[4](),
      STR.premiumPerks[5]()
    ];
    perks.forEach((p, i) => f.add(fit(txt(s, 90, CY3 - 110 + i * 60, `\u2022 ${p}`, 21, TXT.main).setOrigin(0, 0.5), W27 - 180)));
    this.fallbackBtn = new Button(s, W27 / 2, CY3 + 380, W27 - 200, 84, "", () => this.onBuy(), { fontSize: 28, color: 14195240, border: 8013830 });
    this.fallbackClose = new Button(s, W27 - 74, CY3 - 470, 58, 58, "X", () => this.close(), { fontSize: 26, color: COL.danger, border: COL.dangerBorder });
    f.add([this.fallbackBtn, this.fallbackClose]);
    this.add(f);
  }
  loadArt() {
    const s = this.scene;
    if (s.textures.exists(ART7)) {
      this.buildArt();
      return;
    }
    s.load.image(ART7, "assets/ui/premium_window.webp");
    s.load.once(`filecomplete-image-${ART7}`, () => this.buildArt());
    s.load.start();
  }
  buildArt() {
    if (this.art) return;
    const s = this.scene;
    s.textures.get(ART7).setFilter(Phaser.Textures.FilterMode.LINEAR);
    this.fallback.setVisible(false);
    this.art = s.add.image(W27 / 2, CY3, ART7).setDisplaySize(ART_W2, ART_H2).setInteractive();
    this.add(this.art);
    const mg = s.make.graphics({ x: 0, y: BALANCE.layout.modalDY || 0 }, false);
    mg.fillStyle(16777215).fillRoundedRect(ART_X2 + 12, ART_Y2 + 12, ART_W2 - 24, 290, 20);
    mg.fillRoundedRect(BTN2.x - BTN2.w / 2, BTN2.y - BTN2.h / 2, BTN2.w, BTN2.h, BTN2.h / 2);
    this.shine = s.add.rectangle(ART_X2 - 80, CY3 - 200, 70, 1100, 16777215, 0.22).setAngle(18).setBlendMode(Phaser.BlendModes.ADD).setMask(mg.createGeometryMask());
    this.add(this.shine);
    s.tweens.add({ targets: this.shine, x: ART_X2 + ART_W2 + 80, duration: 1300, ease: "Sine.easeInOut", repeat: -1, repeatDelay: 2e3 });
    this.status = s.add.text(STATUS[0], STATUS[1], "", {
      fontFamily: FONT,
      fontSize: fs(23),
      color: "#9be37a",
      stroke: "#120826",
      strokeThickness: 6
    }).setOrigin(0.5);
    this.btnLabel = s.add.text(BTN2.x, BTN2.y - 3, "", {
      fontFamily: FONT,
      fontSize: fs(30),
      color: "#3a1a04",
      stroke: "#fff0b0",
      strokeThickness: 3
    }).setOrigin(0.5);
    this.note = s.add.text(NOTE[0], NOTE[1], STR.premiumTestNote, {
      fontFamily: FONT,
      fontSize: fs(16),
      color: "#a898d0"
    }).setOrigin(0.5);
    const btnHit = s.add.rectangle(BTN2.x, BTN2.y, BTN2.w, BTN2.h + 10, 0, 0).setInteractive({ useHandCursor: true });
    btnHit.on("pointerdown", () => this.btnLabel.setScale(0.94));
    btnHit.on("pointerout", () => this.btnLabel.setScale(1));
    btnHit.on("pointerup", () => {
      this.btnLabel.setScale(1);
      Sfx.play("click");
      this.onBuy();
    });
    const closeHit = s.add.circle(CLOSE[0], CLOSE[1], 34, 0, 0).setInteractive({ useHandCursor: true });
    closeHit.on("pointerup", () => {
      Sfx.play("click");
      this.close();
    });
    this.add([this.status, this.btnLabel, this.note, btnHit, closeHit]);
    this.refresh();
    if (!this.visible) freeArt(s, ART7, this.art);
  }
  close() {
    super.close();
    this.scene.time.delayedCall(250, () => {
      if (!this.visible) freeArt(this.scene, ART7, this.art);
    });
  }
  show() {
    if (this.art) restoreArt(this.scene, ART7, "assets/ui/premium_window.webp", this.art, ART_W2, ART_H2);
    this.refresh();
    this.open();
    if (this.art && this.art.texture.key === ART7) {
      const sx = ART_W2 / this.art.width, sy = ART_H2 / this.art.height;
      this.art.setScale(sx * 0.94, sy * 0.94);
      this.scene.tweens.add({ targets: this.art, scaleX: sx, scaleY: sy, duration: 260, ease: "Back.easeOut" });
    }
  }
  refresh() {
    const P3 = BALANCE.premium;
    const on = premiumActive();
    const label = on ? STR.premiumRenew(P3.priceLabel) : STR.premiumBuy(P3.priceLabel);
    this.fallbackBtn.setLabel(label);
    if (!this.art) return;
    this.status.setText(on ? STR.premiumActive(premiumDaysLeft()) : STR.premiumPrice(P3.priceLabel, P3.days)).setColor(on ? "#9be37a" : "#ffe680");
    fit(this.btnLabel.setText(label), BTN2.w - 120);
    this.note.setVisible(P3.testMode);
  }
};

// src/systems/MineralTrade.js
var T = BALANCE.mineralTrade;
function maxLots(from) {
  return Math.floor((economy.minerals[from] || 0) / T.give);
}
function tradeQuote(lots) {
  return { give: lots * T.give, get: lots * T.get };
}
function tradeMineral(from, to, lots) {
  lots = Math.floor(lots);
  if (from === to || lots <= 0 || lots > maxLots(from)) return 0;
  const q = tradeQuote(lots);
  economy.minerals[from] -= q.give;
  economy.minerals[to] += q.get;
  economy.stats.mineralTrades = (economy.stats.mineralTrades || 0) + 1;
  economy.emit("currency");
  return q.get;
}

// src/ui/MythShardModal.js
var W28 = BALANCE.screen.width;
var TOP3 = 96;
var BOTTOM = 1200;
var X05 = 54;
var XW3 = W28 - 108;
var RED2 = 14170714;
var PINK = 16747176;
var PINK_T = "#ff8aa8";
var STROKE6 = "#14061a";
var CARD_Y4 = 614;
var CARD_H6 = 128;
var CARD_GAP2 = 12;
var BTN_Y3 = 1130;
function mythIcon(s, x, y, size) {
  const img = s.add.image(x, y, "crystal");
  img.setScale(size / img.height);
  if (img.preFX) img.preFX.addColorMatrix().hue(150).saturate(0.35, true).brightness(1.08, true);
  else img.setTint(16747176);
  return img;
}
var MythShardModal = class extends Modal {
  // nav: { boss(d, w), colossus(), abyss(), form() }
  constructor(scene, nav) {
    super(scene, 440, 0.8);
    const s = scene;
    this.nav = nav;
    this.fx = [];
    this.add(frame(s, W28 / 2, (TOP3 + BOTTOM) / 2, W28 - 48, BOTTOM - TOP3, 1706006).setStrokeStyle(5, RED2).setInteractive());
    this.add(s.add.text(W28 / 2, TOP3 + 50, STR.mythWinTitle, { fontFamily: TITLE_FONT, fontSize: fs(32), color: PINK_T }).setOrigin(0.5).setStroke(STROKE6, 8));
    const EY = TOP3 + 156;
    this.rays = s.add.graphics({ x: W28 / 2, y: EY });
    this.rays.fillStyle(RED2, 0.22);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, b = a + 0.13;
      this.rays.fillTriangle(0, 0, Math.cos(a - 0.13) * 92, Math.sin(a - 0.13) * 92, Math.cos(b) * 92, Math.sin(b) * 92);
    }
    this.glow = s.add.circle(W28 / 2, EY, 58, PINK, 0.22);
    this.glow2 = s.add.circle(W28 / 2, EY, 40, 16765148, 0.18);
    this.shard = mythIcon(s, W28 / 2, EY, 104);
    this.sparks = Array.from({ length: 7 }, () => s.add.circle(W28 / 2, EY, 3, 16765148, 0));
    this.add([this.rays, this.glow, this.glow2, this.shard, ...this.sparks]);
    this.EY = EY;
    this.count = txt(s, W28 / 2, TOP3 + 254, "", 34, TXT.main, true).setOrigin(0.5).setStroke(STROKE6, 6);
    const BW = XW3 - 60, BX = W28 / 2 - BW / 2, BY = TOP3 + 296;
    this.barBg = s.add.rectangle(BX, BY, BW, 26, 2756130).setOrigin(0, 0.5).setStrokeStyle(3, RED2);
    this.bar = s.add.rectangle(BX + 3, BY, 4, 20, 16730736).setOrigin(0, 0.5);
    this.barShine = s.add.rectangle(BX + 3, BY - 5, 4, 5, 16761040, 0.55).setOrigin(0, 0.5);
    const ticks = s.add.graphics();
    ticks.lineStyle(2, 1312282, 0.7);
    for (let i = 1; i < 10; i++) ticks.lineBetween(BX + BW * i / 10, BY - 10, BX + BW * i / 10, BY + 10);
    this.left = txt(s, W28 / 2, TOP3 + 334, "", 18, "#ffd0dc", true).setOrigin(0.5).setStroke(STROKE6, 4);
    this.add([this.count, this.barBg, this.bar, this.barShine, ticks, this.left]);
    this.BW = BW;
    const RY = TOP3 + 360, RH = 112;
    this.add(frame(s, X05, RY, XW3, RH, 2361886).setOrigin(0).setStrokeStyle(3, 9054792));
    this.add(fit(txt(s, W28 / 2, RY + 24, STR.mythReward, 16, TXT.gold, true).setOrigin(0.5).setStroke(STROKE6, 4), XW3 - 32));
    const slot = (XW3 - 32) / 4;
    ROLE_IDS.forEach((id, i) => {
      const cx = X05 + 16 + slot * i + slot / 2;
      const ic = s.add.image(cx, RY + 60, `role_${id}`);
      ic.setScale(38 / ic.height);
      const nm = fit(txt(s, cx, RY + 92, ROLES2[id].name, 14, TXT.main, true).setOrigin(0.5).setStroke(STROKE6, 3), slot - 12);
      this.add([ic, nm]);
    });
    this.add(txt(s, X05 + 4, CARD_Y4 - 22, STR.mythWhere, 20, PINK_T, true).setOrigin(0, 0.5).setStroke(STROKE6, 4));
    this.add(txt(s, X05 + XW3 - 4, CARD_Y4 - 22, STR.mythTapGo, 14, TXT.dim).setOrigin(1, 0.5));
    this.cards = [
      this.sourceCard(s, 0, "star", 16760896, () => this.go("boss")),
      this.sourceCard(s, 1, "ui_bomb", 16738906, () => this.go("colossus")),
      this.sourceCard(s, 2, "icon_ranking", 11832575, () => this.go("abyss"))
    ];
    const fy = CARD_Y4 + 3 * (CARD_H6 + CARD_GAP2) + 6;
    this.earned = txt(s, W28 / 2, fy, "", 15, "#e8c8d8").setOrigin(0.5);
    this.also = txt(s, W28 / 2, fy + 26, STR.mythAlso, 14, TXT.dim).setOrigin(0.5);
    fit(this.also, XW3 - 20);
    this.add([this.earned, this.also]);
    this.formBtn = new Button(s, W28 / 2 - 96, BTN_Y3, 310, 76, STR.mythFormBtn, () => {
      this.close();
      this.nav.form?.();
    }, {
      fontSize: 24,
      color: 9050682,
      border: 16743060,
      onDisabledClick: () => s.toast.show(economy.rosterFull() ? STR.mythRosterFull : STR.mythLeft(shardsNeed() - shardCount()), 2e3)
    });
    this.closeBtn = new Button(s, W28 / 2 + 168, BTN_Y3, 170, 76, STR.close, () => this.close(), { fontSize: 22, color: COL.card, border: COL.border });
    this.add([this.formBtn, this.closeBtn]);
    this.backdrop.on("pointerup", () => this.close());
    economy.on("currency", () => {
      if (this.isOpen) this.refresh();
    });
  }
  sourceCard(s, i, icon, tint, onGo) {
    const y = CARD_Y4 + i * (CARD_H6 + CARD_GAP2);
    const bg = frame(s, X05, y, XW3, CARD_H6, 2099740).setOrigin(0).setStrokeStyle(3, 9054792).setInteractive({ useHandCursor: true });
    const med = s.add.circle(X05 + 58, y + CARD_H6 / 2, 42, 3805232).setStrokeStyle(3, tint);
    const ic = s.add.image(X05 + 58, y + CARD_H6 / 2, icon);
    ic.setScale(52 / ic.height);
    if (icon === "crystal") ic.setTint(tint);
    const TX = X05 + 114, TW2 = XW3 - 114 - 142;
    const title = txt(s, TX, y + 30, "", 20, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE6, 4);
    const how = txt(s, TX, y + 64, "", 15, "#f0dce8").setOrigin(0, 0.5);
    const now = txt(s, TX, y + 96, "", 15, TXT.good, true).setOrigin(0, 0.5);
    const lock = s.add.image(X05 + XW3 - 76, y + CARD_H6 / 2, "icon_lock").setVisible(false);
    lock.setScale(44 / lock.height);
    const btn = new Button(s, X05 + XW3 - 76, y + CARD_H6 / 2, 106, 62, STR.mythGo, onGo, {
      fontSize: 22,
      color: 9050682,
      border: 16743060
    });
    bg.on("pointerup", () => {
      if (btn.enabled !== false && btn.visible) {
        Sfx.play("click");
        onGo();
      }
    });
    this.add([bg, med, ic, title, how, now, lock, btn]);
    return { bg, med, ic, title, how, now, lock, btn, tint, TW: TW2 };
  }
  show() {
    this.refresh();
    this.open();
    this.startFx();
  }
  close() {
    this.stopFx();
    super.close();
  }
  // ---- efeitos (só enquanto a janela está aberta)
  startFx() {
    this.stopFx();
    const tw = this.scene.tweens;
    const EY = this.EY;
    this.fx.push(tw.add({ targets: this.rays, angle: 360, duration: 16e3, repeat: -1 }));
    this.fx.push(tw.add({ targets: this.glow, scale: 1.18, alpha: 0.34, duration: 1100, yoyo: true, repeat: -1, ease: "Sine.inOut" }));
    this.fx.push(tw.add({ targets: this.shard, y: EY - 8, duration: 1500, yoyo: true, repeat: -1, ease: "Sine.inOut" }));
    this.sparks.forEach((p, i) => {
      const run = () => {
        const a = Math.random() * Math.PI * 2, r = 30 + Math.random() * 40;
        p.setPosition(W28 / 2 + Math.cos(a) * r, EY + 30 + Math.sin(a) * 20).setAlpha(0).setScale(0.6 + Math.random());
        return tw.add({
          targets: p,
          y: p.y - 70 - Math.random() * 40,
          alpha: { from: 0.9, to: 0 },
          duration: 1400 + Math.random() * 800,
          delay: i * 260,
          onComplete: () => {
            if (this.isOpen) this.fx.push(run());
          }
        });
      };
      this.fx.push(run());
    });
  }
  stopFx() {
    this.fx.forEach((t) => t.stop());
    this.fx = [];
    this.rays.setAngle(0);
    this.glow.setScale(1).setAlpha(0.22);
    this.shard.y = this.EY;
    this.sparks.forEach((p) => p.setAlpha(0));
  }
  // ---- dados de cada fonte
  bossInfo() {
    const M3 = BALANCE.mythShards, spw = economy.spw;
    let n = 0, sum = 0, target = null;
    for (let d = 2; d < M3.bossFirst.length; d++) {
      for (let w = 0; w < WORLDS.length; w++) {
        if (economy.progress[d][w] >= spw) continue;
        n++;
        sum += M3.bossFirst[d];
        if (!target && economy.worldAvailable(d, w)) target = { d, w };
      }
    }
    return { open: economy.difficultyAvailable(2), n, sum, target };
  }
  abyssToday() {
    return economy.stats.mythAbyssDay === todayKey() ? economy.stats.mythAbyssToday || 0 : 0;
  }
  refresh() {
    const M3 = BALANCE.mythShards, C = BALANCE.colossus;
    const have = shardCount(), need = shardsNeed();
    const ready = have >= need;
    this.count.setText(`${have} / ${need}`).setColor(ready ? "#8fe07a" : TXT.main);
    this.bar.width = Math.max(4, (this.BW - 6) * Math.min(1, have / need));
    this.barShine.width = this.bar.width;
    this.bar.setFillStyle(ready ? 5951594 : 16730736);
    this.left.setText(ready ? economy.rosterFull() ? STR.mythRosterFull : STR.mythReady : STR.mythLeft(need - have)).setColor(ready ? "#8fe07a" : "#ffd0dc");
    fit(this.left, XW3 - 20);
    this.formBtn.setEnabled(canFormMythic());
    const open = economy.endlessUnlocked();
    const b = this.bossInfo();
    this.paint(this.cards[0], {
      title: STR.mythSrcBoss,
      how: STR.mythSrcBossHow(M3.bossFirst[2], M3.bossFirst[3], M3.bossFirst[4]),
      now: !b.open ? STR.mythSrcBossLock : b.n ? STR.mythSrcBossLeft(b.n, b.sum) : STR.mythSrcBossDone,
      open: b.open,
      done: b.open && !b.n
    });
    const tier = C.tiers.filter((t) => economy.stats.colossusWeekBest >= t).length;
    const tries = this.scene.battle.colossusTriesLeft();
    this.paint(this.cards[1], {
      title: STR.mythSrcCol,
      how: STR.mythSrcColHow(M3.colossusFromTier),
      now: open ? STR.mythSrcColNow(tier, tries, C.attemptsPerDay) : STR.abyssLocked,
      open
    });
    const today = this.abyssToday(), best = economy.stats.endlessBest;
    this.paint(this.cards[2], {
      title: STR.mythSrcAbyss,
      how: STR.mythSrcAbyssHow(M3.abyssEvery, M3.abyssFrom),
      now: !open ? STR.abyssLocked : today >= M3.abyssDailyCap ? STR.mythSrcAbyssCap(M3.abyssDailyCap, best) : STR.mythSrcAbyssNow(today, M3.abyssDailyCap, best),
      open,
      done: open && today >= M3.abyssDailyCap
    });
    const st = economy.stats;
    this.earned.setText(STR.mythEarned(st.mythShards_boss || 0, st.mythShards_colossus || 0, st.mythShards_abyss || 0, st.mythFormed || 0));
    fit(this.earned, XW3 - 20);
  }
  paint(c, { title, how, now, open, done }) {
    c.title.setText(title).setColor(open ? "#ffe2ea" : TXT.dim);
    c.how.setText(how).setColor(open ? "#f0dce8" : TXT.dim);
    c.now.setText(now).setColor(!open ? "#ffb070" : done ? "#8fe07a" : "#ffd86a");
    [c.title, c.how, c.now].forEach((t) => fit(t, c.TW));
    c.med.setStrokeStyle(3, open ? c.tint : 5917272);
    c.ic.setAlpha(open ? 1 : 0.4);
    c.bg.setStrokeStyle(3, open ? 9054792 : 3811896);
    c.btn.setVisible(open);
    c.lock.setVisible(!open);
  }
  go(kind) {
    if (kind === "boss") {
      const b = this.bossInfo();
      if (!b.open) {
        this.scene.toast.show(STR.mythSrcBossLock, 2e3);
        return;
      }
      this.close();
      this.nav.boss?.(b.target);
      this.scene.toast.show(STR.mythSrcGoBoss, 2600);
      return;
    }
    if (!economy.endlessUnlocked()) {
      this.scene.toast.show(STR.abyssLocked, 2e3);
      return;
    }
    this.close();
    this.nav[kind]?.();
    this.scene.toast.show(kind === "colossus" ? STR.mythSrcGoCol : STR.mythSrcGoAbyss, 2600);
  }
};

// src/ui/ResourcesModal.js
var W29 = BALANCE.screen.width;
var N2 = WORLDS.length;
var TOP4 = 160;
var BOTTOM2 = 1244;
var WX2 = 12;
var WW3 = W29 - 24;
var IX2 = 74;
var IW2 = W29 - 148;
var BTN_Y4 = BOTTOM2 - 116;
var ART8 = ["window", "gem_side", "title", "row", "box", "divider", "chip", "chip_sel", "preview", "arrow"];
var KW2 = 1.15;
var KEY4 = (n) => `bag_${n}`;
var STROKE7 = "#1a0830";
var hexText = (c) => `#${c.toString(16).padStart(6, "0")}`;
function bagTodo() {
  const ore = WORLDS.map(() => false);
  if (tabUnlocked("forge")) {
    for (const h of economy.heroes) {
      for (const it of economy.gearOf(h)) {
        if (it.plus < BALANCE.forge.breakFrom && !ore[it.world] && canAffordForge(it)) ore[it.world] = true;
      }
    }
  }
  const t = {
    ore,
    gems: tabUnlocked("forge") && gemStacks().some((g) => canMerge(g.key)),
    keys: canOpenChest(),
    essence: economy.heroes.some((h) => canAwaken(h)),
    sealed: tabUnlocked("inventory") && economy.sealed.length > 0,
    myth: canFormMythic()
  };
  t.any = ore.some(Boolean) || t.gems || t.keys || t.essence || t.sealed || t.myth;
  return t;
}
function nine2(s, key, x, y, w, h, l, r, t, b, k) {
  return s.add.nineslice(x, y, key, null, w / k, h / k, l, r, t, b).setOrigin(0).setScale(k);
}
var ResourcesModal = class extends Modal {
  constructor(scene) {
    super(scene, 420, 0.78);
    this.built = false;
    this.mode = "bag";
    this.from = 0;
    this.to = 1;
    this.lots = 1;
    this.backdrop.on("pointerup", () => this.close());
    economy.on("currency", () => {
      if (this.isOpen && this.built) this.refresh();
    });
  }
  ensureArt(cb) {
    const s = this.scene;
    const missing = ART8.filter((n) => !s.textures.exists(KEY4(n)));
    if (!missing.length) {
      cb();
      return;
    }
    missing.forEach((n) => s.load.image(KEY4(n), `assets/ui/bag/${n}.png`));
    s.load.once("complete", () => {
      ART8.forEach((n) => s.textures.exists(KEY4(n)) && s.textures.get(KEY4(n)).setFilter(Phaser.Textures.FilterMode.LINEAR));
      cb();
    });
    s.load.start();
  }
  build() {
    if (this.built) return;
    this.built = true;
    const s = this.scene;
    const win = nine2(s, KEY4("window"), WX2, TOP4, WW3, BOTTOM2 - TOP4, 80, 80, 115, 115, KW2).setInteractive();
    const mid = (TOP4 + BOTTOM2) / 2;
    const gl = s.add.image(WX2 - 2, mid, KEY4("gem_side")).setOrigin(0, 0.5).setScale(KW2);
    const gr = s.add.image(WX2 + WW3 + 2, mid, KEY4("gem_side")).setOrigin(1, 0.5).setScale(KW2).setFlipX(true);
    const rib = s.add.image(W29 / 2, TOP4 + 6, KEY4("title")).setScale(0.74);
    this.title = s.add.text(W29 / 2, TOP4 + 6 + 5, "", { fontFamily: TITLE_FONT, fontSize: fs(32), color: "#fff3c4" }).setOrigin(0.5).setStroke("#2a0c40", 7);
    this.sub = txt(s, W29 / 2, TOP4 + 122, "", 16, "#e8dcff").setOrigin(0.5).setAlign("center").setWordWrapWidth(IW2 - 10).setStroke(STROKE7, 3);
    this.add([win, gl, gr, rib, this.title, this.sub]);
    this.buildBag(s);
    this.buildTrade(s);
  }
  // ---------- Bolsa ----------
  buildBag(s) {
    const v = this.bag = s.add.container(0, 0);
    this.add(v);
    const RH = 84, k = RH / 123;
    this.oreRows = WORLDS.map((wd, i) => {
      const y = TOP4 + 166 + i * (RH + 8);
      const bg = nine2(s, KEY4("row"), IX2, y, IW2, RH, 135, 45, 0, 0, k);
      const glow = s.add.circle(IX2 + 45, y + RH / 2, 30, 16765024, 0.25);
      const icon = s.add.image(IX2 + 45, y + RH / 2, `ore_${i}`).setDisplaySize(46, 46);
      const name = txt(s, IX2 + 100, y + RH / 2 - 11, wd.mineral.name, 19, hexText(wd.mineral.light), true).setOrigin(0, 0.5).setStroke(STROKE7, 4);
      const where = txt(s, IX2 + 100, y + RH / 2 + 13, STR.bagOreWhere(i + 1, wd.name), 11, "#cdb8ec").setOrigin(0, 0.5);
      fit(where, 250);
      const count = txt(s, IX2 + IW2 - 132, y + RH / 2, "0", 25, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE7, 4);
      const use = this.useTag(s, IX2 + IW2 - 82, y + RH / 2, STR.bagUse.ore);
      this.tap(bg, () => this.go("ore"));
      const dot = this.dot(s, IX2 + 68, y + 16);
      v.add([bg, glow, icon, name, where, count, ...use, dot]);
      return { count, glow, dot };
    });
    const dy = TOP4 + 166 + N2 * (RH + 8) + 18;
    v.add(s.add.image(W29 / 2, dy + 4, KEY4("divider")).setDisplaySize(IW2 - 200, (IW2 - 200) * 95 / 402));
    const others = [
      ["key", 4.2, STR.bagKeys, "keys"],
      ["essence", 3.2, STR.bagEssence, "essence"],
      ["sealed", 3, STR.bagSealed, "sealed"],
      ["gem_ruby", 3.4, STR.bagGems, "gems"]
    ];
    const BW = (IW2 - 14) / 2, BH = 66, kb = BH / 120;
    this.otherDots = {};
    this.otherTexts = others.map(([icon, sc, label, kind], i) => {
      const x = IX2 + i % 2 * (BW + 14), y = dy + 44 + Math.floor(i / 2) * (BH + 12);
      const bg = nine2(s, KEY4("box"), x, y, BW, BH, 125, 40, 0, 0, kb);
      const img = s.add.image(x + 36, y + BH / 2, icon).setScale(sc);
      const lab = txt(s, x + 76, y + BH / 2, label, 16, "#e8dcff", true).setOrigin(0, 0.5).setStroke(STROKE7, 3);
      const val = txt(s, x + BW - 58, y + BH / 2, "0", 21, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE7, 4);
      const arrow = txt(s, x + BW - 38, y + BH / 2 - 1, "\u203A", 28, TXT.gold, true).setOrigin(0.5).setStroke(STROKE7, 4);
      this.tap(bg, () => this.go(kind));
      const dot = this.dot(s, x + 58, y + 14);
      v.add([bg, img, lab, val, arrow, dot]);
      this.otherDots[kind] = dot;
      return val;
    });
    const my = dy + 44 + 2 * (BH + 12) + 4, MH = 74, km = MH / 123;
    const mbg = nine2(s, KEY4("row"), IX2, my, IW2, MH, 135, 45, 0, 0, km).setTint(16754876);
    const mglow = s.add.circle(IX2 + 41, my + MH / 2, 30, 16734842, 0.3);
    const mic = mythIcon(s, IX2 + 41, my + MH / 2, 46);
    const mname = txt(s, IX2 + 92, my + MH / 2, STR.mythTitle, 19, "#ff9ab0", true).setOrigin(0, 0.5).setStroke(STROKE7, 4);
    this.mythCount = txt(s, IX2 + IW2 - 132, my + MH / 2, "0/100", 21, TXT.main, true).setOrigin(1, 0.5).setStroke(STROKE7, 4);
    const muse = this.useTag(s, IX2 + IW2 - 82, my + MH / 2, STR.bagUse.myth);
    this.tap(mbg, () => this.go("myth"));
    this.otherDots.myth = this.dot(s, IX2 + 64, my + 14);
    v.add([mbg, mglow, mic, mname, this.mythCount, ...muse, this.otherDots.myth]);
    this.tradeBtn = new Button(s, W29 / 2 - 100, BTN_Y4, 270, 70, STR.bagTrade, () => this.show("trade", true), { fontSize: 22 });
    this.closeBtn = new Button(s, W29 / 2 + 156, BTN_Y4, 170, 70, STR.close, () => this.close(), {
      fontSize: 22,
      color: COL.card,
      border: COL.border
    });
    v.add([this.tradeBtn, this.closeBtn]);
  }
  dot(s, x, y) {
    return s.add.circle(x, y, 9, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
  }
  // Etiqueta "Forja ›" na ponta da linha: mostra para onde o toque leva.
  useTag(s, x, y, label) {
    const t = txt(s, x, y, `${label} \u203A`, 15, TXT.gold, true).setOrigin(0.5).setStroke(STROKE7, 4);
    return [t];
  }
  tap(obj, fn) {
    obj.setInteractive({ useHandCursor: true });
    obj.on("pointerdown", () => obj.setAlpha(0.85));
    obj.on("pointerout", () => obj.setAlpha(1));
    obj.on("pointerup", () => {
      obj.setAlpha(1);
      Sfx.play("click");
      fn();
    });
  }
  // Leva ao lugar onde o recurso é usado.
  go(kind) {
    const ui = this.scene;
    const open = (tab, then) => {
      if (!tabUnlocked(tab)) {
        ui.toast.show(STR.tabLocked(STR.tabs[tab], BALANCE.unlocks[tab]), 2200);
        return;
      }
      this.close();
      ui.showTab(tab);
      then?.();
    };
    const ritual = (view) => open("forge", () => {
      const f = ui.panels.forge;
      f.view = view;
      f.refresh();
    });
    if (kind === "ore") ritual("forja");
    else if (kind === "gems") ritual("gemas");
    else if (kind === "sealed") open("inventory");
    else if (kind === "essence") open("heroes", () => ui.toast.show(STR.bagEssenceGo, 2600));
    else if (kind === "myth") ui.mythShardModal.show();
    else if (kind === "keys") {
      if (economy.rewardChests > 0 && economy.keys > 0) {
        this.close();
        ui.showTab("battle");
        ui.doOpenChest();
      } else ui.toast.show(economy.keys > 0 ? STR.bagKeysNoChest : STR.bagKeysNoKey, 2800);
    }
  }
  // ---------- Troca ----------
  buildTrade(s) {
    const v = this.trade = s.add.container(0, 0);
    this.add(v);
    const GAP5 = 8, CW2 = (IW2 - GAP5 * (N2 - 1)) / N2, CH2 = 118;
    const chips = (y, side) => WORLDS.map((wd, i) => {
      const x = IX2 + CW2 / 2 + i * (CW2 + GAP5);
      const sel = s.add.image(x, y, KEY4("chip_sel")).setDisplaySize(CW2 * 374 / 312, CH2 * 367 / 299).setVisible(false);
      const bg = s.add.image(x, y, KEY4("chip")).setDisplaySize(CW2, CH2).setInteractive({ useHandCursor: true });
      const icon = s.add.image(x, y - 22, `ore_${i}`).setDisplaySize(42, 42);
      const name = txt(s, x, y + 12, wd.mineral.name, 13, hexText(wd.mineral.light), true).setOrigin(0.5).setStroke(STROKE7, 3);
      fit(name, CW2 - 26);
      const count = txt(s, x, y + 32, "0", 15, TXT.main, true).setOrigin(0.5).setStroke(STROKE7, 3);
      bg.on("pointerup", () => this.pick(side, i));
      v.add([sel, bg, icon, name, count]);
      return { bg, sel, count };
    });
    v.add(txt(s, IX2 + 6, TOP4 + 170, STR.tradeGive, 20, TXT.gold, true).setOrigin(0, 0.5).setStroke(STROKE7, 4));
    this.giveChips = chips(TOP4 + 252, "from");
    v.add(txt(s, IX2 + 6, TOP4 + 346, STR.tradeGet, 20, TXT.gold, true).setOrigin(0, 0.5).setStroke(STROKE7, 4));
    this.getChips = chips(TOP4 + 428, "to");
    const ay = TOP4 + 540;
    const small = { fontSize: 20, color: COL.card, border: COL.border };
    const minus = new Button(s, IX2 + 40, ay, 80, 60, "\u2212", () => this.step(-1), { ...small, fontSize: 30 });
    this.lotText = txt(s, IX2 + 128, ay, "", 24, TXT.main, true).setOrigin(0.5).setStroke(STROKE7, 4);
    const plus = new Button(s, IX2 + 216, ay, 80, 60, "+", () => this.step(1), { ...small, fontSize: 30 });
    const ten = new Button(s, IX2 + 322, ay, 110, 60, "\xD710", () => this.step(10), small);
    const max = new Button(s, IX2 + IW2 - 58, ay, 116, 60, STR.tradeMax, () => {
      this.lots = maxLots(this.from);
      this.refresh();
    }, small);
    v.add([minus, this.lotText, plus, ten, max]);
    const PH2 = 82, py = TOP4 + 616, kp = PH2 / 160;
    v.add(nine2(s, KEY4("preview"), IX2, py, IW2, PH2, 80, 80, 0, 0, kp));
    v.add(s.add.image(W29 / 2, py + PH2 / 2, KEY4("arrow")).setScale(0.55));
    this.giveIcon = s.add.image(IX2 + 76, py + PH2 / 2, "ore_0").setDisplaySize(42, 42);
    this.giveText = txt(s, IX2 + 106, py + PH2 / 2, "", 26, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE7, 4);
    this.getIcon = s.add.image(W29 / 2 + 60, py + PH2 / 2, "ore_1").setDisplaySize(42, 42);
    this.getText = txt(s, W29 / 2 + 90, py + PH2 / 2, "", 26, "#9fe8a0", true).setOrigin(0, 0.5).setStroke(STROKE7, 4);
    this.tradeNote = txt(s, W29 / 2, py + PH2 + 26, "", 16, "#cdb8ec").setOrigin(0.5).setAlign("center").setWordWrapWidth(IW2).setStroke(STROKE7, 3);
    v.add([this.giveIcon, this.giveText, this.getIcon, this.getText, this.tradeNote]);
    this.doBtn = new Button(s, W29 / 2 - 100, BTN_Y4, 270, 70, STR.tradeDo, () => this.doTrade(), {
      fontSize: 24,
      onDisabledClick: () => s.toast.show(STR.tradeNeed(BALANCE.mineralTrade.give, WORLDS[this.from].mineral.name), 2e3)
    });
    this.backBtn = new Button(s, W29 / 2 + 156, BTN_Y4, 170, 70, STR.close, () => this.back(), {
      fontSize: 22,
      color: COL.card,
      border: COL.border
    });
    v.add([this.doBtn, this.backBtn]);
  }
  // mode: 'bag' | 'trade'. fromBag: a troca foi aberta pela Bolsa (o botão volta para ela).
  show(mode = "bag", fromBag = false) {
    this.mode = mode;
    this.fromBag = fromBag;
    if (mode === "trade") {
      const most = economy.minerals.indexOf(Math.max(...economy.minerals));
      this.from = most;
      this.to = economy.world !== most ? economy.world : (most + 1) % N2;
      this.lots = 1;
    }
    this.ensureArt(() => {
      this.build();
      if (!this.isOpen) this.open();
      this.refresh();
    });
  }
  back() {
    if (this.fromBag) this.show("bag");
    else this.close();
  }
  pick(side, i) {
    Sfx.play("click");
    if (side === "from") {
      if (i === this.to) this.to = this.from;
      this.from = i;
    } else {
      if (i === this.from) this.from = this.to;
      this.to = i;
    }
    this.lots = Math.max(1, Math.min(this.lots, maxLots(this.from)));
    this.refresh();
  }
  step(d) {
    const max = Math.max(1, maxLots(this.from));
    this.lots = Phaser.Math.Clamp(this.lots + d, 1, max);
    this.refresh();
  }
  doTrade() {
    const got = tradeMineral(this.from, this.to, this.lots);
    if (!got) return;
    Sfx.play("reward");
    this.scene.toast.show(STR.tradeDone(got, WORLDS[this.to].mineral.name), 1600);
    this.lots = Math.max(1, Math.min(this.lots, maxLots(this.from)));
    this.refresh();
  }
  refresh() {
    if (!this.built) return;
    const trade = this.mode === "trade";
    this.bag.setVisible(!trade);
    this.trade.setVisible(trade);
    this.title.setText(trade ? STR.tradeTitle : STR.bagTitle);
    fit(this.title, 200);
    const T2 = BALANCE.mineralTrade;
    this.sub.setText(trade ? STR.tradeSub(T2.give, T2.get) : STR.bagSub);
    if (!trade) {
      const todo = bagTodo();
      this.oreRows.forEach((r, i) => {
        r.count.setText(fmt(economy.minerals[i]));
        r.glow.setVisible(i === economy.world);
        r.dot.setVisible(todo.ore[i]);
      });
      for (const [k, d] of Object.entries(this.otherDots)) d.setVisible(!!todo[k]);
      const gems = Object.values(economy.gems).reduce((a, n) => a + n, 0);
      [economy.keys, economy.essence, economy.sealed.length, gems].forEach((n, i) => this.otherTexts[i].setText(fmt(n)));
      const sh = shardCount(), need = shardsNeed();
      this.mythCount.setText(`${sh}/${need}`).setColor(sh >= need ? "#8fe07a" : TXT.main);
      return;
    }
    const paint = (chips, sel) => chips.forEach((c, i) => {
      c.count.setText(fmt(economy.minerals[i]));
      c.sel.setVisible(i === sel);
      c.bg.setAlpha(i === sel ? 1e-3 : 1);
    });
    paint(this.giveChips, this.from);
    paint(this.getChips, this.to);
    const can = maxLots(this.from);
    const lots = Math.max(1, Math.min(this.lots, Math.max(1, can)));
    this.lots = lots;
    const q = tradeQuote(lots);
    this.lotText.setText(`${lots}\xD7`);
    this.giveIcon.setTexture(`ore_${this.from}`).setDisplaySize(42, 42);
    this.getIcon.setTexture(`ore_${this.to}`).setDisplaySize(42, 42);
    this.giveText.setText(fmt(q.give));
    this.getText.setText(fmt(q.get));
    this.tradeNote.setText(STR.tradeNote(WORLDS[this.from].mineral.name, WORLDS[this.to].mineral.name, can));
    this.doBtn.setEnabled(can >= lots && can > 0);
    this.backBtn.setLabel(this.fromBag ? STR.back : STR.close);
  }
};

// src/ui/MythicModal.js
var W30 = BALANCE.screen.width;
var TOP5 = 250;
var H = 760;
var STROKE8 = "#12081c";
var MythicModal = class extends Modal {
  constructor(scene, { onForm }) {
    super(scene, 430, 0.78);
    const s = scene;
    this.onForm = onForm;
    this.role = null;
    this.add(frame(s, W30 / 2, TOP5 + H / 2, W30 - 60, H, COL.panel).setStrokeStyle(5, 14170714).setInteractive());
    this.add(s.add.text(W30 / 2, TOP5 + 52, STR.mythModalTitle, { fontFamily: TITLE_FONT, fontSize: fs(34), color: "#ff7a94" }).setOrigin(0.5).setStroke(STROKE8, 7));
    this.sub = txt(s, W30 / 2, TOP5 + 104, "", 18, "#e8d8ff").setOrigin(0.5).setAlign("center").setWordWrapWidth(W30 - 130);
    this.add(this.sub);
    const cw = (W30 - 130) / 2, ch = 190;
    this.cards = ROLE_IDS.map((id, i) => {
      const x = 65 + i % 2 * (cw + 14), y = TOP5 + 150 + Math.floor(i / 2) * (ch + 14);
      const bg = frame(s, x, y, cw, ch, 1707044).setOrigin(0).setStrokeStyle(3, COL.border).setInteractive({ useHandCursor: true });
      const icon = s.add.image(x + cw / 2, y + 62, `role_${id}`).setDisplaySize(84, 84);
      const name = txt(s, x + cw / 2, y + 122, ROLES2[id].name, 22, TXT.main, true).setOrigin(0.5).setStroke(STROKE8, 4);
      const func = txt(s, x + cw / 2, y + 154, ROLES2[id].func, 16, TXT.dim, true).setOrigin(0.5);
      bg.on("pointerup", () => {
        Sfx.play("click");
        this.role = id;
        this.refresh();
      });
      this.add([bg, icon, name, func]);
      return { id, bg, name };
    });
    this.desc = txt(s, W30 / 2, TOP5 + 570, "", 17, TXT.gold, true).setOrigin(0.5).setAlign("center").setWordWrapWidth(W30 - 130);
    this.add(this.desc);
    this.formBtn = new Button(s, W30 / 2 - 100, TOP5 + H - 80, 300, 78, STR.mythFormBtn, () => this.doForm(), {
      fontSize: 24,
      color: 9050682,
      border: 16743060,
      onDisabledClick: () => s.toast.show(STR.mythPickClass, 1600)
    });
    this.closeBtn = new Button(s, W30 / 2 + 160, TOP5 + H - 80, 170, 78, STR.close, () => this.close(), { fontSize: 22, color: COL.card, border: COL.border });
    this.add([this.formBtn, this.closeBtn]);
    this.backdrop.on("pointerup", () => this.close());
  }
  show() {
    this.role = null;
    this.refresh();
    this.open();
  }
  refresh() {
    this.sub.setText(STR.mythModalSub(shardCount(), shardsNeed()));
    this.cards.forEach((c) => {
      const on = c.id === this.role;
      c.bg.setFillStyle(on ? 3806256 : 1707044).setStrokeStyle(on ? 5 : 3, on ? 16743060 : COL.border);
      c.name.setColor(on ? "#ff7a94" : TXT.main);
    });
    this.desc.setText(this.role ? ROLES2[this.role].desc : STR.mythPickClass);
    fit(this.desc, W30 - 130);
    this.formBtn.setEnabled(!!this.role && canFormMythic());
  }
  doForm() {
    if (!this.role) return;
    const role = this.role;
    this.close();
    this.onForm?.(role);
  }
};

// src/ui/BossFailModal.js
var W31 = BALANCE.screen.width;
var TOP6 = 250;
var H2 = 740;
var X06 = 70;
var XW4 = W31 - 140;
var STROKE9 = "#14061a";
var BossFailModal = class extends Modal {
  // go(tab): abre a aba pedida
  constructor(scene, go) {
    super(scene, 425, 0.72);
    const s = scene;
    this.add(frame(s, W31 / 2, TOP6 + H2 / 2, W31 - 80, H2, 1837588).setStrokeStyle(5, 14170682).setInteractive());
    this.add(s.add.text(W31 / 2, TOP6 + 56, STR.bossFailTitle, { fontFamily: TITLE_FONT, fontSize: fs(44), color: "#ff6a5a" }).setOrigin(0.5).setStroke(STROKE9, 9));
    this.sub = txt(s, W31 / 2, TOP6 + 120, "", 19, TXT.main, true).setOrigin(0.5).setAlign("center").setWordWrapWidth(XW4).setStroke(STROKE9, 4);
    this.noteBg = frame(s, X06, TOP6 + 160, XW4, 110, 2363416).setOrigin(0).setStrokeStyle(3, 9054762);
    this.note = txt(s, W31 / 2, TOP6 + 215, "", 17, "#ffd86a", true).setOrigin(0.5).setAlign("center").setWordWrapWidth(XW4 - 36);
    this.add([this.sub, this.noteBg, this.note]);
    this.add(txt(s, X06 + 4, TOP6 + 300, STR.bossFailHow, 20, "#ff9a8a", true).setOrigin(0, 0.5).setStroke(STROKE9, 4));
    this.rows = [
      ["heroes", "ui_heroes", STR.bossFailHeroes],
      ["forge", "icon_forge", STR.bossFailForge],
      ["skills", "icon_skills", STR.bossFailSkills]
    ].map(([tab, icon, [title, desc]], i) => {
      const y = TOP6 + 330 + i * 92;
      const bg = frame(s, X06, y, XW4, 80, 2232360).setOrigin(0).setStrokeStyle(3, COL.border).setInteractive({ useHandCursor: true });
      const ic = s.add.image(X06 + 44, y + 40, icon);
      ic.setScale(48 / ic.height);
      const t = txt(s, X06 + 88, y + 26, title, 19, TXT.main, true).setOrigin(0, 0.5).setStroke(STROKE9, 3);
      const d = fit(txt(s, X06 + 88, y + 54, desc, 15, TXT.dim).setOrigin(0, 0.5), XW4 - 150);
      const ar = txt(s, X06 + XW4 - 34, y + 40, "\u203A", 32, TXT.gold, true).setOrigin(0.5).setStroke(STROKE9, 4);
      bg.on("pointerup", () => {
        Sfx.play("click");
        this.close();
        go(tab);
      });
      this.add([bg, ic, t, d, ar]);
      return { tab, items: [bg, ic, t, d, ar] };
    });
    this.okBtn = new Button(s, W31 / 2, TOP6 + H2 - 66, 260, 72, STR.bossFailOk, () => this.close(), { fontSize: 24 });
    this.add(this.okBtn);
    this.backdrop.on("pointerup", () => this.close());
  }
  show({ n, retreat }) {
    const B = BALANCE.boss;
    const m = Math.floor(B.timeSec / 60), sec = String(B.timeSec % 60).padStart(2, "0");
    this.sub.setText(STR.bossFailSub(`${m}:${sec}`, n));
    this.note.setText(retreat ? STR.bossFailRetreat(BALANCE.stage.stagesPerWorld - 1) : STR.bossFailRetry(B.retreatAfter - n));
    fit(this.sub, W31 - 160);
    let i = 0;
    this.rows.forEach((r) => {
      const on = tabUnlocked(r.tab);
      r.items.forEach((o) => o.setVisible(on));
      if (!on) return;
      const dy = TOP6 + 330 + i * 92 - r.items[0].y;
      r.items.forEach((o) => {
        o.y += dy;
      });
      i++;
    });
    if (!this.isOpen) this.open();
  }
};

// src/scenes/UIScene.js
var W32 = BALANCE.screen.width;
var L6 = BALANCE.layout;
var HUD2 = L6.hud;
var TOP_CY = L6.safeTop + (L6.topBarH - L6.safeTop) / 2;
var CHIPS = { gold: [8, 262], crystal: [280, 132], cage: [422, 102] };
var CHIP_H = 66;
var ICON = { gold: 46, crystal: 46, cage: 54, bag: 70, trophy: 80 };
var BAG_X = 576;
var TROPHY_X = 666;
var GOLD_TEXT_W = CHIPS.gold[0] + CHIPS.gold[1] - 12 - (HUD2.gold[0] + 28);
var goldFull = (n) => Math.floor(n).toLocaleString("pt-BR");
var NAV = [
  { id: "heroes", icon: "ui_heroes", scale: 3.6, kids: ["heroes"] },
  { id: "items", icon: "icon_bag", scale: 4.6, kids: ["inventory", "forge"] },
  { id: "battle", icon: "ui_bomb", scale: 4.2, kids: ["battle"], center: true },
  { id: "base", icon: "icon_house", scale: 4.6, kids: ["house", "skills", "market"] },
  { id: "more", icon: "icon_menu", scale: 3.4, kids: ["more", "map", "clan", "ranking", "settings"], noSub: true }
];
var PARENT = {};
NAV.forEach((n) => n.kids.forEach((k) => {
  PARENT[k] = n.id;
}));
var KID_ICON = {
  heroes: ["ui_heroes", 3],
  inventory: ["icon_bag", 4],
  forge: ["icon_forge", 4],
  skills: ["icon_skills", 4],
  map: ["icon_map", 4],
  clan: ["icon_clan", 4],
  ranking: ["icon_ranking", 4],
  house: ["icon_house", 4],
  market: ["icon_market", 4],
  battle: ["ui_bomb", 3],
  more: ["icon_menu", 3]
};
var RAIL_X = W32 - 44;
var DIFF_CHIP = [9429114, 9224949, 16758379, 16743060, 13148415];
var UIScene = class extends Phaser.Scene {
  constructor() {
    super("UI");
  }
  create() {
    touchDay();
    setupCamera(this);
    this.battle = this.scene.get("Battle");
    this.activeTab = "battle";
    this.buildTopBar();
    this.buildStageBar();
    this.dock = new Dock(this, (h) => this.statusOf(h), (team, slot, h) => this.teamPicker.show(team, slot, h), {
      today: () => this.todayInfo(),
      onMissionTap: () => {
        this.showTab("goals");
        this.panels.goals.showView("missions");
      },
      onChallengeTap: (kind) => {
        if (kind === "pass") {
          this.passModal.show();
          return;
        }
        this.showTab("goals");
        this.panels.goals.showView("abyss");
      },
      onTeamLocked: () => this.toast.show(STR.teamLocked(), 2400),
      onPowerTap: (st) => {
        if (st === "hard") this.toast.show(STR.hardStage, 2600);
      }
    });
    this.buildTabs();
    this.buildBanner();
    this.waitingText = txt(this, W32 / 2, L6.arenaY + L6.arenaH / 2, STR.waiting, 26, TXT.main, true).setOrigin(0.5).setStroke("#12081c", 8).setDepth(40).setVisible(false);
    this.toast = new Toast(this, W32 / 2, L6.dockY - 60);
    this.panels = {
      heroes: new HeroesPanel(this, {
        onClose: () => this.showTab("battle"),
        onSummon: () => this.doSummon(),
        onBuyCage: () => this.doBuyCage(),
        onBuyPower: () => this.doBuyPower(),
        onHero: (h) => this.detail.show(h)
      }),
      house: new HousePanel(this, {
        onClose: () => this.showTab("battle"),
        onBuyCapsule: () => this.doBuyCapsule(),
        onBuyRecovery: () => this.doBuyRecovery(),
        onHero: (h) => this.detail.show(h),
        onSend: () => this.expPicker.show(),
        onCollect: (i) => this.doCollectExpedition(i)
      }),
      map: new MapPanel(this, {
        onClose: () => this.showTab("battle"),
        onTravel: (d, w, s) => this.doTravel(d, w, s),
        onOpenChest: () => this.doOpenChest()
      }),
      inventory: new InventoryPanel(this, {
        onClose: () => this.showTab("battle"),
        onReveal: () => this.doReveal(),
        onItem: (it, h) => this.itemDetail.show(it, "", { equipHero: h }),
        onSlot: (h, key) => this.detail.picker.show(h, key),
        onSalvageCommons: () => this.doSalvageCommons()
      }),
      market: new MarketPanel(this, { onClose: () => this.showTab("battle") }),
      clan: new ClanPanel(this, { onClose: () => this.showTab("battle") }),
      ranking: new RankingPanel(this, { onClose: () => this.showTab("battle") }),
      more: this.buildMorePanel(),
      forge: new RitualPanel(this, {
        onClose: () => this.showTab("battle"),
        onItem: (it) => this.itemDetail.show(it),
        onGemMerged: () => SaveSystem.save(economy),
        onCombined: (r) => {
          SaveSystem.save(economy);
          Sfx.play("reward");
          if (r.item) this.itemDetail.show(r.item, r.bless ? STR.altarBlessItem : STR.altarDone);
          else if (r.hero) {
            this.summonModal.play(r.hero);
            if (r.bless) this.toast.show(STR.altarBlessHero, 2600);
          }
        }
      }),
      skills: new SkillTreePanel(this, { onClose: () => this.showTab("battle") }),
      goals: new GoalsPanel(this, {
        onClose: () => this.showTab("battle"),
        onDescend: () => {
          if (this.battle.startEndless()) this.showTab("battle");
        },
        onQuit: () => {
          this.battle.endEndless();
        },
        onColossus: () => {
          if (this.battle.startColossus()) this.showTab("battle");
        }
      }),
      settings: this.buildSettingsPanel()
    };
    this.rewardModal = new RewardModal(this);
    this.expPicker = new ExpeditionPicker(this, (h, hours) => {
      if (send(h, hours)) {
        SaveSystem.save(economy);
        this.toast.show(STR.expSent(h.name, hours), 1600);
      }
    });
    this.itemDetail = new ItemDetail(this);
    this.teamPicker = new TeamPicker(this, {
      onDetail: (h) => this.detail.show(h),
      onDone: (msg) => {
        SaveSystem.save(economy);
        Sfx.play("click");
        this.toast.show(msg, 1600);
        this.refreshAll();
      }
    });
    this.detail = new HeroDetail(this);
    this.summonModal = new SummonModal(this, { onAgain: () => this.doSummon() });
    this.loginModal = new LoginModal(this, {
      onClaim: () => {
        const r = claimLogin();
        SaveSystem.save(economy);
        return r;
      }
    });
    this.loginModal.after = (res) => this.afterLogin(res);
    this.premiumModal = new PremiumModal(this, { onBuy: () => this.doBuyPremium() });
    this.resourcesModal = new ResourcesModal(this);
    this.mythicModal = new MythicModal(this, { onForm: (role) => this.doFormMythic(role) });
    this.bossFailModal = new BossFailModal(this, (tab) => this.showTab(tab));
    this.mythShardModal = new MythShardModal(this, {
      form: () => this.mythicModal.show(),
      boss: (t) => {
        this.resourcesModal.close();
        this.showTab("map");
        const m = this.panels.map;
        if (t) {
          m.viewDiff = t.d;
          m.showStages(t.w);
        } else m.pickDiff(2);
      },
      colossus: () => this.goChallenge("colossus"),
      abyss: () => this.goChallenge("abyss")
    });
    this.passModal = new SeasonPassModal(this, {
      onClaim: (t, i) => this.doPassClaim(t, i),
      onClaimAll: () => this.doPassClaimAll(),
      onBuy: () => this.doPassBuy()
    });
    this.buildPassBadge();
    this.buildCrownButton();
    this.buildBossChallenge();
    this.buildFullscreenButton();
    this.buildChestButton();
    this.applyPremiumLook();
    this.toast.setDepth(500);
    this.wireEvents();
    this.onStageStart();
    this.onProgress(this.battle.grid.total - this.battle.grid.remaining, this.battle.grid.total);
    this.onCurrency();
    this.refreshAll();
    Sfx.setMuted(economy.muted);
    this.input.on("pointerdown", () => Sfx.unlock());
    ensureDaily();
    this.updateTrophyDot();
    this.tips = new TipsModal(this);
    const afterTitle = () => {
      if (economy.tutorialSeen) {
        this.showOffline();
        return;
      }
      this.tips.show(STR.tips, () => {
        economy.tutorialSeen = true;
        SaveSystem.save(economy);
        this.toast.show(STR.journeyStart, 2600);
        this.showOffline();
      });
    };
    if (window.__SKIP_INTRO) {
      this.time.delayedCall(700, () => this.showOffline());
    } else {
      this.title = new TitleOverlay(this, afterTitle);
      this.title.open();
    }
  }
  updateTrophyDot() {
    this.trophyDot.setVisible(claimableCount2() > 0);
  }
  // Medalhão do Passe como ícone grande das janelas do Passe.
  passTop() {
    const ok = this.textures.exists("season_parts") && this.textures.get("season_parts").has("badge");
    return ok ? { icon: "season_parts", frame: "badge", size: 200 } : { icon: "star", size: 190 };
  }
  // Popup "Enquanto você estava fora…".
  showSeason() {
    const r = economy.pendingSeason;
    if (!r) {
      this.showPassEnd();
      return;
    }
    economy.pendingSeason = null;
    const items = [
      { icon: "crystal", text: STR.rewardCrystals(r.crystals), color: "#9fe8ff" },
      { icon: "essence", text: `${r.essence} ess\xEAncia`, color: "#c8b0ff" }
    ];
    if (r.cages) items.push({ icon: "cage", scale: 3, text: `${r.cages} gaiola`, color: TXT.good });
    this.rewardModal.show({ top: { icon: "star" }, ribbon: "purple", title: STR.seasonTitle, subtitle: STR.seasonResult(r.best), items }, () => this.showPassEnd());
  }
  // Virada do mês do Passe de Temporada: mostra o que foi entregue dos níveis que ficaram para trás.
  showPassEnd() {
    ensurePass();
    const r = economy.pendingPassEnd;
    if (!r) {
      this.showLogin();
      return;
    }
    economy.pendingPassEnd = null;
    SaveSystem.save(economy);
    this.rewardModal.show({ top: this.passTop(), ribbon: "purple", title: STR.passEndTitle, subtitle: STR.passEndSub(r.level), items: this.passItems(r.rewards) }, () => this.showLogin());
  }
  // ---------- Coluna de atalhos à direita do campo (Passe · Baús · Tela cheia) ----------
  // Coroa do Passe do Minerador: embaixo do Passe de Temporada.
  // "Desafiar chefe": aparece no alto da arena quando a equipe está juntando ouro antes de um chefe que a derrotou.
  buildBossChallenge() {
    const y = L6.arenaY + 46;
    this.bossGlow = this.add.rectangle(W32 / 2, y, 316, 76, 16734794, 0.3).setDepth(44).setVisible(false);
    this.tweens.add({ targets: this.bossGlow, scaleX: 1.08, scaleY: 1.2, alpha: 0.05, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    this.bossBtn = new Button(this, W32 / 2, y, 300, 64, STR.bossChallenge, () => {
      if (this.battle.challengeBoss()) this.refreshBossHold();
    }, { fontSize: 22, color: COL.danger, border: COL.dangerBorder }).setDepth(45).setVisible(false);
    this.refreshBossHold();
  }
  refreshBossHold() {
    const on = !!this.bossBtn && economy.bossOnHold();
    this.bossBtn?.setVisible(on);
    this.bossGlow?.setVisible(on);
  }
  buildCrownButton() {
    const x = RAIL_X, y = L6.arenaY + 128;
    const c = this.add.container(x, y).setDepth(45);
    this.crownGlow = this.add.circle(0, 0, 30, 16765024, 0.22);
    const bg = this.add.circle(0, 0, 30, 1182238, 0.78).setStrokeStyle(2, 13145642, 0.95);
    this.crownIcon = this.add.image(0, 0, "icon_premium").setDisplaySize(46, 46);
    c.add([this.crownGlow, bg, this.crownIcon]);
    this.tweens.add({ targets: this.crownGlow, scale: 1.4, alpha: 0.04, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    const hit = this.add.circle(x, y, 34, 0, 0).setDepth(46).setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => c.setScale(0.9));
    hit.on("pointerout", () => c.setScale(1));
    hit.on("pointerup", () => {
      c.setScale(1);
      Sfx.play("click");
      this.premiumModal.show();
    });
    this.crownBtn = c;
    this.crownHit = hit;
  }
  buildChestButton() {
    const x = RAIL_X, y = L6.arenaY + 198;
    const c = this.chestBtn = this.add.container(x, y).setDepth(45);
    const bg = this.add.circle(0, 0, 30, 1182238, 0.78).setStrokeStyle(2, 13145642, 0.95);
    const icon = this.add.image(0, 1, "ui_chest").setScale(1.55);
    const badge = this.add.circle(22, -22, 13, 14702139).setStrokeStyle(2, 1182238);
    this.chestCount = txt(this, 22, -23, "", 15, "#ffffff", true).setOrigin(0.5);
    c.add([bg, icon, badge, this.chestCount]);
    this.chestHit = this.add.circle(x, y, 34, 0, 0).setDepth(46).setInteractive({ useHandCursor: true });
    this.chestHit.on("pointerdown", () => c.setScale(0.9));
    this.chestHit.on("pointerout", () => c.setScale(1));
    this.chestHit.on("pointerup", () => {
      c.setScale(1);
      if (!canOpenChest()) {
        this.toast.show(STR.chestRailNoKey, 2600);
        return;
      }
      Sfx.play("click");
      this.doOpenChest();
    });
    this.updateRail();
  }
  // Baú só aparece quando há baú guardado; a Tela cheia sobe para o lugar dele quando não há.
  updateRail() {
    if (!this.chestBtn) return;
    const n = economy.rewardChests;
    const show = n > 0;
    this.chestBtn.setVisible(show);
    this.chestHit.setVisible(show);
    if (show) this.chestHit.setInteractive();
    else this.chestHit.disableInteractive();
    this.chestCount.setText(n > 9 ? "9+" : String(n));
    if (this.fsBtn) {
      const y = L6.arenaY + (show ? 268 : 198);
      this.fsBtn.setY(y);
      this.fsHit.setY(y);
    }
  }
  // ---------- Tela cheia ----------
  // Botãozinho discreto embaixo do medalhão do Passe (e um botão nos Ajustes). No iPhone o navegador
  // não deixa sites ficarem em tela cheia: lá o botão some e os Ajustes explicam (vem com o app instalado).
  fullscreenAvailable() {
    return !!this.scale.fullscreen?.available;
  }
  buildFullscreenButton() {
    const x = RAIL_X, y = L6.arenaY + 268;
    const c = this.fsBtn = this.add.container(x, y).setDepth(45);
    const bg = this.add.circle(0, 0, 28, 1182238, 0.78).setStrokeStyle(2, 13145642, 0.95);
    const g = this.fsIcon = this.add.graphics();
    c.add([bg, g]);
    const hit = this.add.circle(x, y, 32, 0, 0).setDepth(46).setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => c.setScale(0.9));
    hit.on("pointerout", () => c.setScale(1));
    hit.on("pointerup", () => {
      c.setScale(1);
      this.toggleFullscreen();
    });
    this.fsHit = hit;
    const avail = this.fullscreenAvailable();
    c.setVisible(avail);
    hit.setVisible(avail);
    if (!avail) hit.disableInteractive();
    this.scale.on("enterfullscreen", () => this.updateFullscreenUI());
    this.scale.on("leavefullscreen", () => this.updateFullscreenUI());
    this.scale.on("fullscreenunsupported", () => this.toast.show(STR.fullscreenNo, 3200));
    this.scale.on("fullscreenfailed", () => this.toast.show(STR.fullscreenFailed, 3600));
    this.updateFullscreenUI();
  }
  // Desenha os 4 cantos: para fora (entrar) ou para dentro (sair).
  updateFullscreenUI() {
    const on = this.scale.isFullscreen;
    const g = this.fsIcon;
    if (g) {
      g.clear().lineStyle(3, 16767082, 1);
      const a = 11, l = 7;
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const cx = sx * a, cy = sy * a;
        const dx = on ? sx * l : -sx * l, dy = on ? sy * l : -sy * l;
        const px = on ? cx - sx * l : cx, py = on ? cy - sy * l : cy;
        g.beginPath();
        g.moveTo(px + dx, py);
        g.lineTo(px, py);
        g.lineTo(px, py + dy);
        g.strokePath();
      }
    }
    this.fsSettingsBtn?.setLabel(on ? STR.fullscreenOff : STR.fullscreenOn);
  }
  toggleFullscreen() {
    Sfx.play("click");
    if (!this.fullscreenAvailable()) {
      this.toast.show(STR.fullscreenNo, 3200);
      return;
    }
    if (this.scale.isFullscreen) this.scale.stopFullscreen();
    else this.scale.startFullscreen();
  }
  // ---------- Passe de Temporada ----------
  // Medalhão no canto do campo: abre o passe, mostra o nível e avisa quando há prêmio.
  buildPassBadge() {
    const x = RAIL_X, y = L6.arenaY + 52;
    const c = this.passBadge = this.add.container(x, y).setDepth(45);
    const glow = this.add.circle(0, -2, 34, 16762944, 0.25);
    const img = this.add.image(0, 0, "star").setDisplaySize(70, 70);
    const lvlBg = this.add.circle(25, -27, 14, 1707056).setStrokeStyle(3, 16762944);
    const lvl = txt(this, 25, -28, "", 18, "#ffe680").setOrigin(0.5).setStroke("#12081c", 4);
    const dot = this.add.circle(-26, -28, 9, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
    c.add([glow, img, lvlBg, lvl, dot]);
    this.passBadgeParts = { img, lvl, dot, glow };
    this.tweens.add({ targets: glow, scale: 1.35, alpha: 0.05, duration: 1e3, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    const setArt = () => {
      if (this.textures.exists("season_parts") && this.textures.get("season_parts").has("badge")) img.setTexture("season_parts", "badge").setDisplaySize(72, 72);
      else this.time.delayedCall(300, setArt);
    };
    setArt();
    const hit = this.add.circle(x, y, 40, 0, 0).setDepth(46).setInteractive({ useHandCursor: true });
    hit.on("pointerdown", () => c.setScale(0.92));
    hit.on("pointerout", () => c.setScale(1));
    hit.on("pointerup", () => {
      c.setScale(1);
      Sfx.play("click");
      this.passModal.show();
    });
    this.passBadgeHit = hit;
    this.updatePassBadge();
  }
  updatePassBadge() {
    if (!this.passBadgeParts) return;
    const { lvl, dot } = this.passBadgeParts;
    lvl.setText(String(passLevel().level));
    dot.setVisible(claimableCount() > 0);
  }
  // Linhas da janela de recompensa (no máximo 5).
  passItems(r) {
    const items = [];
    if (r.heroes?.length || r.legendStored) items.push({ icon: "cage", scale: 3, text: STR.legendCageTitle, color: "#ffc070" });
    if (r.cages) items.push({ icon: "cage", scale: 3, text: STR.rewardCages(r.cages), color: TXT.good });
    if (r.crystals) items.push({ icon: "crystal", text: STR.rewardCrystals(r.crystals), color: "#9fe8ff" });
    if (r.gold) items.push({ icon: "coin", text: STR.rewardGold(fmt(r.gold)), color: TXT.gold });
    if (r.keys) items.push({ icon: "key", text: STR.rewardKeys(r.keys), color: TXT.gold });
    if (r.essence) items.push({ icon: "essence", text: `${r.essence} ess\xEAncia`, color: "#c8b0ff" });
    if (r.chests) items.push({ icon: "ui_chest", scale: 4, text: STR.passReward.chests(r.chests), color: TXT.gold });
    if (r.sealed) items.push({ icon: "sealed", scale: 4, text: STR.passReward.sealed(r.sealed), color: "#e8c890" });
    if (r.gemKeys?.length === 1) items.push({ icon: `gem_${r.gemKeys[0].split(":")[0]}`, text: gemLabel(r.gemKeys[0]), color: "#ffa0d8" });
    else if (r.gemKeys?.length) items.push({ icon: `gem_${r.gemKeys[0].split(":")[0]}`, text: STR.passReward.gems(r.gemKeys.length), color: "#ffa0d8" });
    if (items.length > 5) {
      const rest = items.splice(4);
      items.push({ icon: rest[0].icon, scale: rest[0].scale, text: rest.map((x) => x.text).join(" \xB7 "), color: TXT.main });
    }
    return items;
  }
  showPassResult(r) {
    SaveSystem.save(economy);
    this.passModal.refresh();
    this.updatePassBadge();
    if (r.heroes.length) {
      this.passModal.close();
      Sfx.play("fanfare");
      this.summonModal.play(r.heroes[0], { title: STR.legendCageTitle, cageTint: 15766074 });
      return;
    }
    if (r.legendStored) this.time.delayedCall(400, () => this.toast.show(STR.legendStored, 3200));
    Sfx.play("reward");
    this.rewardModal.show({ top: this.passTop(), ribbon: "purple", title: STR.passGot, items: this.passItems(r) });
  }
  doPassClaim(t, i) {
    const r = claimCell(t, i);
    if (r) this.showPassResult(r);
  }
  doPassClaimAll() {
    const r = claimAll();
    if (r) this.showPassResult(r);
  }
  doPassBuy() {
    if (economy.pass.elite) return;
    if (!buyElite()) return;
    SaveSystem.save(economy);
    Sfx.play("fanfare");
    this.cameras.main.flash(260, 120, 220, 255);
    this.toast.show(STR.passEliteDone, 2600);
    this.passModal.refresh();
    this.updatePassBadge();
  }
  // ---------- Presente diário ----------
  showLogin() {
    this.welcomeDone = true;
    if (loginAvailable()) this.loginModal.show();
  }
  afterLogin(res) {
    const r = res.reward;
    if (res.hero) {
      Sfx.play("fanfare");
      this.summonModal.play(res.hero, { title: STR.legendCageTitle, cageTint: 15766074 });
      return;
    }
    const items = [];
    if (r.gold) items.push({ icon: "coin", text: STR.rewardGold(fmt(r.gold)), color: TXT.gold });
    if (r.crystals) items.push({ icon: "crystal", text: STR.rewardCrystals(r.crystals), color: "#9fe8ff" });
    if (r.cages) items.push({ icon: "cage", scale: 3, text: STR.rewardCages(r.cages), color: TXT.good });
    if (r.keys) items.push({ icon: "key", text: STR.rewardKeys(r.keys), color: TXT.gold });
    if (r.legend) {
      items.push({ icon: "cage", scale: 3, text: STR.legendCageTitle, color: "#ffc070" });
      this.time.delayedCall(400, () => this.toast.show(STR.legendStored, 3200));
    }
    Sfx.play("reward");
    this.rewardModal.show({ ribbon: "gold", title: STR.loginGot(res.day), subtitle: STR.loginNext, items });
  }
  showOffline() {
    const r = economy.pendingOffline;
    if (!r) {
      this.showSeason();
      return;
    }
    economy.pendingOffline = null;
    const items = [];
    const b = r.bonus || {};
    const pct2 = Math.round(BALANCE.offline.efficiency * 100);
    if (r.gold > 0) items.push({ icon: "coin", text: STR.offlineGold(goldFull(r.gold)), color: TXT.gold, note: STR.offlineGoldNote(pct2) });
    if (r.minerals > 0) {
      items.push({ icon: `ore_${r.world}`, text: STR.offlineOre(fmt(r.minerals), WORLDS[r.world].mineral.name), note: STR.offlineOreNote });
    }
    if (b.crystals) items.push({ icon: "crystal", text: STR.offlineCrystals(b.crystals), color: "#9fe8ff", note: STR.comebackNote });
    if (b.cages) items.push({ icon: "cage", text: STR.rewardCages(b.cages), color: TXT.good, note: STR.comebackNote });
    if (b.keys) items.push({ icon: "key", text: STR.rewardKeys(b.keys), color: TXT.gold, note: STR.comebackNote });
    const comeback = b.crystals || b.cages || b.keys;
    const away = STR.offlineAway(formatDuration(r.seconds), formatDuration(r.cappedSeconds));
    const subtitle = `${away}
${items.length ? STR.offlineEnergy : STR.offlineNothing}`;
    const tip = premiumActive() ? null : {
      icon: "icon_premium",
      text: STR.offlinePremiumTip(BALANCE.premium.offlineHours),
      onTap: () => this.premiumModal.show()
    };
    Sfx.play(comeback ? "fanfare" : "reward");
    this.rewardModal.show({ top: { icon: "ui_chest" }, title: STR.comebackTitle, subtitle, items, tip }, () => this.showSeason());
  }
  wireEvents() {
    const ge = this.game.events;
    const on = (emitter, name, fn) => {
      emitter.on(name, fn, this);
      this.events.once("shutdown", () => emitter.off(name, fn, this));
    };
    on(ge, "item-art", () => this.refreshAll());
    on(ge, "hero-art", () => this.refreshAll());
    on(economy, "gold", this.onGold);
    on(economy, "currency", this.onCurrency);
    on(economy, "upgrade", this.refreshAll);
    on(economy, "roster", this.refreshAll);
    on(economy, "teams", this.refreshAll);
    on(economy, "house", this.refreshAll);
    on(economy, "map", this.refreshAll);
    on(economy, "items", this.refreshAll);
    on(economy, "tree", this.refreshAll);
    on(economy, "gems", this.refreshAll);
    on(ge, "gem-arrive", () => this.pop(this.bagIcon));
    on(ge, "coin-arrive", () => Sfx.play("coin"));
    on(ge, "gold-gain", (n) => this.goldGain(n));
    on(ge, "endless-tick", () => this.updateTeamLabel());
    on(ge, "endless-end", this.onEndlessEnd);
    on(ge, "abyss-essence-cap", () => this.time.delayedCall(1800, () => this.toast.show(STR.abyssEssCap(BALANCE.endless.essenceDailyCap), 3600)));
    on(economy, "expeditions", this.refreshAll);
    on(economy, "pass", () => {
      this.updatePassBadge();
      if (this.passModal?.isOpen) this.passModal.refresh();
    });
    on(economy, "pass-level", (n) => {
      Sfx.play("reward");
      this.toast.show(STR.passLevelUp(n), 2e3);
      if (this.passBadge) this.tweens.add({ targets: this.passBadge, scale: 1.25, duration: 160, yoyo: true, ease: "Sine.easeOut" });
    });
    on(economy, "album", () => {
      if (this.panels.goals.isOpen) this.panels.goals.refresh();
    });
    on(ge, "colossus-end", this.onColossusEnd);
    on(ge, "boss-fail", (r) => {
      this.bossFailModal.show(r);
      this.refreshBossHold();
    });
    on(ge, "sealed-arrive", () => this.pop(this.bagIcon));
    on(ge, "ore-arrive", () => this.pop(this.bagIcon));
    on(ge, "key-arrive", () => this.pop(this.bagIcon));
    on(ge, "world-changed", this.onWorldChanged);
    on(ge, "zone-changed", this.onZoneChanged);
    on(ge, "coin-arrive", () => this.pop(this.coinIcon));
    on(ge, "crystal-arrive", () => this.pop(this.crystalIcon));
    on(ge, "cage-arrive", () => this.pop(this.cageIcon));
    on(ge, "hero-state", () => this.dock.refresh());
    on(ge, "hero-energy", () => this.dock.refresh());
    on(ge, "field-changed", () => this.dock.refresh());
    on(ge, "energy-tick", this.onEnergyTick);
    on(ge, "team-rotated", this.onRotated);
    on(ge, "waiting", (v) => this.waitingText.setVisible(v));
    on(ge, "stage-progress", this.onProgress);
    on(ge, "stage-start", this.onStageStart);
    on(ge, "stage-clear", this.onStageClear);
    on(ge, "stage-clear", () => touchDay());
  }
  // Estado de um herói para mostrar na interface.
  statusOf(h) {
    const b = this.battle.field.get(h.uid);
    if (b) return b.state;
    if (economy.capsules.includes(h.uid)) return "CAPSULE";
    if (this.battle.benched.has(h.uid)) return "BENCHED";
    if (h.energy < BALANCE.teams.readyRatio * maxEnergy(h)) return "RESTING";
    return "READY";
  }
  // ---------- Topo ----------
  buildTopBar() {
    const cy = TOP_CY;
    this.topBand = ironBand(this, 0, 0, W32, L6.topBarH);
    Object.values(CHIPS).forEach(([x, w]) => frame(this, x, cy - CHIP_H / 2, w, CHIP_H, 1182238, 0.9).setOrigin(0).setStrokeStyle(3, COL.border));
    const icon = (x, key, size) => {
      const im = this.add.image(x, cy, key).setDisplaySize(size, size);
      im.baseScale = im.scaleX;
      return im;
    };
    this.coinIcon = icon(HUD2.gold[0], "coin", ICON.gold);
    this.goldText = txt(this, HUD2.gold[0] + 28, cy, goldFull(economy.gold), 32, TXT.gold, true).setOrigin(0, 0.5);
    fit(this.goldText, GOLD_TEXT_W);
    this.crystalIcon = icon(HUD2.crystal[0], "crystal", ICON.crystal);
    this.crystalText = txt(this, HUD2.crystal[0] + 26, cy, "", 28, "#9fe8ff", true).setOrigin(0, 0.5);
    this.cageIcon = icon(HUD2.cage[0], "cage", ICON.cage);
    this.cageText = txt(this, HUD2.cage[0] + 30, cy, "", 28, TXT.main, true).setOrigin(0, 0.5);
    this.bagIcon = icon(BAG_X, "bag_icon", ICON.bag);
    this.bagDot = this.add.circle(BAG_X + 28, cy - 28, 10, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
    const bagHit = this.add.rectangle(BAG_X, cy, 84, 86, 0, 0).setInteractive({ useHandCursor: true });
    bagHit.on("pointerdown", () => this.bagIcon.setScale(this.bagIcon.baseScale * 0.92));
    bagHit.on("pointerout", () => this.bagIcon.setScale(this.bagIcon.baseScale));
    bagHit.on("pointerup", () => {
      this.bagIcon.setScale(this.bagIcon.baseScale);
      Sfx.play("click");
      this.resourcesModal.show("bag");
    });
    const shortcut = this.add.rectangle(CHIPS.crystal[0], cy - CHIP_H / 2, CHIPS.cage[0] + CHIPS.cage[1] - CHIPS.crystal[0], CHIP_H, 0, 0).setOrigin(0).setInteractive({ useHandCursor: true });
    shortcut.on("pointerup", () => this.showTab("heroes"));
    const trophy = this.add.rectangle(TROPHY_X, cy, 84, 86, 0, 0).setInteractive({ useHandCursor: true });
    const tIcon = icon(TROPHY_X, "icon_trophy", ICON.trophy);
    this.trophyDot = this.add.circle(TROPHY_X + 27, cy - 28, 10, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
    trophy.on("pointerdown", () => tIcon.setScale(tIcon.baseScale * 0.92));
    trophy.on("pointerout", () => tIcon.setScale(tIcon.baseScale));
    trophy.on("pointerup", () => {
      tIcon.setScale(tIcon.baseScale);
      this.showTab(this.activeTab === "goals" ? "battle" : "goals");
    });
  }
  pop(icon) {
    const base = icon.baseScale || icon.scaleX;
    this.tweens.killTweensOf(icon);
    icon.setScale(base * 1.2);
    this.tweens.add({ targets: icon, scale: base, duration: 120 });
  }
  // ---------- Faixa da fase ----------
  // Lugar e fase à esquerda, barra de objetos no meio, estrelas e cronômetro à direita.
  buildStageBar() {
    const y0 = L6.stageBarY;
    frame(this, 0, y0, W32, L6.stageBarH, 1444644).setOrigin(0).setStrokeStyle(2, 5911560);
    this.add.image(27, y0 + 18, "icon_map").setScale(1.5);
    this.zoneText = txt(this, 42, y0 + 18, "", 15, TXT.dim).setOrigin(0, 0.5);
    const mapHit = this.add.rectangle(0, y0, 246, L6.stageBarH, 0, 0).setOrigin(0).setInteractive({ useHandCursor: true });
    mapHit.on("pointerup", () => {
      if (this.subGroup) return;
      Sfx.play("click");
      this.showTab(this.activeTab === "map" ? "battle" : "map");
    });
    this.stageText = txt(this, 18, y0 + 46, "", 25, TXT.main, true).setOrigin(0, 0.5);
    this.diffBg = this.add.rectangle(0, y0 + 47, 60, 24, DIFF_CHIP[0]).setOrigin(0, 0.5);
    this.diffText = txt(this, 0, y0 + 47, "", 14, "#12081c", true).setOrigin(0, 0.5);
    const bx = 252, bw = 250;
    frame(this, bx, y0 + 18, bw, 30, 787988, 1).setOrigin(0).setStrokeStyle(2, 8016920);
    this.progressFill = this.add.rectangle(bx + 3, y0 + 21, bw - 6, 24, COL.gold).setOrigin(0);
    this.progressFill.scaleX = 0;
    this.progressText = txt(this, bx + bw / 2, y0 + 33, "", 15, TXT.main, true).setOrigin(0.5).setStroke("#12081c", 4);
    this.starIcons = [0, 1, 2].map((k) => this.add.image(W32 - 120 + k * 22, y0 + 22, "star").setScale(2.2));
    this.timerText = txt(this, W32 - 16, y0 + 22, "", 22, TXT.main, true).setOrigin(1, 0.5);
    this.timerSub = txt(this, W32 - 16, y0 + 48, "", 14, TXT.dim).setOrigin(1, 0.5);
    this.buildSubTabs();
  }
  // Sub-abas (Itens: Inventário · Ritual / Base: Casa · Habilidades · Mercado): cobrem a faixa da fase.
  buildSubTabs() {
    this.subBar = this.add.container(0, L6.stageBarY).setDepth(150).setVisible(false);
    this.subBar.add(frame(this, 0, 0, W32, L6.stageBarH, 1444644).setOrigin(0).setStrokeStyle(2, 5911560));
    this.subChips = [];
  }
  showSubTabs(group) {
    const nav = NAV.find((n) => n.id === group);
    const kids = nav && !nav.noSub && nav.kids.length > 1 ? nav.kids : null;
    if (!kids) {
      this.subBar.setVisible(false);
      this.subGroup = null;
      return;
    }
    if (this.subGroup !== group) {
      this.subGroup = group;
      this.subChips.forEach((c) => c.parts.forEach((o) => o.destroy()));
      const gap = 10, n = kids.length;
      const cw = (W32 - 28 - gap * (n - 1)) / n;
      this.subChips = kids.map((id, i) => {
        const x = 14 + i * (cw + gap);
        const bg = frame(this, x, 10, cw, 48, 1182238).setOrigin(0).setStrokeStyle(3, 8016920);
        const [ic, sc] = KID_ICON[id];
        const icon = this.add.image(x + 30, 34, ic).setScale(sc * 0.62);
        const label = txt(this, x + 54, 34, STR.tabs[id], 19, TXT.main, true).setOrigin(0, 0.5);
        fit(label, cw - 70);
        const lock = this.add.image(x + cw - 16, 16, "icon_lock").setScale(2.4);
        const dot = this.add.circle(x + cw - 10, 14, 8, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
        bg.setInteractive({ useHandCursor: true }).on("pointerup", () => {
          if (!tabUnlocked(id)) {
            this.toast.show(STR.tabLocked(STR.tabs[id], BALANCE.unlocks[id]), 2e3);
            return;
          }
          if (this.activeTab !== id) {
            Sfx.play("click");
            this.showTab(id);
          }
        });
        const parts = [bg, icon, label, lock, dot];
        this.subBar.add(parts);
        return { id, bg, icon, label, lock, dot, parts };
      });
    }
    this.subBar.setVisible(true);
    this.refreshSubTabs();
  }
  refreshSubTabs() {
    if (!this.subGroup) return;
    for (const c of this.subChips) {
      const open = tabUnlocked(c.id);
      const on = this.activeTab === c.id;
      c.bg.setFillStyle(on ? 15775792 : 1182238).setStrokeStyle(3, on ? 6961670 : 8016920);
      c.label.setColor(on ? "#3a1a04" : open ? TXT.main : TXT.dim);
      c.icon.setAlpha(open ? 1 : 0.4);
      c.lock.setVisible(!open);
      c.dot.setVisible(!!this.badgeState?.[c.id] && !on);
    }
  }
  // ---------- Menu de baixo (5 abas) ----------
  buildTabs() {
    ensureMenuIcon(this);
    const TAB_DEPTH = 200;
    const y0 = L6.tabsY;
    const T2 = y0 + 10;
    const H3 = L6.tabsH - 10 - 18;
    const C = T2 + H3 / 2;
    this.add.rectangle(0, y0, W32, L6.tabsH, 919318).setOrigin(0).setDepth(TAB_DEPTH);
    this.navPanel = frame(this, 8, T2, W32 - 16, H3, COL.panel).setOrigin(0).setStrokeStyle(4, 11041312).setDepth(TAB_DEPTH);
    const tw = (W32 - 16) / NAV.length;
    this.tabViews = {};
    this.lastKid = { items: "inventory", base: "house" };
    NAV.forEach((t, i) => {
      const x0 = 8 + tw * i;
      const cx = x0 + tw / 2;
      const parts = [];
      let icon, hl = null, bar = null, ring = null;
      const hasSub = !!STR.tabSub[t.id];
      if (t.center) {
        ring = this.add.circle(cx, C - 14, 46, 4856456).setStrokeStyle(5, 16767082);
        const glow = this.add.circle(cx, C - 20, 32, 9063128, 0.55);
        icon = this.add.image(cx, C - 16, t.icon).setScale(t.scale * 0.85);
        parts.push(ring, glow);
        this.battleGlow = glow;
      } else {
        hl = this.add.rectangle(x0 + 5, T2 + 7, tw - 10, H3 - 14, COL.tabActive, 0.55).setOrigin(0).setVisible(false);
        bar = this.add.rectangle(x0 + 16, T2 + 5, tw - 32, 5, 16767082).setOrigin(0).setVisible(false);
        icon = this.add.image(cx, C - (hasSub ? 22 : 16), t.icon).setScale(t.scale);
        parts.push(hl, bar);
      }
      const ly = t.center ? C + 48 : C + (hasSub ? 30 : 36);
      const label = txt(this, cx, ly, STR.tabs[t.id], 19, TXT.main, true).setOrigin(0.5);
      fit(label, tw - 10);
      const sub = hasSub ? txt(this, cx, C + 52, STR.tabSub[t.id], 11, TXT.dim).setOrigin(0.5) : null;
      if (sub) fit(sub, tw - 8);
      const lock = this.add.image(cx + 28, C - 44, "icon_lock").setScale(3).setVisible(false);
      const hit = this.add.rectangle(x0, T2, tw, H3, 0, 0).setOrigin(0).setInteractive({ useHandCursor: true });
      hit.on("pointerup", () => this.tapNav(t));
      const dot = this.add.circle(cx + (t.center ? 38 : 30), C - (t.center ? 52 : 44), 10, 14702139).setStrokeStyle(2, 1182238).setVisible(false);
      [...parts, icon, label, sub, lock, hit, dot].filter(Boolean).forEach((o) => o.setDepth(TAB_DEPTH));
      this.tabViews[t.id] = { hl, bar, ring, dot, icon, label, sub, lock, cx, center: !!t.center };
    });
    this.tabArrow = this.add.triangle(0, y0 - 14, 0, 0, 36, 0, 18, 22, COL.gold).setStrokeStyle(3, 1182238).setDepth(TAB_DEPTH + 1).setVisible(false);
    this.tweens.add({ targets: this.tabArrow, y: y0 - 28, duration: 420, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    this.refreshTabLocks();
    this.highlightTab("battle");
  }
  navUnlocked(navId) {
    const n = NAV.find((x) => x.id === navId);
    return !n || n.kids.some((k) => k === "battle" || tabUnlocked(k));
  }
  tapNav(t) {
    if (t.id === "battle") {
      this.showTab("battle");
      return;
    }
    if (PARENT[this.activeTab] === t.id) {
      this.showTab(t.id === "more" && this.activeTab !== "more" ? "more" : "battle");
      return;
    }
    if (t.id === "more") {
      this.showTab("more");
      return;
    }
    const open = t.kids.filter((k) => tabUnlocked(k));
    if (!open.length) {
      const k = t.kids[0];
      this.toast.show(STR.tabLocked(STR.tabs[k], BALANCE.unlocks[k]), 2e3);
      return;
    }
    const last2 = this.lastKid[t.id];
    this.showTab(last2 && tabUnlocked(last2) ? last2 : open[0]);
  }
  // Cadeado e cor das abas que ainda não abriram.
  refreshTabLocks() {
    for (const [id, v] of Object.entries(this.tabViews)) {
      const open = this.navUnlocked(id);
      v.icon.setAlpha(open ? 1 : 0.35);
      if (!v.center) v.label.setColor(open ? TXT.main : TXT.dim);
      v.lock.setVisible(!open);
    }
    this.refreshSubTabs();
  }
  pointTab(id) {
    const nav = id && PARENT[id];
    const v = nav && this.tabViews[nav];
    if (!v || !tabUnlocked(id) || this.activeTab === id) {
      this.tabArrow.setVisible(false);
      return;
    }
    this.tabArrow.setX(v.cx - 18).setVisible(true);
  }
  highlightTab(id) {
    const nav = id ? PARENT[id] ?? id : null;
    for (const [tid, v] of Object.entries(this.tabViews)) {
      const on = tid === nav;
      if (v.center) {
        v.ring.setStrokeStyle(5, on ? 16767082 : 10123840).setFillStyle(on ? 5909160 : 2758726);
        this.battleGlow.setAlpha(on ? 0.55 : 0.15);
        v.icon.setAlpha(on ? 1 : 0.8);
        v.label.setColor(on ? TXT.gold : TXT.main);
      } else {
        v.hl.setVisible(on);
        v.bar.setVisible(on);
        if (this.navUnlocked(tid)) v.label.setColor(on ? TXT.gold : TXT.main);
      }
    }
  }
  // 'battle' fecha todos os painéis. Painéis de um grupo (Itens/Base) mostram as sub-abas na faixa da fase.
  // Abre Metas → Desafios e destaca o cartão (Colosso ou Abismo).
  goChallenge(kind) {
    if (this.resourcesModal.isOpen) this.resourcesModal.close();
    this.showTab("goals");
    this.panels.goals.showView("abyss");
    this.panels.goals.spotlight(kind);
  }
  showTab(id) {
    if (PARENT[id] && id !== "battle" && !tabUnlocked(id)) return;
    this.activeTab = id;
    for (const [pid, p] of Object.entries(this.panels)) {
      if (pid === id) p.open();
      else p.close();
    }
    const nav = PARENT[id];
    if (nav && this.lastKid[nav] !== void 0) this.lastKid[nav] = id;
    this.showSubTabs(nav);
    this.highlightTab(nav ? id : id === "battle" ? "battle" : null);
  }
  // ---------- Banner de fim de fase ----------
  buildBanner() {
    const cy = L6.arenaY + L6.arenaH / 2;
    this.banner = this.add.container(W32 / 2, cy).setDepth(50).setVisible(false);
    const bg = frame(this, 0, 0, 560, 290, 1182238, 0.92).setStrokeStyle(5, COL.gold);
    this.bannerTitle = txt(this, 0, -92, STR.stageClear, 48, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 8);
    this.bannerStars = [-64, 0, 64].map((x) => this.add.image(x, -26, "star_empty").setScale(6));
    this.bannerGold = txt(this, 0, 34, "", 32, TXT.main, true).setOrigin(0.5);
    this.bannerExtra = txt(this, 0, 86, "", 24, "#9fe8ff", true).setOrigin(0.5);
    this.banner.add([bg, this.bannerTitle, ...this.bannerStars, this.bannerGold, this.bannerExtra]);
    this.time.addEvent({ delay: 250, loop: true, callback: () => this.updateArenaInfo() });
    this.buildObjectiveBar();
  }
  // ---------- Jornada do Mineiro / próximo objetivo ----------
  buildObjectiveBar() {
    const y = L6.dockY + 12 + L6.objH / 2;
    const bw = W32 - 28;
    this.objBar = this.add.container(W32 / 2, y).setDepth(45);
    this.objBg = frame(this, 0, 0, bw, L6.objH, 1182238, 0.92).setStrokeStyle(3, COL.border);
    this.objIcon = this.add.image(-bw / 2 + 28, 0, "star").setScale(3.2);
    this.objText = txt(this, -bw / 2 + 54, 0, "", 19, TXT.main, true).setOrigin(0, 0.5);
    this.objCount = txt(this, bw / 2 - 40, 0, "", 18, TXT.gold, true).setOrigin(1, 0.5);
    this.objArrow = txt(this, bw / 2 - 16, -1, "\u203A", 28, TXT.gold, true).setOrigin(0.5);
    this.objBar.add([this.objBg, this.objIcon, this.objText, this.objCount, this.objArrow]);
    this.objBg.setInteractive({ useHandCursor: true }).on("pointerup", () => this.onObjectiveTap());
    this.goalIdx = 0;
    this.time.addEvent({ delay: 400, loop: true, callback: () => this.safeObjective() });
    this.time.addEvent({ delay: 6e3, loop: true, callback: () => {
      this.goalIdx += 1;
    } });
    this.time.delayedCall(0, () => this.safeObjective());
  }
  // Um erro na barra de objetivo nunca pode travar o jogo (o laço do Phaser para no primeiro erro).
  safeObjective() {
    try {
      this.updateObjective();
    } catch (e) {
      if (!this.objErrLogged) {
        this.objErrLogged = true;
        console.error(e);
      }
    }
  }
  updateObjective() {
    if (!this.objBar) return;
    const step = journeyStep();
    const busy2 = this.rewardModal?.isOpen || this.resourcesModal?.isOpen || this.summonModal?.isOpen || this.loginModal?.isOpen || this.premiumModal?.isOpen || this.passModal?.isOpen || this.tips?.isOpen || this.title?.visible;
    if (this.premiumOn !== premiumActive()) this.applyPremiumLook();
    if (!busy2 && this.welcomeDone && !this.detail?.isOpen && !loginAvailable() && premiumDailyAvailable()) {
      const n = claimPremiumDaily();
      SaveSystem.save(economy);
      Sfx.play("reward");
      this.rewardModal.show({
        top: { icon: "icon_premium", size: 200 },
        ribbon: "gold",
        title: STR.premiumDailyTitle,
        subtitle: STR.premiumDailySub,
        items: [{ icon: "crystal", text: STR.premiumDailyItem(n), color: "#9fe8ff" }]
      });
      return;
    }
    if (!busy2 && this.welcomeDone && !this.detail?.isOpen && loginAvailable()) {
      this.loginModal.show();
      return;
    }
    if (!busy2) {
      const fresh = newlyUnlockedTabs();
      if (fresh.length) {
        this.celebrateUnlock(fresh[0]);
        return;
      }
      const team = economy.freshTeams()[0];
      if (team) {
        this.celebrateTeam(team);
        return;
      }
    }
    if (step) {
      const done = stepComplete(step);
      const [cur, target] = step.count();
      const task = STR.journeyTasks[step.id];
      fit(this.objText.setText(done ? STR.journeyReady : STR.journeyBar(economy.journeyStep + 1, JOURNEY.length, task)), W32 - 190);
      this.objText.setColor(done ? TXT.gold : TXT.main);
      this.objCount.setText(done ? "" : target > 1 ? `${Math.min(cur, target)}/${target}` : "");
      this.objIcon.setTexture(done ? "ui_chest" : "star").setScale(done ? 1.7 : 3);
      if (done && !this.objPulse) {
        this.objPulse = this.tweens.add({ targets: this.objBar, scale: 1.025, duration: 380, yoyo: true, repeat: -1 });
        this.objBg.setStrokeStyle(3, COL.gold);
      } else if (!done && this.objPulse) {
        this.objPulse.stop();
        this.objPulse = null;
        this.objBar.setScale(1);
        this.objBg.setStrokeStyle(3, COL.border);
      }
      if (!this.arrowHold) this.pointTab(done ? null : step.hint);
      return;
    }
    if (this.objPulse) {
      this.objPulse.stop();
      this.objPulse = null;
      this.objBar.setScale(1);
      this.objBg.setStrokeStyle(3, COL.border);
    }
    const goals = nextGoals();
    this.objIcon.setTexture("star");
    this.objText.setColor(TXT.main);
    this.objCount.setText("");
    fit(this.objText.setText(goals.length ? goals[this.goalIdx % goals.length] : ""), W32 - 130);
    if (!this.arrowHold) this.tabArrow.setVisible(false);
  }
  onObjectiveTap() {
    const step = journeyStep();
    if (!step) return;
    if (!stepComplete(step)) {
      if (step.hint && tabUnlocked(step.hint)) this.showTab(step.hint);
      return;
    }
    const r = claimStep();
    if (!r) return;
    SaveSystem.save(economy);
    Sfx.play("reward");
    this.cameras.main.flash(160, 255, 220, 120);
    const items = [];
    if (r.reward.gold) items.push({ icon: "coin", text: STR.rewardGold(fmt(r.reward.gold)), color: TXT.gold });
    if (r.reward.crystals) items.push({ icon: "crystal", text: STR.rewardCrystals(r.reward.crystals), color: "#9fe8ff" });
    if (r.reward.cages) items.push({ icon: "cage", scale: 3, text: `${r.reward.cages} gaiola${r.reward.cages > 1 ? "s" : ""}`, color: TXT.good });
    if (r.reward.sealed) items.push({ icon: "sealed", scale: 4, text: STR.rewardSealed(r.reward.sealed), color: "#e8c890" });
    const next = journeyStep();
    const did = STR.journeyTasks[r.step.id];
    const sub = next ? STR.journeyWhy(did) : `${STR.journeyWhy(did)}`;
    const title = next ? STR.journeyClaimTitle(r.index, JOURNEY.length) : STR.journeyDoneTitle;
    const tip = next ? {
      icon: "star",
      text: STR.journeyNextTip(STR.journeyTasks[next.id]),
      onTap: next.hint && tabUnlocked(next.hint) ? () => this.showTab(next.hint) : null
    } : { icon: "star", text: STR.journeyDoneSub };
    this.rewardModal.show({ top: { icon: "star", size: 190 }, ribbon: "blue", title, subtitle: sub, items, tip });
  }
  // 100 Fragmentos Míticos → herói Mítico da classe escolhida.
  doFormMythic(role) {
    const hero = formMythic(role);
    if (!hero) {
      this.toast.show(economy.rosterFull() ? STR.rosterFull : STR.mythHow, 2400);
      return;
    }
    SaveSystem.save(economy);
    Sfx.play("fanfare");
    this.cameras.main.flash(260, 255, 120, 160);
    this.summonModal.play(hero, { title: STR.mythFormedTitle, cageTint: 14170714 });
    this.refreshAll();
  }
  // Equipe nova liberada (Chefe vencido): comemora uma vez.
  celebrateTeam(t) {
    for (const x of [1, 2]) if (!economy.teamsSeen.includes(x)) economy.teamsSeen.push(x);
    SaveSystem.save(economy);
    Sfx.play("fanfare");
    this.cameras.main.flash(220, 255, 230, 150);
    this.rewardModal.show({
      top: { icon: "ui_heroes", size: 190 },
      ribbon: "blue",
      title: STR.teamUnlockTitle,
      subtitle: STR.teamUnlockDesc(t),
      items: [{ icon: "ui_heroes", scale: 4, text: STR.teamUnlockItem(t), color: TXT.gold }]
    });
  }
  celebrateUnlock(id) {
    markTabSeen(id);
    SaveSystem.save(economy);
    this.refreshTabLocks();
    Sfx.play("reward");
    this.cameras.main.flash(220, 255, 230, 150);
    this.rewardModal.show({
      top: { icon: KID_ICON[id]?.[0] ?? "star", size: 190 },
      ribbon: "blue",
      title: STR.unlockTitle,
      subtitle: STR.unlockDesc[id],
      items: [{ icon: KID_ICON[id]?.[0] ?? "star", scale: (KID_ICON[id]?.[1] ?? 3) + 1, text: STR.tabs[id], color: TXT.gold }]
    }, () => {
      this.arrowHold = true;
      this.pointTab(id);
      this.time.delayedCall(6e3, () => {
        this.arrowHold = false;
      });
    });
  }
  updateArenaInfo() {
    this.updatePowerInfo();
    const b = this.battle;
    const g = b.grid;
    const clock = (sec) => {
      const t = Math.max(0, Math.floor(sec));
      return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
    };
    const stars = (n) => this.starIcons.forEach((st, k) => st.setVisible(n > 0).setTexture(k < n ? "star" : "star_empty"));
    const right = (title, color, sub) => {
      this.timerText.setText(title).setColor(color);
      this.timerSub.setText(sub || "");
      const x = this.timerText.x - this.timerText.displayWidth - 14;
      this.starIcons.forEach((st, k) => st.setX(x - (2 - k) * 22));
    };
    this.progressText.setText(STR.progressObjects(g.total - g.remaining, g.total));
    if (economy.mode === "colossus") {
      stars(0);
      this.progressText.setText(STR.colossusDmgShort(fmt(Math.round(b.colossusDamage || 0))));
      const t = Math.max(0, Math.ceil(b.colossusTime ?? 0));
      right(clock(t), t <= 20 ? TXT.bad : "#ff9aa8", STR.colossusWeekBest(fmt(economy.stats.colossusWeekBest)));
      return;
    }
    if (economy.mode === "endless") {
      stars(0);
      const t = Math.max(0, Math.ceil(b.endlessTime ?? 0));
      right(clock(t), t <= 20 ? TXT.bad : "#c8b0ff", STR.modeTimerSub);
      return;
    }
    if (economy.mode !== "campaign") {
      stars(0);
      right("", TXT.main, "");
      return;
    }
    if (b.boss) {
      stars(0);
      if (b.bossFree()) right(STR.bossClockTitle(clock(b.stageElapsed())), "#ffa0d8", STR.bossClockFree);
      else right(STR.bossClockTitle(clock(b.bossTime)), b.bossTime <= 60 ? TXT.bad : "#ffa0d8", STR.bossClockSub);
      return;
    }
    if (b.stageClearing) return;
    const e = b.stageElapsed();
    const [p3, p2] = b.starPars();
    if (e <= p3) {
      stars(3);
      right(clock(e), TXT.main, STR.starGoal(3, clock(p3)));
    } else if (e <= p2) {
      stars(2);
      right(clock(e), TXT.main, STR.starGoal(2, clock(p2)));
    } else {
      stars(1);
      right(clock(e), TXT.dim, STR.starGoal(1));
    }
  }
  // Bolinhas vermelhas nas abas quando há algo para fazer.
  updateBadges() {
    if (!this.tabViews) return;
    const field = new Set(this.battle.field.keys());
    const has = {
      heroes: economy.cages > 0 && !economy.rosterFull() || economy.heroes.some((h) => abilityPointsAvailable(h) > 0),
      inventory: economy.sealed.length > 0,
      forge: gemStacks().some((g) => canMerge(g.key)) || recipes(field).some((r) => r.have >= r.need && canCombine(r, field)),
      skills: TREE2.some((n) => canBuyNode(n.id)),
      map: canOpenChest(),
      house: readyCount() > 0
    };
    for (const k of Object.keys(has)) if (!tabUnlocked(k)) has[k] = false;
    this.badgeState = has;
    const bag = bagTodo();
    this.bagDot?.setVisible(bag.any);
    if (this.resourcesModal?.isOpen) this.resourcesModal.refresh();
    for (const n of NAV) this.tabViews[n.id]?.dot.setVisible(n.kids.some((k) => has[k]));
    this.refreshSubTabs();
    this.updateRail();
  }
  // ---------- ☰ Mais: atalhos para o resto do jogo ----------
  buildMorePanel() {
    const premTxt = () => premiumActive() ? STR.moreSub.premiumOn(premiumDaysLeft()) : STR.moreSub.premiumOff;
    const tiles = [
      { id: "map", icon: "icon_map", scale: 5.2, label: STR.tabs.map, sub: () => STR.moreSub.map, dot: () => !!this.badgeState?.map, onTap: () => this.showTab("map") },
      { id: "clan", icon: "icon_clan", scale: 5, label: STR.clanTitle, sub: () => STR.moreSub.clan, onTap: () => this.showTab("clan") },
      { id: "goals", icon: "icon_trophy", scale: 5.2, label: STR.moreGoals, sub: () => STR.moreSub.goals, dot: () => claimableCount2() > 0, onTap: () => this.showTab("goals") },
      { id: "pass", icon: "star", draw: (s, x, y) => {
        const img = s.add.image(x, y, "star").setDisplaySize(84, 84);
        if (s.textures.exists("season_parts") && s.textures.get("season_parts").has("badge")) img.setTexture("season_parts", "badge").setDisplaySize(86, 86);
        return img;
      }, label: STR.morePass, sub: () => STR.moreSub.pass(passLevel().level), dot: () => claimableCount() > 0, onTap: () => this.passModal.show() },
      { id: "premium", icon: "icon_premium", scale: 4.8, label: STR.morePremium, sub: premTxt, onTap: () => this.premiumModal.show() },
      {
        id: "records",
        icon: "icon_trophy",
        scale: 4.2,
        draw: (s, x, y) => s.add.image(x, y, "star").setDisplaySize(80, 80),
        label: STR.moreRecords,
        sub: () => STR.moreSub.records,
        onTap: () => {
          this.showTab("goals");
          this.panels.goals.showView("abyss");
        }
      },
      { id: "settings", icon: "icon_gear", scale: 5, label: STR.settingsTitle, sub: () => STR.moreSub.settings, onTap: () => this.showTab("settings") },
      {
        id: "fullscreen",
        draw: (s, x, y) => drawFullscreenIcon(s, x, y, 1.1),
        label: STR.moreFullscreen,
        sub: () => this.scale.isFullscreen ? STR.moreSub.fsOff : STR.moreSub.fsOn,
        onTap: () => this.toggleFullscreen()
      },
      { id: "friends", icon: "ui_heroes", scale: 4.4, label: STR.moreFriends, soon: true },
      { id: "events", icon: "ui_chest", scale: 4.8, label: STR.moreEvents, soon: true },
      { id: "shop", icon: "crystal", scale: 5.2, label: STR.moreShop, soon: true },
      { id: "ranking", icon: "icon_ranking", scale: 5, label: STR.moreRanking, sub: () => STR.moreSub.ranking, onTap: () => this.showTab("ranking") }
    ];
    const panel = new MorePanel(this, { onClose: () => this.showTab("battle"), tiles, top: 262 });
    this.buildProfileCard(panel);
    return panel;
  }
  // Cartão do perfil no topo da aba Mais: avatar na moldura do nível, nome, título, nível e XP. Toque abre o perfil.
  buildProfileCard(panel) {
    const x = 20, y = 100, w = W32 - 40, h = 150;
    const pl = this.textures.get("pp_plaque").getSourceImage();
    const k = h / pl.height;
    const bg = this.add.nineslice(x, y, "pp_plaque", null, w / k, pl.height, 175, 30, 0, 0).setOrigin(0).setScale(k).setInteractive({ useHandCursor: true });
    const av = new Avatar(this, x + 0.147 * pl.width * k, y + h / 2, 44);
    const name = txt(this, x + 168, y + 40, "", 24, "#4a2a10", true).setOrigin(0, 0.5);
    const title = txt(this, x + 168, y + 72, "", 16, "#7a4a1a", true).setOrigin(0, 0.5);
    const lv = txt(this, x + 168, y + 104, "", 15, "#4a2a10", true).setOrigin(0, 0.5);
    const barBg = this.add.rectangle(x + 300, y + 104, w - 340, 14, 3807760, 0.35).setOrigin(0, 0.5);
    const bar = this.add.rectangle(x + 300, y + 104, 4, 10, 10111704).setOrigin(0, 0.5);
    const arrow = txt(this, x + w - 30, y + 46, "\u203A", 36, "#7a4a1a", true).setOrigin(0.5);
    panel.add([bg, av, name, title, lv, barBg, bar, arrow]);
    const refresh = () => {
      const L7 = playerLevel();
      av.set(avatarHero(), frameTier(L7.level));
      fit(name.setText(displayName()), w - 220);
      fit(title.setText(currentTitle().name), w - 220);
      lv.setText(STR.ppLevel(L7.level).replace("de aventureiro ", ""));
      bar.width = Math.max(4, (w - 344) * Math.min(1, L7.cur / L7.need));
    };
    bg.on("pointerup", () => {
      Sfx.play("click");
      this.profileModal.show();
    });
    this.profileModal = new PlayerProfileModal(this);
    economy.on("profile", refresh);
    const prevOpen = panel.onOpen;
    panel.onOpen = () => {
      prevOpen?.();
      refresh();
    };
    refresh();
  }
  // ---------- Configurações ----------
  buildSettingsPanel() {
    const panel = new Panel(this, STR.settingsTitle, () => this.showTab("battle"));
    const info = txt(this, 24, 120, STR.autosaveInfo, 22, TXT.dim).setWordWrapWidth(W32 - 48);
    let armed = false;
    let disarmTimer = null;
    let soundBtn = null;
    const resetBtn = new Button(this, W32 / 2, 260, W32 - 120, 100, STR.resetButton, () => {
      if (!armed) {
        armed = true;
        resetBtn.setLabel(STR.resetConfirm).setColors(COL.danger, COL.dangerBorder);
        disarmTimer = this.time.delayedCall(3e3, () => {
          armed = false;
          resetBtn.setLabel(STR.resetButton).setColors(COL.card, COL.border);
        });
        return;
      }
      armed = false;
      disarmTimer?.remove(false);
      resetBtn.setLabel(STR.resetButton).setColors(COL.card, COL.border);
      SaveSystem.clear();
      economy.reset();
      Sfx.setMuted(false);
      soundBtn?.setLabel(STR.soundOn);
      ensureDaily();
      SaveSystem.save(economy);
      this.battle.restartRun();
      this.showTab("battle");
      this.toast.show(STR.resetDone);
    }, { fontSize: 26, color: COL.card, border: COL.border });
    soundBtn = new Button(this, W32 / 2, 400, W32 - 120, 84, economy.muted ? STR.soundOff : STR.soundOn, () => {
      economy.muted = !economy.muted;
      Sfx.setMuted(economy.muted);
      soundBtn.setLabel(economy.muted ? STR.soundOff : STR.soundOn);
      SaveSystem.save(economy);
    }, { fontSize: 26, color: COL.card, border: COL.border });
    this.fsSettingsBtn = new Button(
      this,
      W32 / 2,
      520,
      W32 - 120,
      84,
      this.scale.isFullscreen ? STR.fullscreenOff : STR.fullscreenOn,
      () => this.toggleFullscreen(),
      {
        fontSize: 26,
        color: COL.card,
        border: COL.border,
        onDisabledClick: () => this.toast.show(STR.fullscreenNo, 3200)
      }
    );
    if (!this.fullscreenAvailable()) this.fsSettingsBtn.setEnabled(false);
    const accItems = [];
    if (Cloud.online) {
      accItems.push(txt(this, W32 / 2, 632, STR.account(Cloud.profile?.nickname || "\u2014"), 20, TXT.dim).setOrigin(0.5));
      accItems.push(new Button(this, W32 / 2 - 150, 700, 280, 76, STR.accountLogout, async () => {
        SaveSystem.save(economy);
        await Cloud.signOut();
        window.location.reload();
      }, { fontSize: 22, color: COL.card, border: COL.border }));
      let armedDel = false;
      const delBtn = new Button(this, W32 / 2 + 150, 700, 280, 76, STR.accountDelete, async () => {
        if (!armedDel) {
          armedDel = true;
          delBtn.setLabel(STR.accountDeleteConfirm).setColors(COL.danger, COL.dangerBorder);
          this.time.delayedCall(3e3, () => {
            armedDel = false;
            delBtn.setLabel(STR.accountDelete).setColors(COL.card, COL.border);
          });
          return;
        }
        const key = BALANCE.save.key;
        try {
          await Cloud.deleteAccount();
        } catch (e) {
          this.toast.show(STR.accountDeleteFail, 3e3);
          return;
        }
        try {
          localStorage.removeItem(key);
        } catch (e) {
        }
        window.location.reload();
      }, { fontSize: 20, color: COL.card, border: COL.border });
      accItems.push(delBtn);
    } else {
      accItems.push(txt(this, W32 / 2, 632, STR.accountGuest, 20, TXT.dim).setOrigin(0.5));
      accItems.push(new Button(this, W32 / 2, 700, W32 - 120, 76, STR.accountLogin, () => {
        SaveSystem.save(economy);
        try {
          localStorage.removeItem(GUEST_KEY);
        } catch (e) {
        }
        window.location.reload();
      }, { fontSize: 24, color: COL.card, border: COL.border }));
    }
    panel.add(accItems);
    const MODE = "bomba-rural-modo";
    const startTest = (w, st) => {
      try {
        if (!window.__TEST_BOSS) {
          SaveSystem.save(economy);
          const real = localStorage.getItem(BALANCE.save.key);
          if (real) localStorage.setItem(BALANCE.save.testKey, real);
        }
        localStorage.setItem(MODE, JSON.stringify({ w, s: st }));
      } catch (e) {
        return;
      }
      window.location.reload();
    };
    const testItems = [];
    let ty = 790;
    const showTests = !ONLINE.beta || /[?&]teste\b/.test(window.location.search) || window.__TEST_BOSS;
    if (window.__TEST_BOSS) {
      testItems.push(new Button(this, W32 / 2, ty, W32 - 120, 80, STR.testBossExit, () => {
        try {
          localStorage.removeItem(MODE);
        } catch (e) {
          return;
        }
        window.location.reload();
      }, { fontSize: 24, color: COL.danger, border: COL.dangerBorder }));
      ty += 90;
    }
    testItems.push(txt(this, W32 / 2, ty, STR.testTitle, 20, TXT.dim).setOrigin(0.5).setWordWrapWidth(W32 - 80).setAlign("center"));
    ty += 50;
    const per = economy.spw / BALANCE.stage.zonesPerWorld;
    WORLDS.forEach((wd, w) => {
      const y = ty + w * 92;
      testItems.push(txt(this, 60, y, wd.name, 21, TXT.main).setOrigin(0, 0.5).setWordWrapWidth(190));
      const opts = [...ZONES[w].map((z, zi) => [z.name, zi * per + 1]), [STR.testBoss, economy.spw]];
      opts.forEach(([label, st], k) => {
        const b = new Button(
          this,
          300 + k * 104,
          y,
          98,
          76,
          label,
          () => startTest(w, st),
          { fontSize: label.length > 9 ? 14 : 16, color: k === 3 ? COL.danger : COL.card, border: k === 3 ? COL.dangerBorder : COL.border }
        );
        testItems.push(b);
      });
    });
    if (!showTests) testItems.forEach((o) => o.destroy());
    panel.add([info, resetBtn, soundBtn, this.fsSettingsBtn, ...showTests ? testItems : []]);
    return panel;
  }
  // ---------- Ações ----------
  doSummon() {
    if (economy.legendCages > 0 && !economy.rosterFull()) {
      const legend = summonLegend();
      if (legend) {
        economy.legendCages -= 1;
        SaveSystem.save(economy);
        this.summonModal.play(legend, { title: STR.legendCageTitle, cageTint: 15766074 });
        return;
      }
    }
    const hero = summon();
    if (!hero) {
      this.toast.show(STR.noCages);
      return;
    }
    SaveSystem.save(economy);
    this.summonModal.play(hero);
  }
  // Faixa "Hoje" do painel da equipe: missão do dia e desafios (Colosso, Abismo, Passe).
  todayInfo() {
    ensureDaily();
    const ms = economy.daily.missions;
    const views = ms.map((m, i) => missionView(i));
    let idx = views.findIndex((v) => v && v.done && !v.claimed);
    if (idx < 0) idx = views.findIndex((v) => v && !v.claimed);
    let mission;
    if (idx >= 0) {
      const v = views[idx];
      const title = STR.todayMission(idx + 1, ms.length);
      mission = v.done ? { icon: "ui_chest", scale: 1.6, title, main: STR.todayReady, count: `${v.target}/${v.target}`, ratio: 1, ready: true } : { icon: "icon_trophy", scale: 3.2, title, main: v.def.text(v.target), count: `${v.progress}/${v.target}`, ratio: v.progress / v.target };
    } else if (bonusReady()) {
      mission = { icon: "ui_chest", scale: 1.6, title: STR.todayBonusTitle, main: STR.todayBonusReady, ratio: 1, ready: true };
    } else {
      const m = Math.ceil(msToReset() / 6e4);
      mission = { icon: "icon_trophy", scale: 3.2, title: STR.todayDone, main: STR.todayRenew(m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`), ratio: 1 };
    }
    const challenges = [];
    if (economy.endlessUnlocked()) {
      const C = BALANCE.colossus.attemptsPerDay;
      const left = this.battle.colossusTriesLeft();
      challenges.push({ kind: "colossus", icon: "ui_bomb", scale: 2.6, title: STR.colossusZone, main: STR.todayTries(left), ratio: left / C });
      const cap = BALANCE.endless.essenceDailyCap;
      const used = cap - abyssEssenceLeft();
      challenges.push({ kind: "abyss", icon: "essence", scale: 3.6, title: STR.abyssName, main: STR.todayEssence(used, cap), ratio: used / cap });
    }
    const pl = passLevel();
    const n = claimableCount();
    const badge = this.textures.exists("season_parts") && this.textures.get("season_parts").has("badge");
    challenges.push({
      kind: "pass",
      icon: badge ? "season_parts" : "star",
      iconFrame: badge ? "badge" : null,
      scale: 3.2,
      title: STR.todayPass,
      main: STR.todayPassLine(pl.level, n),
      ratio: pl.max ? 1 : pl.into / Math.max(1, pl.need),
      ready: n > 0
    });
    return { mission, challenges };
  }
  doBuyCage() {
    if (buyCage()) {
      SaveSystem.save(economy);
      this.toast.show(STR.cageBought, 1200);
    }
  }
  doBuyPower() {
    if (economy.buyPower()) {
      SaveSystem.save(economy);
      this.toast.show(STR.upgraded(economy.powerLevel), 1200);
    }
  }
  doBuyCapsule() {
    const cost = economy.capsuleCost();
    if (cost === null) return;
    if (economy.buyCapsule()) {
      SaveSystem.save(economy);
      this.toast.show(STR.capsuleUnlocked, 1200);
    } else this.toast.show(STR.notEnoughGold, 1200);
  }
  doReveal() {
    const r = revealSealed();
    if (r.error === "full") {
      this.toast.show(STR.inventoryFull, 2e3);
      return;
    }
    if (r.error) {
      this.toast.show(STR.noSealed, 2400);
      return;
    }
    SaveSystem.save(economy);
    this.itemDetail.show(r.item, STR.newItem, { fromReveal: true });
  }
  // Passe do Minerador: revela todos os lacrados que couberem no inventário e mostra um resumo por raridade.
  doRevealAll() {
    if (!premiumActive()) return;
    const got = [];
    for (let k = 0; k < 500; k++) {
      const r = revealSealed();
      if (!r.item) break;
      got.push(r.item);
    }
    this.itemDetail.close();
    if (!got.length) {
      this.toast.show(economy.sealed.length ? STR.inventoryFull : STR.noSealed, 2e3);
      return;
    }
    SaveSystem.save(economy);
    Sfx.play("reward");
    const items = [];
    for (let rar = RARITY_NAMES.length - 1; rar >= 0 && items.length < 5; rar--) {
      const list = got.filter((it) => it.rarity === rar);
      if (!list.length) continue;
      const best = list.reduce((a, b) => itemPower(b) > itemPower(a) ? b : a);
      items.push({ icon: itemIcon(best), scale: 4, text: STR.revealAllRow(list.length, RARITY_NAMES[rar]), color: RARITY_TEXT[rar] });
    }
    const left = economy.sealed.length;
    const subtitle = STR.revealAllCount(got.length) + (left ? `
${STR.revealAllLeft(left)}` : "");
    this.rewardModal.show({ top: { icon: "sealed", size: 200 }, title: STR.revealAllTitle, subtitle, items });
  }
  doSalvageCommons() {
    const r = salvageCommons();
    if (!r.count) {
      this.toast.show(STR.noCommons, 1400);
      return;
    }
    SaveSystem.save(economy);
    this.toast.show(STR.salvagedCommons(r.count, fmt(r.gold)), 1800);
  }
  doCollectExpedition(i) {
    const r = collect(i);
    if (!r) return;
    SaveSystem.save(economy);
    Sfx.play("reward");
    const items = [
      { icon: "coin", text: STR.rewardGold(fmt(r.gold)), color: TXT.gold },
      { icon: "crystal", text: STR.rewardCrystals(r.crystals), color: "#9fe8ff" }
    ];
    if (r.essence) items.push({ icon: "essence", text: `${r.essence} ess\xEAncia`, color: "#c8b0ff" });
    r.gemKeys.forEach((k) => items.push({ icon: `gem_${k.split(":")[0]}`, text: gemLabel(k), color: "#ffa0d8" }));
    if (r.sealed) items.push({ icon: "sealed", scale: 4, text: `${r.sealed} lacrado`, color: "#e8c890" });
    this.rewardModal.show({ top: { icon: "icon_map", size: 190 }, ribbon: "green", title: STR.expCollected(r.hero?.name ?? ""), items: items.slice(0, 5) });
  }
  doTravel(d, w, s) {
    if (economy.mode !== "campaign") {
      this.toast.show(STR.busyChallenge, 1800);
      return;
    }
    if (this.battle.goToStage(d, w, s)) {
      this.showTab("battle");
      this.toast.show(STR.goingTo(WORLDS[w].name, s), 1600);
    }
  }
  // Passe do Minerador: compra (modo de teste) e visual dourado.
  doBuyPremium() {
    if (!buyPass()) return;
    SaveSystem.save(economy);
    Sfx.play("fanfare");
    this.cameras.main.flash(260, 255, 220, 120);
    this.toast.show(STR.premiumBought, 1800);
    this.premiumModal.refresh();
    this.applyPremiumLook();
    this.refreshAll();
  }
  applyPremiumLook() {
    const on = premiumActive();
    this.premiumOn = on;
    this.topBand?.setStrokeStyle(4, on ? COL.gold : 11041312);
    this.dock?.band?.setStrokeStyle?.(4, on ? COL.gold : 11041312);
    this.crownGlow?.setVisible(!on);
    this.crownIcon?.setAlpha(on ? 1 : 0.9);
  }
  doOpenChest() {
    if (canOpenAllChests()) {
      this.doOpenAllChests();
      return;
    }
    const r = openRewardChest();
    if (!r) return;
    SaveSystem.save(economy);
    const items = [
      { icon: "coin", text: STR.rewardGold(fmt(r.gold)), color: TXT.gold },
      { icon: "crystal", text: STR.rewardCrystals(r.crystals), color: "#9fe8ff" },
      { icon: `ore_${r.world}`, text: STR.rewardMineral(r.minerals, WORLDS[r.world].mineral.name) }
    ];
    if (r.cage) items.push({ icon: "cage", scale: 3, text: STR.rewardCage, color: TXT.good });
    if (r.gem) items.push({ icon: `gem_${r.gem.split(":")[0]}`, text: gemLabel(r.gem), color: "#ffa0d8" });
    this.rewardModal.show({ title: STR.chestTitle, items }, () => this.panels.map.refresh());
  }
  // Passe: abre todos os baús que der (baú + chave) e mostra um resumo só.
  doOpenAllChests() {
    let n = 0;
    let gold = 0;
    let crystals = 0;
    let cages = 0;
    const minerals = {};
    const gems = [];
    for (let r = openRewardChest(); r; r = openRewardChest()) {
      n++;
      gold += r.gold;
      crystals += r.crystals;
      cages += r.cage ? 1 : 0;
      minerals[r.world] = (minerals[r.world] || 0) + r.minerals;
      if (r.gem) gems.push(r.gem);
    }
    if (!n) return;
    SaveSystem.save(economy);
    const items = [
      { icon: "coin", text: STR.rewardGold(fmt(gold)), color: TXT.gold },
      { icon: "crystal", text: STR.rewardCrystals(crystals), color: "#9fe8ff" },
      ...Object.entries(minerals).map(([w, m]) => ({ icon: `ore_${w}`, text: STR.rewardMineral(m, WORLDS[w].mineral.name) }))
    ];
    if (cages) items.push({ icon: "cage", scale: 3, text: `${STR.rewardCage} \xD7${cages}`, color: TXT.good });
    if (gems.length) items.push({ icon: `gem_${gems[0].split(":")[0]}`, text: gems.length > 1 ? `${gemLabel(gems[0])} +${gems.length - 1}` : gemLabel(gems[0]), color: "#ffa0d8" });
    this.rewardModal.show({ title: STR.chestsAllTitle(n), items: items.slice(0, 5) }, () => this.panels.map.refresh());
  }
  doBuyRecovery() {
    if (economy.buyRecovery()) {
      SaveSystem.save(economy);
      this.toast.show(STR.recoveryUpgraded, 1200);
    }
  }
  // ---------- Reações a eventos ----------
  // Os eventos do jogo (ouro, elenco, itens…) podem chegar muitas vezes no mesmo quadro — por exemplo,
  // tocando rápido em "Subir nível". Em vez de redesenhar tudo a cada evento, marca e redesenha UMA vez
  // no próximo quadro.
  refreshAll() {
    this.dirtyAll = true;
    this.scheduleFlush();
  }
  scheduleFlush() {
    if (this.flushQueued) return;
    this.flushQueued = true;
    this.time.delayedCall(0, () => {
      this.flushQueued = false;
      const all = this.dirtyAll, gold = this.dirtyGold;
      this.dirtyAll = false;
      this.dirtyGold = false;
      if (all) this.refreshAllNow();
      else if (gold) this.refreshGoldPanels();
    });
  }
  refreshAllNow() {
    this.dock.refresh();
    if (this.panels?.heroes.isOpen) this.panels.heroes.refresh();
    if (this.panels?.house.isOpen) this.panels.house.refresh();
    if (this.panels?.map.isOpen) this.panels.map.refresh();
    if (this.panels?.forge.isOpen) this.panels.forge.refresh();
    if (this.panels?.inventory.isOpen) this.panels.inventory.refresh();
    if (this.panels?.skills.isOpen) this.panels.skills.refresh();
    if (this.panels?.goals.isOpen) this.panels.goals.refresh();
    if (this.detail?.isOpen) this.detail.refresh();
    if (this.itemDetail?.isOpen) this.itemDetail.refresh();
    if (this.detail?.picker.isOpen) this.detail.picker.refresh();
    if (this.detail?.gemPicker.isOpen) this.detail.gemPicker.refresh();
    this.updateTeamLabel();
    this.updateBadges();
  }
  // "+ouro" das fases: junta o que caiu em ~0,3 s e mostra embaixo do total, subindo e entrando nele.
  goldGain(n) {
    this.goldPending = (this.goldPending || 0) + n;
    if (this.goldGainTimer) return;
    this.goldGainTimer = this.time.delayedCall(300, () => {
      this.goldGainTimer = null;
      const amount = this.goldPending;
      this.goldPending = 0;
      if (!amount || !this.goldText) return;
      const x = this.goldText.x + Math.min(this.goldText.displayWidth, GOLD_TEXT_W) / 2;
      this.goldGainPool = this.goldGainPool || [];
      let t = this.goldGainPool.find((q) => !q.visible);
      if (!t) {
        if (this.goldGainPool.length >= 4) return;
        t = txt(this, 0, 0, "", 24, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 6).setDepth(160);
        this.goldGainPool.push(t);
      }
      t.setText(`+${fmt(amount)}`).setPosition(x, TOP_CY + 58).setScale(1).setAlpha(0).setVisible(true);
      this.tweens.add({ targets: t, alpha: 1, y: TOP_CY + 46, duration: 160, ease: "Quad.easeOut" });
      this.tweens.add({
        targets: t,
        y: TOP_CY + 4,
        scale: 0.6,
        alpha: 0,
        delay: 420,
        duration: 380,
        ease: "Cubic.easeIn",
        onComplete: () => {
          t.setVisible(false);
          this.pop(this.coinIcon);
          this.popGold();
        }
      });
    });
  }
  popGold() {
    this.tweens.killTweensOf(this.goldText);
    const s = this.goldText.scaleX;
    this.goldText.setScale(s * 1.12, this.goldText.scaleY * 1.12);
    this.tweens.add({ targets: this.goldText, scaleX: s, scaleY: s, duration: 140 });
  }
  onGold(gold) {
    fit(this.goldText.setText(goldFull(gold)), GOLD_TEXT_W);
    this.dirtyGold = true;
    this.scheduleFlush();
  }
  // Painéis que mostram preços em ouro (botões ficam liberados/bloqueados conforme o saldo).
  refreshGoldPanels() {
    this.dock.refreshActions();
    if (this.panels.heroes.isOpen) this.panels.heroes.refresh();
    if (this.panels.house.isOpen) this.panels.house.refresh();
    if (this.detail.isOpen) this.detail.refresh();
    if (this.itemDetail.isOpen) this.itemDetail.refresh();
    if (this.panels.forge.isOpen) this.panels.forge.refresh();
  }
  saveSoon() {
    SaveSystem.save(economy);
  }
  refreshOre() {
  }
  // o minério saiu da barra do topo (fica na Bolsa)
  onCurrency() {
    fit(this.crystalText.setText(fmt(economy.crystals)), CHIPS.crystal[0] + CHIPS.crystal[1] - 10 - (HUD2.crystal[0] + 26));
    fit(this.cageText.setText(fmt(economy.cages)), CHIPS.cage[0] + CHIPS.cage[1] - 6 - (HUD2.cage[0] + 30));
    this.refreshOre();
    this.dock?.refreshActions();
    this.updateRail();
    if (this.panels?.heroes.isOpen) this.panels.heroes.refresh();
    if (this.panels?.map.isOpen) this.panels.map.refresh();
    if (this.panels?.forge.isOpen) this.panels.forge.refresh();
    if (this.panels?.inventory.isOpen) this.panels.inventory.refresh();
    if (this.panels?.skills.isOpen) this.panels.skills.refresh();
    if (this.itemDetail?.isOpen) this.itemDetail.refresh();
  }
  onColossusEnd({ damage, crystals, essence, gemKey: gemKey2, newBest, weekBest, nextTier, mythShards }) {
    Sfx.play(newBest ? "reward" : "fail");
    const items = [];
    if (mythShards) items.push({ icon: "crystal", text: STR.mythGot(mythShards), color: "#ff7a94" });
    if (crystals) items.push({ icon: "crystal", text: STR.rewardCrystals(crystals), color: "#9fe8ff" });
    if (essence) items.push({ icon: "essence", text: `${essence} ess\xEAncia`, color: "#c8b0ff" });
    if (gemKey2) items.push({ icon: `gem_${gemKey2.split(":")[0]}`, text: gemLabel(gemKey2), color: "#ffa0d8" });
    let sub = STR.colossusEnd(fmt(damage), fmt(weekBest));
    if (nextTier) sub += `
${STR.colossusNext(fmt(nextTier))}`;
    this.rewardModal.show({ top: { icon: "ui_bomb", size: 190 }, ribbon: "crimson", title: newBest ? STR.colossusNewBest : STR.colossusEndTitle, subtitle: sub, items });
  }
  onEndlessEnd({ reached, best }) {
    Sfx.play("fail");
    this.rewardModal.show({ top: { icon: "star", size: 190 }, ribbon: "purple", title: STR.abyssEndTitle, subtitle: STR.abyssEnd(reached, best), items: [] });
  }
  onEnergyTick() {
    this.dock.refresh();
    this.updateTrophyDot();
    this.updateBadges();
    if (this.panels.goals.isOpen) this.panels.goals.refresh();
    if (this.panels.house.isOpen) this.panels.house.refresh();
    if (this.panels.heroes.isOpen) this.panels.heroes.refresh();
    if (this.detail.isOpen) this.detail.refresh();
  }
  onRotated(team) {
    this.updateTeamLabel();
    this.dock.viewTeam = null;
    this.dock.refresh();
    this.toast.show(STR.rotated(team), 1600);
  }
  // Etiqueta da dificuldade ao lado da fase (some no Colosso e no Abismo, que têm relógio próprio).
  updateTeamLabel() {
    const campaign = economy.mode === "campaign";
    this.diffBg.setVisible(campaign);
    this.diffText.setVisible(campaign);
    if (!campaign) return;
    const d = economy.difficulty;
    this.diffText.setText(DIFFICULTIES[d] ?? "");
    const x = this.stageText.x + this.stageText.displayWidth + 10;
    this.diffBg.setX(x).setFillStyle(DIFF_CHIP[d] ?? DIFF_CHIP[0]).setSize(this.diffText.width + 16, 24);
    this.diffText.setX(x + 8);
  }
  // Poder recomendado: o painel da equipe mostra (verde / amarelo / vermelho). Aqui só devolve o estado.
  updatePowerInfo() {
    if (economy.mode !== "campaign") {
      this.powerState = null;
      return null;
    }
    const have = teamPower();
    const need = recommendedPower();
    const state = have >= need ? "good" : have >= need * BALANCE.power.warn ? "close" : "hard";
    this.powerState = state;
    return state;
  }
  // ---------- Grandes anúncios (chefe, mundo novo, perfeito) ----------
  showBigBanner(title, sub, color = 15251530, { y = L6.arenaY + L6.arenaH * 0.42, hold = 1500 } = {}) {
    const hex2 = "#" + color.toString(16).padStart(6, "0");
    const c = this.add.container(0, y).setDepth(210);
    const band3 = this.add.rectangle(W32 / 2, 0, W32, 150, 919318, 0.88);
    const lineT = this.add.rectangle(W32 / 2, -75, W32, 6, color);
    const lineB = this.add.rectangle(W32 / 2, 75, W32, 6, color);
    const t = txt(this, W32 / 2, sub ? -16 : 0, title, 58, hex2, true).setOrigin(0.5).setStroke("#0e0716", 10);
    fit(t, W32 - 60);
    const parts = [band3, lineT, lineB, t];
    if (sub) parts.push(fit(txt(this, W32 / 2, 40, sub, 24, TXT.main, true).setOrigin(0.5), W32 - 80));
    c.add(parts);
    band3.scaleY = 0;
    lineT.scaleX = 0;
    lineB.scaleX = 0;
    t.x = -W32 / 2;
    this.tweens.add({ targets: band3, scaleY: 1, duration: 180, ease: "Quad.easeOut" });
    this.tweens.add({ targets: [lineT, lineB], scaleX: 1, duration: 260, ease: "Quad.easeOut" });
    this.tweens.add({ targets: t, x: W32 / 2, duration: 320, delay: 80, ease: "Back.easeOut" });
    const sparks = this.add.particles(0, 0, "spark", {
      speed: { min: 120, max: 360 },
      lifespan: 800,
      scale: { start: 3, end: 0 },
      gravityY: 260,
      emitting: false,
      tint: [color, 16777215]
    }).setDepth(211);
    this.time.delayedCall(260, () => {
      sparks.explode(18, W32 / 2 - 200, y);
      sparks.explode(18, W32 / 2 + 200, y);
    });
    this.tweens.add({
      targets: c,
      alpha: 0,
      delay: hold,
      duration: 320,
      onComplete: () => {
        c.destroy();
        this.time.delayedCall(900, () => sparks.destroy());
      }
    });
    return c;
  }
  onWorldChanged(w) {
    const first = (economy.progress[economy.difficulty]?.[w] ?? 0) === 0;
    if (!first) {
      this.toast.show(STR.worldEntered(WORLDS[w].name), 2e3);
      return;
    }
    Sfx.play("fanfare");
    this.showBigBanner(STR.worldIntro(WORLDS[w].name), STR.worldIntroSub(w + 1), WORLDS[w].mineral.color, { hold: 2200 });
  }
  // Zona nova dentro do mesmo mundo: faixa menor com o nome da zona.
  onZoneChanged(w, z) {
    const name = ZONES[w]?.[z]?.name;
    if (!name) return;
    Sfx.play("reward");
    this.showBigBanner(name.toUpperCase(), STR.zoneIntroSub(WORLDS[w].name, z + 1, BALANCE.stage.zonesPerWorld), WORLDS[w].mineral.color, { hold: 1800 });
  }
  onProgress(done, total) {
    this.progressFill.scaleX = total > 0 ? done / total : 0;
  }
  onStageStart() {
    this.refreshOre();
    this.refreshBossHold();
    const world = WORLDS[economy.world]?.name ?? "";
    const spw = BALANCE.stage.stagesPerWorld;
    let zone = STR.stageZone(world, ZONES[economy.world]?.[economy.arenaZone]?.name);
    let label = STR.stageNum(economy.stage, spw);
    if (economy.mode === "endless") {
      zone = STR.abyssName;
      label = STR.abyssLabel(economy.endlessDepth).split("\xB7").pop().trim();
    }
    if (economy.mode === "colossus") {
      zone = STR.colossusZone;
      label = COLOSSI[economy.colossusVariant()].name;
    }
    fit(this.zoneText.setText(zone), 200);
    fit(this.stageText.setText(label), economy.mode === "campaign" ? 150 : 225);
    this.updateTeamLabel();
    this.banner.setVisible(false);
    const campaign = economy.mode === "campaign";
    if (this.battle.boss && campaign) {
      this.time.delayedCall(250, () => {
        Sfx.play("boss");
        this.battle.cameras.main.shake(450, 6e-3);
        this.showBigBanner(STR.bossIntro, STR.bossIntroSub(WORLDS[economy.world]?.name ?? ""), 14170714, { hold: 1700 });
      });
    }
    const key = `${economy.difficulty}-${economy.world}-${economy.stage}`;
    if (campaign && this.updatePowerInfo() === "hard" && this.warnedStage !== key) {
      this.warnedStage = key;
      this.time.delayedCall(this.battle.boss ? 2400 : 400, () => this.toast.show(STR.hardStage, 2600));
    }
  }
  onStageClear({
    gold,
    crystals,
    cages,
    keys,
    chest,
    sealed,
    essence,
    newRecord,
    unlockedWorld,
    unlockedDifficulty,
    stars,
    starsGained,
    milestones,
    exSealed,
    mythShards
  }) {
    if (exSealed) this.time.delayedCall(2600, () => this.toast.show(STR.exSealedGot, 2800));
    if (mythShards) this.time.delayedCall(exSealed ? 5600 : 1800, () => this.toast.show(STR.mythGot(mythShards), 2600));
    this.bannerGold.setText(STR.goldGained(fmt(gold)));
    const showStars = !!stars;
    this.bannerStars.forEach((img, i) => {
      img.setVisible(showStars).setTexture(i < (stars || 0) ? "star" : "star_empty").setScale(6);
      if (showStars && i < stars) {
        img.setScale(0);
        this.tweens.add({ targets: img, scale: 6, duration: 220, delay: 200 + i * 160, ease: "Back.easeOut" });
      }
    });
    if (starsGained) this.time.delayedCall(700, () => this.toast.show(STR.starsNew(starsGained), 1200));
    const cmd = economy.starSlotNext();
    if (starsGained && cmd?.ready && cmd.have - starsGained < cmd.target) {
      this.time.delayedCall(2e3, () => {
        this.toast.show(STR.cmdReady, 2800);
        this.updateTrophyDot();
      });
    }
    if (milestones) this.time.delayedCall(1200, () => this.toast.show(STR.starMilestone(BALANCE.stage.starMilestones[0]), 2600));
    fit(this.bannerExtra.setText(STR.stageExtras(crystals, cages, keys, chest, sealed, essence)), 500);
    if (newRecord) this.toast.show(STR.abyssNewRecord, 1400);
    if (unlockedDifficulty !== null && unlockedDifficulty !== void 0) {
      this.toast.show(STR.difficultyUnlocked(DIFFICULTIES[unlockedDifficulty], WORLDS[economy.world].name), 2600);
    } else if (unlockedWorld !== null && unlockedWorld !== void 0) {
      this.toast.show(STR.worldUnlocked(WORLDS[unlockedWorld].name), 2600);
    }
    this.banner.setVisible(true).setScale(0.6).setAlpha(0);
    this.tweens.add({ targets: this.banner, scale: 1, alpha: 1, duration: 260, ease: "Back.easeOut" });
    this.tweens.add({ targets: this.banner, alpha: 0, delay: 1500, duration: 300 });
    if (stars === 3) {
      this.time.delayedCall(720, () => {
        Sfx.play("perfect");
        const t = txt(this, W32 / 2, L6.arenaY + L6.arenaH / 2 - 190, STR.perfect, 54, TXT.gold, true).setOrigin(0.5).setStroke("#12081c", 10).setDepth(55).setScale(0).setAngle(-6);
        this.tweens.add({ targets: t, scale: 1, duration: 260, ease: "Back.easeOut" });
        this.tweens.add({ targets: t, y: t.y - 30, alpha: 0, delay: 1100, duration: 400, onComplete: () => t.destroy() });
        const p = this.add.particles(0, 0, "spark", {
          speed: { min: 160, max: 440 },
          lifespan: 1e3,
          scale: { start: 3.5, end: 0 },
          gravityY: 380,
          tint: [15251530, 16773544, 16777215],
          emitting: false
        }).setDepth(56);
        p.explode(40, W32 / 2, t.y);
        this.time.delayedCall(1300, () => p.destroy());
      });
    }
  }
};
function formatDuration(secs) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor(secs % 3600 / 60);
  if (h > 0) return m ? `${h} h ${m} min` : `${h} h`;
  if (m > 0) return `${m} min`;
  return `${Math.floor(secs)} s`;
}

// src/systems/OfflineProgress.js
function applyOfflineGains(seconds) {
  const O = BALANCE.offline;
  if (!(seconds >= O.minSeconds)) return null;
  const capHours = O.capHours + premiumOfflineHours();
  const secs = Math.min(seconds, capHours * 3600);
  const gold = Math.floor(economy.goldRate * secs * O.efficiency);
  const minerals = Math.floor(secs / 3600 * O.mineralsPerHour);
  if (gold > 0) economy.addGold(gold);
  if (minerals > 0) economy.addMineral(economy.world, minerals);
  const bonus = comebackBonus(seconds);
  if (bonus.crystals) economy.addCrystals(bonus.crystals);
  if (bonus.cages) economy.addCages(bonus.cages);
  if (bonus.keys) economy.addKeys(bonus.keys);
  const result = { seconds, cappedSeconds: secs, capped: seconds > secs, capHours, gold, minerals, world: economy.world, bonus };
  economy.pendingOffline = result;
  return result;
}
function comebackBonus(seconds) {
  const C = BALANCE.comeback;
  const hours = Math.min(C.maxHours, seconds / 3600);
  if (hours < C.minHours) return { crystals: 0, cages: 0, keys: 0, hours };
  return {
    hours,
    crystals: Math.min(C.crystalsMax, Math.floor(hours * C.crystalsPerHour)),
    cages: C.cageAt.filter((h) => hours >= h).length,
    keys: hours >= C.keyAt ? 1 : 0
  };
}

// src/ui/Download.js
var ART9 = "bomba-rural-arte";
var META = "__lista_baixada";
var PARALLEL = 6;
var CSS2 = `
#dl{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(ellipse at 50% 30%,#3a1d63 0%,#1a0d2e 55%,#0e0716 100%);
  font-family:'Imperial Sans',system-ui,sans-serif;color:#f4ead8}
#dl *{box-sizing:border-box}
#dl .card{width:min(92vw,440px);padding:28px 24px 22px;border-radius:18px;text-align:center;
  background:linear-gradient(180deg,#2c1650,#1d0e36);border:2px solid #c9a24a;
  box-shadow:0 0 0 4px #1a0d2e,0 0 0 6px #5a3408,0 18px 50px rgba(0,0,0,.6)}
#dl h1{margin:0 0 6px;font:34px 'Imperial Title',serif;color:#ffd86a;letter-spacing:2px;text-shadow:0 3px 0 #5a2a00}
#dl .what{font-size:18px;font-weight:600;margin:10px 0 14px}
#dl .bar{height:22px;border-radius:11px;background:#0c0614;border:2px solid #6a4a18;overflow:hidden;position:relative}
#dl .fill{height:100%;width:0;background:linear-gradient(180deg,#ffe58a,#e0a62a);box-shadow:inset 0 -3px 0 rgba(0,0,0,.2);
  transition:width .25s}
#dl .num{margin-top:8px;font-size:15px;color:#ffd86a}
#dl small{display:block;margin-top:14px;color:#c8b8e8;font-size:13px;line-height:1.4}
#dl button{margin-top:16px;width:100%;padding:12px;border-radius:12px;border:1px solid #6a4a9a;background:#241040;
  color:#f4ead8;font-family:inherit;font-weight:600;font-size:15px;cursor:pointer}
`;
var mb = (b) => (b / 1e6).toFixed(b >= 1e7 ? 0 : 1).replace(".", ",");
async function readMeta(cache, base) {
  try {
    const r = await cache.match(new URL(META, base).href);
    return r ? await r.json() : { v: null, files: {} };
  } catch (e) {
    return { v: null, files: {} };
  }
}
function writeMeta(cache, base, meta) {
  return cache.put(new URL(META, base).href, new Response(JSON.stringify(meta), { headers: { "content-type": "application/json" } })).catch(() => {
  });
}
function overlay(update, totalBytes) {
  const style = document.createElement("style");
  style.textContent = CSS2;
  const el = document.createElement("div");
  el.id = "dl";
  el.innerHTML = `
    <div class="card">
      <h1>Bomba Rural</h1>
      <div class="what">${update ? "Atualizando a arte do jogo\u2026" : "Baixando o jogo\u2026"}</div>
      <div class="bar"><div class="fill"></div></div>
      <div class="num">0%</div>
      <small>${update ? "S\xF3 o que mudou nesta vers\xE3o." : `S\xF3 na primeira vez (${mb(totalBytes)} MB; se puder, use Wi-Fi). Depois o jogo abre na hora.`}</small>
      <button type="button">Jogar agora (baixa aos poucos)</button>
    </div>`;
  document.head.appendChild(style);
  document.body.appendChild(el);
  return {
    el,
    set(done, total) {
      const p = total ? Math.min(100, Math.floor(done / total * 100)) : 100;
      el.querySelector(".fill").style.width = `${p}%`;
      el.querySelector(".num").textContent = `${p}% \xB7 ${mb(done)} de ${mb(total)} MB`;
    },
    close() {
      el.remove();
      style.remove();
    }
  };
}
async function ensureDownloaded() {
  if (!("caches" in window) || !("serviceWorker" in navigator) || !window.isSecureContext) return;
  const base = new URL("./", document.baseURI).href;
  try {
    await navigator.serviceWorker.register("sw.js");
  } catch (e) {
    return;
  }
  let list;
  try {
    const r = await fetch("assets/lista.json", { cache: "no-store" });
    if (!r.ok) return;
    list = await r.json();
  } catch (e) {
    return;
  }
  let cache;
  try {
    cache = await caches.open(ART9);
  } catch (e) {
    return;
  }
  const meta = await readMeta(cache, base);
  if (meta.v === list.v) {
    await swReady();
    return;
  }
  const want = new Map(list.files.map(([p, , h]) => [p, h]));
  for (const p of Object.keys(meta.files)) {
    if (!want.has(p)) {
      cache.delete(new URL(p, base).href).catch(() => {
      });
      delete meta.files[p];
    }
  }
  const need = list.files.filter(([p, , h]) => meta.files[p] !== h);
  if (!need.length) {
    meta.v = list.v;
    await writeMeta(cache, base, meta);
    await swReady();
    return;
  }
  try {
    navigator.storage?.persist?.();
  } catch (e) {
  }
  const total = need.reduce((s, f) => s + f[1], 0);
  const ui = overlay(meta.v !== null && Object.keys(meta.files).length > 0, total);
  let done = 0;
  let failed = 0;
  let saveTimer = null;
  const saveSoon = () => {
    if (!saveTimer) saveTimer = setTimeout(() => {
      saveTimer = null;
      writeMeta(cache, base, meta);
    }, 1500);
  };
  ui.set(0, total);
  const queue2 = [...need];
  const one = async ([p, size, h]) => {
    for (let tryN = 0; tryN < 2; tryN++) {
      try {
        const r = await fetch(`${p}?v=${h}`, { cache: "no-cache" });
        if (!r.ok) throw new Error(r.status);
        await cache.put(new URL(p, base).href, r);
        meta.files[p] = h;
        saveSoon();
        done += size;
        ui.set(done, total);
        return;
      } catch (e) {
      }
    }
    failed += 1;
    done += size;
    ui.set(done, total);
  };
  const worker = async () => {
    while (queue2.length) await one(queue2.shift());
  };
  const all = Promise.all(Array.from({ length: PARALLEL }, worker)).then(async () => {
    if (!failed) meta.v = list.v;
    clearTimeout(saveTimer);
    await writeMeta(cache, base, meta);
  });
  const skip = new Promise((resolve) => ui.el.querySelector("button").addEventListener("click", resolve, { once: true }));
  await Promise.race([all, skip]);
  ui.close();
  await swReady();
}
function swReady() {
  if (navigator.serviceWorker.controller) return Promise.resolve();
  return Promise.race([
    new Promise((resolve) => navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true })),
    new Promise((resolve) => setTimeout(resolve, 2e3))
  ]);
}

// src/main.js
var TEST_MODE_KEY = "bomba-rural-modo";
var testBoss = null;
try {
  const v = localStorage.getItem(TEST_MODE_KEY);
  if (v === "chefe") testBoss = { w: 0, s: 24 };
  else if (v) testBoss = JSON.parse(v);
} catch (e) {
  testBoss = null;
}
var BASE_KEY = BALANCE.save.key;
if (testBoss) {
  BALANCE.save.key = BALANCE.save.testKey;
  window.__SKIP_INTRO = 1;
  window.__TEST_BOSS = 1;
}
var RESUME_KEY = "bomba-rural-retomar";
var resume = null;
try {
  const r = JSON.parse(sessionStorage.getItem(RESUME_KEY) || "null");
  if (r && Date.now() - (r.at || 0) < 30 * 6e4) resume = r;
  sessionStorage.removeItem(RESUME_KEY);
} catch (e) {
  resume = null;
}
if (resume || document.wasDiscarded) window.__SKIP_INTRO = 1;
async function waitForFonts() {
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('normal 20px "Imperial Sans"'),
        document.fonts.load('bold 20px "Imperial Sans"'),
        document.fonts.load('normal 20px "Imperial Title"')
      ]),
      new Promise((resolve) => setTimeout(resolve, 1200))
    ]);
  } catch (e) {
  }
}
async function accountStep() {
  const loading = document.getElementById("loading");
  if (loading) loading.textContent = "Conectando\u2026";
  let user2 = await Cloud.session();
  let guest = false;
  try {
    guest = localStorage.getItem(GUEST_KEY) === "1";
  } catch (e) {
  }
  if (!user2 && !guest && !testBoss) {
    loading?.remove();
    const r = await showAuthGate();
    user2 = r === "user" ? Cloud.user : null;
  }
  if (!user2 || testBoss) return;
  const guestKey = BASE_KEY;
  const userKey = `${guestKey}:${user2.id}`;
  try {
    const [, cloud] = await Promise.race([
      Promise.all([Cloud.ensureProfile(), Cloud.loadSave()]),
      new Promise((_, rej) => setTimeout(() => rej(new Error("lento")), 4e3))
    ]);
    const localRaw = localStorage.getItem(userKey);
    const localAt = localRaw ? JSON.parse(localRaw).savedAt || 0 : 0;
    if (cloud?.data && (cloud.client_saved_at || 0) > localAt) {
      localStorage.setItem(userKey, JSON.stringify(cloud.data));
    } else if (!cloud && !localRaw) {
      const guestRaw = localStorage.getItem(guestKey);
      if (guestRaw) localStorage.setItem(userKey, guestRaw);
    }
  } catch (e) {
  }
  BALANCE.save.key = userKey;
}
Promise.all([waitForFonts(), accountStep()]).then(() => ensureDownloaded().catch(() => {
})).then(() => {
  document.getElementById("loading")?.remove();
  if (SaveSystem.load(economy) && SaveSystem.lastSavedAt) {
    const away = (Date.now() - SaveSystem.lastSavedAt) / 1e3;
    applyOfflineRecovery(away);
    applyOfflineGains(away);
  }
  const quietTest = () => {
    Object.keys(TAB_UNLOCK).forEach(markTabSeen);
    for (let t = 1; t < BALANCE.teams.count; t++) if (!economy.teamsSeen.includes(t)) economy.teamsSeen.push(t);
    economy.login.last = todayKey();
  };
  if (testBoss) quietTest();
  economy.ensureSeason();
  ensurePass();
  SaveSystem.start(economy);
  if (!testBoss) {
    setInterval(() => {
      if (document.visibilityState === "visible") economy.stats.playSec = (economy.stats.playSec || 0) + 10;
    }, 1e4);
  }
  if (Cloud.online && !testBoss) {
    const stats = () => {
      const st = economy.stats;
      return {
        stages: economy.progress.reduce((t, d) => t + d.reduce((a, b) => a + (b || 0), 0), 0),
        power: (() => {
          try {
            return Math.max(0, Math.round(teamPower() || 0));
          } catch (e) {
            return 0;
          }
        })(),
        play: Math.floor(st.playSec || 0),
        abyss: Math.floor(st.endlessBest || 0),
        heroLvl: economy.heroes.reduce((m, h) => Math.max(m, h.level || 0), 0),
        colWeek: Math.floor(st.colossusWeek || 0),
        colDmg: Math.floor(st.colossusWeekBest || 0),
        stars: Object.values(economy.stars || {}).reduce((a, b) => a + (b || 0), 0),
        showcase: buildShowcase(),
        premiumUntil: Math.floor(economy.premium?.until || 0),
        eliteSeason: economy.pass?.elite ? economy.pass.key || 0 : 0
      };
    };
    SaveSystem.onSaved = (data) => Cloud.queue(data, stats());
    const now = () => {
      SaveSystem.save(economy);
      Cloud.flush();
    };
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") now();
    });
    window.addEventListener("pagehide", now);
    SaveSystem.save(economy);
  }
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: "game",
    width: BALANCE.screen.width * RES,
    height: BALANCE.screen.height * RES,
    backgroundColor: "#0e0716",
    pixelArt: true,
    roundPixels: true,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [BootScene, PreloadScene, BattleScene, UIScene]
  });
  game.events.once("ready", () => {
    if (game.canvas) game.canvas.style.imageRendering = "auto";
    game.canvas?.addEventListener("webglcontextlost", () => {
      SaveSystem.save(economy);
    }, false);
  });
  const markResume = () => {
    try {
      const tab = game.scene.getScene("UI")?.activeTab || "battle";
      sessionStorage.setItem(RESUME_KEY, JSON.stringify({ at: Date.now(), tab }));
    } catch (e) {
    }
  };
  let reloading = false;
  const reloadLost = () => {
    if (reloading) return;
    reloading = true;
    try {
      SaveSystem.save(economy);
    } catch (e) {
    }
    markResume();
    setTimeout(() => location.reload(), 150);
  };
  window.__onCanvasLost = () => {
    if (document.visibilityState === "visible") setTimeout(reloadLost, 400);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") markResume();
    else if (window.__canvasLost) reloadLost();
    else {
      try {
        sessionStorage.removeItem(RESUME_KEY);
      } catch (e) {
      }
    }
  });
  window.addEventListener("pagehide", markResume);
  if (resume?.tab && resume.tab !== "battle" && !testBoss) {
    const reopen = (tries = 0) => {
      const ui = game.scene.getScene("UI");
      if (!ui?.toast || !game.scene.isActive("UI")) {
        if (tries < 40) setTimeout(() => reopen(tries + 1), 400);
        return;
      }
      try {
        ui.showTab(resume.tab);
      } catch (e) {
      }
    };
    setTimeout(reopen, 1200);
  }
  if (testBoss) {
    const go = () => {
      const bt = game.scene.getScene("Battle");
      const ui = game.scene.getScene("UI");
      if (!bt?.grid || !ui?.toast || !game.scene.isActive("UI")) {
        setTimeout(go, 400);
        return;
      }
      const w = Math.max(0, Math.min(WORLDS.length - 1, testBoss.w | 0));
      const s = Math.max(1, Math.min(economy.spw, testBoss.s | 0));
      for (let i = 0; i < w; i++) economy.progress[0][i] = Math.max(economy.progress[0][i] || 0, economy.spw);
      economy.progress[0][w] = Math.max(economy.progress[0][w] || 0, s - 1);
      quietTest();
      bt.goToStage(0, w, s);
      ui.refreshTabLocks?.();
      ui.toast.show(STR.testOn(WORLDS[w].name, s), 5e3);
    };
    setTimeout(go, 1500);
  }
  window.BombaRural = { game, economy };
});
export {
  TEST_MODE_KEY
};
