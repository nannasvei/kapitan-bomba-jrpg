FACE_ALIAS.push(["torpeda", "torpeda_k", "akt3"]);

Object.assign(SPR, {
  torpeda_k: [
    "....aaaaaa......",
    "...aaaaaaaa.....",
    "..aaffffffaa....",
    "..afkffkfffa....",
    "..afffffffffkk..",
    "..aaffffffffk...",
    "..a.kaaaak......",
    "....kfffk.......",
    "..kcccccccck....",
    ".kccckeekccck...",
    ".kcccckkcccck...",
    ".kccccccccccck..",
    ".kckbbwbbbbkck..",
    "..k.kcck.kcck...",
    "....kcck.kcck...",
    "....kkkk.kkkk..."
  ],
  tubylec: [
    "....kkkkkk......",
    "...kPPPPPPk.....",
    "..kPkPPkPPkk....",
    "..kPlkPlkPlk....",
    "..kPkPPkPPkk....",
    "..kPPPPPPPPPkk..",
    "...kPPkkkPPk....",
    "....kPPPPPk.....",
    "...kTTTTTTTk....",
    "..kTTwTTTwTTk...",
    "..kTTTTTTTTTk...",
    "...kTTTTTTTk....",
    "...kbbbbbbbk....",
    "....kPk..kPk....",
    "....kPk..kPk....",
    "...kkk....kkk..."
  ],
  fiutt: [
    ".....kkkkk......",
    "....khhhhhk.....",
    "...kfffffffk....",
    "...kfkqfkqfk....",
    "...kfffffffffk..",
    "...kTTTTTTTk....",
    "...kTTTkTTTk....",
    "...kTTTTTTTk....",
    "....kTTTTTk.....",
    "...kwwwwwwwk....",
    "..kwwwwrwwwwk...",
    "..kwwwwwwwwwk...",
    "...kwwwwwwwk....",
    "....knnk.knnk...",
    "....knnk.knnk...",
    "....kkkk.kkkk..."
  ],
  predator: [
    "....kkkkkk......",
    "...kUUUUUUk.....",
    "..kUkkUUkkUk....",
    "..kUkekkekUk....",
    "..kUUUUUUUUk....",
    "..kUkUUUUkUkk...",
    "...kmkkkkmk.....",
    "....kUUUUk......",
    "...kCCCCCCk.....",
    "..kUCyCCyCUk....",
    "..kUCCCCCCUk....",
    "...kCCCCCCk.....",
    "...kbbbbbbk.....",
    "....kUk.kUk.....",
    "....kUk.kUk.....",
    "...kkk...kkk...."
  ]
});

Object.assign(TILES, {
  n: { draw(c, px, py, tx, ty) { TILES._.draw(c, px, py, tx, ty); c.strokeStyle = "rgba(230,230,230,.6)"; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 16, py + 16); c.moveTo(px + 16, py); c.lineTo(px, py + 16); c.moveTo(px + 8, py); c.lineTo(px + 8, py + 16); c.stroke(); c.beginPath(); c.arc(px + 8, py + 8, 4, 0, 7); c.stroke(); } },
  C: { solid: true, draw(c, px, py, tx, ty) { brickWall(c, px, py, "#b02828", "#701818", tx, ty); if ((tx + ty) % 3 === 0) { c.fillStyle = "#ffd23f"; c.fillRect(px + 5, py + 4, 6, 7); c.fillStyle = "#e33"; c.fillRect(px + 6, py + 5, 4, 5); } } },
  V: { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#b02828"; c.fillRect(px, py, 16, 16); c.fillStyle = "#3a1a0a"; c.fillRect(px + 3, py + 2, 10, 14); c.fillStyle = "#ffd23f"; c.fillRect(px + 2, py, 12, 2); } },
  O: { draw(c, px, py, tx, ty) { TILES.g.draw(c, px, py, tx, ty); c.strokeStyle = "#8a5a2b"; c.lineWidth = 1; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(px + 2 + i * 2, py + 3); c.lineTo(px + 14 - i, py + 13); c.stroke(); } c.fillStyle = "#e8d890"; speck(c, px, py, 5, "#e8d890", tx, ty, 91); } },
  d: { draw(c, px, py, tx, ty) { c.fillStyle = "#b8452a"; c.fillRect(px, py, 16, 16); speck(c, px, py, 6, "#9a3420", tx, ty, 93); speck(c, px, py, 3, "#d8653a", tx, ty, 94); } },
  E: { solid: true, draw(c, px, py, tx, ty) { TILES.d.draw(c, px, py, tx, ty); c.fillStyle = "#4a1810"; c.beginPath(); const w = 3 + Math.floor(rnd(tx, ty) * 3); c.moveTo(px + 8 - w, py + 16); c.lineTo(px + 7 + Math.floor(rnd(tx, ty, 3) * 3), py); c.lineTo(px + 8 + w, py + 16); c.fill(); c.fillStyle = "#6a2818"; c.fillRect(px + 7, py + 5, 1, 10); } },
  A: { draw(c, px, py, tx, ty) { TILES.d.draw(c, px, py, tx, ty); c.fillStyle = "#e080c0"; c.fillRect(px + 6, py + 5, 4, 9); c.beginPath(); c.ellipse(px + 8, py + 5, 3, 3, 0, 0, 7); c.fill(); c.fillStyle = "#3a8a3a"; c.fillRect(px + 3, py + 11, 3, 2); c.fillRect(px + 10, py + 10, 3, 2); } }
});

Object.assign(SPEAKERS, {
  piosenka: { name: "♪ Nocny Kochanek" },
  krzys: { name: "Krzyś (czarna skrzynka)" },
  gawel: { name: "Gaweł (czarna skrzynka)" },
  fiutt: { name: "Docent Teofil Fiutt", face: "fiutt" },
  miki: { name: "Miki", face: "tubylec" },
  remas: { name: "Remas", face: "tubylec" },
  barman: { name: "Barman Bao-Bong" },
  tubylec: { name: "Tubylec z pałką", face: "tubylec" },
  predator: { name: "Predator Władzio", face: "predator" },
  konajacy: { name: "Konający tubylec", face: "tubylec" },
  kosmitaDroga: { name: "Kosmita w drodze" },
  sramSen: { name: "Janusz (we śnie)", face: "sram" }
});

HEROES.torpeda = {
  name: "Chorąży J.J. Torpeda", short: "Torpeda", sprite: "torpeda_k",
  hp: 64, wk: 22, atk: 13, def: 8, spd: 10,
  grow: { hp: 9, wk: 3, atk: 2.2, def: 1.4, spd: 1 },
  skills: [["laser", 1], ["noz", 1], ["zakaz", 1], ["bezzab", 1]]
};

