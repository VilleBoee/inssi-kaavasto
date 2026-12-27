import type { Copy } from "./types";

/** Longer HTML chapters. Code spans use §like this§ so the text can live in a template literal. */
export const HTML_CHAPTERS: Record<string, Copy> = {
  kuva: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

Kuva kurssisivulla ei ole merkkijono, jonka tulostat silmukassa. Selain rakentaa [[dokumenttipuu|document tree]]n: puun, jonka solmut ovat elementtejä. §img§ on yksi solmu. C++-ohjelmassa ei ole tällaista puuta. Muuttuja nimeää muistipaikan, taulukko on peräkkäinen lohko, ja tiedosto avautuu vain, jos funktiosi avaa sen. Selain lukee merkinnän, luo solmun heti ja pitää sen, vaikka kuvan tavut olisivat vielä matkalla. Haku on erillinen pyyntö. Kun tavut saapuvat, sama solmu näyttää kuvan. Jos polku on väärä, solmu ei katoa. Paikalle jää rikkinäinen kuva ja korvaava teksti.

Tämän sivun aihe on tasavirtapiiri. Jännite on suure U, ja sen yksikkö on voltti, tunnus V. Resistanssi on R. Ohmin laki kirjoitetaan U = R * I. Älä anna suureelle nimeä V, koska V on yksikkö. Kaavio kertoo, missä vastus ja ledi ovat. Kappale kertoo lukemat. Kuva ei laske virtaa eikä säilytä lukua niin, että ohjelma voisi lukea sen muuttujana.

>> Jos vaihdat tiedoston myöhemmin, solmun paikka tekstin joukossa säilyy. HTML tallentaa viitteen, ei kuvan tavuja. Selain pyytää tavut uudelleen, ellei välimuisti jo pidä niitä.

## Esimerkki rivi riviltä

Esimerkki on lyhyt, koska kuvan merkitys on kahdessa attribuutissa ja sitä seuraavassa kappaleessa.

§<img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">§

§<p>Kytkentäkaavio.</p>§

§img§ on *tyhjä elementti*. Sillä ei ole lapsia eikä lopputagia. Älä kirjoita §</img>§. Sisältö ei ole tekstiä tagien välissä, vaan tiedosto, jonka selain hakee.

§src§ on polku. Tässä tiedosto §kytkenta.png§ on samassa kansiossa sivun kanssa. Polku on suhteellinen, samaan tapaan kuin avaisit tiedoston nykyisestä työhakemistosta. Jos kuva on alakansiossa, kansion nimi kuuluu polkuun. Väärä polku ei kaada sivua poikkeuksella. Selain näyttää rikkinäisen kuvan ja §alt§-tekstin.

§alt§ on [[korvaava teksti]], ei näkyvä kuvateksti. Ruudunlukija lukee sen, ja se näkyy, jos tiedosto puuttuu. Hyvä teksti sanoo, mitä kuvassa on: vastus ja ledi sarjassa. Kappale §Kytkentäkaavio.§ on erillinen näkyvä rivi. Se ei täytä §alt§-attribuuttia, eikä attribuutti korvaa kappaletta. Tässä näkyvä rivi on lyhyt otsikko, ja korvaava teksti kantaa sisällön sille, joka ei näe piirrosta.

## Säännöt, jotka menevät helposti väärin

Kirjoita korvaava teksti niin kuin sanoisit sen ääneen ihmiselle, joka ei näe kuvaa. **Älä aloita** sanoilla kuva tai image. "Sarjaankytketty vastus ja ledi" riittää. Jos kuva on puhdas koriste eikä lisää tietoa, käytä tyhjää arvoa §alt=""§. Tyhjä arvo ei ole sama kuin puuttuva attribuutti. Puuttuva §alt§ jättää ruudunlukijan arvaamaan tiedostonimen. Tyhjä kertoo, että kuvan voi ohittaa.

- Tiedoston koko on tavuja. Suuri PNG tai JPEG hidastaa sivua, koska selain odottaa tavuja ennen kuin kuva on valmis. Koon yksiköt ovat sivulla [[datakoko|datasize]].
- Puhelimen valokuva mittarista voi olla useita megatavuja. Pienennä se ennen julkaisua. Kytkentä piirretään usein SVG-tiedostona, joka pysyy terävänä suurennettaessa. Valokuva on pikseleitä eikä pysy.
- Ilman §width§- ja §height§-attribuutteja selain ei tiedä laatikon kokoa etukäteen. Teksti hyppää, kun kuva saapuu. Anna kuvan oikeat pikselimitat, esimerkiksi §width="640" height="360"§, jotta alapuolinen kappale pysyy paikallaan.
- §loading="lazy"§ pyytää hakua vasta, kun lukija vierittää kuvan lähelle. Käytä sitä taitteen alapuolella olevalle valokuvalle, ei ensimmäiselle kaaviolle, jonka lukija näkee heti.
- §figure§ ja §figcaption§ sitovat näkyvän kuvatekstin kuvaan. Ne **eivät korvaa** §alt§-tekstiä. Kuvateksti saa alkaa sanoilla Kuva 1. Korvaava teksti ei ala niin.

SVG on oikea valinta viivapiirrokselle: symbolit ja johtimet. JPEG tai PNG on oikea valinta valokuvalle näytöstä. Valokuva paperisesta kaaviosta on yleensä huono kompromissi, epätarkka ja raskas. Älä upota monen megatavun tiedostoa vain siksi, että kamera tallensi sen niin.

## Toinen työstetty esimerkki

Mittaussivulla on kaksi kuvaa. Ensimmäinen on kytkentä, ja se on oleellinen heti sivun alussa. Toinen on valokuva yleismittarista sivun alaosassa, joten sen saa hakea myöhemmin.

§<figure>§

§  <img src="kytkenta.svg" width="640" height="360" alt="Vastus ja ledi sarjassa, mittari rinnan ledin kanssa">§

§  <figcaption>Kuva 1. Mittari lukee ledin jännitteen.</figcaption>§

§</figure>§

§<img src="mittari.jpg" width="800" height="600" alt="Yleismittarin näyttö, lukema 1,8 V" loading="lazy">§

§<p>Mittari näytti 1,8 V. Lähdejännite U on silti 12 V ja vastus R on 220 Ω.</p>§

Ensimmäinen §alt§ kertoo kytkennän, ei tiedostopäätettä. Kuvateksti on numeroitu raportin kuva, ja se näkyy kaikille. Toisen kuvan korvaava teksti kertoo lukeman näytöltä. Sen alla oleva kappale toistaa luvun, koska lukema ei saa elää vain pikseleissä. Jos kuva jää lataamatta, työohjeen luku on yhä luettavissa.

Virtaa ei lasketa kuvasta. Kun U on 12 V ja R on 220 Ω, I = U / R. Sivulla lasku on tekstiä. Kuva vain näyttää, mistä jännite mitattiin. Älä piilota työn tulosta kaavion kulmaan pienellä fontilla, jota §alt§ ei toista.

## Miten tarkistat sen selaimessa

Avaa sivu selaimessa. Jos kytkentä näkyy, §src§ osuu tiedostoon. Muuta polku hetkeksi vääräksi ja lataa uudelleen. Rikkinäisen kuvan vieressä pitää lukea korvaava teksti vastuksesta ja ledistä. Jos et näe tekstiä etkä kuvaa, §alt§ puuttuu tai on tyhjä ja tiedostokin puuttuu. Korjaa polku heti kokeen jälkeen.

Avaa kehitystyökalujen verkko-paneeli ja lataa sivu uudelleen. Kuvan pyyntö on oma rivinsä, erillään HTML-tiedostosta. Onnistunut haku näkyy yleensä koodilla 200, puuttuva tiedosto koodilla 404. Rivillä näet myös tavumäärän. Suuri luku selittää hitaan sivun paremmin kuin arvaus. Vertaa sitä tiedoston kokoon levyllä.

Muuta ikkunan kokoa tai vieritä hitaalla yhteydellä. Jos alapuolinen kappale hyppää alas vasta kuvan saavuttua, §width§ tai §height§ puuttuu. Jos alaosan valokuva latautuu jo ennen kuin vierität sen näkyviin, §loading="lazy"§ puuttuu tai kuva onkin sivun yläosassa. Kokeile myös ruudunlukijaa tai selaimen saavutettavuuspuuta: solmun nimi on korvaava teksti, ei tiedostonimi §kytkenta.png§.

Kokeile vielä välimuistia. Selain voi näyttää vanhan kuvan, jos vaihdoit tavut samalle nimelle etkä ladannut sivua uudelleen kunnolla. Kova päivitys tai uusi tiedostonimi näyttää uuden kaavion. Anna tiedostolle nimi, josta työpari ymmärtää sisällön, kuten §kytkenta.png§, mutta älä luota nimeen alt-tekstin sijaan. Kun samalla sivulla on SVG-piirros ja JPEG-valokuva, verkko-paneelissa on kaksi erillistä kuvapyyntöä. Niiden tavut eivät ole osa HTML-tiedoston kokoa. Sivu itse pysyy lyhyenä tekstinä, ja kuvat saapuvat omilla pyynnöillään. Jos toinen pyyntö epäonnistuu, toinen kuva voi silti näkyä, koska solmut ovat erillisiä.

## Mitä tämä ei ole

§img§ ei ole §#include§. Esikääntäjä liittää tiedoston käännökseen ennen kuin ohjelma käynnistyy. Selain ei liitä kuvan tavuja HTML-tiedostoon. Se jättää solmun puuhun ja hakee resurssin, kun sivua näytetään.

Kuva ei ole sivun palsta eikä taulukko. Älä asettele kurssin otsikkoa, valikkoa ja mittauspöytäkirjaa kuvatiedostoilla. Älä kirjoita jännitteen lukemaa vain kuvan pikseleihin. U ja R kuuluvat kappaleeseen, jotta ne voi kopioida, lukea ääneen ja tarkistaa laskusta.

§alt§ ei ole editorin kommentti. Se on osa julkaistua sivua. Tiedostonimi ei ole kuvaus. Näkyvä rivi "Kytkentäkaavio." ei yksin riitä, koska ruudunlukija ei arvaa, että viereinen kappale kuuluu kuvalle. Kun lause todella on kuvateksti, käytä §figure§ ja §figcaption§, ja kirjoita silti §alt§.
`,
    en: `
## What this is, and how it differs from a C++ program

A picture on the course page is not a string you print from a loop. The browser builds a [[document tree]]: the nodes are elements, and §img§ is one node. A C++ program has no such tree. A variable names a place in memory, an array is a contiguous block, and a file opens only if one of your functions opens it. The browser reads the markup, creates the node at once, and keeps that node even while the image bytes are still on the way. The fetch is a separate request. When the bytes arrive, the same node shows the picture. If the path is wrong, the node does not disappear. You get a broken image and the replacement text.

This page is about a DC circuit. Voltage is the quantity U, and its unit is the volt, symbol V. Resistance is R. Ohm's law is written U = R * I. Do not name the quantity V, because V is the unit. The diagram shows where the resistor and the LED sit. A paragraph states the readings. The image does not compute the current, and it does not store a number the way a variable does.

>> If you replace the file later, the node's place among the paragraphs stays. The HTML stores a reference, not the image bytes. The browser asks for those bytes again unless the cache already holds them.

## The sample, line by line

The sample is short because the meaning sits in two attributes and in the paragraph that follows.

§<img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">§

§<p>Kytkentäkaavio.</p>§

§img§ is a *void element*. It has no children and no closing tag. Do not write §</img>§. The content is not text between tags. It is a file the browser fetches.

§src§ is the path. Here §kytkenta.png§ sits in the same folder as the page. The path is relative, in the same sense as opening a file from the current working directory. If the picture lives in a subfolder, that folder name belongs in the path. A wrong path does not throw the way a missing file might in C++. The browser shows a broken image and the §alt§ text.

§alt§ is [[replacement text]], not a visible caption. A screen reader speaks it, and it appears if the file is missing. The Finnish sentence in this sample says the resistor and the LED are in series. The paragraph §Kytkentäkaavio.§ means "circuit diagram". That line is a short visible label. It does not fill the §alt§ attribute, and the attribute does not replace the paragraph. The label can stay short only because the replacement text carries the real description for someone who cannot see the drawing.

## Rules that are easy to get wrong

Write the replacement text as you would say it to a person who cannot see the picture. **Do not start** with the word image, or with the Finnish word kuva. "Sarjaankytketty vastus ja ledi" is already a description. If the picture is pure decoration and adds no information, set §alt=""§. An empty value is not the same as a missing attribute. A missing §alt§ leaves the screen reader guessing from the file name. An empty one says the picture can be skipped.

- File size is bytes. A large PNG or JPEG slows the page, because the browser waits on those bytes before the picture is ready. The units are covered in [[datakoko|datasize]].
- A phone photo of the meter can be several megabytes. Shrink it before you publish. A circuit is often drawn as SVG, which stays sharp when enlarged. A photo is pixels and does not.
- Without §width§ and §height§ the browser does not know the box size ahead of time. The text jumps when the image arrives. Give the real pixel size, for example §width="640" height="360"§, so the paragraph below stays put.
- §loading="lazy"§ asks for the fetch only when the reader scrolls near the image. Use it for a photo below the fold, not for the first diagram on the screen.
- §figure§ and §figcaption§ bind a visible caption to the image. They **do not replace** §alt§. A caption may begin with "Kuva 1". The replacement text must not.

SVG is the right tool for a line drawing of symbols and wires. JPEG or PNG is the right tool for a photo of a meter display. A photo of a paper schematic is usually a bad compromise: soft and heavy. Do not embed a multi-megabyte file just because the camera saved it that way.

## A second worked example

The measurement page has two images. The first is the circuit, and it matters at the top of the page. The second is a photo of the multimeter lower down, so it may be fetched later.

§<figure>§

§  <img src="kytkenta.svg" width="640" height="360" alt="Vastus ja ledi sarjassa, mittari rinnan ledin kanssa">§

§  <figcaption>Kuva 1. Mittari lukee ledin jännitteen.</figcaption>§

§</figure>§

§<img src="mittari.jpg" width="800" height="600" alt="Yleismittarin näyttö, lukema 1,8 V" loading="lazy">§

§<p>Mittari näytti 1,8 V. Lähdejännite U on silti 12 V ja vastus R on 220 Ω.</p>§

The visible caption means "Figure 1. The meter reads the LED voltage." The first §alt§ describes the circuit: resistor and LED in series, meter across the LED. It does not mention the file extension. The second §alt§ says the display reads 1.8 V. The paragraph under it repeats that reading, and it also states the source voltage U as 12 V and the resistance R as 220 Ω. The reading must not live only in pixels. If the photo never arrives, the lab note is still readable.

The current is not computed from the picture. When U is 12 V and R is 220 Ω, I = U / R. On the page that calculation is text. The image only shows where the voltage was measured. Do not hide the result in a tiny label inside the drawing that §alt§ never repeats.

## How you check it in the browser

Open the page. If the circuit appears, §src§ points at a real file. Break the path on purpose and reload. Next to the broken image you should still read the replacement text about the resistor and the LED. If you see neither text nor picture, §alt§ is missing or empty and the file is missing too. Restore the path as soon as the experiment is done.

Open the developer tools Network panel and reload. The image is its own row, separate from the HTML file. A successful fetch is usually status 200. A missing file is usually 404. The row also shows the size in bytes. A large number explains a slow page better than a guess. Compare it with the file size on disk.

Resize the window, or scroll on a slow connection. If the paragraph below jumps down only after the picture arrives, §width§ or §height§ is missing. If the lower photo loads before you scroll to it, §loading="lazy"§ is missing, or the photo is actually at the top. With a screen reader, or in the accessibility tree, the node's name is the replacement text, not the file name §kytkenta.png§.

## What this is not

§img§ is not §#include§. The preprocessor pastes a file into the translation unit before the program runs. The browser does not paste image bytes into the HTML file. It leaves a node in the tree and fetches the resource when the page is shown.

An image is not a column and not a table. Do not build the course title, the menu, and the lab notes out of picture files. Do not write the voltage only into pixels. U and R belong in a paragraph so a reader can copy them, hear them, and check the arithmetic.

§alt§ is not a comment that stays in the editor. It is part of the published page. A file name is not a description. The visible line "Kytkentäkaavio." is not enough by itself, because a screen reader does not guess that the neighboring paragraph belongs to the image. When the sentence really is a caption, use §figure§ and §figcaption§, and write §alt§ as well.
`,
  },
  lista: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

Lista merkitsee järjestyksen tai sen puutteen. Selain piirtää merkin, pallon tai numeron, ja lukee kohdat ryhmänä. C++-taulukossa on myös järjestys: alkio nolla on ennen alkiota yksi, koska ne ovat peräkkäin muistissa. HTML-lista ei ole muistilohko. Et indeksoi sitä hakasulkeilla, etkä varaa sille kapasiteettia. Kirjoitat merkityksen, ja selain esittää sen. [[lista]] on rakenne, ei taulukko lukuja.

Kurssisivulla on kahdenlaisia kohtia. Välineillä ei ole pakollista järjestystä: yleismittari ja vastus voivat vaihtaa paikkaa, ja työ on silti sama. Työn vaiheilla on järjestys: ensin kytket mittarin, sitten luet jännitteen. Jännite on suure U ja yksikkö on V. Resistanssi on R. Kun myöhemmin lasket virran, laki on U = R * I. Lista ei laske sitä. Lista vain pitää vaiheet ja välineet erillään kappaleesta, joka kertoo luvut.

>> Taulukon indeksi on sinun muuttujasi. Listan numero on selaimen piirtämä merkki. Jos vaihdat kohtien paikkaa, järjestetty lista numeroituu uudelleen. Kovakoodattu "1." tekstin sisällä ei numeroitu.

## Esimerkki rivi riviltä

Esimerkissä on kaksi otsikkoa ja kaksi listaa. Otsikko ei kuulu listan sisään.

§<h2>Välineet</h2>§

§<ul>§

§  <li>Yleismittari</li>§

§  <li>Vastus 220 Ω</li>§

§</ul>§

§<h2>Työn vaiheet</h2>§

§<ol>§

§  <li>Kytke mittari.</li>§

§  <li>Lue jännite.</li>§

§</ol>§

§h2§ nimeää ryhmän. "Välineet" on varusteluettelo, "Työn vaiheet" on ohjeen järjestys. Otsikko jää listan ulkopuolelle, koska §li§ saa olla vain §ul§- tai §ol§-elementin sisällä.

§ul§ on järjestämätön lista. Selain piirtää pallon tai muun merkin, jota sinä et kirjoita. Kohdat ovat yleismittari ja vastus 220 Ω. Ohmimerkki on tekstiä, ei kaavaa, jonka selain sieventäisi. Vastuksen arvo on tässä välineen nimi, ei vielä laskun muuttuja.

§ol§ on järjestetty lista. Selain piirtää numerot. Ensimmäinen kohta on mittarin kytkeminen, toinen on jännitteen lukeminen. Älä kirjoita numeroa itse §li§-tekstiin. Jos lisäät vaiheen väliin, numerot päivittyvät. Taulukkoon kovakoodattu etunolla ei päivity, ellet itse kirjoita silmukkaa, joka tulostaa indeksin.

## Säännöt, jotka menevät helposti väärin

§li§ ei ole vapaa rivi. Se kuuluu vain §ul§- tai §ol§-elementin lapseksi. Irrallinen §li§ on virheellinen merkintä. Selain saattaa korjata puuta arvaamalla, mutta korjattu puu ei ole se rakenne, jonka aioit. Älä luota korjaukseen.

- Sisäkkäinen lista tulee sen §li§:n sisään, jota se tarkentaa, ei kahden §li§:n väliin. Väliin pudotettu lista on sisarus, ja jäsennin siirtää sen.
- Älä numeroi §ol§-kohtia käsin. Merkki "1." tekstissä plus selaimen numero tuottaa kaksi numeroa.
- Älä tee valelistaa §br§-tageilla. Rivinvaihto ei ole kohta, sillä ei ole merkkiä, eikä ruudunlukija ilmoita listaa.
- Älä käytä listaa taulukkona. Väline ja sen hinta kahdessa sarakkeessa ei ole §ul§. Mittausten rivit kuuluvat myöhempään lukuun.
- Yksi kohta, yksi asia. "Kytke mittari ja lue jännite ja kirjaa tulos" on kolme vaihetta, ei yksi.

Sisäkkäin laittaminen näyttää tältä, kun mittarilla on kaksi alakohtaa. Sisempi §ul§ on ensimmäisen §li§:n lapsi, tekstin jälkeen.

§<li>Yleismittari§

§  <ul>§

§    <li>Jännitealue</li>§

§    <li>Virtamittaus</li>§

§  </ul>§

§</li>§

Jos laitat sisemmän listan §</li>§:n jälkeen ja seuraavan §li§:n eteen, se ei ole ensimmäisen kohdan lapsi. Sama virhe C++:ssa olisi kirjoittaa lohko aaltosulkeiden ulkopuolelle ja toivoa, että kääntäjä arvaa, mihin §if§ se kuuluu.

## Toinen työstetty esimerkki

Välineet ja vaiheet eivät kuvaa mittaustulosta. Tuloksessa nimellä on arvo: suure ja luku. Siihen sopii määritelmälista §dl§, §dt§ ja §dd§. §dt§ on termi, §dd§ on sen kuvaus. Kyse ei ole järjestyksestä, jossa työ tehdään, eikä säkistä, jonka järjestys on yhdentekevä. Kyse on parista.

§<h2>Mittaustulos</h2>§

§<dl>§

§  <dt>Jännite U</dt>§

§  <dd>12 V</dd>§

§  <dt>Resistanssi R</dt>§

§  <dd>220 Ω</dd>§

§  <dt>Virta I</dt>§

§  <dd>54,5 mA</dd>§

§</dl>§

Termi sanoo suureen nimen. Kuvaus sanoo luvun ja yksikön. Virta ei ole uusi mittaus tässä pöytäkirjassa, vaan lasku I = U / R. 12 V jaettuna 220 Ω:lla on noin 54,5 mA, yhden desimaalin tarkkuudella. Luku kirjoitetaan sivulle tekstinä, jotta sitä ei tarvitse laskea uudelleen päässä joka lukukerralla. Lista ei tarkista laskuasi. Sinä tarkistat sen ennen kuin julkaiset sivun.

Älä tunge samaa tietoa järjestettyyn listaan numeroilla 1, 2 ja 3. Numerot väittäisivät, että jännite on ensimmäinen vaihe ja resistanssi toinen. Ne eivät ole vaiheita. Ne ovat nimettyjä arvoja. §ul§ olisi yhtä harhaanjohtava, koska se ei sido nimeä ja arvoa pariksi. Ruudunlukija voi ilmoittaa määritelmälistan termeittäin. Kolme irrallista palloa ei tee samaa sidosta.

## Miten tarkistat sen selaimessa

Avaa sivu. Välineiden edessä on merkki, ei numero, jota kirjoitit itse. Vaiheiden edessä on 1 ja 2, vaikka merkinnässä ei ole numeroita. Jos näet "1. 1. Kytke mittari.", numero on sekä tekstissä että selaimen merkeissä. Poista se tekstistä.

Lisää vaihe "Kirjaa lukema." toisen kohdan ja kolmannen väliin ja lataa uudelleen. Numerot kasvavat ilman, että kosket vanhoihin riveihin. Poista sisäkkäinen lista väärästä paikasta, jos alakohta piirtyy omaksi pääkohdakseen eikä yleismittarin alle. Lähdekoodissa sisemmän §ul§:n pitää olla §li§-tagien välissä.

Kokeile ruudunlukijaa tai saavutettavuuspuuta. Lista ilmoitetaan listana, ja kohtien määrä kuuluu. §br§-rivit eivät ilmoitu listana, vaan yhtenä kappaleena, jossa on pakotettuja vaihtoja. Määritelmälistassa termin ja kuvauksen suhde kuuluu. Jos kuulet vain kolme peräkkäistä lausetta ilman pareita, käytit §ul§- tai §p§-elementtiä parin sijaan.

## Mitä tämä ei ole

Lista ei ole C++-taulukko. Järjestys voi olla molemmissa, mutta taulukko on muistia ja pituus, lista on merkitys sivulla. Et kirjoita §for§-silmukkaa, joka käy §li§-alkioita läpi tässä luvussa. Selain kävelee puun ja piirtää merkit.

Lista ei ole taulukko eikä palsta. Kaksi vastusta vierekkäin hintoineen ei ole §ul§. Se on rivejä ja sarakkeita, ja se kuuluu taulukkolukuun. Lista ei myöskään ole kappale, jonka rivit on katkaistu §br§-tageilla, jotta ne näyttäisivät luettelolta. Ulkonäkö ei ole rakenne.

§ol§ ei ole paikka kaavalle. Älä kirjoita lain U = R * I askeliksi 1, 2 ja 3. Kaava on yksi lause kappaleessa tai yksi pari määritelmälistassa. Vaiheet ovat toimia kädellä: kytke, lue, kirjaa.

Määritelmälistassa yhdellä termillä voi olla kaksi kuvausta, jos mittaus ja laskettu arvo ovat eri asiat. Jännite U voi olla mitattu 12 V, ja samaan §dt§-termiin voi liittyä toinen §dd§, joka sanoo mittarin alueen. Älä kuitenkaan piilota koko työohjetta määritelmälistaan. Vaiheet pysyvät §ol§-listassa, välineet §ul§-listassa, ja nimetty tulos §dl§-listassa. Jos sekoitat nämä kolme, lukija ei tiedä, pitääkö kohta tehdä järjestyksessä vai onko se vain arvo. Selain piirtää merkin listan tyypin mukaan, mutta merkki ei pelasta väärää valintaa. Valitse elementti sen mukaan, mitä haluat väittää: järjestys, järjestämätön joukko vai nimi ja arvo. C++-taulukko ei tee tätä valintaa puolestasi, koska taulukossa jokainen alkio on samaa tyyppiä. HTML-listassa tyyppi on merkitys, ja se näkyy elementin nimessä.
`,
    en: `
## What this is, and how it differs from a C++ program

A list marks order, or the lack of it. The browser draws the marker, a bullet or a number, and exposes the items as a group. A C++ array also has order: element zero sits before element one because they are adjacent in memory. An HTML list is not a memory block. You do not index it with brackets, and you do not reserve a capacity. You write the meaning, and the browser presents it. A [[list]] is structure, not an array of numbers.

The course page has two kinds of items. Tools have no required order: the multimeter and the resistor can swap places and the lab is the same. The steps of the work do have order: connect the meter, then read the voltage. Voltage is the quantity U and the unit is V. Resistance is R. When you later compute the current, the law is U = R * I. The list does not compute it. The list only keeps the steps and the tools apart from the paragraph that states the numbers.

>> An array index is your variable. A list number is a marker the browser draws. If you reorder the items, an ordered list renumbers. A hardcoded "1." inside the text does not.

## The sample, line by line

The sample has two headings and two lists. The heading is not inside the list.

§<h2>Välineet</h2>§

§<ul>§

§  <li>Yleismittari</li>§

§  <li>Vastus 220 Ω</li>§

§</ul>§

§<h2>Työn vaiheet</h2>§

§<ol>§

§  <li>Kytke mittari.</li>§

§  <li>Lue jännite.</li>§

§</ol>§

§h2§ names the group. "Välineet" means equipment. "Työn vaiheet" means the steps of the work. The heading stays outside the list, because §li§ is allowed only inside §ul§ or §ol§.

§ul§ is the unordered list. The browser draws a bullet or another marker that you do not type. The items are a multimeter and a 220 Ω resistor. The ohm sign is text, not a formula the browser simplifies. Here the resistance value is the name of a tool, not yet a variable in a calculation.

§ol§ is the ordered list. The browser draws the numbers. The first item says to connect the meter. The second says to read the voltage. Do not type the number yourself inside the §li§. If you insert a step, the numbers update. A leading digit hardcoded into an array of strings does not update unless you write a loop that prints the index.

## Rules that are easy to get wrong

§li§ is not a free-floating line. It may only be a child of §ul§ or §ol§. A bare §li§ is invalid markup. The browser may repair the tree by guessing, but the repaired tree is not the structure you meant. Do not rely on the repair.

- A nested list goes inside the §li§ it refines, not between two §li§ elements. A list dropped between items is a sibling, and the parser will move it.
- Do not number §ol§ items by hand. A written "1." plus the browser's number produces two numbers.
- Do not fake a list with §br§. A line break is not an item, it has no marker, and a screen reader does not announce a list.
- Do not use a list as a table. A tool and its price in two columns is not a §ul§. Rows of measurements belong in the table chapter.
- One item, one thing. "Connect the meter and read the voltage and write it down" is three steps, not one.

Nesting looks like this when the meter has two details. The inner §ul§ is a child of the first §li§, after the item's text.

§<li>Yleismittari§

§  <ul>§

§    <li>Jännitealue</li>§

§    <li>Virtamittaus</li>§

§  </ul>§

§</li>§

The inner items mean "voltage range" and "current measurement". If you put the inner list after §</li>§ and before the next §li§, it is not a child of the first item. The same mistake in C++ would be writing a block outside the braces and hoping the compiler guesses which §if§ it belongs to.

## A second worked example

Tools and steps do not describe a measurement result. A result pairs a name with a value: a quantity and a number. That is a description list, §dl§, §dt§, and §dd§. §dt§ is the term. §dd§ is the description. This is not the order in which the work is done, and it is not a bag whose order does not matter. The pair is the point.

§<h2>Mittaustulos</h2>§

§<dl>§

§  <dt>Jännite U</dt>§

§  <dd>12 V</dd>§

§  <dt>Resistanssi R</dt>§

§  <dd>220 Ω</dd>§

§  <dt>Virta I</dt>§

§  <dd>54,5 mA</dd>§

§</dl>§

The heading means "measurement result". The terms are voltage U, resistance R, and current I. The descriptions are 12 V, 220 Ω, and 54.5 mA. The current is not a new meter reading in this note. It is the calculation I = U / R. 12 V divided by 220 Ω is about 54.5 mA, to one decimal place. The number is written on the page so the reader does not recompute it on every visit. The list does not check your arithmetic. You check it before you publish.

Do not force the same facts into an ordered list numbered 1, 2, and 3. The numbers would claim that voltage is the first step and resistance the second. They are not steps. They are named values. A §ul§ is just as misleading, because it does not bind the name to the value. A screen reader can announce a description list term by term. Three loose bullets do not make the same binding.

## How you check it in the browser

Open the page. The tools have a marker, not a number you typed. The steps show 1 and 2 even though the markup contains no digits. If you see "1. 1. Kytke mittari.", the number is both in the text and in the browser's marker. "Kytke mittari" means "connect the meter". Remove the digit from the text.

Insert a step, "Kirjaa lukema.", between the second item and a new third one, and reload. That Finnish line means "write down the reading". The numbers grow without you editing the old lines. If a nested item draws as its own top-level item instead of under the multimeter, move the inner list. In the source, the inner §ul§ must sit between the §li§ tags.

Try a screen reader, or the accessibility tree. A list is announced as a list, and the count of items is part of that announcement. Lines split with §br§ are not announced as a list. They are one paragraph with forced breaks. In the description list, the relation between term and description is announced. If you only hear three sentences in a row, with no pairs, you used a §ul§ or a §p§ instead of a pair.

## What this is not

A list is not a C++ array. Both can have order, but the array is memory and length, and the list is meaning on the page. You do not write a §for§ loop that walks §li§ nodes in this chapter. The browser walks the tree and draws the markers.

A list is not a table and not a column layout. Two resistors side by side with prices is not a §ul§. That is rows and columns, and it belongs to the table chapter. A list is also not a paragraph whose lines were chopped with §br§ so they would look like a list. Looks are not structure.

§ol§ is not a place for a formula. Do not split the law U = R * I into steps 1, 2, and 3. A formula is one sentence in a paragraph, or one pair in a description list. Steps are things you do with your hands: connect, read, write down.
`,
  },
  rakenne: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

