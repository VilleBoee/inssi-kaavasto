import type { Copy } from "./types";

/** JavaScript chapters, modules through storage. Code spans use §like this§. */
export const JS_CHAPTERS_C: Record<string, Copy> = {
  modules: { fi: `## Mikä moduuli on, C++:aan verrattuna

[[Moduuli]] on yksi **JavaScript**-tiedosto, jolla on oma näkyvyysalue. Nimi, jonka ilmoitat tiedostossa, pysyy muilta tiedostoilta piilossa, kunnes [[export]] julkaisee sen. Toinen tiedosto ottaa nimen käyttöönsä sanalla [[import]]. C++ jakaa koodia toisin. Otsaketiedosto on lähdetekstiä, ja #include käskee esikääntäjää *liittämään* sen käännösyksikköön. Samat esittelyt voidaan kääntää monta kertaa, siksi otsakkeissa on suojaukset. Export ei ole liittämistä. Moottori suorittaa moduulin kerran. Jokainen tuoja käyttää sen yhden suorituksen luomia sidontoja. Tiedostosta ei synny toista kopiota, eikä script-tagin takana ole erillistä linkkeriä.

Tiedoston ylätason koodi käynnistyy, kun moduuli tuodaan ensimmäisen kerran, ei uudestaan joka tuojalle. Jos tiedoston alku tulostaa rivin, näet rivin kerran, vaikka kolme tiedostoa toisi moduulin. Pidä sivuvaikutukset funktioissa, joita kutsut tarkoituksella. Kierto, jossa A tuo B:n ja B tuo A:n, on myöhemmin laillinen ja nyt sekava. Älä rakenna kiertoa ensimmäisenä päivänä. Vie tuonnit yhteen suuntaan: pieni kirjastotiedosto, sitten tiedosto, joka käynnistää ohjelman.

Nimetty vienti säilyttää nimen lähteessä: export function area. Tuoja kirjoittaa saman nimen tai vaihtaa sen sanalla as. Oletusvienti on yksi nimetön arvo tiedostoa kohden, ja jokainen tuoja keksii nimen itse. Suosi nimettyjä vientejä, kun opettelet. Nimi kulkee funktion mukana, tiedosto voi viedä useita funktioita, ja editori osaa nimetä ne uudelleen. Käytä oletusvientiä vain, jos kirjasto, jota et hallitse, on jo valinnut sen.

## Näyte rivi riviltä

Tämän kurssin suoritin on yksi tiedosto. Se ei ole selain, eikä se voi ladata naapuritiedostoa. Näyte näyttää siksi funktion ja kutsun yhdessä. Oikeassa projektissa jako on kaksi moduulia. area.js vie funktion area. main.js tuo sen. Lue päällekkäin asetettu näyte niin kuin nuo kaksi tiedostoa.

§function area(width, height) { return width * height; }§

Rivi esittelee funktion area. width ja height ovat parametreja, nimiä arvoille, jotka kutsuja antaa. Runko palauttaa niiden tulon. Parametrien vieressä ei ole tyyppiä. Jos molemmat arvot ovat lukuja, tulo on luku. Mitään ei viedä, koska suorittimessa on vain yksi tiedosto. Tiedostossa area.js sama esittely alkaisi sanalla export. Se tekee funktiosta näkyvän muille moduuleille.

§console.log(area(3, 4));§

Rivi kutsuu arean arvoilla 3 ja 4 ja tulostaa paluuarvon. Kutsu tapahtuu nyt, kun tiedosto käy. Tuloste on 12. Loki on tämän konsolisuorittimen tapa näyttää tulos. Selain voi myös tulostaa lokiin, mutta sivu ei saa riippua konsolista varsinaisessa työssä.

Pidä oikea jako mielessä. area.js sisältää funktion rivin ja sen edessä export. main.js sisältää rivin import { area } from "./area.js"; ja saman lokikutsun. Polku alkaa merkeillä ./ koska moduuli on oma tiedostosi tuojan vieressä. Polku ilman pistettä on paketin nimi, ei suhteellinen tiedosto. Aaltosulkeet kuuluvat nimettyyn vientiin. Oletustuonnissa ei ole sulkeita, ja se on tälle funktiolle väärä muoto.

>> Kurssin suoritin on yksi tiedosto, ei selain. Sillä ei ole document-oliota eikä localStoragea. Näyte tulostaa vain 12. Oikeassa jaossa area.js vie arean ja main.js tuo sen.

## Helppoja virheitä

- Sulkeet unohtuvat. import area from "./area.js" pyytää oletusvientiä. Nimetty funktio ei saavu. area on kutsussa undefined, joten virhe näyttää myöhemmältä kuin tuontirivi.

- Polkua kohdellaan kuin C++:n include-polkua. "./area.js" on osoite suhteessa tähän moduuliin. "area.js" ilman pistettä on eri pyyntö. Pääte .js on osa osoitetta, jonka selain hakee. Otsakenimi area.h kuuluu toiseen kieleen.

- Tekstikopiota odotetaan. Tuojat jakavat elävän sidonnan. Include-suojaa ei kirjoiteta, koska tiedostoa ei liitetä toista kertaa. Jälkikäteen ei myöskään ole mitään linkitettävää.

- Kirjasto tuo ohjelman takaisin, jotta se näkisi sen. Anna arvot funktiolle parametreina. Kierrot ovat myöhempi aihe, eivät ensimmäisen päivän rakenne.

- Tiedoston ylätasolla tehdään työ, joka piti tehdä kutsua kohden. Ylätason laskuri kasvaa kerran latausta kohden. Laita se funktion sisään, jos jokaisen kutsun pitää liikuttaa sitä.

## Toinen esimerkki

Tällä kurssilla jännitteen suure on U ja yksikkö on V. Apufunktio voi laskea virran jännitteestä ja resistanssista. Oikea moduuli vie sen nimellä.

§export function current(voltage, resistance) { return voltage / resistance; }§

voltage on U voltteina. resistance on ohmeina. Kun molemmat ovat lukuja eikä resistanssi ole nolla, paluuarvo on virta ampeereina. Tämä versio ei testaa nollaa. Nollalla jakaminen tuottaa Infinity-arvon, joka valuu myöhempään laskentaan ja on vaikea huomata. Myöhempi esimerkki voi palauttaa null. Sana export on koko julkinen pinta. Toinen tiedosto tuo vain tuon nimen.

§import { current } from "./current.js";§

§console.log(current(12, 4));§

Polku alkaa merkeillä ./. Aaltosulkeet toistavat vientinimen. Kutsu antaa 12 V ja 4 ohmia, ja loki näyttää 3. Funktio ei koske sivuun, joten se kuuluu moduuliin, jossa ei ole document-oliota eikä verkkoa. Pidä nimi current, jos lisäät nollatarkistuksen myöhemmin, jotta vanhat tuojat pysyvät kunnossa. Suosi tätä nimettyä muotoa oletusviennin sijaan. Sähköalan apufunktioita kertyy pian toinenkin, ja oletuspaikkaan mahtuu vain yksi arvo.

## Miten tarkistat

Tässä suorittimessa lue tulostettu luku. area(3, 4) tulostaa 12. Tulos 34 tarkoittaa, että arvot olivat merkkijonoja ja liitit ne. Tulos undefined tarkoittaa, että funktiosta puuttuu return tai kutsumasi nimi ei ole se, jonka määritit.

Oikealla selainsivulla moduulia ei ladata tavallisella script-tagilla. Tagissa pitää olla type=module. Ilman määritettä tiedosto on klassinen skripti, ja export sekä import ovat syntaksivirheitä. Määritteen kanssa selain hakee kirjoittamasi suhteelliset polut. Verkkopaneelissa area.js pyydetään kerran, ei kerran joka tuojaa kohden. Huono polku on epäonnistunut haku, ei linkkerin viesti ratkaisemattomasta symbolista. Korjaa merkkijono. Älä etsi makefilea.

Ylimääräinen tarkistus: tuo sama funktio toisesta tiedostosta ja tulosta yksi rivi area.js-tiedoston alussa. Rivin pitää näkyä yhä vain kerran. Se on moduuli, joka käy kerran. Poista loki sen jälkeen, jotta kirjasto pysyy hiljaisena.

## Mitä tämä ei ole

Moduuli ei ole otsaketiedosto, eikä import ole linkkeri. Ei ole tiedostoa area.h, joka esittelisi funktion, ja erillistä tiedostoa, joka määrittelisi sen. Export-rivi on molemmat. Include-suojaa ei ole, koska mitään ei liitetä. Ei ole myöhäistä vaihetta, joka sovittaisi symbolit käännöksen jälkeen. Selain joko haki moduulin ja suoritti sen, tai pyyntö epäonnistui.

Moduuli ei ole luokka eikä olio, joka pitää rakentaa. Se on tiedosto. Sen funktiot voivat pysyä tavallisina funktioina. Niitä ei tarvitse kääriä nimiavaruuteen, ellet halua sitä muotoa. Kertasuoritus ei ole konstruktori. Se tapahtuu, koska script-tagi osoitti tiedostoon tai koska toinen moduuli toi sen.

Yksityisyys on tarkoitus, ei paikka kätkeä kiertoa tai hidasta silmukkaa ylätasolle. Muut tiedostot näkevät vain nimet, jotka viet. Pidä lista lyhyenä, suosi nimettyjä vientejä, aloita omat polkusi merkeillä ./ ja jätä kehämuotoiset tuonnit rauhaan, kunnes yksisuuntainen jako tuntuu tavalliselta.

## Elävä sidonta ja polku

Kun tuot funktion, et kopioi sen koodia omaan tiedostoosi. Saat sidonnan, joka osoittaa moduulin jo luomaan funktioon. Jos moduuli myöhemmin sijoittaa saman vientinimen uuteen funktioon, tuojat näkevät uuden funktion ilman uutta import-riviä. Siksi vientien uudelleensijoittamista kannattaa välttää. Ajattele nimeä vakaana sopimuksena. C++:n otsakekopio ei päivity itsestään jo käännettyihin yksiköihin. JavaScriptin sidonta on elävä, mutta sinun ei tarvitse käyttää sitä temppuna. Vie vakaa funktio ja jätä nimi rauhaan.

Suhteellinen polku ratkaistaan moduulin oman osoitteen mukaan, ei sivun osoitteen mukaan. Jos main.js on kansiossa /app ja se tuo "./lib/area.js", selain pyytää /app/lib/area.js. Kaksi pistettä, "../area.js", nousee yhden kansion. C++:n include-polut tulevat kääntäjän asetuksista. Täällä polku on merkkijono lähdekoodissa, ja väärä kansio näkyy verkkovirheenä. Kirjoita ./ aina, kun tiedosto on sinun. Älä jätä pistettä pois toivossa, että selain arvaa kansion.

Jännitteen apufunktio pysyy samassa kurissa. current ottaa U:n voltteina ja resistanssin ohmeina. Se ei lue sivua eikä talleta mitään. Kun jaat sen omaan tiedostoon, main.js vain tuo nimen ja tulostaa. Suoritin näyttää funktion ja kutsun yhdessä, koska toista tiedostoa ei voi ladata. Älä rakenna tästä päätelmää, että export olisi tarpeeton. Ilman exportia toinen tiedosto ei näe funktiota lainkaan, vaikka se olisi samassa kansiossa.
`, en: `## What a module is, next to C++

A [[module]] is one **JavaScript** file with a private scope. A name you declare stays invisible to every other file until you [[export]] it. The other file uses [[import]] to bind that name. C++ does the opposite kind of sharing. A header is source text, and #include tells the preprocessor to *paste* that text into the translation unit. The same declarations can be compiled many times, which is why include guards exist. Export is not a paste. The engine evaluates the module once. Every importer then shares the bindings that single run created. You do not get a second copy of the file, and there is no linker stage hiding behind the script tag.

Top-level code runs when the module is first imported, not again for each importer. If the top of the file prints a line, you see it once even when three files import the module. Keep side effects inside functions you call on purpose. A cycle, where A imports B and B imports A, is legal later and confusing now. Do not build one on day one. Point imports one way: a small library file, then the file that starts the program.

A named export keeps its name at the source: export function area. The importer writes that name, or renames it with as. A default export is one unnamed value per file, and each importer invents a name. Prefer named exports while you learn. The name travels with the function, a file can export several functions, and the editor can rename them. Use a default only when a library you do not control already shipped one.

## The sample, line by line

This course runner is one file. It is not a browser, and it cannot load a neighbour file. The sample therefore shows the function and the call together. In a real project the split is two modules. area.js exports area. main.js imports it. Read the stacked sample as those two files.

§function area(width, height) { return width * height; }§

This declares area. width and height are parameters, names for the values the caller will pass. The body returns their product. No type is written beside the parameters. If both values are numbers, the product is a number. Nothing is exported here, because the runner has only one file. In area.js the same declaration would begin with export, which is what makes the function visible to other modules.

§console.log(area(3, 4));§

This calls area with 3 and 4 and prints the return value. The call happens now, while the file runs. The output is 12. The log is how this console runner shows a result. A browser page may also log, but the page should not depend on the console for real work.

Hold the real split in your head. area.js contains the function line with export in front. main.js contains import { area } from "./area.js"; and then the same log. The path starts with ./ because the module is your own file next to the importer. A path without ./ is a package name, not a relative file. The braces are required for a named export. A default import has no braces and is the wrong shape for this function.

>> The course runner is one file, not a browser. It has no document and no localStorage. The sample only logs 12. In a real split, area.js exports area and main.js imports it.

## Easy mistakes

- Dropping the braces. import area from "./area.js" asks for a default export. Your named function does not arrive. area is undefined at the call, so the failure looks later than the import line.

- Treating the path like a C++ include path. "./area.js" is a URL relative to this module. "area.js" without the dot is a different request. The .js suffix is part of the URL the browser will fetch. A header name such as area.h belongs to the other language.

- Expecting a textual copy. Importers share the live binding. You do not write an include guard, because the file is not pasted a second time. There is also nothing to link after the fact.

- Importing in a circle so the library can see the program. Pass values into functions instead. Cycles are a later topic, not a day-one design.

- Doing work at the top of the file that you meant to do per call. A counter at top level increments once per load. Put it inside the function if every call should move it.

## A second example

In this course the voltage quantity is U and the unit is V. A helper can compute current from voltage and resistance. The real module exports it by name.

§export function current(voltage, resistance) { return voltage / resistance; }§

voltage is U in volts. resistance is in ohms. When both are numbers and resistance is not zero, the return value is current in amperes. This version does not test zero. Division by zero yields Infinity, which slips into later arithmetic and is hard to spot. A later example can return null instead. The export keyword is the whole public surface. A second file imports only that name.

§import { current } from "./current.js";§

§console.log(current(12, 4));§

The path starts with ./. The braces repeat the export name. The call passes 12 V and 4 ohms, and the log shows 3. The function never touches the page, so it belongs in a module that has no document and no network. Keep the name current if you add a zero check later, so existing importers stay valid. Prefer this named form over a default export. A file of electrical helpers will soon hold a second function, and the default slot can hold only one value.

## How to check

In this runner, read the printed number. area(3, 4) must log 12. A result of 34 means the values were strings and you joined them. A result of undefined means the function forgot return, or the name you called is not the name you defined.

On a real browser page, a module is not loaded by a plain script tag. The tag needs type=module. Without that attribute the file is a classic script, and export and import are syntax errors. With the attribute, the browser fetches the relative paths you wrote. In the network panel, area.js should be requested once, not once per importer. A bad path is a failed fetch, not a linker message about an unresolved external. Fix the string. Do not go looking for a makefile.

One extra check: import the same function from a second file, and log once at the top of area.js. You should still see that line a single time. That is the module running once. Delete the log afterwards so the library stays quiet.

## What this is not

A module is not a header, and import is not a linker. There is no area.h that declares the function and a separate file that defines it. The export line is both. There is no include guard, because nothing is pasted. There is no late step that matches symbols after compilation. Either the browser fetched the module and ran it, or the request failed.

A module is not a class and not an object you must construct. It is a file. The functions inside can stay plain functions. You do not wrap them in a namespace unless you want that shape. The one-time evaluation is not a constructor. It happens because a script tag pointed at the file, or because another module imported it.

Privacy is the point, not a place to hide a cycle or a slow loop at the top level. Other files see only the names you export. Keep that list short, prefer named exports, start your own paths with ./, and leave circular imports alone until the one-way split feels ordinary.
` },
  dom: { fi: `## Mikä DOM on, **C++**:aan verrattuna

[[DOM]] on puu, jonka *selain* rakentaa HTML:stä. Jokaisesta tagista tulee solmu. document on juuri, jolta kysyt. C++:ssa ei ole tällaista puuta, ellet rakenna sitä itse. cout kirjoittaa merkkejä virtaan. Se ei etsi h1-elementtiä eikä pidä sivusta elävää kuvaa. Pikselien piirtäminen canvas-elementtiin on vielä eri rajapinta. DOM on asiakirja: elementit, teksti ja vanhempi-lapsi-suhteet.

Tämän kurssin konsoli ei ole selain. Sillä ei ole document-oliota eikä sivua. Näyte kieltäytyy teeskentelemästä. Kun document puuttuu, se tulostaa lyhyen muistutuksen ja pysähtyy. Oikealla sivulla sama lähde löytää otsikon ja vaihtaa sen tekstin. Lue molemmat haarat. Opettelet sivun rajapintaa, vaikka tämä suoritin ei voi isännöidä sivua.

querySelector ottaa CSS-valitsimen ja palauttaa ensimmäisen osuman tai null, jos mikään ei täsmää. Se ei palauta listaa. textContent lukee solmun tekstin ja sijoituksessa korvaa sen. Se ei jäsennä HTML:ää. innerHTML jäsentää. Jos merkkijono tulee käyttäjältä, innerHTML on XSS-riski: vieras voi laittaa merkkijonoon tagin, ja selain ajaa sen merkintänä. Käytä tavallisissa otsikoissa textContentia. Kun tarvitset rakennetta etkä merkintäkasaa, luo solmu createElementillä ja liitä se appendilla.

## Näyte rivi riviltä

§if (typeof document === "undefined") {§

Suorittimessa ei ole document-oliota, joten typeof document on "undefined". Selainsivu määrittelee documentin. Tämä testi on aita kahden maailman välissä. Älä poista sitä, jos haluat näytteen toimivan tässä konsolissa.

§console.log("aja selaimen sivulla");§

Tässä suorittimessa haara tulostaa aja selaimen sivulla. Lause tarkoittaa: aja tämä selaimen sivulla. Konsoli ei rakenna sinulle h1-elementtiä. Rivin näkeminen on onnistuminen, ei kaatuminen.

§const title = document.querySelector("h1");§

Oikealla sivulla rivi pyytää ensimmäistä h1-elementtiä. Valitsin on sama kieli kuin tyylitiedostossa. "h1" tarkoittaa elementin nimeä. "#mittaus" tarkoittaisi tunnistetta. ".card" tarkoittaisi luokkaa. Tulos on joko elementti tai null. Se ei ole kohtelias tyhjä olio.

§if (title) title.textContent = "Mittaus";§

if tarkistaa null-tilan. Valinnainen ketjutus ohittaisi puuttuvan solmun myös, mutta tavallinen if on helppo lukea. Kun title on olemassa, textContent korvaa otsikon sisällä olleen tekstin. Uusi teksti on Mittaus. Käyttäjän kirjoittamia tageja ei jäsennetä. Ne näkyisivät merkkeinä, mikä on otsikolle oikein.

>> Suoritin ei ole selain. document puuttuu täällä, joten näyte tulostaa aja selaimen sivulla eikä koske sivuun.

## Helppoja virheitä

- querySelectorin tulosta käytetään heti. Jos valitsin on väärin, tulos on null ja null.textContent heittää. Tarkista ennen kirjoitusta.

- Skripti on head-osassa ilman defer-määrettä. Selain ajaa skriptin ennen kuin se on rakentanut h1-elementin. Elementtiä ei vielä ole, joten kysely palauttaa null eikä sijoitus tapahdu. Laita skripti bodyn loppuun tai lisää script-tagiin defer, jotta puu on ensin olemassa.

- Mittausotsikkoon käytetään innerHTML:ää. Merkkijono on dataa, ei merkintää. textContent on sijoitus, joka ei tee datasta elävää tagia.

- Unohtuu, että querySelector palauttaa vain ensimmäisen osuman. Toinen h1 jää ennalleen. Jos tarkoitit jokaista, tarvitset querySelectorAllin ja silmukan. Tämä näyte ei tee sitä.

- Muistutushaara poistetaan, ja sitten ihmetellään, miksi tämä konsoli heittää. Jätä typeof-testi paikoilleen, kun opiskelet täällä. Siirrä selainhaara oikealle sivulle, kun haluat nähdä sanan Mittaus.

## Toinen esimerkki

Mittaussivu tarvitsee usein uuden rivin eikä otsikon muutosta. Oletetaan, että body sisältää main-elementin. Luot kappaleen, asetat sen tekstiksi jännitelukeman ja liität sen. Suure on U ja yksikkö on V.

§const line = document.createElement("p");§

createElement ei lisää mitään sivulle. Se rakentaa vain kappalesolmun, jolla ei vielä ole vanhempaa. Ominaisuuksia voi asettaa ennen kuin kukaan näkee solmun.

§line.textContent = "U = 12 V";§

Merkit U = 12 V tulevat kappaleen tekstiksi. Koska tämä on textContent, tulevan lukeman pienempi-kuin-merkki pysyisi merkkinä. Se ei avaisi tagia.

§document.querySelector("main").append(line);§

querySelector("main") etsii ensimmäisen main-elementin. append asettaa kappaleen sen viimeiseksi lapseksi. Sivu näyttää rivin. Jos main puuttuu, kysely palauttaa null ja append heittää. Oikealla sivulla tallenna kysely const-muuttujaan ja tarkista se, samaan tapaan kuin näyte tarkistaa titlen. Tämä suoritin ei voi ajaa näitä kolmea riviä: documentia ei ole. Pidä ne selaintiedostossa ja pidä muistutushaara konsolissa.

Solmujen rakentaminen on enemmän koodia kuin yksi innerHTML-sijoitus. Se on myös tapa, joka pitää käyttäjän näköisen datan pois jäsentimestä. Käytä sitä lukemille.

## Miten tarkistat

Tässä suorittimessa aja näyte ja lue loki. Ainoa rivi on aja selaimen sivulla. Jos heitto tapahtuu ennen sitä, typeof-testi poistettiin tai documentia käytettiin else-haaran ulkopuolella. Palauta sivutyö else-haaran sisään.

Oikealla sivulla lataa HTML, jossa on h1 ja main. Käytä skriptiä bodyn lopussa tai script-tagia, jossa on defer. Otsikon näkyvä teksti muuttuu sanaksi Mittaus. Jos vanha teksti jää, valitsin ei osunut tai skripti ehti liian aikaisin. Tulosta kyselyn tulos. null tarkoittaa, että puussa ei vielä ollut elementtiä tai valitsinmerkkijono on väärin.

Liitä sitten kappale. Main-elementin sisällön alla pitää näkyä U = 12 V. Katso elementtiä tarkastimessa. Solmun pitää olla p, jonka teksti on täsmälleen tuo lause. Jos näet ylimääräisiä tageja, käytit innerHTML:ää vahingossa.

## Mitä tämä ei ole

DOM ei ole cout. textContentin kirjoittaminen ei työnnä merkkejä päätteeseen. Se muuttaa solmua, jota selain jo näyttää. Ei ole flush-kutsua eikä erillistä käyttöliittymäpalaa, ellet luo sitä.

DOM ei ole canvasin piirtorajapinta. Et piirrä pisteitä etkä saa puskuria pikseleistä. Asettelu, CSS ja puu hoitavat näyttämisen. Jos myöhemmin tarvitset kaavion, se on toinen kirjasto elementin päällä, ei querySelectorin toinen merkitys.

DOM ei myöskään ole levyllä oleva HTML-tiedosto. Tiedosto on lähde. document on elävä puu sen jälkeen, kun selain on jäsentänyt lähteen ja skriptisi on muuttanut puuta. HTML-tiedoston tallennus ei tallenna textContent-sijoitusta. Sijoitus tapahtuu uudelleen, kun skripti ajetaan seuraavan kerran.

## Miksi null ei ole tyhjä merkkijono

C++:ssa osoitin voi olla nullptr, ja sen kautta lukeminen on määrittelemätöntä. JavaScriptissä vastaava arvo kyselyn jälkeen on null, ja sen kautta lukeminen heittää TypeErrorin heti. Virhe on äänekäs, mikä on parempi kuin hiljainen väärä teksti, mutta sivu näyttää rikkinäiseltä. Tarkistus if (title) on sama ajatus kuin osoittimen testaus ennen käyttöä. Ero on siinä, että null on tavallinen arvo, ei kaatunut prosessi. Voit tulostaa sen ja jatkaa. Älä muunna nullia merkkijonoksi vahingossa. String(null) on teksti "null", ja se päätyisi otsikkoon, jos sijoitat sen textContentiin miettimättä.

Kun valitsin löytää elementin, saat solmun, joka on jo puussa. Muutos näkyy heti, koska selain piirtää puun uudelleen omalla ajallaan. Et kutsu erillistä päivitystä tämän näytteen tasolla. Jos asetat textContentin kahdesti, jälkimmäinen teksti jää voimaan. Ensimmäinen ei jonoudu coutin tapaan. Sivu ei ole virta, johon merkit kertyvät. Se on nykyinen puu.

## Skriptin paikka sivulla

Selain lukee HTML:ää ylhäältä alas. Kun se kohtaa tavallisen script-tagin keskellä head-osaa, se pysähtyy ja ajaa skriptin ennen kuin body on olemassa. Silloin h1 puuttuu, vaikka se on tiedostossa alempana. defer siirtää ajon siihen hetkeen, kun dokumentti on jäsennetty. Sama vaikutus on tagilla, joka on bodyn viimeisenä lapsena. Kumpikin tapa antaa kyselylle mahdollisuuden löytää Mittaus-otsikon paikka. Moduuliskripti käyttäytyy deferin tavoin oletuksena, mutta älä rakenna sen varaan ennen kuin olet nähnyt järjestyksen itse.

Kokeile tietoisesti väärää järjestystä kerran oikealla sivulla. Näet nullin, etkä näe tekstiä Mittaus. Korjaa järjestys ja lataa uudelleen. Tämä konsoli ei voi näyttää tuota eroa, koska sillä ei ole puuta lainkaan. Muistutusrivi on sen koko totuus.

## Teksti ja merkintä pidetään erillään

Mittausohjelma näyttää lukuja, jotka tulevat anturista tai käyttäjän kentästä. Luku ei ole HTML. Jos rakennat merkkijonon "U = 12 V" ja asetat sen textContentilla, selain ei etsi siitä tageja. Jos sama merkkijono päätyy innerHTML-sijoitukseen, selain jäsentää sen. Harmiton luku näyttää samalta molemmilla tavoilla, ja juuri siksi virhe jää testissä piiloon. Vaara näkyy vasta, kun merkkijonossa on merkki < tai lainaus, jonka joku syötti. Pidä sääntö tylsänä: data menee textContentiin, rakenne syntyy createElementillä.

Kappaleen liittäminen main-elementtiin ei kopioi solmua C++:n arvosemantiikalla. append siirtää sen paikkaan puussa. Jos liität saman solmun toiseen vanhempaan myöhemmin, se irtoaa ensimmäisestä. Solmuja on yksi. Tämä eroaa coutista, joka voi tulostaa saman tekstin kahdesti kahtena erillisenä kirjoituksena. Jos tarvitset kaksi kappaletta, luo kaksi elementtiä.
`, en: `## What the DOM is, next to **C++**

The [[DOM]] is the tree the *browser* builds from your HTML. Each tag becomes a node. The document object is the root you ask questions of. C++ has no such tree unless you build one. cout writes characters to a stream. It does not look up an h1, and it does not keep a live picture of a page. Drawing pixels on a canvas is a different API again. The DOM is the document: elements, text, and the parent-child links between them.

This course console is not a browser. It has no document and no page. The sample therefore refuses to pretend. When document is missing it prints a short Finnish reminder and stops. On a real page the same source finds the heading and changes its text. Read both branches. You are learning the page API even though this runner cannot host a page.

querySelector takes a CSS selector and returns the first match, or null when nothing matches. It does not return a list. textContent reads the text inside a node and, when you assign it, replaces that text. It does not parse HTML. innerHTML does parse HTML. If the string comes from a user, innerHTML is an XSS risk: a stranger can put a tag in the string and the browser will run it as markup. Prefer textContent for ordinary labels. Create new nodes with createElement, then append them, when you need structure rather than a blob of markup.

## The sample, line by line

§if (typeof document === "undefined") {§

The runner has no document, so typeof document is "undefined". A browser page defines document. This test is the fence between the two worlds. Do not delete it if you want the sample to survive in this console.

§console.log("aja selaimen sivulla");§

On this runner the branch prints aja selaimen sivulla. That sentence means: run this on a browser page. The console cannot build an h1 for you. Seeing that line here is success, not a crash.

§const title = document.querySelector("h1");§

On a real page this asks for the first h1. The selector is the same language you use in a style sheet. "h1" means the element name. "#mittaus" would mean an id. ".card" would mean a class. The result is either that element or null. It is never a polite empty object.

§if (title) title.textContent = "Mittaus";§

The if checks the null case. Optional chaining would also skip a missing node, but a plain if is easy to read. When title exists, textContent replaces whatever text was inside the heading. The new text is Mittaus. Tags the user might have typed are not parsed. They would show up as characters, which is what you want for a label.

>> The runner is not a browser. document is missing here, so the sample logs aja selaimen sivulla and does not touch a page.

## Easy mistakes

- Calling querySelector and using the result at once. If the selector is wrong, the result is null, and null.textContent throws. Check before you write.

- Putting the script in the head without defer. The browser runs that script before it has built the h1. The element does not exist yet, so the query returns null and the assignment never happens. Put the script at the end of the body, or add defer to the script tag, so the tree exists first.

- Using innerHTML for a measurement label. The string is data, not markup. textContent is the assignment that cannot turn data into a live tag.

- Forgetting that querySelector returns the first match only. A second h1 stays as it was. If you meant every match, you need querySelectorAll and a loop, which this sample does not do.

- Editing the reminder branch away and then wondering why this console throws. Leave the typeof test in place while you study here. Move the browser branch to a real page when you want to see Mittaus.

## A second example

A measurement page often needs a new line rather than a change to a heading. Suppose the body contains a main element. You create a paragraph, set its text to the voltage reading, and append it. The quantity is U and the unit is V.

§const line = document.createElement("p");§

createElement does not insert anything. It only builds a paragraph node that still has no parent. You can set properties before anyone sees it.

§line.textContent = "U = 12 V";§

The characters U = 12 V become the paragraph's text. Because this is textContent, a less-than sign in a future reading would stay a character. It would not open a tag.

§document.querySelector("main").append(line);§

querySelector("main") finds the first main element. append places the paragraph as its last child. The page now shows the line. If main is missing, the query returns null and the append throws. On a real page, store the query in a const and check it, the same way the sample checks title. This runner still cannot run the three lines: there is no document. Keep them for the browser file, and keep the reminder branch for the console.

Building nodes this way is more code than one innerHTML assignment. It is also the way that keeps user-shaped data out of the parser. Use it for readings.

## How to check

In this runner, run the sample and read the log. The only line must be aja selaimen sivulla. If you throw before that, the typeof test was removed or document was used outside the else. Put the page work back inside the else.

On a real page, load HTML that contains an h1 and a main. Use a script at the end of the body, or a script tag with defer. The heading's visible text should become Mittaus. If it stays the old text, the selector missed, or the script ran too early. Log the query result. null means the tree did not contain that element yet, or the selector string is wrong.

Then append the paragraph. You should see U = 12 V under the other content of main. View the element in the inspector. The node should be a p whose text is exactly that sentence. If you see extra tags, you used innerHTML by accident.

## What this is not

The DOM is not cout. Writing textContent does not stream characters to the terminal. It changes a node the browser is already showing. There is no flush, and there is no separate widget unless you create one.

The DOM is not a canvas drawing API. You are not plotting points, and you are not receiving a pixel buffer. Layout, CSS, and the tree do the showing. If you need a chart later, that is another library sitting on top of an element, not a different meaning of querySelector.

The DOM is also not the HTML file on disk. The file is the source. document is the live tree after the browser has parsed that source and after your script has changed it. Saving the HTML file does not save the textContent assignment. The assignment happens again the next time the script runs.
` },
  events: { fi: `## Mikä tapahtuma on, **C++**:aan verrattuna

Tapahtuma on fakta, jonka selain kirjaa, esimerkiksi napsautus tai lomakkeen lähetys. addEventListener rekisteröi funktion nimetylle tapahtumalle yhdessä elementissä. Rekisteröinti ei ole kutsu. Funktio odottaa. C++:n käyttöliittymäkirjastot tekevät jotain samanlaista takaisinkutsulla, mutta konsoliohjelma odottaa usein silmukassa, jonka kirjoitit itse. Selaimen JavaScript ei odota niin. Annat funktion ja palaat. *Selain kutsuu sinua* myöhemmin. Silmukka, joka pyörii kunnes napsautus tulee, jäädyttää sivun, koska funktiosi pitää ainoaa kutsupinoa varattuna.

Tämä konsolisuoritin ei ole selain. Sillä ei ole document-oliota, joten sillä ei ole lomaketta eikä painiketta. Näyte tulostaa aja selaimen sivulla eikä rekisteröi mitään. Loppu luku on sivun koodia, jonka ajat oikeassa dokumentissa. Lue se täällä. Suorita se siellä.

Rekisteröimäsi funktio saa tapahtumaolion, kun selain lopulta kutsuu sitä. preventDefault estää selaimen tavallisen reaktion. Lähetyksessä reaktio on siirtyminen: sivu lataisi lomakkeen action-osoitteen ja pyyhkisi skriptin tilan. event.target on elementti, jota käytettiin, se solmu, jota kuuntelija havaitsi. Lomakekentät tulevat merkkijonoina. Jännite, joka on kirjoitettu 12, on merkkijono "12", ei luku 12. Kääri se Number-kutsulla ennen laskentaa. Suure on U ja yksikkö on V, mutta kenttä ei tiedä sitä. Se tuntee vain tekstin.

## Näyte rivi riviltä

§if (typeof document === "undefined") {§

Sama aita kuin DOM-luvussa. Tässä suorittimessa ei ole document-oliota. Ehto on täällä tosi ja sivulla epätosi.

§console.log("aja selaimen sivulla");§

Suorittimen ainoa tuloste on tuo muistutus. Se tarkoittaa, että kuuntelija kuuluu selaimen sivulle. Jos näet lauseen, näyte teki tässä konsolissa oikein.

§const form = document.querySelector("form");§

Sivulla rivi etsii ensimmäisen form-elementin. Jos sivulla ei ole lomaketta, form on null. Seuraava rivi käyttää valinnaista ketjutusta, jotta puuttuva lomake ei heitä.

§form?.addEventListener("submit", (event) => {§

Kysymysmerkki ohittaa kutsun, kun form on null. addEventListenerin ensimmäinen argumentti on tapahtuman nimi, merkkijono "submit". Toinen argumentti on funktio. Sen sisällä oleva koodi ei käy nyt. Nimen kirjoittaminen sulkein, kuten onClick(), kutsuisi funktion heti alustuksen aikana. Älä tee niin. Anna funktion arvo. Nuolifunktio tässä on se arvo.

§event.preventDefault();§

Kun oikea lähetys tapahtuu, rivi peruuttaa siirtymisen. Käsittelijä voi lukea kentät ja pysyä sivulla. Ilman sitä lomake, jolla on action tai tyhjä action, voi ladata dokumentin uudelleen, ja lokisi katoaa.

§console.log(new FormData(form).get("voltage"));§

FormData lukee kentät nimen mukaan. get("voltage") palauttaa voltage-nimisen kentän merkkijonon tai null, jos nimeä ei ole. Näyte vain tulostaa sen. Se ei vielä kääri Numberia. Tee se omassa käsittelijässäsi ennen kuin käsittelet arvoa jännitteenä U voltteina.

>> Tämä suoritin ei ole selain. documentia ei ole, joten kuuntelijaa ei rekisteröidä. Lokirivi on koko ajo.

## Helppoja virheitä

- Sulkeet käsittelijän perään. form.addEventListener("submit", onSubmit()) kutsuu onSubmitin alustuksessa, antaa sen paluuarvon ja rekisteröi jotain hyödytöntä. Anna onSubmit ilman sulkeita tai anna nuolifunktio.

- preventDefault unohtuu submitissa. Selain siirtyy. Loki voi vilahtaa ja kadota, ja luulet kuuntelijan epäonnistuneen. Kuuntelija ehti käydä, sitten sivu lähti.

- Kentällä lasketaan suoraan. "12" + 1 on merkkijono "121", koska + liittää, kun kumpi tahansa puoli on tekstiä. Number(value) on muunnos. Number("") on 0 ja Number("abc") on NaN. Testaa tulos ennen kuin näytät jännitteen.

- event.targetin uskotaan olevan lomake, kun napsautit sen sisällä olevaa painiketta. Kohde on käytetty elementti, joka voi olla painike. Lue kentät form-muuttujasta, jonka suljit sisääsi, kuten näyte tekee FormData(form)-kutsulla, tai käytä event.currentTargetia, kun tarvitset solmun, jossa kuuntelija istuu.

- Sama kuuntelija rekisteröidään toisen kuuntelijan sisällä. Jokainen lähetys lisää uuden kopion. Myöhempi napsautus näyttää käyvän kahdesti. Se on alla kuvattu vuoto.

## Toinen esimerkki

Painike voi lukea yhden jännitekentän ja kirjoittaa luvun output-elementtiin. Sivulla on input, jonka name on voltage, painike ja output. Käsittelijä rekisteröidään kerran, kun skripti käynnistyy.

§const box = document.querySelector("input[name=voltage]");§

Valitsin etsii kentän name-attribuutin mukaan. value-ominaisuus on yhä merkkijono, kun käyttäjä kirjoittaa 12.

§button.addEventListener("click", () => {§

click ei ole submit, joten peruutettavaa siirtymistä ei ole. Nuoli ei ota tapahtumaparametria, koska tämä käsittelijä ei tarvitse preventDefaultia. Sitä ei silti saa kutsua alustuksen aikana.

§const volts = Number(box.value);§

Number muuntaa tekstin. Tämä on U voltteina vasta muunnoksen jälkeen. Jos käyttäjä kirjoitti 12 V yksikön kanssa, Number palauttaa NaN. Pyydä kenttään pelkkä luku ja pane yksikkö viereiseen otsikkoon.

§output.textContent = String(volts);§

output-elementti näyttää luvun tekstinä. textContent pitää sen tekstinä, ei HTML:nä. Epäonnistunut muunnos näyttää NaN, mikä on merkki hylätä syöte. Yksikään näistä riveistä ei käy tässä konsolissa. Pidä typeof document -testi niiden ympärillä sivulla, jonka lataat selaimeen, ja pidä muistutus tälle suorittimelle.

Jos lisäät tämän click-kuuntelijan aina kun jotain muuta tapahtuu, kasaa kopioita. removeEventListener poistaa rekisteröinnin vain, jos annat saman funktio-olion, jonka lisäsit. Nimetöntä nuolta on vaikea poistaa, koska toinen nuoli on eri olio. Tallenna käsittelijä const-muuttujaan, anna se addEventListenerille ja anna sama const removeEventListenerille, kun osa poistuu. Yksi kappale riittää: jos lisäät saman kuuntelijan monta kertaa etkä poista sitä, sivu pitää jokaisen kopion ja näyttää vuotavan muistia ja toimintoja.

## Miten tarkistat

Tässä suorittimessa lokin pitää olla täsmälleen aja selaimen sivulla. Heitto tarkoittaa, että documentia käytettiin vahtiharan ulkopuolella. FormData-rivi pysyy else-haarassa tai tiedostossa, jonka lataat vain selaimeen.

Oikealla sivulla lähetä lomake, jossa voltage-kentässä on 12. Dokumentin pitää pysyä paikallaan, ja konsolin pitää näyttää 12 tekstinä. Jos sivu latautuu uudelleen, preventDefault jäi väliin tai kuuntelija ei ollut submit-kuuntelija. Jos konsoli näyttää null, kentän nimi ei ole voltage. Muuta HTML-nimi tai get-argumentti niin, että ne täsmäävät.

Kokeile sitten painiketta. Kirjoita 12, napsauta kerran ja odota, että output näyttää 12. Napsauta uudelleen ja odota korvausta, ettei toinen kuuntelija käy. Jos luku kasvaa tai käsittelijä tulostaa kahdesti, rekisteröit kahdesti. Poista ylimääräinen addEventListener. Lataa uudelleen ja varmista, että yksi napsautus kirjoittaa yhden luvun.

## Mitä tämä ei ole

Tapahtumakuuntelija ei ole silmukka, joka odottaa. Kun addEventListener palaa, alustusfunktiosi päättyy. Selain tallettaa funktion ja kutsuu sitä myöhemmällä vuorolla, kun käyttäjä toimii. Et pollaa lippua. Et liity säikeeseen. Kutsupinoja on yhä yksi, ja käsittelijä käy vain, kun pino on vapaa.

Se ei ole HTML:n onClick-attribuutti eikä C++:n tapa kutsua funktiota, jotta sen "asettaisi". HTML-attribuutti on erillinen, vanhempi koukku. Sulkeiden virhe tulee siitä, että rekisteröintiä kohdellaan tavallisena kutsuna. Rekisteröinti ottaa funktion arvon. Kutsun tekee myöhemmin selain.

Se ei myöskään ole suodatin jokaiselle ohjelman tapahtumalle. Kuuntelija istuu yhdessä elementissä yhtä tapahtuman nimeä varten. Napsautus toisessa painikkeessa ei tule tähän funktioon. Jos tarvitset toisen painikkeen, rekisteröi toinen kuuntelija tarkoituksella.


## Sama funktio, monta rekisteröintiä

Kuuntelija on arvo, ei teksti, joka etsitään nimellä. Jos luot nuolen kahdesti, sinulla on kaksi funktiota, vaikka niiden runko näyttää samalta. addEventListener lisää molemmat. removeEventListener poistaa vain sen olion, jonka viitteen annat. Tallenna siis yksi const handler ja käytä sitä molemmissa kutsuissa. C++:ssa funktion osoite on vakaa. Täällä jokainen lauseke, joka luo funktion, tuottaa uuden olion.

Lomakkeen merkkijono ei muutu luvuksi siksi, että kentän vieressä lukee V. Yksikkö on ihmiselle. Number ei ymmärrä yksikköä, ja se ei ymmärrä pilkkua desimaalina suomalaisessa tekstissä, jos selain odottaa pistettä. Kun näytät tuloksen, kirjoita yksikkö itse tekstinä, esimerkiksi lukemalla muunnettu luku ja lisäämällä sen perään välilyönti ja V. Älä anna käyttäjän merkkijonon päätyä innerHTML:ään matkalla. output-elementin textContent riittää.

Kokeile sivulla tyhjää kenttää. Number tyhjästä merkkijonosta on 0, mikä näyttäisi nollajännitteeltä, vaikka käyttäjä ei kirjoittanut mitään. Erota tyhjä kenttä nollasta ennen muunnosta: jos box.value on tyhjä, älä kirjoita 0. Tämä tarkistus on pieni, mutta mittausohjelmassa nolla ja puuttuva arvo eivät ole sama asia.
`, en: `## What an event is, next to **C++**

An event is a fact the browser records, such as a click or a form submit. addEventListener registers a function for a named event on one element. Registration is not a call. The function waits. C++ GUI libraries do something similar with a callback or a slot, but a console C++ program often waits in a loop you wrote. JavaScript in the browser does not. You hand over the function and return. *The browser calls you* later. A busy loop that spins until a click arrives will freeze the page, because your function is occupying the only call stack.

This console runner is not a browser. It has no document, so it has no form and no button. The sample prints aja selaimen sivulla and does not register anything. The rest of the chapter is the page code you will run in a real document. Read it here. Execute it there.

The function you register receives an event object when the browser does call it. preventDefault stops the browser's normal reaction. On a submit, that reaction is navigation: the page would load the form's action URL and wipe your script's state. event.target is the element the event is attached to in the sense of the node that was actually used, the node the listener observed. Form fields arrive as strings. A voltage typed as 12 is the string "12", not the number 12. Wrap it with Number before you do arithmetic. The quantity is U and the unit is V, but the field does not know that. It only knows text.

## The sample, line by line

§if (typeof document === "undefined") {§

Same fence as the DOM chapter. This runner has no document. The condition is true here and false on a page.

§console.log("aja selaimen sivulla");§

The runner's only output is that reminder. It means the listener belongs on a browser page. If you see the sentence, the sample did the right thing in this console.

§const form = document.querySelector("form");§

On a page this finds the first form element. If the page has no form, form is null. The next line uses optional chaining so a missing form does not throw.

§form?.addEventListener("submit", (event) => {§

The question mark skips the call when form is null. addEventListener's first argument is the event name, the string "submit". The second argument is the function. Nothing inside that function runs now. Writing the name with parentheses, as in onClick(), would call it immediately while you were still setting up. Do not do that. Pass the function value. The arrow here is that value.

§event.preventDefault();§

When a real submit happens, this line cancels the navigation. Your handler can read the fields and stay on the page. Without it, a form with an action or even an empty action may reload the document and your log disappears.

§console.log(new FormData(form).get("voltage"));§

FormData reads the fields by name. get("voltage") returns the string from the control named voltage, or null if that name is absent. The sample only logs it. It does not yet wrap Number. Do that in your own handler before you treat the value as U in volts.

>> This runner is not a browser. There is no document, so no listener is registered. The log line is the whole run.

## Easy mistakes

- Putting parentheses on the handler. form.addEventListener("submit", onSubmit()) calls onSubmit during setup, passes its return value, and registers nothing useful. Pass onSubmit without parentheses, or pass an arrow.

- Forgetting preventDefault on submit. The browser navigates. Your log may flash and vanish, and you will think the listener failed. The listener ran, then the page went away.

- Doing arithmetic on the field directly. "12" + 1 is the string "121" because + concatenates when either side is text. Number(value) is the conversion. Number("") is 0, and Number("abc") is NaN. Test the result before you display a voltage.

- Trusting event.target to be the form when you clicked a button inside it. The target is the element that was used, which may be the button. Read fields from the form variable you closed over, as the sample does with FormData(form), or use event.currentTarget when you need the node the listener sits on.

- Registering the same listener inside another listener. Each submit then adds another copy. One click later seems to run twice. That is the leak described below.

## A second example

A button can read one voltage field and write a number into an output element. The page has an input with name="voltage", a button, and an output. The handler is registered once, when the script starts.

§const box = document.querySelector("input[name=voltage]");§

The selector finds the input by its name attribute. The value property is still a string when the user types 12.

§button.addEventListener("click", () => {§

click is not submit, so there is no navigation to cancel. The arrow takes no event parameter because this handler does not need preventDefault. It still must not be called during setup.

§const volts = Number(box.value);§

Number converts the text. This is U in volts only after conversion. If the user typed 12 V with a unit suffix, Number returns NaN. Ask for a bare number in the field, and put the unit in the label beside it.

§output.textContent = String(volts);§

The output element shows the number as text. textContent keeps it as text, not HTML. A failed conversion shows NaN, which is your signal to reject the input. None of these lines run in this console. Keep the typeof document test around them on the page you load in a browser, and keep the reminder for this runner.

If you add this click listener every time something else happens, you stack copies. removeEventListener removes a registration, but only if you pass the same function object you added. An anonymous arrow is hard to remove, because a second arrow is a different object. Store the handler in a const, pass that const to addEventListener, and pass the same const to removeEventListener when the widget goes away. One paragraph is enough: if you add the same listener many times and never remove it, the page keeps every copy and appears to leak memory and actions.

## How to check

In this runner the log must be exactly aja selaimen sivulla. Any throw means document was used outside the guard. The FormData line must stay in the else branch, or in a file you only load in a browser.

On a real page, submit the form with 12 in the voltage field. The document must stay put, and the console must show 12 as text. If the page reloads, preventDefault was skipped or the listener was not the submit listener. If the console shows null, the field name is not voltage. Change the HTML name or the get argument so they match.

Then try the button example. Type 12, click once, and expect the output element to show 12. Click again and expect a replacement, not a second listener firing. If the number grows or the handler logs twice, you registered twice. Remove the extra addEventListener. Reload and confirm a single click writes a single number.

## What this is not

An event listener is not a loop that waits. After addEventListener returns, your setup function ends. The browser stores the function and calls it on a later turn, when the user acts. You do not poll a flag. You do not join a thread. There is still one call stack, and the handler runs only when that stack is free.

It is not an onClick attribute in the HTML, and it is not the C++ pattern of calling the function to "set" it. The HTML attribute is a separate, older hook. The parentheses mistake comes from treating the registration like an ordinary call. Registration takes a function value. The call, later, is the browser's.

It is also not a filter on every event in the program. The listener sits on one element for one event name. A click on another button does not enter this function. If you need a second button, register a second listener on purpose.
` },
  fetch: { fi: `## Mikä fetch on, **C++**:aan verrattuna

fetch pyytää selainta aloittamaan HTTP-pyynnön ja antaa takaisin [[Promise]]n, jonka arvo on Response. Promise on paikanvaraaja arvolle, jota ei vielä ole. await pysäyttää async-funktiosi, kunnes paikanvaraaja täyttyy, ja muu sivu pysyy reagoivana. Se ei lukitse prosessia niin kuin synkroninen socket-luku voi lukita C++-säikeen. Kaksi vaihetta tarvitsee kaksi awaitia: yksi vastauksen otsikoille ja tilalle, toinen rungolle. response.json() on itse promise, koska rungon luku ja jäsentäminen vievät aikaa.

Tila kuten 404 ei heitä. fetchin promise täyttyy Responsella, jonka ok-lippu on epätosi. Sinun pitää tarkistaa response.ok itse ja heittää tai palata tarkoituksella. Verkkovirhe heittää: kaapeli on poissa, nimi ei selviä tai pyyntö keskeytetään. Rungon jäsentäminen voi myös heittää, kun tavut eivät ole JSONia. Ne ovat kolme eri vikaa. if ok-lipulla ei nappaa kahta muuta.

Tässä näkymässä ei ole verkkoa. Näyte ei kutsu fetchiä. Se määrittelee funktion, jotta voit lukea kaksi awaitia, ja tulostaa sitten muistutuksen sen sijaan että ottaisi yhteyttä palvelimeen. Älä odota vastausta tässä konsolissa.

CORS vaatii yhden huolellisen lukukerran. Kun sivusi yhdellä originilla pyytää dataa toiselta originilta, *selain* valvoo sääntöä, ei if-lauseesi. Jos toinen palvelin ei lähetä otsaketta, joka sallii originisi, selain kätkee vastauksen skriptiltäsi. response.ok-tarkistus ei käy, koska promise hylätään ennen kuin näet tilan. Et korjaa sitä kirjoittamalla if-lausetta uusiksi. Kutsuttavan palvelimen pitää sallia sivu, tai kutsut omaa originiasi ja annat palvelimesi puhua toiselle.

## Näyte rivi riviltä

§async function load(url) {§

async merkitsee funktion, joka saa awaitata. Kutsu palauttaa promisen jo ennen ensimmäistä awaitia. Parametri url on osoitemerkkijono. Näyte ei koskaan kutsu loadia, joten runko ei käy suorittimessa.

§const response = await fetch(url);§

await fetch aloittaa pyynnön ja odottaa otsikoita. response on Response, ei jäsennetty data. Rivi heittää, jos verkko pettää. Se ei heitä pelkästään siksi, että tila on 404 tai 500.

§if (!response.ok) throw new Error("haku epäonnistui");§

ok on tosi tilakoodeille 200-alueella. Suomalainen viesti tarkoittaa, että haku epäonnistui. Heitto tekee huonosta tilasta hylkäyksen, jonka kutsuja voi ottaa kiinni. Ilman if-lausetta 404 jatkuisi jäsentimeen ja epäonnistuisi myöhemmin, tai pahempaa, onnistuisi jäsentämään virhesivun.

§return response.json();§

Toinen await on response.jsonin sisällä. Se palauttaa promisen jäsennetystä arvosta. Promisen palauttaminen async-funktiosta ketjuttaa sen. Kutsuja, joka kirjoittaa await load(url), saa taulukon tai olion, ei Responsea. Jos runko on tyhjä tai ei ole JSONia, tämä promise hylätään.

§console.log("ensin vastaus, sitten response.json()");§

Tämä on rivi, joka todella käy. Se tulostaa ensin vastaus, sitten response.json(). Lause muistuttaa järjestyksestä: ensin vastaus, sitten response.json. Se ei ole pyyntö. Suorittimella ei ole mitään, mihin ottaa yhteyttä.

>> Tässä näkymässä ei ole verkkoa. Näyte ei kutsu fetchiä. Se tulostaa vain muistutuksen kahdesta vaiheesta.

## Helppoja virheitä

- Vain yksi await. Tulostat Responsen ja ihmettelet, missä taulukko on. Taulukko tulee toisen vaiheen, response.json(), jälkeen.

- 404:ää kohdellaan fetchin omana poikkeuksena. Kutsu onnistui kuljetuksessa. ok on epätosi. Tarkista se.

- Heiton oletetaan aina olevan huono tila. Heitto await fetchistä on verkko-ongelma. Heitto json-kutsusta on jäsennysongelma. Viesti haku epäonnistui näkyy vain, jos heitit sen itse !ok-tarkistuksen jälkeen.

- Osoite rakennetaan liittämällä käyttäjän tekstiä siihen ilman koodausta. Jännitemuistiinpano tai hakusana voi sisältää merkin & tai ? ja muuttaa kyselyn. Käytä URL- ja URLSearchParams-olioita tai encodeURIComponentia sillä palalla, joka on dataa.

- loadia kutsutaan ei-async-skriptin ylätasolta ilman theniä tai awaitia. Saat promisen etkä lokia datasta. Näyte välttää sen olemalla kutsumatta loadia täällä lainkaan.

## Toinen esimerkki

Lukemapäätepiste voi palauttaa taulukon. Alla oleva funktio on se, jonka ajaisit oikealla sivulla, joka tavoittaa oman palvelimesi. Se ei ole suorittimen näyte, eikä tämä konsoli tee pyyntöä.

§async function loadReadings() {§

Nimi kertoo, mihin promise ratkeaa: lukemiin. Parametria ei tarvita, koska polku on kiinteä.

§try {§

try ympäröi molemmat awaitit ja ok-tarkistuksen. Verkkovirhe, huono tila jonka teet virheeksi, ja JSON-virhe päätyvät samaan catchiin, jos haluat sivulle yhden käytännön.

§const response = await fetch("/api/readings");§

Polku on suhteessa omaan originiiisi. Sitä ei ole rakennettu raa'asta käyttäjän syötteestä. Yksi lause on sääntö: älä koskaan rakenna osoitetta liittämällä käyttäjän tekstiä siihen ilman koodausta.

§if (!response.ok) throw new Error("haku epäonnistui");§

Sama tilatarkistus kuin näytteessä. 404 puuttuvalta reitiltä ei ole fetchin heitto. Tämä rivi tekee siitä heiton.

§return response.json();§

Jäsennetyn arvon pitää olla taulukko, jonka palvelin lähetti. Funktion promise ratkeaa tuohon taulukkoon. Kutsuja awaitaa loadReadingsiä ja käy sitten alkiot läpi.

§} catch (error) {§

catch käy, kun jokin await hylätään tai kun heität itse. Voit näyttää sivulla hiljaisen viestin. Verkkovirheessä sinulla ei ole Responsea luettavaksi. CORS-virheet tulevat tänne hylkäyksinä, eivät tilana, jonka voisit tulostaa.

Onnistuneella polulla kutsuja saa taulukon. Surullisella polulla kutsuja saa sen, minkä palautat catchista, tai hylkäyksen, jos heität uudelleen. Valitse yksi tyyli ja pidä se. Tämän luvun näyte palauttaa json-promisen suoraan ja antaa kutsujan päättää. loadReadings ei niele mitään hiljaa, jos heität uudelleen lokin jälkeen. Hiljaisuus on tapa, jolla tyhjä sivu kätkee 404:n.

## Miten tarkistat

Tässä suorittimessa aja tiedosto ja lue yksi rivi: ensin vastaus, sitten response.json(). Jos näet verkkovirheen, jokin kutsui fetchiä. Poista kutsu. Funktio load saa jäädä tekstinä, jonka moottori jäsentää, mutta mikään ei saa kutsua sitä täällä.

Oikealla sivulla, jota hallitset, osoita load osoitteeseen samalla originilla, joka palauttaa JSONia. Awaitaa kutsu, tarkista että 200 muuttuu dataksi, ja osoita hetkeksi puuttuvaan polkuun. Sinun pitää saada kiinni virhe haku epäonnistui, ei jäsennettyä tyhjää arvoa. Pysäytä sitten palvelin ja lataa uudelleen. Vian pitää olla verkon heitto, eri viesti kuin se, jonka rakensit !ok-tapaukselle.

CORia varten käytä vierasta osoitetta, joka ei salli originiasi. Sinun pitää päätyä catchiin ilman tavallista tilaa. Älä yritä lukea runkoa silti. Korjaa palvelimen otsake tai välitä pyyntö. Varmista verkkopaneelissa, että selain lähetti pyynnön ja piti sitten vastauksen pois skriptiltä.

## Mitä tämä ei ole

fetch ei ole synkroninen. awaitin jälkeiset rivit eivät käy, ennen kuin promise ratkeaa, mutta muut tapahtumakäsittelijät voivat käydä välissä. Et lukinnut selainta. Et myöskään käynnistänyt toista C++-tyylistä säiettä. JavaScriptin kutsupinoja on yhä yksi.

fetch ei ole #include. Se ei liitä tiedostoa ohjelmaasi eikä arvioi vastausta moduulina. Runko on dataa. Jos odotit funktion ilmestyvän, koska palvelin palautti lähdetekstiä, sinulla on väärä työkalu. Moduulit käyttävät importia. Pyynnöt käyttävät fetchiä.

fetch ei ole takuu JSONista, onnistumisesta tai luvasta. ok voi olla epätosi. json voi heittää. Toinen origin voidaan estää selaimessa ennen if-lausettasi. Tarkista tila, awaitaa runko ja pidä tämän suorittimen muistutusriviä todisteena siitä, että pyyntöä ei tehty.

## Kolme vikaa pidetään erillään

Kirjoita itsellesi kolme lausetta kommentin sijaan mieleen. Kuljetus heittää, ennen kuin Responsea on. Tila ei heitä, ennen kuin sinä heität. Jäsennys heittää vasta, kun pyydät runkoa json-kutsulla. Jos catch tulostaa aina saman tekstin, et tiedä, mikä kolmesta tapahtui. Lokita errorin viesti kehityksen aikana. Käyttäjälle riittää yksi rauhallinen lause, mutta sinun lokisi saa olla tarkka.

Suhteellinen polku /api/readings osuu samaan originiiin kuin sivu. Se on tarkoituksellinen. Toisen palvelimen osoite tuo CORS-säännön mukaan. Mittausohjelma, joka näyttää suuretta U yksikkönä V, hakee luvut omalta palvelimeltaan ja piirtää ne tekstinä. Se ei evalvoi haettua tekstiä. Taulukko on dataa, ja jokainen alkio tarkistetaan ennen kuin siitä tulee otsikko textContentilla.

Tässä konsolissa et voi kokeilla noita polkuja. Jos lisäät kutsun nähdäksesi virheen, näyte lakkaa olemasta tämän luvun näyte. Muistutusrivi on tarkistus, jonka tämä näkymä pystyy tekemään. Oikea pyyntö kuuluu sivulle, jossa verkko on olemassa ja origin on sinun.
`, en: `## What fetch is, next to **C++**

fetch asks the browser to start an HTTP request and hands you back a [[Promise]] of a Response. The promise is a placeholder for a value that is not here yet. await pauses your async function until that placeholder is filled, and the rest of the page stays responsive. It does not block the process the way a synchronous socket read can block a C++ thread. Two steps need two awaits: one for the response headers and status, and a second for the body. response.json() is itself a promise, because reading and parsing the body takes time.

A status such as 404 does not throw. The promise from fetch fulfills with a Response whose ok flag is false. You must check response.ok yourself and throw, or return, on purpose. A network failure does throw: the cable is gone, the name does not resolve, or the request is aborted. Parsing the body can throw too, when the bytes are not JSON. Those are three different failures. An if on ok does not catch the other two.

This view has no network. The sample does not call fetch. It defines a function so you can read the two awaits, then it prints a reminder instead of contacting a server. Do not expect a reply in this console.

CORS needs one careful reading. When your page on one origin asks another origin for data, the *browser* enforces the rule, not your if. If the other server does not send the header that allows your origin, the browser hides the response from your script. Your check of response.ok never runs, because the promise rejects before you see a status. You cannot fix that by rewriting the if. The server you are calling has to allow the page, or you call your own origin and let your server talk to the other one.

## The sample, line by line

§async function load(url) {§

async marks a function that may await. Calling it returns a promise even before the first await. The parameter url is the address string. The sample never calls load, so this body does not run in the runner.

§const response = await fetch(url);§

await fetch starts the request and waits for headers. response is a Response, not the parsed data. This line throws if the network fails. It does not throw merely because the status is 404 or 500.

§if (!response.ok) throw new Error("haku epäonnistui");§

ok is true for status codes in the 200 range. The Finnish message means the fetch failed. Throwing here turns a bad status into a rejection, which a caller can catch. Without this if, a 404 would continue into the parser and fail later, or worse, succeed at parsing an error page.

§return response.json();§

The second await is inside response.json, which returns a promise of the parsed value. Returning that promise from an async function chains it. A caller who writes await load(url) receives the array or object, not the Response. If the body is empty or not JSON, this promise rejects.

§console.log("ensin vastaus, sitten response.json()");§

This is the line that actually runs. It prints ensin vastaus, sitten response.json(). The sentence is a reminder of the order: first the response, then response.json. It is not a request. The runner has nothing to contact.

>> This view has no network. The sample does not call fetch. It only prints the reminder about the two steps.

## Easy mistakes

- One await only. You log the Response and wonder where the array is. The array arrives after the second step, response.json().

- Treating 404 as an exception from fetch itself. The call succeeded at the transport. ok is false. Check it.

- Assuming a throw is always a bad status. A throw from await fetch is a network problem. A throw from json() is a parse problem. The message haku epäonnistui appears only if you threw it yourself after !ok.

- Building a URL by pasting user text into it without encoding. A voltage note or a search word can contain & or ? and change the query. Use URL and URLSearchParams, or encodeURIComponent on the piece that is data.

- Calling load from the top level of a non-async script without then or await. You get a promise and no log of the data. The sample avoids that by not calling load at all here.

## A second example

A readings endpoint can return an array. The function below is what you would run on a real page that can reach your own server. It is not part of the runner sample, and this console will not perform the request.

§async function loadReadings() {§

The name says what the promise resolves to: readings. No parameter is required because the path is fixed.

§try {§

try surrounds both awaits and the ok check. A network failure, a bad status you turn into an error, and a JSON failure all land in the same catch if you want one policy for the page.

§const response = await fetch("/api/readings");§

The path is relative to your origin. It is not a string built from raw user input. That single sentence is the rule: never build the URL by pasting user text into it without encoding.

§if (!response.ok) throw new Error("haku epäonnistui");§

Same status check as the sample. A 404 from a missing route is not a thrown fetch. This line makes it one.

§return response.json();§

The parsed value should be the array the server sent. The function's promise resolves to that array. The caller awaits loadReadings and then iterates.

§} catch (error) {§

catch runs when any of those awaits reject, or when you throw. You might show a quiet message on the page. You do not have a Response to read in the network-failure case. CORS failures arrive here too, as rejections, not as a status you can print.

On the happy path the caller receives the array. On the sad path the caller receives whatever you return from catch, or a rejection if you rethrow. Pick one style and keep it. The sample in this chapter returns the json promise directly and lets the caller decide. loadReadings swallows nothing silently if you rethrow after logging. Silence is how a blank page hides a 404.

## How to check

In this runner, run the file and read one line: ensin vastaus, sitten response.json(). If you see a network error, something called fetch. Remove the call. The function load may stay as text the engine parses, but nothing may invoke it here.

On a real page that you control, point load at a URL on the same origin that returns JSON. await the call, check that a 200 becomes data, and temporarily point it at a missing path. You should catch the error haku epäonnistui, not a parsed empty value. Then stop the server and reload. The failure should be the network throw, a different message from the one you built for !ok.

For CORS, use a foreign URL that does not allow your origin. You should land in catch without a normal status. Do not try to read the body anyway. Fix the server header or proxy the request. Confirm in the network panel that the browser sent the request and then withheld the response from script.

## What this is not

fetch is not synchronous. The lines after await do not run until the promise settles, but other event handlers can run in between. You did not lock the browser. You also did not start a second C++-style thread. There is still one JavaScript call stack.

fetch is not #include. It does not paste a file into your program, and it does not evaluate the response as a module. The body is data. If you expected a function to appear because the server returned source text, you have the wrong tool. Modules use import. Requests use fetch.

fetch is not a guarantee of JSON, of success, or of permission. ok can be false. json can throw. Another origin can be blocked by the browser before your if. Check the status, await the body, and treat the reminder line in this runner as the proof that no request was made.
` },
  pitfalls: { fi: `## Mitä nämä ansat ovat, **C++**:aan verrattuna

Tämän luvun kolme bugia eivät heitä. Ohjelma jatkaa ja vastaus on väärä. C++ kieltäisi ensimmäisen usein jo käännöksessä, koska ehdon pitää olla oikea testi, tai se varoittaisi. JavaScript hyväksyy sijoituksen missä tahansa, missä lauseke on sallittu. Sijoituksen arvo on talletettu arvo, ja epätyhjä merkkijono on tosi. Haara siis käy. Toinen bugi koskee constia. C++:n const oliolla voi jäädyttää enemmän kuin sidonnan, riippuen siitä miten kirjoitit. JavaScriptin const jäädyttää vain sidonnan. Taulukko-olio voi yhä muuttua. Kolmas bugi on var. for-silmukan var on yksi muuttuja koko funktiolle, ja jokainen takaisinkutsu jakaa sen. let antaa jokaiselle kierrokselle oman sidonnan.

Yksikään näistä riveistä ei heitä. Siksi testi, joka etsii vain kaatumista, menee läpi. Sinun pitää katsoa arvoa.

Kaksi lyhyempää ansaa istuu vieressä. == muuntaa tyypit ennen vertailua, === ei. Suosi ===. Ja + -operaattori liittää merkkijonot, kun kumpi tahansa puoli on merkkijono. Lauseke "12" + 1 on merkkijono "121". Lauseke "12" - 1 on luku 11, koska miinus ei liitä tekstiä vaan muuntaa. Jännitekenttä on tekstiä, kunnes muunnat sen tarkoituksella. Suure on U ja yksikkö on V, mutta merkit 12 eivät vielä ole mittaus.

## Näyte rivi riviltä

§let mode = "read";§

mode alkaa merkkijonona read. let sallii myöhemmän sijoituksen. Myöhempi sijoitus on bugi, ei ominaisuus, jonka haluat ehtoon.

§if (mode = "admin") console.log("sijoitus on *aina* tosi");§

Yksi = tallettaa "admin" modeen, ja if testaa talletettua merkkijonoa. Epätyhjä merkkijono on aina tosi, joten haara käy aina. Loki tulostaa sijoitus on aina tosi. Vertailu olisi ollut ===. Rivin jälkeen mode on "admin", vaikka luulit vain testaavasi sitä. Muuttuja muuttui.

§const items = ["a"];§

items on sidottu yhteen taulukkoon. const tarkoittaa, ettet saa kirjoittaa items = jotain muuta myöhemmin. Se ei tarkoita, että taulukko on jäädytetty.

§items.push("b");§

push muuttaa taulukkoa paikallaan. Tämä on laillista. Samassa oliossa on nyt kaksi merkkijonoa. Jos olisit kirjoittanut items = [], moottori heittäisi, koska se sitoo nimen uudelleen. Näyte ei tee sitä. Se näyttää muutoksen, joka onnistuu.

§console.log(items);§

Suoritin tulostaa ["a","b"]. Näet molemmat alkiot. Loki on todiste, että const ei estänyt pushia. Jos odotit TypeErroria, ajattelit uudelleensijoitusta, et metodikutsua oliolle.

Koko näytteen tuloste on kaksi riviä:

sijoitus on aina tosi

["a","b"]

>> Mikään tässä ei heitä. Vihreä ajo voi silti olla bugi. Lue arvot, älä vain virheen puuttumista.

## Helppoja virheitä

- Ehtoon kirjoitetaan =, koska C++-tottumus ja puuttuva varoitus päästävät sen läpi. Käytä ===. Jotkut kirjoittavat vakion vasemmalle, kuten "admin" === mode, jotta vahingon yksi = on syntaksivirhe. Kumpi tapa tahansa toimii, jos pidät sen.

- Uskotaan, että const teki syväkopion tai jäädytetyn olion. Se ei tehnyt kumpaakaan. Jäädytä käytännöllä: älä kutsu pushia, tai kopioi uuteen taulukkoon, kun tarvitset uuden kokoelman. items = [] on rivi, joka heittää, eikä se ole näytteen rivi.

- Silmukassa käytetään varia, joka rekisteröi takaisinkutsuja. Jokainen takaisinkutsu näkee lopullisen indeksin. Käytä letiä silmukkamuuttujassa. Jokainen kierros sulkee silloin oman sidontansa.

- == sekoitetaan lukuihin. "12" == 12 on tosi muunnoksen takia. "12" === 12 on epätosi. Epätosi tulos kertoo, että kenttä on yhä tekstiä.

- +-merkillä "lisätään" lukema. "12" + 1 on "121", joka näyttää vähän matematiikalta eikä ole. Vähennys, kertolasku ja jakolasku muuntavat. Yhteenlasku ei, kun merkkijono on mukana. Muunna ensin Numberilla, sitten lisää.

## Toinen esimerkki

Jännitteen tarkistus, joka on kirjoitettu =-merkillä, on sama bugi kuin mode. Rajatestin pitäisi hyväksyä vain 12 voltin lukema.

§let measured = 0;§

measured on toistaiseksi luku. Huono testi sijoittaa merkkijonon ja haarautuu sen mukaan.

§if (measured = "12") console.log("näyttää oikealta");§

Tämä tallettaa "12" ja tulostaa aina, oli measured mikä tahansa. Olet myös tuhonnut luvun. Korjattu versio vertaa ja muuntaa.

§if (Number(measured) === 12) console.log("U on 12 V");§

Number tekee vertailusta numeerisen. === kieltäytyy merkkijonosta, joka näyttää yhtä suurelta vain == -vertailussa. Loki nimeää suureen U ja yksikön V, jotta viestiä ei sekoita raakaan kenttään. Pane muunnos reunalle, jossa teksti tulee sisään, ja pidä luvut tarkistuksen sisällä.

var-silmukka tarvitsee yhden konkreettisen kuvan. for (var i = 0; i < 3; i++) ja sen sisällä setTimeout, joka tulostaa i:n, tulostaisi 3, 3, 3, jos ajastimet saisivat käydä. Yksi var i päättyy arvoon 3, ja jokainen takaisinkutsu lukee sen saman muuttujan. for (let i = 0; i < 3; i++) tulostaisi 0, 1, 2, koska jokaisella kierroksella on sidonta. Tämä suoritin pysähtyy ennen ajastimia, joten älä odota niitä lokeja täällä. Kuva on syy valita let. Näyte itse näyttää kaksi bugia, jotka käyvät täällä: sijoituksen if-lauseessa ja pushin const-taulukolle.

## Miten tarkistat

Aja näyte. Ensimmäisen rivin pitää olla sijoitus on aina tosi. Toisen pitää olla ["a","b"]. Jos ensimmäinen rivi puuttuu, kirjoitit === ja mode oli yhä "read", joten haara jätti oikein tekemättä mitään. Se on korjaus, ei näyte. Näyte on bugi, näytetty tarkoituksella. Jos toinen rivi on vain ["a"], push ei käynyt.

Kokeile sitten korjattua jännitteen tarkistusta rivillä, jonka poistat jälkeenpäin. Kun measured on "12", Number(measured) === 12 on tosi haara. Kun measured on "12 V", Number palauttaa NaN eikä haara saa käydä. Se näyttää, miksi yksikkö kuuluu otsikkoon, ei kenttään.

Silmukkaa varten lue lähde. Jos näet varin indeksin vieressä, jota takaisinkutsu käyttää, vaihda se letiksi ennen kuin luotat lokeihin. Älä odota heittoa. Sitä ei tule.

## Mitä tämä ei ole

Nämä eivät ole poikkeuksia. try/catch näytteen ympärillä ei nappaa mitään, koska mitään ei heitetty. catch, joka tulostaa ettei bugia ole, valehtelisi. Vika on arvo: väärä mode, muutettu taulukko, jaettu indeksi.

const ei ole syväjäädytys eikä C++:n const-olio const-metodilistalla. Se on lukko yhdelle sidonnalle. Metodit voivat yhä muuttaa oliota. Jos tarvitset muuttumattomuutta, rakennat uusia arvoja. Et odota avainsanan kopioivan taulukkoa.

=== ei ole tyyliseikka. Se on vertailu, joka ei muunna. == on se, joka saa "12" ja 12 näyttämään samalta mittaukselta. Ne eivät ole sama arvo. Eikä + ole aina yhteenlasku. Kun merkkijono on kummalla tahansa puolella, + rakentaa tekstiä, ja "121" on tapa, jolla yhden voltin virhe kätkeytyy kahteentoista.

## Miksi vihreä ajo ei riitä

C++-ohjelmassa kääntäjän hiljaisuus tuntuu todisteelta. Tässä hiljaisuus tarkoittaa vain, että moottori hyväksyi lausekkeet. Sijoitus ehdossa on laillinen lauseke. push on laillinen metodi. var on laillinen avainsana. Testaa siis tulostetta. Jos ensimmäinen rivi muuttuu tai katoaa, ehto ei enää ole aina tosi. Jos taulukko ei kasva, et muuttanut oliota. Kirjoita odotettu teksti muistiin ennen ajoa, samaan tapaan kuin odotat coutin rivin.

Jännitteen reunalla tee muunnos kerran. Älä vertaa kenttää sekä == että === -merkeillä eri kohdissa ohjelmaa. Yksi Number-kutsu, sitten === lukuihin. Yksikkö V kirjoitetaan vasta, kun luku on tarkistettu. Merkkijono "12 V" näyttää valmiilta mittaukselta ja on silti tekstiä, jonka Number hylkää. Se hylkäys on hyödyllinen. Älä peitä sitä == -vertailulla, joka voisi hyväksyä jotain muuta muunnoksen kautta.


## Kentän reunalla yksi muunnos

Lomakkeen voltage on tekstiä, vaikka siinä lukee 12. Talleta muunnettu luku muuttujaan ja vertaa sitä === -merkillä. Älä kirjoita ehtoon sijoitusta, joka sekä muuttaa muuttujan että on aina tosi, jos merkkijono ei ole tyhjä. Korjattu tarkistus tulostaa U on 12 V vain, kun luku todella on 12. Yksikkö lisätään viestiin tekstinä, ei kenttään, jotta Number ei näe kirjainta V.

Jos const-taulukkoon työnnetään alkio, olio muuttuu ja nimi pysyy. Se on sallittua ja vaarallista, jos luulit constin tarkoittavan jäädytettyä mittauslistaa. Uusi lista tehdään uudella taulukolla ja uudella sidonnalla, ei pushilla vanhaan. Näyte tulostaa molemmat bugit tarkoituksella: aina toden sijoituksen ja kasvaneen taulukon.
`, en: `## What these pitfalls are, next to **C++**

Three bugs in this chapter do not throw. The program keeps running and the answer is wrong. C++ would often refuse the first one at compile time, because a condition must be a real test, or it would warn. JavaScript accepts an assignment anywhere an expression is allowed. The value of the assignment is the value that was stored, and a non-empty string is truthy. So the branch runs. The second bug is about const. C++ const on an object can freeze more than the binding, depending on how you wrote it. JavaScript const freezes the binding only. The array object can still change. The third bug is var. A var in a for loop is one variable for the whole function, shared by every callback that closes over it. let gives each iteration its own binding.

None of these lines raises. That is why tests that only look for a crash will pass. You have to look at the value.

Two shorter traps sit beside them. == converts types before comparing, and === does not. Prefer ===. And the + operator joins strings when either side is a string. The expression "12" + 1 is the string "121". The expression "12" - 1 is the number 11, because minus does not join text; it converts. A voltage field is text until you convert it on purpose. The quantity is U and the unit is V, but the characters 12 are not yet a measurement.

## The sample, line by line

§let mode = "read";§

mode starts as the string read. let allows a later assignment. That later assignment is the bug, not a feature you want in a condition.

§if (mode = "admin") console.log("sijoitus on aina tosi");§

A single = stores "admin" into mode and the if tests the stored string. A non-empty string is *always* truthy, so the branch always runs. The log prints sijoitus on aina tosi, which means the assignment is always true. Comparison would have been ===. After this line, mode is "admin" even if you thought you were only testing it. The variable changed.

§const items = ["a"];§

items is bound to one array. const means you may not write items = something else later. It does not mean the array is frozen.

§items.push("b");§

push changes the array in place. This is legal. The same object now holds two strings. If you had written items = [], the engine would throw, because that rebinds the name. The sample does not do that. It shows the mutation that succeeds.

§console.log(items);§

The runner prints ["a","b"]. You see both elements. The log is the proof that const did not block push. If you expected a TypeError, you were thinking of reassignment, not of a method call on the object.

The output of the whole sample is two lines:

sijoitus on aina tosi

["a","b"]

>> Nothing here throws. A green run can still be the bug. Read the values, not only the absence of an error.

## Easy mistakes

- Writing = in a condition because C++ habits and a missing warning let it through. Use ===. Some teams write the constant on the left, as in "admin" === mode, so an accidental single = is a syntax error. Either habit works if you keep it.

- Believing const made a deep copy or a frozen object. It did neither. Freeze with a policy: do not call push, or copy into a new array when you need a new collection. items = [] is the line that throws, and it is not the line in the sample.

- Using var in a loop that registers callbacks. Every callback sees the final index. Use let on the loop variable. Each iteration then closes over its own binding.

- Mixing == and numbers. "12" == 12 is true because of conversion. "12" === 12 is false. The false result is the one that tells you the field is still text.

- Using + to "add" a reading. "12" + 1 is "121", which looks a little like math and is not. Subtract, multiply, and divide convert. Addition does not, once a string is involved. Convert with Number first, then add.

## A second example

A voltage check written with = is the same bug as mode. Suppose a limit test should accept only a reading of 12 volts.

§let measured = 0;§

measured is a number so far. The bad test assigns a string and then branches on that string.

§if (measured = "12") console.log("näyttää oikealta");§

This stores "12" and always logs, for any previous measured. You have also destroyed the number. The fixed version compares and converts.

§if (Number(measured) === 12) console.log("U on 12 V");§

Number makes the comparison numeric. === refuses a string that merely looks equal under ==. The log names the quantity U and the unit V so the message cannot be confused with a raw field. Put the conversion at the edge, where text enters, and keep numbers inside the check.

The var loop is worth one concrete picture. for (var i = 0; i < 3; i++) { setTimeout(function () { console.log(i); }, 0); } logs 3, 3, 3 if the timers were allowed to run. The single var i ends at 3, and every callback reads that one variable. for (let i = 0; i < 3; i++) logs 0, 1, 2 because each iteration has a binding. This runner stops before timers, so do not expect those logs here. The picture is the reason to choose let. The sample itself shows the two bugs that do run here: the assignment in if, and the push on a const array.

## How to check

Run the sample. The first line must be sijoitus on aina tosi. The second must be ["a","b"]. If the first line is missing, you wrote === and mode was still "read", so the branch correctly did nothing. That is the fix, not the sample. The sample is the bug, shown on purpose. If the second line is only ["a"], push did not run.

Then try the fixed voltage check in a scratch line you delete afterwards. With measured set to "12", Number(measured) === 12 must be the true path. With measured set to "12 V", Number returns NaN and the branch must not run. That shows why the unit belongs in the label, not in the field.

For the loop, read the source. If you see var beside the index that a callback uses, change it to let before you trust the logs. Do not wait for a throw. There will not be one.

## What this is not

These are not exceptions. try/catch around the sample catches nothing, because nothing was thrown. A catch that logs "no bug" would be lying. The failure is a value: the wrong mode, the mutated array, the shared index.

const is not a deep freeze and not a C++ const object with a const method list. It is a lock on one binding. Methods can still mutate the object. If you need immutability, you build new values, you do not expect the keyword to copy the array.

=== is not a style nit. It is the comparison that does not convert. == is the one that makes "12" and 12 look like the same measurement. They are not the same value. And + is not always addition. Once a string is on either side, + builds text, and "121" is how a one-volt mistake hides inside a twelve.
` },
  "event-loop": { fi: `## Mikä tapahtumasilmukka on, **C++**:aan verrattuna

Selaimen JavaScriptillä on yksi kutsupino. Käynnissä oleva funktio käy, kunnes se palaa. Jonossa oleva takaisinkutsu ei tunkeudu puoliväliin. [[Promise]]-takaisinkutsu, joka on ajastettu thenillä, on mikrotehtävä. Se käy, kun nykyinen pino tyhjenee, ennen kuin *selain* siirtyy ajastimiin ja napsautuksiin. setTimeout(fn, 0) on makrotehtävä. Nolla ei tarkoita nyt. Se tarkoittaa: pane funktio ajastimien jonoon ja aja se myöhemmällä vuorolla. Se vuoro on mikrotehtävien jälkeen.

Tämä suoritin pysähtyy ennen ajastimia. Näyte näyttää siksi vain mikrotehtävän. Et näe setTimeout-takaisinkutsua täällä, vaikka lisäisit sellaisen. Älä pidä puuttuvaa ajastinlokia rikkinäisenä promisena. Ajastimelle ei annettu vuoroa.

Järjestys merkitsee, koska pitkä silmukka ei ole "vain kiireinen taustalla". Se varaa ainoan pinon. Napsautukset odottavat. Piirto odottaa. Et saa rinnakkaisia säikeitä kutsumalla theniä tai awaitia. Web worker on poistumistie oikeaan rinnakkaisuuteen, ja se on erillinen ohjelma viesteineen, ei tämän luvun opas.

await on sokeria, joka ajastaa async-funktion loppuosan jatkoksi. Se ei ole säikeen join. Selain ei aja JavaScriptiäsi monella ytimellä. Yksi pino, yksi skripti kerrallaan, takaisinkutsut kun pino on vapaa.

## Näyte rivi riviltä

§function currentTurn() {§

Nimi muistuttaa: tämä funktio on nykyinen vuoro. Mitä se tulostaa, se tulostaa ennen promise-takaisinkutsua, jonka se ajastaa.

§console.log("start");§

Rivi tulostaa start heti. Mitään ei ole vielä jonossa. Jos pysähtyisit tähän, tuloste olisi yksi sana.

§Promise.resolve().then(() => { console.log("later"); });§

Promise.resolve() on jo täyttynyt promise. then rekisteröi mikrotehtävän. Nuoli ei käy tällä rivillä. Se talletetaan. Sana later tulostuu vasta, kun pino on vapaa. Rivillä ei ole ajastinta. Siksi suoritin voi näyttää sen.

§console.log("end");§

end tulostuu ennen lateria. Nykyinen funktio on yhä pinossa, joten mikrotehtävä odottaa. Tätä riviä ei uskota ennen ajoa. Takaisinkutsu rekisteröitiin yllä, eikä se ole vielä käynyt.

§}§

currentTurn palaa. Vasta nyt pino on tarpeeksi tyhjä mikrotehtäville, jotka jonotettiin kutsun aikana. Näyte kutsuu currentTurnia ja tulostaa vielä yhden rivin, joten pino ei ole tyhjä ennen kuin ulompi rivikin päättyy.

§currentTurn();§

Kutsu ajaa startin, jonottaa laterin ja ajaa endin. Se ei aja lateria.

§console.log("after call");§

after call tulostuu, kun mikrotehtävä yhä odottaa. Ulompi skripti on myös nykyinen vuoro. Mikrotehtävät käyvät, kun skripti pääsee vuoron loppuun, ei currentTurnin sulkeeseen, jos synkronista työtä seuraa vielä.

Tulosteen järjestys on:

start

end

after call

later

>> Suoritin pysähtyy ennen ajastimia. setTimeout(fn, 0) on makrotehtävä eikä kuulu tähän tulosteeseen. Näyte näyttää vain mikrotehtävän.

## Helppoja virheitä

- laterin odotetaan tulostuvan startin ja endin välissä. Takaisinkutsu ei voi käydä, ennen kuin currentTurn ja kutsuja päättävät synkronisen työnsä. Jono ei ole toinen pino.

- setTimeout(fn, 0) tulkitaan välittömäksi ja lisätään näytteeseen. Tämä suoritin ei ota ajastinvuoroa. Et näkisi ajastinriviä ja saattaisit "korjata" oikean jonon. Jätä ajastimet selainsivulle.

- awaitin oletetaan liittyvän workerin. await load() väistää, jotta muut tehtävät voivat käydä, ja jatkaa funktiotasi myöhemmin samalla pinolla. C++-säikeesi ei palannut. Toista säiettä ei ole.

- Pitkä puhdas silmukka ja toivo, että napsautuskäsittelijä livahtaa väliin. Se ei voi. Silmukka on nykyinen vuoro. Pilko iso työ tai siirrä se workeriin, jos sivun pitää pysyä napsautettavana.

- Loki kirjoitetaan vain thenin sisään ja päätellään funktion epäonnistuneen, koska start ei näy. start kävi. Vierität sen ohi. Lue neljä riviä järjestyksessä.

## Toinen esimerkki

Kuvittele napsautuskäsittelijä, joka ajastaa promisen ja tulostaa myös ajastuksen jälkeen. Sivu rekisteröisi sen addEventListenerillä. Tässä konsolissa ei ole document-oliota, joten lue käsittelijä funktiona, jota selain kutsuisi myöhemmällä napsautuksella. Kävely on sama sääntö kuin näytteessä.

§function onClick() {§

Selain kutsuu onClickiä, kun pino on vapaa ja napsautus on makrotehtävä. onClickin sisällä olet taas tavallisessa vuorossa.

§console.log("click start");§

Rivi tulostuu heti, kun käsittelijä alkaa. Yksikään promise ei ole käynyt.

§Promise.resolve().then(() => { console.log("click later"); });§

Mikrotehtävä jonotetaan. Se ei tulosta click later ennen kuin onClick palaa. Tällä tavalla ajastettu mittauspäivitys odottaa yhä, vaikka promise on jo ratkennut. Suure U voltteina voidaan kirjoittaa sivulle siinä mikrotehtävässä, mutta ei "sen rivin aikana", joka rekisteröi sen.

§console.log("click end");§

click end tulostuu ensin. Sitten käsittelijä palaa. Sitten mikrotehtävä tulostaa click later. Jos käsittelijä tekisi raskaan silmukan ennen paluuta, mikrotehtävä ja seuraava napsautus odottaisivat molemmat. Jähmettyminen on pitkä synkroninen pätkä, ei promise.

Napsautuksen oma lokijärjestys on click start, click end, click later. Näytteen järjestys on sama muoto: synkroniset lokit, sitten mikrotehtävä. after call näytteessä on vain synkronista työtä kutsujassa. Napsautuskäsittelijällä ei ole sitä, ellei selain tee lisää funktion paluun jälkeen. Se ei aja seuraavaa riviäsi. Se ajaa jonottamasi mikrotehtävät.

## Miten tarkistat

Aja näyte tässä suorittimessa. Neljä riviä pitää näkyä tässä järjestyksessä: start, end, after call, later. Jos later ilmestyy aiemmin, moottori ei ole se, jota tämä luku kuvaa, tai loki ei ole thenin sisällä. Jos later puuttuu, then-takaisinkutsu heitti ennen lokia tai sitä ei rekisteröity.

Älä lisää setTimeoutia tarkistukseen täällä. Suoritin pysähtyy ennen makrotehtävää, joten puuttuva timeout-rivi ei todista promiseista mitään. Oikealla selainsivulla voit lisätä setTimeout(fn, 0) promisen viereen ja odottaa ajastinta laterin jälkeen. Mikrotehtävät tyhjennetään ennen seuraavaa makrotehtävää. Se on täysi järjestys, kun ajastimet saavat käydä.

Napsauta toisen esimerkin painiketta oikealla sivulla. Konsolin järjestyksen pitää olla click start, click end, click later. Jos sivu sivuuttaa toisen napsautuksen kunnes pitkä silmukka päättyy, olet varmistanut yhden pinon. Lyhennä silmukka. Worker on käytettävissä, kun työ on oikeasti raskasta, ja sille puhutaan viesteillä. Tämä luku ei rakenna sellaista.

## Mitä tämä ei ole

await ei ole säikeen join, eikä then ole taustasäie. Jatko on takaisinkutsu samassa tapahtumasilmukassa. Kun awaitaat fetchiä, muut käsittelijät voivat käydä. Funktiosi paikalliset muuttujat pysyvät sen funktion pysäytetyssä tilassa. Niitä ei kopioida toiselle ytimelle.

Selain ei aja JavaScriptiäsi monella ytimellä. Sivun pääskriptillä on yksi pino. Workerit ovat olemassa, ja ne ovat luukku, eivät oletus. Promise ei avaa workeria.

Tapahtumasilmukka ei myöskään ole jono, jonka tyhjennät käsin. Et kutsu pumppufunktiota. Palaat. Isäntä ajaa mikrotehtävät, sitten makrotehtävät kuten ajastimet ja napsautukset, sitten piirtää. Pitkä silmukka kieltäytyy palaamasta, joten mitään niistä ei tapahdu. Näyte on lyhyt tarkoituksella, jotta näet laterin heti kun vuoro päättyy.

## Miksi napsautus odottaa

Mittaussivulla käyttäjä muuttaa kentän ja odottaa, että U päivittyy voltteina. Jos käsittelijä laskee pitkän silmukan ennen paluuta, päivitys ja seuraava napsautus seisovat. Promise.resolve().then ei pelasta silmukkaa, koska mikrotehtävä pääsee käymään vasta paluun jälkeen. Katkaise työ pieniin synkronisiin pätkiin tai siirrä se workeriin, jos laskenta on pitkä. Älä opettele workerin rajapintaa tässä. Riittää tietää, että se on eri ohjelma, ei thenin salainen säie.

Tässä suorittimessa neljä riviä riittävät todisteeksi. start ja end kuuluvat funktiolle, after call kutsujalle, later jonolle. Jos järjestys muuttuu, lue sitten, etkö kutsunut nuolta heti sulkeilla. thenin argumentti on funktio, ei kutsun tulos. Sama sulkuvirhe kuin tapahtumaluvussa siirtää laterin väärään hetkeen: se tulostuisi heti, koska sinä kutsuit sen, et jono.


## Vuoro päättyy vasta paluuseen

Kun currentTurn kutsuu theniä, nuoli ei ole vielä työ. Se on merkintä jonoon. Synkroninen koodi kutsujan loppuun asti kuuluu samaan vuoroon, siksi after call ehtii ennen lateria. Jos siirrät after call -rivin nuolen sisään, järjestys muuttuu, ja näyte ei enää opeta tätä sääntöä. Pidä neljä riviä erillään: kolme heti, yksi jonosta.

Napsautus on eri vuoro, makrotehtävä, jonka selain antaa kun pino on vapaa. Sen sisällä sama sääntö alkaa alusta. Siksi click end näkyy ennen click lateria. Pitkä laskenta napsautuksen sisällä viivästyttää sekä mikrotehtävää että seuraavaa napsautusta. Jaa työ tai käytä workeria vasta, kun mittaat oikean jähmettymisen. Tässä konsolissa riittää, että later on viimeinen rivi.
`, en: `## What the event loop is, next to **C++**

JavaScript in the *browser* has one call stack. The function that is running runs until it returns. A queued callback does not barge in halfway. A [[Promise]] callback scheduled with then is a microtask. It runs after the current stack empties, before the browser moves on to timers and clicks. setTimeout(fn, 0) is a macrotask. The zero does not mean now. It means: queue this function among timers, and run it on a later turn. That later turn is after microtasks.

This runner stops before timers. The sample therefore shows only the microtask. You will not see a setTimeout callback here even if you add one. Do not treat a missing timer log as a broken promise. The timer was never given a turn.

The order matters because a long loop is not "just busy in the background". It occupies the only stack. Clicks wait. Paint waits. You do not get parallel threads by calling then or await. A web worker is the escape hatch for real parallel work, and it is a separate program with messages, not a tutorial for this chapter.

await is sugar for scheduling the rest of an async function as a continuation. It is not a thread join. The browser is not running your JavaScript on many cores. One stack, one script at a time, callbacks when that stack is clear.

## The sample, line by line

§function currentTurn() {§

The name is a reminder: this function is the current turn. Whatever it logs, it logs before any promise callback it schedules.

§console.log("start");§

This prints start immediately. Nothing has been queued yet. If you stopped here, the output would be one word.

§Promise.resolve().then(() => { console.log("later"); });§

Promise.resolve() is an already fulfilled promise. then registers a microtask. The arrow does not run on this line. It is stored. The word later is printed only when the stack is clear. There is no timer in this line. That is why the runner can show it.

§console.log("end");§

end prints before later. The current function is still on the stack, so the microtask waits. This is the line people do not believe until they run it. The callback was registered above and still has not run.

§}§

currentTurn returns. Only now is the stack empty enough for microtasks that were queued during the call. In fact the sample calls currentTurn and then logs one more line, so the stack is not empty until that outer line finishes too.

§currentTurn();§

The call runs start, queues later, and runs end. It does not run later.

§console.log("after call");§

after call prints while the microtask is still waiting. The outer script is the current turn as well. Microtasks run when this script reaches the end of the turn, not at the closing brace of currentTurn if more synchronous work follows.

The output order is:

start

end

after call

later

>> The runner stops before timers. setTimeout(fn, 0) is a macrotask and is not part of this output. The sample shows the microtask only.

## Easy mistakes

- Expecting later to print between start and end. The callback cannot run until currentTurn and the caller finish their synchronous work. The queue is not a second stack.

- Thinking setTimeout(fn, 0) means immediately, and adding it to this sample. This runner does not take the timer turn. You would see no timer line and might "fix" a correct queue. Leave timers for a browser page.

- Assuming await joins a worker. await load() yields so other tasks can run, then resumes your function later on the same stack. Your C++ thread did not come back. There is no other thread.

- Doing a long pure loop and hoping a click handler sneaks in. It cannot. The loop is the current turn. Break big work up, or move it to a worker, if the page must stay clickable.

- Logging only inside then and concluding the function failed because start never appears. start ran. You scrolled past it. Read the four lines in order.

## A second example

Picture a click handler that schedules a promise and also logs after the schedule. The page would register it with addEventListener. This console has no document, so read the handler as the function the browser would call on a later click. The walk-through is the same rule as the sample.

§function onClick() {§

The browser calls onClick when the stack is free and the click is the macrotask. Inside onClick you are again in a normal turn.

§console.log("click start");§

This prints as soon as the handler starts. No promise has run.

§Promise.resolve().then(() => { console.log("click later"); });§

The microtask is queued. It will not print click later before onClick returns. A measurement update scheduled this way still waits, even though the promise is already resolved. The quantity U in volts can be written to the page in that microtask, but not "during" the line that registered it.

§console.log("click end");§

click end prints first. Then the handler returns. Then the microtask prints click later. If the handler also did a heavy loop before returning, the microtask and the next click would both wait. The freeze is the long synchronous stretch, not the promise.

So the click's own log order is click start, click end, click later. The sample's order is the same shape: synchronous logs, then the microtask. after call in the sample is simply synchronous work in the caller, which a click handler does not have unless the browser does more after your function returns. It does not run your next line. It runs the microtasks you queued.

## How to check

Run the sample in this runner. You must see four lines, in this order: start, end, after call, later. If later appears earlier, the engine is not the one this chapter describes, or the log is not inside then. If later is missing, the then callback threw before the log, or it was never registered.

Do not add setTimeout to the check here. The runner stops before that macrotask, so a missing timeout line proves nothing about promises. On a real browser page you may add setTimeout(fn, 0) beside the promise and expect the timer after later. Microtasks drain before the next macrotask. That is the full order when timers are allowed to run.

Click the button in the second example on a real page. The console order must be click start, click end, click later. If the page ignores a second click until a long loop finishes, you have confirmed the single stack. Shorten the loop. A worker is available when the work is genuinely heavy, and you talk to it with messages. This chapter does not build one.

## What this is not

await is not a thread join, and then is not a background thread. The continuation is a callback on the same event loop. While you await a fetch, other handlers may run. Your function's local variables stay in that function's paused state. They are not copied onto another core.

The browser is not running your JavaScript on many cores. One page's main script has one stack. Workers exist, and they are the hatch, not the default. A promise does not open a worker.

The event loop is also not a queue you drain by hand. You do not call a pump function. You return. The host runs microtasks, then macrotasks such as timers and clicks, then paints. A long loop refuses to return, so none of those happen. The sample is short on purpose so you can see later arrive as soon as the turn ends.
` },
  classes: { fi: `## Mikä luokka on, **C++**:aan verrattuna

Luokka on resepti olioille. constructor alustaa uuden olion. Metodit ovat funktioita, jotka on talletettu luokan olioita varten. new ajaa konstruktorin ja palauttaa olion. Ei ole otsaketiedostoa, joka esittelisi luokan, eikä toista tiedostoa, jonka linkkeri sovittaisi. JavaScriptin class-esitys on koko määrittely, jonka moottori tarvitsee.

Metodit elävät *prototyypissä*, yhdessä jaetussa oliossa, ei kopioituna joka ilmentymään. Tuhat lukemaa ei sisällä tuhatta kopiota funktiosta label. Ne jakavat sen. Haku kulkee oliosta prototyyppiin, kun kutsut. C++:n jäsenfunktiot eivät myöskään ole jokaisen ilmentymän sisällä, joten tuo osa tuntuu tutulta. Ero on arvomallissa. JavaScript-olio on viittaus. Sijoitus toiseen muuttujaan ei kopioi kenttiä. Pinooliota arvosemantiikalla ei ole. new antaa kekoolion, ja jokainen muuttuja pitää viittausta siihen.

this on kutsun vastaanottaja, ei parametri, jonka annat itse. reading.label() asettaa thisin olioksi reading funktion label sisällä. Jos irrotat metodin, const f = reading.label; f(), this on väärä. Kutsulla ei ole vastaanottajaa. Nuoli kenttänä nappaisi thisin rakentamisen näkyvyydestä, mutta näyte ei tee sitä. Näyte pitää thisin turvassa kahdella tavalla: se kutsuu reading.label() pisteellä ja antaa olion erilliselle nuolelle, joka kutsuu item.label().

## Näyte rivi riviltä

§class Reading {§

Rivi avaa luokan. Runkoa ei ajeta kuin funktiota. Se esittelee konstruktorin ja metodit. Oliota ei vielä ole.

§constructor(title, volts) {§

new kutsuu tätä argumenteilla, jotka annat. title ja volts ovat tavallisia parametreja.

§this.title = title;§

Uuden olion title-kentästä tulee argumentti. this on tuo uusi olio konstruktorin aikana. Tyyppimerkintää ei ole. volts pitää luvun, jos annat luvun.

§this.volts = volts;§

Kenttä volts tallettaa jännitteen suuruuden. Tällä kurssilla suure on U ja yksikkö on V. Kenttä on luku. Yksikkö lisätään myöhemmin tekstiin, jotta luku pysyy numeerisena.

§label() {§

label on metodi prototyypissä. Määrittely ei pane tuoretta funktiota jokaiseen lukemaan. Ilmentymät jakavat tämän yhden.

§return this.title + ": " + this.volts + " V";§

Paluuarvo rakentaa tekstin. this.title ja this.volts luetaan vastaanottajasta. Merkit " V" liittävät yksikön. Näytteen argumenteilla teksti on akku: 12 V. +-operaattorit liittävät merkkijonoja, kun ensimmäinen merkkijono on mukana. Se on oikein otsikolle ja väärä työkalu kahden jännitteen yhteenlaskuun.

§const reading = new Reading("akku", 12);§

new varaa olion, ajaa konstruktorin arvoilla "akku" ja 12 ja sitoo tuloksen readingiin. Ilman newiä konstruktorikutsu on väärä muoto. Käytä newiä.

§const asText = (item) => item.label();§

asText on erillinen nuoli. Se ei varasta labelia. Se saa olion nimellä item ja kutsuu item.label(), joten vastaanottaja on oikea. Tämä on turvallinen tapa antaa työ toiselle funktiolle.

§console.log(reading.label());§

Pistekutsu asettaa thisin olioksi reading. Loki tulostaa akku: 12 V.

§console.log(asText(reading));§

asText kutsuu labelia samoin, pisteellä itemin kautta. Toinen rivi on myös akku: 12 V. Tuloste on tuo lause kahdesti. Jos olisit tulostanut irrotetun metodin, et näkisi tätä lausetta. Näisit väärän thisin, usein undefined tiukassa tilassa, ja heiton, kun runko lukee this.titlen.

>> Näyte ei irrota metodia. reading.label() ja item.label() pitävät vastaanottajan, joten this pysyy lukemana.

## Helppoja virheitä

- Reading("akku", 12) kutsutaan ilman newiä. Konstruktori ei ole tavallinen tehdas, ellet kirjoittanut sellaista. new on kutsu, joka rakentaa ilmentymän.

- Metodi irrotetaan. const f = reading.label; f() kadottaa vastaanottajan. Anna nuoli, joka kutsuu item.label(), kuten asText tekee, tai käytä käärettä, jota hallitset. Älä anna pelkkää metodia funktiolle, joka kutsuu sitä myöhemmin ilman pistettä.

- Jokaisen olion oletetaan omistavan yksityisen kopion labelista. Prototyyppimetodin muokkaus muuttaa ilmentymien käytöstä, jotka jakavat sen. Se on jaetun funktion tarkoitus. Kentät kuten title pysyvät ilmentymässä. Metodit pysyvät prototyypissä.

- Jännitteitä lisätään +-merkillä sen jälkeen, kun merkkijono on jo rakennettu. Otsikko on tekstiä. Luku 12 plus luku 1 kuuluu numeerisiin kenttiin, ennen kuin rakennat lauseen.

- Etsitään otsaketta, include-suojaa tai pinoilmentymää. Niitä ei ole täällä. class-lause on määrittely. Ilmentymä on viittaus.

## Toinen esimerkki

Piiri voi pitää jännitteen ja resistanssin ja vastata virralla. Metodi palauttaa null, kun resistanssi on 0, jotta Infinity ei valu myöhempään otsikkoon.

§class Circuit {§

Sama muoto kuin Readingilla. Nimi on resepti. Otsaketta ei ole sen seurana.

§constructor(voltage, resistance) {§

voltage on U voltteina. resistance on ohmeina. Tallenna molemmat thisiin.

§this.voltage = voltage;§

Kenttä on luku, kun kutsuja antoi luvun. Muunna ohjelman reunalla, ennen newiä, jos lähde oli lomakkeen merkkijono.

§this.resistance = resistance;§

Nolla on laillinen talletettu arvo ja laiton jakaja. Metodi huomaa sen.

§current() {§

Metodi on jaettu Circuitin prototyypissä. this on piiri, jolle kutsut sitä.

§if (this.resistance === 0) return null;§

=== pitää testin tarkkana. Puuttuva muunnos, joka jätti resistanssin merkkijonoksi "0", ei läpäisi testiä. Se on toinen syy muuntaa ennen newiä. Oikealla nollalla palauta null. Kutsuja päättää, mitä näytetään.

§return this.voltage / this.resistance;§

12 voltilla ja 4 ohmilla tulos on 3. Yksiköt: U voltteina, resistanssi ohmeina, virta ampeereina. Metodi ei rakenna otsikkoa. Se palauttaa luvun tai nullin. Reading-tyylinen otsikko voidaan lisätä myöhemmin muuttamatta laskentaa.

Kutsu pisteellä: new Circuit(12, 4).current() on 3, ja new Circuit(12, 0).current() on null. Älä irrota currentia ja kutsu sitä paljaana. Sama this-sääntö pätee.

### extends ja super

Aliluokka voi laajentaa luokkaa. class TaggedCircuit extends Circuit lisää käytöstä, ja sen konstruktorin pitää kutsua super(voltage, resistance) ennen kuin se käyttää thisiä. super ajaa yläluokan konstruktorin, jotta kentät ovat olemassa. Metodit voivat kutsua super.current(), kun ne tarvitsevat yläluokan toteutuksen. Tämä on pieni laajennus, ei näytteen korvike. Näyte pysyy Readingissa, jolla ei ole yläluokkaa. Periytyminen on valinnaista. Tavallinen funktio current(voltage, resistance) on yhä hyvä rakenne, kun et tarvitse oliota.

### Yksityiset kentät

Yksityinen kenttä alkaa merkillä #. #volts näkyy vain luokan rungossa. Ulkopuolinen koodi ei voi lukea reading.#volts. Se ei ole ehdotus niin kuin alaviivallinen etuliite. Luokan metodit voivat käyttää this.#volts. Näyte käyttää julkista kenttää volts, koska luvun pitää näyttää ominaisuus oliossa. Ota # käyttöön, kun kenttä on sisäinen yksityiskohta, ei silloin kun kutsujan pitää näyttää U.

## Miten tarkistat

Aja näyte. Sinun pitää nähdä akku: 12 V kahdesti, kerran reading.label()-kutsusta ja kerran asText(reading)-kutsusta. Jos toinen rivi heittää, asText kutsui irrotettua metodia. Sen pitää kutsua item.label() pisteellä. Jos molemmat rivit sanovat undefined: undefined V, konstruktori ei tallettanut kenttiä thisiin tai unohdit newin.

Rakenna sitten Circuit raaputusrivillä. current arvoilla 12 ja 4 on 3. current arvoilla 12 ja 0 on null, ei Infinity. Jos näet Infinityn, nollatarkistus puuttuu tai käyttää = eikä ===.

Nähdäksesi irrotusbugin kerran, selaimessa tai raaputustiedostossa, sido const f = reading.label ja kutsu f(). Odota heittoa ja poista koe. Luvun näytteen pitää pysyä kahdessa turvallisessa kutsussa.

## Mitä tämä ei ole

JavaScript-luokka ei ole C++-luokka arvosemantiikalla. Et voi panna Readingia pinoon ja kopioida sen kenttiä sijoituksella. reading2 = reading kopioi viittauksen. Molemmat nimet näkevät saman voltsin. Yhden muuttaminen näkyy toisen kautta. Jos tarvitset kopion, kopioi kentät itse.

Se ei ole otsake plus linkkeri. Ei ole ratkaisematonta metodia linkitysaikana. Jos metodin nimi on väärä, huomaat sen kun kutsu käy. label elää prototyypissä ja löytyy haulla.

Se ei ole olioon sidottu metodi. Funktio on jaettu. this päätetään kutsussa. Nuolikenttä nappaisi thisin, ja näyte jättää sen tarkoituksella käyttämättä. Pidä piste tai anna olio funktiolle, joka käyttää pistettä. Se on tämän luvun koko turvallisuussääntö.

## Viittaus ei ole kopio

Kun kaksi muuttujaa osoittaa samaan Readingiin, this.title on yksi kenttä. Jos vaihdat reading.volts arvoksi 13, toinen nimi näyttää 13 ilman omaa sijoitusta. C++:n arvo-olio ei tekisi niin. Jos tarvitset itsenäisen lukeman, kutsu new uudelleen tai kopioi kentät uuteen olioon käsin. Älä odota sijoituksen kloonaavan.

Prototyyppi selittää, miksi metodi ei vie tilaa joka oliolta. Kentät title ja volts ovat oliossa. label ei ole. Jos tulostat olion, näet kentät. Metodi löytyy, kun kutsut sitä. Irrotus katkaisee vastaanottajan, ei funktiota. Funktio on yhä olemassa, mutta this puuttuu. Siksi näyte kulkee aina pisteen kautta.
`, en: `## What a class is, next to **C++**

A class is a recipe for objects. constructor sets up a new object. Methods are functions stored for every object of that class. new runs the constructor and returns the object. There is no header file that declares the class and a second file the linker matches. The class declaration in JavaScript is the whole definition the engine needs.

Methods live on the *prototype*, shared, not copied onto each object. A JavaScript object is a reference. Assigning it does not copy fields. There is no stack object with value semantics.

this is the receiver of the call, not an explicit parameter you pass. reading.label() sets this to reading inside label. If you detach the method, const f = reading.label; f(), then this is wrong. The call has no receiver. An arrow as a field would capture this from the construction scope, but the sample does not do that. The sample keeps this safe in two ways: it calls reading.label() with the dot, and it passes the object into a separate arrow that calls item.label().

## The sample, line by line

§class Reading {§

This opens the class. The body is not run like a function. It declares the constructor and the methods. No object exists yet.

§constructor(title, volts) {§

new will call this with the arguments you pass. title and volts are ordinary parameters.

§this.title = title;§

The new object's title field becomes the argument. this is that new object while the constructor runs. There is no type annotation. volts will hold a number if you pass a number.

§this.volts = volts;§

The field volts stores the voltage magnitude. In this course the quantity is U and the unit is V. The field is the number. The unit is added later, in the text, so the number stays numeric.

§label() {§

label is a method on the prototype. Defining it here does not put a fresh function on each reading. Instances share this one.

§return this.title + ": " + this.volts + " V";§

The return value builds text. this.title and this.volts are read from the receiver. The characters " V" attach the unit. For the sample arguments the text is akku: 12 V. The + operators are string joins once the first string is involved, which is what we want for a label and the wrong tool for adding two voltages.

§const reading = new Reading("akku", 12);§

new allocates the object, runs the constructor with "akku" and 12, and binds the result to reading. Without new, a constructor call is the wrong shape. Use new.

§const asText = (item) => item.label();§

asText is a separate arrow. It does not steal label. It receives the object as item and calls item.label(), so the receiver is correct. This is the safe way to hand work to another function.

§console.log(reading.label());§

The dot call sets this to reading. The log prints akku: 12 V.

§console.log(asText(reading));§

asText calls label the same way, through the dot on item. The second line is also akku: 12 V. The output is that sentence twice. If you had logged a detached method, you would not see this sentence. You would see a wrong this, often undefined in strict mode, and a throw when the body reads this.title.

>> The sample never detaches the method. reading.label() and item.label() both keep a receiver, so this stays the reading.

## Easy mistakes

- Calling Reading("akku", 12) without new. The constructor is not an ordinary factory unless you wrote one. new is the call that builds the instance.

- Detaching the method. const f = reading.label; f() loses the receiver. Pass an arrow that calls item.label(), as asText does, or use a wrapper you control. Do not pass the bare method to a function that will call it later without a dot.

- Expecting each object to own a private copy of label. Editing the prototype method changes the behavior of instances that share it. That is the point of the shared function. Fields like title stay on the instance. Methods stay on the prototype.

- Adding voltages with + after a string has already been built. The label is text. The number 12 plus the number 1 belongs in the numeric fields, before you build the sentence.

## A second example

A circuit can hold voltage and resistance and answer with current. The method returns null when resistance is 0, so you do not leak Infinity into a later label.

§class Circuit {§

Same shape as Reading. The name is the recipe. No header accompanies it.

§constructor(voltage, resistance) {§

voltage is U in volts. resistance is in ohms. Store both on this.

§this.voltage = voltage;§

The field is a number when the caller passed a number. Convert at the edge of the program, before new, if the source was a form string.

§this.resistance = resistance;§

Zero is a legal stored value and an illegal divisor. The method will notice.

§current() {§

The method is shared on Circuit's prototype. this is the circuit you call it on.

§if (this.resistance === 0) return null;§

=== keeps the test exact. A missing conversion that left resistance as the string "0" would fail this test, which is another reason to convert before new. On a real zero, return null. The caller decides what to show.

§return this.voltage / this.resistance;§

For 12 volts and 4 ohms the result is 3. Units: U in V, resistance in ohms, current in amperes. The method does not build a label. It returns a number or null. A Reading-style label can be added later without changing the arithmetic.

Call it with the dot: new Circuit(12, 4).current() is 3, and new Circuit(12, 0).current() is null. Do not detach current and call it bare. The same this rule applies.

### extends and super

A subclass can extend a class. class TaggedCircuit extends Circuit adds behavior, and its constructor must call super(voltage, resistance) before it uses this. super runs the parent constructor so the fields exist. Methods can call super.current() when they need the parent implementation. This is a small extension, not a replacement for the sample. The sample stays with Reading, which has no parent. Inheritance is optional. A plain function current(voltage, resistance) is still a good design when you do not need an object.

### Private fields

A private field starts with #. #volts is visible only inside the class body. Outside code cannot read reading.#volts. It is not a suggestion the way an underscore prefix is. Methods of the class can use this.#volts. The sample uses a public field, volts, because the chapter wants you to see the property on the object. Reach for # when a field is an internal detail, not when a caller must display U.

## How to check

Run the sample. You must see akku: 12 V twice, once from reading.label() and once from asText(reading). If the second line throws, asText called a detached method. It should call item.label() with a dot. If both lines say undefined: undefined V, the constructor did not store the fields on this, or you forgot new.

Then construct a Circuit in a scratch line. current on 12 and 4 must be 3. current on 12 and 0 must be null, not Infinity. If you see Infinity, the zero check is missing or uses = instead of ===.

## What this is not

A JavaScript class is not a C++ class with value semantics. You cannot put a Reading on the stack and copy all its fields with an assignment. reading2 = reading copies the reference. Both names see the same volts. Mutating one is visible through the other. If you need a copy, copy the fields yourself.

It is not a header plus a linker. There is no unresolved method at link time. If the method name is wrong, you find out when the call runs. label lives on the prototype and is found by lookup.

It is not a bound method on the object. The function is shared. this is decided by the call. An arrow field would capture this, and the sample deliberately does not use one. Keep the dot, or pass the object into a function that uses the dot. That is the whole safety rule for this chapter.
` },
  storage: { fi: `## Mikä tallennus on, **C++**:aan verrattuna

Selain voi säilyttää merkkijonoja latauksen jälkeen. localStorage säilyy, kun välilehti suljetaan. sessionStorage säilyy saman välilehden uudelleenlatauksessa ja katoaa, kun välilehti suljetaan. Molemmat tallettavat vain merkkijonoja. setItem kirjoittaa merkkijonon avaimen alle. getItem lukee sen takaisin ja palauttaa null, kun avain puuttuu. Luvut, taulukot ja oliot pitää muuttaa tekstiksi ensin. JSON.stringify tekee sen oliolle. JSON.parse muuttaa tekstin takaisin arvoksi. Kiintiö on muutama megatavu, ei tietokanta. C++ kirjoittaisi tiedoston tai puhuisi palvelimelle. Tämä ei ole kumpaakaan. Se on pieni avain-arvo-hylly selaimessa, yhdelle originille.

Tämä suoritin ei ole *selain*. Sillä ei ole localStoragea eikä sessionStoragea. Näyte ei kutsu niitä. Se käyttää tavallista oliota, jossa on sama ajatus: setItem tallettaa merkkijonon ja getItem palauttaa merkkijonon tai nullin. Lue oikeat nimet tästä luvusta, jotta tiedät, mitä sivu kutsuisi. Älä kirjoita selaimen kutsuja tähän konsoliin. Ne puuttuvat täältä, ja kutsu heittäisi.

Same-origin on yksityisyyden raja. Toinen sivusto ei voi lukea originisi hyllyä. Mikä tahansa skripti sivullasi voi. Kolmannen osapuolen skripti, jonka lisäsit, on tässä mielessä "sinun sivusi". Älä talleta salasanoja, tunnuksia tai mitään, mitä et panisi näkyvään asetustiedostoon. Sivutietojen tyhjennys tyhjentää hyllyn. Ohjelmasi pitää käynnistyä siististi, kun getItem palauttaa null.

## Näyte rivi riviltä

§const memory = {};§

memory on tavallinen olio, jota käytetään hyllynä. Se alkaa tyhjänä. Se kuolee, kun ajo päättyy. Mitään ei kirjoiteta levylle, eikä mikään säily tämän suorittimen toisessa ajossa. Tämä on sijainen, ei selaimen ominaisuus.

§function setItem(key, value) { memory[key] = String(value); }§

Funktio pakottaa merkkijonon String-kutsulla. Luku 12 muuttuu merkeiksi 12. Tämä peilaa oikeaa sääntöä: hylly pitää tekstiä, ei lukuja. Avain on ominaisuuden nimi. Rivillä ei ole selaimen kutsua.

§function getItem(key) {§

Lukijalla on sama muoto, jonka odottaisit selaimen metodilta: avain sisään, merkkijono tai null ulos. Runko on paikallinen.

§if (Object.prototype.hasOwnProperty.call(memory, key)) return memory[key];§

hasOwnProperty välttää sekoittamasta puuttuvaa avainta avaimeen, jonka arvo periytyisi prototyypistä. Jos avain talletettiin, palauta talletettu merkkijono. Kutsu Object.prototypen kautta on turvallinen muoto, kun memory itse voisi sisältää ominaisuuden nimeltä hasOwnProperty.

§return null;§

Puuttuva avain palauttaa null, ei undefined eikä tyhjää merkkijonoa. null tarkoittaa "ei talletettu". Tyhjä merkkijono tarkoittaisi "talletettu, ja tyhjä". Pidä ne erillään, kuten selaimen metodi tekee.

§setItem("voltage", 12);§

Avain on voltage. Arvo 12 muutetaan merkkijonoksi. Tällä kurssilla suure on U ja yksikkö on V, mutta hylly ei talleta yksiköitä. Se tallettaa merkit, jotka annat. Näyte tallettaa vain suuruuden.

§console.log(getItem("voltage"));§

Loki tulostaa 12. Arvo on merkkijono 12, ja konsoli näyttää ne merkit. Se ei ole enää luku. "12" + 1 olisi "121", jos unohtaisit muunnoksen. Näyte vain tulostaa.

§console.log(getItem("missing"));§

Tällaista avainta ei talletettu. Loki tulostaa null. Näytteen tuloste on 12 ja sitten null.

>> Tässä suorittimessa ei ole localStoragea. Näyte käyttää tavallista oliota. Älä kutsu selaimen hyllyä tästä tiedostosta.

## Helppoja virheitä

- Talletetun 12:n oletetaan yhä olevan luku. getItem palauttaa merkkijonon. Number tarvitaan ennen laskentaa. Tuloste näyttää numeeriselta eikä ole.

- Puuttuvaa avainta käytetään oletuksena huomaamatta nullia. Jos kirjoitat getItem("voltage") + " V" kun avain puuttuu, rakennat tekstin "null V". Tarkista null ensin, sitten muotoile U yksiköllä V.

- Olio talletetaan toivomalla, että hylly hyväksyy sen. Oikea hylly merkkijonontaa huonosti, jos annat oliolle selaimen metodin ilman JSON.stringifya: saat hyödyttömän oliotagin tekstin, et kenttiä. Näytteen String tekisi samanlaisen litistyksen. Käytä JSONia olioille, kuten toinen esimerkki tekee, tällä tavallisella memory-oliolla.

- Hyllyä pidetään yksityisenä muilta saman sivun skripteiltä. Same-origin estää muut sivustot. Se ei estä skriptiä, jonka otit mukaan. Älä talleta salasanoja.

- Näyteolion odotetaan säilyvän uudelleenlatauksessa. Se ei säily. Vain oikea selaimen hylly säilyy, eikä tässä suorittimessa ole sellaista.

## Toinen esimerkki

Tallenna pieni lukema JSON-tekstinä ja lue se takaisin. Tulos on tekstiä, kunnes jäsenät sen. Tämä pysyy tavallisessa oliossa. Se ei koske selaimen hyllyyn.

§const reading = { voltage: 12 };§

Olio pitää yhden kentän. voltage on luku 12, jonka tarkoitat U:na voltteina. Yksikkö ei yhäkään ole oliossa. Lisäät V:n, kun näytät.

§const text = JSON.stringify(reading);§

text on merkkijono, JSON-olion merkit. Se ei ole elävä olio. Voit tallettaa textin näytteen setItemillä. Lainaukset ja aaltosulkeet ovat nyt merkkejä.

§setItem("reading", text);§

Hylly, meidän memory-olio, tallettaa merkkijonon avaimelle reading. getItem palauttaa samat merkit tai null, jos kysyt ennen tätä riviä.

§const back = getItem("reading");§

back on tekstiä. Sen tulostaminen näyttää JSON-lauseen, ei kenttää, jonka lukisit back.voltagena. back.voltage on undefined, koska merkkijonolla ei ole voltage-kenttää.

§const again = JSON.parse(back);§

parse rakentaa uuden olion. again.voltage on luku 12. Tähän riviin asti tulos oli tekstiä. Sen jälkeen sinulla on dataa. Jos back on null, älä jäsennä. parse(null) on ansa: se jäsentää joissain poluissa merkkijonon "null" ja heittää oikealla nullilla. Tarkista null, sitten jäsennä.

Näytä yksikkö vasta, kun luku on palannut: suuruus 12 ja yksikkö V. Jos parse heittää, talletettu teksti ei ollut JSONia. Hylkää se ja aloita oletuksesta. Muutama megatavu on oikean hyllyn mitta, eikä tällä oliolla ole sellaista kiintiötä, mutta kuri on sama: talleta teksti, jäsennä ulos tullessa, selviä puuttuvasta avaimesta.

## Miten tarkistat

Aja näyte. Ensimmäisen lokin pitää olla 12 ja toisen null. Jos toinen on undefined, getItem unohti puuttuvan avaimen haaran. Jos ensimmäinen on tyhjä, setItem ei tallettanut avaimelle voltage.

Aja sitten JSON-esimerkki mielessäsi tai lisäriveillä, jotka hyväksyt ymmärrykseksi, yhä ilman selaimen hyllyä. Stringifyn jälkeen arvo muistissa on tekstiä. Parsen jälkeen voltage on taas luku. Varmista, että back.voltage on undefined ja again.voltage on 12. Se on toisen esimerkin koko pointti.

Oikealla sivulla myöhemmin samat tarkistukset pätevät selaimen hyllyyn: puuttuva avain on null, talletettu luku tulee takaisin tekstinä, olio kiertää vain JSONin kautta. Varmista myös, että toinen origin ei voi lukea avainta ja että sivutietojen tyhjennys saa getItemin palauttamaan null. Tee se koe selaimessa, ei tässä suorittimessa. Tämän suorittimen tarkistus on kaksi lokiriviä.

## Mitä tämä ei ole

Hylly ei ole tiedosto. Ei ole polkua, ei flushia hakemistoon eikä C++-virtaa. Välilehden sulkeminen säilyttää localStoragen ja pudottaa sessionStoragen. Sivutietojen tyhjennys poistaa molemmat. Näyteolio on vielä pienempi: se on poissa, kun ajo päättyy.

Se ei ole palvelimen tietokanta. Muut käyttäjät eivät näe sitä. Palvelimesi ei näe sitä, ellet lähetä sitä fetchillä. Muutama megatavu ei pidä jokaisen mittauksen historiaa. Tallenna asetus tai viimeinen lukema, ei arkistoa.

Se ei ole salainen laatikko. Same-origin pitää muut sivustot ulkona. Jokainen skripti sivullasi on oven sisäpuolella. Salasanat eivät kuulu sinne. Eikä se ole käytettävissä tässä konsolissa. Selaimen metodien nimet ovat sanastoa sivulle. Koodi, jonka ajat täällä, on memory, setItem ja getItem niin kuin näyte ne kirjoittaa, sekä JSON kun arvo on olio.

## Teksti kunnes toisin todistetaan

Kun setItem saa luvun 12, String tekee siitä merkit. Loki näyttää 12 ilman lainausmerkkejä, ja silmä lukee luvun. Lasku paljastaa totuuden: liitos tuottaa "121", vähennys tuottaisi 11, koska miinus muuntaa. Älä luota silmään. Muunna Numberilla, ennen kuin vertaat lukemaa rajaan. Vasta sen jälkeen kirjoita yksikkö V näkyviin.

JSON-kierros lisää toisen tekstivaiheen. stringify tekee kentistä merkkejä. parse palauttaa luvun, koska JSON-luku on luku. Jos talletat jo valmiin otsikon "U = 12 V" merkkijonona, saat merkkijonon takaisin, et kenttää voltage. Talleta data, ei valmista lausetta. Lause rakennetaan näyttäessä. Puuttuva avain on null, ja null ei ole nolla volttia. Nolla on talletettu luku, joka on ensin teksti "0" ja parsen tai Numberin jälkeen luku 0.
`, en: `## What storage is, next to **C++**

A *browser* can keep strings after a reload. localStorage survives closing the tab. sessionStorage survives a reload of the same tab and is dropped when the tab closes. Both store strings only. setItem writes a string under a key. getItem reads it back, and returns null when the key is missing. Numbers, arrays, and objects must be turned into text first. JSON.stringify does that for an object. JSON.parse turns the text back into a value. The quota is a few megabytes, not a database. C++ would write a file or talk to a server. This is neither. It is a small key-value shelf inside the browser, for one origin.

This runner is not a browser. It has no localStorage and no sessionStorage. The sample does not call them. It uses a plain object with the same idea: a setItem that stores a string, and a getItem that returns the string or null. Read the real names in this chapter so you know what a page would call. Do not type those browser calls into this console. They are missing here, and a call would throw.

Same-origin is the privacy boundary. Another site cannot read your origin's shelf. Any script on your page can. A third-party script you added is "your page" for this purpose. Do not store passwords, tokens, or anything you would not put in a visible config file. Clearing site data clears the shelf. Your program should still start cleanly when getItem returns null.

## The sample, line by line

§const memory = {};§

memory is an ordinary object used as the shelf. It starts empty. It dies when the run ends. Nothing is written to disk, and nothing survives a second run of this runner. That is the stand-in, not the browser feature.

§function setItem(key, value) { memory[key] = String(value); }§

The function forces a string with String. A number 12 becomes the characters 12. This mirrors the real rule that the shelf holds text, not numbers. The key is the property name. There is no browser call on this line.

§function getItem(key) {§

The reader has the same shape you would expect from the browser method: a key in, a string or null out. The body is local.

§if (Object.prototype.hasOwnProperty.call(memory, key)) return memory[key];§

hasOwnProperty avoids confusing a missing key with a key whose value is inherited from the prototype. If the key was stored, return the string that was stored. The call through Object.prototype is the safe form when memory might itself contain a property named hasOwnProperty.

§return null;§

A missing key returns null, not undefined and not an empty string. null means "not stored". An empty string would mean "stored, and empty". Keep those apart, the way the browser method does.

§setItem("voltage", 12);§

The key is voltage. The value 12 is stringified. In this course the quantity is U and the unit is V, but the shelf does not store units. It stores the characters you give it. The sample stores the magnitude only.

§console.log(getItem("voltage"));§

The log prints 12. The value is the string 12, and the console shows those characters. It is not a number anymore. "12" + 1 would be "121" if you forgot to convert. The sample only prints.

§console.log(getItem("missing"));§

No such key was stored. The log prints null. The output of the sample is 12, then null.

>> This runner has no localStorage. The sample uses a plain object. Do not call the browser shelf from this file.

## Easy mistakes

- Assuming the stored 12 is still a number. getItem returns a string. Number is required before arithmetic. The print looks numeric and is not.

- Using a missing key as a default without noticing null. If you write getItem("voltage") + " V" when the key is missing, you build the text "null V". Check for null first, then format U with the unit V.

- Storing an object by hoping the shelf accepts it. The real shelf stringifies badly if you pass an object to the browser method without JSON.stringify: you get the useless text of an object tag, not the fields. The sample's String() would do a similar flattening. Use JSON for objects, as the second example does, on this plain memory.

- Treating the shelf as private from other scripts on the same page. Same-origin blocks other sites. It does not block a script you included. Do not store passwords.

- Expecting the sample object to survive a reload. It will not. Only a real browser shelf survives, and this runner does not have one.

## A second example

Save a small reading as JSON text and read it back. The result is text until you parse it. This stays on the plain object. It does not touch a browser shelf.

§const reading = { voltage: 12 };§

The object holds one field. voltage is the number 12, which you mean as U in volts. The unit is still not inside the object. You add V when you display.

§const text = JSON.stringify(reading);§

text is a string, the characters of a JSON object. It is not a live object. You can store text with the sample setItem. The quotes and braces are characters now.

§setItem("reading", text);§

The shelf, our memory object, stores that string under reading. getItem will return the same characters, or null if you ask before this line.

§const back = getItem("reading");§

back is text. Logging it shows a JSON sentence, not a field you can read as back.voltage. back.voltage is undefined, because a string has no voltage field.

§const again = JSON.parse(back);§

parse builds a new object. again.voltage is the number 12. Until this line, the result was text. After it, you have data. If back is null, do not parse. parse(null) is a trap: it parses the string "null" in some paths and throws on actual null. Check for null, then parse.

Display with the unit only after the number is back: the magnitude 12 and the unit V. If parse throws, the stored text was not JSON. Drop it and start from a default. A few megabytes is the scale of a real shelf, and this object has no such quota, but the discipline is the same: store text, parse on the way out, survive a missing key.

## How to check

Run the sample. The first log must be 12 and the second must be null. If the second is undefined, getItem forgot the missing-key branch. If the first is blank, setItem did not store under voltage.

Then run the JSON example in your mind or in extra lines you accept as part of understanding, still without a browser shelf. After stringify, the value in memory is text. After parse, voltage is a number again. Confirm that back.voltage is undefined and again.voltage is 12. That is the whole point of the second example.

On a real page, later, the same checks apply to the browser shelf: a missing key is null, a stored number comes back as text, an object round-trips only through JSON. Also confirm that another origin cannot read the key, and that clearing site data makes getItem return null. Do that experiment in the browser, not in this runner. This runner's check is the two log lines.

## What this is not

The shelf is not a file. There is no path, no flush to a directory, and no C++ stream. Closing the tab keeps localStorage and drops sessionStorage. Clearing site data removes both. The sample object is even smaller: it is gone when the function run ends.

It is not a server database. Other users do not see it. Your server does not see it unless you send it with fetch. A few megabytes will not hold a history of every measurement. Store a preference or a last reading, not an archive.

It is not a secret box. Same-origin keeps other sites out. Every script on your page is inside the door. Passwords do not belong there. And it is not available in this console. The names of the browser methods are vocabulary for a page. The code you run here is memory, setItem, and getItem as written in the sample, plus JSON when the value is an object.
` },
};
