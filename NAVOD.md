# Zpěvník – návod

Celá aplikace je jeden soubor `index.html` (~65 kB). Nic se neinstaluje, nepotřebuje internet ani server.
Písně se ukládají v prohlížeči (localStorage), sto písní zabere řádově stovky kB.

## Na počítači
Otevři `index.html` v prohlížeči (Chrome, Edge, Firefox, Safari). Doporučuju si ho dát do záložek.

## Na mobilu – dvě možnosti

**A) Jeden soubor (nejjednodušší, Android)**
V aplikaci *⇅ Data → Stáhnout aplikaci i s písněmi (.html)*. Vznikne jeden soubor s aplikací i všemi písněmi.
Pošli si ho do telefonu a otevři v Chrome/Firefoxu. Při dalším otevření novější verze se písně sloučí.
(Na iPhonu se HTML ze Souborů otevírá jen jako náhled – tam použij variantu B.)

**B) Jako „aplikace na ploše“ s offline režimem (Android i iPhone)**
Nahraj celou složku (`index.html`, `sw.js`, `manifest.webmanifest`, `icon.svg`) na libovolný statický hosting
zdarma (např. Netlify Drop – stačí přetáhnout složku, nebo GitHub Pages). Adresu otevři v mobilu
a dej *Přidat na plochu*. Po prvním otevření funguje i bez internetu.
Písně si do mobilu dostaneš importem zálohy (.json) – na hostingu žádné písně nejsou, zůstávají jen v zařízení.

## Přenos mezi zařízeními
*⇅ Data → Záloha (.json)* na jednom zařízení, *Importovat* na druhém. U každé písně vyhrává novější verze
(takže poznámky připsané v mobilu se přenesou zpět do počítače).

## Automatická synchronizace (Mac ↔ iPhone)
Tlačítko **☁** nahoře → podle návodu si na GitHubu vytvoř přístupový klíč jen s oprávněním *gist* a vlož ho → *Připojit*.
Na dalších zařízeních vlož stejný klíč, aplikace si svůj gist najde sama. Pak se synchronizuje samo:
při spuštění, pár sekund po každé změně, při návratu do aplikace, po připojení k internetu a každých 5 minut.
U každé písně vyhrává novější verze, smazaná píseň zmizí všude (pokud ji mezitím jinde neupravíš).
Ikona ukazuje stav: ☁ ✓ aktuální, ☁ … probíhá, ☁ ⨯ offline, ☁ ! chyba (klikni pro detail).
Gist je zároveň automatická záloha – na GitHubu je u něj celá historie verzí.
Klíč zůstává jen v zařízení (nejde do zálohy ani do exportu aplikace).

## Píseň z webu (např. na jam session)
Píseň, která má jen akordy, má nahoře tlačítko **🌐 Doplnit text z webu** (jinak v nabídce ⋯): samo vyhledá název a vybraná verze nahradí text i akordy. Název, interpret a seznamy zůstanou. Takové písně najdeš tlačítkem **Bez textu** nad seznamem písní.

Tlačítko **🌐 Z webu** nahoře. Jsou tři cesty:

**1. Hledání podle názvu** – napiš název (případně i interpreta) a klepni na **🔍 Hledat**. Výsledky ze supermusic.cz, akordy.kytary.cz a velkyzpevnik.cz se ukážou najednou pod sebou. Klepni na verzi, kterou chceš, zkontroluj náhled a dej **Uložit**. Když se nelíbí, klepni na jinou.

**2. Adresa stránky z jakéhokoli webu** – najdi píseň v prohlížeči, zkopíruj adresu stránky a vlož ji do pole pro hledání (nebo klepni na **📋 Vložit**). Zpěvník stránku stáhne a píseň s akordy z ní vybere sám.

**3. Zkopírovaný text** – pro weby, které stahování nepustí (např. **Ultimate Guitar** a **pisnicky-akordy.cz** mají ochranu proti robotům). Tlačítka *Hledat jinde* web rovnou otevřou. Zkopíruj text písně i s akordy a klepni na **📋 Vložit** (na iPhonu potvrď bublinu *Vložit*). Akordy mohou být na řádku nad textem nebo v [hranatých závorkách].