Sivun osat nimeävät alueet niin kuin structin kentät nimeävät jäsenet. §header§, §nav§, §main§, §section§, §article§, §aside§ ja §footer§ eivät ole ulkoasun koristeita. Ne kertovat, mikä alue on kurssin nimi, mikä on siirtymä, mikä on itse työ ja mikä on sulkeva rivi. C++:ssa struct, jonka kentät ovat nimettömiä merkkijonoja peräkkäin, olisi säkki. Lukija ei tietäisi, mikä merkkijono on otsikko ja mikä on päivämäärä. Nimetön §div§ on sama säkki sivulla.

Selain ja ruudunlukija käyttävät näitä nimiä [[maamerkkeinä]]. Näppäimistöltä voi hypätä pääsisältöön ohi kurssin nimestä. Kasa nimettömiä laatikoita ei tarjoa hyppyä. Otsikot täydentävät alueita: sivulla on yksi §h1§, ja osioilla on §h2§. Tasoväliä ei hypätä. Tämä ei ole silmukan sisällä tulostuva teksti, vaan puu, joka jää selaimeen sen jälkeen kun sivu on luettu.

>> Yksi sivu, yksi §main§. Otsikko ja alatunniste ovat sen ulkopuolella. Kaksi §main§-elementtiä tekee pääsisällön maamerkistä epäselvän.