Object.assign(SKILLS, {
  laser: { name: "Laser z kapsuły", cost: 7, target: "allFoes", power: 0.9, desc: "Czerwony promień z Batmobilu. Po wszystkich." },
  noz: { name: "Nóż (prawdziwe zdjęcie)", cost: 5, target: "foe", power: 1.7, desc: "Bagnet z drewnianą rękojeścią. Wklejony z fotografii." },
  zakaz: { name: "Zakaz wjazdu", cost: 3, target: "self", taunt: 3, buff: { def: 1.5, turns: 3 }, desc: "Pokazuje tatuaż. Wrogowie walą tylko w niego." },
  bezzab: { name: "Bez zabezpieczenia", cost: 9, target: "foe", power: 2.3, crit: 0.25, desc: "Walczy jak na mężczyznę przystało." },
  zadla: { name: "Żądła pająka", cost: 0, target: "foe", special: "zadla", desc: "„To żądła czy fiuty?” Wbić mu jego własne." },
  glaz: { name: "Głaz", cost: 0, target: "foe", special: "glaz", voice: "0873", desc: "Torpeda. Wypierdalaj." }
});

Object.assign(ITEMS, {
  magazynek: { name: "Magazynek", icon: "🔋", price: 35, wk: 25, desc: "+25 Wkurwu. W pająka poszło prawie wszystko." },
  flaki: { name: "Flaczki z Bao-Bong", icon: "🍲", price: 50, heal: 130, desc: "+130 HP. To białe to nie kluski, tylko żołądek." }
});

Object.assign(ENEMIES, {
  graniczny: {
    name: "Strażnik graniczny", img: "s28_granica", emoji: "🛂", hp: 110, atk: 30, def: 18, spd: 11, exp: 40, gold: 30,
    moves: [{ n: "wali pałką", p: 1.1 }, { n: "żąda dokumentów", p: 0, txt: "żąda dowodu, prawa jazdy i polisy HZU." }],
    info: "„Ausweis Kontrole”. Prawo jazdy wbite i wypite go nie przekona."
  },
  pajak: {
    name: "Wielki pająk z Khutasa", img: "s29_pajak", emoji: "🕷️", boss: true, hp: 999, atk: 30, def: 20, spd: 10, exp: 0, gold: 0, dmgMul: 0.15,
    moves: [{ n: "pluje jadem", p: 0.6, all: true }, { n: "dziabie żądłem", p: 1.2 }],
    info: "Kule nic mu nie robią, a wręcz przeciwnie: tylko go wkurwiają. Granat też."
  },
  pajak2: {
    name: "Wkurwiony pająk", img: "s29_zadla", emoji: "🕷️", boss: true, hp: 380, atk: 30, def: 20, spd: 10, exp: 220, gold: 0, dmgMul: 0.15,
    moves: [{ n: "pluje jadem", p: 0.6, all: true }, { n: "dziabie żądłem", p: 1.2 }],
    info: "Kule dalej nic. Ale te żądła… albo fiuty… dałoby się je wyrwać."
  },
  kula: {
    name: "Owłosiona kula z nóżkami", img: "s29_futryna", emoji: "🟤", hp: 95, atk: 28, def: 15, spd: 14, exp: 36, gold: 18,
    moves: [{ n: "turla się po nogach", p: 1 }, { n: "drapie się", p: 0, txt: "drapie się nóżką. Długo." }],
    info: "Owłosiona, kulista, z nóżkami. Na Khutasie to normalne."
  },
  pajaczek: {
    name: "Młody pająk", img: "s29_pajak", emoji: "🕷️", hp: 120, atk: 32, def: 18, spd: 12, exp: 45, gold: 20,
    moves: [{ n: "gryzie", p: 1.1 }, { n: "snuje pajęczynę", p: 0, txt: "snuje pajęczynę na paletach." }],
    info: "Syn tego wielkiego. Jeszcze się nie wkurwia."
  },
  tubylec: {
    name: "Tubylec z pałką", img: "s34_predator", emoji: "👁️", hp: 140, atk: 31, def: 18, spd: 10, exp: 50, gold: 25,
    moves: [{ n: "wali pałką", p: 1.1 }, { n: "słyszy strzały", p: 0, txt: "mówi, że słyszał strzały." }],
    info: "Trójoki tubylec Khutasa. Jeszcze Khutas nie zginęła."
  },
  predator: {
    name: "Predator Władzio", img: "s34_predator", emoji: "👽", boss: true, hp: 380, atk: 36, def: 20, spd: 11, exp: 160, gold: 120,
    moves: [{ n: "pizd laserem", p: 1.3 }, { n: "strzela laserem po wszystkich", p: 0.8, all: true }, { n: "trze oczy", p: 0, txt: "trze oczy. Nowe szkła kontaktowe rozjebane." }],
    info: "Psiarskim nie ufa, załatwia po swojemu. Szkła kontaktowe świeżo rozjebane."
  },
  roslina: {
    name: "Roślina z Khutasa", img: "s36_rosliny", emoji: "🌵", hp: 140, atk: 30, def: 20, spd: 8, exp: 48, gold: 20,
    moves: [{ n: "smaga pędem", p: 1.1 }, { n: "kwitnie", p: 0, txt: "kwitnie. Lepiej nie patrzeć, co jej rośnie." }],
    info: "Rośliny mówią, że Fiutta tu jednak coś kręci."
  },
  dildodikus: {
    name: "Dildodikus", img: "s36_dildodikus", emoji: "🦖", boss: true, hp: 1000, atk: 33, def: 22, spd: 9, exp: 400, gold: 200,
    moves: [{ n: "kłapie paszczą", p: 1.3 }, { n: "macha ogonem", p: 0.8, all: true }, { n: "węszy za padliną", p: 0, txt: "węszy za padliną." }],
    info: "Żywi się padliną. Bomba mówi, że dinozaurów nie ma. Ten ma na ten temat inne zdanie."
  },
  torpedaBoss: {
    name: "Torpeda (zdrajca)", img: "s37_kurz", emoji: "🪖", boss: true, hp: 950, atk: 34, def: 22, spd: 11, exp: 0, gold: 0,
    moves: [{ n: "strzela z karabinu", p: 1.2 }, { n: "dusi", p: 1.4 }, { n: "tnie nożem", p: 1.1 }],
    info: "Ryżemu nie wolno ufać. Od początku."
  }
});