**4. PDF** – **📄 Z PDF** v ručním vkládání, nebo **⇅ Data → Píseň z PDF**. Funguje PDF, ve kterém je text (z Wordu, vytištěné z webu, zpěvník), i ve dvou sloupcích; akordy nad řádkem se umístí podle polohy na stránce. Když je v PDF víc písní, vybereš si, které uložit. Naskenované stránky, fotky a noty appka nepřečte a řekne to. Soubor zůstává v zařízení, nikam se neposílá. Čtečka (pdf.js od Mozilly) se stáhne při prvním použití, pak funguje i bez signálu.

Název a interpret se doplní samy, refrény (R:, ®:, [Chorus]) a čísla slok se rozpoznají. **Uložit** píseň otevře a díky synchronizaci se objeví i na ostatních zařízeních. **Uložit a upravit** ji rovnou otevře v editoru.

Rozpracovaný text si okno pamatuje, takže nevadí přepínat mezi Safari a zpěvníkem. Uložené písně fungují i bez signálu, hledání a stahování signál potřebuje.

Stránky stahuje malý prostředník na Cloudflare (`worker.js`, Worker „zpevnik“, bezplatný tarif). Po změně `worker.js` je potřeba kód nasadit znovu v Cloudflare (Workers & Pages → zpevnik → Edit code → Deploy).

## Seznamy (např. na potlach)
Pod hledáním je výběr seznamu: **Všechny písně**, tvoje seznamy a **＋ Nový seznam…**. Vybraný seznam ukáže jen svoje písně, hledá se pak jen v něm a volba se pamatuje.
- **✎** vedle výběru: přidat nebo odebrat písně, přejmenovat, smazat seznam (písně ve zpěvníku zůstanou).
- V písni **⋯ → ☰ Zařadit do seznamu…**. Píseň může být ve více seznamech.
- **🖨 Tisk / PDF** má předvybrané písně z právě zobrazeného seznamu.
- Zařazení je uložené v písni (`{x_list: Potlach; Dovolená}`), takže se synchronizuje a je i v záloze.

## Nezhasínání obrazovky
Dokud je zpěvník otevřený a vidět, obrazovka sama nezhasne ani se nezamkne (iPad, iPhone i počítač). Boční tlačítko zařízení zamkne vždy a po přepnutí do jiné aplikace platí běžné nastavení. Vypíná se v **⚙ Nastavení**, kde je i vidět, jestli to právě funguje. V ikoně na ploše je potřeba iPadOS / iOS 18.4 nebo novější.

