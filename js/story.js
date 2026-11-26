const COND = {
  wydmaEnc: () => true,
  notTorpedaDone: g => !g.flag("torpeda"),
  notLunetaDone: g => !g.flag("lunetaDone"),
  lunetaDone: g => g.flag("lunetaDone"),
  notHorda: g => !g.flag("horda"),
  notPizga: g => !g.flag("pizga"),
  notBruzdy: g => !g.flag("bruzdy"),
  dzunglaEnc: () => true,
  piramidaEnc: g => !g.flag("koniec"),
  notCiala: g => !g.flag("ciala"),
  notPotwor: g => !g.flag("potwor"),
  notKomnata: g => g.flag("ucieczka") && !g.flag("komnata"),
  notUcieczka: g => !g.flag("ucieczka"),
  potworNieUciekli: g => g.flag("potwor") && !g.flag("ucieczka"),
  notSzpiedzy: g => !g.flag("szpiedzy")
};

const STORY = {
  async intro(g) {
    g.music("title");
    await g.pic("s01_asteroida");
    await g.n("Galaktyka Kurvix. Opanowana przez kosmitów.");
    await g.pic("s01_wodka");
    await g.n("W kosmosie dryfuje butelka wódki „Skurwolańska”. To w zasadzie wszystko, co trzeba wiedzieć o tej galaktyce.");
    await g.pic("s02_wagarowicze");
    await g.say("kosmita", "Kurwa, już po nas.", "0001");
    await g.say("kosmita", "Adrian, cwelu, po jaki chuj rzucałeś kamieniem w oddział Gwiezdnej Floty?", "0002");
    await g.say("kosmita", "Oni nas nie widzieli.", "0003");
    await g.say("adrian", "Nie wiem, spanikowałem.", "0004");
    await g.say("adrian", "Myślałem, że nie trafię.", "0005");
    await g.say("kosmita", "O cholera, zaraz nas sprzątną.", "0006");
    await g.say("kosmita", "Adrian, dlaczego nie uciekamy do domu, tylko w przeciwną stronę?", "0007");
    await g.say("adrian", "Jak wrócimy przed 15, to się wyda, że byliśmy na wagarach i stara nas zabije, a tak mamy jeszcze jakieś szanse.", "0008");
    await g.pic("s03_trojka");
    await g.say("bomba", "Mam na imię Kapitan Bomba.", "0009");
    await g.say("bomba", "Jestem kapitanem Gwiezdnej Floty galaktyki Kurvix, która została opanowana przez kosmitów.", "0010");
    await g.say("bomba", "Robota jak każda inna.", "0011");
    await g.say("bomba", "Wstaję rano, wkładam mundur i napierdalam do kosmitów od 8 do 16.", "0012");
    await g.say("bomba", "Mam pod sobą dwóch ludzi.", "0013");
    await g.say("bomba", "Szeregowy Sebastian Bąk.", "0014");
    await g.say("bak", "I co teraz, lamery?!", "0015");
    await g.say("bomba", "I szeregowy Janusz Sram.", "0016");
    await g.say("bomba", "Tępe chuje.", "0017");
    await g.say("bomba", "Ale znają się na robocie.", "0018");
    await g.pic(null);
    await g.go("wydma", 4, 9, "right");
    await g.n("🎮 Strzałki: chodzenie · Enter: rozmowa i dalej · Esc: menu (drużyna, przedmioty, zapis). Wagarowicze uciekli na wschód.");
  },

  async sramWydma(g) {
    await g.say("sram", "Kapitanie, kosmici pobiegli na wschód. Ja tam za nimi nie zapierdalam, mam odciski.");
  },

  async bakWydma(g) {
    await g.say("bak", "Panie kapitanie, jak kogoś trafię, to mogę krzyczeć „lamery”?");
    await g.say("bomba", "Krzycz.");
  },

  async luneta(g) {
    g.set("lunetaDone");
    await g.say("bak", "Panie kapitanie, nie trafimy go z takiej odległości.", "0019");
    await g.pic("S01-S03/shot037_2");
    await g.say("bomba", "Przerwać ogień.", "0020");
    await g.pic("S01-S03/shot038_1");
    await g.n("Luneta. W celowniku biegnie kosmita-wagarowicz.");
    await g.pic("S01-S03/shot040_1");
    await g.n("Palec na spuście…");
    await g.pic("S01-S03/shot041_3");
    await g.n("…i kosmita pada. Trafiony przez kogoś innego.");
    await g.pic(null);
    g.refresh();
  },

  async torpedaWydma(g) {
    await g.pic("S01-S03/shot046_1");
    await g.say("bomba", "Jest też Kapitan Torpeda.", "0021");
    await g.say("bomba", "Ten to zawsze wpierdoli się między wódkę a zakąskę.", "0022");
    await g.say("bomba", "Tępy chuj.", "0023");
    await g.say("torpeda", "Widziałeś, Bomba?", "0024");
    await g.say("torpeda", "Tak to się robi, a nie karabinek z 300 metrów.", "0025");
    await g.say("torpeda", "To tak jak handjob w gumie.", "0026");
    await g.say("torpeda", "Ja się nie pierniczę tak jak ty, walę w dupę bez zabezpieczenia i walczę jak na mężczyznę przystało.", "0027");
    await g.pic("S01-S03/shot049_1");
    await g.say("bomba", "Ta, wiem, że walenie w dupę to twoja specjalność.", "0028");
    await g.say("bomba", "Kapitanie Torpedał.", "0029");
    await g.say("torpeda", "Sam jesteś torpeda, torpedał.", "0030");
    await g.say("torpeda", "Ten pedał, cwelu jeden.", "0031");
    await g.say("torpeda", "Jak śmiesz nazywać mnie cwelem?", "0032");
    await g.pic("s03_tatuaz");
    await g.say("torpeda", "Widzisz ten znak?", "0033");
    await g.say("torpeda", "A ty co masz wytatuowane?", "0034");
    await g.say("torpeda", "Droga dwukierunkowa czy rondo?", "0035");
    await g.say("sram", "Ale mu pan powiedział.", "0036");
    await g.pic("s03_bojka");
    await g.say("bomba", "O ty chuju!", "0037");
    await g.pic(null);
    await g.n("⚔️ Pojedynek! Bomba walczy sam. Bąk i Sram kibicują z wydmy.");
    await g.battle(["torpeda"], { solo: "bomba", noLose: true, maxRounds: 4, noFlee: true, music: "boss" });
    await g.pic("S01-S03/shot065_1");
    await g.say("krotkofalowka", "Halo, Orzeł 1, halo, Orzeł 1.", "0039");
    await g.say("krotkofalowka", "Bomba, do kurwy nędzy, jesteś tam?", "0040");
    await g.say("bomba", "Na rozkaz, panie admirale.", "0041");
    await g.say("krotkofalowka", "Za pół godziny u mnie w gabinecie.", "0042");
    await g.say("krotkofalowka", "Coś dziwnego jest.", "0043");
    await g.pic("s03_nos");
    await g.say("torpeda", "Masz szczęście.", "0044");
    await g.say("torpeda", "Admirał cię uratował.", "0045");
    await g.say("torpeda", "Następnym razem…", "0046");
    await g.say("bomba", "Ta, chyba…", "0047");
    await g.pic(null);
    g.set("torpeda");
    g.heal();
    await g.go("baza", 4, 8, "up");
    await g.toast("🎖️ Admirał czeka w gabinecie (drzwi na północnym zachodzie).");
  },

  async trupKosmity(g) {
    await g.n("Kosmita-wagarowicz. Jednak nie wróci do domu przed 15. Ani po.");
  },

  async admiral(g) {
    if (g.flag("briefing")) {
      await g.say("admiral", "Czego jeszcze? Orzeł 1 stoi w hangarze. Ja tu sobie obejrzę zwiastun jeszcze raz.");
      return;
    }
    g.music(null);
    await g.pic("01_gabinet");
    await g.say("bomba", "Na rozkaz, panie admirale.", "0048");
    await g.say("admiral", "Bomba, czy widziałeś film „Faraon Mumia znowu rozpierdala cały kosmos 3”?", "0049");
    await g.say("bomba", "Nie.", "0050");
    await g.say("admiral", "No to patrz.", "0051");
    await g.pic("02_zolwie");
    await g.say("lektor", "Wojownicze Żółwie Hudo.", "0052");
    await g.say("zolw", "Donatello, nie mamy szans.", "0053");
    await g.say("zolw", "Szybko, podaj mi pistolet.", "0054");
    await g.pic("03_piramida");
    await g.say("lektor", "Kiedy Pan Wołodyjowski po raz trzeci otwierał trumnę, sądził, że znajdzie tam Draculę.", "0056");
    await g.say("lektor", "Nie mylił się.", "0057");
    await g.pic("04_mikolaj");
    await g.say("mikolaj", "Pojebało? Nie jestem Gandalfem.", "0058");
    await g.say("mikolaj", "Jedyną bronią, jaką mam, jest rózga.", "0059");
    await g.say("lektor", "Fabuła i akcja taka sama jak w jedynce i dwójce, mimo okrojonego budżetu.", "0060");
    await g.say("mikolaj", "Teraz tylko żeby nie przyłapał nas Faraon.", "0061");
    await g.say("lektor", "Faraon Mumia znowu rozpierdala cały kosmos 3.", "0062");
    await g.say("lektor", "Akcja.", "0063");
    await g.pic("05_romans");
    await g.say("lektor", "Romans.", "0064");
    await g.say("dodupy", "Za stówę pokażę ci fiuta.", "0065");
    await g.pic("06_planety");
    await g.say("lektor", "Film twórców „Dżumy” i „Dżumandżi 2”. Faraon Mumia znowu rozpierdala cały kosmos 3.", "0066");
    await g.pic("07_bomba_kartka");
    await g.say("bomba", "No super, ale co to ma wspólnego z Gwiezdną Flotą?", "0067");
    await g.say("admiral", "Bardzo wiele.", "0068");
    await g.say("admiral", "Okazuje się, że Faraon Mumia to nie science fiction, jak dinozaury.", "0069");
    await g.say("admiral", "Króciutko.", "0070");
    await g.say("admiral", "Zapierdalaj na głos.", "0071");
    await g.say("bomba", "Yyyy.", "0072");
    await g.say("admiral", "I kurwa, czytać nie umiesz, bęcwale jeden.", "0073");
    await g.say("admiral", "Dawaj to.", "0074");
    await g.say("admiral", "Yyyy.", "0075");
    await g.say("admiral", "Bąk, czytajcie.", "0076");
    await g.pic("08_bak_czyta");
    await g.say("bak", "Miejsce: Galaktyka Humiwryj, planeta Uj-mię-to-boli, sektor S.R.O.M., starożytne grobowce faraonów.", "0077");
    await g.say("bak", "Misja: zbadać przyczynę śmierci archeologów.", "0078");
    await g.pic(null);
    await g.say("admiral", "Orzeł 1 stoi w hangarze. Na drogę macie dietę, sto złotych. I nie przepijcie wszystkiego w kantynie.");
    g.money(100);
    g.set("briefing");
    await STORY.archeolodzy(g);
    g.music("base");
    await g.toast("🚀 Orzeł 1 czeka w hangarze. Kantyna na wschodzie: tam zakupy.");
  },

  async archeolodzy(g) {
    await g.pic("s05_piramida");
    await g.n("Tymczasem na planecie Uj-mię-to-boli…");
    await g.pic("s05_grobowiec");
    await g.say("wiktor", "Archeologii im się kurwa zachciało.", "0079");
    await g.say("wiktor", "Jak bym chciał łopatą zapierdalać, to bym nie szedł na studia.", "0080");
    await g.say("wiktor", "Przynajmniej pensja była wyższa.", "0081");
    await g.say("wiktor", "Wiktor, przynieś szpadel, Wiktor, wynieś szpadel.", "0082");
    await g.say("wiktor", "Wiktor, wykop sławojkę, Wiktor, zasyp sławojkę, żebym jeszcze kopał po skarby.", "0083");
    await g.say("wiktor", "Tylko grubas żre i sra.", "0084");
    await g.pic("s05_bogus");
    await g.say("radoslaw", "Wiesz, Boguś, co jest najlepsze?", "0092");
    await g.say("radoslaw", "Jak już coś znajdziemy, to znowu opierdolimy na e-bazarku.", "0093");
    await g.say("bogus", "A co powiemy w muzeum?", "0094");
    await g.say("radoslaw", "To samo co zwykle.", "0095");
    await g.say("radoslaw", "Przykro nam, pusto.", "0096");
    await g.say("wiktor", "W tym dołku coś jest.", "0110");
    await g.say("radoslaw", "No, teraz to na pewno, hyhyhy.", "0111");
    await g.say("bogus", "Nie mogę z ciebie.", "0113");
    await g.say("radoslaw", "Głowa do góry, Wiktorek.", "0115");
    await g.say("radoslaw", "Ja też kiedyś kopałem kibelki profesorom i patrz, do czego człowiek doszedł.", "0116");
    await g.pic("s05_miazga");
    await g.n("Coś wciąga Radosława do dołka. Zostają puste ubrania. A potem już nie tylko ubrania.");
    await g.pic(null);
  },

  async kantyna(g) {
    if (!g.flag("prezentKrysia")) {
      g.set("prezentKrysia");
      await g.say("kantyna", "Kapitanie, na drogę ode mnie: kajzerka, ptasie mleczko i syrop z cebuli na cukrze.");
      await g.say("kantyna", "Tylko nie dawajcie tego diabetykom. Mój szwagier po jednej kajzerce wybuchł.");
      g.give("kajzerka", 1); g.give("mleczko", 1); g.give("syrop", 1);
      await g.toast("🎁 +Kajzerka, +Ptasie mleczko, +Syrop z cebuli na cukrze");
    }
    await g.shop(["kajzerka", "mleczko", "syrop", "browar", "granat", "slepaki"], "kantyna");
  },

  async torpedaBaza(g) {
    if (!g.flag("briefing")) {
      await g.say("torpeda", "Czego się gapisz? Nos mi krwawi od tej waszej klimatyzacji.");
      await g.say("torpeda", "Następnym razem…", "0046");
    } else {
      await g.say("torpeda", "Piramidy, faraony… Admirał znowu się czegoś naoglądał. Ja tam w dupę bez zabezpieczenia i tyle.");
    }
  },

  async zolnierzHangar(g) {
    if (!g.flag("briefing")) await g.say("zolnierz", "Kapitanie, bez rozkazu admirała Orła nie wydam. Ten sam admirał, co nie umie czytać, ale rozkaz to rozkaz.");
    else await g.say("zolnierz", "Orzeł 1 zatankowany. Paszcza rekina świeżo pomalowana. Szerokości, kapitanie.");
  },

  async bakBaza(g) {
    if (!g.flag("briefing")) await g.say("bak", "Panie kapitanie, a admirał umie czytać?");
    else await g.say("bak", "Galaktyka Humiwryj. Jakby coś trzeba było przeczytać, to ja.");
  },

  async sramBaza(g) {
    await g.say("sram", "Ja tu tylko na piwko przed misją, kapitanie. I na rybkę.");
  },

  async zolnierzPlotki(g) {
    await g.say("zolnierz", "Słyszał pan? Ludzie gadają, że tych archeologów zabił dinozaur.");
  },

  async doOrla(g) {
    if (!g.flag("briefing")) {
      await g.say("zolnierz", "Kapitanie! Najpierw do admirała.");
      g.bump();
      return;
    }
    const c = await g.choose("Lecimy na Uj-mię-to-boli? (nie będzie powrotu do bazy w tym akcie)", ["🚀 Lecimy", "⏳ Jeszcze nie"]);
    if (c !== 0) { g.bump(); return; }
    await g.go("orzel", 5, 4, "up");
    await g.pic("s06_kokpit");
    await g.say("bak", "Panie kapitanie.", "0117");
    await g.say("bak", "Myśli pan, że to prawda?", "0118");
    await g.say("bomba", "Że co?");
    await g.say("bak", "No.", "0119");
    await g.say("bak", "Ludzie gadają, że zabił ich dinozaur.", "0120");
    await g.say("bomba", "Tępy chuj.", "0121");
    await g.say("sram", "Seba, jaki dinozaur.", "0122");
    await g.say("sram", "Na moje oko zbłąkany huczsrajajamiński kret.", "0123");
    await g.say("sram", "Wystawił truflę nosową w poszukiwaniu mrówek.", "0124");
    await g.say("sram", "Tamci musieli ją podrażnić łopatami albo co i ciach laserem.", "0125");
    await g.say("sram", "Niektórzy to mają pecha.", "0126");
    await g.say("bomba", "Pecha to mam ja, że takimi tępymi chujami dowodzę.", "0127");
    await g.say("bomba", "Janusz, przejmujesz stery.", "0128");
    await g.say("bomba", "Jak mawiają w Kutang Klanie, idę w kimono.", "0129");
    await g.pic(null);
    await g.toast("🛏️ Kajuta na dole po lewej. Prycza czeka.");
  },

  async sramOrzel(g) {
    await g.say("sram", "Stery przejęte, kapitanie. Idź pan w kimono.");
  },

  async bakOrzel(g) {
    await g.say("bak", "Panie kapitanie, a te pin-upy w kokpicie to regulaminowe?");
    await g.say("bomba", "Bąk.");
    await g.say("bak", "Tak jest, nie pytam.");
  },

  async konsola(g) {
    await g.n("Kolorowe guziki. Żaden nie jest podpisany, ale i tak nikt tu nie umie czytać. Oprócz Bąka.");
  },

  async plakat(g) {
    await g.n("Plakat „LPG II — Zemsta Litości”. Niebieski kosmita w okularach, z papierosem, w siatkowej koszulce.");
  },

  async prycza(g) {
    if (g.flag("ksiezyc")) {
      g.heal();
      await g.n("Bomba kima przez chwilę. Drużyna wypoczęta.");
      return;
    }
    await g.pic("s06_kajuta");
    await g.say("bomba", "A może to faktycznie był dinozaur?", "0130");
    await g.say("bomba", "Może one istnieją naprawdę?", "0131");
    await g.say("bomba", "Jako dziecko miałem dwie pasje: sztuki walki i zjawiska paranormalne.", "0132");
    await g.say("bomba", "Po filmach ze Sraki Chanem i Kutasem Lee zagłębiłem się w fantastyczny świat prehistorycznych gadów i skubałem eukaliptus razem z pachycefalozaurem.", "0133");
    await g.pic("s06_maly_bomba");
    await g.say("bomba", "Podobnie jak z Kutarate, ojciec był przeciwny.", "0134");
    await g.say("bomba", "Mówił, że dinozaury są pedalskie i że powinienem oglądać porno, tak jak normalni chłopcy w moim wieku.", "0135");
    await g.pic("s06_ojciec");
    await g.say("ojciec", "A ty znowu te pedalskie brednie.", "0136");
    await g.say("ojciec", "Z dinozaurami jest jak z Mikołajem.", "0137");
    await g.say("ojciec", "Nie istnieją.", "0138");
    await g.say("malybomba", "Mikołaj nie istnieje?", "0139");
    await g.say("ojciec", "Nie.", "0140");
    await g.pic("s06_lzy");
    await g.say("bomba", "Teraz z perspektywy czasu widzę, że ojciec miał rację.", "0141");
    await g.say("bomba", "Dinozaury są pedalskie, ale z nimi jest jak z robieniem samemu sobie gały.", "0142");
    await g.say("bomba", "Każdy próbował, czy się da, a nie każdy jest pedałem.", "0143");
    await g.say("bomba", "I nie, nie da się.", "0144");
    g.heal();
    await g.pic(null);
    await g.toast("💤 Drużyna wypoczęta: pełne HP i Wkurw.");
    await g.say("bomba", "Co tam się dzieje?", "0145");
    await g.say("bak", "Panie kapitanie, zaatakował nas księżyc planety dla głuchoniemych, którą się pokazuje tak, kurwa, jak to przetłumaczyć… tak, że w jednej ręce się robi dziurkę jak do tip top, a w drugiej się bierze palec i tak się wkłada i wyjmuje, wkłada i wyjmuje bardzo szybko, a potem na koniec się ten palec wkłada w dupę.", "0146");
    await g.say("bak", "O Jezu, ma karabin.", "0147");
    await g.say("bomba", "Dowiedzieliście się, czego od nas chce?", "0148");
    await g.say("bak", "Najpierw chciał coś do zjedzenia, wygrażając pałką, a później zaczął coś bredzić o skazie białkowej i wyciągnął karabin.", "0149");
    await g.pic("s07_ksiezyc");
    await g.say("ksiezyc", "Najpierw okazało się, że jestem uczulony na cytrusy.", "0150");
    await g.say("ksiezyc", "Czy wiecie, co to znaczy dla diabetyka?", "0151");
    await g.say("ksiezyc", "Nie dość, że nie mogę białego pieczywa, to jeszcze musiałem odstawić mój ulubiony napój — syrop z cebuli na cukrze.", "0152");
    await g.say("ksiezyc", "Dosyć tego.", "0153");
    await g.say("ksiezyc", "Do odważnych świat należy.", "0154");
    await g.pic(null);
    await g.battle(["ksiezyc"], { noFlee: true, music: "boss", hooks: KSIEZYC_HOOKS });
    g.set("ksiezyc");
    await g.pic("s07_wybuch");
    await g.say("bomba", "Droga wolna.", "0161");
    await g.say("bomba", "Janusz, przygotuj Orzeła do lądowania.", "0162");
    await g.say("bomba", "Za pół godziny wejdziemy w atmosferę planety Uj-mię-to-boli.", "0163");
    await g.pic("s08_szpiedzy");
    await g.say("juras", "Jednostka szpiegowska Turkuć raportuje.", "0164");
    await g.say("juras", "Za pół godziny obiekt wyląduje na planecie Uj-mię-to-boli.", "0165");
    await g.say("juras", "Lecimy za nimi, bez odbioru.", "0166");
    await g.say("szpieg", "Juras, kretynie, przecież te słuchawki nie są podłączone do rakiety, tylko do walkmana.", "0167");
    await g.say("juras", "Co mówiłeś? Nic nie słyszałem, bo strasznie głośno muzyka gra u Sułtana Kosmitów.", "0168");
    await g.pic("s09_atmosfera");
    await g.say("bomba", "Uwaga, wchodzimy w atmosferę Uj-mię-to-boli.", "0169");
    await g.say("bomba", "Komputer, skład i gęstość gazów.", "0170");
    await g.say("komputer", "Pi pi pi pi pi… ale na zewnątrz czy w środku rakiety?", "0171");
    await g.say("bomba", "Kurwa, w środku dupy.", "0172");
    await g.say("komputer", "Pi pi pi pi pi… przekroczone.", "0173");
    await g.say("komputer", "A na planecie 3 koma 3.", "0174");
    await g.say("sram", "Kurwa, będzie trochę telepało.", "0175");
    await g.say("bomba", "Miota nim jak szatan!", "0176");
    await g.say("bomba", "Janusz, włącz system kontroli trakcji.", "0177");
    await g.say("sram", "A, no tak.", "0178");
    await g.say("sram", "Wysokość 1500, 1400, 1000, 8000, 1000.", "0179");
    await g.say("bomba", "Janusz, wyrównaj lot, bo się porzygam.", "0180");
    await g.say("bomba", "Przeleć nad tamtymi ruinami.", "0181");
    await g.pic("s09_ruiny");
    await g.say("sram", "Ło kurwa, ale zapuszczone, jak stadion Polonii.", "0182");
    await g.say("bak", "Ty to, Janusz, jednak prostak jesteś.", "0183");
    await g.say("bak", "Tylko rybki, piwko i powtórki meczy w paśmie niekodowanym.", "0184");
    await g.say("bak", "Nie czujesz tajemnicy tego miejsca?", "0185");
    await g.say("bak", "Te ruiny mają ze sto lat.", "0186");
    await g.say("bak", "No, może trochę przesadziłem. Nie wiadomo, kto tu żył, jak wyglądali, co robili.", "0187");
    await g.say("sram", "A co mogli robić?", "0188");
    await g.pic("s09_rysunek");
    await g.say("sram", "Rybki, piwerko i powtórki meczy.", "0189");
    await g.say("sram", "No, przynajmniej ci z fiutami.", "0190");
    await g.pic("s09_ladowanie");
    await g.say("bomba", "O!", "0191");
    await g.say("bomba", "Są piramidy.", "0192");
    await g.pic(null);
    await g.go("dzungla", 12, 15, "up");
    await g.pic("s10_schodki");
    await g.say("bomba", "Statek Archeo.", "0193");
    await g.say("bomba", "Czyli z planety nie odlecieli.", "0194");
    await g.say("bak", "Chyba że zadzwonili po przewóz osób.", "0195");
    await g.say("sram", "Ta, pokaż mi durnia, co będzie przez kilka galaktyk śmigał złotówą.", "0196");
    await g.say("sram", "Na 4 taryfie? 5 złoty za kilometr?", "0197");
    await g.pic(null);
    await g.toast("🏛️ Piramida na północy. Statek archeologów „Łajka 650” na wschodzie.");
  },

  async bakDzungla(g) {
    if (!g.flag("taksowki")) {
      g.set("taksowki");
      await g.pic("s10_taksowki");
      await g.say("bak", "E, widać, Janusz, że po mieście rozbijasz się komunikacją miejską.", "0198");
      await g.say("bak", "A ja? Myk na ładne oczy i jedziemy za stawkę.", "0199");
      await g.say("bak", "Za 2 dychy śmigasz, gdzie chcesz, i nawet radia da czasem posłuchać.", "0200");
      await g.say("bak", "A jak trafisz na Kurvinoxa, to jedziesz za browar, ale trzeba uważać, bo jak dasz za nim ruszy, to wychla od razu i najczęściej oddaje kluczki i każe się wieźć do burdelu.", "0201");
      await g.pic(null);
      return;
    }
    await g.say("bak", "Panie kapitanie, ja to bym tę piramidę obejrzał. Z bliska. Ale za panem.");
  },

  async sramDzungla(g) {
    await g.say("sram", "Kapitanie, jakby co, to ja z tyłu. Ktoś musi pilnować tyłów.");
  },

  async pizga(g) {
    g.set("pizga");
    await g.say("sram", "Kurwa.", "0202");
    await g.say("sram", "Niby pustynia, ale pizga trochę.", "0203");
    await g.say("bak", "I dlatego ja mam zawsze na sobie rajstopy.", "0204");
    await g.say("bomba", "Dobra, wchodzimy do środka, bo pizga tu trochę.", "0205");
  },

  async bruzdy(g) {
    g.set("bruzdy");
    await g.say("bomba", "Ćśś… słyszeliście to?", "0206");
    await g.pic("S10-S12/shot215_2");
    await g.say("bak", "Janusz, miałeś rację, huczsrajajamiński kret!", "0207");
    await g.say("sram", "E, jakby tak zapierdalał, to by sobie urwał truflę nosową.", "0208");
    await g.say("sram", "To coś innego.", "0209");
    await g.say("bomba", "Napierdalać!", "0210");
    await g.pic(null);
    await g.battle(["bruzda", "bruzda", "bruzda"], { noFlee: true });
    await g.pic("s10_dziury");
    await g.say("sram", "Cokolwiek to było, zdechło.", "0211");
    await g.say("bak", "No ale powiem wam, że jak się pojawiło, to byłem trochę wysrany.", "0212");
    await g.pic("s11_analbis");
    await g.n("Spod ziemi wyłazi czarna, chitynowa łapa i łapie Bombę za nogę.");
    await g.say("bomba", "NAPIERDALAĆ!", "0213");
    await g.pic(null);
    await g.battle(["analbis"], { noFlee: true });
    await g.say("bak", "Panie kapitanie! Tam jest jeszcze jeden!", "0214");
    await g.battle(["analbis", "analbis"], { noFlee: true });
    await g.pic("s11_horda");
    await g.n("Z dżungli wychodzą setki Analbisów.");
    await g.say("bomba", "Do piramidy!", "0215");
    await g.pic(null);
    g.set("horda");
    g.refresh();
    await g.toast("🏃 Do piramidy! Wejście na północy, na końcu zielonej rampy.");
  },

  async szpiedzy(g) {
    if (!g.flag("horda")) {
      await g.say("juras", "Psst. Nas tu nie ma. Jesteśmy krzakiem.");
      return;
    }
    if (!g.flag("szpiedzy")) {
      g.set("szpiedzy");
      await g.pic("s11_kamera");
      await g.say("juras", "Wszyscy mówią, że Kapitan Bomba taki przejebany, a ten co?", "0216");
      await g.say("juras", "Spierdolił do obory przed robactwem.", "0217");
      await g.say("szpieg", "Juras, nie pierdol, tylko nagrywaj!", "0218");
      await g.pic(null);
      await g.n("Szpiedzy z jednostki Turkuć nurkują w krzaki. Zostawiają instrukcję kamery „HUJACI” (nieczytaną) i paczkę ślepaków.");
      g.give("slepaki", 2);
      await g.toast("🔫 +2 Ślepaki");
      return;
    }
    await g.n("Krzaki. Tylko krzaki. Z krzaków dobiega szept: „jak się to włącza?”.");
  },

  async lajka(g) {
    if (!g.flag("lajka")) {
      g.set("lajka");
      await g.n("Statek archeologów „Łajka 650”. W środku pusto: kaski, kielnie, wiertarka, zielony dzbanek, chusteczki. I apteczka.");
      g.give("browar", 1);
      await g.toast("🍺 +Browar (z lodówki archeologów)");
    }
    g.heal();
    await g.n("Apteczka archeologów: drużyna wyleczona.");
    const c = await g.choose("Zapisać grę?", ["💾 Zapisz", "✖ Nie"]);
    if (c === 0) { g.save(); await g.toast("💾 Zapisano."); }
    g.bump();
  },

  async doOrlaPlaneta(g) {
    g.heal();
    await g.n("Orzeł 1. Prycza w kajucie: drużyna wypoczęta.");
    const c = await g.choose("Zapisać grę?", ["💾 Zapisz", "✖ Nie"]);
    if (c === 0) { g.save(); await g.toast("💾 Zapisano."); }
    g.bump();
  },

  async doPiramidy(g) {
    if (!g.flag("bruzdy")) { await STORY.bruzdy(g); return; }
    await g.go("piramida", 14, 20, "up");
    if (!g.flag("wejscie")) {
      g.set("wejscie");
      await g.n("Wbiegacie do środka i ryglujecie wrota stalową belką. Za wrotami drapią setki chitynowych łap.");
      await g.toast("🔦 Szukajcie archeologów. W głąb, na północ.");
    }
  },

  async wrota(g) {
    if (g.flag("ucieczka")) await g.n("Rozwalone wrota. Za nimi horda Analbisów. Nie tędy.");
    else await g.n("Wrota zaryglowane stalową belką. Za nimi Analbisi. Na razie nie tędy.");
  },

  async gruz(g) {
    await g.n("Zawalone przejście. Ktoś musiałby tu porządnie pierdolnąć.");
  },

  async sarkofag(g) {
    await g.n("Puste miejsce po sarkofagu faraona. Złote promienie świecą już na nic.");
  },

  async ciala(g) {
    g.set("ciala");
    await g.pic("s12_ciala");
    await g.say("bak", "Panie kapitanie, to ci archeolodzy, których szukamy.", "0219");
    await g.say("bomba", "Kamień z serca.", "0220");
    await g.say("bomba", "Przynajmniej to mamy z głowy.", "0221");
    await g.pic(null);
  },

  async potwor(g) {
    await g.say("sram", "Kurwa mać, ktoś kotlety klepie czy co?", "0222");
    await g.pic("s12_potwor");
    await g.say("bomba", "Chyba wiecie, co teraz powiem?", "0223");
    await g.say("bak", "I powie pan: tępe chuje, co tak stoicie jak poranna sztyca, a potem napierdalać.", "0224");
    await g.pic(null);
    await g.battle(["potwor"], { noFlee: true, music: "boss", hooks: POTWOR_HOOKS });
    g.set("potwor");
    g.set("sramKrew");
    await g.pic("s12_krew");
    await g.say("bak", "Patroszył okonia, to tego by nie dał rady?", "0229");
    await g.say("bomba", "Nie zesraj się.", "0230");
    await g.say("bomba", "Brać ciała archeologów i spierdalamy do bazy.", "0231");
    await g.pic("S10-S12/shot282_1");
    await g.say("juras", "Kurwa.", "0232");
    await g.say("szpieg", "Co jest, Juras?", "0233");
    await g.say("juras", "A nie wkurwisz się?", "0234");
    await g.say("szpieg", "Mów!", "0235");
    await g.say("juras", "Jak się włącza nagrywanie?", "0236");
    await g.pic(null);
    await g.toast("⬇️ Wracajcie do wrót. Z ciałami archeologów.");
  },

  async powrotDoWrot(g) {
    await g.pic("s13_szczelina");
    await g.say("bomba", "Kurwa, jeszcze tam są, i to w chuj ich jest.", "0237");
    await g.say("bak", "Panie kapitanie, co oni robią?", "0238");
    await g.pic("s13_balwanek");
    await g.say("bomba", "Najwyraźniej bałwanka.", "0239");
    await g.say("bomba", "Tylko dlaczego z gówna?", "0240");
    await g.say("sram_krew", "A skąd śnieg na pustyni?", "0241");
    await g.pic("s13_kulig");
    await g.say("bomba", "Kurna, bałwanka to jeszcze rozumiem, ale kulig z gówna to już przesada.", "0242");
    await g.say("bomba", "Co będzie dalej?", "0243");
    await g.say("bomba", "Zaczną się ciskać pigułami?", "0244");
    await g.say("bak", "O kurna!", "0245");
    await g.say("bak", "Yyy… o kurwa!", "0246");
    await g.say("bomba", "Co się dzieje, Seba?", "0247");
    await g.say("bak", "Drzwi zaraz pierdolną!", "0248");
    await g.say("bomba", "O kurwa!", "0249");
    await g.say("bomba", "Zapierdalamy w głąb piramidy!", "0250");
    await g.say("bomba", "Kto ostatni, ten pedał.", "0251");
    await g.pic("s14_wybuch");
    await g.n("Wrota wybuchają. Analbisi wpadają do środka. Wstrząs rozwala gruz w korytarzu na wschodzie: jest przejście w głąb.");
    await g.pic(null);
    g.set("ucieczka");
    g.refresh();
    await g.battle(["analbis", "analbis"], { noFlee: true });
    await g.toast("🏃 W głąb! Korytarz na północy, potem na wschód i znowu na północ.");
  },

  async komnata(g) {
    await g.say("bomba", "Może do komnaty?", "0252");
    await g.say("bomba", "Wbiegłem jako pedał, ale moja dupa jest ciasna jak po praniu, a wasze matki to pedał.", "0253");
    await g.say("bomba", "Przygotować się!", "0254");
    await g.say("bomba", "Gdy będzie ich za dużo, ładujcie ślepaki.", "0255");
    await g.say("bomba", "Może przestraszą się huku.", "0256");
    await g.pic("s14_horda");
    await g.n("Do komnaty wjeżdża kulig. Na saniach — Analbis w złotej koronie.");
    await g.pic(null);
    await g.battle(["analbis", "krol", "analbis"], { noFlee: true, music: "boss" });
    g.set("komnata");
    await g.pic("s14_horda");
    await g.n("Kolejne Analbisy wlewają się do komnaty… i nagle padają na kolana.");
    await g.say("bomba", "Co jest, kurwa?", "0257");
    await g.say("bomba", "Nie atakują!", "0258");
    await g.say("bak", "Musieli usłyszeć, jak mówił pan o ślepakach, i spasowali.", "0259");
    await g.say("bak", "Albo sfolgowali, lub zwyczajnie zdryfili.", "0260");
    await g.say("bak", "Patrzcie!", "0261");
    await g.pic("s14_sarkofag");
    await g.say("bomba", "Bingo!", "0262");
    await g.say("bomba", "Tak jak myślałem, dzięki tej trumnie nie atakują nas te skurwysyny.", "0263");
    await g.say("bak", "Leżą na glebie zupełnie jak w tym filmie.", "0264");
    await g.say("bak", "Jaki to był tytuł?", "0265");
    await g.say("bak", "No ten, kurwa.", "0266");
    await g.say("bak", "O, aż mi się srać zachciało.", "0267");
    await g.say("bak", "Panie kapitanie, a może by ich tak nastraszyć i to wypierdolić?", "0268");
    await g.say("bomba", "Wypierdolimy w kosmos.", "0269");
    await g.say("sram_krew", "Dobrze, że nie w du…", "0270");
    await g.pic("s14_trumna");
    await g.n("Wynosicie trumnę faraona na rękach, przez morze klęczących Analbisów, prosto do Orła 1.");
    await g.pic("s15_kokpit");
    await g.say("bomba", "Panie admirale, melduję wykonanie zadania.", "0271");
    await g.pic("s15_krotkofalowka");
    await g.say("krotkofalowka", "Co z archeologami?", "0272");
    await g.say("bomba", "Nie żyją.", "0273");
    await g.say("krotkofalowka", "Wiedziałem!", "0274");
    await g.say("krotkofalowka", "Mumia faraonu robota istnieje!", "0275");
    await g.say("krotkofalowka", "Jak zabiliście Drakulę?", "0276");
    await g.say("krotkofalowka", "Albo nie, to ja sam powiem.", "0277");
    await g.say("krotkofalowka", "Co to było na wampiry?", "0278");
    await g.say("krotkofalowka", "Brukiew!", "0279");
    await g.say("krotkofalowka", "Tfu, rzodkiew!", "0280");
    await g.say("bomba", "Mniej więcej tak było.", "0281");
    await g.say("bomba", "Co mamy z nimi zrobić?", "0282");
    await g.say("bomba", "Wypierdolić w kosmos?", "0283");
    await g.say("krotkofalowka", "O kurwa, to macie go ze sobą?", "0284");
    await g.say("krotkofalowka", "Ale zajebiście!", "0285");
    await g.say("krotkofalowka", "Dawać go tutaj!", "0286");
    await g.say("krotkofalowka", "Kurwaaaa!", "0287");
    await g.say("krotkofalowka", "Jaram się.", "0288");
    await g.say("krotkofalowka", "Faraon Mumia znowu rozpierdala cały kosmos III… Akcja!", "0289");
    await g.pic(null);
    g.set("koniec");
    await g.end(1);
  }
};

