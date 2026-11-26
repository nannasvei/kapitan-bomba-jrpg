FACE_ALIAS.push(["bomba_mad", "bomba_szpital", "szpital"], ["sram_krew", "sram", "szpital"], ["torpeda_k", "torpeda", "szpital"]);

Object.assign(SPR, {
  kilobot: [
    "..r..kkkkkk..r..",
    "..rrkSSSSSSkrr..",
    "...kSwwwwwwSk...",
    "...kSkzSSzkSk...",
    "...kSooooooSk...",
    "...kSommmmoSk...",
    "kkkkkSSSSSSkkkkk",
    "kSSkzzzzzzzzkSSk",
    "kSSkzyzzzzyzkSSk",
    "kSSkzzzeezzzkSSk",
    "kkkkzzzzzzzzkkkk",
    "....kSSkkSSk....",
    "....kSSk.kSSk...",
    "....kSSk.kSSk...",
    "...kSSSk.kSSSk..",
    "...kkkkk.kkkkk.."
  ],
  bomba_szpital: [
    "....wwwwww......",
    "...wwwwwwww.....",
    "...wwwwwwwwk....",
    "...kwwwwwwwk....",
    "...koloolook....",
    "...koooooooookk.",
    "...kooookkook...",
    "....kkOOOkk.....",
    "...koooooooook..",
    "..kooTooTooooTk.",
    "..koooTTTTooook.",
    "..kooooooooooook",
    "...kzzzzzzzzk...",
    "...kzzk.kzzk....",
    "...kook.kook....",
    "...kkkk.kkkk...."
  ],
  lekarz: [
    ".....kkkkk......",
    "....khhhhhk.....",
    "...kfffffffk....",
    "...kfqqfqqfk....",
    "...kffffffffkk..",
    "....kffkkfk.....",
    ".....kfffk......",
    "...kwwwwwwwk....",
    "..kwwwkwwwwwk...",
    "..kwwwkwwrwwk...",
    "..kwwwwwwwwwk...",
    "...kwwwwwwwk....",
    "...kwwwwwwwk....",
    "....kzzk.kzzk...",
    "....kzzk.kzzk...",
    "....kkkk.kkkk..."
  ]
});

Object.assign(TILES, {
  I: { solid: true, draw(c, px, py, tx, ty) { c.fillStyle = "#cfe3d8"; c.fillRect(px, py, 16, 16); c.fillStyle = "#a8c8b8"; c.fillRect(px, py + 10, 16, 6); c.fillStyle = "#8fb0a0"; c.fillRect(px, py + 10, 16, 1); } },
  h: { draw(c, px, py, tx, ty) { c.fillStyle = (tx + ty) % 2 ? "#e8ecef" : "#dde2e6"; c.fillRect(px, py, 16, 16); } }
});

Object.assign(SPEAKERS, {
  podporucznik: { name: "Podporucznik" },
  komputerK: { name: "Komputer Kilobota" },
  lekarz: { name: "Lekarz", face: "lekarz" },
  kilobot: { name: "Kilobot", face: "kilobot" }
});

HEROES.kilobot = {
  name: "Kilobot (pilot: Bomba)", short: "Kilobot", sprite: "kilobot",
  hp: 320, wk: 30, atk: 34, def: 24, spd: 8,
  grow: { hp: 14, wk: 3, atk: 2.4, def: 1.6, spd: 0.8 },
  skills: [["oczy_k", 1], ["piesc", 1], ["tupniecie", 1], ["dopalacz", 1], ["chlodnica", 1]]
};

Object.assign(SKILLS, {
  oczy_k: { name: "Lasery z oczu", cost: 8, target: "allFoes", power: 1.1, desc: "Oczy Sułtana na twarzy Kilobota. Pali wszystko." },
  piesc: { name: "Pięść-rakieta", cost: 6, target: "foe", power: 2.2, crit: 0.2, desc: "Pięść odlatuje i wraca. Zwykle." },
  tupniecie: { name: "Tupnięcie", cost: 5, target: "allFoes", power: 0.8, desc: "Cała armia Analbisów podskakuje." },
  chlodnica: { name: "Woda z cukrem do chłodnicy", cost: 8, target: "self", healPct: 0.35, desc: "Lekarz mówi, że stawia na nogi. Kilobota też. +35% HP." },
  dopalacz: { name: "Rdzeń Fiutta: dopalacz", cost: 10, target: "self", buff: { atk: 1.5, turns: 3 }, desc: "Tyle energii, że ja pierdolę. Atak +50% na 3 tury." }
});

