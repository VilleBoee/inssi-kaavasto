import type { Copy } from "./types";

/** JavaScript chapters, basics through functions. Code spans use §like this§. */
export const JS_CHAPTERS_A: Record<string, Copy> = {
  hello: { fi: `
## Mitä tämä on, verrattuna C++:aan

JavaScript-ohjelma tässä ajurissa on lista lauseita, jotka suoritetaan ylhäältä alas. Et kirjoita funktiota *int main*, et lisää otsaketiedostoa, etkä käännä lähdettä objektitiedostoksi. Linkkeriä ei ole. Ajuri lukee lähdekoodin ja suorittaa sen heti. Siksi virhe näkyy konsolissa tekstinä eikä käännöksen tai linkityksen epäonnistumisena.

Tulostus on funktiokutsu §console.log§. Se ottaa yhden arvon, kirjoittaa sen ja lisää rivinvaihdon. C++:ssa sama työ tehtiin *cout*-virralla ja *endl*-manipulaattorilla. Tässä nimi on funktio, ei syöttöoperaattori. Lainausmerkit tekevät merkkijonon. Ilman lainausmerkkejä sana tulkitaan nimeksi. Lukujen välinen plus on laskutoimitus: §2 + 3§ lasketaan ennen tulostusta, ja konsoli saa luvun 5.

Puolipiste lauseen lopussa on vapaaehtoinen. Yksinkertainen lause päättyy rivinvaihtoon. Puolipisteen saa silti kirjoittaa, ja moni tiimi vaatii sen. Älä katkaise yhtä lausetta kahdeksi rivinvaihdolla. Klassinen ansa on *return*, sitten rivinvaihto ja vasta sen jälkeen palautettava arvo: *return* voi päättyä ennen arvoa. Funktioluvussa palaamme tähän. Pidä näissä näytteissä yksi lause yhdellä rivillä.

C++-ohjelmassa kääntäjä tarkistaa monta asiaa ennen käynnistystä. Tässä ajurissa sitä tarkistusta ei ole ennen ajoa. Jos kirjoitat luvun paikkaan, jossa myöhempi rivi odottaa tekstiä, ohjelma käynnistyy silti ja kompastuu vasta siihen riviin. Aja siksi kahden rivin näyte heti. Älä kirjoita kymmentä uutta riviä ennen ensimmäistä ajoa.

Tämä konsoli ei ole *cin*. Näyte ei jää odottamaan näppäimistöä. Jos ohjelma vaikuttaa jumittuneelta, syy on yleensä silmukka, joka ei pääty, ei puuttuva syöte. Silmukat ovat myöhempi luku. Tässä luvussa ohjelma tulostaa kaksi riviä ja päättyy.

Selain ja Node näyttävät saman kielen kahdessa paikassa. Selaimessa F12 avaa kehittäjän työkalut, ja Console-välilehti suorittaa kirjoittamasi rivin. Node ajaa tiedoston käyttöjärjestelmän päätteessä. Tämä kurssi käyttää konsoliajurinta, joka toimii kuten Node: koko tiedosto ajetaan ja tulosteet näytetään. Heitetty virhe on punaista tekstiä. Siinä on virheen nimi, kuten *SyntaxError* tai *ReferenceError*, ja rivinumero. Se ei ole linkkerin valitus puuttuvasta symbolista. Ohjelma käynnistyi, ja yksi lause kaatui.

## Näyte rivi riviltä

Näyte on kaksi lausetta.

§console.log("Hei");§

§console.log(2 + 3);§

Ensimmäinen rivi kutsuu §console.log§ ja antaa sille merkkijonon §"Hei"§. Lainausmerkit rajaavat tekstin. Konsoli tulostaa sanan Hei ja vaihtaa riviä. Sulkeet tekevät kutsun. Ilman sulkeita §console.log§ vain nimeää funktion eikä tulosta mitään. Piste valitsee *log*-funktion *console*-oliosta. Isoilla ja pienillä kirjaimilla on väliä. §Console.log§ on eri nimi ja heittää virheen.

Toinen rivi kutsuu samaa funktiota lausekkeella §2 + 3§. Molemmat operandit ovat lukuja, joten plus tarkoittaa yhteenlaskua. Summa on 5. Konsoli tulostaa luvun 5 omalle rivilleen. Ohjelma päättyy siihen. *return 0* -lausetta ei ole, eikä sitä tarvita. Tuloste on täsmälleen kaksi riviä: ensin Hei, sitten 5.

Lauseet suoritetaan järjestyksessä. Jos vaihdat rivit, myös tuloste vaihtaa järjestystä. Jos poistat lainausmerkin, ajuri pysähtyy syntaksivirheeseen eikä tervehdystä välttämättä näy. Jos kirjoitat §console.log(Hei)§ ilman lainausmerkkejä, nimi Hei ei ole olemassa ja saat *ReferenceError*-virheen. Lue rivinumero ja korjaa se rivi.

Välilyönti luvun ympärillä ei muuta laskua. §console.log(2+3);§ tulostaa saman luvun 5. Rivinvaihto lauseiden välissä erottaa lauseet. Älä kirjoita molempia kutsuja samalle riville, ellet erota niitä puolipisteellä. Yhdelle riville mahtuva muoto §console.log("Hei"); console.log(2 + 3);§ on laillinen, mutta näyte pitää lauseet omilla riveillään, jotta virheilmoituksen rivinumero osoittaa yhteen kutsuun.

## Säännöt, jotka menevät helposti väärin

- Lainausmerkit valitsevat tekstin. §console.log("2 + 3")§ tulostaa merkit 2 + 3. §console.log(2 + 3)§ tulostaa luvun 5.
- §console.log§ lisää rivinvaihdon itse. Et ketjuta arvoja *<<*-operaattorilla. Kaksi arvoa tulostetaan kahdella kutsulla, tai myöhemmin yhdellä rakennetulla merkkijonolla.
- Nimet ovat kirjainkoosta riippuvia. *console*, *Console* ja *CONSOLE* ovat kolme eri nimeä. Vain ensimmäinen on se olio, jota tämä kurssi käyttää.
- Puuttuva sulje tai lainausmerkki on *SyntaxError*. Myöhemmät rivit eivät silloin välttämättä ajaudu. Korjaa ilmoitettu rivi ja aja uudelleen.
- Kommentti alkaa merkeillä §//§ ja jatkuu rivin loppuun. Ajuri ohittaa sen. Jos kommentoit ainoan tulostuksen, konsoli jää tyhjäksi eikä se ole laskuvirhe.

>> Punainen teksti on poikkeus ajonaikana. Se ei ole linkkeri. Lue viestin ensimmäinen rivi ja rivinumero, ja katso vain sitä riviä.

## Toinen laskettu esimerkki

Kaksi kuivaparistoa sarjassa on pieni mittaus. Kummankin kennon jännite on 1,5 V. Haluat konsoliin nimikkeen ja summan. Kirjoita:

§console.log("U = 3 V");§

§console.log(1.5 + 1.5);§

Ensimmäinen kutsu tulostaa merkkijonon U = 3 V. Mitään ei lasketa. Lainausmerkkien sisällä olevat merkit, myös välilyönnit ja kirjain V, kopioidaan tulosteeseen. Toinen kutsu laskee kennojen jännitteet yhteen. 1,5 + 1,5 on 3, joten konsoli tulostaa luvun 3. Proosassa luet tämän niin, että U = 3 V. Ohjelma ei liitä yksikköä lukuun. Luku 3 on vain luku. Yksikkö V elää kirjoittamassasi merkkijonossa tai laboratorion muistiinpanoissa.

Jos vaihdat toisen kennon lausekkeessa arvoon 1,2 V, kirjoitat §console.log(1.2 + 1.5);§ ja tuloste on 2,7. Yläpuolella oleva nimike ei päivity itsestään. Merkkijono ei ole sidottu laskuun. Jos nimike ja summa ovat ristiriidassa, vika on siinä, että muutit vain toista. Myöhemmät luvut tallentavat luvun nimeen, jotta saman arvon voi tulostaa lauseen sisällä. Tässä riittää nähdä ero: lainausmerkit ovat tekstiä, lukujen plus on summa.

## Miten tarkistat tuloksen

Aja näyte. Älä tarkista tehtävää vain lukemalla lähdettä. Konsoli on tulos.

Näet sanan Hei ensimmäisellä rivillä ja luvun 5 toisella. Muuta näytteeseen ei kuulu. Jos toinen esimerkki on samassa tiedostossa, sen rivit tulevat näiden jälkeen, koska tiedosto suoritetaan ylhäältä alas.

Tyhjä konsoli tarkoittaa, että suoritus ei päässyt §console.log§-kutsuun. Aiempi syntaksivirhe voi aiheuttaa sen. Jos näet punaista tekstiä, lue virheen nimi. *SyntaxError* tarkoittaa, että tiedosto ei ole kelvollista JavaScriptiä. *ReferenceError* tarkoittaa, että nimeä käytettiin ennen kuin se oli olemassa. Rivinumero kertoo, mitä muokkaat seuraavaksi.

Vertaa lukuja rauhallisesti. Tuloste 5 ja arvo 5,0 ovat tässä kielessä sama luku, mutta näyte näyttää muodon 5. Älä odota C++:n muotoilulippuja. Et pyytänyt leveyttä etkä desimaalien määrää, joten et saa niitä. Kun kaksi riviä täsmää, lopeta. Luku ei pyydä verkkosivua eikä ohjelmaa, joka jäisi odottamaan syötettä.

Katso myös, mitä rivillä lukee, jos tulostus näyttää oudolta. Kutsu §console.log()§ ilman arvoa tulostaa sanan undefined, koska puuttuva argumentti on arvo undefined. Se ei ole tyhjä konsoli. Tyhjä konsoli tarkoittaa, ettei yhtään tulostusta ajettu. Rivi, jossa lukee undefined, tarkoittaa, että tulostus ajettiin ilman kelvollista arvoa. Näyte ei tulosta tuota sanaa. Näyte tulostaa Hei ja sen jälkeen 5.

## Mitä tämä ei ole

Tämä ei ole verkkosivu. Et kirjoita HTML:ää. Et valitse painiketta. Et kutsu *alert*-funktiota. Et kirjoita dokumenttiin. Ne ovat selainsivun työkaluja. Tämä ajuri näyttää vain konsolin.

Tämä ei ole C++. Mukana ei ole *iostream*-otsaketta, ei *cout*-virtaa, ei vielä *cin*-lukua, ei tyyppiä nimen edessä eikä *return 0* -lausetta *main*-funktiosta. Ohjelma voi olla yksi tulostus.

Tämä ei ole käännetty binääri, jonka toimittaisit eteenpäin. Ajat lähdettä. Erillistä linkitysvaihetta ei ole, joka epäonnistuisi siksi, että *console* puuttuisi kirjastopolusta. Jos *console* on kirjoitettu väärin, kyse on ajonaikaisesta viittausvirheestä.

Tämä ei tallenna mittauksia ajokertojen välillä. Kun ajo päättyy, tulosteet jäävät näytölle tekstinä, mutta ohjelman nimet katoavat. Seuraava ajo alkaa taas ensimmäiseltä riviltä.
`, en: `
## What this is, compared with C++

A JavaScript program in this runner is a list of statements, executed from top to bottom. You do not write *int main*, you do not include a header, and you do not compile the source into an object file. There is no linker. The runner reads the source and executes it immediately. A mistake therefore shows up as text in the console, not as a failed build.

Printing is the function call §console.log§. It takes one value, writes it, and adds a newline. In C++ that job belonged to *cout* and *endl*. Here the name is a function, not an insertion operator. Quotes make a string. Without quotes a word is read as a name. A plus between numbers is arithmetic: §2 + 3§ is evaluated before the print, and the console receives the number 5.

A semicolon at the end of a statement is optional. A newline ends a simple statement. You may still type the semicolon, and many teams require it. Do not split one statement into two with a careless newline. The classic trap is *return*, then a newline, then the value: the return can finish before the value is attached. The functions chapter comes back to that. In these samples, keep one statement on one line.

A browser and Node show the same language in two places. In a browser, F12 opens the developer tools and the Console tab runs the line you type. Node runs a file from the operating-system terminal. This course uses a console runner that behaves like Node: the whole file runs and the prints are shown. A thrown error is red text. It carries a name such as *SyntaxError* or *ReferenceError*, plus a line number. It is not a linker complaint about a missing symbol. The program started, and one statement failed.

## The sample, line by line

The sample is two statements.

§console.log("Hei");§

§console.log(2 + 3);§

The first line calls §console.log§ and passes the string §"Hei"§. The quotes mark text. The console prints the word Hei and moves to the next line. The parentheses make the call. Without them, §console.log§ only names the function and prints nothing. The dot selects the *log* function from the *console* object. Capitalisation matters. §Console.log§ is a different name and throws.

The second line calls the same function with the expression §2 + 3§. Both operands are numbers, so plus means addition. The sum is 5. The console prints the number 5 on its own line. The program ends there. There is no *return 0*, and none is required. The output is exactly two lines: Hei, then 5.

Statements run in order. Swap the lines and the output swaps too. Delete one quote and the runner stops with a syntax error; the greeting may not appear at all. Write §console.log(Hei)§ without quotes and the name Hei does not exist, so you get a *ReferenceError*. Read the line number and fix that line.

## Rules that are easy to get wrong

- Quotes choose text. §console.log("2 + 3")§ prints the characters 2 + 3. §console.log(2 + 3)§ prints the number 5.
- §console.log§ adds the newline itself. You do not chain values with *<<*. Two values are two calls, or later one built string.
- Names are case-sensitive. *console*, *Console*, and *CONSOLE* are three names. Only the first is the object this course uses.
- A missing parenthesis or quote is a *SyntaxError*. Later lines may not run. Fix the reported line and run again.
- A comment starts with §//§ and continues to the end of the line. The runner ignores it. Comment out the only print and the console stays empty. That is not a math error.

>> Red text is an exception at run time. It is not the linker. Read the first line of the message and the line number, then look at that line only.

## A second worked example

Two dry cells in series are a small measurement. Each cell has a voltage of 1.5 V. You want a label and the sum on the console. Type:

§console.log("U = 3 V");§

§console.log(1.5 + 1.5);§

The first call prints the string U = 3 V. Nothing is calculated. The characters inside the quotes, including the spaces and the letter V, are copied to the output. The second call adds the cell voltages. 1.5 + 1.5 is 3, so the console prints 3. In prose you read that as U = 3 V. The program does not attach a unit to a number. The number 3 is only a number. The unit V lives in the string you wrote, or in the lab notes.

Change one cell in the expression to 1.2 V by writing §console.log(1.2 + 1.5);§ and the print is 2.7. The label above does not update itself. A string is not tied to the arithmetic. If the label and the sum disagree, you edited one and not the other. Later chapters store the number in a name so the same value can be printed inside a sentence. Here you only need the contrast: quotes are text, and a plus between numbers is a sum.

## How you check it

Run the sample. Do not check the exercise only by reading the source. The console is the result.

You should see the word Hei on the first line and the number 5 on the second. Nothing else belongs to the sample. If the second example is in the same file, its lines come after those two, because the file runs from top to bottom.

An empty console means execution never reached a §console.log§ call. A syntax error earlier in the file can cause that. If you see red text, read the error name. *SyntaxError* means the file is not valid JavaScript. *ReferenceError* means a name was used before it existed. The line number tells you what to edit next.

Compare numbers calmly. The print 5 and the value 5.0 are the same number in this language, but the sample shows 5. Do not expect C++ formatting flags. You did not ask for a width or a count of decimals, so you do not get them. When the two lines match, stop. This chapter does not ask for a web page or for a program that waits for input.

## What this is not

This is not a web page. You do not write HTML. You do not select a button. You do not call *alert*. You do not write into the document. Those are page tools in a browser. This runner shows only the console.

This is not C++. There is no *iostream* header, no *cout*, no *cin* yet, no type written in front of a name, and no *return 0* from *main*. A program can be a single print.

This is not a compiled binary you would ship. You run source. There is no separate link step that fails because *console* was missing from a library path. If *console* is misspelled, that is a runtime reference error.

This does not store measurements between runs. When the run ends, the prints remain on screen as text, but the names inside the program are gone. The next run starts again at the first line.
` },
  variables: { fi: `
## Mitä tämä on, verrattuna C++:aan

Muuttuja on nimi, joka viittaa arvoon. C++:ssa kirjoitat tyypin nimen eteen, esimerkiksi *int count* tai *double voltage*. JavaScriptissä et kirjoita tyyppiä. Kirjoitat §let§ tai §const§, sitten nimen, sitten sijoituksen. §let count = 3;§ luo nimen count ja tallentaa siihen luvun 3. Myöhempi rivi saa lukea nimen ja saa sijoittaa siihen uuden arvon.

§let§ sallii uuden sijoituksen. §const§ ei salli uutta sijoitusta samaan nimeen. Kun kirjoitat §const name = "Ada";§ ja sen jälkeen §name = "Bob";§, ajuri heittää virheen *Assignment to constant variable*. Nimi name pysyy arvossa Ada. Valitse §const§, kun nimen ei ole tarkoitus vaihtua, ja §let§, kun arvo päivittyy. Tämä on kurssin oletus. Älä käytä sanaa *var*.

Nimi kirjoitetaan camelCase-tyylillä: §lineVoltage§, ei välilyöntejä, ei tyyppiä etuliitteenä. JavaScript ei vaadi isoja kirjaimia vakioihin. §const maxVoltage = 12;§ on selvä. Sijoitus käyttää yhtä yhtäläisyysmerkkiä. Kaksi tai kolme yhtäläisyysmerkkiä vertailevat, ne eivät tallenna. §count = count + 1§ lukee nykyisen arvon, lisää yhden ja tallentaa tuloksen. §count == count + 1§ kysyisi, onko arvo itsensä plus yksi, ja jättäisi countin ennalleen.

Jos nimeät §let count;§ etkä sijoita arvoa, luvun lukeminen antaa *undefined*. Nimi on olemassa, mutta siihen ei ole pantu lukua eikä tekstiä. Eri virhe on käyttää nimeä rivillä, joka on ennen sen esittelyä. Sitä aluetta kutsutaan temporal dead zone -alueeksi: §let§ ja §const§ eivät ole luettavissa ennen omaa riviään. Vanha *var* nostettiin lohkon alkuun ja luku ennen sijoitusta oli hiljaa *undefined*. Se peitti virheitä. *let* heittää *ReferenceError*-virheen, jos viittaat nimeen liian aikaisin. Kirjoita esittely ensin, käyttö sen jälkeen.

## Näyte rivi riviltä

Näyte on viisi riviä.

§let count = 3;§

§count = count + 1;§

§const name = "Ada";§

§console.log(count);§

§console.log(name);§

Ensimmäinen rivi esittelee countin ja sijoittaa luvun 3. Tyyppiä ei ole. Luku 3 on tavallinen number-arvo, samaa lajia kuin desimaaliluku, mutta sitä ei tarvitse vielä eritellä. Toinen rivi lukee countin, saa 3, lisää 1 ja sijoittaa 4 takaisin. Yhtäläisyysmerkki on sijoitus, ei vertailu. Jos unohtaisit oikean puolen, lause olisi kesken.

Kolmas rivi esittelee nimen name ja sitoo sen merkkijonoon Ada. §const§ tarkoittaa, että itse nimeä ei saa myöhemmin osoittaa toiseen arvoon. Neljäs rivi tulostaa countin nykyisen arvon. Se on 4, ei 3, koska lisäys ehti tapahtua. Viides rivi tulostaa Ada. Konsolissa on siis kaksi riviä: 4 ja sen alla Ada.

Kokeile erikseen, älä näytteen jatkoksi, rivejä §const name = "Ada";§ ja §name = "Bob";§. Toinen rivi heittää *Assignment to constant variable*. Tulostusta Bob ei tule. Virhe on punainen teksti, ei kääntäjän varoitus etukäteen. Poista kielletty sijoitus, jotta ohjelma pääsee taas tulosteisiin.

## Säännöt, jotka menevät helposti väärin

- Yksi yhtäläisyysmerkki sijoittaa. Kaksi vertaavat arvoa tyyppimuunnoksen kanssa, kolme vertaavat arvoa ja tyyppiä. Vertailut kuuluvat seuraaviin lukuihin, mutta sijoitusta ei pidä käyttää niiden paikalla.
- §let count = 3;§ ja myöhempi §count = 4;§ on sallittu. §const name = "Ada";§ ja myöhempi §name = "Bob";§ ei ole.
- *var* näkyy lohkon ulkopuolella tavoilla, joita et halua. Esimerkki: lohkon sisällä esitelty *var* voi jäädä näkyviin lohkon jälkeen. §let§ ja §const§ pysyvät lohkossa. Älä ota vanhaa *var*-koodia malliksi.
- Nimen lukeminen ennen esittelyriviä on *ReferenceError*, ei hiljainen *undefined*. Esittele ensin.
- §let count;§ ilman sijoitusta on olemassa oleva nimi, jonka arvo on *undefined*. Se ei ole sama asia kuin kirjoitusvirhe nimessä. Kirjoitusvirhe on *ReferenceError*.

>> §const§ estää uuden sijoituksen nimeen. Se ei tee oliosta jäätynyttä. Olion kenttiä käsitellään myöhemmin. Jos §const cell = { voltage: 12 };§, sijoitus §cell = { voltage: 13 };§ heittää, mutta kentän päivitys §cell.voltage = 13;§ on sallittu, koska nimi cell osoittaa yhä samaan olioon.

## Toinen laskettu esimerkki

Mittaa jännite ja pidä resistanssi vakiona. Kirjoita:

§let voltage = 12;§

§voltage = voltage + 1;§

§const resistance = 220;§

§console.log(voltage);§

§console.log(resistance);§

Alussa U on 12 V. Toinen rivi lukee 12, lisää 1 ja tallentaa 13. Proosassa sanot, että U nousi 12 voltista 13 volttiin. Resistanssi on 220 ohmia, ja §const§ pitää nimen resistance arvossa 220. Konsoli tulostaa 13 ja sen jälkeen 220. Yksikköjä ei ole luvuissa. V ja ohmi ovat sinun tulkintaasi, ellei erillinen merkkijono sano niitä ääneen.

Jos mittaus korjataan takaisin, kirjoitat §voltage = 12;§. Se on luvallinen, koska voltage esiteltiin sanalla §let§. Yritys §resistance = 330;§ heittää *Assignment to constant variable*. Jos resistanssi oikeasti vaihtuu, esittely oli väärä sana: käytä §let resistance = 220;§ ja sijoita sitten 330. Älä kiertä virhettä vaihtamalla sanaa *var*.

Sama luku voi päivittää laskuria ja jännitettä, mutta pidä nimet erillään. count on kappalemäärä, voltage on U voltteina. Älä käytä yhtä nimeä molempiin vain siksi, että tyyppiä ei kirjoiteta näkyviin. Nimi on ainoa muistutus siitä, mitä luku tarkoittaa.

## Miten tarkistat tuloksen

Aja näyte. Konsolin ensimmäinen rivi on 4 ja toinen on Ada. Jos näet 3, lisäys ei suoritunut tai tulostit countin liian aikaisin. Jos näet tekstin Ada ennen lukua, rivit ovat väärässä järjestyksessä. Jos näet *undefined*, tulostit nimen, johon ei ole sijoitettu arvoa.

Kokeile kielletty sijoitus erillisessä ajossa. Odota punaista tekstiä *Assignment to constant variable*. Jos ohjelma tulostaa Bob, name ei ollut §const§. Jos virhe on *ReferenceError*, nimi on kirjoitettu väärin tai sitä käytettiin ennen esittelyä. Vertaa kirjainkokoa. name ja Name ovat eri nimiä.

Jännite-esimerkissä odotat lukuja 13 ja 220. Laske päässäsi: 12 + 1 on 13. Resistanssi ei muutu, joten toinen luku on sama kuin esittelyssä. Jos näet 12, unohdit sijoituksen §voltage = voltage + 1§. Jos näet 221, lisäsit yhden väärään nimeen.

Kun molemmat näytteet täsmäävät, lopeta. Älä jätä tiedostoon riviä, joka heittää tarkoituksella, ellet ole juuri tutkimassa sitä virhettä. Heittävä rivi estää sen jälkeiset tulostukset.

## Mitä tämä ei ole

Tämä ei ole C++:n tyyppijärjestelmä. Kääntäjä ei estä sinua sijoittamasta merkkijonoa nimeen, jossa eilen oli luku. §let voltage = 12;§ ja myöhemmin §voltage = "12 V";§ on ajonaikana sallittu, ja se on yleensä virhe mittauksessa. Kurssi pitää yhdessä nimessä yhden merkityksen.

Tämä ei ole olio-ohjelmoinnin luku. Kentän muuttaminen §const§-olion sisällä on vain ennakko. Et rakenna vielä luokkaa etkä taulukkoa metodeineen.

Tämä ei ole *var*-tyylin JavaScript. Vanhoissa selaimissa ja vanhoissa esimerkeissä *var* nostetaan ja vuotaa lohkosta. Älä kopioi sitä. Jos näet *var* verkossa, käännä se mielessäsi sanaksi §let§ tai §const§ ennen kuin kirjoitat sen omaan tiedostoon.

Tämä ei tallenna arvoja seuraavaan ajoon. Kun ajat uudelleen, count alkaa taas luvusta 3. Edellisen ajon 4 ei jää muistiin. Konsolin teksti on loki, ei muuttujan tila.
`, en: `
## What this is, compared with C++

A variable is a name that refers to a value. In C++ you write a type in front of the name, such as *int count* or *double voltage*. In JavaScript you do not write a type. You write §let§ or §const§, then the name, then an assignment. §let count = 3;§ creates the name count and stores the number 3. A later line may read the name and may store a new value.

§let§ allows a new assignment. §const§ does not allow a new assignment to the same name. If you write §const name = "Ada";§ and then §name = "Bob";§, the runner throws *Assignment to constant variable*. The name name stays Ada. Choose §const§ when the name is not meant to change, and §let§ when the value is updated. That is the default on this course. Do not use the word *var*.

A name is written in camelCase: §lineVoltage§, no spaces, no type prefix. JavaScript does not require capital letters for constants. §const maxVoltage = 12;§ is clear. Assignment uses one equals sign. Two or three equals signs compare; they do not store. §count = count + 1§ reads the current value, adds one, and stores the result. §count == count + 1§ would ask whether the value equals itself plus one, and would leave count unchanged.

If you declare §let count;§ and never assign, a read produces *undefined*. The name exists, but no number or text has been stored. A different failure is using the name on a line that appears before its declaration. That region is the temporal dead zone: §let§ and §const§ cannot be read before their own line. Old *var* was hoisted to the top of the scope, and a read before assignment was quietly *undefined*. That hid bugs. *let* throws a *ReferenceError* if you mention the name too early. Write the declaration first and the use after it.

## The sample, line by line

The sample is five lines.

§let count = 3;§

§count = count + 1;§

§const name = "Ada";§

§console.log(count);§

§console.log(name);§

The first line declares count and assigns the number 3. There is no type. The number 3 is an ordinary number value. The second line reads count, gets 3, adds 1, and stores 4. The equals sign is assignment, not comparison. If you forgot the right-hand side, the statement would be incomplete.

The third line declares the name name and binds it to the string Ada. §const§ means you may not later point that name at a different value. The fourth line prints the current value of count. It is 4, not 3, because the increment has already run. The fifth line prints Ada. The console therefore shows two lines: 4, then Ada.

Try separately, not as a continuation of the sample, the lines §const name = "Ada";§ and §name = "Bob";§. The second line throws *Assignment to constant variable*. The text Bob is not printed. The error is red text, not a warning from a compiler beforehand. Remove the forbidden assignment so the program can reach its prints again.

## Rules that are easy to get wrong

- One equals sign assigns. Two compare with type conversion, three compare value and type. Comparisons belong to later chapters, but do not use assignment in their place.
- §let count = 3;§ and a later §count = 4;§ is allowed. §const name = "Ada";§ and a later §name = "Bob";§ is not.
- *var* stays visible outside a block in ways you do not want. A *var* declared inside a block can still be read after the block. §let§ and §const§ stay in the block. Do not copy old *var* examples.
- Reading a name before its declaration line is a *ReferenceError*, not a quiet *undefined*. Declare first.
- §let count;§ with no assignment is an existing name whose value is *undefined*. That is not the same as a misspelled name. A misspelling is a *ReferenceError*.

>> §const§ blocks a new assignment to the name. It does not freeze an object. Object fields come later. If §const cell = { voltage: 12 };§, the assignment §cell = { voltage: 13 };§ throws, but the field update §cell.voltage = 13;§ is allowed, because the name cell still refers to the same object.

## A second worked example

Measure a voltage and keep the resistance fixed. Write:

§let voltage = 12;§

§voltage = voltage + 1;§

§const resistance = 220;§

§console.log(voltage);§

§console.log(resistance);§

At the start, U is 12 V. The second line reads 12, adds 1, and stores 13. In prose you say U rose from 12 V to 13 V. The resistance is 220 ohm, and §const§ keeps the name resistance at 220. The console prints 13 and then 220. The numbers do not contain units. V and ohm are your reading of the numbers, unless a separate string says them aloud.

If the measurement is corrected back, you write §voltage = 12;§. That is legal, because voltage was declared with §let§. The attempt §resistance = 330;§ throws *Assignment to constant variable*. If the resistance really changes, the declaration used the wrong word: use §let resistance = 220;§ and then assign 330. Do not dodge the error by switching to *var*.

The same chapter can update a counter and a voltage, but keep the names apart. count is a quantity of items, voltage is U in volts. Do not reuse one name for both just because no type is written in front. The name is the only reminder of what the number means.

## How you check it

Run the sample. The first console line is 4 and the second is Ada. If you see 3, the increment did not run or you printed count too early. If you see the text Ada before the number, the lines are in the wrong order. If you see *undefined*, you printed a name that was never assigned.

Try the forbidden assignment in a separate run. Expect the red text *Assignment to constant variable*. If the program prints Bob, name was not §const§. If the error is a *ReferenceError*, the name is misspelled or was used before its declaration. Compare capitalisation. name and Name are different names.

In the voltage example you expect the numbers 13 and 220. Compute it yourself: 12 + 1 is 13. The resistance does not change, so the second number matches the declaration. If you see 12, you forgot the assignment §voltage = voltage + 1§. If you see 221, you added one to the wrong name.

When both runs match, stop. Do not leave a line in the file that throws on purpose unless you are studying that error. A throwing line prevents the prints that follow it.

## What this is not

This is not the C++ type system. The compiler will not stop you from storing a string in a name that held a number yesterday. §let voltage = 12;§ and later §voltage = "12 V";§ is allowed at run time, and it is usually a measurement bug. This course keeps one meaning in one name.

This is not the object chapter. Changing a field inside a §const§ object is only a preview. You are not building a class yet, and you are not building an array of methods.

This is not *var*-style JavaScript. In old browsers and old examples, *var* is hoisted and leaks out of a block. Do not copy that. If you see *var* on the web, translate it in your head to §let§ or §const§ before you type it into your own file.

This does not save values into the next run. When you run again, count starts at 3 once more. The 4 from the previous run is not remembered. The console text is a log, not the variable's state.
` },
  types: { fi: `
## Mitä tämä on, verrattuna C++:aan

C++:ssa tyyppi kuuluu nimeen. *int* on kokonaisluku, *double* on liukuluku, ja kääntäjä valittaa, jos sotket ne huolimattomasti. JavaScript on dynaamisesti tyypitetty. Tyyppi kuuluu arvolle, ei nimelle. Sama §let§-nimi voi saada ensin luvun ja myöhemmin merkkijonon. Kukaan ei estä sitä käännösvaiheessa, koska käännösvaihetta ei ole. §typeof§ kertoo, mitä arvoa nimi juuri nyt pitää.

Luvut ovat yhtä tyyppiä. Sanaa *int* ei ole. Myös 42 on tyyppiä number, ja number on IEEE-754-kaksoistarkkuuden liukuluku, sama ajatus kuin C++:n *double*. Kokonaisluku, joka mahtuu tarkasti, näyttää kokonaisluvulta, mutta kone käsittelee sen liukulukuna. Merkkijono on string, totuusarvo on boolean, ja lisäksi näet arvot *null* ja *undefined*. *undefined* tarkoittaa, että arvo puuttuu, koska sijoitusta ei tehty tai argumenttia ei annettu. *null* tarkoittaa, että ohjelmoija tallensi tyhjän tahallaan.

§Number("12")§ muuntaa merkkijonon luvuksi 12. §Number("12a")§ ei muunna osaa tekstistä. Tulos on *NaN*, not a number. *NaN* on silti tyyppiä number. Vertailu §NaN === NaN§ on epätosi. Käytä funktiota §Number.isNaN§, kun haluat tietää, onko arvo *NaN*. Älä käytä *parseInt*-funktiota tässä luvussa. Jos näet sen muualla, sille pitää antaa kantaluku 10 toisena argumenttina, koska ilman kantalukua vanha tulkinta saattoi käsitellä etunollan oktaalilukuna. §Number§ on tämän näytteen työkalu.

## Näyte rivi riviltä

Näyte tulostaa viisi riviä.

§console.log(typeof 42);§

§console.log(typeof "42");§

§console.log(typeof true);§

§console.log(Number("12"));§

§console.log(Number("12a"));§

Ensimmäinen rivi kysyy luvun 42 tyypin. Tuloste on number. Lainausmerkkejä ei ole luvun ympärillä, joten kyse ei ole tekstistä. Toinen rivi kysyy merkkijonon §"42"§ tyypin. Tuloste on string. Merkit ovat samat kuin luvussa 42, mutta tyyppi on eri. Kolmas rivi tulostaa boolean, koska *true* on totuusarvo eikä merkkijono eikä luku.

Neljäs rivi muuntaa tekstin §"12"§ luvuksi. Tuloste on 12. Viides rivi yrittää muuntaa tekstin §"12a"§. Kirjain a ei kuulu luvun kirjoitusasuun, joten tulos on NaN. Ohjelma ei heitä poikkeusta. Huono mittausnauha ei kaada ajuria. Se tuottaa arvon, joka pilaa myöhemmän laskun, jos et testaa sitä.

Viisi tulosteriviä ovat siis number, string, boolean, 12 ja NaN. Jos neljäs rivi näyttää merkkijonon, kutsu ei ole §Number§ vaan pelkkä teksti lainausmerkeissä. Jos viides rivi näyttää 12, jokin funktio leikkasi kirjaimen pois. §Number§ ei leikkaa. Se hylkää koko tekstin.

## Säännöt, jotka menevät helposti väärin

- 42 ja §"42"§ eivät ole sama arvo. §typeof§ erottaa ne. Myöhempi luku näyttää, että §==§ voi muuntaa ne samanlaisiksi ja että §===§ ei muunna.
- §0.1 + 0.2§ ei ole täsmälleen 0.3. Tämä on sama kaksoistarkkuuden raja kuin C++:n *double*-tyypillä. Tuloste voi näyttää pitkältä luvulta, joka on hiukan yli 0,3. Vertailu §(0.1 + 0.2) === 0.3§ on epätosi. Kokonaisluku 42 on tarkka. Binäärimurtoluku 0,1 ei ole.
- §typeof null§ on *"object"*. Se on kielen ensimmäisestä versiosta jäänyt virhe, ei kuvaus siitä, että *null* olisi olio. Testaa tyhjä näin: §value === null§.
- §NaN === NaN§ on epätosi. §Number.isNaN(Number("12a"))§ on tosi. Älä kirjoita ehtoa, joka vertaa *NaN*-arvoa itseensä.
- Tyhjä merkkijono §Number("")§ on 0. Puuttuva kenttä voi siis muuttua nollajännitteeksi, jos muunnat sen varomattomasti. *"12a"* on *NaN*, tyhjä teksti on 0. Ne ovat eri vikoja.

>> *NaN* ei kaada ohjelmaa itsestään. Jakolasku tai summa, jossa on *NaN*, pysyy *NaN*-arvona. Tulosta tyyppi ja itse arvo, kun mittaus näyttää uskomattomalta.

## Toinen laskettu esimerkki

Laboratoriossa jännite voi tulla tekstinä. Hyväksy pelkkä numero ja hylkää teksti, jossa on yksikkö kiinni samassa merkkijonossa. Kirjoita:

§console.log(Number("12"));§

§console.log(Number("12 V"));§

§console.log(Number.isNaN(Number("12 V")));§

Ensimmäinen kutsu tulostaa 12. Merkkijono §"12"§ on puhdas luku, joten U on 12 V, kun tulkitset luvun voltteina. Toinen kutsu tulostaa NaN. Välilyönti ja kirjain V eivät kuulu §Number§-muunnokseen. Kolmas kutsu tulostaa true, koska *NaN* tunnistetaan funktiolla eikä yhtäläisyysmerkillä.

Älä korjaa *"12 V"* leikkaamalla merkkejä vielä. Merkkijonoluku näyttää *slice*-työkalun. Tässä luvussa riittää nähdä, että muunnos joko onnistuu kokonaan tai tuottaa *NaN*. Jos näyte tulostaa 12 toisellakin rivillä, et antanut funktiolle merkkijonoa §"12 V"§. Jos ensimmäinen rivi on NaN, lainausmerkkien sisällä on ylimääräinen merkki.

Kun U lasketaan tästä luvusta eteenpäin, käytä muunnettua lukua, älä alkuperäistä tekstiä. Tekstin plus on myöhemmässä luvussa katenaatio, ei yhteenlasku. Väärä tyyppi näyttää usein järkevältä tulosteelta ja on silti väärä mittaus.

## Miten tarkistat tuloksen

Aja näyte. Viiden rivin pitää olla number, string, boolean, 12 ja NaN. Isoilla kirjaimilla on väliä tulosteessa *NaN*. Jos näet nan, se ei ole tämä arvo. Jos näet *object* ensimmäisellä rivillä, tulostit §typeof null§ etkä §typeof 42§.

Tarkista erikseen lauseke §0.1 + 0.2§. Älä ylläty, jos konsoli ei näytä tasan 0,3. Se ei ole ajurin vika eikä merkki siitä, että plus olisi rikki kokonaisluvuilla. Laske 12 + 1 edelleen päässäsi luvuksi 13. Murto-osien binääriesitys on eri asia kuin kokonaislukujen lasku.

Jännitetekstin ajossa odotat lukua 12, sitten NaN, sitten true. §Number.isNaN(12)§ on false. Jos kolmas rivi on false, testasit puhdasta lukua etkä epäonnistunutta muunnosta. Punainen poikkeus ei kuulu tähän näytteeseen. *NaN* on arvo, joka tulostuu tavallisella §console.log§-kutsulla.

## Mitä tämä ei ole

Tämä ei ole C++:n *int*. Et voi pyytää kokonaislukua, joka katkaisisi desimaalit automaattisesti. Et voi pyytää *float*-tyyppiä, joka olisi *double*-tyyppiä kapeampi. Kaikki tavalliset luvut ovat number.

Tämä ei ole merkkijonojen käsittelyluku. *slice*, kirjainkoko ja mallimerkkijono tulevat seuraavaksi. Tässä näet vain, että string ja number ovat eri tyyppejä ja että §Number§ yrittää ylittää rajan.

Tämä ei ole paikka, jossa *NaN* tarkoittaa nollaa. Nollajännite on luku 0, ja se on kelvollinen mittaustulos. *NaN* tarkoittaa, että luku ei syntynyt. Älä korvaa *NaN*-arvoa nollalla hiljaa, ellet ole päättänyt niin laboratorion ohjeessa ja tulosta päätöstä.

Tämä ei opeta *parseInt*-funktiota. Jos käytät sitä myöhemmin, anna kantaluku 10. Tässä luvussa muunnos on §Number§, ja epäonnistuminen on *NaN*, jonka tunnistat funktiolla §Number.isNaN§.

## Vielä kaksi muunnosta käsin

Kirjoita mittarin tyhjä kenttä ja nollajännite vierekkäin, jotta et sekoita niitä myöhemmin ehtoihin.

§console.log(Number(""));§

§console.log(Number("0"));§

§console.log(typeof Number("0"));§

Ensimmäinen rivi tulostaa 0, koska tyhjä merkkijono muuntuu nollaksi. Toinen rivi tulostaa myös 0, koska teksti §"0"§ on oikea luku. Kolmas rivi tulostaa number. Pelkkä tuloste 0 ei siis kerro, oliko kenttä tyhjä vai oliko U oikeasti 0 V. Säilytä alkuperäinen teksti, kunnes olet päättänyt, miten tyhjä kenttä käsitellään. Jos hävität tekstin heti §Number§-kutsun jälkeen, et enää erota näitä kahta tapausta.

Tarkista myös epäonnistunut muunnos ilman heittoa. §Number("12 V")§ on *NaN*, ja §typeof§ siitä on silti number. Tyypin nimi ei paljasta epäonnistumista. Vasta §Number.isNaN§ kertoo sen. Kirjoita molemmat tulostukset samaan ajoon kerran ja merkitse vihkoon: tyhjä teksti antaa 0, viallinen teksti antaa NaN, puhdas §"0"§ antaa luvun 0, jonka tyyppi on number. Sen jälkeen voit lukea ehtoluvun niin, että nolla on mittaustulos eikä automaattisesti virhe.
`, en: `
## What this is, compared with C++

In C++ the type belongs to the name. *int* is an integer, *double* is a floating-point number, and the compiler complains if you mix them carelessly. JavaScript is dynamically typed. The type belongs to the value, not to the name. The same §let§ name may hold a number first and a string later. Nothing stops that at compile time, because there is no compile step. §typeof§ reports what the name holds right now.

There is one number type. There is no word *int*. Even 42 has type number, and number is an IEEE-754 double-precision float, the same idea as a C++ *double*. An integer that fits exactly is printed like an integer, but the machine treats it as a float. A string is string, a truth value is boolean, and you also meet *null* and *undefined*. *undefined* means the value is missing because nothing was assigned or an argument was not passed. *null* means the programmer stored an empty value on purpose.

§Number("12")§ converts the string into the number 12. §Number("12a")§ does not convert a prefix of the text. The result is *NaN*, not a number. *NaN* still has type number. The comparison §NaN === NaN§ is false. Use §Number.isNaN§ when you need to know whether a value is *NaN*. Do not use *parseInt* in this chapter. If you see it elsewhere, you must pass radix 10 as the second argument, because without a radix an old reading could treat a leading zero as octal. §Number§ is the tool in this sample.

## The sample, line by line

The sample prints five lines.

§console.log(typeof 42);§

§console.log(typeof "42");§

§console.log(typeof true);§

§console.log(Number("12"));§

§console.log(Number("12a"));§

The first line asks for the type of the number 42. The print is number. There are no quotes around 42, so this is not text. The second line asks for the type of the string §"42"§. The print is string. The characters match the number 42, but the type does not. The third line prints boolean, because *true* is a truth value, not a string and not a number.

The fourth line converts the text §"12"§ into a number. The print is 12. The fifth line tries to convert the text §"12a"§. The letter a is not part of a numeric spelling, so the result is NaN. The program does not throw. A bad reading does not crash the runner. It produces a value that will spoil a later calculation if you do not test it.

The five lines are therefore number, string, boolean, 12, and NaN. If the fourth line looks like a string, the call is not §Number§ but the quoted text alone. If the fifth line shows 12, some function chopped the letter off. §Number§ does not chop. It rejects the whole text.

## Rules that are easy to get wrong

- 42 and §"42"§ are not the same value. §typeof§ separates them. A later chapter shows that §==§ can convert them to look alike and that §===§ does not convert.
- §0.1 + 0.2§ is not exactly 0.3. This is the same double-precision limit as a C++ *double*. The print may show a long number slightly over 0.3. The comparison §(0.1 + 0.2) === 0.3§ is false. The integer 42 is exact. The binary fraction 0.1 is not.
- §typeof null§ is *"object"*. That is a bug left from the first version of the language, not a description of *null* as an object. Test for empty like this: §value === null§.
- §NaN === NaN§ is false. §Number.isNaN(Number("12a"))§ is true. Do not write a condition that compares *NaN* with itself.
- The empty string §Number("")§ is 0. A missing field can therefore become a zero voltage if you convert it carelessly. *"12a"* is *NaN*, empty text is 0. Those are different faults.

>> *NaN* does not crash the program by itself. A division or a sum that meets *NaN* stays *NaN*. Print the type and the value when a measurement looks unbelievable.

## A second worked example

In the lab, a voltage may arrive as text. Accept a bare numeral and reject text that has the unit glued into the same string. Write:

§console.log(Number("12"));§

§console.log(Number("12 V"));§

§console.log(Number.isNaN(Number("12 V")));§

The first call prints 12. The string §"12"§ is a pure numeral, so U is 12 V when you read the number as volts. The second call prints NaN. The space and the letter V are not part of a §Number§ conversion. The third call prints true, because *NaN* is detected by a function, not by an equals sign.

Do not repair *"12 V"* by cutting characters yet. The strings chapter shows *slice*. Here it is enough to see that conversion either succeeds completely or produces *NaN*. If your run prints 12 on the second line as well, you did not pass the string §"12 V"§. If the first line is NaN, an extra character is inside the quotes.

When U is computed from here on, use the converted number, not the original text. A plus on text is concatenation in the next chapter, not addition. The wrong type often prints a line that looks plausible and is still the wrong measurement.

## How you check it

Run the sample. The five lines must be number, string, boolean, 12, and NaN. Capitalisation matters in the print *NaN*. If you see nan, that is not this value. If you see *object* on the first line, you printed §typeof null§ rather than §typeof 42§.

Check the expression §0.1 + 0.2§ on its own. Do not be surprised if the console does not show 0.3 exactly. That is not a broken runner, and it is not a sign that plus is broken for integers. 12 + 1 is still 13 when you compute it. The binary form of a fraction is a different matter from whole-number arithmetic.

On the voltage-text run you expect 12, then NaN, then true. §Number.isNaN(12)§ is false. If the third line is false, you tested a clean number instead of a failed conversion. A red exception does not belong to this sample. *NaN* is a value printed by an ordinary §console.log§ call.

## What this is not

This is not a C++ *int*. You cannot ask for an integer type that truncates decimals automatically. You cannot ask for a *float* that is narrower than *double*. Every ordinary number is number.

This is not the string-handling chapter. *slice*, letter case, and template strings come next. Here you only see that string and number are different types and that §Number§ tries to cross the boundary.

This is not a place where *NaN* means zero. A voltage of zero is the number 0, and it is a valid measurement. *NaN* means the number was never formed. Do not quietly replace *NaN* with zero unless the lab instructions tell you to and you print that decision.

This does not teach *parseInt*. If you use it later, pass radix 10. In this chapter the conversion is §Number§, and failure is *NaN*, which you detect with §Number.isNaN§.
` },
  strings: { fi: `
## Mitä tämä on, verrattuna C++:aan

Merkkijono on tekstiä. C++:n *std::string* on muutettavissa: voit kirjoittaa merkin päälle olemassa olevaan olioon. JavaScriptin merkkijono on muuttumaton. Mikään metodi ei vaihda merkkejä vanhan merkkijonon sisällä. Metodi palauttaa uuden merkkijonon, ja vanha jää ennalleen, jos et sijoita tulosta nimeen.

Plus yhdistää tekstiä, kun vähintään yksi puoli on merkkijono. §"U = " + 12§ tuottaa tekstin U = 12. Luku muunnetaan merkeiksi vasta tässä operaatiossa. Jos molemmat puolet ovat lukuja, plus on yhteenlasku. Järjestys ratkaisee. §12 + 3 + " V"§ laskee ensin 15 ja tekee sitten tekstin 15 V. §"U = " + 12 + 3§ tekee ensin tekstin U = 12 ja liittää sitten merkin 3, joten tulos on U = 123. Sulkeet pakottavat summan: §"U = " + (12 + 3) + " V"§ on U = 15 V.

Pituus §length§ laskee UTF-16-koodiyksiköitä. Se ei ole tavujen määrä, eikä se ole aina se, mitä silmä kutsuu merkiksi. Tavallinen kirjain on yksi yksikkö, joten §"ohjelmointi".length§ on 12. Jotkut emojit tarvitsevat kaksi koodiyksikköä. Älä käytä pituutta tavulaskurina, kun tallennat mittausta. Kurssin suomenkieliset sanat tässä näytteessä ovat yksinkertaisia kirjaimia, joten pituus vastaa kirjainten määrää.

## Näyte rivi riviltä

Näyte rakentaa rivin kurssin nimestä ja opintopisteistä, sitten leikkaa alkuosan ja vaihtaa kirjaimet isoiksi.

§const course = "ohjelmointi";§

§const points = 5;§

§console.log(course + ": " + points + " op");§

§console.log(course.slice(0, 5));§

§console.log(course.toUpperCase());§

Ensimmäiset kaksi riviä tallentavat tekstin ohjelmointi ja luvun 5. Kolmas rivi käyttää plus-muotoa. Se liittää nimen, merkit kaksoispiste ja välilyönti, luvun 5 merkeiksi muutettuna sekä lopun välilyönti, o ja p. Konsoli tulostaa ohjelmointi: 5 op.

Sama rivi voidaan kirjoittaa mallimerkkijonona. Mallimerkkijono on teksti backtick-lainausmerkkien välissä, ei tavallisissa lainausmerkeissä. Sen sisällä saa olla upotettu lauseke. Kirjoitat paikanmerkin nimelle course, sitten merkit kaksoispiste ja välilyönti, sitten paikanmerkin nimelle points, sitten välilyönnin ja kirjaimet op. Paikanmerkki kirjoitetaan sanoin dollar-brace course: dollarimerkki ja sen jälkeen aaltosulkeet nimen ympärillä. Tätä merkkiyhdistelmää ei näytetä tässä luvussa lähdekoodina, jotta sitä ei sekoita muihin merkkeihin. Ajuri tulostaa mallimerkkijonostakin rivin ohjelmointi: 5 op. Plus-muoto on se, jonka kirjoitat näytteeseen nyt.

§slice(0, 5)§ ottaa merkit indekseistä 0, 1, 2, 3 ja 4. Loppuindeksi on ulkopuolella, kuten C++:n puoliavoin väli. Viisi ensimmäistä kirjainta sanasta ohjelmointi ovat ohjel. Tuloste on ohjel. Alkuperäinen course ei lyhene.

§toUpperCase§ palauttaa uuden merkkijonon, jossa kirjaimet ovat isoja. Tuloste on OHJELMOINTI. Nimi course osoittaa yhä pieneen tekstiin ohjelmointi, koska et sijoittanut tulosta takaisin. Jos haluat säilyttää isot kirjaimet, kirjoita §const title = course.toUpperCase();§.

## Säännöt, jotka menevät helposti väärin

- Merkkijono ei muutu paikallaan. §course.toUpperCase()§ ilman sijoitusta ei vaihda coursen arvoa. Tulosta paluuarvo tai tallenna se.
- §slice§ ei heitä, jos loppu on pituuden tuolla puolen. Se leikkaa siihen asti, mitä on jäljellä. Vaihdettu järjestys, jossa alku on suurempi kuin loppu, antaa tyhjän merkkijonon.
- Indeksi 0 on ensimmäinen merkki. §slice(0, 5)§ ei ole viisi merkkiä indeksistä 1. Se on viisi merkkiä alusta.
- Plus merkkijonon kanssa katenaatioi. Laita summa sulkeisiin, jos sama lauseke sekä laskee että rakentaa nimikkeen.
- §length§ ei kerro tavuja levyllä. Älä varaa puskuria sen mukaan niin kuin C-merkkijonossa, jossa lopussa on nollatavu.

>> Mallimerkkijonon paikanmerkki on dollar-brace ja nimi, ei plus. Jos backtick-lainaus puuttuu, paikanmerkki ei toimi. Kirjoita näyte plus-muodolla, kunnes tunnistat backtick-merkin näppäimistöltä.

## Toinen laskettu esimerkki

Rakenna mittausnimike pelkällä plussalla. U on 12 V.

§const voltage = 12;§

§const label = "U = " + voltage + " V";§

§console.log(label);§

§console.log(label.length);§

Ensimmäinen rivi tallentaa luvun 12. Toinen rakentaa merkkijonon. Vasen puoli on tekstiä, joten 12 muuttuu merkeiksi ja kirjain V liitetään perään. label on U = 12 V. Kolmas rivi tulostaa sen. Neljäs rivi tulostaa pituuden. Merkkejä on kahdeksan: U, välilyönti, =, välilyönti, 1, 2, välilyönti, V. Laske ne, jos pituus yllättää. Yksikkö on osa tekstiä, ei luvun tyyppiä.

Jos kirjoitat §"U = " + voltage + 1§, tulos on U = 121 eikä U = 13 V. Plus ei palaa yhteenlaskuun sen jälkeen, kun vasen puoli on jo merkkijono. Korjaus on §"U = " + (voltage + 1) + " V"§, ja se tulostaa U = 13 V. Tämä on sama ansa kuin kurssirivin pisteiden kanssa, ja mittauksessa se väärentää U:n.

Nimike ei päivity, jos muutat voltagea myöhemmin. label on uusi merkkijono, kopio arvoista rakennushetkellä. Rakenna label sen jälkeen, kun U on lopullinen, tai rakenna se uudelleen ennen tulostusta.

## Miten tarkistat tuloksen

Aja näyte. Kolme riviä ovat ohjelmointi: 5 op, sitten ohjel, sitten OHJELMOINTI. Jos ensimmäinen rivi on ohjelmointi: 5op ilman välilyöntiä, merkkijonosta §" op"§ puuttuu välilyönti. Jos näet 5op liimattuna pisteisiin ilman kaksoispistettä, plus-lausekkeesta puuttuu osa.

Toinen rivi on tasan viisi kirjainta. Jos näet ohjelm, loppuindeksi oli 6, koska väli on puoliavoin ja kuudes merkki olisi indeksissä 5. Jos näet OHJEL, leikkasit vasta isojen kirjainten jälkeen tai leikkasit väärää nimeä.

Jännitenimikkeen ajo tulostaa U = 12 V. Pituus on 8. Jos pituus on 7, yksi välilyönti puuttuu. Jos teksti on U = 12V, välilyönti ennen V:tä puuttuu. Punaista poikkeusta ei pitäisi näkyä. Väärä plusjärjestys tuottaa väärän tekstin, ei virhettä.

## Mitä tämä ei ole

Tämä ei ole C++:n muutettava *string*, jonka yhden merkin voi vaihtaa hakasulkeilla. Et kirjoita §course[0] = "O"§ ja odota, että nimi päivittyy. Merkkitaulukon kirjoitus kuuluu toiseen kieleen.

Tämä ei ole tavutaulukko. §length§ ei ole *sizeof*. Emojin kahden koodiyksikön pituus on sivuhuomio, ei tehtävä. Älä rakenna mittauskoodia emojien varaan.

Tämä ei näytä mallimerkkijonon lähdemerkkejä näytteessä. Tiedät, että backtick-lainaus voi upottaa lausekkeen, ja tiedät plus-muodon, joka tulostaa saman rivin. Paikanmerkki kuvataan sanoina dollar-brace course, ei koodimerkkeinä.

Tämä ei lue tiedostoa eikä verkkoa. Merkkijono syntyy lainausmerkeistä tai laskusta. Konsoli näyttää tuloksen, mutta tulos ei palaa automaattisesti muuttujaan.

## Nimike kahdesta mitasta

Rakenna rivi, jossa on sekä jännite että resistanssi, ja laske pituus käsin ennen ajoa. U on 12 V ja resistanssi on 220 ohmia. Yksiköt elävät tekstissä.

§const uText = "U = " + 12 + " V";§

§const rText = "R = " + 220 + " ohm";§

§console.log(uText);§

§console.log(rText);§

Ensimmäinen tuloste on U = 12 V. Toinen on R = 220 ohm. Välilyönnit ovat osa pituutta. U-rivillä merkkejä on kahdeksan, kuten edellisessä esimerkissä. R-rivillä merkit ovat R, välilyönti, =, välilyönti, 2, 2, 0, välilyönti, o, h, m. Pituus on 11. Jos konsoli näyttää 10, yksi välilyönti puuttuu. Jos näet R = 220ohm, välilyönti ennen sanaa ohm unohtui lainausmerkeistä.

Älä yhdistä lukuja ennen tekstiä vahingossa. §12 + 220 + " V"§ on 232 V, koska plus ehtii laskea. §"U = " + 12 + 220§ on U = 12220, koska plus ehtii muuttua katenaatioksi. Kun nimikkeessä on kaksi lukua, laske tarvittava summa sulkeissa tai rakenna luvut erillisiksi merkkijonoiksi. Tulosta molemmat rivit ja vertaa niitä vihkon lauseeseen merkki kerrallaan, mukaan lukien välilyönti yksikön edessä.
`, en: `
## What this is, compared with C++

A string is text. A C++ *std::string* is mutable: you can overwrite a character inside the existing object. A JavaScript string is immutable. No method changes the characters inside the old string. A method returns a new string, and the old one stays as it was unless you assign the result to a name.

Plus joins text when at least one side is a string. §"U = " + 12§ produces the text U = 12. The number is turned into characters only for that operation. If both sides are numbers, plus is addition. Order decides. §12 + 3 + " V"§ adds to 15 first and then builds the text 15 V. §"U = " + 12 + 3§ first builds the text U = 12 and then appends the character 3, so the result is U = 123. Parentheses force the sum: §"U = " + (12 + 3) + " V"§ is U = 15 V.

The property §length§ counts UTF-16 code units. It is not a byte count, and it is not always what the eye calls a character. An ordinary letter is one unit, so §"ohjelmointi".length§ is 12. Some emoji need two code units. Do not use length as a byte counter when you store a measurement. The Finnish words in this sample are simple letters, so the length matches the letter count.

## The sample, line by line

The sample builds a line from a course name and a point count, then cuts a prefix and switches the letters to upper case.

§const course = "ohjelmointi";§

§const points = 5;§

§console.log(course + ": " + points + " op");§

§console.log(course.slice(0, 5));§

§console.log(course.toUpperCase());§

The first two lines store the text ohjelmointi and the number 5. The third line uses the plus form. It joins the name, the characters colon and space, the number 5 turned into characters, and a final space plus the letters op. The console prints ohjelmointi: 5 op.

The same line can be written as a template string. A template string is text between backtick quotes, not ordinary quotes. It may contain an embedded expression. You write a placeholder for course, then the characters colon and space, then a placeholder for points, then a space and the letters op. The placeholder is described in words as dollar-brace course: a dollar sign and then braces around the name. That character pair is not shown as source in this chapter, so it is not confused with other marks. A template string also prints ohjelmointi: 5 op. The plus form is the one you type in the sample now.

§slice(0, 5)§ takes the characters at indexes 0, 1, 2, 3, and 4. The end index is exclusive, like a half-open range in C++. The first five letters of ohjelmointi are ohjel. The print is ohjel. The original course does not shrink.

§toUpperCase§ returns a new string whose letters are capitals. The print is OHJELMOINTI. The name course still refers to the lower-case text ohjelmointi, because you did not assign the result back. If you need to keep the capitals, write §const title = course.toUpperCase();§.

## Rules that are easy to get wrong

- A string does not change in place. §course.toUpperCase()§ without an assignment does not change the value of course. Print the return value or store it.
- §slice§ does not throw when the end is past the length. It cuts through whatever remains. A reversed range, where the start is greater than the end, returns an empty string.
- Index 0 is the first character. §slice(0, 5)§ is not five characters starting at index 1. It is five characters from the start.
- Plus with a string concatenates. Put a sum in parentheses if the same expression both calculates and builds a label.
- §length§ does not tell you bytes on disk. Do not size a buffer from it the way you would with a C string that ends in a zero byte.

>> A template-string placeholder is dollar-brace and a name, not plus. If the backtick quote is missing, the placeholder does not run. Type the sample with plus until you can find the backtick key.

## A second worked example

Build a measurement label with plus only. U is 12 V.

§const voltage = 12;§

§const label = "U = " + voltage + " V";§

§console.log(label);§

§console.log(label.length);§

The first line stores the number 12. The second builds a string. The left side is text, so 12 becomes characters and the letter V is appended. label is U = 12 V. The third line prints it. The fourth line prints the length. There are eight characters: U, space, =, space, 1, 2, space, V. Count them if the length surprises you. The unit is part of the text, not part of the number's type.

If you write §"U = " + voltage + 1§, the result is U = 121 and not U = 13 V. Plus does not switch back to addition after the left side has become a string. The repair is §"U = " + (voltage + 1) + " V"§, and that prints U = 13 V. This is the same trap as the course points, and in a measurement it forges U.

The label does not update if you change voltage later. label is a new string, a copy of the values at the moment it was built. Build label after U is final, or build it again before you print.

## How you check it

Run the sample. The three lines are ohjelmointi: 5 op, then ohjel, then OHJELMOINTI. If the first line is ohjelmointi: 5op with no space, the string §" op"§ is missing its space. If you see the points glued on without a colon, part of the plus expression is missing.

The second line is exactly five letters. If you see ohjelm, the end index was 6, because the range is half-open and the sixth character would be at index 5. If you see OHJEL, you sliced after the upper-case conversion or you sliced the wrong name.

The voltage-label run prints U = 12 V. The length is 8. If the length is 7, one space is missing. If the text is U = 12V, the space before V is missing. You should not see a red exception. A wrong plus order produces the wrong text, not an error.

## What this is not

This is not a mutable C++ *string* whose single character you overwrite with brackets. You do not write §course[0] = "O"§ and expect the name to update. Writing into a character buffer belongs to the other language.

This is not a byte array. §length§ is not *sizeof*. The two-unit length of an emoji is a side note, not an assignment. Do not build measurement code around emoji.

This chapter does not show the source marks of a template string in the sample. You know that backtick quotes can embed an expression, and you know the plus form that prints the same line. The placeholder is described in words as dollar-brace course, not as code marks.

This does not read a file or the network. A string comes from quotes or from a calculation. The console shows the result, but the result does not travel back into a variable on its own.
` },
  if: { fi: `
## Mitä tämä on, verrattuna C++:aan

Ehto näyttää C++:lta. §if§, §else if§ ja §else§ valitsevat yhden haaran. Aaltosulkeet rajaavat lohkon samalla tavalla. Yhden lauseen haaran saa kirjoittaa ilman sulkeita, mutta sulkeet estävät sen virheen, jossa seuraava rivi näyttää kuuluvaan ehtoon eikä kuulu. Kurssilla sulkeet ovat oletus heti, kun haarassa on enemmän kuin yksi lause.

Vertailu, jota käytät ehdoissa, on §===§. Se vertaa arvoa ja tyyppiä. §==§ muuntaa tyyppejä ensin ja on ansa. §1 == "1"§ on tosi, koska merkkijono muunnetaan luvuksi. §1 === "1"§ on epätosi, koska number ja string ovat eri tyyppejä. Mittauksessa luku 12 ja teksti §"12"§ eivät ole sama asia, vaikka ne näyttävät samalta konsolissa.

Yksi yhtäläisyysmerkki sijoittaa. Jos kirjoitat sen §if§-sulkeisiin, ohjelma sijoittaa ensin ja käyttää sijoitetun arvon totuutta ehtona. §if (score = 15)§ asettaa pistemääräksi 15 ja haara otetaan, koska 15 on tosi. Alkuperäinen pistemäärä katoaa. Kääntäjä ei varoita. Tämä on klassinen bugi, ja se näyttää vertailulta vain siksi, että C++ käyttää samaa merkkiä.

## Näyte rivi riviltä

Näyte luokittelee laboratorion pistemäärän ja näyttää sitten kaksi vertailua.

§const score = 12;§

§if (score >= 15) console.log("hyvaksytty");§

§else if (score >= 10) console.log("täydennettävä");§

§else console.log("hylätty");§

§console.log(1 == "1");§

§console.log(1 === "1");§

score on 12. Ensimmäinen ehto kysyy, onko 12 vähintään 15. Ei ole, joten haaraa hyvaksytty ei tulosteta. Toinen ehto kysyy, onko 12 vähintään 10. On, joten konsoli tulostaa täydennettävä. Else-haaraa ei ajeta. Rajat ovat tärkeitä. 15 on hyväksytty, 10 on täydennettävä, 9 on hylätty. 12 osuu keskimmäiseen luokkaan.

Seuraava rivi tulostaa true, koska §==§ muuntaa merkkijonon §"1"§ luvuksi 1 ja luvut ovat yhtä suuret. Viimeinen rivi tulostaa false, koska tyypit eivät täsmää. Näytteen kolme tulosteriviä ovat siis täydennettävä, true ja false. Sana hyvaksytty on näytteessä ilman ä-kirjainta juuri tässä merkkijonossa. Kopioi se merkki merkiltä, jos vertaat tulostetta.

Ilman aaltosulkeita koko if-ketju on yksi rakenne. Älä työnnä ylimääräistä lausetta else if -rivin ja else-rivin väliin. Ylimääräinen lause katkaisee ketjun, ja seuraava else jää ilman if-paria. Se on syntaksivirhe.

## Säännöt, jotka menevät helposti väärin

- Käytä §===§ ja §!==§. Jätä §==§ ja §!=§ pois omasta koodista, kunnes osaat sanoa ääneen, mikä muunnos tapahtuu.
- §if (score = 15)§ sijoittaa. Ehto ei kysy, onko pistemäärä 15. Se muuttaa pistemäärän.
- Nämä arvot ovat falsy: 0, §""§, *null*, *undefined*, *NaN* ja *false*. Muut tavalliset arvot ovat truthy. Merkkijono §"0"§ on truthy, koska se ei ole tyhjä teksti. Luku 0 on falsy.
- Älä kirjoita §if (voltage)§ tarkoittamaan, että jännite on mitattu. U = 0 V on kelvollinen tulos, ja ehto hylkää sen. Kirjoita §if (voltage !== undefined)§ tai vertaa rajoihin.
- §NaN§ ei ole yhtä suuri kuin mikään, ei edes kuin *NaN*. Epäonnistunut §Number§-muunnos ei läpäise ehtoa §voltage === voltage§. Käytä §Number.isNaN§.

>> Rajat kuuluvat sille haaralle, jonka kirjoitat. §>= 15§ hyväksyy tasan 15. Jos vaihdat sen muotoon §> 15§, pistemäärä 15 putoaa täydennettäväksi. Lue epäyhtälö ääneen ennen kuin ajat.

## Toinen laskettu esimerkki

Hyväksymisraja kannattaa käydä kolmella pistemäärällä, ei vain näytteen luvulla 12. Pidä sama ketju ja vaihda vain score.

Kun score on 15, ensimmäinen ehto on tosi ja tuloste on hyvaksytty. Keskimmäistä haaraa ei katsota, vaikka 15 olisi myös vähintään 10. Järjestys ratkaisee. Kun score on 9, molemmat epäyhtälöt ovat epätosia ja tuloste on hylätty. Kun score on 10, tuloste on täydennettävä, sama luokka kuin luvulla 12. Kirjoita nämä kolme ajoa vierekkäin muistiinpanoon, jotta rajat eivät jää yhden esimerkin varaan.

Toinen mittaus käyttää jännitettä, koska 0 V ei saa kadota. Hyväksy 12 voltin kisko, jos U on välillä 11,5 V ja 12,5 V.

§const voltage = 0;§

§if (voltage >= 11.5 && voltage <= 12.5) console.log("kisko ok");§

§else console.log("kisko ei ok");§

U on 0 V, joten ehto on epätosi ja tuloste on kisko ei ok. Se on oikein: nollajännite ei ole 12 voltin kisko. Huomaa, että ehto ei ole §if (voltage)§. Jos kirjoitat pelkän nimen, 0 on falsy ja haara on sama sattumalta, mutta §voltage = 12§ toimisi ja tyhjä *undefined* sekoittuisi nollaan eri tavalla kuin rajat. Rajat sanovat, mitä mittaus tarkoittaa. Pelkkä totuusarvo ei sano.

## Miten tarkistat tuloksen

Aja näyte. Ensimmäinen rivi on täydennettävä, toinen true ja kolmas false. Jos näet hyvaksytty, score on vähintään 15 tai sijoitit ehdon sisällä. Jos näet hylätty, score on alle 10. Jos näet true ja true, jälkimmäinen vertailu on vahingossa §==§.

Tarkista kielletty sijoitus erillisessä ajossa ja palauta score sen jälkeen. Jos pistemäärä muuttuu ennen tulostusta, if-rivillä on yksi yhtäläisyysmerkki. Etsi se ennen kuin muutat rajoja.

Jänniteajossa luku 0 tulostaa kisko ei ok. Vaihda kokeeksi luvuksi 12. Tulosteen pitää vaihtua muotoon kisko ok. Vaihda luvuksi 12,6. Tuloste on taas kisko ei ok, koska yläraja on 12,5. Jos molemmat tulostavat saman rivin, ehto ei lue voltage-nimeä.

## Mitä tämä ei ole

Tämä ei ole C++:n *bool*, joka olisi eri tyyppi kuin luku kaikissa operaatioissa. JavaScriptissä ehto hyväksyy minkä tahansa arvon ja kysyy, onko se truthy. Siksi 0 katoaa helposti.

Tämä ei ole kytkinlause. *switch* jää myöhemmäksi. Älä rakenna sitä, jos if-ketju riittää kolmelle luokalle.

Tämä ei korjaa tyyppiä puolestasi. §===§ epäonnistuu, jos vasen puoli on luku ja oikea on teksti. Muunna §Number§-funktiolla ennen rajaa, tai vertaa tekstiä tekstiin. Älä löysennä vertailua muotoon §==§ vain siksi, että ehto alkaa mennä läpi.

Tämä ei ole silmukka. Yksi if valitsee haaran kerran. Pistemäärän kysyminen uudelleen jokaiselle opiskelijalle on myöhempi luku.

## Nolla ja merkkijono nolla

Kirjoita kaksi ehtoa, jotka näyttävät samalta ja eivät ole. Toisessa arvona on luku 0, toisessa teksti §"0"§. Molemmat voivat tulla mittalaitteelta, jos muunnos unohtuu.

§const reading = 0;§

§const text = "0";§

§if (reading) console.log("luku totta");§

§else console.log("luku falsy");§

§if (text) console.log("teksti totta");§

§else console.log("teksti falsy");§

Luku 0 on falsy, joten ensimmäinen tuloste on luku falsy. Merkkijono §"0"§ ei ole tyhjä, joten se on truthy ja toinen tuloste on teksti totta. Jos olisit käyttänyt tätä ehtoa jännitteeseen, U = 0 V katoaisi ja teksti 0 menisi läpi. Raja §reading === 0§ on tosi luvulle 0 ja epätosi tekstille §"0"§, koska §===§ ei muunna tyyppiä. Käytä rajaa, kun nolla on sallittu mittaustulos.

Aja nämä neljä riviä kerran ja jätä ne pois varsinaisesta näytteestä, jotta näytteen tuloste pysyy riveinä täydennettävä, true ja false. Lisäajo on tarkistus, ei uusi tehtävänanto. Jos molemmat haarat tulostavat saman sanan, katso, kumpaan nimeen ehto viittaa. reading ja text eivät ole sama tyyppi, vaikka konsoli näyttää kummassakin nollan näköisen merkin.
`, en: `
## What this is, compared with C++

A condition looks like C++. §if§, §else if§, and §else§ choose one branch. Braces mark a block in the same way. A one-statement branch may omit braces, but braces prevent the mistake where the next line looks like it belongs to the condition and does not. On this course, braces are the default as soon as a branch has more than one statement.

The comparison you use in conditions is §===§. It compares value and type. §==§ converts types first and is a trap. §1 == "1"§ is true, because the string is converted to a number. §1 === "1"§ is false, because number and string are different types. In a measurement the number 12 and the text §"12"§ are not the same thing, even when they look alike on the console.

One equals sign assigns. If you write it inside the parentheses of §if§, the program assigns first and then uses the truth of the assigned value as the condition. §if (score = 15)§ sets the score to 15 and takes the branch, because 15 is truthy. The original score is gone. There is no compiler warning. This is a classic bug, and it looks like a comparison only because C++ uses the same character.

## The sample, line by line

The sample classifies a lab score and then shows two comparisons.

§const score = 12;§

§if (score >= 15) console.log("hyvaksytty");§

§else if (score >= 10) console.log("täydennettävä");§

§else console.log("hylätty");§

§console.log(1 == "1");§

§console.log(1 === "1");§

score is 12. The first condition asks whether 12 is at least 15. It is not, so the branch hyvaksytty is not printed. The second condition asks whether 12 is at least 10. It is, so the console prints täydennettävä. The else branch does not run. The boundaries matter. 15 is accepted, 10 needs more work, 9 fails. 12 lands in the middle class.

The next line prints true, because §==§ converts the string §"1"§ to the number 1 and the numbers match. The last line prints false, because the types do not match. The three output lines are therefore täydennettävä, true, and false. The word hyvaksytty is spelled without the Finnish ä in this particular string. Copy it character by character if you compare output.

Without braces, the whole if chain is one structure. Do not push an extra statement between the else if line and the else line. An extra statement breaks the chain, and the following else has no if to pair with. That is a syntax error.

## Rules that are easy to get wrong

- Use §===§ and §!==§. Leave §==§ and §!=§ out of your own code until you can say aloud which conversion happens.
- §if (score = 15)§ assigns. The condition does not ask whether the score is 15. It changes the score.
- These values are falsy: 0, §""§, *null*, *undefined*, *NaN*, and *false*. Other ordinary values are truthy. The string §"0"§ is truthy, because it is not empty text. The number 0 is falsy.
- Do not write §if (voltage)§ to mean that a voltage was measured. U = 0 V is a valid result, and the condition rejects it. Write §if (voltage !== undefined)§ or compare against limits.
- §NaN§ is not equal to anything, not even to *NaN*. A failed §Number§ conversion does not pass the test §voltage === voltage§. Use §Number.isNaN§.

>> A boundary belongs to the branch you wrote. §>= 15§ accepts exactly 15. If you change it to §> 15§, a score of 15 falls through to täydennettävä. Read the inequality aloud before you run.

## A second worked example

A pass mark should be walked with three scores, not only with the sample value 12. Keep the same chain and change only score.

When score is 15, the first condition is true and the print is hyvaksytty. The middle branch is not inspected, even though 15 is also at least 10. Order decides. When score is 9, both inequalities are false and the print is hylätty. When score is 10, the print is täydennettävä, the same class as 12. Write these three runs in your notes so the limits do not rest on a single example.

A second measurement uses voltage, because 0 V must not disappear. Accept a 12 volt rail when U is between 11.5 V and 12.5 V.

§const voltage = 0;§

§if (voltage >= 11.5 && voltage <= 12.5) console.log("kisko ok");§

§else console.log("kisko ei ok");§

U is 0 V, so the condition is false and the print is kisko ei ok. That is correct: a zero voltage is not a 12 volt rail. Notice that the condition is not §if (voltage)§. If you write the name alone, 0 is falsy and the branch happens to match, but a later §voltage = 12§ would pass and a missing *undefined* would not be separated from zero the way limits separate them. Limits say what the measurement means. A bare truth test does not.

## How you check it

Run the sample. The first line is täydennettävä, the second is true, and the third is false. If you see hyvaksytty, score is at least 15 or you assigned inside the condition. If you see hylätty, score is below 10. If you see true and true, the second comparison is accidentally §==§.

Check the forbidden assignment in a separate run and restore score afterwards. If the score changes before the print, the if line has one equals sign. Find it before you edit the limits.

On the voltage run, the number 0 prints kisko ei ok. Change the value to 12 as a trial. The print must become kisko ok. Change it to 12.6. The print is kisko ei ok again, because the upper limit is 12.5. If both runs print the same line, the condition is not reading the name voltage.

## What this is not

This is not a C++ *bool* that stays a different type from a number in every operator. In JavaScript a condition accepts any value and asks whether it is truthy. That is why 0 disappears so easily.

This is not a switch. *switch* can wait. Do not build one when an if chain covers three classes.

This does not repair a type for you. §===§ fails when the left side is a number and the right side is text. Convert with §Number§ before the limit, or compare text with text. Do not loosen the comparison to §==§ just so the condition starts passing.

This is not a loop. One if chooses a branch once. Asking the score again for every student is a later chapter.
` },
  loops: { fi: `
## Mitä tämä on, verrattuna C++:aan

Silmukka toistaa lauseita. Laskuri-*for* näyttää C++:lta: §for (let i = 0; i < n; i++)§. Esittely, ehto ja päivitys ovat sulkeissa, runko on aaltosulkeissa. Käytä §let§ laskurissa. *var* vuotaisi laskurin silmukan ulkopuolelle.

§for...of§ käy läpi arvot ilman indeksiä. Se vastaa C++:n range-for-silmukkaa. §for (const name of names)§ antaa vuorollaan jokaisen merkkijonon taulukosta. Indeksiä ei synny, ellet tarvitse sitä. Jos tarvitset paikan, käytä laskuri-*for*-silmukkaa.

§for...in§ käy avaimia, ei arvoja. Taulukossa avaimet ovat merkkijonot §"0"§ ja §"1"§, ja mukaan voi tulla perittyjä nimiä. Se on väärä työkalu taulukon alkioille. Älä kopioi sitä mallista, joka tulostaa listan mittauksia. *while* toistaa, kunnes ehto on epätosi. *break* poistuu silmukasta heti. *continue* hyppää jäljellä olevan rungon yli ja aloittaa seuraavan kierroksen.

## Näyte rivi riviltä

Näyte tulostaa kaksi nimeä ja sitten lähtölaskennan.

§const names = ["Aino", "Leevi"];§

§for (const name of names) console.log(name);§

§let n = 3;§

§while (n > 0) { console.log(n); n = n - 1; }§

Ensimmäinen rivi rakentaa taulukon, jossa on kaksi merkkijonoa. Hakasulkeet tekevät taulukon, pilkku erottaa alkiot. Toinen rivi käy alkiot. Ensimmäisellä kierroksella name on Aino ja konsoli tulostaa Aino. Toisella kierroksella name on Leevi ja konsoli tulostaa Leevi. Indeksiä ei tulosteta, koska §for...of§ ei anna sitä.

Kolmas rivi asettaa n arvoksi 3. While-ehto kysyy, onko n suurempi kuin 0. On, joten runko tulostaa 3 ja sijoittaa n arvoksi 2. Ehto tarkistetaan uudelleen. Runko tulostaa 2 ja asettaa n arvoksi 1. Runko tulostaa 1 ja asettaa n arvoksi 0. Ehto §0 > 0§ on epätosi, joten silmukka päättyy. Konsolin rivit ovat Aino, Leevi, 3, 2 ja 1.

Jos unohdat rivin §n = n - 1§, ehto pysyy totena. Silmukka ei pääty. JavaScript on yksisäikeinen. Ikuinen silmukka ei anna tapahtumasilmukan käsitellä piirtoa eikä klikkauksia, joten selaimen välilehti jumittuu. Tämä on tapahtumasilmukan esikatselu, ei sen koko teoria. Pysäytä ajo. Korjaa ehto niin, että jokin nimi muuttuu joka kierroksella.

## Säännöt, jotka menevät helposti väärin

- Yksi ohi -virhe: kelvolliset indeksit ovat 0 ... pituus miinus yksi. Ehto on §i < names.length§, ei §i <= names.length§. Yhtäsuuruus lukee yhden alkion yli, ja arvo on *undefined*.
- §names.length§ on 2, kun nimiä on kaksi. Viimeinen indeksi on 1, ei 2.
- Älä muuta taulukon pituutta kesken §for...of§-kävelyä. *push* tai *splice* rungossa voi hypätä alkion yli tai käsitellä saman alkion kahdesti. Kerää poistettavat talteen tai käy indeksit takaperin, jos poistat.
- *while*-ehdossa oleva nimi pitää päivittää rungossa. Tulostus ei päivitä nimeä puolestasi.
- §for...in§ taulukolle tulostaa avaimet, ei nimiä Aino ja Leevi. Jos tuloste on 0 ja 1, silmukka on väärää lajia.

>> Ikuinen silmukka ei ole hidas oikea vastaus. Se ei päästä ajuria takaisin. Katso, että kierroslaskuri liikkuu kohti ehtoa, joka on joskus epätosi.

## Toinen laskettu esimerkki

Summaa kolme jännitemittausta. Arvot ovat kokonaisia voltteja, jotta binäärimurtoluku ei sotke tarkistusta. U:n näytteet ovat 12 V, 11 V ja 13 V.

§const samples = [12, 11, 13];§

§let sum = 0;§

§for (const reading of samples) { sum = sum + reading; }§

§console.log(sum);§

sum alkaa nollasta. Ensimmäinen kierros lisää 12, summa on 12. Toinen lisää 11, summa on 23. Kolmas lisää 13, summa on 36. Konsoli tulostaa 36. Proosassa kolmen mittauksen jännitteiden summa on 36 V. Yksikkö ei ole taulukossa.

Jos tarvitset indeksin raporttiin, kirjoita laskuri erikseen:

§for (let i = 0; i < samples.length; i++) console.log(i + 1);§

Ehto käyttää pienempi-kuin-merkkiä ja pituutta. i käy arvot 0, 1 ja 2. Tuloste 1, 2 ja 3 on ihmisen numerointi, ei indeksi. Älä vaihda ehtoa muotoon §i <= samples.length§. Silloin neljäs kierros lukee *undefined*-arvon ja summa muuttuu *NaN*-arvoksi, jos lisäät sen.

Tyhjä taulukko on sallittu. Silmukka ei käy kertaakaan, ja summa jää 0. Se ei ole virhe. Nolla on tyhjän mittaussarjan summa, ja se pitää erottaa siitä, että unohtelit kutsua silmukkaa.

## Miten tarkistat tuloksen

Aja näyte. Rivien pitää olla Aino, Leevi, 3, 2 ja 1. Jos nimet puuttuvat, taulukko on tyhjä tai silmukka ei ole §for...of§. Jos nimien jälkeen näet vain luvun 3, while ei vähennä n:ää tai ehto katkeaa liian aikaisin. Jos näet 3, 2, 1 ja 0, ehto on §n >= 0§ eikä §n > 0§.

Summa-ajossa ainoa uusi rivi on 36. Laske 12 + 11 + 13 päässäsi. Jos näet 0, lisäys ei tavoita sum-nimeä. Jos näet NaN, jokin alkio ei ole luku. Jos näet 361113, käytit plussaa merkkijonoon etkä lukuun.

Jos välilehti jumittuu, et tarkista tulostetta. Pysäytä ajo. Etsi silmukka, jonka ehto ei voi muuttua epätodeksi. Korjaa se ennen kuin lisäät tulostuksia. Ylimääräiset tulostukset ikuisessa silmukassa vain täyttävät konsolin.

## Mitä tämä ei ole

Tämä ei ole C++:n iteraattori-luokka. Et kirjoita *begin* ja *end*. §for...of§ riittää taulukon arvoille.

Tämä ei ole tapahtumasilmukan kurssi. Yksisäikeisyys mainitaan vain siksi, että ikuinen silmukka jumittaa välilehden. Ajastimia ja takaisinkutsuja ei rakenneta tässä.

Tämä ei ole taulukkometodien luku. *forEach*, *map* ja *filter* tulevat myöhemmin. Silmukka, jonka näet, on se, jonka osaat jo pysäyttää.

Tämä ei lue mittaria itsestään. Taulukko on kirjoittamasi lista. Summa on näiden lukujen summa, ei laboratorion uusi mittaus.

## Sama summa laskurilla

Käy samat jännitteet indeksillä, jotta näet, että §for...of§ ja laskuri tuottavat saman summan. Taulukko on yhä 12, 11 ja 13, siis kolme arvoa yksikössä V.

§let total = 0;§

§for (let i = 0; i < samples.length; i++) { total = total + samples[i]; }§

§console.log(total);§

i alkaa nollasta. Ehto i < 3 on tosi. samples[0] on 12 ja total on 12. i kasvaa yhteen. samples[1] on 11 ja total on 23. i kasvaa kahteen. samples[2] on 13 ja total on 36. i kasvaa kolmeen. Ehto 3 < 3 on epätosi, joten runko ei lue puuttuvaa alkiota. Tuloste on 36, sama luku kuin arvosilmukassa. Jos tulosteet eroavat, toinen silmukka lukee väärää nimeä tai jättää yhden alkion väliin.

Kirjoita runkoon hetkeksi myös indeksi rivillä §console.log(i);§. Näet luvut 0, 1 ja 2. Et näe lukua 3. Luku 3 on pituus, ei indeksi. Poista aputulostus, kun olet nähnyt sen. Yksi ohi -virhe näkyy usein niin, että summa on NaN tai että konsoliin ilmestyy undefined. Kun molemmat silmukat tulostavat 36, jätä tiedostoon vain yksi summa, jotta näytteen nimilista ja lähtölaskenta pysyvät luettavina.
`, en: `
## What this is, compared with C++

A loop repeats statements. A counting *for* looks like C++: §for (let i = 0; i < n; i++)§. The declaration, the condition, and the update sit in the parentheses, and the body sits in braces. Use §let§ for the counter. *var* would leak the counter out of the loop.

§for...of§ walks values and does not produce an index. It matches a C++ range-for. §for (const name of names)§ gives you each string from the array in turn. You do not get an index unless you need one. If you need the position, use a counting *for*.

§for...in§ walks keys, not values. On an array the keys are the strings §"0"§ and §"1"§, and inherited names can appear as well. It is the wrong tool for array elements. Do not copy it from an example that prints a list of measurements. *while* repeats until the condition is false. *break* leaves the loop immediately. *continue* skips the rest of the body and starts the next pass.

## The sample, line by line

The sample prints two names and then a countdown.

§const names = ["Aino", "Leevi"];§

§for (const name of names) console.log(name);§

§let n = 3;§

§while (n > 0) { console.log(n); n = n - 1; }§

The first line builds an array of two strings. Brackets make the array, a comma separates the elements. The second line walks the elements. On the first pass name is Aino and the console prints Aino. On the second pass name is Leevi and the console prints Leevi. No index is printed, because §for...of§ does not provide one.

The third line sets n to 3. The while condition asks whether n is greater than 0. It is, so the body prints 3 and assigns 2 to n. The condition is tested again. The body prints 2 and sets n to 1. The body prints 1 and sets n to 0. The condition §0 > 0§ is false, so the loop ends. The console lines are Aino, Leevi, 3, 2, and 1.

If you forget the line §n = n - 1§, the condition stays true. The loop does not end. JavaScript is single-threaded. An infinite loop does not let the event loop paint or handle clicks, so a browser tab freezes. That is a preview of the event loop, not the whole theory. Stop the run. Fix the condition so that some name changes on every pass.

## Rules that are easy to get wrong

- Off by one: valid indexes are 0 through length minus one. The condition is §i < names.length§, not §i <= names.length§. The extra step reads one past the end, and the value is *undefined*.
- §names.length§ is 2 when there are two names. The last index is 1, not 2.
- Do not change an array's length while a §for...of§ walk is in progress. *push* or *splice* in the body can skip an element or handle the same element twice. Collect removals aside, or walk indexes backward if you delete.
- A name used in a *while* condition must be updated in the body. A print does not update the name for you.
- §for...in§ on an array prints keys, not the names Aino and Leevi. If the print is 0 and 1, the loop is the wrong kind.

>> An infinite loop is not a slow correct answer. It does not return control to the runner. Check that the counter moves toward a condition that is eventually false.

## A second worked example

Sum three voltage readings. The values are whole volts so a binary fraction does not confuse the check. The samples of U are 12 V, 11 V, and 13 V.

§const samples = [12, 11, 13];§

§let sum = 0;§

§for (const reading of samples) { sum = sum + reading; }§

§console.log(sum);§

sum starts at zero. The first pass adds 12, and the sum is 12. The second adds 11, and the sum is 23. The third adds 13, and the sum is 36. The console prints 36. In prose the sum of the three voltages is 36 V. The unit is not in the array.

If you need an index in a report, write the counter yourself:

§for (let i = 0; i < samples.length; i++) console.log(i + 1);§

The condition uses less-than and the length. i takes the values 0, 1, and 2. The prints 1, 2, and 3 are human numbering, not the index. Do not change the condition to §i <= samples.length§. A fourth pass would read *undefined*, and the sum becomes *NaN* if you add that in.

An empty array is allowed. The loop body never runs, and the sum stays 0. That is not an error. Zero is the sum of an empty series, and it must stay distinct from forgetting to call the loop.

## How you check it

Run the sample. The lines must be Aino, Leevi, 3, 2, and 1. If the names are missing, the array is empty or the loop is not §for...of§. If you see only 3 after the names, the while does not decrease n or the condition stops too early. If you see 3, 2, 1, and 0, the condition is §n >= 0§ rather than §n > 0§.

On the sum run the only new line is 36. Add 12 + 11 + 13 yourself. If you see 0, the addition never reaches the name sum. If you see NaN, some element is not a number. If you see 361113, you used plus on a string instead of on a number.

If the tab freezes, you are not checking a print. Stop the run. Find the loop whose condition cannot become false. Fix that before you add more prints. Extra prints inside an infinite loop only fill the console.

## What this is not

This is not a C++ iterator class. You do not write *begin* and *end*. §for...of§ is enough for the values in an array.

This is not a course on the event loop. Single-threading is mentioned only because an infinite loop freezes the tab. Timers and callbacks are not built here.

This is not the chapter on array methods. *forEach*, *map*, and *filter* come later. The loop you see here is the one you already know how to stop.

This does not read a meter by itself. The array is a list you wrote. The sum is the sum of those numbers, not a new lab reading.
` },
  functions: { fi: `
## Mitä tämä on, verrattuna C++:aan

Funktio on nimetty lasku, jonka voit kutsua uudelleen. C++:ssa kirjoitat paluutyypin ja parametrityypit. JavaScriptissä et kirjoita kumpaakaan. Parametrin nimi riittää, ja funktio palauttaa sen arvon, jonka *return* antaa. Jos *return* puuttuu, tulos on *undefined*.

Funktion esittely alkaa sanalla *function*. Se nostetaan oman näkyvyysalueensa alkuun. Tiedoston ylätasolla voit kutsua sellaista funktiota riviltä, joka on kirjoitettu ennen esittelyä. Kutsu löytää funktion, koska esittely on käytettävissä koko alueessa, ei vain esittelyrivin jälkeen. Tämä ei koske sisempää lohkoa, jota ei suoriteta, eikä se koske nuolifunktiota. Sano nosto näin: esittely on alueensa käytettävissä, ei taianomaisesti missä tahansa tiedoston ulkopuolella.

Nuolifunktio on lauseke. §const double = (n) => n * 2;§ tallentaa funktion nimeen double. Nimeä ei saa käyttää ennen tätä riviä. Liian aikainen kutsu on temporal dead zone -virhe, sama *ReferenceError* kuin §let§-nimellä. Nuoli, jossa on yksi lauseke ilman aaltosulkeita, palauttaa lausekkeen arvon ilman *return*-sanaa. Jos lisäät aaltosulkeet etkä kirjoita *return*, tulos on *undefined*.

## Näyte rivi riviltä

Näyte laskee suorakulmion alan ja kahdentaa luvun.

§function area(width, height) { return width * height; }§

§const double = (n) => n * 2;§

§console.log(area(3, 4));§

§console.log(double(5));§

Ensimmäinen rivi esittelee funktion area. Parametrit width ja height ovat paikallisia nimiä. Kutsussa §area(3, 4)§ width on 3 ja height on 4. Tulo on 12. *return* lopettaa funktion ja antaa 12 kutsujalle. §console.log§ tulostaa 12.

Toinen rivi tallentaa nuolifunktion. Yksi parametri on sulkeissa, nuoli osoittaa lausekkeeseen §n * 2§. Kutsussa §double(5)§ n on 5 ja lauseke on 10. Neljäs rivi tulostaa 10. Konsolissa on siis 12 ja sen alla 10.

Kokeile siirtää tulostus §console.log(area(3, 4));§ tiedoston ensimmäiseksi riviksi ja jättää *function area* sen alle. Ylätason esittely löytyy silti, ja tuloste on 12. Älä tee samaa nuolelle. §console.log(double(5));§ ennen riviä §const double§ heittää *ReferenceError*-virheen. Esittely ja nuoli eivät nouse samalla säännöllä.

## Säännöt, jotka menevät helposti väärin

- Ylimääräiset argumentit ohitetaan. §area(3, 4, 5)§ on yhä 12. Viitosta ei sijoiteta mihinkään, eikä ajuri ilmoita virhettä. Puuttuva argumentti on *undefined*. §area(3)§ laskee §3 * undefined§, ja tulos on *NaN*.
- Oletusarvo kirjoitetaan parametrilistaan. §function area(width, height = 1)§ käyttää korkeutta 1, jos toista argumenttia ei anneta. §area(3)§ on silloin 3. Oletus ei korjaa arvoa *null*. Se korvaa vain puuttuvan argumentin.
- Luku välitetään kuten C++:n *int* arvonaan. Funktio saa kopion. Sijoitus parametreihin ei muuta kutsujan nimeä. Olio on ennakko: parametri on viittauksen kopio, joten kentän kirjoitus näkyy kutsujalle. Kokonainen olio-luku tulee myöhemmin.
- *return* lopettaa heti. Sen jälkeistä koodia funktiossa ei ajeta. Rivinvaihto heti *return*-sanan jälkeen voi päättää lauseen ennen arvoa, ja funktio palauttaa *undefined*. Pidä *return* ja arvo samalla rivillä.
- Nuolen aaltosulkeet vaativat *return*, jos haluat palauttaa laskun. Ilman sulkeita lauseke itse on paluuarvo.

>> Parametreilla ei ole tyyppejä. area ei tiedä, että leveyden pitäisi olla luku. Merkkijono kertolaskussa tuottaa *NaN*-arvon tai katenaation, jos operaattori on plus. Tarkista tyyppi ennen kuin luotat alaan.

## Toinen laskettu esimerkki

Virta lasketaan jännitteestä ja resistanssista. U jaettuna resistanssilla on virta, kun resistanssi ei ole nolla. JavaScript ei heitä poikkeusta jaosta nollalla. §12 / 0§ on *Infinity*. §0 / 0§ on *NaN*. Kumpikaan ei ole käyttökelpoinen virta. Funktio palauttaa *null*, kun jakaja on 0, ja muuten osamäärän.

§function current(voltage, resistance) {§

§if (resistance === 0) return null;§

§return voltage / resistance;§

§}§

§console.log(current(12, 220));§

§console.log(current(12, 0));§

Kun vastus on 220 ohmia ja U on 12 V, osamäärä on 12 / 220. Konsoli tulostaa luvun 0.05454545454545454. Se on tavallinen number, sama liukuluku kuin C++:n *double*-jakolasku. Älä odota pyöristystä kahteen desimaaliin. Kun vastus on 0, funktio palauttaa *null* eikä *Infinity*. Toinen tuloste on null.

Tarkista rajat funktiossa, älä kutsujassa vain muistista. §current(12, 0)§ on turvallinen kutsu, koska haara palauttaa *null* ennen jakoa. Ilman haarautumista tuloste olisi Infinity, ja myöhempi kertolasku veisi äärettömän eteenpäin ilman punaista tekstiä. *null* on näkyvä päätös: virtaa ei laskettu.

Jos vaihdat vastuksen 440 ohmiin, tulos on puolet edellisestä, noin 0.02727. Laske 12 / 440 päässäsi karkeasti. Jos tuloste on 220, argumentit ovat väärässä järjestyksessä ja funktio jakoi vastuksen jännitteellä. Nimet voltage ja resistance ovat ainoa dokumentti järjestyksestä.

## Miten tarkistat tuloksen

Aja näyte. Ensimmäinen luku on 12 ja toinen on 10. 3 kertaa 4 on 12. 5 kertaa 2 on 10. Jos näet undefined, nuolifunktiossa on aaltosulkeet ilman *return*-sanaa tai *return* on katkaistu rivinvaihdolla. Jos näet NaN, yksi argumentti puuttuu.

Kokeile §area(3, 4, 99)§. Tuloste pysyy 12. Kokeile §area(3)§ ilman oletusparametria. Tuloste on NaN. Jos olet antanut korkeudelle oletuksen 1, tuloste on 3. Tiedä, kumman version kirjoitit.

Virta-ajossa ensimmäinen rivi on pitkä desimaaliluku, joka alkaa merkeillä 0.0545, ja toinen rivi on null. Jos näet Infinity, nollahaara ei ole ennen jakoa. Jos näet punaisen poikkeuksen, vika ei ole itse jako. Etsi kirjoitusvirhe nimessä. Kun molemmat tulosteet täsmäävät, lopeta. Älä pyöristä tulostetta käsin tässä luvussa.

## Mitä tämä ei ole

Tämä ei ole C++:n funktion ylikuormitus. Et kirjoita kahta area-funktiota eri tyyppisille parametreille. Yksi funktio vastaanottaa sen, mitä kutsut, ja ylimäärä katoaa hiljaa.

Tämä ei ole luokan metodi eikä olion *this*-sidonta. Nuolifunktion ja tavallisen funktion ero *this*-nimen kanssa jätetään myöhemmäksi. Tässä nuoli on lyhyt lasku.

Tämä ei käsittele jakajaa nollalla heittämällä. Kieli valitsee *Infinity*- tai *NaN*-arvon. Jos mittaus ei saa jatkua, palauta *null* tai heitä itse poikkeus myöhemmässä luvussa. Älä tulosta ääretöntä virtaa ikään kuin se olisi ampeereja.

Tämä ei tallenna edellistä kutsua. area ei muista, että leveys oli 3, ellei sinä tallenna paluuarvoa nimeen. Kutsu laskee ja katoaa, jos et tulosta tai sijoita.

## Oletus ja paikallinen kopio

Anna korkeudelle oletus ja näytä, että parametrin sijoitus ei muuta kutsujan nimeä. Leveys olkoon 3 ja korkeus jääköön antamatta.

§function areaWithDefault(width, height = 1) { return width * height; }§

§console.log(areaWithDefault(3));§

Kutsu antaa yhden argumentin. height saa oletuksen 1. Tulo on 3. Konsoli tulostaa 3. Tämä ei ole sama funktio kuin näytteen area, jossa puuttuva korkeus tuottaa *NaN*-arvon. Nimi kertoo, kumpi versio on ajossa. Älä määrittele kahta funktiota samalla nimellä ja odota ylikuormitusta. Jälkimmäinen esittely korvaisi aiemman, jos nimet olisivat samat.

Tarkista vielä kopio luvusta. 

§function bump(voltage) { voltage = voltage + 1; return voltage; }§

§let supply = 12;§

§console.log(bump(supply));§

§console.log(supply);§

bump saa kopion luvusta 12, lisää yhden ja palauttaa 13. Ensimmäinen tuloste on 13. supply on yhä 12, koska sijoitus kohdistui parametreihin, ei kutsujan nimeen. Proosassa funktion sisäinen U kävi 13 voltissa, mutta kutsujan U pysyi 12 voltissa. Jos toinenkin tuloste on 13, olet sijoittanut suoraan nimeen supply etkä parametriin. Luku kopioidaan. Olion kenttä olisi eri tarina, ja se jää myöhempään lukuun.
`, en: `
## What this is, compared with C++

A function is a named calculation you can call again. In C++ you write a return type and parameter types. In JavaScript you write neither. A parameter name is enough, and the function returns whatever *return* hands back. If *return* is missing, the result is *undefined*.

A function declaration starts with the word *function*. It is hoisted to the top of its scope. At the top level of a file you may call such a function from a line written before the declaration. The call finds the function because the declaration is available throughout that scope, not only after the declaration line. That does not reach into a nested block that never runs, and it does not apply to an arrow function. Say hoisting this way: the declaration is available in its scope, not magically anywhere outside the file.

An arrow function is an expression. §const double = (n) => n * 2;§ stores a function in the name double. You must not use the name before that line. An early call is a temporal-dead-zone error, the same *ReferenceError* as with a §let§ name. An arrow with one expression and no braces returns the expression's value without the word *return*. If you add braces and do not write *return*, the result is *undefined*.

## The sample, line by line

The sample computes a rectangle's area and doubles a number.

§function area(width, height) { return width * height; }§

§const double = (n) => n * 2;§

§console.log(area(3, 4));§

§console.log(double(5));§

The first line declares the function area. The parameters width and height are local names. In the call §area(3, 4)§, width is 3 and height is 4. The product is 12. *return* stops the function and gives 12 to the caller. §console.log§ prints 12.

The second line stores an arrow function. One parameter sits in parentheses, and the arrow points at the expression §n * 2§. In the call §double(5)§, n is 5 and the expression is 10. The fourth line prints 10. The console therefore shows 12 and, under it, 10.

Try moving the print §console.log(area(3, 4));§ to the first line of the file and leaving *function area* below it. A top-level declaration is still found, and the print is 12. Do not do the same with the arrow. §console.log(double(5));§ before the line §const double§ throws a *ReferenceError*. A declaration and an arrow are not hoisted by the same rule.

## Rules that are easy to get wrong

- Extra arguments are ignored. §area(3, 4, 5)§ is still 12. The five is not stored anywhere, and the runner reports no error. A missing argument is *undefined*. §area(3)§ computes §3 * undefined§, and the result is *NaN*.
- A default is written in the parameter list. §function area(width, height = 1)§ uses height 1 when the second argument is omitted. §area(3)§ is then 3. A default does not replace *null*. It replaces only a missing argument.
- A number is passed like a C++ *int*, by value. The function receives a copy. Assigning to the parameter does not change the caller's name. Objects are a preview: the parameter is a copy of the reference, so a field write is visible to the caller. The full object chapter comes later.
- *return* stops at once. Code after it in the function does not run. A newline immediately after the word *return* can finish the statement before the value, and the function returns *undefined*. Keep *return* and the value on the same line.
- Arrow braces require *return* if you want to return a calculation. Without braces, the expression itself is the return value.

>> Parameters have no types. area does not know that the width ought to be a number. A string in a multiplication produces *NaN*, or concatenation if the operator is plus. Check the type before you trust an area.

## A second worked example

Current is computed from voltage and resistance. U divided by resistance is the current, when the resistance is not zero. JavaScript does not throw on division by zero. §12 / 0§ is *Infinity*. §0 / 0§ is *NaN*. Neither is a usable current. The function returns *null* when the divisor is 0, and otherwise returns the quotient.

§function current(voltage, resistance) {§

§if (resistance === 0) return null;§

§return voltage / resistance;§

§}§

§console.log(current(12, 220));§

§console.log(current(12, 0));§

When the resistance is 220 ohm and U is 12 V, the quotient is 12 / 220. The console prints 0.05454545454545454. That is an ordinary number, the same floating-point division you know from a C++ *double*. Do not expect rounding to two decimals. When the resistance is 0, the function returns *null* rather than *Infinity*. The second print is null.

Check the limit inside the function, not only in the caller's memory. §current(12, 0)§ is a safe call, because the branch returns *null* before the division. Without that branch the print would be Infinity, and a later multiplication would carry infinity forward with no red text. *null* is a visible decision: the current was not computed.

If you change the resistance to 440 ohm, the result is half of the previous one, about 0.02727. Estimate 12 / 440 yourself. If the print is 220, the arguments are in the wrong order and the function divided resistance by voltage. The names voltage and resistance are the only documentation of the order.

## How you check it

Run the sample. The first number is 12 and the second is 10. 3 times 4 is 12. 5 times 2 is 10. If you see undefined, the arrow function has braces without the word *return*, or *return* was split by a newline. If you see NaN, one argument is missing.

Try §area(3, 4, 99)§. The print stays 12. Try §area(3)§ without a default parameter. The print is NaN. If you have given height a default of 1, the print is 3. Know which version you wrote.

On the current run, the first line is a long decimal that starts with the characters 0.0545, and the second line is null. If you see Infinity, the zero branch is not before the division. If you see a red exception, the fault is not the division itself. Look for a misspelled name. When both prints match, stop. Do not round the print by hand in this chapter.

## What this is not

This is not C++ function overloading. You do not write two area functions for different parameter types. One function receives whatever you pass, and the extra disappears quietly.

This is not a class method and not the binding of *this*. The difference between an arrow function and a regular function around the name *this* waits for a later chapter. Here an arrow is a short calculation.

This does not treat a zero divisor by throwing. The language chooses *Infinity* or *NaN*. If the measurement must not continue, return *null* or throw your own exception in a later chapter. Do not print an infinite current as if it were amperes.

This does not remember the previous call. area does not recall that the width was 3 unless you store the return value in a name. The call computes and vanishes if you neither print nor assign.
` },
};
