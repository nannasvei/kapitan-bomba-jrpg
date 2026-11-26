const SPEAKERS = {
  bomba: { name: "Kapitan Bomba", face: "bomba" },
  bak: { name: "Sebek Bąk", face: "bak" },
  sram: { name: "Janusz Sram", face: "sram" },
  sram_krew: { name: "Janusz Sram", face: "sram_krew" },
  admiral: { name: "Admirał Kuj", face: "admiral" },
  torpeda: { name: "Kapitan Torpeda", face: "torpeda" },
  kosmita: { name: "Gruby kosmita", face: "kosmita" },
  adrian: { name: "Adrian", face: "kosmita" },
  lektor: { name: "Lektor zwiastuna" },
  zolw: { name: "Żółw w czerwonej opasce" },
  mikolaj: { name: "Mikołaj" },
  dodupy: { name: "Dodupyzaurzyca" },
  wiktor: { name: "Wiktor", face: "archeolog" },
  radoslaw: { name: "Radosław", face: "archeolog" },
  bogus: { name: "Boguś", face: "archeolog" },
  ojciec: { name: "Ojciec Bomby" },
  malybomba: { name: "Mały Bomba" },
  ksiezyc: { name: "Księżyc" },
  juras: { name: "Juras (szpieg)", face: "szpieg" },
  szpieg: { name: "Drugi szpieg", face: "szpieg" },
  komputer: { name: "Komputer pokładowy" },
  kantyna: { name: "Pani Krysia z kantyny", face: "kantyna" },
  zolnierz: { name: "Szeregowy z dyżuru", face: "zolnierz" },
  krotkofalowka: { name: "Krótkofalówka", face: "krotkofalowka" },
  narrator: {}
};

const HEROES = {
  bomba: {
    name: "Kpt. Tytus Bomba", short: "Bomba", sprite: "bomba",
    hp: 62, wk: 20, atk: 12, def: 8, spd: 9,
    grow: { hp: 9, wk: 3, atk: 2.2, def: 1.4, spd: 1 },
    skills: [["napierdalac", 1], ["przerwac", 1], ["luneta", 3], ["tepe", 5]]
  },
  bak: {
    name: "Szer. Sebastian Bąk", short: "Bąk", sprite: "bak",
    hp: 50, wk: 24, atk: 10, def: 6, spd: 12,
    grow: { hp: 7, wk: 4, atk: 1.8, def: 1.1, spd: 1.4 },
    skills: [["lamery", 1], ["czytaj", 1], ["rajstopy", 2], ["oczy", 4]]
  },
  sram: {
    name: "Szer. Janusz Sram", short: "Sram", sprite: "sram",
    hp: 74, wk: 16, atk: 11, def: 10, spd: 6,
    grow: { hp: 10, wk: 2.5, atk: 2, def: 1.6, spd: 0.7 },
    skills: [["piwerko", 1], ["trakcja", 2], ["granat", 3], ["mina", 4]]
  }
};

const SKILLS = {
  napierdalac: { name: "Napierdalać!", cost: 7, target: "allFoes", power: 0.85, voice: "0213", desc: "Rozkaz ognia: seria we wszystkich wrogów." },
  przerwac: { name: "Przerwać ogień", cost: 3, target: "party", guard: true, voice: "0020", desc: "Drużyna kryje się: obrażenia o połowę do następnej tury Bomby." },
  luneta: { name: "Luneta", cost: 5, target: "foe", power: 2.2, crit: 0.4, desc: "Celownik snajperski. Strzał z 300 metrów (jak handjob w gumie)." },
  tepe: { name: "Tępe chuje!", cost: 6, target: "party", buff: { atk: 1.35, turns: 3 }, voice: "0017", desc: "Motywacja po bombowemu: atak drużyny +35% na 3 tury." },
  nozyk: { name: "Janusz! Nożyk!", cost: 0, target: "foe", special: "nozyk", voice: "0226", desc: "Janusz patroszył okonie. Da radę." },
  lamery: { name: "I co teraz, lamery?!", cost: 5, target: "randomFoes", hits: 3, power: 0.6, voice: "0015", desc: "Trzy strzały na oślep, z uśmiechem jak w ekstazie." },
  czytaj: { name: "Czytanie", cost: 1, target: "foe", scan: true, desc: "Bąk jako jedyny w Gwiezdnej Flocie umie czytać. Pokazuje HP i słabości." },
  rajstopy: { name: "Rajstopy", cost: 4, target: "self", buff: { def: 1.7, turns: 3 }, voice: "0204", desc: "Zawsze nosi rajstopy. Obrona +70% na 3 tury." },
  oczy: { name: "Myk na ładne oczy", cost: 6, target: "foe", charm: 0.7, voice: "0199", desc: "Działa na taksówkarzy. Może też na wroga: 2 tury bez ruchu." },
  piwerko: { name: "Rybki, piwerko", cost: 6, target: "party", healPct: 0.3, voice: "0189", desc: "Rybki, piwerko i powtórki meczy. Leczy drużynę o 30%." },
  trakcja: { name: "Kontrola trakcji", cost: 3, target: "party", buff: { spd: 1.6, turns: 3 }, voice: "0178", desc: "„A, no tak.” Szybkość drużyny +60% na 3 tury." },
  granat: { name: "Przypierdolić z granata", cost: 8, target: "allFoes", power: 1.25, voice: "0225", tag: "granat", desc: "Granat we wszystkich wrogów." },
  mina: { name: "Ponura mina", cost: 3, target: "self", taunt: 3, buff: { def: 1.3, turns: 3 }, desc: "Podkówka z ust ściąga wszystkie ciosy na Janusza." }
};

