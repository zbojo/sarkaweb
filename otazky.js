// Otázky a odpovede: používa index.html (záložka Otázky) aj raw.html
window.QA=[
 ['Základy HTML',[
  ['Čo je HTML a čo je CSS?','HTML (HyperText Markup Language) je značkovací jazyk, ktorý opisuje obsah a štruktúru stránky. CSS určuje jej vzhľad (farby, písmo, okraje, rozloženie).'],
  ['Z čoho sa skladá element? Ukáž na príklade.','`<p class="uvod">Text</p>`: začiatočná značka `<p>`, atribút `class` s hodnotou `uvod`, obsah `Text` a koncová značka `</p>`.'],
  ['Aký je rozdiel medzi párovou a nepárovou značkou? Uveď príklady.','Párová má začiatok aj koniec: `<p></p>`, `<a></a>`, `<table></table>`, `<video></video>`. Nepárová má iba začiatok: `<img>`, `<meta>`, `<link>`, `<source>`, `<br>`.'],
  ['Čo je atribút? Uveď aspoň 5 atribútov.','Doplňujúca informácia v začiatočnej značke v tvare `meno="hodnota"`. Napr. `href`, `src`, `alt`, `class`, `id`, `target`, `rel`, `type`, `controls`, `rowspan`, `colspan`.'],
  ['Ako sa píše komentár v HTML a na čo slúži?','`<!-- komentár -->`. Prehliadač ho nezobrazí. Slúži na poznámky v kóde alebo na dočasné vypnutie časti kódu.'],
  ['Čo znamená, že značky sa správne vnárajú?','Značka otvorená ako posledná sa zatvára ako prvá: `<p><span>…</span></p>` je správne, `<p><span>…</p></span>` je zle.']]],
 ['Kostra stránky',[
  ['Napíš kostru HTML dokumentu.','`<!DOCTYPE html>`, `<html lang="sk">`, v ňom `<head>` (meta charset, meta viewport, title, link) a `<body>` s obsahom, nakoniec `</html>`.'],
  ['Čo patrí do head a čo do body?','Do `head` informácie o stránke, ktoré nevidno: meta, title, link na CSS. Do `body` všetko viditeľné: header, nav, main, article, footer, obrázky, tabuľky…'],
  ['Na čo je meta charset="UTF-8" a meta viewport?','`charset="UTF-8"` zabezpečí správne znaky a diakritiku. `viewport` zabezpečí správne zobrazenie na mobile.'],
  ['Kde sa zobrazí obsah značky title?','Na karte (tabe) prehliadača a v záložkách, nie na samotnej stránke.'],
  ['Čo určuje atribút lang?','Jazyk obsahu stránky, napr. `lang="sk"` alebo `lang="en"`. Pomáha čítačkám a prekladačom.']]],
 ['Text, div a span',[
  ['Aký je rozdiel medzi h1 a h2?','`h1` je hlavný nadpis (najdôležitejší), `h2` nadpis nižšej úrovne, napr. časti stránky. Nadpisy idú od h1 po h6.'],
  ['Aký je rozdiel medzi blokovým a riadkovým prvkom?','Blokový začína na novom riadku a zaberie celú šírku (div, p, h1, section). Riadkový ostáva v riadku textu (span, a, img).'],
  ['Aký je rozdiel medzi div a span?','Obe nemajú význam, sú to obaly. `div` je blokový (každý na novom riadku), `span` riadkový (napr. autor a dátum vedľa seba v texte).'],
  ['Čo je Lorem ipsum?','Výplňový text, ktorý drží miesto, kým nie je hotový skutočný obsah.']]],
 ['Sémantika',[
  ['Čo je sémantická značka a prečo ju používať?','Značka, ktorá hovorí, čo obsah znamená. Pomáha čítačkám obrazovky, vyhľadávačom a robí kód prehľadnejším.'],
  ['Vymenuj sémantické značky a ich význam.','`header` hlavička, `nav` navigácia, `main` hlavný obsah, `article` samostatný celok, `section` tematická časť, `footer` pätička.'],
  ['Aký je rozdiel medzi article a section?','`article` je samostatný celok, ktorý dáva zmysel aj osamote (článok). `section` je tematická časť väčšieho celku.'],
  ['Môže byť header a footer aj vnútri article?','Áno. Vtedy je to hlavička (nadpis, autor, dátum) a pätička (napr. likes) článku, nie celej stránky.'],
  ['Koľko main môže mať stránka?','Jeden viditeľný `main`, lebo označuje hlavný jedinečný obsah.'],
  ['Načrtni štruktúru stránky blogu so sémantickými značkami.','`body` → `header` (s `nav`) → `main` (viac `article`, každý s `header`, `section`, `footer`) → `footer`.']]],
 ['id a class',[
  ['Aký je rozdiel medzi id a class?','`id` je jedinečné (iba jeden prvok na stránke), v CSS `#meno`, dá sa naň odkázať kotvou. `class` môže mať veľa prvkov, v CSS `.meno`.'],
  ['Prečo majú všetky články rovnakú triedu a nie rovnaké id?','Lebo majú vyzerať rovnako a trieda sa môže opakovať. Rovnaké id smie byť na stránke iba raz.'],
  ['Môže mať prvok viac tried? A id aj class naraz?','Áno. Triedy sa oddelia medzerou: `class="btn detail-btn"`. Prvok môže mať aj `id` aj `class` naraz.']]],
 ['Odkazy',[
  ['Ako sa píše odkaz?','`<a href="cieľ">text odkazu</a>`. `href` je cieľ, text medzi značkami je to, na čo sa klikne.'],
  ['Aký je rozdiel medzi absolútnou a relatívnou adresou?','Absolútna obsahuje protokol a doménu (`https://google.com`). Relatívna je cesta od priečinka aktuálnej stránky (`kontakt.html`, `styles/main.css`).'],
  ['Ako funguje kotva index.html#article-04?','Otvorí index.html a posunie stránku na prvok s `id="article-04"`. Na tej istej stránke stačí `href="#article-04"`.'],
  ['Čo urobí target="_blank" a čo sa stane pri "__blank"?','`_blank` otvorí odkaz v novej karte. `__blank` (dva podčiarkovníky) je len meno okna: prvý klik otvorí novú kartu, ďalšie kliky použijú tú istú.'],
  ['Ako spravíš odkaz, ktorý vyzerá ako tlačidlo?','Dáš mu triedu, napr. `<a href="detail.html" class="detail-btn">Detail</a>`, a v CSS ho naštýluješ (pozadie, padding, border, border-radius).']]],
 ['Tabuľky',[
  ['Čo znamenajú značky table, tr, th, td?','`table` = tabuľka, `tr` = riadok, `th` = hlavičková bunka (tučná, centrovaná), `td` = dátová bunka.'],
  ['Čo robí colspan a rowspan?','`colspan` roztiahne bunku cez viac stĺpcov (do šírky), `rowspan` cez viac riadkov (do výšky).'],
  ['Ako zistíš, koľko stĺpcov má tabuľka?','V jednom riadku spočítaš bunky, pričom bunka s `colspan="2"` sa ráta za 2. Napr. 1 + 2 + 2 + 1 = 6.'],
  ['Prečo bunku s rowspan="2" nepíšeš znova do ďalšieho riadku?','Lebo miesto v ďalšom riadku už zaberá. Keby si ju tam napísal, pribudol by stĺpec navyše a tabuľka by sa rozpadla.'],
  ['Ako pridáš tabuľke čiary a prečo sa používa border-collapse?','V CSS `table, th, td { border: 1px solid black; }`. Každá bunka má vlastný rámik, takže vzniknú dvojité čiary. `border-collapse: collapse;` ich zlúči do jednej.'],
  ['Čo môže byť v bunke tabuľky?','Text, obrázok (`img`), odkaz (`a`), aj iné prvky.']]],
 ['Obrázky, video, audio',[
  ['Aké atribúty má mať img a na čo sú?','`src` = adresa obrázka, `alt` = náhradný text (keď sa obrázok nenačíta, pre čítačky a vyhľadávače). Voliteľne `width`/`height`.'],
  ['Odkiaľ môže byť obrázok?','Z internetu cez absolútnu URL (`https://…/foto.jpg`) alebo zo súboru v projekte cez relatívnu cestu (`media/foto.jpg`).'],
  ['Napíš kód videa, ktoré sa samo spustí, je stlmené, opakuje sa a má ovládanie.','`<video controls autoplay muted loop>` `<source src="media/promo.mp4" type="video/mp4">` Your browser does not support the video tag. `</video>`'],
  ['Vysvetli atribúty controls, autoplay, muted, loop.','`controls` ovládacie prvky, `autoplay` samo sa spustí, `muted` stlmené, `loop` prehráva dookola.'],
  ['Prečo sa autoplay píše spolu s muted?','Prehliadače automaticky spustia iba stlmené video alebo audio, aby neobťažovali zvukom.'],
  ['Na čo je značka source a atribút type?','`source` určuje súbor (`src`) a jeho formát (`type`). Zdrojov môže byť viac a prehliadač zoberie prvý, ktorý vie prehrať.'],
  ['Kedy sa zobrazí text „Your browser does not support…“?','Iba keď prehliadač nepodporuje značku video alebo audio.'],
  ['Aký type má MP4 video a MP3 zvuk?','`video/mp4` a `audio/mpeg`.'],
  ['Môže audio prehrávať internetové rádio?','Áno, `src` môže byť URL živého streamu, napr. `https://…/radio.mp3`.'],
  ['Čo sa stane, ak audio nemá controls?','Prehrávač nebude na stránke vidieť a používateľ ho nemôže spustiť.']]],
 ['CSS',[
  ['Akými tromi spôsobmi môžeš pridať CSS?','Externý súbor cez `<link rel="stylesheet" href="…">`, značka `<style>` v head, atribút `style` priamo na prvku.'],
  ['Ako vyzerá CSS pravidlo?','`selektor { vlastnosť: hodnota; }`, napr. `p { color: red; }`.'],
  ['Ako vyberieš v CSS všetky odseky, prvky s triedou a prvok s id?','`p`, `.trieda` (bodka), `#id` (mriežka). Odkazy v navigácii: `nav a`.'],
  ['Stránka pripája tri CSS súbory. Ktorý vyhrá, ak nastavujú to isté?','Ten, ktorý je pripojený neskôr (pri rovnako silnom pravidle). Preto ide všeobecný súbor prvý a súbor konkrétnej stránky posledný.'],
  ['Čo sa stane, keď je v href zlá cesta k CSS?','Štýl sa nenačíta a stránka sa zobrazí bez štýlov. Chyba sa na stránke nevypíše.'],
  ['Ako zapíšeš rámik a čo znamenajú jeho časti?','`border: 2px solid black;` = hrúbka, štýl (solid, dashed, dotted, double), farba.'],
  ['Aký je rozdiel medzi padding a margin?','`padding` je vnútorný okraj (medzi rámikom a obsahom), `margin` vonkajší okraj (medzi prvkom a okolím).'],
  ['Ako zaoblíš rohy a ako zrušíš podčiarknutie odkazu?','`border-radius: 10px;` a `text-decoration: none;`.'],
  ['Ako zmeníš farbu textu, pozadia a veľkosť písma?','`color`, `background-color`, `font-size`.']]],
 ['Nástroje',[
  ['Na čo je VS Code a Live Server?','VS Code je editor kódu. Live Server je jeho doplnok, ktorý spustí stránku na lokálnom serveri (127.0.0.1:5500) a po uložení ju sám obnoví.'],
  ['Aké skratky vo VS Code poznáš?','`Ctrl + Shift + X` doplnky (Extensions), `Ctrl + Shift + P` paleta príkazov (Open With Live Server).'],
  ['Ako sa zvyčajne organizujú súbory webu?','HTML stránky v hlavnom priečinku, CSS v `styles/`, obrázky, videá a zvuky v `media/`.']]]
];