## Esimerkki rivi riviltä

Esimerkki on mittaussivun runko ilman valikkoa. Valikko tulee toisessa esimerkissä.

§<header>§

§  <p>Kurssi</p>§

§  <h1>Tasavirtapiiri</h1>§

§</header>§

§<main>§

§  <section>§

§    <h2>Mittaus</h2>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </section>§

§</main>§

§<footer>§

§  <p>Päivitetty tänään.</p>§

§</footer>§

§header§ on sivun alku, näkyvä alue, ei tiedoston §head§. Sen sisällä kappale "Kurssi" on kurssin lyhyt nimi ja §h1§ on sivun pääotsikko, tasavirtapiiri. Älä tee kurssin nimestä toista §h1§-elementtiä. Pieni nimi saa olla kappale.

§main§ on pääsisältö, ja sitä on yksi. Sen sisällä §section§ kokoaa mittauksen. Osion otsikko on §h2§, ei uusi §h1§ eikä hyppäys tasolle §h4§. Kappaleessa lukee U = 12 V ja R = 220 Ω. Suureet ovat U ja R, yksiköt V ja Ω. Lause on tekstiä, jonka voi lukea ilman kuvaa.

§footer§ sulkee sivun. "Päivitetty tänään." on päivitysrivi, ei toinen työosio. Se ei kuulu §main§-elementin sisään, koska se ei ole mittaus eikä lasku. Se kertoo, milloin sivu on koskettu.

## Säännöt, jotka menevät helposti väärin

Rakenne kertoo merkityksen. Ulkoasu tulee myöhemmin tyylitiedostosta. Älä rakenna sivua nimettömistä laatikoista siksi, että ne on helppo piirtää ruudukoksi.

- §header§ on näkyvä ylätunniste. §head§ on tiedoston näkymätön alku. Ne eivät ole sama elementti.
- §nav§ on siirtymä, yleensä linkkejä. Kolme linkkiä valikossa eivät ole kolme §h1§-otsikkoa.
- §main§ esiintyy kerran. Älä kääri headeria tai footeria sen sisään.
- §section§ on aihe otsikon alla. §article§ on itsenäinen kirjoitus, joka voisi seistä yksin raporttien luettelossa. Yhden työn sivu ei tarvitse article-käärettä pelkästä tavasta.
- §aside§ on sivuhuomautus, esimerkiksi varoitus mittausalueesta. Se ei ole päätyön toinen kappale.
- §div§ ja §span§ eivät tarkoita mitään. §class="header"§ div-elementissä ei ole header. Nimi on elementissä, ei luokkasanassa.
- Otsikkotasoja ei hypätä. Sivun §h1§, osion §h2§, alikohdan §h3§. Toinen §h1§ osion otsikoksi rikkoo ääriviivan.

§span§ on rivinsisäinen koukku, §div§ on lohko. Käytä niitä vasta, kun mikään merkityksellinen elementti ei sovi ja tyyli tarvitsee kahvan. Älä kääri jokaista lukua span-elementtiin. U ja R ovat jo selviä kappaleessa.