Object.assign(ITEMS, {
  woda: { name: "Woda z cukrem", icon: "🥛", price: 5, heal: 999, wk: 99, desc: "Postawi na nogi. Diabetykom nie podawać." }
});

Object.assign(ENEMIES, {
  sanie2: {
    name: "Sanie z latającym zaprzęgiem", img: "s38_sanie", emoji: "🛷", boss: true, hp: 450, atk: 30, def: 22, spd: 9, exp: 300, gold: 150,
    moves: [{ n: "taranuje z powietrza", p: 1.3 }, { n: "zaprzęg nurkuje", p: 1.1 }, { n: "zaprzęg macha… czymś", p: 0, txt: "macha zaprzęgiem. Lepiej nie patrzeć, co go ciągnie." }],
    info: "Sanie Analbisów, ale zaprzęg lata. I wygląda podejrzanie."
  },
  analbisElite: {
    name: "Analbis szturmowy", img: "s39_sztab", emoji: "🪲", hp: 150, atk: 34, def: 22, spd: 10, exp: 70, gold: 30,
    moves: [{ n: "przebija ścianę", p: 1.2 }, { n: "tnie szczypcami", p: 1.1 }],
    info: "Przebija ściany bunkra jak sklejkę. Bo to sklejka."
  },
  faraon: {
    name: "Faraon Onanhutep (robot bojowy)", img: "s41_faraon", emoji: "🤖", boss: true, hp: 1800, atk: 44, def: 26, spd: 10, exp: 0, gold: 0,
    moves: [{ n: "strzela laserami z oczu", p: 1.2 }, { n: "leci jak Superman i taranuje", p: 1.4 }, { n: "nażyj się laserami!", p: 0.8, all: true }, { n: "żałuje, że nie ma lornetki", p: 0, txt: "żałuje, że nie ma lornetki." }],
    info: "Król wszystkich słońc i autostradki A2. Kocha rdest. W środku robot."
  }
});

Object.assign(MAPS, {
  bunkier: {
    name: "Bunkier Sułtana — Planeta Wojny", music: "dungeon", pad: "#",
    grid: [
      "######################",
      "#______#______#______#",
      "#_xx___#__x___#__kk__#",
      "#______#______#______#",
      "###_######_#######_###",
      "#____________________#",
      "#__x_____x______x____#",
      "#____________________#",
      "#####_######_#########",
      "#__v______v___vvvvv__#",
      "#____________________#",
      "######################"
    ],
    enc: { rate: 0.09, tiles: "_v", groups: [["analbisElite"], ["analbisElite", "analbisElite"]], when: "bunkierEnc" },
    npcs: [
      { id: "skrzyniaB1", x: 1, y: 1, sprite: "skrzynia", talk: "chest", chest: { id: "bunk1", items: { mleczko: 2, magazynek: 2 } } },
      { id: "skrzyniaB2", x: 13, y: 1, sprite: "skrzynia", talk: "chest", chest: { id: "bunk2", items: { browar: 2, flaki: 2 }, gold: 80 } }
    ],
    zones: [{ x1: 18, y1: 3, x2: 18, y2: 4, run: "sztab", when: "notSztab" }]
  },
  szpital: {
    name: "Szpital Gwiezdnej Floty", music: "base", pad: "I",
    grid: [
      "IIIIWIIIIIIWIIIIIIII",
      "IbhhhhbhhhhhbhhhhhhI",
      "IhhhhhhhhhhhhhhhhhhI",
      "IhhhhhhhhhhhhhhhhhhI",
      "IhhhhhhhhhhhhhhhhhhI",
      "IIIIIIIIhhIIIIIIIIII",
      "IhhhhhhhhhhhhhhhhhhI",
      "IIIIIIIIIIIIIIIIIIII"
    ],
    npcs: [
      { id: "lekarz", x: 4, y: 2, sprite: "lekarz", talk: "lekarz" },
      { id: "janusz", x: 2, y: 4, sprite: "sram", talk: "janusz" },
      { id: "bak", x: 6, y: 3, sprite: "bak", talk: "bakSzpital" },
      { id: "torpedaS", x: 9, y: 5, sprite: "torpeda", talk: "torpedaSzpital", when: "filmikDone" }
    ],
    objects: [{ x: 4, y: 0, run: "oknoSzpital" }, { x: 11, y: 0, run: "oknoSzpital" }]
  }
});