## Velké zobrazení (na pódium)
Tlačítko **⛶ VELKÉ** nad písní (na počítači i klávesa V) ukáže píseň přes celou obrazovku co největším písmem, bez tabů, diagramů a poznámek.
- Ukáže se **celá píseň**: všechny sloky a refrény za sebou, jak se hrají. Sloky jsou očíslované S1, S2, S3… Sloka zapsaná bez akordů má u názvu třeba **jako S1** = stejné akordy jako první sloka.
- Akordy, které v textu chybí, zpěvník **doplní podle první oakordované sloky** (podle slabik). Jsou tlumenější, protože je to odhad; na přesném místě se můžou o slabiku lišit. Do uloženého textu se nic nezapisuje.
- Nahoře se přepíná **Celá** / **Šipky** / **Pod sebou** / **Zkráceně**, volba se pamatuje.
- **⇢ Připravit šipky** (v písni vedle VELKÉ, když píseň ještě nemá označené části; jinak **⋯ → Rozebrat pro šipky**; u písně z webu rovnou **Uložit a připravit šipky**): píseň se rozebere na sloky, refrény, bridge a mezihry a ukáže se návrh. Typ části změníš v nabídce, **1×** říká, kolikrát se hraje, ťuknutím na řádek od něj začne nová část, **⤒ Spojit s předchozí** části spojí. Kde chybí akordy, doplní se podle oakordované části (odhad, jde vypnout). Nic se nezapíše, dokud nedáš **Uložit a ukázat šipky**; zpátky vede **↺ Původní zápis** v tomtéž okně (jen na zařízení, kde byl rozbor uložen).
- **Šipky**: každá část má svůj rámeček a mezi nimi jsou nakreslené šipky, kudy se jde. Sloky se stejnými akordy jsou v jednom rámečku pod sebou, každá svou barvou. Když se sloka liší jen akordem či dvěma, je tam taky a na řádku, kde se liší, má nad svým textem vlastní akordy: menší a svojí barvou, takže stačí číst jeden řádek (v **Jen akordy** jsou vypsané pod řádkem, třeba **S6: H7**). Šipka bez popisku platí vždy. **po 1., 2.** = tudy po prvním a druhém zahrání té části, **po S2, S3** = tudy po druhé a třetí sloce. Do rámečku slok se vracíš na další sloku v pořadí. Když se celé kolečko opakuje (třeba sloka – bridge – sloka – refrén a znovu), má každé místo v kolečku svůj rámeček a zpátky na začátek vede jediná šipka: první průchod čteš první barvou, druhý druhou. Nad řádkem bez akordové značky se zopakuje akord, který tam zní dál. **■ konec** v záhlaví = tady píseň končí. Vlevo nahoře je celé pořadí. Refrény, které se liší jen pár slovy, se berou jako jeden (vypíše se první). U dlouhých písní jsou krátké mezihry rovnou v rámečku slok (**po S1: F Bb C F**) a písmo i řádky jsou menší, aby se píseň vešla na jednu stranu. Sloka označená **+** je navíc a v nahrávce se nezpívá (v zápisu je jako Additional Verse). Co se ani tak nevejde (hlavně na telefonu), je na víc stran, každá má svoje šipky a **➜ další strana** ukazuje, odkud se pokračuje; listuje se klepnutím.
- **Pod sebou**: akordy jsou jen jednou a pod nimi texty všech slok se stejnými akordy, každá sloka svou barvou (stejnou barvu má štítek S1, S2…). Vlevo nahoře je pořadí, jak se části hrají. Sloka s jinými akordy se vypíše zvlášť.
- Ve zkrácené verzi je každá část jednou: S = sloka, R = refrén. Když mají sloky různé akordy, jsou tam S1, S2… **2×** u části = hraje se dvakrát za sebou, než přijde jiná (třeba dvě sloky a pak refrén); **poprvé 2×** nebo **naposled 2×** = jen tehdy. Když to z textu není jasné, nepíše se nic.
- Ve zkrácené verzi je nahoře vlevo **↻ celé 3×** = to, co vidíš, se zahraje třikrát dokola. **↻ S R 2×, pak S** = dvakrát sloka a refrén, na konec ještě sloka.
- Když je sloka a refrén popletený, píseň nemá části označené a zpěvník je odhaduje. Oprava: **Upravit**, klepni do odstavce a pak nahoře na **Sloka** nebo **Refrén**.
- U předehry, mezihry, dohry a sóla jsou jen akordy, text se nepíše.
- **−/+** transponuje, mezi nimi je aktuální tónina.
- Akordy jsou velké, text pod nimi drobnější – ukazuje, kde se akord mění.
- Změna tóniny uprostřed písně je **růžově** (štítek i rámeček části): **▲ +1** = od téhle části o půltón výš, **▼ −1** = níž, **→ G** = přechod do G. Akordy jsou už vypsané v nové tónině.
- **Jen akordy** schová text a akordy ještě zvětší.
- Drobné odchylky mezi slokami se ve zkrácené verzi nezobrazují; sloka s jiným basovým tónem se vypíše zvlášť (S2).
- Řádky písně se nelámou, písmo se jim přizpůsobí. Zalomí se jen tehdy, když by bylo nečitelně malé.
- Na iPadu je píseň **na jedné straně** (na telefonu mohou mít dlouhé písně dvě). Když je to těsné, opakovaný refrén se vypíše jen poprvé a dál je jen jeho štítek (**R Refrén stejný**). Na víc stran se rozdělí jen extrémně dlouhá píseň (nahoře je třeba 1/3), listuje se klepnutím.