Maamerkit auttavat ihmistä, joka ei selaa hiirellä. Ruudunlukijan maamerkkilista näyttää ylätunnisteen, valikon, pääsisällön ja alatunnisteen. Pelkistä diveistä lista on tyhjä. Sama ero on nimetyn structin ja viiden peräkkäisen merkkijonon välillä: nimet ovat koko rakenteen syy.

## Toinen työstetty esimerkki

Laboratorioraportin sivulla on kurssin nimi, kolme linkkiä, kaksi osiota ja päivämäärä. Kolmas linkki vie välineisiin, koska pääsisällössä on vain mittaus ja lasku.

§<header>§

§  <p>Virtapiirit</p>§

§  <h1>Tasavirtapiiri</h1>§

§</header>§

§<nav>§

§  <a href="#measurement">Mittaus</a>§

§  <a href="#calculation">Lasku</a>§

§  <a href="valineet.html">Välineet</a>§

§</nav>§

§<main>§

§  <section id="measurement">§

§    <h2>Mittaus</h2>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </section>§

§  <section id="calculation">§

§    <h2>Lasku</h2>§

§    <p>I = U / R = 12 V / 220 Ω ≈ 54,5 mA.</p>§

§  </section>§

§</main>§

§<footer>§

§  <p>Päivitetty 27.12.2026.</p>§

§</footer>§

Tunnisteet §measurement§ ja §calculation§ ovat englanniksi, koska ne ovat osoitteiden osia, eivät näkyvää kieltä. Näkyvät sanat ovat suomeksi: Mittaus, Lasku, Välineet. Laskun lause käyttää suuretta U ja resistanssia R. Tulos on noin 54,5 mA. Alatunnisteessa on konkreettinen päivä, ei pelkkä "tänään", jotta lukija tietää version.

Jos haluat varoituksen mittarin kytkennästä, se on §aside§ pääsisällön vieressä, ei kolmas §h1§. Jos sama raportti myöhemmin esiintyy kymmenen raportin luettelossa, yksi raportti voi olla §article§. Tällä sivulla raportti on koko sivu, joten §main§ riittää.

## Miten tarkistat sen selaimessa

Avaa sivu ja katso ääriviivaa. Selaimen saavutettavuuspuu tai otsikkolista näyttää yhden §h1§-tason ja sen alla kaksi §h2§-tasoa. Jos Lasku on §h1§ tai §h4§, taso on väärä. Korjaa merkintä, älä tyyliä.

Hyppää maamerkkeihin näppäimistöllä tai ruudunlukijan listalla. Pääsetkö suoraan kohtaan Mittaus ohittamatta jokaista linkkiä tabulaattorilla? Jos et, §main§ puuttuu tai sisältö on nimettömissä diveissä. Valikon kolme linkkiä kuuluvat §nav§-elementtiin. Tabulaattori kulkee linkit, mutta maamerkki antaa niille nimen Valikko.

Tarkista, että laskun luku näkyy tekstinä, ei kuvana. Valitse kappale hiirellä ja kopioi se. Leikepöydällä pitää olla U, R ja virran arvo. Alatunnisteen päivä näkyy sivun lopussa eikä keskellä mittausta. Lähdekoodissa §footer§ on §main§-elementin jälkeen, ei sen sisällä.

## Mitä tämä ei ole

Rakenne ei ole väritys eikä palstajako. Keltainen laatikko kurssin nimen takana ei tee headeria. Vasen palsta linkkejä ei tee nav-elementtiä, jos merkintä on taulukko tai kasa divejä. Tässä luvussa et asettele pikseleitä. Nimeät alueet.

§div§ ei ole neutraali oletus, jolla "ei voi tehdä virhettä". Voit. Sivu, jonka jokainen laatikko on div, on säkki nimettömiä merkkijonoja. C++:ssa et tekisi niin, jos structin kentät ovat tiedossa. Sivulla kentät ovat tiedossa: kurssi, otsikko, valikko, mittaus, lasku, päivä.

Rakenne ei ole §head§. Tiedoston alun meta- ja title-tiedot eivät näy sivun alueina. Näkyvä ylätunniste on §header§ rungossa. Älä siirrä §h1§-elementtiä head-osaan. Selain ei piirrä sitä sieltä.

Käy sivu läpi kuin tarkistaisit structin alustuksen. Jokaisella näkyvällä lohkolla on elementin nimi, ja nimi vastaa tehtävää. Kurssin lyhyt nimi on kappale §header§-elementissä, ei toinen §h1§. Valikon linkit ovat §nav§-elementissä, ja niillä on §href§, joka osoittaa joko osion tunnisteeseen tai toiselle sivulle. Pääsisällössä on tasan kaksi §section§-elementtiä: Mittaus ja Lasku. Ensimmäinen kertoo mitatun jännitteen U ja resistanssin R. Toinen näyttää virran laskun I = U / R. §footer§-elementissä on päivä, ei uutta mittausta. Jos löydät kolmannen osion, jonka ainoa sisältö on päivämäärä, siirrä se alatunnisteeseen. Jos löydät §div§-elementin, jonka §class§ yrittää sanoa header, vaihda elementti oikeaksi. Luokan nimi on tyylille, elementin nimi on merkitykselle. Ruudunlukija ei lue luokkaa maamerkkinä. §aside§ on oikea paikka varoitukselle, esimerkiksi sille, ettei virtaa mitata jännitealueella. Varoitus ei ole sivun §h1§ eikä osa laskun kaavaa. §article§-elementtiä et tarvitse, kun raportti on koko sivu. Ota se käyttöön vasta, kun samalla sivulla on useita itsenäisiä töitä.
`,
    en: `
## What this is, and how it differs from a C++ program

The parts of a page name regions the way fields of a struct name members. §header§, §nav§, §main§, §section§, §article§, §aside§, and §footer§ are not decoration. They say which region is the course name, which is navigation, which is the work itself, and which is the closing line. In C++, a struct that was only a bag of unnamed strings in a row would be useless. A reader would not know which string is the title and which is the date. An unnamed §div§ is that same bag on a page.

The browser and a screen reader use these names as a [[landmark]] list. From the keyboard you can jump to the main content and skip the course name. A pile of unnamed boxes offers no jump. Headings complete the regions: the page has one §h1§, and sections use §h2§. Do not skip a level. This is not text printed from inside a loop. It is a tree the browser keeps after it has read the page.

>> One page, one §main§. The header and the footer stand outside it. Two §main§ elements make the main landmark ambiguous.

## The sample, line by line

The sample is the skeleton of a measurement page without a menu. The menu arrives in the second example.

§<header>§

§  <p>Kurssi</p>§

§  <h1>Tasavirtapiiri</h1>§

§</header>§

§<main>§

§  <section>§

§    <h2>Mittaus</h2>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </section>§

§</main>§

§<footer>§

§  <p>Päivitetty tänään.</p>§

§</footer>§

§header§ is the visible top of the page, not the §head§ of the file. The paragraph "Kurssi" means "course". It is a short label. The §h1§ is the page title, "DC circuit". Do not make the course name a second §h1§. A small label can be a paragraph.

§main§ is the primary content, and there is one of it. Inside it, §section§ groups the measurement. The section heading is an §h2§, not a new §h1§ and not a skip to §h4§. "Mittaus" means measurement. The paragraph says U = 12 V and R = 220 Ω. The quantities are U and R. The units are V and Ω. The sentence is text you can read without a picture.

§footer§ closes the page. "Päivitetty tänään." means "Updated today." It is an update line, not a second lab section. It does not belong inside §main§, because it is neither the measurement nor the calculation. It says when the page was touched.

## Rules that are easy to get wrong

Structure carries meaning. Appearance comes later from a style sheet. Do not build the page from unnamed boxes just because they are easy to draw as a grid.

- §header§ is the visible banner. §head§ is the invisible start of the file. They are not the same element.
- §nav§ is navigation, usually links. Three links in a menu are not three §h1§ headings.
- §main§ occurs once. Do not wrap the header or the footer inside it.
- §section§ is a topic under a heading. §article§ is a self-contained piece that could stand alone in a list of reports. A one-report page does not need an article wrapper out of habit.
- §aside§ is a side note, for example a warning about the meter range. It is not a second paragraph of the main work.
- §div§ and §span§ have no meaning. §class="header"§ on a div is not a header. The name is the element, not the class word.
- Do not skip heading levels. Page §h1§, section §h2§, subsection §h3§. A second §h1§ used as a section title breaks the outline.

§span§ is an inline hook. §div§ is a block. Use them only when no meaningful element fits and a style needs a handle. Do not wrap every number in a span. U and R are already clear in the paragraph.

Landmarks help a person who does not browse with a mouse. A screen reader's landmark list shows the banner, the navigation, the main content, and the footer. A page of only divs has an empty list. The difference is the same as between a struct with named fields and five strings in a row: the names are the point of the structure.

## A second worked example

The lab-report page has the course name, three links, two sections, and a date. The third link goes to the equipment page, because the main content has only the measurement and the calculation.

§<header>§

§  <p>Virtapiirit</p>§

§  <h1>Tasavirtapiiri</h1>§

§</header>§

§<nav>§

§  <a href="#measurement">Mittaus</a>§

§  <a href="#calculation">Lasku</a>§

§  <a href="valineet.html">Välineet</a>§

§</nav>§

§<main>§

§  <section id="measurement">§

§    <h2>Mittaus</h2>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </section>§

§  <section id="calculation">§

§    <h2>Lasku</h2>§

§    <p>I = U / R = 12 V / 220 Ω ≈ 54,5 mA.</p>§

§  </section>§

§</main>§

§<footer>§

§  <p>Päivitetty 27.12.2026.</p>§

§</footer>§

The ids §measurement§ and §calculation§ stay English because they are parts of addresses, not visible sentences. The visible words are Finnish: Mittaus (measurement), Lasku (calculation), Välineet (equipment). The course label "Virtapiirit" means electric circuits, and the §h1§ is the DC circuit. The calculation sentence uses the quantity U and the resistance R. The result is about 54.5 mA. The footer carries a real date, 27 December 2026, not only the word today, so a reader knows which version this is.

If you need a warning about how the meter is connected, that is an §aside§ beside the main content, not a third §h1§. If this same report later appears in a list of ten reports, one report can be an §article§. On this page the report is the whole page, so §main§ is enough.

## How you check it in the browser

Open the page and look at the outline. The accessibility tree, or a heading list, shows one §h1§ and two §h2§ headings under it. If Lasku is an §h1§ or an §h4§, the level is wrong. Fix the markup, not the style.

Jump by landmarks from the keyboard or from the screen reader's list. Can you land on the measurement without tabbing through every link? If you cannot, §main§ is missing or the content sits in unnamed divs. The three links belong in §nav§. Tab still walks the links, but the landmark gives that group a name.

Check that the calculation is text, not a picture. Select the paragraph and copy it. The clipboard must contain U, R, and the current. The footer date sits at the end of the page, not in the middle of the measurement. In the source, §footer§ comes after §main§, not inside it.

## What this is not

Structure is not color and not columns. A yellow box behind the course name does not create a header. A left column of links does not create a nav element if the markup is a table or a pile of divs. In this chapter you do not place pixels. You name regions.

§div§ is not a safe default that "cannot be wrong". It can. A page whose every box is a div is a bag of unnamed strings. In C++ you would not do that if you already know the fields of the struct. On the page the fields are known: course, title, menu, measurement, calculation, date.