function lakaGrid() {
  const rows = [
    "PPPPPPPPPPPPPPPPPPPPPPPPPPPPPP",
    "PgCCCCCggggGGgggggggPgggggggPP",
    "PgCCCCCgggggggPggggggPggggggPP",
    "PgCCVCCgggGGgggggggggPggggggPP",
    "PggggggggggggggggggggPggggggPP",
    "PgggGGggggPgggggGGgggPggggggPP",
    "PggggggggggggggggggggPggggggPP",
    "PgPggggggGGgggggggggPPggggggPP",
    "PgggGGgggggggggPgggggPggggggPP",
    "PggggggggggggggggggggPggggggPP",
    "PgggggggPggggGGggggggPggggggPP",
    "PPPPPPPPPPPPPPPPPPPPPPPPPPPPPP"
  ];
  return rows.map((r, y) => r.slice(0, 21) + (y === 6 ? "O" : "P") + r.slice(22));
}

Object.assign(MAPS, {
  wrak: {
    name: "Wrak FIUTT LAB", music: "dungeon", pad: "#",
    grid: [
      "########################",
      "#kkkkk##########HHHHHHH#",
      "#eeee_#########_b______#",
      "#_____#########________#",
      "#__e__#########________#",
      "###_############___#####",
      "#______n_______________#",
      "#_____________n________#",
      "#####_#########_########",
      "#__n_____#nnn#______n__#",
      "#_______k#___#_________#",
      "#________#___#______n__#",
      "#________#_________#__X#",
      "########################"
    ],
    enc: { rate: 0.07, tiles: "_n", groups: [["kula"], ["kula", "kula"], ["pajaczek"], ["pajaczek", "kula"]], when: "wrakEnc" },
    npcs: [
      { id: "skrzyniaW1", x: 1, y: 9, sprite: "skrzynia", talk: "chest", chest: { id: "wrak1", items: { magazynek: 2 } } },
      { id: "skrzyniaW2", x: 11, y: 10, sprite: "skrzynia", talk: "chest", chest: { id: "wrak2", items: { mleczko: 2, browar: 1 }, gold: 60 } },
      { id: "skrzyniaW3", x: 21, y: 2, sprite: "skrzynia", talk: "chest", chest: { id: "wrak3", items: { magazynek: 2, granat: 1 } } }
    ],
    objects: [{ x: 3, y: 1, run: "czarnaSkrzynka" }, { x: 2, y: 1, run: "czarnaSkrzynka" }, { x: 4, y: 1, run: "czarnaSkrzynka" }, { x: 16, y: 2, run: "dziennik" }],
    exits: [{ x: 22, y: 12, run: "wyjscieWrak" }],
    zones: [
      { x1: 1, y1: 2, x2: 5, y2: 4, run: "kokpitWrak", when: "notKokpitWrak" },
      { x1: 1, y1: 6, x2: 22, y2: 7, run: "korytarzWrak", when: "notKorytarzWrak" }
    ]
  },
  laka: {
    name: "Łąka na Khutasie", music: "jungle", pad: "P",
    grid: lakaGrid(),
    enc: { rate: 0.06, tiles: "gG", groups: [["kula"], ["tubylec"], ["kula", "tubylec"]], when: "lakaEnc" },
    npcs: [{ id: "skrzyniaL", x: 1, y: 10, sprite: "skrzynia", talk: "chest", chest: { id: "laka1", items: { flaki: 1, magazynek: 1 }, gold: 40 } }],
    objects: [{ x: 4, y: 3, run: "baoBong" }],
    zones: [{ x1: 21, y1: 6, x2: 21, y2: 6, run: "pulapka", when: "notPulapka" }]
  },
  czerwona: {
    name: "Czerwona pustynia Khutasa", music: "wasteland", pad: "E",
    grid: [
      "EEEEEEEEEEEEEEEEEEEEEEEEEE",
      "EddddAdddddEEdddddAddddddE",
      "EddAddddddddEdddddddddAddE",
      "EdddddddAdddddddEddddddddE",
      "EddEddddddddddddddddAddddE",
      "EdddddAdddddddddddddddEddE",
      "EddddddddddddAdddddddddddE",
      "EddAddddddddddddddddAdddEE",
      "EdddddddEdddddddAdddddddEE",
      "EddddAddddddddddddddddddEE",
      "EEEEEEEEEEEEEEEEEEEEEEEEEE"
    ],
    enc: { rate: 0.06, tiles: "d", groups: [["roslina"], ["roslina", "kula"]], when: "czerwonaEnc" },
    npcs: [],
    zones: [{ x1: 13, y1: 1, x2: 13, y2: 9, run: "fiutt", when: "notFiutt" }]
  }
});

Object.assign(COND, {
  wrakEnc: () => true,
  lakaEnc: g => !g.flag("pulapka"),
  czerwonaEnc: g => !g.flag("fiutt"),
  notKokpitWrak: g => !g.flag("kokpitWrak"),
  notKorytarzWrak: g => !g.flag("korytarzWrak"),
  notPulapka: g => !g.flag("pulapka"),
  notFiutt: g => !g.flag("fiutt")
});

const PAJAK2_HOOKS = {
  async onStart(b) { b.addSkill("bomba", "zadla"); b.render(); await b.g.toast("🕷️ Bomba może wyrwać pająkowi żądła."); },
  async special(b, actor, skill, target) {
    if (skill.special !== "zadla") return false;
    b.shake();
    await b.damage(target, Math.min(target.hp, Math.ceil(target.maxHp * 0.4)), { label: "🕷️ ŻĄDŁO", crit: true });
    return true;
  }
};

const DILDO_HOOKS = {
  async afterAction(b) {
    const foe = b.foes[0], bomba = b.hero("bomba");
    if (b.state.swallowed || foe.hp <= 0 || foe.hp > foe.maxHp * 0.5 || !bomba) return;
    b.state.swallowed = true;
    b.state.t = 0;
    await b.g.say("bomba", "Ja… dinozaur!", "0827");
    await b.g.say("fiutt", "Nie zatrzymuj się, głupcze, imitujesz padlinę!", "0828");
    b.setImg("s36_paszcza");
    b.shake();
    bomba.gone = true;
    await b.g.say("torpeda", "O kurcaki, zeżarł go!", "0829");
    await b.g.say("torpeda", "Wziął go do pyska całego!", "0830");
    await b.g.say("fiutt", "Mmm. Wziąć całego do pyska.", "0831");
    await b.g.toast("🦖 Bomba w środku. Wytrzymajcie dwie rundy.");
    b.render();
  },
  async onRoundEnd(b) {
    if (!b.state.swallowed || b.state.done) return;
    b.state.t++;
    const foe = b.foes[0], bomba = b.hero("bomba");
    if (b.state.t === 1) {
      await b.g.say("torpeda", "Lewarek w scyzoryku, sprytne!", "0833");
      return;
    }
    b.state.done = true;
    await b.g.say("bomba", "Wybacz, dinozaurku.", "0834");
    await b.g.say("bomba", "Na glebę! Zaraz pierdolnie!", "0835");
    SFX.boom();
    bomba.gone = false;
    bomba.hp = Math.max(1, bomba.hp);
    b.setImg("s36_dildodikus");
    await b.damage(foe, foe.hp, { label: "💣 BOMBA ZEGAROWA", crit: true });
  }
};