## Formát písní (ChordPro)
```
{title: Název}
{artist: Interpret}
{key: G}
{capo: 2}

{sov: 1.}
[G]Text s [D]akordy v [Emi]závorkách
{eov}

{soc: R:}
[C]Refrén [G]…
{eoc}

{chorus: R:}          ← odkaz „zopakuj refrén“
{c: 2× dokola}        ← komentář
{x_note: ⏸ stopka}    ← moje poznámka k následujícímu řádku
{new_page}            ← při tisku vynutí novou stránku
```
Text zkopírovaný z webu ve tvaru „akordy na řádku nad textem“ převede tlačítko *⇄ Akordy nad textem → ChordPro*
v editoru (a automaticky i při importu .txt).

Tlačítka *Sloka* a *Refrén* v editoru označí odstavec, ve kterém je kurzor (nebo označený text). Když už označený je, přeznačí ho.

## Tisk / PDF
*🖨 Tisk / PDF* → zvol papír, sloupce, písmo a písně → *Vytvořit náhled* → *Tisk / Uložit jako PDF*
(v dialogu tisku zvol „Uložit jako PDF“, okraje „Žádné“/„Výchozí“, měřítko 100 %).
Aplikace sama rozloží stránky: sloka se nikdy nerozdělí, píseň, která se vejde na sloupec/stránku,
se nerozdělí, a obsah dostane čísla stran.

## Basa
Tlačítko **𝄢** v písni zapne basové taby (EADG). Generují se z akordů podle zvoleného vzoru – jeden akord = jeden takt,
tab je nad každým řádkem textu (nebo souhrnně u sloky – volba v liště basy). Když řádek začíná bez akordu,
doplní se na začátek akord, který pokračuje z předchozího řádku – označený v závorce, např. (G). Vzor se vybírá nahoře nad písní
(kořen–kvinta, oktávy, rozklad, walking, valčík…) nebo se napíše vlastní:
`1` kořen, `3` tercie, `5` kvinta, `7` septima, `8` oktáva, `5,` = o oktávu níž, `>` = přechodový tón k dalšímu akordu, `-` = drž.
Uloží se do písně jako `{x_bass_pattern: 1 - 5, -}`.
Vzory jsou rozdělené do skupin **Základní**, **Walking** (rozklady, stupnice, chromatické přechody, dvoutaktové varianty),
**Blues a boogie** (boogie-woogie v osminách, shuffle, blues walking, pomalé a mollové blues),
**Swing a ragtime** (two-beat, charleston, ragtime, stride, swing walking – zapnou swing), **Polka (2/4)**
(um-pa kořen–kvinta / tercie, dechovka – nastaví písni takt `{time: 2/4}`; běh do dalšího akordu jde přes poslední dva takty) a **Valčík**.
Ve vlastním vzoru navíc: `2` `4` `6` stupně, `b`/`#` = o půltón níž/výš (`1 #2 3 5`), `>5` = přechod přes kvintu dalšího akordu,
`>s` = celým tónem k dalšímu akordu, `|` = střídání variant takt po taktu (`1 2 3 5 | 6 5 3 >`).
**Takt** písně se volí roletkou v liště basy (2/4, 3/4, 4/4, 2/2, 5/4, 6/8, 9/8, 12/8) a uloží se jako `{time: 6/8}`.
Ve 6/8, 9/8 a 12/8 se počítá po houpavých dobách (tečkovaná čtvrťová, tempo ♩.=). Když vzor do nového taktu nesedí,
nahradí se základním vzorem taktu; vzory valčíku, polky a 6/8 nastaví takt samy.
Vzor s 8 kroky se hraje v osminách. Zaškrtávátko **swing** (uloží se do písně jako `{x_swing: ano}`) hraje osminy houpavě
(triolově) – blues vzory ho zapnou samy.