Structure is not §head§. The meta and title information at the start of the file is not a visible region. The visible banner is a §header§ in the body. Do not move the §h1§ into the head. The browser will not paint it from there.
`,
  },
  taulukko: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

Taulukko on rivejä ja sarakkeita, joilla on sama rakenne joka rivillä. Mittauksessa sarakkeet ovat piirin nimi ja jännite. Se ei ole sivun asettelu. Vuonna 1999 sivuja rakennettiin taulukoilla, vasen solu valikolle ja oikea solu tekstille. Älä tee niin. Puhelin rikkoo sellaisen ruudukon, ja merkitys katoaa: valikko ei ole mittaustulos.

C++:ssa sama tieto voi olla structien taulukko. Kentät ovat U, R ja I, yksi struct piiriä kohti. Järjestys on molemmissa, ja sarakkeet vastaavat kenttiä. Ero on tehtävässä. Struct on ohjelman data muistissa. HTML-taulukko on sen datan esitys lukijalle. Taulukon muuttaminen ei siirrä C++-taulukon alkioita, eikä structin kentän nimi näy sivulla, ellet kirjoita sitä soluun.

>> Suure on U, yksikkö on V. Otsikko "Jännite (V)" sanoo molemmat kerran. Kaava sivun tekstissä on yhä U = R * I, ei V = R * I.

## Esimerkki rivi riviltä

Esimerkki on kahden piirin jännitteet. Yksikkö toistuu soluissa.

§<table>§

§  <caption>Mittaukset</caption>§

§  <thead>§

§    <tr><th>Nimi</th><th>Jännite</th></tr>§

§  </thead>§

§  <tbody>§

§    <tr><td>Piiri A</td><td>12 V</td></tr>§

§    <tr><td>Piiri B</td><td>5 V</td></tr>§

§  </tbody>§

§</table>§

§table§ käärii koko taulukon. §caption§ on taulukon nimi, "Mittaukset". Ruudunlukija lukee nimen usein ensin. Älä korvaa sitä edeltävällä kappaleella, jos lause on nimenomaisesti taulukon otsikko. Pidempi selitys saa olla kappale. Lyhyt nimi on caption.

§thead§ on otsikkorivi, §tbody§ on varsinaiset mittaukset. §tr§ on yksi rivi. §th§ on otsikkosolu, §td§ on datasolu. Ensimmäisellä rivillä sarakkeet ovat Nimi ja Jännite. Piiri A on 12 V ja piiri B on 5 V. Tässä tyylissä yksikkö toistuu jokaisessa solussa, ja otsikko ei sano yksikköä. Se on luettavaa, kun sarake voisi teoriassa sekoittaa yksiköitä. Kun jokainen solu on voltteja, yksikkö otsikossa on usein selkeämpi. Älä tee molempia: otsikko "(V)" ja solu "12 V" sanoo yksikön kahdesti ääneen luettaessa.

Tyhjää alatunnistetta esimerkissä ei ole. §tfoot§ tulee mukaan, kun taulukkoon kuuluu yhteenveto tai huomautus, joka ei ole uusi piiri.

## Säännöt, jotka menevät helposti väärin

Käytä taulukkoa vain, kun tieto on taulukkomuotoista. Jokaisella rivillä on samat sarakkeet. Jos poistat sarakkeen, jokainen rivi menettää saman asian.

- Kirjoita §scope="col"§ sarakkeen otsikkoon ja §scope="row"§ rivin otsikkoon. Ruudunlukija liittää §th§-solun sitä vastaavaan §td§-soluun. Ilman sidosta kuulija kuulee "12 V" tietämättä, että kyse on jännitteestä.
- Tyhjä mittaus on silti solu. Kirjoita §<td></td>§. Jos jätät solun pois, seuraava luku valuu väärän otsikon alle.
- §colspan§ vain, kun solu todella kattaa useamman sarakkeen, esimerkiksi huomautus koko leveydellä. Älä yhdistä soluja ulkoasun vuoksi.
- Älä käytä taulukkoa palstoittamaan valikkoa ja tekstiä. Se on vuoden 1999 asettelu, ei mittaustaulukko.
- §caption§ on nimi, ei korvike sivun §h2§-otsikolle. Sivulla voi olla otsikko ja sen alla nimetty taulukko.
- Älä kirjoita yksikköä sekä otsikkoon että jokaiseen soluun. Valitse toinen tyyli ja pysy siinä taulukon sisällä.

Yksinkertainen taulukko arvaa scope-arvon usein oikein, jos otsikot ovat §thead§-osassa. Kirjoita attribuutti silti. Kun ensimmäinen sarake on rivin nimi, arvaus ei enää riitä. Piirin nimi on silloin §th scope="row"§, ei tavallinen §td§.

C++-vertaus pitää tässä. Jos struct-taulukossa yhdeltä riviltä puuttuu kenttä, et jätä reikää ilman paikkaa: jäsen on olemassa ja voi olla nolla tai merkitsemätön. HTML-rivillä paikka on §td§, myös kun lukua ei vielä ole. Ohitat solun vain, jos koko sarake poistuu taulukosta.

## Toinen työstetty esimerkki

Kolmen piirin taulukko käyttää yksikköä otsikossa. Sarakkeet ovat Nimi, U (V), R (Ω) ja I (mA). Virta on laskettu, ei uuden mittarin lukema. I = U / R, ja tulos on milliampeerina yhden desimaalin tarkkuudella.

§<table>§

§  <caption>Kolme piiriä</caption>§

§  <thead>§

§    <tr>§

§      <th scope="col">Nimi</th>§

§      <th scope="col">U (V)</th>§

§      <th scope="col">R (Ω)</th>§

§      <th scope="col">I (mA)</th>§

§    </tr>§

§  </thead>§

§  <tbody>§

§    <tr><th scope="row">Piiri A</th><td>12</td><td>220</td><td>54,5</td></tr>§

§    <tr><th scope="row">Piiri B</th><td>5</td><td>220</td><td>22,7</td></tr>§

§    <tr><th scope="row">Piiri C</th><td>9</td><td>330</td><td>27,3</td></tr>§

§  </tbody>§

§  <tfoot>§

§    <tr><td colspan="4">I on laskettu kaavasta I = U / R.</td></tr>§

§  </tfoot>§

§</table>§

Piiri A: 12 V / 220 Ω on noin 54,5 mA. Piiri B: 5 V / 220 Ω on noin 22,7 mA. Piiri C: 9 V / 330 Ω on noin 27,3 mA. Soluissa ei toisteta yksikköä, koska otsikko sen jo sanoo. Ensimmäisen esimerkin tyyli, "12 V" solun sisällä, olisi myös mahdollinen, jos otsikko olisi pelkkä U. Tässä otsikkotyyli on selkeämpi, koska sarakkeita on neljä ja yksiköt eroavat.

§colspan="4"§ on paikallaan, koska huomautus ei ole neljäs piiri eikä kuulu yhteen sarakkeeseen. Se kattaa koko rivin. Älä käytä colspania siirtääksesi nimeä keskelle ulkoasun vuoksi. Jos piiri C olisi vielä mittaamatta, rivi olisi silti neljä solua, ja tyhjät datasolut olisivat tyhjiä §td§-elementtejä, eivät puuttuvia tageja.

Ohjelman puolella sama tieto on taulukko structeja, kenttinä U, R ja I. Nimi voi olla oma merkkitaulukkonsa. HTML ei ole se muisti. Se on pöytäkirja, jonka sarakkeet vastaavat kenttiä.

## Miten tarkistat sen selaimessa

Avaa sivu ja lue taulukko ääneen itse, sarake kerrallaan. Jokaisella luvulla on otsikko. Jos joudut sormella seuraamaan pystysuoraa viivaa tietääksesi, onko 220 resistanssi vai jännite, otsikko tai scope on heikko. Ruudunlukijalla kokeilu on varmempi: kuulet otsikon ja solun yhdessä, esimerkiksi jännitteen ja luvun 12.

Laske rivin solut. Kolmella piirillä on kullakin neljä solua, ja huomautusrivillä on yksi solu, jonka colspan on 4. Jos huomautus työntää sarakkeet vinoon, colspan puuttuu tai on väärä luku. Jos jokin luku on naapurin otsikon alla, riviltä puuttuu §td§.

Tarkista, ettei taulukko ole asettelu. Pienennä ikkunaa. Mittustaulukko saa vaakavierittää, koska se on dataa. Jos koko kurssisivu, valikko mukaan lukien, on yhden taulukon sisällä ja kutistuu lukukelvottomaksi, olet rakentanut vuoden 1999 palstat. Siirrä valikko §nav§-elementtiin ja jätä taulukkoon vain piirit.

## Mitä tämä ei ole

Taulukko ei ole muistissa oleva §Circuit rows[3]§. Voit ajatella structin, jossa on kentät U, R ja I, ja taulukon, jossa on kolme tällaista structia. Lasku I = U / R tapahtuu ohjelmassa tai käsin paperilla. HTML näyttää jo lasketut luvut. Solun teksti ei ole double-tyyppi, eikä selain jaa volttia ohmeilla puolestasi.

Taulukko ei ole lista. Vaiheet "kytke mittari" ja "lue jännite" eivät ole sarakkeita. Ne ovat §ol§. Nimi ja arvo ilman toistuvaa riviä voivat olla §dl§. Taulukko alkaa, kun rivejä on useita ja sarakkeet toistuvat.

Taulukko ei ole kuvateksti eikä kappale, jonka välit on tehty välilyönneillä, jotta luvut näyttävät sarakkeilta. Välilyönti ei sido otsikkoa soluun. §th§ ja §scope§ sitovat.

Jos piiri C on vielä kytkemättä, älä jätä riviä pois ja älä jätä soluja kirjoittamatta. Kirjoita nimi ja tyhjät §td§-solut, jotta sarakkeet U, R ja I pysyvät kohdakkain. Tyhjä solu on rehellinen: mittausta ei ole. Puuttuva tagi on merkintävirhe, ja luku 330 saattaa näyttää jännitteeltä. Kun täydennät mittauksen myöhemmin, vaihdat tyhjän solun luvuksi etkä lisää uutta saraketta.
`,
    en: `
## What this is, and how it differs from a C++ program

A table is rows and columns with the same shape on every row. In a measurement the columns are the circuit name and the voltage. It is not the layout of the page. In 1999, pages were built with tables: the left cell for the menu, the right cell for the text. Do not do that. A phone breaks that grid, and the meaning is lost, because a menu is not a measurement result.

In C++ the same facts can be an array of structs. The fields are U, R, and I, one struct per circuit. Both have order, and the columns match the fields. The job is different. The struct is program data in memory. The HTML table is a presentation of that data for a reader. Editing the table does not move elements of the C++ array, and a field name does not appear on the page unless you write it into a cell.

>> The quantity is U. The unit is V. A header "Jännite (V)" says both once. The formula in the prose is still U = R * I, not V = R * I.

## The sample, line by line

The sample is the voltages of two circuits. The unit is repeated in the cells.

§<table>§

§  <caption>Mittaukset</caption>§

§  <thead>§

§    <tr><th>Nimi</th><th>Jännite</th></tr>§

§  </thead>§

§  <tbody>§

§    <tr><td>Piiri A</td><td>12 V</td></tr>§

§    <tr><td>Piiri B</td><td>5 V</td></tr>§

§  </tbody>§

§</table>§

§table§ wraps the whole table. §caption§ is the name of the table. "Mittaukset" means measurements. A screen reader often reads that name first. Do not replace it with a paragraph before the table when the sentence really is the table's name. A longer discussion can be a paragraph. The short name is the caption.

§thead§ is the header row. §tbody§ is the measurements themselves. §tr§ is one row. §th§ is a header cell. §td§ is a data cell. On the first row the columns are Nimi (name) and Jännite (voltage). Circuit A is 12 V and circuit B is 5 V. In this style the unit is repeated in every cell, and the header does not state the unit. That is readable when a column might mix units. When every cell is volts, the unit in the header is often clearer. Do not do both: a header "(V)" and a cell "12 V" speaks the unit twice.

The sample has no footer. §tfoot§ belongs when the table has a summary or a note that is not another circuit.

## Rules that are easy to get wrong

Use a table only when the data is tabular. Every row has the same columns. If you remove a column, every row loses the same thing.

- Write §scope="col"§ on a column header and §scope="row"§ on a row header. A screen reader associates the §th§ with the matching §td§. Without that link a listener hears "12 V" and does not hear that it is the voltage.
- An empty measurement is still a cell. Write §<td></td>§. If you omit the cell, the next number slides under the wrong header.
- §colspan§ only when a cell really covers more than one column, for example a note across the full width. Do not merge cells for looks.
- Do not use a table to put the menu in one column and the text in another. That is 1999 layout, not a measurement table.
- §caption§ is the name, not a substitute for the page's §h2§. The page can have a heading and, under it, a named table.
- Do not put the unit both in the header and in every cell. Pick one style and keep it inside that table.

A simple table often guesses scope correctly when the headers sit in §thead§. Write the attribute anyway. When the first column names the row, the guess is no longer enough. The circuit name is then §th scope="row"§, not an ordinary §td§.

The C++ comparison holds here. If one row of an array of structs has no reading yet, you do not delete the member: the field exists and may be zero or marked unset. On an HTML row the place is a §td§, even when the number is not known yet. You drop a cell only when the whole column leaves the table.

## A second worked example

A table of three circuits puts the unit in the header. The columns are Nimi, U (V), R (Ω), and I (mA). The current is computed, not read from a second meter. I = U / R, and the result is in milliamperes to one decimal place.

§<table>§

§  <caption>Kolme piiriä</caption>§

§  <thead>§

§    <tr>§

§      <th scope="col">Nimi</th>§

§      <th scope="col">U (V)</th>§

§      <th scope="col">R (Ω)</th>§

§      <th scope="col">I (mA)</th>§

§    </tr>§

§  </thead>§

§  <tbody>§

§    <tr><th scope="row">Piiri A</th><td>12</td><td>220</td><td>54,5</td></tr>§

§    <tr><th scope="row">Piiri B</th><td>5</td><td>220</td><td>22,7</td></tr>§

§    <tr><th scope="row">Piiri C</th><td>9</td><td>330</td><td>27,3</td></tr>§

§  </tbody>§

§  <tfoot>§

§    <tr><td colspan="4">I on laskettu kaavasta I = U / R.</td></tr>§

§  </tfoot>§

§</table>§

The caption means "three circuits". Circuit A: 12 V / 220 Ω is about 54.5 mA. Circuit B: 5 V / 220 Ω is about 22.7 mA. Circuit C: 9 V / 330 Ω is about 27.3 mA. The cells do not repeat the unit, because the header already states it. The first sample's style, "12 V" inside the cell, would also be possible if the header were only U. The header style is clearer here because there are four columns and the units differ.

§colspan="4"§ is justified because the note is not a fourth circuit and does not belong to one column. It covers the whole row. The Finnish sentence says I was computed from I = U / R. Do not use colspan to shove a name into the visual center. If circuit C had not been measured yet, the row would still be four cells, and the empty data cells would be empty §td§ elements, not missing tags.

On the program side the same facts are an array of structs with fields U, R, and I. The name can be its own character array. The HTML is not that memory. It is the lab note whose columns match the fields.

## How you check it in the browser

Open the page and read the table aloud, one column at a time. Every number has a header. If you have to trace a vertical line with your finger to know whether 220 is resistance or voltage, the header or the scope is weak. A screen reader is the stricter test: you hear the header and the cell together, for example the voltage and the number 12.

Count the cells in a row. Each of the three circuits has four cells, and the note row has one cell whose colspan is 4. If the note pushes the columns crooked, colspan is missing or has the wrong number. If a number sits under the neighbor's header, the row is missing a §td§.

Check that the table is not layout. Narrow the window. A measurement table may scroll sideways, because it is data. If the whole course page, menu included, is inside one table and shrinks until it is unreadable, you built 1999 columns. Move the menu into §nav§ and leave only the circuits in the table.

## What this is not

A table is not a §Circuit rows[3]§ in memory. You can think of a struct with fields U, R, and I, and an array of three such structs. The calculation I = U / R happens in the program or by hand on paper. HTML shows numbers that are already computed. The text of a cell is not a double, and the browser does not divide volts by ohms for you.

A table is not a list. The steps "connect the meter" and "read the voltage" are not columns. They are an §ol§. A name and a value, with no repeated row, can be a §dl§. A table begins when there are several rows and the columns repeat.

A table is not a caption, and it is not a paragraph whose spaces were typed so the numbers would look like columns. A space does not bind a header to a cell. §th§ and §scope§ do.
`,
  },
  media: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