const ITEMS = {
  kajzerka: { name: "Kajzerka", icon: "🥖", price: 15, heal: 40, sugar: true, desc: "+40 HP. Białe pieczywo, zakazane dla diabetyków." },
  mleczko: { name: "Ptasie mleczko", icon: "🍫", price: 40, heal: 90, sugar: true, desc: "+90 HP. Na dokładkę." },
  syrop: { name: "Syrop z cebuli na cukrze", icon: "🧅", price: 30, wk: 15, sugar: true, desc: "+15 Wkurwu. Babcina apteczka." },
  browar: { name: "Browar", icon: "🍺", price: 60, revive: 0.5, desc: "Stawia na nogi poległego (50% HP). Waluta Kurvinoxów." },
  granat: { name: "Granat", icon: "💣", price: 35, dmgAll: 45, battle: true, tag: "granat", desc: "45 obrażeń wszystkim wrogom." },
  slepaki: { name: "Ślepaki", icon: "🔫", price: 25, stunAll: 0.5, battle: true, voice: "0255", desc: "„Może przestraszą się huku.” 50% szans, że wróg straci turę." }
};

const ENEMIES = {
  kosmita: {
    name: "Kosmita-wagarowicz", img: "s02_wagarowicze", emoji: "👽", hp: 22, atk: 8, def: 3, spd: 8, exp: 6, gold: 6,
    moves: [{ n: "rzuca kamieniem", p: 1 }, { n: "panikuje", p: 0, txt: "panikuje. Myślał, że nie trafi." }],
    info: "Wagaruje. Jak wróci przed 15, stara go zabije."
  },
  jaszczurka: {
    name: "Jaszczurka pustynna", img: "S01-S03/shot018_2", emoji: "🦎", hp: 14, atk: 7, def: 2, spd: 14, exp: 4, gold: 2,
    moves: [{ n: "gryzie w kostkę", p: 1 }, { n: "robi swoje na piasku", p: 0, txt: "robi swoje na piasku. Nic więcej." }],
    death: "zostaje rozdeptana.",
    info: "Robi swoje na piasku. Zwykle kończy rozdeptana."
  },
  torpeda: {
    name: "Kapitan Torpeda", img: "S01-S03/shot049_1", emoji: "🪖", boss: true, hp: 130, atk: 13, def: 8, spd: 10, exp: 30, gold: 0,
    moves: [{ n: "wali w dupę bez zabezpieczenia", p: 1.1 }, { n: "strzela z bliska", p: 1.2 }, { n: "pokazuje tatuaż „zakaz wjazdu”", p: 0, txt: "pokazuje tatuaż „zakaz wjazdu”. Cios w morale." }],
    info: "Zawsze wpierdoli się między wódkę a zakąskę. Na pośladku: zakaz wjazdu."
  },
  ksiezyc: {
    name: "Księżyc-diabetyk", img: "s07_ksiezyc", emoji: "🌑", boss: true, diabetic: true, hp: 260, atk: 15, def: 9, spd: 7, exp: 80, gold: 60,
    moves: [{ n: "strzela z karabinu z tłumikiem", p: 1.2 }, { n: "grozi pałką", p: 0.9 }, { n: "bredzi o skazie białkowej", p: 0, txt: "bredzi o skazie białkowej." }],
    info: "Diabetyk. Uczulony na cytrusy. Nie może białego pieczywa ani syropu z cebuli. CUKIER = WYBUCH."
  },
  bruzda: {
    name: "Bruzda w ziemi", img: "s10_dziury", emoji: "🕳️", hp: 30, atk: 10, def: 12, spd: 9, exp: 9, gold: 6, eva: 0.25,
    moves: [{ n: "ryje pod nogami", p: 1 }, { n: "zakopuje się", p: 0, txt: "zakopuje się głębiej." }],
    info: "Coś ryje pod ziemią. Janusz twierdzi, że to nie kret: kret by sobie urwał truflę nosową."
  },
  kret: {
    name: "Huczsrajajamiński kret", emoji: "🐀", hp: 40, atk: 12, def: 6, spd: 11, exp: 14, gold: 12,
    moves: [{ n: "ciach laserem", p: 1.4 }, { n: "wystawia truflę nosową", p: 0, txt: "wystawia truflę nosową w poszukiwaniu mrówek." }],
    info: "Wystawia truflę nosową w poszukiwaniu mrówek. Podrażniony łopatą: ciach laserem."
  },
  analbis: {
    name: "Analbis", img: "s11_analbis", emoji: "🪲", hp: 46, atk: 14, def: 9, spd: 9, exp: 16, gold: 9,
    moves: [{ n: "łapie za nogę", p: 1.1 }, { n: "tnie szczypcami", p: 1.3 }, { n: "lepi kulę z gówna", p: 0, txt: "lepi kulę z gówna. Po co? Nie wiadomo." }],
    info: "Wychodzi spod ziemi. Chitynowy pancerz, czerwone ślepia, fioletowe żuwaczki. Lepi bałwanki z gówna."
  },
  mucha: {
    name: "Mucha z grobowca", img: "s05_grobowiec", emoji: "🪰", hp: 18, atk: 9, def: 2, spd: 16, exp: 7, gold: 3, eva: 0.3,
    moves: [{ n: "bzyczy do ucha", p: 0.8 }, { n: "siada na kajzerce", p: 0, txt: "siada na kajzerce. Pamięta, co jadł Radosław." }],
    info: "Oblepia lampy studyjne archeologów. Wie, gdzie Radosław narobił w rogu."
  },
  potwor: {
    name: "Ośmioramienny potwór", img: "s12_potwor", emoji: "🦑", boss: true, hp: 420, atk: 18, def: 12, spd: 8, exp: 160, gold: 120,
    resist: { granat: 0.3 },
    moves: [{ n: "tnie ośmioma ramionami", p: 0.75, all: true }, { n: "miażdży pazurem", p: 1.5 }, { n: "robi kupę na posadzkę", p: 0, txt: "robi kupę na posadzkę. Patrzy wam w oczy." }],
    info: "Pancerz jak szyszka. Granaty i kule prawie nic mu nie robią. Od środka miękki: gdyby ktoś miał nożyk…"
  },
  krol: {
    name: "Analbis w złotej koronie", img: "S13-S15/shot290_1", emoji: "👑", boss: true, hp: 300, atk: 17, def: 11, spd: 9, exp: 150, gold: 100,
    moves: [{ n: "taranuje saniami", p: 1.4 }, { n: "posypuje drogę kupkami", p: 0.6, all: true }, { n: "poprawia koronę", p: 0, txt: "poprawia koronę. Rządzi, bo ma koronę." }],
    info: "Jeździ kuligiem z gówna zaprzęgniętym w Analbisów. Ma koronę, więc rządzi."
  }
};