Object.assign(COND, {
  bunkierEnc: g => !g.flag("sztab"),
  notSztab: g => !g.flag("sztab"),
  filmikDone: g => g.flag("filmik")
});

const FARAON_HOOKS = {
  async afterAction(b) {
    const foe = b.foes[0], k = b.hero("kilobot");
    if (foe.hp <= 0 || !k) return;
    if (!b.state.moc && foe.hp <= foe.maxHp * 0.75) {
      b.state.moc = true;
      await b.g.say("onanhutep", "A masz! A masz! A masz!", "0907");
      await b.g.say("onanhutep", "Ale jestem podkurwiony!", "0908");
      await b.g.say("onanhutep", "Jebany chuju, nażryj się laserami!", "0909");
      await b.g.say("bomba", "Kurwa, co jest?", "0910");
      await b.g.say("bomba", "Spadek mocy.", "0911");
      k.buffs.atk = { mul: 0.75, turns: 99 };
      await b.g.say("sultan", "Dalej, Tytus, wierzę w ciebie…", "w7244");
      b.render();
    }
    if (!b.state.rdzen && foe.hp <= foe.maxHp * 0.5) {
      b.state.rdzen = true;
      b.state.count = 3;
      await b.g.say("bomba", "Kurwa! Minerał jest niestabilny.", "0912");
      await b.g.say("komputerK", "Uwaga, uwaga, przegrzanie rdzenia.", "0913");
      await b.g.say("komputerK", "Minerał osiągnął masę krytyczną.", "0914");
      await b.g.say("komputerK", "Rdzeń pierdolnie za: 10… 9… 8… 7…", "0915");
      await b.g.toast("⏱️ Wytrzymaj trzy rundy. Rdzeń zrobi resztę.");
    }
  },
  async onRoundEnd(b) {
    if (!b.state.rdzen || b.state.done) return;
    b.state.count--;
    if (b.state.count > 0) { await b.log(`☢️ Rdzeń pierdolnie za: ${b.state.count * 2 + 1}…`, 1000); return; }
    b.state.done = true;
    await b.g.say("bomba", "Kurwa mać!", "0916");
    await b.g.n("Bomba wyskakuje z kokpitu w kroczu Kilobota.");
    await b.g.say("komputerK", "…6… 5… 4… 3… 2… 1… JEB!", "0917");
    SFX.boom();
    b.setImg("s41_rdest");
    b.shake();
    const foe = b.foes[0];
    await b.damage(foe, foe.hp, { label: "☢️ RDZEŃ FIUTTA", crit: true });
    await b.g.say("onanhutep", "Aaa, niewdzięcznicy, a było tak spoko!", "0918");
  }
};