Media sivulla on upotettu tiedosto: kuva, ääni tai video. Selain ei liitä tavuja HTML-tiedostoon niin kuin §#include§ liittää otsaketiedoston käännökseen ennen ajoa. Merkintä nimeää resurssin. Selain tekee erillisen pyynnön, kun sivua näytetään tai kun lukija käynnistää toiston. Jos tiedosto puuttuu, sivu aukeaa silti, ja soitin tai kuva epäonnistuu omassa solmussaan.

Kurssisivun ääni on työohje, ja video on lyhyt mittaus. Jännite on suure U, yksikkö V, resistanssi R. Ohje saa sanoa ääneen, että U on 12 V ja R on 220 Ω, mutta sama luku kuuluu myös kappaleeseen. Kaikki eivät kuule ääntä. Laki tekstissä on U = R * I. Soitin ei ole laskin eikä structin kenttä.

>> Ilman §controls§-attribuuttia käyttäjä ei voi käynnistää toistoa. Älä lisää §autoplay§-attribuuttia. Laboratoriossa ääni ei lähde itsestään.

## Esimerkki rivi riviltä

Esimerkki sitoo kuvan kuvatekstiin ja antaa ääniohjeelle soittimen.

§<figure>§

§  <img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">§

§  <figcaption>Kuva 1. Kytkentäkaavio.</figcaption>§

§</figure>§

§<audio src="ohje.mp3" controls></audio>§

§figure§ ryhmittää kuvan ja näkyvän kuvatekstin. §img§ on sama tyhjä elementti kuin kuvaluvussa: §src§ on polku, §alt§ on korvaava teksti. Korvaava teksti ei ala sanalla kuva. Se sanoo, että vastus ja ledi ovat sarjassa. §figcaption§ on näkyvä rivi "Kuva 1. Kytkentäkaavio." Se **saa** alkaa numerolla, koska se on kuvateksti kaikille lukijoille. Se ei korvaa §alt§-tekstiä. Ruudunlukija tarvitsee yhä kuvauksen, ja näkevä lukija tarvitsee numeroidun kuvatekstin.

§audio§ ei ole tyhjä elementti. Esimerkissä on lopputagi, koska äänellä voi olla varasisältöä. Tässä tiedosto on §src§-attribuutissa ja varasisältö on tyhjä. §controls§ on totuusarvoinen attribuutti. Ilman sitä osa selaimista ei näytä painiketta, jolla ohjeen voi käynnistää. Älä laita äänelle automaattista toistoa. Lukija käynnistää ohjeen, kun hän on valmis kytkemään mittarin.

## Säännöt, jotka menevät helposti väärin

Kuva, ääni ja video ovat eri elementtejä, koska niitä käytetään eri tavalla. Älä tunge videota §img§-tagiin.

- §video§ tarvitsee §controls§ samasta syystä kuin ääni. Ilman säätimiä leike on musta laatikko.
- Kaksi muotoa annetaan §source§-lapsina, esimerkiksi §mittaus.mp4§ ja §mittaus.webm§. Selain valitsee ensimmäisen muodon, jonka se osaa. Se ei soita molempia.
- §preload="metadata"§ hakee keston ja koon, ei koko tiedostoa heti. §preload="auto"§ saattaa imeä ison tiedoston. §preload="none"§ odottaa käynnistystä. Älä käytä autoplayta äänen kanssa.
- §poster§ on kuva, joka näkyy ennen toistoa, jotta laatikko ei ole tyhjä. §width§ ja §height§ varaavat laatikon, sama hyppyongelma kuin kuvalla.
- §alt§ ja §figcaption§ eivät ole sama asia. Videolla ei ole alt-tekstiä. Ajastettu tekstitys on §track§, ja koko puhe kappaleena on litterointi.
- Videon koko on tavuja, usein paljon suurempi kuin PNG. Tarkista koko sivulta [[datakoko|datasize]] ennen kuin julkaiset leikkeen.

§track§ viittaa WebVTT-tiedostoon. §kind="captions"§, §srclang="fi"§ ja §label§ kertovat, mikä raita on suomenkielinen tekstitys. Tekstitys seuraa kelloa toiston aikana. Litterointi kuvatekstin alla on sama asia luettavana ilman toistoa. Tarvitset molemmat, jos ohjeessa on puhetta: luokassa joku ei kuule, ja joku ei paina play-painiketta.

Älä kirjoita pitkää ohjetta vain äänitiedostoon. Kytkentä, U ja R ovat tekstiä sivulla. Ääni saa kerrata ne, ei piilottaa niitä.

## Toinen työstetty esimerkki

Lyhyt laboratorion video näyttää, miten jännite luetaan. Kuvateksti on numeroitu kuten Kuva 1. Videon alla on litterointi, koska kaikki eivät kuule ääntä.

§<figure>§

§  <video controls width="640" height="360" poster="kytkenta.png" preload="metadata">§

§    <source src="mittaus.mp4" type="video/mp4">§

§    <source src="mittaus.webm" type="video/webm">§

§    <track kind="captions" src="mittaus.vtt" srclang="fi" label="Suomi">§

§  </video>§

§  <figcaption>Kuva 1. Jännitteen luku mittarista.</figcaption>§

§</figure>§

§<p>Litterointi: kytke mittari rinnan ledin kanssa, lue jännite U ja kirjaa 12 V. Vastus R on 220 Ω.</p>§

§poster§ käyttää kytkentäkuvaa, jotta ennen toistoa näkyy piirros eikä tyhjä musta. Mittojen ansiosta kappale litteroinnin yläpuolella ei hyppää, kun videon mitat selviävät. Kaksi §source§-riviä kattavat mp4- ja webm-muodot. Tekstitysraina on suomeksi. Kuvateksti näkyy kaikille, myös ilman toistoa.

Litterointi ei ole toinen kuvateksti. §figcaption§ nimeää leikkeen. Kappale kertoo puhutun ohjeen sanoina: mittari rinnan, lue U, kirjaa 12 V, vastus 220 Ω. Ihminen, joka ei kuule, saa saman työohjeen. Älä jätä lukemaa 12 V vain puhuttuun raitaan. Virta lasketaan tästä tekstistä, I = U / R, ei videon aikajanalta.

## Miten tarkistat sen selaimessa

Avaa sivu ilman että painat play-painiketta. Kuvan kuvateksti "Kuva 1. Kytkentäkaavio." näkyy heti. Äänellä on säädin. Videolla näkyy poster-kuva ja säädin, eikä ääni ala itsestään. Jos säädintä ei ole, §controls§ puuttuu. Jos ääni alkaa sivun latautuessa, poista autoplay.

Paina toistoa. Jos selain ei osaa ensimmäistä muotoa, sen pitää ottaa toinen §source§. Kokeile tekstitystä soittimen valikosta. Radan nimi Suomi tulee §label§-attribuutista. Pysäytä ääni ja lue litterointi. Sen pitää sisältää kytkentätapa ja lukema 12 V ilman, että video pyörii.

Avaa verkko-paneeli. HTML, kuva, mp3 tai mp4 ja mahdollinen webm ovat eri pyyntöjä. Videon tavumäärä on omalla rivillään. Jos luku on kymmeniä megatavuja lyhyestä laboratorioleikkeestä, pienennä tai pakkaa tiedosto ennen kurssisivun julkaisua. Rikkinäinen polku näkyy epäonnistuneena pyyntönä, ja sivu itsessään jää näkyviin. Se on eri tilanne kuin C++-ohjelma, joka ei käänny, koska include-tiedosto puuttuu.

## Mitä tämä ei ole

Media ei ole §#include§. Esikääntäjä liittää tekstin käännösyksikköön. Selain jättää HTML-tiedostoon vain viitteen ja hakee tavut erillisellä pyynnöllä. Et näe videon ruutuja, jos avaat pelkän HTML-tiedoston editorissa.

§figcaption§ ei korvaa §alt§-tekstiä, eikä litterointi korvaa tekstitysraitaa kokonaan. Kuvateksti on näkyvä nimi. Korvaava teksti on kuvan sisältö sille, joka ei näe kuvaa. Litterointi on luettava puhe. Tekstitys on ajastettu puhe. Yksi niistä ei hoida kolmen muun työtä.

Soitin ei ole taulukko eikä laskukaava. Älä upota mittaussarjaa videon kuvaan, jossa luvut vilkkuvat ruudulla ilman kappaletta. U, R ja I kirjoitetaan merkintänä, jonka voi kopioida. Video näyttää käden liikkeen, jota still-kuva ei näytä.