const KSIEZYC_HOOKS = {
  async onSugar(b, foe, item) {
    foe.sugar = (foe.sugar || 0) + 1;
    if (foe.sugar === 1) {
      await b.g.say("ksiezyc", "I co teraz powiesz, cukrzyco?", "0155");
      await b.g.say("ksiezyc", "Łyso ci?", "0156");
      await b.g.say("ksiezyc", "Będę jadł, co chcę!", "0157");
    } else if (foe.sugar === 2) {
      await b.g.say("ksiezyc", "Na dokładkę ptasie mleczko!", "0158");
    } else {
      await b.g.say("ksiezyc", "I szklaneczka syropu.", "0159");
    }
    const dmg = foe.sugar >= 3 ? foe.hp : Math.round(foe.maxHp * 0.35);
    await b.damage(foe, dmg, { label: "🍬 CUKIER" });
  },
  async onFoeDeath(b, foe) {
    await b.g.say("ksiezyc", "O kurwa.", "0160");
    b.setImg("s07_wybuch");
    b.shake();
  }
};

const POTWOR_HOOKS = {
  async afterAction(b) {
    const foe = b.foes[0];
    if (!b.state.swallowed && foe.hp > 0 && foe.hp <= foe.maxHp * 0.5) {
      b.state.swallowed = true;
      b.setImg("s12_janusz_w_srodku");
      b.shake();
      await b.log("Potwór łapie Janusza i połyka go w całości!");
      b.hero("sram").gone = true;
      b.addSkill("bomba", "nozyk");
      await b.g.toast("🔪 Bomba ma nowy rozkaz: „Janusz! Nożyk!”");
      b.render();
    }
  },
  async special(b, actor, skill, target) {
    if (skill.special !== "nozyk") return false;
    await b.g.say("sram", "Co?!", "0227");
    await b.g.say("sram", "A, kumam.", "0228");
    b.setImg("s12_krew");
    const sram = b.hero("sram");
    sram.gone = false;
    sram.hp = Math.max(1, sram.hp);
    sram.sprite = "sram_krew";
    b.removeSkill("bomba", "nozyk");
    await b.damage(target, target.hp, { label: "🔪 OD ŚRODKA", crit: true });
    return true;
  }
};