**Chytré přechody** (zaškrtávátko v liště basy, standardně zapnuté):
- *Dva akordy v taktu* (½, ¼): u walking a boogie vzorů zahraje kořen a hned vede do dalšího akordu – po stupnici,
  chromaticky, nebo obklíčením cílového tónu (tón nad a pod) – a druhý akord stejně vede do toho následujícího.
- *Akord přes víc taktů* (`×2`, `×4` nebo stejný akord víckrát za sebou, i přes konec řádku): poslední takt dostane
  **turnaround** – běh do dalšího akordu (folk G×2 → C: `G - A H`, walking: `G A B H`, boogie dojede osminami k dalšímu kořeni).
  Ve walking vzorech se prostřední takty obmění (z oktávy dolů) a místo opakovaného tónu jde přechod zpět na vlastní kořen.
- Bez zaškrtnutí se vzor hraje doslova, jak je napsaný.
Vlastní basový vzor nad konkrétní řádek: režim ✎ → klik na řádek → „Basový vzor nad řádkem“ (uloží se jako `{x_bass: …}`).
Při tisku zaškrtni „Basové taby“.
Počet taktů akordu: klikni v písni na basový tab nad řádkem a u každého akordu vyber ¼, ½, 1, 2, 3, 4, 6 nebo 8 taktů.
Uloží se nad řádek jako `{x_bars: 2 1 ½}` (pořadí = akordy v tabu, včetně pokračujícího akordu v závorce).
Přechodový tón `>` se hraje jen v posledním taktu akordu, půl taktu = první polovina vzoru, čtvrt taktu = první čtvrtina (u vzoru na 4 doby jedna doba).
Kontrabas: v liště basy přepni „Baskytara“ → „Kontrabas“. Tab pak drží ruku v nízkých polohách (do 4.–5. pražce),
upřednostňuje prázdné struny a hlubší oktávu a pod tabem ukáže řádek **P** s prstokladem 1-2-4 (0 = prázdná struna).

### Přehrání tabu
**▶ Přehrát basu** v liště basy zahraje celou píseň (s jedním taktem odpočítávání; refrén `{chorus}` se přehraje znovu).
Tlačítko **▶** vedle tabu přehraje jen ten řádek, kurzor ukazuje právě hraný tón. Tempo `♩=` se ukládá do písně (`{tempo: 96}`),
takt bere z `{time: 3/4}` (jinak 4/4). Zaškrtávátka: *metronom* (klik na každou dobu), *řádek dokola* (pro cvičení).
Zvuk (volba *zvuk: kontrabas / baskytara*) se syntetizuje přímo v prohlížeči, funguje i offline. Nejhlubší tóny kontrabasu z reproduktoru mobilu skoro neuslyšíš – na sluchátka nebo reprák je to mnohem lepší. Na iPhonu hraje i s tichým režimem (Safari 17+), jinak vypni přepínač ticha.

### Ruční úprava tabu
Tlačítko **✎** vedle tabu otevře mřížku: každý takt má řádky G D A E a políčka pro doby. Klikni do políčka a napiš
číslo pražce (0 = prázdná struna) – tón hned zazní. Prázdné políčko = drž předchozí tón. Šipky přesouvají, mezerník přehraje.
U taktu jde změnit název akordu, dělení (4 kroky = čtvrtky, 8 = osminy…) a délku (celý / ½ / ¼), přidat nebo smazat takt.
*↺ Ze vzoru* vrátí vygenerovaný tab. Uloží se nad řádek jako `{x_btab: D: A5 - E0 - | G: E3 - D5 -}`
(struna + pražec, `-` drž, `|` další takt) a jde to psát i ručně v editoru. Vlastní tab je v písni označený „✎ vlastní“
a při transpozici se posune spolu s akordy.