Päätä ennen julkaisua, tarvitaanko liikkuvaa kuvaa ollenkaan. Jos leike näyttää vain mittarin lukeman 12 V, luku kuuluu kappaleeseen ja video on tarpeeton paino. Liike on perusteltu, kun johtimen paikka kädessä ei selviä still-kuvasta. Silloinkin §poster§, leveys, korkeus, §controls§ ja litterointi kuuluvat merkintään. Lyhyt mp3-ohje on usein kevyt. Minuutin video voi olla kymmeniä megatavuja, ja jokainen opiskelija hakee sen omalla pyynnöllään. Katso tavumäärä verkko-paneelista ja vertaa sitä kohtaan [[datakoko|datasize]] ennen kuin linkität tiedoston kurssille. Jos pyyntö epäonnistuu, HTML-sivu jää pystyyn: se ei ole käännösvirhe, vaan puuttuva resurssi. Korjaa polku, älä siirrä videon tavuja keskelle merkintää. Älä käynnistä ääntä automaattisesti edes lyhyessä ohjeessa. Luokassa vieressä oleva kone ei saa alkaa puhua, kun sivu avataan. Tekstitystiedosto on sekin erillinen pyyntö. Jos vtt-polku on väärä, video voi silti soida, mutta ajastettu teksti puuttuu. Siksi litterointikappale ei ole ylimääräinen koriste vaan varapolku.
`,
    en: `
## What this is, and how it differs from a C++ program

Media on the page is an embedded file: an image, a sound, or a video. The browser does not paste those bytes into the HTML the way §#include§ pastes a header into the translation unit before the program runs. The markup names the resource. The browser makes a separate request when the page is shown, or when the reader starts playback. If the file is missing, the page still opens, and the player or the image fails inside its own node.

The sound on this course page is a spoken instruction, and the video is a short measurement. Voltage is the quantity U, the unit is V, and resistance is R. The narration may say that U is 12 V and R is 220 Ω, but the same numbers belong in a paragraph. Not everyone can hear the audio. The law in the text is U = R * I. A player is not a calculator and not a field of a struct.

>> Without the §controls§ attribute the user cannot start playback. Do not add §autoplay§. In a lab the sound must not start by itself.

## The sample, line by line

The sample binds an image to a caption and gives the spoken instruction a player.

§<figure>§

§  <img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">§

§  <figcaption>Kuva 1. Kytkentäkaavio.</figcaption>§

§</figure>§

§<audio src="ohje.mp3" controls></audio>§

§figure§ groups the image and the visible caption. §img§ is the same void element as in the image chapter: §src§ is the path, §alt§ is the replacement text. The replacement text does not start with the word image or kuva. It says the resistor and the LED are in series. §figcaption§ is the visible line "Kuva 1. Kytkentäkaavio.", which means "Figure 1. Circuit diagram." It **may** start with a number, because it is a caption for every reader. It does not replace §alt§. A screen reader still needs the description, and a sighted reader still needs the numbered caption.

§audio§ is not a void element. The sample has a closing tag, because audio can contain fallback content. Here the file is in the §src§ attribute and the fallback is empty. §controls§ is a boolean attribute. Without it some browsers show no button with which to start the instruction. The file §ohje.mp3§ is the spoken lab note. Do not set the sound to play automatically. The reader starts it when they are ready to connect the meter.

## Rules that are easy to get wrong

Image, audio, and video are different elements because they are used differently. Do not stuff a video into an §img§ tag.

- §video§ needs §controls§ for the same reason audio does. Without controls the clip is a black box.
- Two formats are given as §source§ children, for example §mittaus.mp4§ and §mittaus.webm§. The browser picks the first type it can decode. It does not play both.
- §preload="metadata"§ fetches the duration and the size, not the whole file at once. §preload="auto"§ may pull a large file. §preload="none"§ waits for playback. Do not use autoplay with sound.
- §poster§ is the image shown before playback, so the box is not empty. §width§ and §height§ reserve the box, the same jump problem as with an image.
- §alt§ and §figcaption§ are not the same thing. A video has no alt text. Timed captions are a §track§. The full speech as a paragraph is a transcript.
- A video's size is bytes, often far larger than a PNG. Check the size with [[datakoko|datasize]] before you publish the clip.

§track§ points at a WebVTT file. §kind="captions"§, §srclang§, and §label§ say which track is the Finnish caption track. Captions follow the clock during playback. A transcript under the caption is the same information readable without pressing play. You need both when the instruction is spoken: someone in the room cannot hear, and someone will not press play.

Do not put a long instruction only in the audio file. The circuit, U, and R are text on the page. The sound may repeat them. It must not hide them.

## A second worked example

A short lab video shows how the voltage is read. The caption is numbered in the "Kuva 1" style. Under the video there is a transcript, because not everyone can hear the audio.

§<figure>§

§  <video controls width="640" height="360" poster="kytkenta.png" preload="metadata">§

§    <source src="mittaus.mp4" type="video/mp4">§

§    <source src="mittaus.webm" type="video/webm">§

§    <track kind="captions" src="mittaus.vtt" srclang="fi" label="Suomi">§

§  </video>§

§  <figcaption>Kuva 1. Jännitteen luku mittarista.</figcaption>§

§</figure>§

§<p>Litterointi: kytke mittari rinnan ledin kanssa, lue jännite U ja kirjaa 12 V. Vastus R on 220 Ω.</p>§

The caption means "Figure 1. Reading the voltage from the meter." §poster§ uses the circuit image so that, before playback, you see the drawing and not an empty black rectangle. The width and height keep the transcript paragraph from jumping when the video's size becomes known. The two §source§ lines cover mp4 and webm. The caption track is Finnish, label Suomi. The visible caption is there for everyone, even if they never press play.

The transcript is not a second caption. §figcaption§ names the clip. The paragraph states the spoken instruction in words: connect the meter in parallel with the LED, read the voltage U, write down 12 V, the resistor R is 220 Ω. A person who cannot hear gets the same lab instruction. Do not leave the reading 12 V only on the spoken track. The current is computed from this text, I = U / R, not from a frame on the timeline.

## How you check it in the browser

Open the page without pressing play. The image caption "Kuva 1. Kytkentäkaavio." is visible at once. The audio has a control. The video shows the poster and a control, and the sound does not start by itself. If there is no control, §controls§ is missing. If the sound starts on load, remove autoplay.

Press play. If the browser cannot decode the first format, it should take the second §source§. Try captions from the player's menu. The track name Suomi comes from the §label§ attribute. Stop the audio and read the transcript. It must contain the connection and the reading 12 V while the video is not running.

Open the Network panel. The HTML, the image, the mp3 or mp4, and a possible webm are separate requests. The video's byte size is on its own row. If a short lab clip is tens of megabytes, shrink or compress the file before you publish the course page. A broken path shows up as a failed request, and the page itself stays visible. That is a different failure from a C++ program that does not compile because an include file is missing.

## What this is not

Media is not §#include§. The preprocessor pastes text into the translation unit. The browser leaves only a reference in the HTML file and fetches the bytes with a separate request. You will not see the video frames by opening the HTML file in an editor.

§figcaption§ does not replace §alt§, and a transcript does not fully replace a caption track. The figcaption is a visible name. The replacement text is the image content for someone who cannot see the image. The transcript is readable speech. The track is timed speech. One of them does not do the job of the other three.

A player is not a table and not a formula. Do not embed a measurement series in a video where numbers flash on the screen with no paragraph. U, R, and I are written as markup you can copy. The video shows a hand movement that a still image does not show.
`,
  },
  head: {
    fi: `
## Mitä tämä on, ja miten se eroaa C++-ohjelmasta

§head§ on tiedoston näkymätön alku. Selain lukee sen ennen kuin piirtää rungon, mutta lukija ei näe head-elementin sisältöä sivulla. C++-ohjelmassa kaikki, minkä tulostat, on tarkoitettu ulos. Tässä osa tiedostosta on koneelle: merkistö, kieli, välilehden nimi, tyylin ja skriptin osoitteet. Näkyvä otsikko on eri asia ja elää §body§-osassa.

Kurssisivu on suomeksi, joten juurielementissä on §lang="fi"§. Mittaussivun suureet ovat tutut: jännite U, yksikkö V, resistanssi R, laki U = R * I. Nämä luvut kuuluvat runkoon, kappaleeseen tai otsikkoon. Head kertoo, *miten* sivu luetaan, ei mikä jännite mitattiin. Ilman sitä selain arvaa merkistön ja puhelimen leveyden, ja arvaus on usein väärä.

>> §head§ ei ole §header§. Header on näkyvä ylätunniste rungossa. Head on metatietoa ennen runkoa, eikä selain piirrä sitä.

## Esimerkki rivi riviltä

Esimerkki on kokonainen pieni dokumentti. Skripti on rungon lopussa.

§<!DOCTYPE html>§

§<html lang="fi">§

§  <head>§

§    <meta charset="utf-8">§

§    <meta name="viewport" content="width=device-width, initial-scale=1">§

§    <title>Mittaus</title>§

§    <link rel="stylesheet" href="tyyli.css">§

§  </head>§

§  <body>§

§    <h1>Mittaus</h1>§

§    <script src="app.js"></script>§

§  </body>§

§</html>§

§<!DOCTYPE html>§ on ensimmäinen rivi. Se pyytää selainta käyttämään nykyistä tilaa, ei vanhaa yhteensopivuustilaa, jossa vanhat asetteluvirheet jäljitellään. §html§ käärii koko dokumentin. §lang="fi"§ kertoo kielen ruudunlukijalle ja käännöstyökaluille.

§meta charset="utf-8"§ ilmoittaa merkistön. Se on head-osan alussa, ennen §title§-elementtiä, jotta otsikon kirjaimet tulkitaan samalla merkistöllä. Katso tavujen ja merkkien suhde sivulta [[UTF-8|textsize]]. Ilmoitus ei muunna tavuja. Editorin pitää tallentaa tiedosto UTF-8-muodossa.

§viewport§ asettaa leveydeksi laitteen leveyden ja alkumittakaavaksi 1. §title§ on välilehden nimi, tässä Mittaus. Se ei ole §h1§, vaikka teksti sattuu olemaan sama. §link§ hakee tyylitiedoston §tyyli.css§. §body§ alkaa näkyvällä otsikolla. §script§ viittaa tiedostoon §app.js§ ja on viimeisenä, joten jäsennin on jo nähnyt otsikon, kun skripti ajetaan. Tässä näytteessä ei ole §defer§-attribuuttia, koska skripti ei ole head-osassa.

## Säännöt, jotka menevät helposti väärin

Näkymätön osa on pieni ja tarkka. Yksi puuttuva rivi rikkoo suomen kirjaimet tai puhelimen näkymän, vaikka runko olisi oikein.

- Ilman §charset§-merkintää ä ja ö hajoavat. Selain saattaa arvata väärän merkistön, ja "jännitteen" kirjaimet muuttuvat roskaksi. Sama koskee välilehden nimeä.
- Ilman §viewport§-riviä puhelin näyttää pienen työpöytäsivun. Se latoo sivun leveänä, usein noin 980 kuvapisteen levyisenä, ja kutistaa sen. Teksti on pientä.
- §title§ on välilehti ja kirjanmerkki, ei sivun pääotsikko. §h1§ on näkyvä otsikko. Ne saavat olla eri merkkijonot. Toisen muuttaminen ei muuta toista.
- Tyylitiedoston linkki on head-osassa, jotta ensimmäinen piirto on tyylitelty. Linkki rungon lopussa näyttää ensin paljaan otsikon ja vasta sitten tyylin.
- Skripti head-osassa ilman §defer§ pysäyttää jäsentämisen: selain hakee ja ajaa skriptin ennen kuin jatkaa. §defer§ hakee skriptin jäsentämisen aikana ja ajaa sen, kun dokumentti on jäsennetty, dokumentin järjestyksessä.
- §<script type="module" src="app.js"></script>§ on oletuksena deferred. Yksi lause riittää: moduulia ei tarvitse erikseen merkitä defer-attribuutilla.
- Älä kirjoita pitkää ohjelmaa sivun sisään. Mittauksen logiikka on tiedostossa §app.js§. Funktiot ja silmukat kuuluvat sinne, eivät keskelle merkintää.
- Favicon on pieni kuvake välilehdessä: §<link rel="icon" href="favicon.ico">§. Se ei korvaa otsikkoa.

§meta name="keywords"§ ei vaikuta. Hakukoneet eivät käytä sitä. Älä käytä aikaa sanalistaan, joka väittää sivun käsittelevän jännitettä. Sisältö rungossa tekee sen.