const TORPEDA_HOOKS = {
  async onStart(b) {
    await b.g.say("torpeda", "O ty kuźwo!", "0865");
  },
  async afterAction(b) {
    const foe = b.foes[0];
    if (foe.hp <= 0) return;
    if (!b.state.speech && foe.hp <= foe.maxHp * 0.7) {
      b.state.speech = true;
      await b.g.say("torpeda", "Nie rozumiesz, idioto, że rasa ludzka jest skazana na zagładę?", "0866");
      await b.g.say("torpeda", "Co ci da jedna gówniana planetka?", "0867");
      await b.g.say("torpeda", "Byle podpity kosmita z dwururką nuklearną zniszczy ją w 5 minut dla jajec.", "0868");
      await b.g.say("torpeda", "Trzeba dbać tylko o siebie.", "0869");
      await b.g.say("torpeda", "Dzięki temu kamyczkowi będę żył w luksusie do końca życia.", "0870");
    }
    if (!b.state.sebek && foe.hp <= foe.maxHp * 0.4) {
      b.state.sebek = true;
      const pies = b.hero("pies");
      b.setImg("s37_sebek");
      await b.g.n("Sebek wgryza się Torpedzie w szyję.");
      await b.g.say("torpeda", "Puszczaj, kundlu!", "0871");
      SFX.crit();
      if (pies) { pies.hp = 0; pies.gone = true; }
      await b.g.say("bomba", "Seba, NIEEEEE!", "0872");
      b.setImg("s37_kurz");
      b.addSkill("bomba", "glaz");
      await b.g.toast("🪨 Bomba podnosi głaz.");
      b.render();
    }
  },
  async special(b, actor, skill, target) {
    if (skill.special !== "glaz") return false;
    await b.g.say("bomba", "Torpeda.", "0873");
    await b.g.say("bomba", "Wypierdalaj.", "0874");
    b.shake();
    await b.damage(target, target.hp, { label: "🪨 GŁAZ", crit: true });
    return true;
  }
};