const MAPS = {
  wydma: {
    name: "Wydma — galaktyka Kurvix", music: "field", pad: "^",
    grid: [
      "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^",
      "^^..,....~.....^^...,....~..^^",
      "^...........,.......o.......,^",
      "^..~....o.......~.........~..^",
      "^......,...^^......,.........^",
      "^.,.........^...~.......,....^",
      "^.....~...........o..........^",
      "^...,.........,..............^",
      "^.......o....................^",
      "^............~.......,.......^",
      "^..,.....,..........~........^",
      "^......^^.....,..........o...^",
      "^...~..^..........~..........^",
      "^..............,.............^",
      "^.o.....,.....~......,....~..^",
      "^.....~...........o..........^",
      "^^.....,......^^........,...^^",
      "^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^"
    ],
    enc: { rate: 0.07, groups: [["kosmita"], ["kosmita", "kosmita"], ["jaszczurka"], ["jaszczurka", "kosmita"]], when: "wydmaEnc" },
    npcs: [
      { id: "sramW", x: 3, y: 8, sprite: "sram", talk: "sramWydma" },
      { id: "bakW", x: 3, y: 10, sprite: "bak", talk: "bakWydma" },
      { id: "torpeda", x: 25, y: 9, sprite: "torpeda", talk: "torpedaWydma", when: "notTorpedaDone" },
      { id: "trup", x: 26, y: 9, sprite: "kosmita", talk: "trupKosmity", when: "lunetaDone", lying: true }
    ],
    zones: [{ x1: 18, y1: 1, x2: 18, y2: 16, run: "luneta", when: "notLunetaDone" }]
  },
  baza: {
    name: "Centrum Dowodzenia Gwiezdnej Floty", music: "base", pad: "#",
    grid: [
      "##########################",
      "#HRHWHRH#######WWWWWWWWWW#",
      "#________#######_________#",
      "#_DDDDD__#######__KKKKK__#",
      "#________#######_________#",
      "#========#######_c_c_c_c_#",
      "#________#######_________#",
      "####_###############_#####",
      "#________________________#",
      "#________________________#",
      "#________________________#",
      "#_____SSSSSSSsSSS________#",
      "#____SSSSSSSSSSSSSS______#",
      "#_____SSSSSSSSSSS________#",
      "#________________________#",
      "##########################"
    ],
    npcs: [
      { id: "admiral", x: 4, y: 2, sprite: "admiral", talk: "admiral" },
      { id: "krysia", x: 20, y: 2, sprite: "kantyna", talk: "kantyna" },
      { id: "torpedaB", x: 2, y: 9, sprite: "torpeda", talk: "torpedaBaza" },
      { id: "zolnierz1", x: 12, y: 8, sprite: "zolnierz", talk: "zolnierzHangar" },
      { id: "bakB", x: 7, y: 5, sprite: "bak", talk: "bakBaza" },
      { id: "sramB", x: 18, y: 6, sprite: "sram", talk: "sramBaza" },
      { id: "zolnierz2", x: 23, y: 10, sprite: "zolnierz", talk: "zolnierzPlotki" }
    ],
    exits: [{ x: 13, y: 11, run: "doOrla" }]
  },
  orzel: {
    name: "Orzeł 1 — w drodze na Uj-mię-to-boli", music: "ship", pad: "#",
    grid: [
      "##############",
      "#WWWWWWWWWWWW#",
      "#kkkkkkkkkkkk#",
      "#____________#",
      "#____________#",
      "#Y###__#######",
      "#b__#____#___#",
      "#________#___#",
      "#___#________#",
      "##############"
    ],
    npcs: [
      { id: "sramO", x: 6, y: 3, sprite: "sram", talk: "sramOrzel" },
      { id: "bakO", x: 9, y: 3, sprite: "bak", talk: "bakOrzel" },
      { id: "skrzyniaO", x: 12, y: 6, sprite: "skrzynia", talk: "chest", chest: { id: "orzel1", items: { granat: 1, kajzerka: 2 } } }
    ],
    objects: [
      { x: 1, y: 6, run: "prycza" },
      { x: 1, y: 5, run: "plakat" },
      { x: 3, y: 2, run: "konsola" },
      { x: 9, y: 2, run: "konsola" },
      { x: 6, y: 2, run: "konsola" }
    ]
  },
  dzungla: {
    name: "Uj-mię-to-boli — sektor S.R.O.M.", music: "jungle", pad: "P",
    grid: [
      "PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP",
      "PggGGgggppppppppppppppppppgggGGGgP",
      "PgGGggggppppppppppppppppppggGGGggP",
      "PggggPggppppppppppppppppppgggGGggP",
      "PGgggggPppppppppppppppppppPggggGGP",
      "PGGggggggppppppppppppppppggggPggGP",
      "PggggPggggpppppXppppppppgggggggggP",
      "PgGGgggggggggggqgggggggggGGggPgggP",
      "PgGGgPggggggGGgqgggPgggGGGgggggGGP",
      "PggggggPgggGGggqggggggggggPgggGGGP",
      "PGGgggggggggggg.ggggggGGgggggggggP",
      "PGGggPgggg.....~.......ggPgggGGggP",
      "Pggggggg..,.........,....ggggggggP",
      "PgPgggg....~.......~......ggGGgPgP",
      "PggGGgg.......,.............gGGggP",
      "PggGGgg..............,.....ggggggP",
      "PgggggggSSSSsSSSgggggLLLLlLLLLgggP",
      "PgPggggSSSSSSSSSSgggLLLLLLLLLLLggP",
      "PgggggggSSSSSSSSggggLLLLLLLLLLggGP",
      "PggGGgggggggggggggggggggggggggGGgP",
      "PggGGgPggggGGgggggPgggggGGgggPgggP",
      "PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP"
    ],
    enc: { rate: 0.08, tiles: "G", groups: [["kret"], ["bruzda"], ["kret", "bruzda"]], late: [["analbis"], ["analbis", "analbis"], ["analbis", "kret"]], when: "dzunglaEnc" },
    npcs: [
      { id: "bakD", x: 11, y: 15, sprite: "bak", talk: "bakDzungla", when: "notHorda" },
      { id: "sramD", x: 14, y: 15, sprite: "sram", talk: "sramDzungla", when: "notHorda" },
      { id: "szpiedzy", x: 31, y: 2, sprite: "szpieg", talk: "szpiedzy" },
      { id: "skrzyniaD", x: 2, y: 2, sprite: "skrzynia", talk: "chest", chest: { id: "dzungla1", items: { mleczko: 1, slepaki: 1 }, gold: 30 } }
    ],
    exits: [
      { x: 12, y: 16, run: "doOrlaPlaneta" },
      { x: 25, y: 16, run: "lajka" },
      { x: 15, y: 6, run: "doPiramidy" }
    ],
    zones: [
      { x1: 8, y1: 11, x2: 25, y2: 13, run: "pizga", when: "notPizga" },
      { x1: 12, y1: 7, x2: 18, y2: 10, run: "bruzdy", when: "notBruzdy" }
    ]
  },
  piramida: {
    name: "Wnętrze piramidy", music: "dungeon", pad: "w",
    grid: [
      "wwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
      "wfffffffffwwwwwwwwwwzzzzzzzzzw",
      "wffffffffftwwwwwwwwtzzzzZzzzzw",
      "wfffFffffffwwwwwwwwwzzzzzzzzzw",
      "wfffffffffwwwwwwwwwwfffzzzfffw",
      "wfffffffffwwwwwwwwwwfffffffffw",
      "wwwwwfwwwwwwwwwwwwwwwwwwffwwww",
      "wwwwwfwwwwwwwwwwwwwwwwwwffwwww",
      "wtwwwffffffffffffffffffffffwtw",
      "wwwwwfffffffFffffffffffffffwww",
      "wwwwwwwwwwwwwwffwwwwwwwwwwwwww",
      "wfffffwwwwwwwwffwwwwwwwfffffMw",
      "wfMffffffffffffffffffffffffffw",
      "wffffffwwwwwwwffwwwwwwwffMfffw",
      "wwwwwwwwwwwwwwffwwwwwwwwwwwwww",
      "wwwwwwwwwwwwBeffeBwwwwwwwwwwww",
      "wwwwwwwwwwwwfBffBfwwwwwwwwwwww",
      "wwwwwwwwwwwwwwffwwwwwwwwwwwwww",
      "wwwwwwwwwtwfffffffffwtwwwwwwww",
      "wwwwwwwwwwwfffffffffwwwwwwwwww",
      "wwwwwwwwwwwfffFffffffwwwwwwwww",
      "wwwwwwwwwwwwwwxxwwwwwwwwwwwwww"
    ],
    enc: { rate: 0.07, groups: [["mucha"], ["mucha", "mucha"], ["analbis"], ["mucha", "analbis"]], when: "piramidaEnc" },
    npcs: [
      { id: "skrzyniaP1", x: 1, y: 11, sprite: "skrzynia", talk: "chest", chest: { id: "pir1", items: { granat: 2, browar: 1 } } },
      { id: "skrzyniaP2", x: 27, y: 12, sprite: "skrzynia", talk: "chest", chest: { id: "pir2", items: { mleczko: 2, syrop: 1 }, gold: 40 } },
      { id: "skrzyniaP3", x: 8, y: 1, sprite: "skrzynia", talk: "chest", chest: { id: "pir3", items: { browar: 1, slepaki: 2 } } },
      { id: "gruz", x: 24, y: 7, tile: "o", talk: "gruz", when: "notUcieczka" },
      { id: "gruz2", x: 25, y: 7, tile: "o", talk: "gruz", when: "notUcieczka" }
    ],
    objects: [
      { x: 14, y: 21, run: "wrota" },
      { x: 15, y: 21, run: "wrota" },
      { x: 24, y: 2, run: "sarkofag" }
    ],
    zones: [
      { x1: 12, y1: 15, x2: 17, y2: 16, run: "ciala", when: "notCiala" },
      { x1: 1, y1: 5, x2: 9, y2: 5, run: "potwor", when: "notPotwor" },
      { x1: 20, y1: 5, x2: 28, y2: 5, run: "komnata", when: "notKomnata" },
      { x1: 11, y1: 19, x2: 19, y2: 20, run: "powrotDoWrot", when: "potworNieUciekli" }
    ]
  }
};