Jos siirrät näytteen skriptin head-osaan, lisää §defer§. Ilman sitä skripti, joka lukee §h1§-elementin, ajetaan ennen kuin otsikko on puussa. Rungon lopussa oleva skripti toimii ilman defer-attribuuttia, koska paikka jonossa on jo otsikon jälkeen. Tapa, jonka kannattaa oppia, on ulkoinen tiedosto ja defer, kun skripti elää head-osassa.

## Toinen työstetty esimerkki

Mittaussivun täysi runko linkittää §tyyli.css§ ja §app.js§. Skripti on head-osassa ja deferred. Välilehden nimi on pidempi kuin näkyvä otsikko, jotta näet niiden eron. Favicon on mukana.

§<!DOCTYPE html>§

§<html lang="fi">§

§  <head>§

§    <meta charset="utf-8">§

§    <meta name="viewport" content="width=device-width, initial-scale=1">§

§    <title>Mittaus, tasavirtapiiri</title>§

§    <link rel="icon" href="favicon.ico">§

§    <link rel="stylesheet" href="tyyli.css">§

§    <script src="app.js" defer></script>§

§  </head>§

§  <body>§

§    <h1>Mittaus</h1>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </body>§

§</html>§

Rungossa näkyy otsikko Mittaus ja kappale, jossa jännite U on 12 V ja resistanssi R on 220 Ω. Välilehti sanoo enemmän: mittaus ja tasavirtapiiri. Kieli on fi, koska sanat ovat suomeksi. Merkistö on utf-8, joten ö ja ä kappaleessa ja otsikossa pysyvät kunnossa, kun tiedosto on tallennettu samassa merkistössä. Tyylitiedosto ja skripti ovat erillisiä tiedostoja. Sivu ei sisällä pitkää ohjelmaa inline-skriptinä.

Tämä runko ei vielä ole raportin osiot. Niihin kuuluvat header, main ja footer, ja ne tulevat rungon sisään. Head pysyy samana, kun lisäät osiot. Älä siirrä kappaletta U:sta ja R:stä head-osaan. Sitä ei piirrettäisi.

## Miten tarkistat sen selaimessa

Avaa sivun lähdekoodi, View Source, älä vain valmista näkymää. Head ei näy sivulla, mutta sen pitää näkyä lähteessä: doctype, kieli, charset, viewport, title, tyylilinkki ja skripti. Jos lähteessä ei ole charset-riviä, ä ja ö voivat näyttää oikeilta vain siksi, että selain arveli. Kirjoita otsikkoon sana jännite ja lataa uudelleen. Roskaksi muuttuneet kirjaimet tarkoittavat, että tavut ja ilmoitettu merkistö eivät täsmää.

Katso välilehden nimeä. Sen pitää vastata §title§-elementtiä, ei automaattisesti §h1§-elementtiä. Tässä esimerkissä välilehti on "Mittaus, tasavirtapiiri" ja sivun otsikko on "Mittaus". Jos ne ovat aina samat, et ole vielä tarkistanut, että ne ovat eri paikkoja. Muuta title ja lataa. Välilehti vaihtuu, näkyvä otsikko ei.

Avaa puhelimen emulaattori selaimen työkaluista, älä tyydy kaventamaan työpöytäikkunaa. Ilman viewport-riviä emuloitu puhelin latoo leveän sivun ja kutistaa sen, joten teksti on pientä. Rivin kanssa leveys on laitteen leveys. Verkko-paneelissa §tyyli.css§ ja §app.js§ ovat omat pyyntönsä, eivät HTML-tiedoston sisään liitettyä tekstiä. Jos skriptipyyntöä ei näy, §src§ on väärä. Jos sivu jumittuu ennen otsikkoa ja skripti on head-osassa ilman defer-attribuuttia, lisää defer.

## Mitä tämä ei ole

Head ei ole näkyvä ylätunniste. Kurssin nimi ja §h1§ eivät kuulu sinne. Ne kuuluvat §header§-elementtiin rungossa. Head ei myöskään ole paikka mittauspöytäkirjan kappaleille. Lukija ei näe niitä.

§meta name="keywords"§ ei ole osa tätä sivua. Sanalista ei paranna laboratoriosivua eikä korvaa otsikkoa, kappaletta tai taulukkoa. Älä kopioi vanhaa mallia, jossa keywords-rivi väittää sivun aiheeksi sanan jännite.

Head ei ole ohjelma. Pitkä inline-skripti keskellä merkintää sekoittaa kaksi kieltä samaan tiedostoon ja voi estää jäsentämisen, jos se on head-osassa ilman defer-attribuuttia. C++:ssa et kirjoittaisi funktioiden runkoja otsaketiedoston esittelyrivien väliin ilman syytä. Täällä esittely on pieni head, ja ohjelma on §app.js§.

Järjestys §head§-osan sisällä on osa tarkistusta. §charset§ tulee ensin, jotta §title§ tulkitaan oikein. §viewport§ tulee ennen kuin selain lukee rungon. Tyylilinkki on ennen skriptiä, jotta ensimmäinen piirto ehtii käyttää tyyliä. §defer§-skripti saa olla head-osassa, koska se ei pysäytä jäsentämistä. Favicon-linkki voi olla näiden joukossa, eikä sen paikka muuta otsikkoa. Jos lisäät myöhemmin toisen tyylitiedoston, se on uusi §link§-rivi, ei koodi, jonka liität HTML-tiedoston keskelle. Verkko-paneeli näyttää silloin kaksi css-pyyntöä ja yhden js-pyynnön.
`,
    en: `
## What this is, and how it differs from a C++ program

§head§ is the invisible start of the file. The browser reads it before painting the body, but a reader does not see the contents of the head element on the page. In a C++ program, what you print is meant as output. Here part of the file is for the machine: the encoding, the language, the tab name, and the addresses of the style sheet and the script. The visible heading is a different thing and lives in the §body§.

The course page in the first sample is in Finnish, so the root element has §lang="fi"§. The quantities on the measurement page are the familiar ones: voltage U, unit V, resistance R, and the law U = R * I. Those numbers belong in the body, in a paragraph or a heading. The head says *how* the page is read, not which voltage was measured. Without it the browser guesses the encoding and the phone width, and the guess is often wrong.

>> §head§ is not §header§. A header is the visible banner in the body. Head is metadata before the body, and the browser does not paint it.

## The sample, line by line

The sample is a complete small document. The script is at the end of the body.

§<!DOCTYPE html>§

§<html lang="fi">§

§  <head>§

§    <meta charset="utf-8">§

§    <meta name="viewport" content="width=device-width, initial-scale=1">§

§    <title>Mittaus</title>§

§    <link rel="stylesheet" href="tyyli.css">§

§  </head>§

§  <body>§

§    <h1>Mittaus</h1>§

§    <script src="app.js"></script>§

§  </body>§

§</html>§

§<!DOCTYPE html>§ is the first line. It asks the browser to use the current standards mode, not an old compatibility mode that imitates ancient layout bugs. §html§ wraps the whole document. §lang="fi"§ tells a screen reader and translation tools that the sample page is Finnish. "Mittaus" means measurement.

§meta charset="utf-8"§ declares the encoding. It sits at the start of §head§, before §title§, so the letters of the title are decoded with the same encoding. See how bytes and characters relate in [[UTF-8|textsize]]. The declaration does not convert the bytes. The editor must save the file as UTF-8.

The viewport meta sets the width to the device width and the initial scale to 1. §title§ is the name of the tab, here Mittaus. It is not the §h1§, even though the text happens to match. §link§ fetches the style sheet §tyyli.css§. §body§ begins with the visible heading. §script§ points at §app.js§ and is last, so the parser has already seen the heading when the script runs. This sample has no §defer§ attribute, because the script is not in the head.

## Rules that are easy to get wrong

The invisible part is small and exact. One missing line breaks Finnish letters or the phone layout even when the body is right.

- Without §charset§, ä and ö break. The browser may guess the wrong encoding, and the letters in a word like jännite turn into garbage. The same happens to the tab name.
- Without the §viewport§ line, a phone shows a tiny desktop page. It lays the page out wide, often around 980 pixels, and scales that layout down. The text is small.
- §title§ is the tab and the bookmark, not the page heading. §h1§ is the visible heading. They may be different strings. Changing one does not change the other.
- The style sheet link belongs in the head so the first paint is styled. A link at the end of the body shows a bare heading first and the style afterward.
- A script in the head without §defer§ stops parsing: the browser fetches and runs the script before it continues. §defer§ downloads during parsing and runs the script after the document is parsed, in document order.
- §<script type="module" src="app.js"></script>§ is deferred by default. One sentence is enough: a module does not need a separate defer attribute.
- Do not put a long program inline. The measurement logic lives in §app.js§. Functions and loops belong there, not in the middle of the markup.
- A favicon is the small icon in the tab: §<link rel="icon" href="favicon.ico">§. It does not replace the title.

§meta name="keywords"§ does not matter. Search engines do not use it. Do not spend time on a word list that claims the page is about voltage. The content in the body does that.

If you move the sample's script into the head, add §defer§. Without it, a script that reads the §h1§ runs before the heading is in the tree. A script at the end of the body works without defer, because its place in the file is already after the heading. The habit to learn is an external file and defer when the script lives in the head.

## A second worked example

A full skeleton for the measurement page links §tyyli.css§ and §app.js§. The script is in the head and deferred. The tab name is longer than the visible heading so you can see they differ. The favicon is included.

§<!DOCTYPE html>§

§<html lang="fi">§

§  <head>§

§    <meta charset="utf-8">§

§    <meta name="viewport" content="width=device-width, initial-scale=1">§

§    <title>Mittaus, tasavirtapiiri</title>§

§    <link rel="icon" href="favicon.ico">§

§    <link rel="stylesheet" href="tyyli.css">§

§    <script src="app.js" defer></script>§

§  </head>§

§  <body>§

§    <h1>Mittaus</h1>§

§    <p>U = 12 V ja R = 220 Ω.</p>§

§  </body>§

§</html>§

The body shows the heading Mittaus and a paragraph where the voltage U is 12 V and the resistance R is 220 Ω. The tab says more: measurement, and the DC circuit (tasavirtapiiri). The language is fi because the words are Finnish. The encoding is utf-8, so ä and ö in the title stay intact when the file was saved in that same encoding. The style sheet and the script are separate files. The page does not contain a long program as an inline script.

This skeleton is not yet the report's regions. Those are header, main, and footer, and they go inside the body. The head stays as it is when you add the regions. Do not move the paragraph about U and R into the head. It would not be painted.

## How you check it in the browser

Open View Source, not only the rendered page. The head is invisible on the page, but it must be visible in the source: the doctype, the language, the charset, the viewport, the title, the style link, and the script. If the source has no charset line, ä and ö may look correct only because the browser guessed. Put the word jännite in the title and reload. Letters that turned into garbage mean the bytes and the declared encoding disagree.

Look at the tab name. It must follow the §title§ element, not automatically the §h1§. In this example the tab is "Mittaus, tasavirtapiiri" and the visible heading is "Mittaus". If they are always the same string, you have not yet checked that they are different slots. Change the title and reload. The tab changes. The visible heading does not.

Open the browser's phone emulator. Do not stop at narrowing the desktop window. Without the viewport line, the emulated phone lays out a wide page and scales it down, so the text looks tiny. With the line, the layout width is the device width. In the Network panel, §tyyli.css§ and §app.js§ are their own requests, not text pasted into the HTML file. If the script request is missing, §src§ is wrong. If the page stalls before the heading and the script is in the head without defer, add defer.

## What this is not

The head is not the visible banner. The course name and the §h1§ do not belong there. They belong in a §header§ in the body. The head is also not a place for the paragraphs of the lab report. A reader would not see them.

§meta name="keywords"§ is not part of this page. A word list does not improve a lab page and does not replace a heading, a paragraph, or a table. Do not copy an old template whose keywords line claims the topic is voltage.

The head is not the program. A long inline script in the middle of the markup mixes two languages in one file, and it can block parsing if it sits in the head without defer. In C++ you would not write function bodies between the declarations of a header without a reason. Here the declaration is a small head, and the program is §app.js§.
`,
  },
};
