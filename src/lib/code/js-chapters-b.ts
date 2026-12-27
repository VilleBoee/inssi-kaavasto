import type { Copy } from "./types";

/** JavaScript chapters, arrays through errors. Code spans use §like this§. */
export const JS_CHAPTERS_B: Record<string, Copy> = {
  arrays: {
    fi: `## Mitä tämä on verrattuna C++:aan

JavaScriptin taulukko on järjestetty lista, joka voi kasvaa ohjelman ajaessa. C++:n taulukko kuten §int a[4]§ on kiinteän mittainen, ja jokainen paikka on int. §std::vector<int>§ voi kasvaa, mutta kääntäjä vaatii yhden alkiotyypin. JavaScriptin taulukko on vapaampi. Indeksit alkavat nollasta, §length§ muuttuu kun lisäät tai poistat alkioita, ja sama lista voi sisältää lukuja tai merkkijonoja, koska jokaisella arvolla on oma tyyppinsä. Vapaus auttaa konsoliajossa ja kostautuu, jos myöhempi askel odotti pelkkiä lukuja.

Lista kirjoitetaan hakasulkeilla. §const scores = [4, 8, 15, 16];§ tallentaa neljä lukua. §scores[0]§ on 4 ja §scores[3]§ on 16. Puuttuvan indeksin lukeminen antaa *undefined*. Se ei heitä poikkeusta. §scores.length§ on 4. Pituus on ominaisuus, ei funktio, joten sulkuja ei kirjoiteta.

§const§ estää osoittamasta nimeä toiseen taulukkoon. Se ei jäädytä paikkoja. Se, jolla on viittaus, voi lukea jokaisen alkion ja kutsua metodia joka muuttaa niitä. Yksityistä osaa tai template-argumenttia ei ole.

## Näyte rivi riviltä

Näyte rakentaa kaksi uutta listaa neljästä pisteestä ja jättää alkuperäisen pituuden rauhaan.

§const scores = [4, 8, 15, 16];§

Rivi luo taulukon. Arvot järjestyksessä ovat 4, 8, 15 ja 16. Nimi §scores§ viittaa siihen taulukkoon.

§const passed = scores.filter((n) => n >= 10);§

§filter§ käy alkiot ja pitää alkion, kun [[callback]] palauttaa toden. Callback on funktio, jonka annat toiselle funktiolle. Se muistuttaa C++:n funktio-osoitinta, mutta se voi sulkea ympäröiviä muuttujia sisäänsä. Nuolifunktio kysyy, onko §n >= 10§. Pisteet 4 ja 8 epäonnistuvat. Pisteet 15 ja 16 läpäisevät. §passed§ on uusi taulukko, ensin 15 ja sitten 16. §scores§ on yhä alkuperäiset neljä lukua.

§const doubled = scores.map((n) => n * 2);§

§map§ käy jokaisen alkion ja rakentaa uuden taulukon muunnetuista arvoista. Jokainen piste kerrotaan kahdella, joten tulos on 8, 16, 30, 32. Map tuottaa yhden tuloksen jokaista syötettä kohti, joten pituus on 4. Lähdettä ei muuteta.

§console.log(scores.length);§

Tämä tulostaa 4. Filter ja map palauttivat uudet taulukot. Ne eivät kutsuneet pushia eivätkä sijoittaneet §scores§-taulukkoon. §console.log(passed)§ näyttää 15 ja 16. §console.log(doubled)§ näyttää 8, 16, 30 ja 32. Sovita tulosteet neljään lähdelukuun käsin.

### Miten push eroaisi

§scores.push(23)§ muuttaa taulukkoa. Sama taulukko päättyisi lukuun 23 ja pituus olisi 5. **Push muuttaa sitä taulukkoa joka jo on.** Map, filter ja reduce antavat uuden arvon. Näyte käyttää tätä jälkimmäistä joukkoa, jotta pituus pysyy neljänä.

## Säännöt jotka menevät helposti väärin

- Ensimmäinen indeksi on 0, joten viimeinen on §length - 1§, ei §length§.
- §length§ on ominaisuus. §scores.length()§ on väärin, koska luku ei ole funktio.
- §push§ **muuttaa** taulukkoa. §map§, §filter§ ja §reduce§ palauttavat uusia arvoja eivätkä koske alkuperäiseen.
- Älä muuta lähdettä mapin tai filterin callbackissa. Älä työnnä pushilla taulukkoon jota juuri käyt läpi.
- §filter§ pitää alkiot, joiden funktio palauttaa toden. Muut paluuarvot tulkitaan epätosiksi, myös 0.
- §map§ muuntaa jokaisen alkion. Se ei poista alkioita. Jos tarvitset sekä testin että muutoksen, suodata ensin ja muunna sitten.
- §reduce§ taittaa listan yhdeksi tulokseksi. Callback saa kerääjän ja nykyisen alkion, ja annat alkuarvon, summalle usein 0.
- Kaksi muuttujaa voi nimetä saman taulukon. Sijoitus kopioi viittauksen, ei alkioita.
- Callback voi käyttää ulomman funktion muuttujaa. Muistettu sidonta on [[closure]].

>> Push muuttaa taulukon paikallaan. Map, filter ja reduce jättävät sen ja antavat jotain uutta.

Summa näyttää tältä: §scores.reduce((sum, n) => sum + n, 0)§. Kävely alkaa nollasta, lisää 4, 8, 15 ja 16, ja päätyy lukuun 43. Alkuperäinen lista on yhä neljä pistettä. Jos unohdat alkuarvon 0, reduce ottaa ensimmäisen alkion aluksi. Se sattuu toimimaan puhtaassa summassa kun lista ei ole tyhjä, ja epäonnistuu kun lista voi olla tyhjä.

Luku 8 ja merkkijono "8" eivät ole sama asia. Vertailu voi pakottaa tekstin luvuksi ja yllättää. Pidä listassa yhtä arvolajia, ellet tarkoituksella sekoita.

## Toinen laskettu esimerkki

Kolme syöttökiskoa ilmoittaa jännitteen U arvoina 12 V, 5 V ja 3,3 V. Pidä kiskot jotka ovat alle 10 V, ja laske näiden jännitteiden summa.

§const voltages = [12, 5, 3.3];§

§const low = voltages.filter((u) => u < 10);§

§const sum = low.reduce((total, u) => total + u, 0);§

§console.log(low);§

§console.log(sum);§

§console.log(voltages.length);§

Callback saa 12, joka ei ole alle 10, joten 12 putoaa. Se pitää 5 ja 3.3. §low§ on siis 5 ja sen jälkeen 3.3. Reduce alkaa nollasta, lisää 5, lisää 3.3 ja päätyy lukuun 8.3. Yksikkö on voltti, V, ja suure jonka lisäsit on jännite U, joten summa on 8,3 V. Se ei ole virta eikä resistanssi. §voltages.length§ pysyy kolmena.

Ilman konetta 5 + 3,3 = 8,3. Jos konsoli tulostaa 20.3, suodatin piti myös luvun 12 ja testi on väärin. Jos se tulostaa 8, arvo 3.3 katkaistiin kokonaisluvuksi. Nämä lukemat ovat tavallisia JavaScriptin lukuja, joten voltin murto-osa on sallittu. Älä pakota niitä int-tyypin läpi vain siksi, että 12 ja 5 ovat tasalukuja.

Myöhempi näyttö voi kaksinkertaistaa jokaisen matalan jännitteen: §const shown = low.map((u) => u * 2)§ antaa 10 ja 6.6. Lähde lukee yhä 12, 5, 3.3. Jos työnnät §voltages§-taulukkoon mapin sisältä, pituus muuttuu kesken kävelyn ja alkioita jää väliin tai toistuu. Älä muunna mutatoimalla mapin aikana.

## Miten tarkistat sen

Tulosta alkuperäinen pituus, suodatettu lista ja taitettu luku. Vertaa jokaista lukua käsin laskettuun. Pisteissä jokaisen §passed§-arvon pitää olla vähintään 10, ja §doubled§ sisältää jokaisen alkuperäisen pisteen kaksinkertaisena samassa järjestyksessä. Kiskoilla luvun 12 pitää puuttua listasta §low§ ja summan pitää olla 8.3.

Muuta yhtä syötettä tahallaan. Vaihda 15 luvuksi 9 ja aja uudelleen. Läpäisseiden pitäisi sisältää vain 16, ja §scores§-pituuden pitäisi pysyä neljänä. Jos pituus muuttuu, jokin rivi kutsui pushia tai popia tai kirjoitti indeksiin. Se on muutos, jota tämän näytteen ei pitänyt tehdä.

§typeof sum§ on oltava §"number"§. Jos näet §"string"§, liitit tekstiä etkä laskenut jännitteitä yhteen. Konsoliajuri tulostaa sen mitä kirjaat, järjestyksessä. Se ei ole selainsivu, eikä ole dokumenttia jota kysellä. Kun callback on epäselvä, kutsu funktiota itse luvuilla 4 ja 15 ja lue palautettu totuusarvo ennen kuin laitat sen takaisin filteriin.

## Mitä tämä ei ole

JavaScriptin taulukko ei ole kiinteä §int a[4]§ eikä tyypitetty vektori. Moottori ei hylkää merkkijonoa jännitteiden joukossa. Se ei ole joukko: kaksoiskappaleet sallitaan ja järjestyksellä on väliä. Se ei ole kuvaus nimistä arvoihin. Nimetyt kentät kuuluvat olioille.

Filter ei muuta lähdettä, eikä se heitä poikkeusta kun mikään ei täsmää. Saat tyhjän taulukon. Reduce tyhjälle taulukolle palauttaa antamasi alkuarvon. Map ei suodata. Jos callback unohtaa palauttaa arvon, uusi paikka sisältää *undefined* eikä pituus kutistu.

Nämä metodit eivät korvaa sen silmukan ymmärtämistä, jonka ne kätkevät. Jos et osaa sanoa mitä callback palauttaa luvuille 4 ja 15, kirjoita §for§-silmukka kunnes osaat. Metodi on tuo silmukka plus uusi tulos, ja sääntö on että lähde pysyy paikallaan ellet kutsu muuttavaa metodia kuten push.

### Tarkistus paperilla

Kirjoita neljä pistettä paperille ennen kuin luotat konsoliin. Ympyröi ne jotka ovat vähintään 10. Ympyrään jäävät vain 15 ja 16. Kaksinkertaista jokainen neljästä pisteestä ja lue 8, 16, 30 ja 32. Laske matalat jännitteet 5 ja 3,3 yhteen ja lue 8,3 V. Yksikkö pysyy voltteina, koska lisäsit jännitettä U etkä sekoittanut ohmeja ja voltteja. Jos paperi ja konsoli eroavat, callbackin vertailu on ensimmäinen paikka katsoa. Yksi väärä vertailu pitää luvun 12 matalassa listassa ja summaksi tulee 20,3. Samalla näet muutosbugin: jos paperilla on yhä neljä alkuperäistä pistettä mutta konsolin pituus ei ole 4, jokin kutsu käytti pushia.
`,
    en: `## What this is vs C++

A JavaScript array is an ordered list that can grow while the program runs. A C++ array such as §int a[4]§ has a fixed length and every slot is an int. A §std::vector<int>§ can grow, but the compiler still enforces one element type. A JavaScript array is looser. Indexes start at 0, §length§ changes when you add or remove items, and the same list may hold numbers or strings because each value carries its own type. That freedom is useful in a console runner and risky if a later step expected only numbers.

You write the list with square brackets. §const scores = [4, 8, 15, 16];§ stores four numbers. §scores[0]§ is 4 and §scores[3]§ is 16. Reading a missing index yields *undefined*. It does not throw. §scores.length§ is 4. Length is a property, not a function, so there are no parentheses.

§const§ on the name stops you from pointing that name at a different array. It does not freeze the slots. Anyone who holds the reference can read every element and can call a method that changes them. There is no private section and no template argument.

## The sample line by line

The sample builds two new lists from four scores and leaves the original length alone.

§const scores = [4, 8, 15, 16];§

This creates the array. The values in order are 4, 8, 15, and 16. The name §scores§ refers to that array.

§const passed = scores.filter((n) => n >= 10);§

§filter§ walks each element and keeps it when the [[callback]] returns true. A callback is a function you pass into another function, similar to a function pointer in C++, except it can close over nearby variables. The arrow function asks whether §n >= 10§. The scores 4 and 8 fail. The scores 15 and 16 pass. §passed§ is a new array, 15 then 16. §scores§ is still the original four numbers.

§const doubled = scores.map((n) => n * 2);§

§map§ walks each element and builds a new array of transformed values. Each score is multiplied by 2, so the result is 8, 16, 30, 32. Map keeps one output per input, so this list still has length 4. The source is not modified.

§console.log(scores.length);§

This prints 4. Filter and map returned new arrays. They did not push or assign into §scores§. §console.log(passed)§ shows 15 and 16. §console.log(doubled)§ shows 8, 16, 30, and 32. Match those prints to the four source numbers by hand.

### Where push would differ

§scores.push(23)§ mutates. The same array would end with 23 and the length would become 5. **Push changes the array you already have.** Map, filter, and reduce hand you a new value. The sample uses that second family so the length stays 4.

## Rules that are easy to get wrong

- The first index is 0, so the last index is §length - 1§, not §length§.
- §length§ is a property. §scores.length()§ is wrong because a number is not a function.
- §push§ **mutates**. §map§, §filter§, and §reduce§ return new values and do not change the original.
- Do not mutate the source inside a map or filter callback. Do not push into the array you are walking.
- §filter§ keeps items where the function returns true. Other returned values count as false, including 0.
- §map§ transforms each item. It does not drop items. Filter first, then map, when you need both a test and a change.
- §reduce§ folds the list into one result. The callback receives the accumulator and the current item, and you pass a starting value, often 0 for a sum.
- Two variables can name one array. Assigning the array copies the reference, not the elements.
- A callback can use a variable from the outer function. That remembered binding is a [[closure]].

>> Push changes the array in place. Map, filter, and reduce leave it alone and give you something new.

A sum looks like §scores.reduce((sum, n) => sum + n, 0)§. The walk starts at 0, then adds 4, 8, 15, and 16, and finishes at 43. The original list is still four scores. If you forget the starting 0, reduce uses the first element as the start. That happens to work for a pure sum of a non-empty list and fails when the list might be empty.

The number 8 and the string "8" are not the same. A comparison may coerce text and surprise you. Keep one kind of value in the list unless you mean to mix them.

## A second worked example

Three supply rails report the voltage U as 12 V, 5 V, and 3.3 V. Keep the rails under 10 V and add those voltages.

§const voltages = [12, 5, 3.3];§

§const low = voltages.filter((u) => u < 10);§

§const sum = low.reduce((total, u) => total + u, 0);§

§console.log(low);§

§console.log(sum);§

§console.log(voltages.length);§

The callback receives 12, which is not under 10, so 12 is dropped. It keeps 5 and it keeps 3.3. §low§ is 5 then 3.3. Reduce starts at 0, adds 5, adds 3.3, and finishes at 8.3. The unit is the volt, V, and the quantity you added is voltage U, so the sum is 8.3 V. It is not a current and not a resistance. §voltages.length§ stays 3.

Away from the keyboard, 5 + 3.3 = 8.3. If the console prints 20.3, the filter kept 12 and the test is wrong. If it prints 8, the value 3.3 was cut to an int. These readings are ordinary JavaScript numbers, so the fractional volt is allowed. Do not force them through an int type only because 12 and 5 are whole.

A later display might double each low voltage: §const shown = low.map((u) => u * 2)§ yields 10 and 6.6. The source still reads 12, 5, 3.3. Pushing into §voltages§ from inside map would change the length during the walk and skip or repeat elements. Do not mutate during map.

## How you check it

Print the original length, the filtered list, and the folded number. Compare each figure with a hand calculation. For the scores, every value in §passed§ must be greater than or equal to 10, and §doubled§ must contain twice each original score in the same order. For the rails, 12 must be absent from §low§ and the sum must be 8.3.

Change one input on purpose. Replace 15 with 9 and run again. Passed should contain only 16, and the length of §scores§ should stay 4. If the length changes, some line called push, pop, or wrote an index. That is a mutation this sample was not supposed to do.

§typeof sum§ should be §"number"§. If you see §"string"§, you glued text together instead of adding voltages. The console runner prints what you log, in order. It is not a browser page, and there is no document to query. When a callback is unclear, call that function yourself with 4 and with 15 and read the returned boolean before you put it back inside filter.

## What this is not

A JavaScript array is not a fixed §int a[4]§ and not a typed vector. The engine will not reject a string among voltages. It is not a set: duplicates are allowed and order matters. It is not a map from names to values. Named fields belong to objects.

Filter does not modify the source, and it does not throw when nothing matches. You get an empty array. Reduce on that empty array returns the start value you passed. Map does not filter. If the callback forgets to return, the new slot holds *undefined* and the length does not shrink.

These methods are not a substitute for knowing the loop they hide. If you cannot state what the callback returns for 4 and for 15, write a §for§ loop until you can. The method is that loop plus a new result, with the rule that the source stays put unless you call a mutating method such as push.
`,
  },
  objects: {
    fi: `## Mitä tämä on verrattuna C++:aan

JavaScriptin olio on kokoelma nimettyjä kenttiä. Lähin C++-ajatus on struct, jonka jäsenet ovat julkisia. Se ei ole luokka, jossa on yksityinen osa, kääntäjän tarkistamat konstruktorit tai metodit joita vain ystävät kutsuvat. Kenttälistaa ei esitellä otsikossa ennen ajoa. Arvo luodaan aaltosulkeilla, ja kirjoittamistasi avaimista tulee kenttiä.

Avaimet ovat merkkijonoja. Kun kirjoitat §name: "Aino"§, avain on merkkijono name ja arvo on merkkijono Aino. Luvut, totuusarvot, taulukot ja toiset oliot voivat olla muissa kentissä. Pistenotaatio §student.name§ on tavallinen luku. Hakasulkeet §student["credits"]§ tekevät saman haun, ja sitä tarvitaan kun avain on muuttujassa tai sisältää merkin jota piste ei hyväksy.

Puuttuva kenttä on *undefined*. Se ei ole poikkeus. C++ kieltäytyisi kääntämästä jäsenen käyttöä jota ei ole esitelty. JavaScript odottaa ajoon asti ja antaa sitten *undefined*, mikä tarkoittaa että oliolla ei ole sellaista kenttää. Testaa sitä ennen kuin käsittelet tulosta tekstinä tai lukuna.

Sijoitus kopioi viittauksen, ei oliota. Rivin §const other = student§ jälkeen molemmat nimet osoittavat yhteen olioon. Opintopisteiden muuttaminen yhden nimen kautta näkyy toisessa. §const student§ ei jäädytä kenttiä. Se estää vain sijoittamasta uutta oliota siihen yhteen nimeen.

## Näyte rivi riviltä

§const student = { name: "Aino", credits: 55 };§

Rivi luo olion jossa on kaksi kenttää ja sitoo nimen §student§ siihen. Kenttä name sisältää merkkijonon Aino. Kenttä credits sisältää luvun 55. Muuta ei ole tallennettu. Piilossa ei odota sähköpostikenttää.

§student.credits = student.credits + 5;§

Oikea puoli lukee nykyiset pisteet 55 ja lisää 5. Vasen puoli kirjoittaa 60 samaan olioon. Tämä on kentän sijoitus, ja se muuttaa oliota. Nimi §student§ viittaa yhä samaan olioon. Vain sisällä oleva luku muuttui. **Const ei jäädyttänyt kenttiä.**

§console.log(student.name);§

Pistenotaatio lukee avaimen name ja tulostaa Aino.

§console.log(student["credits"]);§

Hakasulkeet hakevat avaimen credits ja tulostavat 60, lisäyksen jälkeisen arvon, eivät alkuperäistä 55. Piste ja hakasulkeet ovat yhtä mieltä kun avain on tavallinen tunniste.

§console.log(student.email);§

Sähköpostikenttää ei ole. Luku tuottaa *undefined*, ja konsoli tulostaa sen. Rivi ei heitä poikkeusta. Myöhempi rivi joka kutsuisi metodia sillä tuloksella epäonnistuisi, koska *undefined* ei sisällä metodeja. Näyte päättyy tulosteeseen, ja se on todiste.

### Sama olio, kaksi nimeä

Jos toinen rivi sanoisi §const alias = student§ ja sitten §alias.credits = 10§, seuraava §student.credits§ näyttäisi myös 10. Kenttiä ei kopioitu. Viittaus kopioitiin. Tämä on sama jakaminen kuin C++:n oliolla kahden osoittimen kautta, ei sama kuin structin kopiointi arvolla.

## Säännöt jotka menevät helposti väärin

- Avaimet ovat merkkijonoja, vaikka lähde kirjoittaisi ne ilman lainausmerkkejä. Avain §credits§ on merkkijono credits.
- Pistenotaatio vaatii laillisen tunnisteen. Hakasulkeet hyväksyvät minkä tahansa merkkijonoavaimen.
- Puuttuva kenttä on *undefined*, ei poikkeus eikä null, ellet itse tallentanut nullia.
- §const§ estää nimen uudelleensidonnan. Se ei estä riviä §student.credits = 60§.
- Olion sijoitus kopioi viittauksen. Kaksi muuttujaa voi nähdä yhdet kentät.
- Hajautuskopio kuten §const next = { ...student, credits: 60 }§ rakentaa uuden olion. Se on matala kopio: sisäkkäiset oliot ja taulukot jaetaan yhä.
- Kentän §next.credits§ muuttaminen ei muuta §student.credits§, koska kentät ovat eri olioissa hajautuksen jälkeen.
- Jos kenttä sisältää taulukon, ulomman olion hajautus jakaa yhä sen taulukon. Taulukon muuttaminen näkyy molemmista olioista.
- Kenttien järjestys on lisäysjärjestys nykyaikaisessa JavaScriptissä. Älä nojaa järjestykseen. Hae avaimella.
- Kahden olion vertailu §===§ kysyy, ovatko ne sama viittaus, eivät täsmäävätkö kentät.

>> Hajautus rakentaa matalan kopion. Se ei jäädytä vanhaa oliota eikä syväkopioi sisäkkäistä taulukkoa.

Kentän poisto §delete student.email§ poistaa avaimen. Sen jälkeinen luku on taas *undefined*. Pienissä konsoliohjelmissa deleteä tarvitaan harvoin. Rakenna mieluummin uusi olio niistä kentistä jotka haluat pitää.

Älä sekoita puuttuvaa kenttää kenttään joka sisältää tyhjän merkkijonon. Tyhjä teksti on oikea arvo. *Undefined* tarkoittaa että avain puuttuu. Jos tulostat molemmat, ne näyttävät erilaisilta, ja *undefined* luvuksi muutettuna on NaN eikä 0.

## Toinen laskettu esimerkki

Laboratorion lukema voi olla yksi olio kolmen irtomuuttujan sijaan.

§const reading = { name: "Piiri A", voltage: 12, resistance: 220 };§

Nimi on merkkijono Piiri A. Kenttä voltage tallentaa jännitteen U arvona 12, ja mielessäsi oleva yksikkö on voltti, V. Kenttä resistance tallentaa 220, ohmeina. Olio ei tallenna yksikön tekstiä ellet lisää sille kenttää. Pidät yksikön luvun tulkinnassa.

§console.log(reading.name);§

§console.log(reading.voltage);§

§const updated = { ...reading, voltage: 5 };§

§console.log(updated.voltage);§

§console.log(reading.voltage);§

Ensimmäinen tuloste on Piiri A. Toinen on 12. Hajautus kopioi kentät uuteen olioon ja asettaa jännitteen luvuksi 5 vain siinä uudessa oliossa. §updated.voltage§ on 5. §reading.voltage§ pysyy 12. Tallensit toisen tilannekuvan etkä korvannut ensimmäistä mittausta.

Virtaa ei ole vielä tallennettu. Ohmin laista I = U / R, joten alkuperäisestä lukemasta laskettu virta on 12 / 220 ampeeria. Laske se paikalliseen muuttujaan kun tarvitset sitä. Älä työnnä virtaa takaisin olioon §reading§ ellet nimenomaan muuta sitä tietuetta. Matala kopio ei jaa tässä mitään, koska jokainen kenttä on merkkijono tai luku, ja ne kopioituvat arvona.

Jos lisäät §const alias = reading§ ja asetat sitten §alias.resistance = 100§, myös §reading.resistance§ muuttuu luvuksi 100. Se on taas viittaussääntö. Käytä hajautusta kun seuraavan askeleen pitää jättää aiempi lukema ennalleen.

## Miten tarkistat sen

Aja näyte ja odota kolmea riviä: Aino, sitten 60, sitten undefined. Jos näet 55, lisäys ei ajanut tai tulostit liian aikaisin tehdyn kopion. Jos kolmas rivi heittää, käsittelit puuttuvaa sähköpostia oliona. Jos näet null, jokin rivi sijoitti nullin, ja se on eri merkki kuin puuttuva avain.

Lukemassa tulosta molemmat jännitteet hajautuksen jälkeen. Haluat 5 uudesta oliosta ja 12 alkuperäisestä. Jos molemmat näyttävät 5, sijoitit kentän alkuperäiseen etkä hajauttanut. Jos molemmat näyttävät 12, uuden olion korvaus ei käyttänyt avainta voltage.

Tarkista jakaminen tahallaan. Sido toinen nimi, muuta opintopisteitä sen kautta ja lue ensimmäinen nimi. Luku liikkuu molemmissa, ja se vahvistaa yhden olion. Tee sitten hajautuskopio, muuta kopiota ja varmista että alkuperäinen pysyy. Konsoliajuri näyttää tulosteet järjestyksessä. Se ei piirrä lomaketta eikä säilytä oliota selainsivulla ajon jälkeen.

§typeof student§ on §"object"§. §typeof student.email§ on §"undefined"§. Nämä kaksi vastausta kertovat, että säiliö on olemassa ja kenttä ei ole. Kirjaa ne kun tuloste näyttää tyhjältä etkä ole varma kummasta tapauksesta on kyse.

## Mitä tämä ei ole

Olio ei ole C++:n luokka. Ei ole näkyvyysmäärettä, ei kääntäjän tarkistamaa konstruktorin allekirjoitusta eikä purkajaa. Se ei ole kiinteä struct-asettelu otsikossa. Kentän lisääminen myöhemmin on normaalia. Se ei ole taulukko: sisään mennään avaimella, ei numeerisella indeksillä, vaikka taulukko sattuu olemaan olio jolla on indeksiavaimia. Älä käy opiskelijaa numeerisella indeksillä ja odota nimeä ja pisteitä.

Hajautus ei ole syvä klooni. Sisäkkäiset oliot pysyvät jaettuina. JSON, seuraava luku, on yksi tapa saada täysin erillinen kopio pelkästä datasta, koska se muuttaa arvon tekstiksi ja takaisin. Tässä kirjoittamasi hajautus kopioi vain päällimmäisen tason.

Olio ei ole turvassa vain siksi, että muuttuja on const. Const suojaa sidontaa. Kentät pysyvät kirjoitettavina. Jäädytys olisi erillinen askel, eikä tämä luku tarvitse sitä. Suosi uutta oliota kun muutoksen pitää näkyä uutena arvona.

### Vielä yksi tarkistus lukemasta

Laske Piiri A:n virta käsin ennen kuin luotat tulosteeseen. U on 12 V ja resistanssi on 220 ohmia, joten I = 12 / 220. Jos ohjelma tulostaa 220 / 12, jaoit väärin päin. Jos se tulostaa 12, unohdit jakaa. Pidä suureiden nimet näkyvissä kommenteissa mielessäsi: jännite U, resistanssi R, virta I. Olion kentän nimi voltage ei itsessään todista yksikköä, siksi toistat yksikön V kun selität luvun ihmiselle.
`,
    en: `## What this is vs C++

A JavaScript object is a collection of named fields. The closest C++ idea is a struct whose members are all public. It is not a class with a private section, constructors that the compiler checks, or methods that only friends can call. You do not declare the field list in a header before you run. You create the value with braces, and the keys you write become the fields.

Keys are strings. When you write §name: "Aino"§, the key is the string name and the value is the string Aino. Numbers, booleans, arrays, and further objects may sit in other fields. Dot notation §student.name§ is the usual read. Bracket notation §student["credits"]§ does the same lookup and is the form you need when the key is stored in a variable or contains a character dot notation rejects.

A missing field is *undefined*. It is not an exception. C++ would refuse to compile a use of a member you never declared. JavaScript waits until run time and then hands you *undefined*, which means this object has no such field. You test for that before you treat the result as text or as a number.

Assignment copies the reference, not the object. After §const other = student§, both names point at one object. Changing credits through one name is visible through the other. §const student§ does not freeze the fields. It only stops you from assigning a new object to that one name.

## The sample line by line

§const student = { name: "Aino", credits: 55 };§

This creates an object with two fields and binds the name §student§ to it. The field name holds the string Aino. The field credits holds the number 55. Nothing else is stored. There is no hidden email field waiting to be filled.

§student.credits = student.credits + 5;§

The right side reads the current credits, 55, and adds 5. The left side writes 60 back into the same object. This is field assignment, and it mutates. The name §student§ still refers to the same object. Only the number inside it changed. **Const did not freeze the fields.**

§console.log(student.name);§

Dot notation reads the key name and prints Aino.

§console.log(student["credits"]);§

Brackets look up the key credits and print 60, the value after the addition, not the original 55. Dot and brackets agree when the key is a plain identifier.

§console.log(student.email);§

There is no email field. The read produces *undefined*, and the console prints that. The line does not throw. A later line that calls a method on that result would fail, because *undefined* has no methods. The sample stops at the print, which is the evidence.

### Same object, two names

If a second line said §const alias = student§ and then §alias.credits = 10§, a following read of §student.credits§ would also show 10. You did not copy the fields. You copied the reference. This is the same sharing rule as a C++ object accessed through two pointers, not the same rule as copying a struct by value.

## Rules that are easy to get wrong

- Keys are strings, even when the source writes them without quotes. §credits§ as a key is the string credits.
- Dot notation needs a legal identifier. Brackets accept any string key.
- A missing field is *undefined*, not an exception and not null, unless you stored null yourself.
- §const§ blocks rebinding the name. It does not block §student.credits = 60§.
- Assignment of an object copies the reference. Two variables can see one set of fields.
- A spread copy such as §const next = { ...student, credits: 60 }§ builds a new object. It is a shallow copy: nested objects and arrays inside are still shared.
- Changing §next.credits§ does not change §student.credits§, because those fields live in different objects after the spread.
- If a field holds an array, copying the outer object with spread still shares that array. Mutating the array is visible from both objects.
- Field order is insertion order in modern JavaScript. Do not rely on order for correctness. Look up by key.
- Comparing two objects with §===§ asks whether they are the same reference, not whether the fields match.

>> A spread builds a shallow copy. It does not freeze the old object, and it does not deep-copy a nested array.

## A second worked example

A lab reading can be one object instead of three loose variables.

§const reading = { name: "Piiri A", voltage: 12, resistance: 220 };§

The name is the string Piiri A. The voltage field stores U as 12, and the unit you have in mind is the volt, V. The resistance field stores 220, in ohms. The object itself does not store the unit text unless you add a field for it. You keep the unit in your reading of the number.

§console.log(reading.name);§

§console.log(reading.voltage);§

§const updated = { ...reading, voltage: 5 };§

§console.log(updated.voltage);§

§console.log(reading.voltage);§

The first print is Piiri A. The second is 12. The spread copies the fields into a new object and then sets voltage to 5 on that new object only. §updated.voltage§ is 5. §reading.voltage§ stays 12. You recorded a second snapshot instead of overwriting the first measurement.

Current is not stored yet. From Ohm's law, I = U / R, so a current computed from the original reading is 12 / 220 amperes. Compute it into a local variable when you need it. Do not stuff the current back into §reading§ unless the task is to mutate that record. A shallow copy shares nothing here because every field is a string or a number, which are copied by value.

If you add §const alias = reading§ and then set §alias.resistance = 100§, §reading.resistance§ becomes 100 as well. That is the reference rule again. Use spread when the next step must leave the earlier reading intact.

## How you check it

Run the sample and expect three lines: Aino, then 60, then undefined. If you see 55, the addition did not run or you printed a copy made too early. If the third line throws, you treated the missing email as an object. If you see null, some line assigned null, which is a different marker from a missing key.

For the reading, print both voltages after the spread. You want 5 from the new object and 12 from the original. If both show 5, you assigned the field on the original instead of spreading. If both show 12, the override in the new object did not use the key voltage.

Check sharing on purpose. Bind a second name, change credits through it, and read the first name. The number moves in both, and that confirms one object. Then make a spread copy, change the copy, and confirm the original stays put. The console runner shows those prints in order. It does not draw a form, and it does not keep the object in a browser page after the run.

## What this is not

An object is not a C++ class. There is no access specifier, no constructor signature the compiler checks, and no destructor. It is not a fixed struct layout in a header. Adding a field later is normal. It is not an array: the way in is a key, not a numeric index, though an array happens to be an object with index keys too. Do not loop a student with a numeric index and expect name and credits to appear.

A spread is not a deep clone. Nested objects stay shared. JSON, in the next chapter, is one way to get a fully separate copy of plain data, because it turns the value into text and back. The spread you write here only copies the top level.

An object is not safe just because the variable is const. Const protects the binding. The fields stay writable. Freezing would be a separate step, and this chapter does not need it. Prefer a new object when a change should be visible as a new value.
`,
  },
  json: {
    fi: `## Mitä tämä on verrattuna C++:aan

JSON on datan tekstimuoto. Se ei ole elävä olio. Tässä luvussa riittää yksinkertaisempi fakta: §JSON.stringify§ muuttaa arvon tekstiksi, ja §JSON.parse§ muuttaa tekstin takaisin arvoksi. Niiden kutsujen välissä sinulla on merkkejä, ei kenttiä joita voisit kasvattaa yhdellä.

Vertaa sitä C++:n structin kirjoittamiseen tiedostoon tekstinä. Muistissa structilla on tyypitetyt jäsenet. Tiedostossa on merkkejä, numeroita ja lainausmerkkejä. Kun luet tiedoston, merkit pitää jäsentää tai kädessäsi on yhä merkkijono. JavaScript piirtää saman rajan. Olio §student§ ja siitä tuotettu merkkijono ovat eri arvoja. Konsoliajuri tulostaa merkkijonon jotta näet merkit. Se ei lähetä niitä minnekään itsestään.

JSON sallii olioita, taulukoita, merkkijonoja, lukuja, true, false ja null. Merkkijonot käyttävät vain kaksoislainausmerkkejä. Tekstissä ei saa olla kommentteja, pilkkua viimeisen alkion jälkeen, funktioita eikä arvoa *undefined*. Päivämäärällä ei ole omaa JSON-tyyppiä. Jos teet Date-arvosta tekstin, saat merkkijonon, ja parse palauttaa sen merkkijonon, ei elävää Datea. Tavalliset luvut pysyvät lukuina, ja näyte nojaa siihen.

## Näyte rivi riviltä

§const student = { name: "Aino", credits: 55 };§

Tämä on tavallinen olio. Nimi on merkkijono Aino ja credits on luku 55. Mitään ei ole vielä muunnettu.

§const text = JSON.stringify(student);§

§stringify§ käy kentät ja rakentaa yhden merkkijonon. Tulos on merkit {"name":"Aino","credits":55}. Muoto ei vaadi välilyöntejä tässä tuloksessa. Molemmat avaimet ovat kaksoislainausmerkeissä. Luku 55 näkyy ilman lainausmerkkejä, niin JSON kirjoittaa luvun. Arvon §text§ tyyppi on string. Et voi lukea §text.credits§ ja odottaa 55, koska merkkijonolla ei ole credits-kenttää.

§const again = JSON.parse(text);§

§parse§ lukee merkit ja rakentaa uuden olion. §again§ ei ole sama viittaus kuin §student§. Se on uusi olio, jossa on sama pelkkä data. §again.name§ on Aino. §again.credits§ on luku 55, ei merkkijono "55", koska JSON-luvut pysyvät lukuina kierroksen yli.

§console.log(text);§

Tämä tulostaa {"name":"Aino","credits":55}. Katsot tekstiä. Lainausmerkit nimen ja Ainon ympärillä kuuluvat siihen tekstiin.

§console.log(again.credits);§

Tämä tulostaa 55. Toinen rivi on luku, joka on luettu uudesta oliosta. Jos olet huolimaton ja jäsenät merkkijonon "55" sellaisenaan, tai unohdat jäsentää ja pidät koko oliotekstin, sekoitat luvun ja tekstin. Tässä näytteessä kenttä palaa lukuna, kuten muoto lupasi.

### Mitä kaksi riviä todistavat

Ensimmäinen tulostettu rivi sisältää lainausmerkit ja aaltosulkeet. Toinen rivi on pelkkä 55. Se pari on koko näyttö: teksti sisään, arvo ulos, ja credits säilytti numeerisen tyypin.

## Säännöt jotka menevät helposti väärin

- JSON-teksti ei ole elävä olio. Et voi lisätä viittä pisteisiin ennen kuin jäsentät.
- JSON-merkkijonot käyttävät kaksoislainausmerkkejä. Yksinkertaisin lainausmerkein kirjoitettu pätkä ei ole kelvollista JSONia.
- Ei kommentteja eikä pilkkua viimeisenä. Sellainen pilkku on laillinen JavaScript-oliossa ja laiton JSONissa.
- Funktiot katoavat tai tulevat hylätyiksi. Älä laita metodia arvoon jonka aiot muuntaa tekstiksi ja odota sen palaavan.
- *Undefined* ei ole JSON-arvo. Kenttä jonka arvo on *undefined* katoaa oliomuodosta. Taulukon paikasta voi tulla null. Älä tallenna *undefined* ja toivo että se säilyy.
- §parse§ heittää huonosta tekstistä. Puuttuva sulje, ylimääräinen pilkku tai paljas sana on epäonnistuminen, ei puolittainen olio.
- Luvun §stringify§ tuottaa tekstiä. Luku 55 ja merkkijono "55" eroavat. Kun jäsentät JSON-luvun, sinulla on taas luku.
- Päivämäärät muuttuvat merkkijonoiksi. Jos kentän pitää myöhemmin olla Date, muunnat merkkijonon itse parsen jälkeen.
- Kaksi parsea samasta tekstistä tuottaa kaksi oliota. Niiden §===§ on epätosi vaikka kentät täsmäävät.
- Avaimet ovat tekstissä aina merkkijonoja. Luku avaimena kirjoitetaan merkkijonoavaimeksi.

>> Parse heittää kun teksti on rikki. Stringify ei tarkista, että myöhempi lukija ymmärtää kenttien nimet.

Käytännön tyyppitarkistus näytteen jälkeen on §typeof again.credits§, joka on §"number"§, ja §typeof text§, joka on §"string"§. Jos molemmat ovat merkkijonoja, et jäsentänyt, tai muunstit tekstiksi kahdesti ja jäsenit kerran liian vähän.

## Toinen laskettu esimerkki

Mittaus voi kulkea tekstinä, koska myöhempi askel tai toinen ohjelma ei voi vastaanottaa elävää oliota.

§const measurement = { name: "Piiri A", voltage: 12, resistance: 220 };§

§const packet = JSON.stringify(measurement);§

§console.log(packet);§

Kenttä voltage sisältää jännitteen U lukuna 12, ja yksikkö on voltti V kun luet sen. Resistanssi on 220. §packet§ on teksti jonka voisit tallentaa tai lähettää myöhemmin. Verkko ei siirrä elävää oliota. Se siirtää tavuja, ja tämä merkkijono on niiden tavujen kuvaus. Jäsennys toisella puolella rakentaa uuden olion. Uuden olion jännitteen muuttaminen ei muuta alkuperäistä §measurement§-oliota, eikä alkuperäisen muokkaus stringifyn jälkeen kirjoita §packet§-tekstiä uusiksi. Teksti on tilannekuva.

Syötä parselle rikki oleva merkkijono tahallaan.

§const broken = '{"voltage":12,}';§

§try {§

§JSON.parse(broken);§

§console.log("parsed");§

§} catch (error) {§

§console.log("bad json");§

§}§

Ylimääräinen pilkku tekee tekstistä laittoman. Parse heittää. Catch käynnistyy, ja tulostat bad json sen sijaan että teeskentelisit olion olevan olemassa. JavaScriptin merkkijono käyttää yksinkertaisia lainausmerkkejä, jotta sisällä oleva JSON saa pitää kaksoislainausmerkit. Ylimääräinen pilkku on yhä siinä tekstissä. Parse näkee merkit ja hylkää ne.

Tarkista hyvä paketti jäsentämällä se ja lukemalla jännite. Pitäisi tulla luku 12, siis 12 V, ei merkit 12 tekstinä. Jos kahden tällaisen jännitteen summa liittää merkkijonot yhteen eikä laske, toinen niistä on yhä merkkijono.

## Miten tarkistat sen

Aja näyte. Ensimmäisen rivin pitää olla {"name":"Aino","credits":55} ja toisen rivin 55. Kirjaa sitten §typeof again.credits§ ja odota number. Kirjaa §typeof text§ ja odota string. Jos credits tulostuu tavalla joka näyttää tekstiltä, muunstit kentän tekstiksi uudelleen tai jäsenit lainausmerkeissä olevan numerosarjan etkä JSON-lukua.

Riko teksti tahallaan kopiossa. Poista viimeinen aaltosulje ja jäsennä try-lohkossa. Sinun pitäisi päätyä catchiin, et nähdä opiskelijaa. Korjaa sulje ja jäsennä uudelleen. Kenttien pitäisi palata. Tämä on sama kuri kuin tiedoston jäsennyksen tarkistus C++:ssa: epäonnistumisen pitää näkyä, ja onnistumisen pitää paljastaa tyypitetyt kentät.

Mittauksessa jäsennä §packet§ uuteen nimeen ja tulosta jännite ja resistanssi. Odota 12 ja 220. Muuta §measurement.voltage§ luvuksi 5 stringifyn jälkeen ja tulosta jo rakentamasi paketti. Tekstin pitäisi yhä kuvata 12, koska stringify ehti valmistua. Konsoliajuri näyttää rivit ja pysähtyy. Se ei ole selainsivu, eikä teksti säily ellet kirjaa sitä.

## Mitä tämä ei ole

JSON ei ole oliomalli. Se ei voi sisältää funktioita eikä arvoa *undefined*. Se ei ole paikka piilottaa kommentteja tiedoston seuraavalle lukijalle. Se ei ole automaattisesti koko ohjelman tila: vain data jonka stringify osaa ilmaista säilyy. Date palaa tekstinä. Luokan ilmentymä palaa tavallisena oliona sen lueteltavista kentistä, ei ilmentymänä jolla on metodit.

Muoto ei ole verkkopyyntö. Stringify rakentaa tässä ajurissa vain merkkijonon. Mitään ei ladata palvelimelle. Mitään ei kirjoiteta levytiedostoon ellet myöhemmin itse tee niin. Vertaus structin kirjoittamiseen tekstinä koskee rajaa muistin ja merkkien välillä, ei kirjastoa joka avaa tiedostoja.

Parse ei ole korjaustyökalu. Se ei ohita ylimääräistä pilkkua eikä hyväksy yksinkertaisia lainausmerkkejä. Kun se heittää, otat epäonnistumisen kiinni tai annat ajon pysähtyä. Oletusten arvaaminen huonon tekstin jälkeen piilottaa rikkinäisen paketin. Tulosta viesti, korjaa teksti ja jäsennä vielä kerran.

### Yksikkö ei elä tekstissä itsestään

Paketti sisältää luvun 12, mutta yksikkö V ei tule mukana ellet lisää omaa kenttää. Kun luet jännitteen U takaisin, sano ääneen 12 V. Resistanssi 220 on ohmia vain koska sovitte niin. JSON säilyttää luvut ja merkkijonot, ei suureiden nimiä. Jos vaihdat kentät keskenään, parse on yhä tyytyväinen ja laskusi I = U / R menee väärin. Tarkista avaimet, älä vain sitä että parse ei heittänyt.
`,
    en: `## What this is vs C++

JSON is a text format for data. It is not a live object. The letters stand for a notation you can store, print, or send, but in this chapter the important fact is simpler: §JSON.stringify§ turns a value into text, and §JSON.parse§ turns that text back into a value. Between those two calls you have characters, not fields you can increment.

Compare that with writing a C++ struct to a file as text. The struct in memory has typed members. The file has characters such as digits and quotes. After you read the file you must parse those characters or you are still holding a string. JavaScript draws the same line. The object §student§ and the string produced from it are different values. The console runner prints the string so you can see the characters.

JSON allows objects, arrays, strings, numbers, true, false, and null. Strings use double quotes only. The text must not contain comments, trailing commas, functions, or *undefined*. A date does not have its own JSON type. If you stringify a Date, you get a string, and parse gives you that string back, not a live Date. Plain numbers stay numbers, which the sample relies on.

## The sample line by line

§const student = { name: "Aino", credits: 55 };§

This is an ordinary object. The name is the string Aino and credits is the number 55. Nothing has been converted yet.

§const text = JSON.stringify(student);§

§stringify§ walks the fields and builds one string. The result is the characters {"name":"Aino","credits":55}. There is no space required by the format in this result. Both keys are in double quotes. The number 55 appears without quotes, which is how JSON writes a number. The value §text§ has type string. You cannot read §text.credits§ and expect 55, because a string has no credits field.

§const again = JSON.parse(text);§

§parse§ reads the characters and builds a new object. §again§ is not the same reference as §student§. It is a fresh object with the same plain data. §again.name§ is Aino. §again.credits§ is the number 55, not the string "55", because JSON numbers stay numbers across the round trip.

§console.log(text);§

This prints {"name":"Aino","credits":55}. You are looking at text. The quotes around name and around Aino are part of that text.

§console.log(again.credits);§

This prints 55. The second line is a number read from the new object. If you are careless and parse the string "55" by itself, or you forget to parse and keep the whole object text, you will mix a number with text. In this sample the field comes back as a number, which is what the format promised.

### What the two lines prove

The first printed line contains quotes and braces. The second printed line is only 55. That pair is the whole demonstration: text in, value out, and the credits field kept its numeric type.

## Rules that are easy to get wrong

- JSON text is not a live object. You cannot add 5 to credits until you parse.
- Strings in JSON use double quotes. A single-quoted fragment is not valid JSON.
- No comments and no trailing commas. A trailing comma is legal in a JavaScript object and illegal in JSON.
- Functions are dropped or rejected. Do not put a method in a value you plan to stringify and expect it to come back.
- *undefined* is not a JSON value. A field whose value is *undefined* disappears from the object form. An array slot may become null. Do not store *undefined* and hope it survives.
- §parse§ throws on bad text. A missing brace, a trailing comma, or a bare word is a failure, not a partial object.
- §stringify§ of a number produces text. The number 55 and the string "55" are different. After you parse a JSON number you have a number again.
- Dates become strings. If the field must be a Date later, you convert that string yourself after parse.
- Two parses of the same text produce two objects. §===§ between them is false even when the fields match.
- Keys are always strings in the text. A number used as an object key is written as a string key.

>> Parse throws when the text is broken. Stringify does not check that a later reader will understand your field names.

A handy type check after the sample is §typeof again.credits§, which is §"number"§, beside §typeof text§, which is §"string"§. If both are strings, you never parsed, or you stringified twice and parsed once too few times.

## A second worked example

A measurement can travel as text because a later step, or another program, cannot receive the live object.

§const measurement = { name: "Piiri A", voltage: 12, resistance: 220 };§

§const packet = JSON.stringify(measurement);§

§console.log(packet);§

The voltage field holds U as the number 12, unit V when you read it. Resistance is 220. §packet§ is text you could store or send later. The network does not move a live object. It moves bytes, and this string is the description of those bytes. Parsing on the other side builds a new object. Changing that new object's voltage does not change the original §measurement§, and editing the original after stringify does not rewrite §packet§. The text is a snapshot.

Now feed parse a broken string on purpose.

§const broken = '{"voltage":12,}';§

§try {§

§JSON.parse(broken);§

§console.log("parsed");§

§} catch (error) {§

§console.log("bad json");§

§}§

The trailing comma makes the text illegal. Parse throws. The catch runs, and you print bad json instead of pretending the object exists. The JavaScript string uses single quotes so the JSON text inside can keep double quotes. The trailing comma is still inside that text. Parse sees those characters and rejects them.

Check the good packet by parsing it and reading voltage. You should get the number 12, which means 12 V, not the characters 12 left as text. If a sum of two such voltages concatenates instead of adding, one of them is still a string.

## How you check it

Run the sample. The first line must be {"name":"Aino","credits":55} and the second line must be 55. Then log §typeof again.credits§ and expect number. Log §typeof text§ and expect string. If credits prints with quotes in a way that shows it is text, you stringified the field again or you parsed a quoted digit string rather than a JSON number.

Break the text on purpose in a copy. Remove the final brace and parse inside try. You should land in catch, not see a student. Fix the brace and parse again. You should get the fields back. This is the same discipline as checking a file parse in C++: failure must be visible, and success must expose typed fields.

For the measurement, parse §packet§ into a new name and print voltage and resistance. Expect 12 and 220. Change §measurement.voltage§ to 5 after stringify and print the packet again from the variable you already built. The text should still describe 12, because stringify already finished. The console runner shows those lines and then stops. It is not a browser page, and the text is not kept for you unless you log it.

## What this is not

JSON is not the object model. It cannot hold functions, and it cannot hold *undefined*. It is not a place to hide comments for the next reader of the file. It is not automatically a deep program state: only the data that stringify knows how to express will survive. A Date comes back as text. A class instance comes back as a plain object of its enumerable fields, not as an instance with methods.

The format is not a network call. Stringify only builds a string in this runner. The comparison with a struct written out as text is about the boundary between memory and characters, not about a library that opens files.

Parse is not a repair tool. It does not skip a trailing comma and it does not accept single quotes. When it throws, you catch the failure or you let the run stop. Guessing defaults after bad text hides the broken packet. Print the message, fix the text, and parse once more.
`,
  },
  async: {
    fi: `## Mitä tämä on verrattuna C++:aan

Promise on arvo joka ei ole vielä valmis. Se edustaa tulosta joka saapuu myöhemmin, tai epäonnistumista joka ilmoitetaan myöhemmin. Se ei ole säie. Promisen luominen ei käynnistä toista kutsupinoa joka kilpailee koodisi kanssa niin kuin ylimääräinen C++-säie. Se ei myöskään ole §cin§. Yksinkertaisen C++-ohjelman luku pysäyttää ohjelman kunnes merkit saapuvat. JavaScript ei pysäytä koko ajoa vain siksi, että yksi tulos on kesken.

Sivu, ja tämä konsoliajuri, jatkavat. Muu koodi voi käydä kun promise on yhä ratkaisematta. §await§ pysäyttää vain sen funktion joka käyttää sitä, ja vain §async§-funktion sisällä. Muu ohjelma saa jatkua. Kun promise ratkeaa, funktio jatkaa awaitin jälkeiseltä riviltä. Jos unohdat awaitin, et saa sisäistä arvoa. Saat Promisen itse, ja sen tulostaminen ei tulosta lukua 55.

Näyte käyttää §Promise.resolve(55)§, joka on jo valmis. Valinta antaa ajurin näyttää luvun ilman kelloa. Oikea viive olisi ajastin, mutta tämä ajuri voi pysähtyä ennen kuin ajastimet ehtivät, joten näyte ei ajasta mitään. §fetch§ on myöhempi luku. Tässä promise on sijainen jota voit odottaa heti.

## Näyte rivi riviltä

§function loadCredits() { return Promise.resolve(55); }§

Funktio palauttaa promisen joka on jo täytetty luvulla 55. Runko ei laske lukua 55 myöhemmin. Promise on ratkennut ennen kuin kutsuja etenee kutsun ohi. Funktiota itseään ei ole merkitty asynciksi. Se saa silti palauttaa promisen. Async-funktio käärii palautetun tavallisen arvon promiseen automaattisesti. Tämä rakentaa promisen käsin jotta näet sen.

§const credits = await loadCredits();§

§await§ kutsuu §loadCredits§, saa promisen ja avaa sen. Koska promise on jo täytetty, §credits§ on luku 55 ennen seuraavaa riviä. Await on tässä laillinen, koska tämä näkymä tukee ylätason awaitia, ja moduulit myös. Klassinen skripti ei tue. Klassisessa skriptissä laittaisit awaitin async-funktion sisään. Jos ajuri hylkää rivin, korjaus on kääriä se, ei poistaa await ja tulostaa promise.

§console.log(credits);§

Tämä tulostaa 55. Se ei tulosta promise-oliota. Await ehti avata arvon. Jos poistat awaitin ja tulostat kutsun, konsoli näyttää Promisen, ei lukua 55. Se yksi ero on rivin pointti.

### Hylkäys onnellisen polun vieressä

§await§ voi epäonnistua. Jos funktio palauttaa §Promise.reject(new Error("ei luvattu"))§, await heittää virheen async-funktioon. §try§ awaitin ympärillä ja §catch§ sen jälkeen ottavat epäonnistumisen kiinni. Ilman paria hylkäys jää käsittelemättömäksi eikä luku tulostu. Näyte itse ei hylkää. Se on olemassa jotta onnistunut polku tulostaa 55.

## Säännöt jotka menevät helposti väärin

- Promise ei ole säie eikä §cin§. Se ei itsessään pysäytä koko ohjelmaa.
- §await§ pysäyttää vain sen async-funktion jossa se on. Funktion ulkopuolinen koodi liikkuu.
- Await sallitaan vain async-funktiossa tai moduulin tai tämän näkymän ylätasolla. Klassinen skripti hylkää paljaan awaitin.
- Unohtunut await tulostaa Promisen, ei sisäistä arvoa. Käsittelet oliota ikään kuin se olisi 55.
- §Promise.resolve(55)§ on jo täytetty. Se ei ole viive. Siksi näyte mahtuu ajuriin.
- Älä ajasta tässä ajastinta todistaaksesi idean. Tämä ajuri voi pysähtyä ennen ajastimia.
- §try§ ja §catch§ awaitin ympärillä ottavat hylkäyksen kiinni. Ne eivät ota kiinni epäonnistumista jota et odottanut.
- Async-funktio palauttaa aina promisen. Jos palautat siitä 55, kutsuja saa lupauksen luvusta 55 eikä paljasta 55, ellei hän käytä awaitia.
- Then-ketju jonka unohdat palauttaa voi pudottaa myöhemmän askeleen. Suosi awaitia tässä kurssissa jotta järjestys näkyy.
- Täytetty ja hylätty promise ovat molemmat ratkenneita. Pending tarkoittaa että kumpaakaan ei ole vielä tapahtunut.

>> Ilman awaitia tulostat promisen. Awaitin kanssa tulostat 55, ja vain odottava funktio odottaa.

Merkitse funktio avainsanalla async kun sen runko käyttää awaitia. Tavallisesta funktiosta palautettu §Promise.resolve§ on laillinen, kuten näyte näyttää, mutta kutsuja tarvitsee yhä awaitin tai thenin avatakseen sen.

## Toinen laskettu esimerkki

Lukema voi saapua samalla tavalla kuin opintopisteiden luku. Promisen sisällä oleva arvo on olio, ja jännite U on yksi kenttä.

§async function loadReading() {§

§return Promise.resolve({ voltage: 12 });§

§}§

§const reading = await loadReading();§

§console.log(reading.voltage);§

§loadReading§ on async. Se palauttaa promisen. Sisäinen §Promise.resolve§ on jo täytetty oliolla jonka voltage-kenttä on 12. Tarkoittamasi yksikkö on voltti, V. Await avaa olion muuttujaan §reading§. Tuloste on 12. Jos tulostat §loadReading()§ ilman awaitia, näet Promisen, eikä seuraava rivi voi lukea siitä jännitettä luotettavasti.

Avattu olio on tavallinen olio. Voit kopioida sen tai laskea siitä. Resistanssia tässä arvossa ei ole. Älä jaa lukua 12 puuttuvalla kentällä ja teeskentele mitanneesi virran. Tulosta jännite ja pysähdy, ellei sinulla ole oikeaa resistanssia pariksi suureelle U.

Voit suojata awaitin:

§try {§

§const reading = await loadReading();§

§console.log(reading.voltage);§

§} catch (error) {§

§console.log(error.message);§

§}§

Onnistuneella polulla tämä tulostaa yhä 12. Jos myöhemmin muutat §loadReading§ hylkäämään, catch tulostaa viestin ja ajo jatkuu tryn jälkeen. Muoto on sama kuin poikkeuksen kiinniotto C++:ssa, lisäsäännöllä että otat sen kiinni awaitissa tai kun liität hylkäyksen käsittelijän. Promise joka epäonnistuu ilman kuuntelijaa ei hyppää automaattisesti lähellä olevaan catchiin jota ei ole liitetty siihen.

## Miten tarkistat sen

Aja näyte ja odota yhtä riviä, 55. Poista await, aja uudelleen ja odota Promise etkä 55. Palauta await. Se ajopari on tarkistus. Jos ajuri sanoo että await on laiton, olet klassisen skriptin säännöissä. Kääri rivit async-funktioon ja kutsu sitä. Tämä näkymä ja moduulit sallivat paljaan muodon jota näyte käyttää.

Lukemassa odota 12. Kirjaa §typeof reading§ awaitin jälkeen ja odota object. Kirjaa erillisessä kokeessa §typeof loadReading()§ ilman awaitia ja odota myös object, mutta se olio on promise, eikä sillä ole voltage-kenttää johon voit luottaa. Hyödyllinen testi on, onko §reading.voltage§ luku 12.

Pakotettu hylkäys funktion kopiossa palauttamalla hylätty promise ja Error. Try-polun pitäisi tulostaa viesti eikä jännitettä. Poista try ja varmista että epäonnistuminen on nyt käsittelemätön. Palauta try. Älä käytä ajastinta tässä tarkistuksessa. Jo ratkennut promise riittää, ja ajastin ei ehkä ehdi ennen kuin ajuri pysähtyy.

Konsoli näyttää kirjatut rivit järjestyksessä. Se ei ole selainsivu jota napsutat. Promise ei jatka tässä näytteessä skriptin jälkeen, koska se oli jo ratkennut.

## Mitä tämä ei ole

Promise ei ole luku joka sattuu saapumaan myöhään. Ennen awaitia kädessäsi olevan arvon tyyppi on promise. Se ei ole säikeen kahva, eikä se lukitse dataa puolestasi. Kaksi awaitia peräkkäin samassa funktiossa ajavat järjestyksessä. Ne eivät automaattisesti aja rinnakkain. Kahden promisen käynnistäminen ennen kumpaakaan awaitia on eri kuvio, eikä tämä luku tarvitse sitä.

Await ei ole keino muuttaa asynkronista työtä §cin§-luvuksi. Funktio pysähtyy. Ajuri ei jäädytä maailmaa. Se ei myöskään korvaa silmukkaa joka yrittää ikuisesti uudelleen. Jos promise hylkää, otat sen kiinni tai näet epäonnistumisen. Et saa toista mahdollisuutta ellet kirjoita sitä.

§fetch§ ei kuulu tähän näytteeseen. Ei myöskään ajastin. §Promise.resolve§ on valmis tulos jotta oppitunti voi ajaa tässä. Kun myöhempi luku lataa dataa oikeasti, await-rivi näyttää samalta, ja arvo saapuu ulkoa eikä resolvesta.

### Mitä 12 V tarkoittaa tässä

Avattu kenttä voltage on luku 12. Suure on jännite U ja yksikkö on V. Promise ei tiennyt yksikköä. Se kuljetti olion. Kun tulostat, sano 12 V, älä pelkkä promise. Jos jaat jännitteen resistanssilla jota ei ole, saat NaN-arvon etkä virtaa. Odota ensin arvo valmiiksi, ja laske vasta sitten.
`,
    en: `## What this is vs C++

A Promise is a value that is not ready yet. It stands for a result that will arrive later, or for a failure that will be reported later. It is not a thread. Creating a promise does not start a second call stack that races your code the way an extra C++ thread would. It is also not §cin§. A stream read in a simple C++ program stops that program until the characters arrive. JavaScript does not stop the whole run just because one result is pending.

The page, and this console runner, keeps going. Other code can run while a promise is still unsettled. §await§ pauses only the function that uses it, and only inside an §async§ function. The rest of the program is free to continue. When the promise settles, that function resumes after the await. If you forget await, you do not get the inner value. You get the Promise itself, and printing it does not print 55.

This sample uses §Promise.resolve(55)§, which is already done. That choice lets the runner show the number without waiting on a clock. A real delay would be a timer, but this runner may stop before timers finish, so the sample does not schedule one. §fetch§ is a later lesson. Here the promise is a stand-in you can await immediately.

## The sample line by line

§function loadCredits() { return Promise.resolve(55); }§

The function returns a promise that is already fulfilled with the number 55. The body does not compute 55 later. The promise is settled before the caller continues past the call. The function itself is not marked async. It may still return a promise. An async function would wrap a returned plain value in a promise automatically. This one builds the promise by hand so you can see it.

§const credits = await loadCredits();§

§await§ calls §loadCredits§, receives the promise, and unwraps it. Because the promise is already fulfilled, §credits§ becomes the number 55 before the next line. Await is legal here because this view supports top-level await, and modules do too. A classic script does not. In a classic script you would put the await inside an async function. If this line is rejected by the runner, the fix is to wrap it, not to delete await and log the promise.

§console.log(credits);§

This prints 55. It does not print a promise object. The await already unwrapped the value. If you remove await and log the call, the console shows a Promise, not the number 55. That single difference is the point of the line.

### A rejection beside the happy path

§await§ can fail. If a function returns §Promise.reject(new Error("ei luvattu"))§, then await throws that error into the async function. A §try§ around the await and a §catch§ after it receive the failure. Without that pair, the rejection becomes an unhandled failure and the number never prints. The sample itself does not reject. It exists so the success path prints 55.

## Rules that are easy to get wrong

- A promise is not a thread and not §cin§. It does not, by itself, block the whole program.
- §await§ pauses only the async function that contains it. Code outside that function keeps moving.
- Await is allowed only in an async function, or at the top level of a module or of this view. A classic script rejects a bare await.
- Forgetting await logs the Promise, not the inner value. You then treat an object as if it were 55.
- §Promise.resolve(55)§ is already fulfilled. It is not a delay. It is how this sample stays inside the runner.
- Do not schedule a timer to prove the idea here. This runner may stop before timers finish.
- §try§ and §catch§ around await catch a rejection. They do not catch a failure you never awaited.
- An async function always returns a promise. If you return 55 from it, callers receive a promise of 55, not a bare 55, unless they await.
- A fulfilled promise and a rejected promise are both settled. Pending means neither has happened yet.

>> Without await you log the promise. With await you log 55, and only the awaiting function waits.

## A second worked example

A reading can arrive the same way as the credits number. The value inside the promise is an object, and the voltage U is one field.

§async function loadReading() {§

§return Promise.resolve({ voltage: 12 });§

§}§

§const reading = await loadReading();§

§console.log(reading.voltage);§

§loadReading§ is async. It returns a promise. The inner §Promise.resolve§ is already fulfilled with an object whose voltage field is 12. The unit you mean is the volt, V. Await unwraps the object into §reading§. The log prints 12. If you logged §loadReading()§ without await, you would see a Promise and the next line could not read voltage on it.

The object is a normal object once unwrapped. You may copy it or compute from it. Resistance is not in this value. Do not divide 12 by a missing field and pretend you measured current. Print the voltage, and stop there, unless you have a real resistance to pair with U.

You can guard the await:

§try {§

§const reading = await loadReading();§

§console.log(reading.voltage);§

§} catch (error) {§

§console.log(error.message);§

§}§

On the success path this still prints 12. If you later change §loadReading§ to reject, catch prints the message and the run continues after the try. That is the same shape as catching an exception in C++, with the extra rule that you only catch it at an await or when you attach a rejection handler. A promise that fails with nobody listening does not automatically jump to a nearby catch that is not attached to it.

## How you check it

Run the sample and expect one line, 55. Delete await, run again, and expect a Promise rather than 55. Put await back. That pair of runs is the check. If the runner says await is illegal, you are in classic-script rules. Wrap the lines in an async function and call it. This view and modules allow the bare form the sample uses.

For the reading, expect 12. Log §typeof reading§ after the await and expect object. Log §typeof loadReading()§ without await in a separate experiment and expect object as well, but that object is a promise, and it has no voltage field you can trust. The useful test is whether §reading.voltage§ is the number 12.

Force a rejection in a copy of the function by returning a rejected promise with an Error. The try path should print the message and should not print a voltage. Remove the try and confirm the failure is now unhandled. Put the try back. Do not use a timer for this check. An already settled promise is enough, and a timer might not fire before the runner stops.

The console shows the logged lines in order. It is not a browser page you click. The promise does not keep running after the script ends in this sample, because it was already resolved.

## What this is not

A promise is not a number that happens to arrive late. Until you await, the type you hold is a promise. It is not a thread handle, and it does not lock data for you. Two awaits one after another in the same function run in order. They do not automatically run in parallel. Starting two promises before either await is a different pattern, and this chapter does not need it.

Await is not a way to turn asynchronous work into §cin§. The function pauses. The runner does not freeze the world. It is also not a substitute for a loop that retries forever. If the promise rejects, you catch it or you see a failure. You do not get a second chance unless you write one.

§fetch§ is not part of this sample. Neither is a timer. §Promise.resolve§ is a completed result used so the lesson can run here. When a later lesson loads data for real, the await line will look the same, and the value will arrive from outside instead of from resolve.
`,
  },
  destructuring: {
    fi: `## Mitä tämä on verrattuna C++:aan

Hajottaminen poimii paloja taulukosta tai oliosta samalla rivillä jolla esittelet uudet nimet. Lähin C++-ajatus on structured binding: jaat parin tai structin nimetyiksi paikallisiksi. JavaScript lisää oletukset ja uudelleennimeämisen, ja se toimii tavallisilla olioilla ja taulukoilla ilman template-kirjastoa. Lähdearvo pysyy entisellään. Uudet nimet ovat tavallisia sidontoja.

Olion kohdalla §const { name, credits } = student§ hakee nuo avaimet ja sitoo paikalliset muuttujat. Kuvio ei ole lohko joka ajetaan. Vasemman puolen aaltosulkeet ovat kuvio. Uudelleennimeäminen näyttää tältä: §const { name: studentName } = student§. Avain on name. Paikallinen on studentName. Oletus näyttää tältä: §const { email = "ei annettu" } = student§. Oletusta käytetään vain kun kenttä puuttuu tai on *undefined*. Oikea tyhjä merkkijono ei laukaise sitä.

Taulukon kohdalla §const [first] = scores§ sitoo indeksin 0 alkion. Rest-syntaksi §const [first, ...rest] = scores§ laittaa loput alkiot uuteen taulukkoon. Hajottaminen ei syväkopioi sisäkkäisiä olioita. Jos kenttä sisältää olion, paikallinen saa saman viittauksen. Parametri voi käyttää samaa kuviota, joten funktio voi nimetä tarvitsemansa kentät otsikossa eikä poimia niitä rungossa.

## Näyte rivi riviltä

§const student = { name: "Aino", credits: 55 };§

Tämä olio on lähde. Sillä on name ja credits. Muuta kenttiä ei ole. Hajottaminen lukee sen eikä muuta sitä.

§const { name, credits } = student;§

Kuvio poimii kaksi kenttää. Uusi paikallinen §name§ on merkkijono Aino. Uusi paikallinen §credits§ on luku 55. Nämä paikalliset eivät ole kenttiä. Sijoitus paikalliseen §credits§ myöhemmin ei kirjoittaisi takaisin olioon §student§, koska luku kopioidaan arvona. Vasemman puolen nimet vastaavat avaimia.

§const scores = [4, 8, 15];§

Erillinen taulukko antaa seuraavan kuvion. Arvot ovat 4, sitten 8, sitten 15.

§const [first] = scores;§

Vasemman puolen hakasulkeet ottavat indeksin 0. §first§ on 4. Alkiot 8 ja 15 sivuutetaan, koska kuvio ei nimeä niitä. Taulukko §scores§ ei muutu, ja sen pituus pysyy kolmena.

§console.log(name);§

Tämä tulostaa Aino, oliosta otetun paikallisen, ei kentän hakua kirjoitettuna tulosteen kohdalle.

§console.log(first);§

Tämä tulostaa 4, ensimmäisen pisteen. Yhdessä rivit näyttävät oliokuvion ja taulukkokuvion. Jos näet undefined, avain tai indeksi ei vastaa sitä mitä luulet tallennetun.

### Uudelleennimi, oletus ja rest

§const { name: studentName } = student§ sitoo studentName arvoon Aino eikä luo paikallista nimeltä name. §const { email = "ei annettu" } = student§ sitoo suomenkielisen oletuksen, koska email puuttuu. §const [head, ...tail] = scores§ sitoo head lukuun 4 ja tail uuteen taulukkoon 8 ja sitten 15. Rest rakentaa sen uuden taulukon. Se ei käytä uudelleen alkuperäistä varastoa.

## Säännöt jotka menevät helposti väärin

- Sijoituksen vasemman puolen sulkeet ovat kuvio, eivät olio tai taulukko jota olet luomassa.
- Olion avaimet täsmätään nimen mukaan, ei järjestyksen. Taulukon paikat täsmätään sijainnin mukaan nollasta alkaen.
- Uudelleennimeäminen käyttää muotoa §key: localName§. Avain tulee ensin. Pari kirjoitetaan usein väärin päin.
- Oletus pätee kun arvo puuttuu tai on *undefined*. Se ei korvaa nollaa, falsea eikä tyhjää merkkijonoa.
- Restin pitää olla kuvion viimeinen osa. Se kerää jäljelle jäävän uuteen taulukkoon.
- Olion hajottaminen ei kopioi sisäkkäisiä olioita. Jaat sisäisen viittauksen.
- Puuttuva taulukkoindeksi sitoo *undefined*. Se ei heitä. Null-lähde heittää, jos yrität poimia siitä kenttiä.
- Paikalliset ovat uusia sidontoja. Luvun tai merkkijonon paikallisen muuttaminen ei muuta lähdekenttää.
- Parametrin hajottaminen ajetaan kun funktiota kutsutaan. Puuttuva argumentti on *undefined* ja voi saada oletuksen.
- Taulukon paikan voi ohittaa pilkulla, kuten §const [, second] = scores§, joka sitoo 8.

>> Oletus täyttää puuttuvan kentän. Se ei ole muunnos, eikä se syväkopioi mitään.

Jos sama nimi on jo näkyvyydessä, uusi §const { name }§ samassa näkyvyydessä on uudelleenmäärittelyn virhe. Valitse uudelleennimi tai laita kuvio sisempään lohkoon.

## Toinen laskettu esimerkki

Poimi jännite ja resistanssi lukemasta ja laske virta. Jännite U on voltteina, V. Resistanssi on ohmeina. Virta I on U jaettuna R:llä.

§const reading = { name: "Piiri A", voltage: 12, resistance: 220 };§

§const { voltage, resistance } = reading;§

§const current = voltage / resistance;§

§console.log(voltage);§

§console.log(current);§

§voltage§ on 12 ja §resistance§ on 220. Jakolasku on 12 / 220, pieni virta ampeereina. Lukemaolio ei muutu. Nimikenttää ei poimittu, ja se riittää, koska tämä lasku ei tarvitse sitä.

Funktio voi poimia samat kentät parametrilistassa:

§function currentOf({ voltage, resistance }) {§

§return voltage / resistance;§

§}§

§console.log(currentOf(reading));§

Kutsuja antaa koko olion. Parametrin kuvio sitoo kaksi lukua funktion sisällä. Tulos vastaa paikallista laskua. Jos resistanssi olisi 0, jakolasku olisi Infinity eikä heitetty virhe. Se yllätys kuuluu virhelukuun. Tässä tarvitset nollasta eroavan resistanssin jotta luku on mielekäs.

Oletus voi suojata puuttuvan yksikön nimikkeen keksimättä valheellista jännitettä. §const { voltage, label = "V" } = reading§ jättää jännitteeksi 12 ja asettaa label-arvoksi V, koska lähteessä ei ole label-kenttää. Älä oleta jännitteeksi 0. Puuttuva mittaus ei ole mitattu nolla.

Sisäkkäinen data pysyy jaettuna. Jos kenttä sisältäisi olion ja poimisit sen kentän, sisäisen olion muuttaminen näkyisi lukemasta. Nämä kentät ovat lukuja, joten paikalliset ovat lukujen erillisiä kopioita.

## Miten tarkistat sen

Aja näyte. Odota Aino ja sitten 4. Jos ensimmäinen rivi on undefined, kuvion avain ei vastaa kenttää, tai nimesit uudelleen ja tulostit vanhan nimen. Jos toinen rivi on 8, ohitit ensimmäisen paikan tai järjestyit taulukon. Kirjaa myös §credits§ ja odota 55. Kirjaa §student.credits§ ja odota sama 55, mikä näyttää että lähde säilyi.

Lukemassa odota 12 ja sitten virta lähellä lukua 0.0545. Laske 12 / 220 käsin tai hyväksy lyhyt desimaali. Jos näet 220, jaoit väärin päin. Jos näet undefined, avain voltage kirjoitettiin kuviossa väärin. Muuta resistanssi luvuksi 440 ja odota virran puolittuvan. Olion kentän ja paikallisen pitäisi muuttua molemmat vain jos muokkasit oliota ennen kuvion ajoa. Paikallisen muokkaus sen jälkeen jättää §reading.resistance§ rauhaan.

Kokeile oletusta opiskelijalla jolla ei ole sähköpostia. Paikallisen pitäisi olla teksti ei annettu. Lisää email-kenttä ja aja uudelleen. Oletuksen pitää kadota ja tilalle tulla oikea kenttä. Konsoliajuri tulostaa rivit jotka kirjaat. Se ei piirrä kuviota. Selainsivua ei ole mukana.

## Mitä tämä ei ole

Hajottaminen ei ole syvä klooni eikä jäädytys. Sisäkkäiset oliot ja taulukot jaetaan. Se ei ole suodatin. Taulukkokuvio joka nimeää yhden paikan ei tuota uutta listaa lopuista ellet kirjoita restiä. Se ei ole tyyppiesittely. Kuvio ei vaadi kentän olevan luku. Merkkijono jännitteessä poimittaisiin hiljaa ja rikkoisi sitten jakolaskun.

Se ei ole sama kuin koko olion kopiointi hajautuksella. Hajautus rakentaa uuden päällimmäisen olion. Kuvio sitoo paikalliset palasiin. Käytä hajautusta kun seuraava omistaja tarvitsee olion. Käytä kuviota kun seuraavat rivit tarvitsevat muutaman nimen.

Se ei myöskään ole valinnainen ketjutus. Kuvio nullista tai undefinedistä heittää kun itse lähde puuttuu. Puuttuva kenttä oikean olion sisällä ei heitä. Se sitoo *undefined* tai oletuksen. Tarkista lähde ennen kuin hajotat sen, jos arvo voi puuttua.

### Suureet paikallisissa nimissä

Kun olet poiminut voltage ja resistance, sano ne ääneen: U on 12 V ja R on 220 ohmia. Virta I on U / R. Paikallisen nimi ei lisää yksikköä tulosteeseen. Kirjaa yksikkö viereen kun selität luvun. Jos vaihdat kuvion avaimet ristiin, saat luvut väärissä muuttujissa ja jako näyttää yhä siistiltä. Tarkista kumpi paikallinen on 12.

Jos kuvio tuntuu taikalta, kirjoita samat paikalliset ilman hajottamista: §const voltage = reading.voltage§ ja §const resistance = reading.resistance§. Tuloksen pitää olla sama luku virralle. Kun rivit täsmäävät, palaa kuvioon. Näin näet että hajottaminen ei laske mitään itse. Se vain nimeää kentät. Jännite U on yhä 12 V ja resistanssi yhä 220 ohmia.
`,
    en: `## What this is vs C++

Destructuring pulls pieces out of an array or an object in the same line that declares the new names. C++ structured bindings are the closest idea: you can split a pair or a struct into named locals. JavaScript adds defaults and renames, and it works on plain objects and arrays without a template library. The source value stays as it was. The new names are ordinary bindings.

For an object, §const { name, credits } = student§ looks up those keys and binds local variables. The pattern is not a block that runs. The braces on the left are a pattern. A rename looks like §const { name: studentName } = student§. The key is name. The local is studentName. A default looks like §const { email = "ei annettu" } = student§. The default is used only when the field is missing or *undefined*. A real empty string does not trigger it.

For an array, §const [first] = scores§ binds the element at index 0. Rest syntax, §const [first, ...rest] = scores§, puts the remaining elements in a new array. Destructuring does not deep-copy nested objects. If a field holds an object, the local receives the same reference. A parameter can use the same pattern, so a function can name the fields it needs in its head instead of picking them in the body.

## The sample line by line

§const student = { name: "Aino", credits: 55 };§

This object is the source. It has name and credits. It has no other fields. Destructuring will read it and will not change it.

§const { name, credits } = student;§

The pattern pulls two fields. The new local §name§ is the string Aino. The new local §credits§ is the number 55. These locals are not fields. Assigning to the local §credits§ later would not write back into §student§, because a number is copied by value. The names on the left match the keys.

§const scores = [4, 8, 15];§

A separate array supplies the next pattern. The values are 4, then 8, then 15.

§const [first] = scores;§

The brackets on the left take index 0. §first§ is 4. The elements 8 and 15 are ignored because the pattern does not name them. The array §scores§ is unchanged, and its length stays 3.

§console.log(name);§

This prints Aino, the local taken from the object, not a field lookup written at the log.

§console.log(first);§

This prints 4, the first score. Together the two lines show an object pattern and an array pattern. If you see undefined, the key or the index did not match what you think is stored.

### Rename, default, and rest

§const { name: studentName } = student§ binds studentName to Aino and does not create a local called name. §const { email = "ei annettu" } = student§ binds the Finnish default, because email is missing. §const [head, ...tail] = scores§ binds head to 4 and tail to a new array 8 then 15. Rest builds that new array. It does not reuse the original storage.

## Rules that are easy to get wrong

- The braces or brackets on the left of the assignment are a pattern, not an object or array you are creating.
- Object keys are matched by name, not by order. Array slots are matched by position, starting at 0.
- A rename uses §key: localName§. The key comes first. People often write that pair backwards.
- A default applies when the value is missing or *undefined*. It does not replace 0, false, or an empty string.
- Rest must be the last element of the pattern. It collects what remains into a new array.
- Destructuring an object does not copy nested objects. You share the inner reference.
- A missing array index binds *undefined*. It does not throw. A null source does throw if you try to pull fields from it.
- The locals are new bindings. Changing a number or string local does not mutate the source field.
- Parameter destructuring runs when the function is called. A missing argument becomes *undefined* and can take a default.
- You may skip array slots with a comma, as in §const [, second] = scores§, which binds 8.

>> A default fills a missing field. It is not a cast, and it does not deep-copy anything.

## A second worked example

Pull voltage and resistance from a reading, then compute current. The voltage U is in volts, V. Resistance is in ohms. Current I is U divided by R.

§const reading = { name: "Piiri A", voltage: 12, resistance: 220 };§

§const { voltage, resistance } = reading;§

§const current = voltage / resistance;§

§console.log(voltage);§

§console.log(current);§

§voltage§ is 12 and §resistance§ is 220. The division is 12 / 220, a small current in amperes. The reading object is untouched. The name field was never pulled, which is fine, because this calculation does not need it.

A function can pull the same fields in its parameter list:

§function currentOf({ voltage, resistance }) {§

§return voltage / resistance;§

§}§

§console.log(currentOf(reading));§

The caller passes the whole object. The parameter pattern binds the two numbers inside the function. The result matches the local calculation. If resistance were 0, the division would be Infinity, not a thrown error. That surprise belongs to the errors chapter. Here you only need a non-zero resistance so the number is meaningful.

A default can protect a missing unit label without inventing a fake voltage. §const { voltage, label = "V" } = reading§ leaves voltage at 12 and sets label to V because the source has no label field. Do not default voltage to 0. A missing measurement is not a measured zero.

Nested data stays shared. If a field held an object and you pulled that field, mutating the inner object would be visible from the reading. These particular fields are numbers, so the locals are independent copies of the numbers.

## How you check it

Run the sample. Expect Aino and then 4. If the first line is undefined, the pattern key does not match the field, or you renamed and then logged the old name. If the second line is 8, you skipped the first slot or sorted the array. Log §credits§ as well and expect 55. Log §student.credits§ and expect the same 55, which shows the source survived.

For the reading, expect 12 and then a current near 0.0545. Compute 12 / 220 by hand or accept a short decimal. If you see 220, you divided the wrong way. If you see undefined, the key voltage was misspelled in the pattern. Change resistance to 440 and expect the current to halve. The object field and the local should both change only if you edited the object before the pattern ran. Editing the local afterward must leave §reading.resistance§ alone.

Try the default on a student with no email. The local should be the text ei annettu. Add an email field and run again. The default must disappear, replaced by the real field. The console runner prints the lines you log. It does not draw the pattern. There is no browser page involved.

## What this is not

Destructuring is not a deep clone and not a freeze. Nested objects and arrays are shared. It is not a filter. An array pattern that names one slot does not produce a new list of the rest unless you write rest. It is not a type declaration. The pattern does not require the field to be a number. A string in voltage would be pulled quietly and then break the division.

It is not the same as copying the whole object with spread. Spread builds a new top-level object. Destructuring binds locals to pieces. Use spread when the next owner needs an object. Use a pattern when the next lines need a few names.

It is also not optional chaining. A pattern on null or undefined throws when the source itself is missing. A missing field inside a real object does not throw. It binds *undefined* or the default. Check the source before you pull it apart if the value might be absent.
`,
  },
  scope: {
    fi: `## Mitä tämä on verrattuna C++:aan

Näkyvyysalue on se lähteen alue, jossa nimi näkyy. §let§ ja §const§ käyttävät lohkonäkyvyyttä. Lohko on aaltosulkeiden väli, myös funktion runko, if ja silmukka. Nimi on olemassa esittelystä lohkon loppuun, ei sen ulkopuolella. C++:n lohkonäkyvyys tuntuu samalta. Ero jota pitää katsoa on §var§, joka on funktion näkyvyydessä. §var§ ohittaa sisemmät sulkeet ja kuuluu koko funktiolle. Vältä varia uudessa koodissa. Se saa silmukat ja sulkeumat jakamaan yhden sidonnan kun odotit yhtä sidontaa kierrosta kohti.

Sisempi nimi peittää ulomman. Jos molemmat ovat nimeltään value, sisempi lohko näkee vain sisemmän. Parametrit ovat funktiolle paikallisia. Ne eivät ole kenttiä eivätkä globaaleja. Kun funktio palaa, sen paikalliset yleensä katoavat. [[closure]] on poikkeus joka tässä merkitsee. Sisempi funktio joka käyttää ulompaa muuttujaa muistaa sen muuttujan sen jälkeen kun ulompi funktio on palannut. Sidonta pysyy elossa koska sisempi funktio yhä osoittaa siihen.

§makeAdder(10)§ palauttaa funktion joka lisää argumenttinsa lukuun 10. Parametri §start§ on tuo 10. Jokainen makeAdder-kutsu voi vangita eri alun. Palautettu funktio ei kopioi lukua piiloglobaaliin. Se lukee elävää sidontaa.

## Näyte rivi riviltä

§function makeAdder(start) { return (step) => start + step; }§

§makeAdder§ ottaa yhden parametrin, start. Parametri on tälle kutsulle paikallinen. Paluuarvo on nuolifunktio. Nuoli ottaa step ja laskee §start + step§. Nuolessa ei ole paikallista nimeltä start, joten se käyttää ympäröivän kutsun startia. Se käyttö on sulkeuma. Nuoli luodaan ja palautetaan. Nuolen runko ei vielä aja.

§const add = makeAdder(10);§

Kutsu sitoo startin lukuun 10 ja palauttaa nuolen. Nimi §add§ viittaa nyt siihen nuoleen. makeAdder-kutsu on päättynyt, mutta start pysyy elossa koska add yhä lukee sitä. Toinen kutsu, kuten §makeAdder(2)§, vangitsisi eri alun. Se ei korvaisi kymmentä jonka add jo vangitsi.

§console.log(add(5));§

Tämä kutsuu nuolta kun step on 5. Runko laskee 10 + 5 ja palauttaa 15. Tuloste on 15. Globaalia startia ei ole tarkasteltavaksi. Ainoa tapa nähdä vangittu luku on kutsua funktiota ja lukea tulos. Jos näet 5, nuoli unohti startin ja palautti pelkän stepin. Jos näet 10, se ohitti argumentin.

### Silmukan ansa

§for (var i = 0; i < 3; i = i + 1)§ luo yhden funktionäkyvyyden i:n. Silmukan sisällä luodut funktiot lukevat kaikki samaa i:tä, joka on 3 silmukan jälkeen. §for (let i = 0; i < 3; i = i + 1)§ luo yhden sidonnan kierrosta kohti. Jokaisella kierroksella luodut funktiot pitävät sen kierroksen i:n. Suosi letiä. Näyte itse ei silmukoi. Add-funktio on se minkä ajat. Silmukka on se mitä et saa myöhemmin väärin.

## Säännöt jotka menevät helposti väärin

- §let§ ja §const§ ovat lohkonäkyviä. Ne eivät näy ennen riviään eivätkä sulkeiden ulkopuolella.
- §var§ on funktion näkyvyydessä. Vältä sitä. Se näkyy koko funktiossa ja on yksi jaettu sidonta silmukassa.
- Sisempi esittely peittää samannimisen ulomman. Se ei muuta ulompaa sidontaa.
- Parametrit ovat paikallisia. Sijoitus parametriin ei sijoita kutsujan muuttujaan, ellei arvo ole olio ja muutat sen kenttiä.
- Sulkeuma muistaa sidonnan, ei väärään aikaan jäädytettyä alkeisarvon kopiota. Jos muutat letiä jota sulkeuma lukee, myöhemmät kutsut näkevät uuden arvon.
- §makeAdder(10)§ ja §makeAdder(3)§ vangitsevat eri alut. Toisen kutsuminen ei nollaa toista.
- Palautettu funktio pitää startin elossa. Et tarvitse globaalia muistamaan lukua 10.
- Älä sulje var-silmukan indeksiä ja odota jokaisen funktion muistavan oman kierroksensa.
- Const ulomman funktion nimessä ei jäädytä vangittua lukua. Const estää vain sen nimen uudelleensidonnan.
- Kaksi sulkeumaa voi jakaa yhden sidonnan jos molemmat luotiin saman kutsun sisällä.

>> Let silmukassa antaa yhden sidonnan kierrosta kohti. Var antaa yhden sidonnan koko funktiolle.

Funktion sisäinen lohko voi peittää parametrin. Sisempi nimi on eri sidonta. Kun lohko päättyy, parametri näkyy taas. Kirjaa molemmat jos tulos näyttää väärältä luvulta.

## Toinen laskettu esimerkki

Rajoitin vangitsee maksimin eikä palauta sitä suurempaa. Käytä sitä jännitelukemaan jotta kohina ei pääse valitsemasi katon läpi. Suure on yhä jännite U, ja yksikkö on voltti, V.

§function makeLimiter(max) {§

§return (n) => n <= max ? n : max;§

§}§

§const cap = makeLimiter(12);§

§console.log(cap(9));§

§console.log(cap(15));§

§makeLimiter(12)§ vangitsee max-arvoksi 12. Palautettu funktio ottaa n. Jos n on enintään max, se palauttaa n. Muuten se palauttaa max. §cap(9)§ palauttaa 9. §cap(15)§ palauttaa 12. Kutsu ei heitä. Se leikkaa. Toinen rajoitin, §makeLimiter(5)§, leikkaisi arvoon 5 V eikä muuttaisi cap-funktiota. Jokaisella sulkeumalla on oma max.

Lue tulokset jännitteinä. 9 V on alle 12 V katon, joten se menee läpi. 15 V on katon yli, joten funktio palauttaa 12 V. Se ei tallenna hylättyä 15:tä. Tässä esimerkissä ei ole taulukkoa. Muisti on vangittu luku.

Jos kirjoitat vertailun väärin päin, molemmat tulosteet voivat näyttää argumentin muuttumattomana tai molemmat voivat näyttää 12. Laske kaksi tapausta käsin ennen muokkausta. Varmista myös ettei max ole globaali. Kutsujen jälkeen paljas §max§ funktion ulkopuolella on viittausvirhe, ei 12. Sidonta elää sulkeuman kanssa, ja se on pointti.

## Miten tarkistat sen

Aja näyte ja odota 15. Kutsu §add(0)§ ja odota 10. Kutsu §add(1)§ ja odota 11. Nämä kolme tulosta näyttävät että start pysyi 10 ja step on ainoa uusi syöte. Rakenna toinen add-funktio alulla 7 ja tarkista että alkuperäinen add palauttaa yhä 15 syötteelle 5. Jos ensimmäinen muuttuu, kaksi kutsua jakoivat vahingossa yhden muuttujan.

Rajoittimessa odota 9 ja sitten 12. Kokeile lukua 12 itseään ja odota 12, koska testi on pienempi tai yhtä suuri. Kokeile negatiivista kuten -1 ja odota -1, koska se on katon alla. Katto tässä tarinassa on suurin jännite jonka päästät läpi, ei alueen tarkistus joka hylkää negatiiviset. Jos negatiivisten pitää epäonnistua, se on heitetty virhe, ja se kuuluu seuraavaan lukuun.

Silmukkavirheessä kerää kolme funktiota varilla ja kolme letillä, ja kutsu niitä. Varin pitäisi näyttää 3, 3, 3 jos silmukka ajoi kolme kertaa ja indeksi päättyi 3:een. Letin pitäisi näyttää 0, 1, 2. Jos et halua vielä ajaa silmukkaa, sinun pitää silti osata sanoa kumpi avainsana jakaa yhden sidonnan. Konsoliajuri tulostaa luvut jotka kirjaat. Se ei piirrä näkyvyyksiä. Selainsivu ei pidä muuttujia ajon jälkeen, paitsi sulkeuma jonka pidit tahallaan nimissä add tai cap.

## Mitä tämä ei ole

Näkyvyys ei ole yksityisyyttä luokan avainsanan mielessä. Sulkeuma pitää sidonnan elossa. Kuka tahansa joka sai sisemmän funktion voi kutsua sitä. Sidonta on piilossa vain koska mikään ulompi nimi ei viittaa siihen suoraan. Se ei ole kopio jota voit muokata erikseen jos suljit muutettavan olion. Taulukon sulkeminen ja siihen pushaaminen näkyy jokaiselle sulkeumalle joka vangitsi saman taulukon.

Var ei ole hieman vanhempi let. Silmukan ero muuttaa tuloksia. Älä sekoita niitä vaientaaksesi virheen. Globaali sijoitus ilman letiä, constia tai varia on pahempi: se luo globaalin vahingossa ei-tiukoissa skripteissä. Tämä kurssi käyttää letiä ja constia jotta jokaisella nimellä on lohko.

Sulkeuma ei ole säie eikä promise. Add-funktio ajetaan vain kun kutsut sitä. Mitään ei ajasteta. Vangittu start ei päivity itsestään myöhemmin. Se pysyy kunnes jokin kirjoittamasi rivi sijoittaa siihen sidontaan, ja näytteessä mikään ei tee niin.

### Katto on jännite, ei virta

Kun cap palauttaa 12, kyse on jännitteestä U yksikkönä V. Älä sano tulosta virraksi. Rajoitin ei tiedä ohmia eikä jaa mitään. Se vertaa lukua vangittuun max-arvoon. Jos syötät vahingossa resistanssin 220, funktio palauttaa 12, koska 220 on yli katon, ja luku näyttää siistiltä mutta suure on väärä. Kirjaa yksikkö itse.
`,
    en: `## What this is vs C++

Scope is the region of the source where a name is visible. §let§ and §const§ use block scope. A block is the region between a pair of braces, including a function body, an if, and a loop. The name exists from the declaration to the end of that block, and not outside it. C++ block scope feels similar. The difference you must watch is §var§, which is function scoped. A §var§ ignores the inner braces and belongs to the whole function. Avoid var in new code. It makes loops and closures share one binding when you expected one binding per pass.

An inner name hides an outer name. If both are called value, the inner block sees only the inner one. Parameters are local to the function. They are not fields and not globals. When the function returns, its locals normally disappear. A [[closure]] is the exception that matters here. An inner function that uses an outer variable remembers that variable after the outer function has returned. The binding stays alive because the inner function still points at it.

§makeAdder(10)§ returns a function that adds its argument to 10. The parameter §start§ is that 10. Each call to makeAdder can capture a different start. The returned function does not copy the number into a hidden global. It reads the living binding.

## The sample line by line

§function makeAdder(start) { return (step) => start + step; }§

§makeAdder§ takes one parameter, start. That parameter is local to this call. The return value is an arrow function. The arrow takes step and computes §start + step§. The arrow does not contain a local called start, so it uses the start from the enclosing call. That use is the closure. The arrow is created and returned. The body of the arrow does not run yet.

§const add = makeAdder(10);§

This call binds start to 10 and returns the arrow. The name §add§ now refers to that arrow. The call to makeAdder has finished, but start stays alive because add still reads it. A second call, such as §makeAdder(2)§, would capture a different start. It would not overwrite the 10 already captured by add.

§console.log(add(5));§

This calls the arrow with step equal to 5. The body computes 10 + 5 and returns 15. The log prints 15. There is no global start to inspect. The only way to see the captured number is to call the function and read the result. If you see 5, the arrow forgot start and returned step alone. If you see 10, it ignored the argument.

### The loop trap

§for (var i = 0; i < 3; i = i + 1)§ creates one function-scoped i. Functions created inside that loop all read the same i, which is 3 after the loop. §for (let i = 0; i < 3; i = i + 1)§ creates one binding per iteration. Functions created on each pass keep the i from that pass. Prefer let.

## Rules that are easy to get wrong

- §let§ and §const§ are block scoped. They are not visible before their line, and not outside the braces.
- §var§ is function scoped. Avoid it. It is visible throughout the function and is one shared binding in a loop.
- An inner declaration hides an outer one of the same name. It does not change the outer binding.
- Parameters are local. Assigning to a parameter does not assign to the caller's variable, unless the value is an object and you mutate its fields.
- A closure remembers the binding, not a frozen copy of a primitive taken at the wrong time. If you change a let that the closure reads, later calls see the new value.
- §makeAdder(10)§ and §makeAdder(3)§ capture different starts. Calling one does not reset the other.
- The returned function keeps start alive. You do not need a global to remember 10.
- Do not close over a var loop index and expect each function to remember its own pass.
- - Two closures can share one binding if they were both created inside the same call.

>> Let in a loop gives one binding per iteration. Var gives one binding for the whole function.

## A second worked example

A limiter captures a maximum and refuses to return anything larger. Use it on a voltage reading so a noisy value cannot pass a cap you chose. The quantity is still voltage U, and the unit is the volt, V.

§function makeLimiter(max) {§

§return (n) => n <= max ? n : max;§

§}§

§const cap = makeLimiter(12);§

§console.log(cap(9));§

§console.log(cap(15));§

§makeLimiter(12)§ captures max as 12. The returned function takes n. If n is less than or equal to max, it returns n. Otherwise it returns max. §cap(9)§ returns 9. §cap(15)§ returns 12. The call does not throw. It clamps. A second limiter, §makeLimiter(5)§, would clamp to 5 V and would not change cap. Each closure has its own max.

Read the results as voltages. 9 V is under the 12 V cap, so it passes. 15 V is over the cap, so the function returns 12 V. It does not store the rejected 15. There is no array in this example. The memory is the captured number.

If you wrote the comparison backwards, both logs might show the argument unchanged, or both might show 12. Compute the two cases by hand before you edit. Also confirm that max is not a global. After the calls, a bare §max§ outside the function should be a reference error, not 12. The binding lives with the closure, which is the point.

## How you check it

Run the sample and expect 15. Call §add(0)§ and expect 10. Call §add(1)§ and expect 11. Those three results show that start stayed 10 and step is the only new input. Build a second adder with start 7 and check that add still returns 15 for input 5. If the first adder changes, the two calls accidentally shared one variable.

For the limiter, expect 9 and then 12. Try 12 itself and expect 12, because the test is less than or equal. Try a negative number such as -1 and expect -1, because it is under the cap. The cap in this story is a maximum voltage you allow through, not a range check that rejects negatives. If negatives must fail, that is a thrown error, and it belongs in the next chapter.

For the loop bug, collect three functions under var and three under let, then call them. Var should show 3, 3, 3 if the loop ran three times and the index ended at 3. Let should show 0, 1, 2. If you do not want to run the loop yet, you still need to be able to say which keyword shares one binding. The console runner prints the numbers you log. It does not draw scopes. There is no browser page holding the variables after you are done, except the closure you deliberately kept in add or cap.

## What this is not

Scope is not privacy in the sense of a class keyword. A closure keeps a binding alive. Any function that received that inner function can call it. The binding is hidden only because no name outside refers to it directly. It is not a copy you can edit independently if you closed over a mutable object. Closing over an array and then pushing into the array is visible to every closure that captured that same array.

Var is not a slightly older let. The loop difference changes results. Do not mix them to silence an error. A global assignment without let, const, or var is worse: it creates a global by accident in non-strict scripts. This course uses let and const so every name has a block.

A closure is not a thread and not a promise. The adder runs only when you call it. Nothing is scheduled. The captured start does not update itself later. It stays until some line you wrote assigns to that binding, and in the sample nothing does.
`,
  },
  errors: {
    fi: `## Mitä tämä on verrattuna C++:aan

Poikkeus JavaScriptissä on arvo jonka heität, ja hyödyllinen arvo on Error. §throw new Error("ei luku")§ luo sen olion ja alkaa purkaa pinoa, samaan tapaan kuin §throw§ C++:ssa. §try§ merkitsee rivit jotka voivat heittää. §catch§ saa olion jos ne heittävät. §finally§ ajetaan sen jälkeen molemmilla poluilla, onnistui try tai ajoiko catch. Tulostettava ominaisuus on §error.message§, merkkijono jonka annoit, tässä ei luku.

JavaScript ei pakota kiinniottoa. Funktiolla ei ole throws-lausetta eikä kääntäjä varoita kun kutsuja ohittaa epäonnistumisen. Kiinni ottamaton heitto pysäyttää ajon ja ilmoittaa virheen. Tyhjä catch piilottaa bugit: epäonnistuminen katoaa ja ohjelma jatkaa ilman arvoa ja ilman viestiä. Ota kiinni vain se minkä osaat selittää, ja kirjaa viesti.

Jotkin epäonnistumiset joita odottaisit C++:n lukukoodista eivät heitä täällä. Nollalla jako antaa Infinityn, ei poikkeusta. §Number("xx")§ antaa NaN eikä heitä. NaN tarkoittaa ettei arvo ole luku. Heität itse kun tulos ei kelpaa. Älä heitä pelkkää merkkijonoa. Heitä Error jotta catch voi lukea messagen ja konsoli voi näyttää pinon.

## Näyte rivi riviltä

§function readCount(text) {§

§const n = Number(text);§

§if (Number.isNaN(n)) throw new Error("ei luku");§

§return n;§

§}§

§readCount§ ottaa tekstin ja muuntaa sen Numberilla. Merkkijono "12" muuttuu luvuksi 12. Merkkijono "xx" muuttuu NaNiksi. §Number.isNaN(n)§ on tarkistus joka on tosi vain NaNille. Tavallinen vertailu NaNista itseensä on epätosi, joten älä kirjoita §n === NaN§. Kun tarkistus on tosi, funktio heittää Errorin jonka viesti on ei luku. Se ei palaa. Kun tarkistus on epätosi, se palauttaa luvun.

§try {§

§console.log(readCount("12"));§

§console.log(readCount("xx"));§

§} catch (error) {§

§console.log(error.message);§

§}§

Try kutsuu ensin readCountia merkkijonolla "12". Se palauttaa 12, ja tuloste on 12. Seuraava kutsu käyttää "xx". Number tuottaa NaN, funktio heittää, eikä tryn loppuosa aja. Catch sitoo Errorin nimeen error. §error.message§ on ei luku, ja se on toinen tulostettu rivi. Näyte tulostaa siis 12 ja sitten ei luku.

### Mihin finally asettuisi

Tähän tryhyn liitetty finally ajaisi onnistuneiden rivien jälkeen ja myös catchin jälkeen. Tässä luvussa ei ole tiedostoa suljettavaksi. Käytä finallyä tulostamaan sana done, jotta näet että molemmat polut päätyvät siihen. Älä laita ainoaa kopiota tuloksesta finallyyn. Finally on siivousta ja jälkeä jonka haluat jokaisella poistumisella.

## Säännöt jotka menevät helposti väärin

- Heitä §new Error("...")§. Älä heitä pelkkää merkkijonoa. Merkkijonolla ei ole message-ominaisuutta samalla tavalla, ja catchia on vaikeampi lukea.
- JavaScript ei pakota kutsujaa ottamaan kiinni. Jos tarvitset viestin, kirjoita try.
- Tyhjä catch piilottaa bugin. Kirjaa vähintään §error.message§.
- §Number("xx")§ on NaN. Se ei heitä. Sinä heität jos kirjaimet eivät ole laillinen lukumäärä.
- §Number.isNaN§ on testi. §n === NaN§ ei ole koskaan tosi.
- Nollalla jako antaa Infinityn. Se ei heitä. Valtava tuloste voi olla Infinity, ei onnistunut mittaus.
- Finally ajetaan kun try onnistuu ja kun catch ajetaan. Se ajetaan myös jos try palaa funktiosta joka palaa tryn sisältä.
- Catch pysäyttää purkamisen siihen tryhyn. Koodi koko try-catchin jälkeen ajetaan, ellet heitä uudelleen.
- Heitto catchin sisällä korvaa alkuperäisen ellet tarkoittanut kääriä sitä.
- Viesti ei luku on tekstiä ihmiselle. Heitetyn arvon tyypin pitää silti olla Error.

>> Nollalla jako ei heitä. NaN ei heitä. Sinä heität kun funktion arvoalue kieltää tuloksen.

§1 / 0§ on Infinity ja sen §typeof§ on number. Vertaa Infinityyn jos nollanimittäjä on mahdollinen, tai hylkää nollaresistanssi ennen jakoa.

## Toinen laskettu esimerkki

Lue jännite tekstistä. Heitä jos teksti ei ole luku tai jos luku on negatiivinen. Suure on jännite U, ja onnistunut arvo on voltteina, V. Negatiivinen jännite on tämän avustajan sopimuksen ulkopuolella, joten se on virhe eikä hiljainen leikkaus.

§function readVoltage(text) {§

§const n = Number(text);§

§if (Number.isNaN(n)) throw new Error("ei luku");§

§if (n < 0) throw new Error("negatiivinen jännite");§

§return n;§

§}§

§try {§

§console.log(readVoltage("12"));§

§console.log(readVoltage("-3"));§

§} catch (error) {§

§console.log(error.message);§

§} finally {§

§console.log("done");§

§}§

Ensimmäinen kutsu muuntaa "12" luvuksi 12, tarkistukset menevät läpi, ja tuloste on 12. Luet sen arvona 12 V. Toinen kutsu muuntaa "-3" luvuksi -3, joka on luku, joten se ei ole NaN. Toinen tarkistus heittää, ja viesti on negatiivinen jännite. Catch tulostaa viestin. Finally tulostaa done. Jos kommentoit negatiivisen kutsun pois, finally tulostaa yhä done luvun 12 jälkeen. Se on molempien polkujen sääntö.

Viestin sana on tavallista tekstiä. Se ei käännä itseään. Pidä se vakaana jotta testi voi etsiä sitä. Kutsuja joka ottaa kiinni ja tulostaa viestin tekee koko työn jonka tämä ajuri osaa näyttää. Tiedostokahvaa ei ole suljettavana. Finally-tuloste on sijainen sille siivoukselle.

Merkkijono "0" on oikea luku. readVoltage("0") palauttaa 0, joka on 0 V, ei virhe. Tyhjä merkkijono on hankalampi: tyhjän merkkijonon Number on 0, joten tämä avustaja hyväksyisi sen. Jos tyhjän tekstin pitää epäonnistua, testaa merkkijono ennen Numberia. Tunne tuo raja sen sijaan että oletat Numberin hylkäävän tyhjät.

## Miten tarkistat sen

Aja näyte. Odota 12 ja sitten ei luku. Jos näet vain 12, toinen kutsu ei heittänyt tai catch ei kirjannut mitään. Jos näet ei luku ilman 12:ta, ensimmäinen kutsu heitti, mikä tarkoittaa että Number epäonnistui numeroihin jotka sen pitäisi hyväksyä. Jos ajo pysähtyy pinoon eikä catch-riviä näy, try puuttuu tai heitto tapahtui sen ulkopuolella.

Jänniteavustajassa odota 12, sitten negatiivisen viesti, sitten done. Vaihda "xx" ja odota ei luku ja sitten done, ilman jännitetulostetta sille kutsulle. Vaihda "0" heittävän parin ulkopuolella ja odota 0. Jaa hyvä jännite nollaresistanssilla erillisellä rivillä ja varmista että tulos on Infinity eikä catch. Se vahvistaa että sinun pitää heittää itse kun nollanimittäjä on laiton.

Tyhjennä catch hetkeksi ja aja uudelleen. Epäonnistuminen katoaa ja menetät viestin. Palauta kirjaus. Se koe näyttää miksi tyhjä catch on bugi, ei tyyli. Konsoliajuri tulostaa rivit ja kiinni ottamattoman virheen tekstin. Se ei ole selainsivu. Mikään tässä ei kirjoita tiedostoa, joten finally todistaa vain että lohko ajoi.

## Mitä tämä ei ole

Try ei ole keino ohittaa huonoa dataa. Catch ei ole onnistumispolku. Jos otat kiinni ja käytät sitten asettamatonta muuttujaa, seuraava rivi epäonnistuu pahemmassa paikassa. Finally ei ole toinen catch. Se ei saa virhettä. Se ajetaan siivoukseen ja jälkeen kuten done.

Infinity ja NaN eivät ole poikkeuksia. Numeeriset operaattorit suosivat tulosarvoa. Funktion sopimus voi silti kieltää ne, ja silloin heität. C++-ohjelma saattaisi keskeyttää tai asettaa failbitin. Täällä kieli pysyy hiljaa kunnes päätät että arvo on laiton.

Heittäminen ei korvaa paluukoodia jonka jo tarkistit, eikä paluukoodia vaadita. Valitse yksi tyyli avustajalle. Tämä luku käyttää heittoa jotta näyte voi näyttää catchin ja viestin. Älä heitä tavalliseen ohjausvuohon kuten siihen että suodatin ei löytänyt mitään. Tyhjä lista on normaali tulos. Huono teksti ja negatiivinen jännite ovat tapaukset jotka heittävät.

### Yksikkö onnistuneella polulla

Kun readVoltage palauttaa 12, suure on jännite U ja yksikkö on V. Virheviesti ei sisällä yksikköä, koska muunnosta ei tapahtunut tai arvo hylättiin. Älä tulosta viestiä ikään kuin se olisi volttilukema. Onnistunut luku ja kiinni otettu viesti ovat eri polkuja. Finallyn done ei ole kumpikaan. Se kertoo vain että lohko päättyi.
`,
    en: `## What this is vs C++

An exception in JavaScript is a value you throw, and the useful value is an Error. §throw new Error("ei luku")§ creates that object and starts unwinding the stack, much like §throw§ in C++. §try§ marks the lines that might throw. §catch§ receives the object if they do. §finally§ runs afterward on both paths, whether the try succeeded or the catch ran. The property you print is §error.message§, which is the string you passed in, here ei luku.

JavaScript does not force you to catch. There is no throws clause on the function and no compiler warning when a caller ignores the failure. An uncaught throw stops the run and reports the error. An empty catch hides bugs: the failure vanishes and the program continues with no value and no message. Catch only what you can explain, and log the message.

Some failures you might expect from C++ numeric code do not throw here. Dividing by zero yields Infinity, not an exception. §Number("xx")§ yields NaN and does not throw. NaN means not a number. You throw yourself when that result is unacceptable. Do not throw a bare string. Throw an Error so catch can read message and the console can show a stack.

## The sample line by line

§function readCount(text) {§

§const n = Number(text);§

§if (Number.isNaN(n)) throw new Error("ei luku");§

§return n;§

§}§

§readCount§ takes text and converts it with Number. The string "12" becomes the number 12. The string "xx" becomes NaN. §Number.isNaN(n)§ is the check that is true only for NaN. A plain comparison of NaN with itself is false, so do not write §n === NaN§. When the check is true, the function throws an Error whose message is ei luku. It does not return. When the check is false, it returns the number.

§try {§

§console.log(readCount("12"));§

§console.log(readCount("xx"));§

§} catch (error) {§

§console.log(error.message);§

§}§

The try calls readCount with "12" first. That returns 12, and the log prints 12. The next call uses "xx". Number produces NaN, the function throws, and the rest of the try does not run. Catch binds the Error to the name error. §error.message§ is ei luku, and that is the second printed line. The sample therefore prints 12 and then ei luku.

### Where finally would sit

A finally block attached to this try would run after the successful lines and also after the catch. This chapter has no file to close. Use finally to log the word done so you can see that both paths reach it. Do not put the only copy of a result in finally. Finally is for cleanup and for a trace you want on every exit.

## Rules that are easy to get wrong

- Throw §new Error("...")§. Do not throw a bare string. A string has no message property in the same way, and catch becomes harder to read.
- JavaScript does not force a caller to catch. If you need the message, write the try.
- An empty catch hides the bug. At least log §error.message§.
- §Number("xx")§ is NaN. It does not throw. You throw if letters are not a legal count.
- §Number.isNaN§ is the test. §n === NaN§ is never true.
- Dividing by zero gives Infinity. It does not throw. A huge printed number can be Infinity, not a successful measurement.
- Finally runs when the try succeeds and when the catch runs. It also runs if the try returns, in a function that returns from inside the try.
- Catch stops the unwind at that try. Code after the whole try-catch does run, unless you throw again.
- A throw inside the catch replaces the original unless you meant to wrap it.
- The message ei luku is text for a human. The type of the thrown value should still be Error.

>> Division by zero does not throw. NaN does not throw. You throw when the domain of your function forbids the result.

§1 / 0§ is Infinity and §typeof§ that result is number. Check with a comparison to Infinity if a zero denominator is possible, or reject a zero resistance before you divide.

## A second worked example

Read a voltage from text. Throw if the text is not a number or if the number is negative. The quantity is voltage U, and a successful value is in volts, V. A negative voltage is outside the deal for this helper, so it is an error rather than a quiet clamp.

§function readVoltage(text) {§

§const n = Number(text);§

§if (Number.isNaN(n)) throw new Error("ei luku");§

§if (n < 0) throw new Error("negatiivinen jännite");§

§return n;§

§}§

§try {§

§console.log(readVoltage("12"));§

§console.log(readVoltage("-3"));§

§} catch (error) {§

§console.log(error.message);§

§} finally {§

§console.log("done");§

§}§

The first call converts "12" to 12, the checks pass, and the log prints 12. You read that as 12 V. The second call converts "-3" to -3, which is a number, so it is not NaN. The second check throws, and the message is negatiivinen jännite. Catch prints that message. Finally prints done. If you comment out the negative call, finally still prints done after 12. That is the both-paths rule.

The word in the message is plain text. It does not translate itself. Keep it stable so a test can look for it. A caller that catches and prints the message is doing the whole job this runner can show. There is no file handle to close. The finally log is the stand-in for that cleanup.

A zero string "0" is a real number. readVoltage("0") returns 0, which is 0 V, not an error. An empty string is trickier: Number of an empty string is 0, so this helper would accept it. If empty text must fail, test the string before Number. Know that limit instead of assuming Number rejects blanks.

## How you check it

Run the sample. Expect 12 and then ei luku. If you see only 12, the second call did not throw or the catch logged nothing. If you see ei luku without 12, the first call threw, which means Number failed on digits it should accept. If the run stops with a stack and no catch line, the try is missing or the throw happened outside it.

For the voltage helper, expect 12, then the negative message, then done. Swap in "xx" and expect ei luku and then done, with no voltage printed for that call. Swap in "0" outside a throwing pair and expect 0. Divide a good voltage by a zero resistance in a separate line and confirm the result is Infinity rather than a catch. That confirms you must throw yourself when a zero denominator is illegal.

Temporarily empty the catch and rerun. The failure disappears and you lose the message. Put the log back. That experiment is why an empty catch is a bug, not a style. The console runner prints the lines and the uncaught error text. It is not a browser page. Nothing here writes a file, so finally only proves that the block ran.

## What this is not

Try is not a way to ignore bad data. Catch is not a success path. If you catch and then use an unset variable, the next line fails in a worse place. Finally is not a second catch. It does not receive the error. It runs for cleanup and for a trace such as done.

Infinity and NaN are not exceptions. Numeric operators prefer a result value. Your function's contract may still forbid them, and then you throw. A C++ program might abort or set a failbit. Here the language stays quiet until you decide the value is illegal.

Throwing is not a substitute for a return code you already checked, and a return code is not required. Pick one style for a helper. This chapter uses throw so the sample can show catch and message. Do not throw for ordinary control flow such as "the filter found nothing". An empty list is a normal result. Bad text and a negative voltage are the cases that throw.
`,
  },
};