Object.assign(STORY, {
  async akt3(g) {
    g.set("akt3");
    ST.party = ["bomba", "pies"];
    for (const id of ["pies", "torpeda"]) {
      if (!ST.heroes[id]) ST.heroes[id] = { lvl: 1, exp: 0, hp: 1, wk: 1 };
      ST.heroes[id].lvl = Math.max(ST.heroes[id].lvl, ST.heroes.bomba.lvl);
      ST.heroes[id].exp = Math.max(ST.heroes[id].exp, ST.heroes.bomba.exp);
    }
    g.heal();
    ST.mode = "cut";
    g.music(null);
    await g.pic("s28_skuter");
    await g.say("piosenka", "♪ Skuter w dieslu bez przeglądu, silnik 1.3 ♪", "0538");
    await g.say("piosenka", "♪ Pod kurek zalany olejem rzepakowym. ♪", "0539");
    await g.pic("s28_dowod");
    await g.say("piosenka", "♪ Za sterami na siodełku bez litery A ♪", "0540");
    await g.say("piosenka", "♪ W prawo jazdy wbitej i wypity. ♪", "0541");
    await g.pic("s28_hzu");
    await g.say("piosenka", "♪ Nie muszę chyba dodawać, że nie ma ubezpieczenia, ♪", "0542");
    await g.say("piosenka", "♪ ale to oczywiste i nie mówię tu o AC. ♪", "0543");
    await g.pic("s28_wokalista");
    await g.say("piosenka", "♪ Z piramidy król podbił galaktykę Kurwix, ♪", "0546");
    await g.say("piosenka", "♪ rdestem obsiał cały świat. ♪", "0547");
    await g.say("piosenka", "♪ Jedyna nadzieja na Khutasie jest, ♪", "0548");
    await g.say("piosenka", "♪ nawet nie wiadomo, czy minerał tam jest. ♪", "0549");
    await g.pic("s28_mapa");
    await g.say("piosenka", "♪ Choć lecę sam jak fiut kastrata, bo nie liczy się pies. ♪", "0550");
    await g.pic("s28_granica");
    await g.n("Granica. Szlaban, budka i tabliczka „Ausweis Kontrole”.");
    await g.battle(["graniczny", "graniczny"], { noFlee: true });
    await g.n("Bomba przeskakuje szlaban i podpala strażników dyszami skutera.");
    await g.pic("s28_skuter");
    await g.say("piosenka", "♪ Co byś teraz zrobił, Seba, tępy chuju ♪", "0553");
    await g.say("piosenka", "♪ Co byś mi doradził, Janusz, tępy chuju ♪", "0554");
    await g.say("piosenka", "♪ Dalej, dalej po minerał Fiutta, ♪", "0556");
    await g.say("piosenka", "♪ to przygody czas (to przygody czas). ♪", "0557");
    await g.say("piosenka", "♪ Dalej, dalej. Minerał Fiutta ♪", "0558");
    await g.say("piosenka", "♪ uratuje nas. ♪", "0559");
    await g.pic("s29_tablica");
    await g.say("bomba", "Galaktyka Khutas.", "0560");
    await g.say("bomba", "Kurwa, źle skręciłem za galaktyką Guwbu i trafiłem na Seszele.", "0561");
    await g.say("bomba", "A nie, „K” nieme.", "0562");
    await g.say("bomba", "Khutas.", "0563");
    await g.say("bomba", "Dobrze.", "0564");
    await g.say("bomba", "Kurwa, mapa jakby ją Łęcina rysował.", "0565");
    await g.say("bomba", "Widocznie sonda zarejestrowała tylko jedną planetę, a potem się zepsuła.", "0566");
    await g.say("bomba", "Może i masz rację.", "0570");
    await g.say("bomba", "Sondę mogło coś zeżreć.", "0571");
    await g.say("bomba", "Jest tylko jeden sposób, żeby się przekonać.", "0572");
    await g.pic("s29_futryna");
    await g.say("bomba", "Tu kończy się mapa.", "0576");
    await g.say("bomba", "Weź się w garść, tępy chuju.", "0577");
    await g.say("bomba", "Nie ma powodów, żeby się bać.", "0578");
    await g.say("bomba", "Co jest, kurwa mać? Futryna w kosmosie?", "0579");
    await g.say("bomba", "Ale jaja!", "0580");
    await g.pic("s29_pajak");
    await g.say("bomba", "O kurwa, jaki wielki pająk!", "0581");
    await g.pic(null);
    await g.battle(["pajak"], { noFlee: true, noLose: true, maxRounds: 3, music: "boss", scriptedText: "Pająk pluje jadem. Skuter się zapala…" });
    await g.pic("s29_pajak");
    await g.say("bomba", "Kule nic mu nie robią, a wręcz przeciwnie, tylko go wkurwiają!", "0582");
    await g.say("bomba", "Spróbuję pierdolnąć granatem, a ty, Seba, szykuj już dynamit!", "0583");
    await g.say("bomba", "Zapałki mam w kieszeni.", "0584");
    await g.say("bomba", "Schlapał się jadem!", "0585");
    await g.say("bomba", "Jak myślisz, Seba, to żądła czy fiuty?", "0586");
    await g.say("bomba", "Albo dobra, chuj z botaniką, odwrót!", "0587");
    await g.say("bomba", "Kurwa, musimy lądować! Rzepak się tli, zaraz wybuchnie!", "0588");
    await g.pic("s29_sen");
    await g.n("Skuter spada na planetę. Bomba traci przytomność.");
    await g.say("sramSen", "Panie kapitanie, panie kapitanie, proszę wstawać.", "0589");
    await g.say("sramSen", "Mam ważne pytanie.", "0590");
    await g.say("sramSen", "Taka sytuacja.", "0591");
    await g.say("sramSen", "Proszę sobie wyobrazić, że budzi się pan w łóżku z mężczyzną i musi pan wziąć w dupę.", "0592");
    await g.say("bomba", "Zaraz, dlaczego muszę wziąć w dupę?", "0593");
    await g.say("sramSen", "Nie wiem, dobrze płacą.", "0594");
    await g.say("bomba", "Kurwa mać!", "0595");
    await g.n("Budzi go Sebek, liżąc po twarzy. Nad nimi znowu pająk.");
    g.heal();
    await g.pic("s29_zadla");
    await g.n("Bomba łapie go za żądła.");
    await g.pic(null);
    await g.battle(["pajak2"], { noFlee: true, music: "boss", hooks: PAJAK2_HOOKS });
    await g.pic("s29_zadla");
    await g.say("bomba", "Tępy chuj.", "0596");
    await g.say("bomba", "Wygląda na to, że utknęliśmy tu na dobre.", "0597");
    await g.say("bomba", "Seba, już ci mówiłem, nie mam aparatu w komórce.", "0598");
    await g.pic("s30_wrak");
    await g.say("bomba", "O chuj!", "0599");
    await g.n("W deszczu stoi wrak statku z napisem FIUTT LAB.");
    await g.pic(null);
    await g.go("wrak", 21, 11, "left");
    await g.say("bomba", "Seba, ostrożnie, to może być pułapka!", "0600");
    await g.toast("🔦 Wrak FIUTT LAB. Kokpit na północnym zachodzie, gabinet na północnym wschodzie.");
  },

  async kokpitWrak(g) {
    g.set("kokpitWrak");
    await g.pic("s30_szkielet");
    await g.say("bomba", "Wszyscy nie żyją, ale nie widać śladów walki.", "0601");
    await g.say("bomba", "Co to?", "0602");
    await g.say("bomba", "Lisiura po ścieżce z gówna.", "0603");
    await g.say("bomba", "Domyślam się, co tu się stało.", "0604");
    await g.say("bomba", "Zobaczymy, czy czarna skrzynka to potwierdzi.", "0605");
    await g.pic(null);
  },

  async czarnaSkrzynka(g) {
    if (g.flag("skrzynka")) { await g.n("Czarna skrzynka. Wszystko już powiedziała."); return; }
    g.set("skrzynka");
    await g.pic("s30_skrzynka");
    await g.say("krzys", "To jeszcze raz!", "0606");
    await g.say("gawel", "Nie, nie, Krzyś, przestań polewać, bo się stary skapnie, ląduj.", "0607");
    await g.say("krzys", "Co się skapnie? Zresztą…", "0608");
    await g.say("krzys", "Co to jest pół litra na dwóch chłopa?", "0609");
    await g.say("gawel", "Nazwij mnie pizdą, ale za tą kolejkę podziękuję.", "0610");
    await g.say("krzys", "Kurwa, to jak? Sam będę pił?", "0611");
    await g.say("krzys", "No nie mam wyjścia.", "0612");
    await g.say("krzys", "Koniec!", "0613");
    await g.say("krzys", "To co?", "0614");
    await g.say("krzys", "Po ścieżce na zgodę?", "0615");
    await g.say("gawel", "No nareszcie! Myślałem, że nigdy nie zaproponujesz.", "0616");
    await g.say("krzys", "Potrzymaj ster.", "0617");
    await g.say("gawel", "No co ty, Krzysiek, ja nie mam prawo jazdy na dostawczaka.", "0618");
    await g.say("krzys", "Przecież nie każę ci pilotować, tylko potrzymać.", "0619");
    await g.say("krzys", "Kurwa, Gaweł, co ty robisz!", "0620");
    await g.pic(null);
    await g.say("bomba", "Nie myliłem się.", "0621");
    await g.say("bomba", "Dobre, Seba, rozejrzyjmy się po statku.", "0622");
  },

  async korytarzWrak(g) {
    g.set("korytarzWrak");
    await g.say("bomba", "O grześć, ale rozjebany.", "0623");
    await g.say("bomba", "Jak Klaudia po weekendzie.", "0624");
    await g.say("bomba", "Tym złomem stąd nie odlecimy.", "0625");
    await g.say("bomba", "Tępy chuju, nie szukamy ucieczki, tylko amunicji.", "0626");
    await g.say("bomba", "W tego jebanego pająka wypierdoliłem prawie wszystkie magazynki.", "0627");
    await g.toast("🔋 Magazynki odnawiają Wkurw. Szukaj ich w skrzyniach.");
  },

  async dziennik(g) {
    if (g.flag("mapa")) { await g.n("Dziennik docenta. Ostatnia strona: mapa z krzyżykiem w górach."); return; }
    g.set("mapa");
    await g.pic("s31_gabinet");
    await g.say("bomba", "Gabinet docenta Fiutta.", "0629");
    await g.say("bomba", "Ciekawe, czy poza tym naukowym mambo-dżambo jest tu coś, co pomoże nam znaleźć minerał?", "0630");
    await g.pic("s31_ksiazki");
    await g.say("bomba", "Dziennik docenta.", "0631");
    await g.pic("s31_koldra");
    await g.say("fiutt", "Trzydziesty drugi wrzesień, dzień po katastrofie transportowca.", "0632");
    await g.say("fiutt", "Nikt nie przeżył kraksy podczas lądowania.", "0633");
    await g.say("fiutt", "Oprócz mnie oczywiście, uratował mnie popęd.", "0634");
    await g.say("fiutt", "Trzepałem się pod kołdrą, pierze Skurvola zamortyzowało uderzenie.", "0635");
    await g.say("fiutt", "Według obliczeń jesteśmy w galaktyce Khutas.", "0636");
    await g.say("fiutt", "Mmm, Khutas.", "0637");
    await g.say("fiutt", "Ale to brzmi.", "0638");
    await g.say("fiutt", "Poczekaj, pamiętniczku, muszę śmignąć kapucyna.", "0639");
    await g.pic("s31_bulaj");
    await g.say("fiutt", "Trzydziesty trzeci września.", "0643");
    await g.say("fiutt", "Nie wiem, ile dni minęło od katastrofy transportowca.", "0644");
    await g.say("fiutt", "Powoli tracę rachubę czasu.", "0645");
    await g.say("fiutt", "Powinienem pochować towarzyszy, ale na razie nie mam na to czasu.", "0646");
    await g.say("fiutt", "Przyznam ci się do czegoś, pamiętniczku.", "0647");
    await g.say("fiutt", "Jednemu zajebałem portfel, ale nie powiem któremu, żebyś nie miał na mnie haka.", "0648");
    await g.say("fiutt", "Nie mogę stąd wyjść.", "0651");
    await g.say("fiutt", "Na zewnątrz jest zbyt niebezpiecznie.", "0652");
    await g.say("fiutt", "Postaram się jak najlepiej wykorzystać ten czas.", "0655");
    await g.say("fiutt", "Ostatnie pomieszczenie zaliczone.", "0656");
    await g.say("fiutt", "Robiłem to już w tylu miejscach, że aktorzy porno mogą mi pozazdrościć.", "0657");
    await g.say("fiutt", "Szyb wentylacyjny, szambo, zsyp na kartofle, ubikacja, pomieszczenie gospodarcze, a na koniec najlepsze: ubikacja.", "0658");
    await g.pic("s31_woda");
    await g.say("fiutt", "Ale wszystko, co dobre, musi się kiedyś skończyć.", "0662");
    await g.say("fiutt", "Skręciłem ptakowi kark.", "0663");
    await g.say("fiutt", "Teraz, gdy staje, ból jest nie do wytrzymania.", "0664");
    await g.say("fiutt", "Muszę uważać, żeby się nie podniecać.", "0665");
    await g.say("fiutt", "Mmm, woda utleniona.", "0666");
    await g.pic("s31_plecak");
    await g.say("fiutt", "Nie mogę dłużej tu zostać.", "0667");
    await g.say("fiutt", "Wszystko mnie tu kręci.", "0668");
    await g.say("fiutt", "Dlatego postanowiłem opuścić statek.", "0670");
    await g.say("fiutt", "Nawet gdybym miał skończyć w paszczy jakiegoś potwora.", "0671");
    await g.say("fiutt", "Mmm, skończyć w paszczy.", "0672");
    await g.say("fiutt", "Żegnaj, pamiętniczku.", "0673");
    await g.pic("s31_gabinet");
    await g.say("bomba", "Na tym kończy się dzienniczek Fiutta.", "0674");
    await g.say("bomba", "Ani słowa o minerale.", "0675");
    await g.say("bomba", "Seba, nie liż tego! Nie wiadomo, co to jest.", "0676");
    await g.say("bomba", "Dobra, nic tu po nas.", "0677");
    await g.pic("s32_mapa");
    await g.say("bomba", "Czekaj, Seba.", "0678");
    await g.n("Dziennik upada i otwiera się na ostatniej stronie: mapa. Od wraku przerywana linia do krzyżyka w górach.");
    await g.say("bomba", "Nie ma pewności na 100%, czy to sprawdzimy, czy to jest to, ale na 100% to może być to, co sprawdzimy.", "0679");
    await g.say("bomba", "Za mną.", "0680");
    await g.pic(null);
    await g.toast("🗺️ Wyjście z wraku w południowo-wschodnim rogu.");
  },

  async wyjscieWrak(g) {
    if (!g.flag("mapa")) {
      await g.say("bomba", "Bez amunicji i bez planu nigdzie nie idę. Gabinet docenta jest na północnym wschodzie.");
      g.bump();
      return;
    }
    await g.go("laka", 2, 9, "right");
    if (!g.flag("laka")) {
      g.set("laka");
      await g.n("Łąka. Według mapy Fiutta droga w góry prowadzi przez przesmyk na wschodzie. Po drodze bar Bao-Bong.");
    }
  },

  async baoBong(g) {
    await g.pic("s33_bao_bong");
    await g.say("barman", "Ziemniaczana uczta!", "0716");
    await g.pic(null);
    await g.shop(["flaki", "magazynek", "mleczko", "browar", "granat", "syrop"], "barman", "🥢 Bar Bao-Bong", "Przy stolikach Predator i kosmita z puree.");
  },

  async pulapka(g) {
    g.set("pulapka");
    await g.pic("s33_pulapka");
    await g.n("Tymczasem kawałek wcześniej…");
    await g.say("miki", "Ale zajebiście przykryte.", "0681");
    await g.say("miki", "Nie idzie wykryć, że to pułapka.", "0682");
    await g.say("remas", "I to niby normalne, że na środku łąki jest nagle kółko z patyków?", "0683");
    await g.say("remas", "Od razu widać, że ktoś tutaj majstrował.", "0684");
    await g.say("remas", "Nic tu nie wpadnie.", "0686");
    await g.say("miki", "Dobra, jeszcze tylko posypać prosem na przynętę.", "0694");
    await g.say("remas", "Kto je proso?", "0696");
    await g.say("miki", "No świnia.", "0697");
    await g.say("remas", "A widziałeś kiedyś świnię?", "0698");
    await g.say("miki", "W książeczce dla dzieci!", "0699");
    await g.say("remas", "No właśnie, kurwa twoja mać!", "0700");
    await g.say("remas", "W książeczkach dla dzieci są bzdury.", "0701");
    await g.say("remas", "Widziałeś kiedyś słonko z buzią i chujem?", "0703");
    await g.say("remas", "Świnie nie istnieją!", "0704");
    await g.say("remas", "Jadę na chińskie.", "0706");
    await g.pic("s33_klatka");
    await g.n("Trzask patyków. Bomba i Sebek lądują w dole, a potem w klatce.");
    await g.say("miki", "Remas! Remas! Chodź na chwilę na dwór.", "0717");
    await g.say("miki", "Zesrasz się z zazdrości.", "0718");
    await g.say("remas", "Miki.", "0724");
    await g.say("remas", "Zwracam honor.", "0725");
    await g.say("remas", "Chociaż nie jestem pewien, czy to są świnie.", "0726");
    await g.say("miki", "Świnie, świnie.", "0727");
    await g.say("miki", "Żebyś widział, jak ta większa proso wpierdalała.", "0728");
    await g.say("miki", "To jak? Wpierdalamy je?", "0729");
    await g.say("remas", "No nie wiem, nie wiem, dopiero co zjadłem flaki…", "0730");
    await g.say("remas", "oczywiście, że wpierdalamy!", "0731");
    await g.say("bomba", "Wpierdalać to sobie możecie słoik w dupę, jak ten pan z filmiku, co mi go Seba puszczał.", "0732");
    await g.say("miki", "Jeb laserkiem w pistolet na postrach.", "0733");
    await g.n("Laser rozwala Bombie karabin.");
    await g.say("miki", "Zoba, jaka pyskata świnia!", "0734");
    await g.say("miki", "Remas, usmaż ją laserem, bo mnie już oczy pieką.", "0735");
    await g.say("remas", "A mnie to co, nie będą piekły?", "0736");
    await g.say("remas", "Jak przymknę jedno oko, to mi wypali dziurę w powiece.", "0740");
    await g.say("miki", "Łakomstwo wygrało z powieką.", "0741");
    await g.say("miki", "Ej, Remas, ale spróbowałeś.", "0742");
    await g.say("miki", "Co zrobiłaś, świnio, Remasowi?", "0743");
    await g.n("Czerwony promień przecina Mikiego na pół. Ląduje czarny pojazd, wysiada postać w pelerynie.");
    await g.pic("s33_batman");
    await g.say("bomba", "Seba, nie wierzę.", "0744");
    await g.say("bomba", "Uratował nas Batman.", "0745");
    await g.pic("s34_torpeda");
    await g.say("torpeda", "Bomba, cwelu manuelu, nie poznajesz mnie?", "0746");
    await g.say("torpeda", "To ja, JJ!", "0747");
    await g.say("torpeda", "JJ Torpeda.", "0748");
    await g.say("bomba", "Kurwa, nie wiem, co gorsze, Batman czy pedał?", "0749");
    await g.say("bomba", "Z dwojga złego chyba pedał.", "0750");
    await g.say("torpeda", "Podziękujesz mi później, spróbuję otworzyć klatkę wytrychem, zanim…", "0751");
    await g.pic("s34_predator");
    await g.say("tubylec", "A nie mówiłem, że słyszałem strzały?", "0752");
    await g.say("predator", "Ja pierdolę, dzwonię po policję.", "0753");
    await g.say("predator", "O nie.", "0754");
    await g.say("predator", "Ja psiarskim nie ufam, załatwię to po swojemu.", "0755");
    await g.say("predator", "E, ty, ciabaty!", "0756");
    await g.say("torpeda", "Słucham?", "0757");
    await g.say("predator", "Wypierdalaj.", "0758");
    await g.say("tubylec", "Władzio, daj spokój.", "0759");
    await g.say("bomba", "Teraz!", "0760");
    await g.say("predator", "No i kuhwa, nowe szkła kontaktowe rozjebane.", "0761");
    await g.say("predator", "Czekajcie, kuhwy, teraz was załatwię na cacy!", "0762");
    await g.say("predator", "Chuj, że szczypie!", "0763");
    await g.say("predator", "Pizd laserem!", "0764");
    await g.n("Laser Predatora rozwala klatkę. Bomba i Sebek są wolni.");
    await g.say("bomba", "Torpeda! Daj mi zapasowy karabin.", "0765");
    await g.say("torpeda", "Chwila, chwila, chwila, a magiczne słowo?", "0766");
    await g.say("bomba", "Kurwa!", "0767");
    await g.pic(null);
    ST.heroes.torpeda.lvl = Math.max(ST.heroes.torpeda.lvl, ST.heroes.bomba.lvl);
    ST.heroes.torpeda.exp = Math.max(ST.heroes.torpeda.exp, ST.heroes.bomba.exp);
    ST.party = ["bomba", "pies", "torpeda"];
    g.heal();
    await g.n("🪖 Torpeda dołącza do drużyny. Tymczasowo. Oby.");
    await g.battle(["tubylec", "predator", "tubylec"], { noFlee: true, music: "boss" });
    await g.pic("s34_skala");
    await g.say("bomba", "Tępe chuje.", "0768");
    await g.say("konajacy", "Jeszcze Khutas nie zginęła.", "0769");
    await g.say("bomba", "Tępe chuje.", "0770");
    await g.say("bomba", "A nie, to już mówiłem.", "0771");
    await g.pic("s34_torpeda");
    await g.say("torpeda", "No ładnie, ładnie.", "0772");
    await g.say("torpeda", "A teraz czekam na przysłowiowe „dzięks”.", "0773");
    await g.say("bomba", "Najpierw powiedz, co robi na tobie mundur Analbisa?", "0774");
    await g.say("bomba", "I co ty robisz na tym wypizdowie?", "0775");
    await g.say("torpeda", "Też szukam minerału, a mundur?", "0776");
    await g.say("torpeda", "Tytus, nie miałem wyjścia.", "0777");
    await g.say("torpeda", "W niewoli u Onanhutepa masz tylko dwie możliwości: albo budujesz piramidy, albo siejesz rdest.", "0778");
    await g.say("torpeda", "Zostając kapo, czy, jak wymawiają Analbisi, kuto, miałem większe możliwości ucieczki.", "0779");
    await g.say("torpeda", "Poza tym nie jesteś lepszy.", "0780");
    await g.say("torpeda", "Sam pracujesz dla grubasa kosmitów.", "0781");
    await g.say("bomba", "Niech będzie, obsrany gównem fiutku.", "0782");
    await g.say("bomba", "Razem mamy większe szanse, a stawka jest wysoka.", "0783");
    await g.say("bomba", "Za mną!", "0784");
    await g.pic("s35_mapa");
    await g.say("bomba", "Sułtan Kosmitów nie pierniczy się z nagrodą za ten minerał.", "0785");
    await g.say("bomba", "Suwerenna planeta dla ludzi.", "0786");
    await g.say("torpeda", "Fiu, fiu, to jest coś.", "0787");
    await g.say("torpeda", "Ciekawe, po co mu ten fiuci kryształ?", "0788");
    await g.say("bomba", "Mówi ci coś hasło Kilobot?", "0789");
    await g.say("torpeda", "Ta.", "0790");
    await g.say("torpeda", "Nie gadaj, że Sułtan ma Kilobota?!", "0791");
    await g.say("torpeda", "Skąd on wziął minerał Fiutta?", "0792");
    await g.say("torpeda", "Yyy… aha!", "0793");
    await g.say("bomba", "Dokładnie!", "0794");
    await g.say("kosmitaDroga", "Nie ruszać się, flety w beretach!", "0795");
    await g.say("kosmitaDroga", "A nie, w liczbie mnogiej to nie ma sensu, bo się nie rymuje.", "0796");
    await g.say("kosmitaDroga", "Flecie w berecie to jest beka, ale tak…", "0797");
    await g.say("kosmitaDroga", "No dobra.", "0798");
    await g.say("kosmitaDroga", "Nie ruszać się, skurwysyny, bo ta proca zaraz wystrzeli żwirem!", "0799");
    await g.pic(null);
    await g.go("czerwona", 2, 5, "right");
    await g.say("bomba", "Jesteśmy na miejscu.", "0800");
    await g.say("bomba", "Czego Fiutt szukał na tym zadupiu?", "0801");
    await g.say("torpeda", "Tego, czego i my. Chujowej Skały.", "0802");
    await g.say("bomba", "Mam nadzieję.", "0803");
    await g.toast("⛰️ Krzyżyk z mapy jest na środku pustyni.");
  },

  async fiutt(g) {
    g.set("fiutt");
    await g.pic("s36_rosliny");
    await g.say("bomba", "W pamiętniku nie było ani słowa o minerale, za to sporo o śmiganiu kapucyna.", "0804");
    await g.say("bomba", "Może po prostu to jest jedyne miejsce, w którym nic go nie kręci?", "0805");
    await g.say("torpeda", "No nie wiem, Tito.", "0806");
    await g.say("torpeda", "Spójrz na tamte rośliny.", "0807");
    await g.n("Z ciemności dobiega jęk. Bomba i Torpeda strzelają na oślep.");
    await g.say("torpeda", "Tito, co to jest?!", "0808");
    await g.pic("s36_fiutt");
    await g.say("fiutt", "Skurwysyny, przestańcie strzelać!", "0809");
    await g.say("fiutt", "Zmiłujcie się, za bardzo mnie to kręci.", "0810");
    await g.say("fiutt", "O ja nieszczęśliwy.", "0811");
    await g.say("bomba", "Docent Fiutt?", "0812");
    await g.say("fiutt", "Zgadza się, docent Fiutt do usług.", "0813");
    await g.say("fiutt", "Znaczy docent do usług, bo fiucina już niesprawna.", "0814");
    await g.say("fiutt", "W czym mogę wam przeszkodzić?", "0815");
    await g.say("fiutt", "Bo pomocy ze mnie już żadnej.", "0816");
    await g.say("fiutt", "Ból jest przeokrutny, a łapy świerzbią do kindybała.", "0817");
    await g.say("fiutt", "Mmm, kindybał.", "0818");
    await g.say("fiutt", "Zaczyna puchnąć i boli!", "0819");
    await g.say("fiutt", "Szybko, docencie, myśl o czymś ohydnym!", "0820");
    await g.say("fiutt", "Dorota Weltmeister, Dorota Weltmeister, Dorota Weltmeister.", "0821");
    await g.say("fiutt", "Wiecie, ta kolubryna z reklamy jogurtu na wysranie.", "0822");
    await g.say("fiutt", "Ustało.", "0823");
    await g.say("fiutt", "To zawsze działa.", "0824");
    await g.pic("s36_dildodikus");
    await g.say("fiutt", "O nie! Dildodikus!", "0825");
    await g.say("fiutt", "Zapierdalajcie jak pojebani! Ta bestia żywi się padliną.", "0826");
    await g.pic(null);
    await g.battle(["dildodikus"], { noFlee: true, music: "boss", hooks: DILDO_HOOKS });
    await g.pic("s36_dildodikus");
    await g.say("fiutt", "Dorota Weltmeister, Dorota Weltmeister, Dorota Weltmeister.", "0836");
    await g.say("bomba", "Dobra, panie Fiutt, gdzie jest minerał?", "0837");
    await g.say("fiutt", "Minerał Fiutta, powiadasz?", "0838");
    await g.say("fiutt", "Minerał Fiutta.", "0839");
    await g.say("fiutt", "Myślałem, że przez swoją huć nigdy go nie znajdę.", "0840");
    await g.say("fiutt", "I nie myliłem się.", "0841");
    await g.say("fiutt", "Choć obliczenia wskazywały to miejsce, to, na którym teraz stoję.", "0842");
    await g.say("fiutt", "Ooo, stoję.", "0843");
    await g.say("fiutt", "Ooo, i nie tylko ja.", "0844");
    await g.say("fiutt", "Dorota Weltmeister, Dorota Weltmeister, Dorota Weltmeister.", "0845");
    await g.say("fiutt", "Gdzie jestem?", "0846");
    await g.say("bomba", "Przestań!", "0847");
    await g.say("bomba", "Miejsce, w którym stoisz?", "0848");
    await g.say("fiutt", "Przepraszam.", "0849");
    await g.pic("s36_krysztal");
    await g.n("Fiutt się odsuwa. Spod jego stóp świeci różowy kryształ.");
    await g.say("bomba", "Nie wierzę, minerał istnieje!", "0850");
    await g.say("bomba", "Kurwa mać!", "0851");
    await g.say("bomba", "Jak mawiał Kutang Pan: i dosko się czuję, i wszystko kapuję, i na lekkiej fazie wciąż trybię i jarzę.", "0852");
    await g.say("fiutt", "Ale jestem podjarany!", "0853");
    await g.say("fiutt", "Ale podjarany!", "0854");
    await g.say("fiutt", "Chwila, przyjaciele, coś dziwnego jest!", "0855");
    await g.say("fiutt", "Schlapałem się bez wzwodu.", "0856");
    await g.say("fiutt", "Nic nie bolało!", "0857");
    await g.say("fiutt", "Chociaż przyjemne też nie było.", "0858");
    await g.say("fiutt", "Jestem uzdrowiony!", "0859");
    await g.say("torpeda", "Bomba, oddaj bursztynek!", "0860");
    await g.say("fiutt", "Dorota Weltmeister, Dorota Weltmeister, Dorota Weltmeister.", "0861");
    await g.pic("s37_fiutt");
    await g.n("Torpeda strzela. Docent Fiutt pada.");
    await g.say("bomba", "Od początku wiedziałem, że ryżemu nie wolno ufać.", "0862");
    await g.say("bomba", "Łap.", "0863");
    await g.n("Bomba rzuca kryształ i skacze na Torpedę z nożem.");
    await g.say("bomba", "Od dawna chciałem to zrobić.", "0864");
    await g.pic(null);
    ST.party = ["bomba", "pies"];
    await g.battle(["torpedaBoss"], { noFlee: true, music: "boss", hooks: TORPEDA_HOOKS });
    await g.pic("s37_sebek");
    await g.n("Pies Sebek leży na piasku. Ma twarz Sebka.");
    await g.say("pies", "Ale mu pan powiedział.", "0875");
    await g.pic("s36_krysztal");
    await g.n("Bomba zabiera kryształ Fiutta.");
    await g.pic(null);
    ST.party = ["bomba"];
    g.set("koniec3");
    await g.end(3);
  }
});