Object.assign(STORY, {
  async akt4(g) {
    g.set("akt4");
    ST.party = ["bomba"];
    if (!ST.heroes.kilobot) ST.heroes.kilobot = { lvl: 1, exp: 0, hp: 1, wk: 1 };
    ST.heroes.kilobot.lvl = ST.heroes.bomba.lvl;
    g.heal();
    ST.mode = "cut";
    g.music(null);
    await g.pic("s38_sanie");
    await g.n("Planeta Wojny. Bitwa trwa: łucznicy, lasery, płonąca piramida. Sanie Analbisów ciągnie latający zaprzęg. Lepiej nie wnikać, z czego.");
    await g.pic("s38_chorazy");
    await g.say("chorazy", "Kurwa mać.", "0876");
    await g.say("chorazy", "No jak jedziesz?", "0877");
    await g.say("chorazy", "Kto kieruje wozem w konserwacji?", "0878");
    await g.say("zolnierz", "Chorąży!", "0879");
    await g.say("chorazy", "Kurwa, tyle razy mówiłem: jest kierowcą, kurwa, ten i żaden, kurwa, nie ma jeździć.", "0880");
    await g.say("chorazy", "No tego już za wiele.", "0881");
    await g.n("Laser w lufę. Transporter wjeżdża na skałę i wybucha. A prosto na lądującego Bombę lecą sanie.");
    await g.pic(null);
    await g.battle(["sanie2"], { noFlee: true, music: "boss" });
    await g.pic("s39_sztab");
    await g.n("Tymczasem w bunkrze Sułtana…");
    await g.say("sultan", "Podporuczniku, jak sytuacja na froncie?", "w6722");
    await g.say("podporucznik", "Mam być szczery?", "0882");
    await g.say("sultan", "Tak.");
    await g.say("podporucznik", "Obskakujemy wpierdol.", "0883");
    await g.say("podporucznik", "Okrutnie.", "0884");
    await g.say("sultan", "To wiem.", "w6742");
    await g.say("sultan", "A dobra wiadomość?", "w6743");
    await g.say("sultan", "Zawsze są dwie.", "w6745");
    await g.say("sultan", "Zła i dobra.", "w6747");
    await g.say("podporucznik", "Hmm, dobra wiadomość… to może taka, to cud, że nas jeszcze nie zajebali.", "0885");
    await g.say("podporucznik", "O wilku mowa.", "0886");
    await g.n("Analbisi przebijają ścianę i wybijają sztab.");
    await g.pic(null);
    await g.go("bunkier", 2, 10, "up");
    await g.toast("🏃 Sztab Sułtana w północno-wschodnim rogu. Szybko.");
  },

  async sztab(g) {
    g.set("sztab");
    await g.pic("s39_sramzes");
    await g.say("sramzes", "Poddaj się jego wysokości, boskiemu władcy, Faraonowi Onanhutepowi.", "0887");
    await g.say("sramzes", "W przeciwnym wypadku ty i twoja armia użyźnicie pola rdestowe.", "0888");
    await g.say("sultan", "Zaczekaj,", "w6831");
    await g.say("sultan", "może się jakoś dogadamy.", "w6833");
    await g.say("sultan", "Jaka jest twoja cena?", "w6835");
    await g.say("sultan", "Klejnoty?", "w6836");
    await g.say("sultan", "Dzieła sztuki?", "w6838");
    await g.say("sultan", "Pieniądze?", "w6840");
    await g.say("sramzes", "Chcesz mnie przekupić?", "0889");
    await g.say("sramzes", "Wiesz, kim ja jestem?", "0890");
    await g.say("sramzes", "Generał Sramzes, prawa ręka Faraona.", "0891");
    await g.say("sramzes", "Co mógłbyś mi dać, czego jeszcze nie mam?", "0892");
    await g.say("sultan", "100 dolarów.", "w6856");
    await g.say("sramzes", "O kurwa.", "0893");
    await g.n("Sułtan rozcina Sramzesa mieczem. Do sztabu wchodzi Kapitan Bomba.");
    await g.pic("s39_bomba");
    await g.say("bomba", "Tępe, wiadomo kto, chuje.", "0894");
    await g.say("sultan", "Kapitan Bomba…", "w6919");
    await g.say("sultan", "Powiedz mi, że masz fiuci kryształ!", "w6922");
    await g.say("bomba", "Ruchy! Nie mamy zbyt wiele czasu!", "0895");
    await g.pic("s40_kilobot");
    await g.n("Z dymu wyłania się Kilobot: wielki robot z twarzą Sułtana. Kokpit ma w kroczu. W kokpicie siedzi Bomba.");
    ST.party = ["kilobot"];
    g.heal();
    await g.n("🤖 Sterujesz Kilobotem. Lasery z oczu, pięść-rakieta, tupnięcie i dopalacz z rdzenia Fiutta.");
    await g.pic(null);
    await g.battle(["analbisElite", "sanie2", "analbisElite"], { noFlee: true, music: "boss" });
    await g.pic("s40_ogrodek");
    await g.n("Tymczasem w ogródku Faraona…");
    await g.say("onanhutep", "Kurwa, wszystko można zrobić z tego rdestu.", "0896");
    await g.pic("s40_wasy");
    await g.say("onanhutep", "Wąsy, czapeczkę, pingle i nawet takie gówno tu na nos, żeby się nie opalić.", "0897");
    await g.say("onanhutep", "Zajebiste.", "0898");
    await g.say("onanhutep", "Co to?", "0899");
    await g.say("onanhutep", "Jakiś paproch.", "0900");
    await g.say("onanhutep", "Ciekawe, czy można wpierdalać ten rdest?", "0901");
    await g.say("onanhutep", "Średni.", "0902");
    await g.say("onanhutep", "Chociaż.", "0903");
    await g.say("onanhutep", "Niedobry.", "0904");
    await g.say("onanhutep", "No wkurwia mnie, że nie mam lornetki.", "0905");
    await g.pic("s41_faraon");
    await g.n("Faraon wchodzi do pałacu i wychodzi jako bojowy robot.");
    await g.say("onanhutep", "Kurwa mać!", "0906");
    await g.pic(null);
    await g.battle(["faraon"], { noFlee: true, music: "boss", hooks: FARAON_HOOKS });
    await g.pic("s41_rdest");
    await g.n("Wybuch zmiata wszystko. Rdest usycha. Analbisi rozsypują się w pył.");
    ST.party = ["bomba"];
    for (const id in ST.heroes) ST.heroes[id].hp = Math.max(1, Math.round(ST.heroes[id].hp * 0.1));
    await g.pic("s42_bomba");
    await g.n("Rozszarpany Bomba leży na pobojowisku. Nad nim ląduje kapsuła Sułtana.");
    await g.say("sultan", "Brawo, Kapitanie.", "w7359");
    await g.say("sultan", "Spisałeś się na medal.", "w7402");
    await g.say("sultan", "Nie sądziłem, że ci się uda.", "w7404");
    await g.say("bomba", "Mam nadzieję, że dotrzymasz umowy.", "0919");
    await g.pic("s42_sultan");
    await g.say("sultan", "Mówisz o umowie, leżąc tutaj prawie martwy,", "w7411");
    await g.say("sultan", "kiedy ja sięgam po pistolet…", "w7416");
    await g.say("sultan", "Podaj choć jeden powód, dla którego miałbym jej dotrzymać.", "w7420");
    await g.say("bomba", "Umowa gentlemanów.", "0920");
    await g.say("sultan", "Jak śmiesz nazywać siebie dżentelmenem?", "w7426");
    await g.say("sultan", "Dżentelmeni nie rozmawiają o pieniądzach.", "w7429");
    await g.say("sultan", "Oni po prostu je mają.", "w7431");
    await g.say("sultan", "Ty o nich nie mówisz nie dlatego, że jesteś dżentelmenem,", "w7433");
    await g.say("sultan", "ale dlatego, że ich nie masz.", "w7437");
    await g.say("bomba", "Myślałem…", "0921");
    await g.say("sultan", "Myślał indor o niedzieli…");
    await g.say("sultan", "a w sobotę…", "w7444");
    await g.say("sultan", "kula w łeb!", "w7447");
    await g.say("sultan", "Pozdrów moją matkę na słonecznej Skurwoali!", "w7452");
    SFX.boom();
    await g.pic(null);
    await g.blackout();
    await g.n("Strzał. Ciemność.");
    g.set("szpital");
    g.heal();
    await g.go("szpital", 1, 2, "down");
    await g.pic("s43_bomba");
    await g.say("bak", "Panie siostro doktorze, budzi się!", "0922");
    await g.say("lekarz", "Mówiłem, że to nic takiego.", "0923");
    await g.say("lekarz", "Był nieprzytomny 16 minut.", "0924");
    await g.say("bomba", "Gdzie ja jestem? Co się stało?", "0925");
    await g.say("sram", "No jak co się stało?", "0926");
    await g.say("sram", "Znowu pan pajacował z tym Hudo i Torpeda panu wpierdolił.", "0927");
    await g.pic(null);
    await g.toast("🏥 Szpital. Bąk żyje. Janusz żyje. Pogadaj ze wszystkimi.");
  },

  async lekarz(g) {
    if (!g.flag("lekarz")) {
      g.set("lekarz");
      await g.pic("s43_lekarz");
      await g.say("bomba", "Przecież Torpedę zabiłem na Khutasie kamulcem.", "0928");
      await g.say("bomba", "Czy jesteśmy na Ziemi?", "0929");
      await g.say("lekarz", "Chwilowy zanik pamięci.", "0930");
      await g.say("lekarz", "To się zdarza przy wstrząśnieniach mózgu.", "0931");
      await g.say("lekarz", "Woda z cukrem postawi go na nogi.", "0932");
      await g.say("bomba", "Jaki zanik, wszystko pamiętam dokładnie.", "0933");
      await g.say("bomba", "Nawet to, jak zastrzelił mnie Sułtan Kosmitów.", "0934");
      await g.pic(null);
      g.give("woda", 1);
      await g.toast("🥛 +Woda z cukrem");
      return;
    }
    await g.say("lekarz", "Woda z cukrem. Wszystko inne to zanik pamięci.");
  },

  async janusz(g) {
    await g.say("sram", "Znowu pan pajacował z tym Hudo i Torpeda panu wpierdolił.", "0927");
  },

  async bakSzpital(g) {
    if (g.flag("filmik")) { await g.say("bak", "Wszystko nagrywam!", "0936"); return; }
    if (!g.flag("lekarz")) { await g.say("bak", "Panie kapitanie, najpierw niech pana doktor obejrzy."); return; }
    g.set("filmik");
    await g.say("bak", "Proszę spojrzeć.", "0935");
    await g.pic("s43_filmik");
    await g.n("Nagranie z telefonu: zwykła bójka Bomby z Torpedą przed bazą. Bomba pada po jednym ciosie.");
    await g.say("bak", "Wszystko nagrywam!", "0936");
    await g.say("torpeda", "O cholera.", "0937");
    await g.say("torpeda", "Chyba stracił przytomność, dzwońcie po karetkę.", "0938");
    await g.pic(null);
    g.refresh();
    await g.toast("💐 Ktoś stoi w drzwiach. Z kwiatami.");
  },

  async oknoSzpital(g) {
    await g.n("Za oknem baza Gwiezdnej Floty. Żadnych piramid. Żadnego rdestu. Chyba.");
  },

  async torpedaSzpital(g) {
    await g.pic("s43_torpeda");
    await g.say("torpeda", "Tytus, przepraszam.", "0939");
    await g.say("torpeda", "Nie powinienem był wykorzystywać tego, że znasz Hudo.", "0940");
    await g.say("torpeda", "Kiedy jednostrzałowiec zaczyna trenować Hudo, staje się ćwierćstrzałowcem.", "0941");
    await g.say("torpeda", "Miałeś niewielkie szanse.", "0942");
    await g.say("torpeda", "Na pięści jestem od ciebie cztery razy lepszy.", "0943");
    await g.blackout();
    await g.n("Gaśnie światło.");
    await g.pic("s43_lecina");
    await g.n("Tymczasem w rozdzielni…");
    await g.say("waclaw", "Łęcina, przecież powtarzałem, my nie robimy w elektryce.", "0944");
    await g.say("lecina", "A ja powtarzałem, do interesów trzeba mieć łeb na karku!", "0945");
    await g.say("lecina", "A nie w dupie.", "0946");
    await g.say("lecina", "Fucha się trafiła, to bierzemy.", "0947");
    await g.say("lecina", "Co to za sztuka skręcić dwa kabelki?", "0948");
    await g.say("waclaw", "Bogdan, tu są trzy fazy.", "0949");
    await g.say("lecina", "No to 3 kabelki, wielka mi różnica.", "0950");
    await g.n("Trzask. Iskry. Łęcina świeci jak choinka.");
    await g.pic("s44_koniec");
    await g.n("KONIEC. GIT Produkcja dla 4fun Media S.A., 2012.");
    await g.say("piosenka", "♪ Skuter w dieslu bez przeglądu, silnik 1.3 ♪", "0951");
    await g.say("piosenka", "♪ Pod kurek zalany olejem rzepakowym. ♪", "0952");
    await g.say("piosenka", "♪ Za sterami na siodełku bez litery A ♪", "0953");
    await g.say("piosenka", "♪ W prawo jazdy wbitej i wypity. ♪", "0954");
    await g.say("piosenka", "♪ Dalej, dalej po minerał Fiutta, ♪", "0963");
    await g.say("piosenka", "♪ to przygody czas (to przygody czas). ♪", "0964");
    await g.say("piosenka", "♪ Dalej, dalej. Minerał Fiutta ♪", "0965");
    await g.say("piosenka", "♪ uratuje nas. ♪", "0966");
    await g.pic(null);
    g.set("koniec4");
    await g.end(4);
  }
});
