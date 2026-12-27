import type { Copy } from "./types";

/** Opening HTML chapters. Code spans use §like this§. */
export const HTML_CHAPTERS_INTRO: Record<string, Copy> = {
  sivu: { fi: `
## Mitä tämä on, ja miten C++-ohjelma eroaa

C++-ohjelma on jono lauseita. Suoritus alkaa funktiosta §main§, ja prosessi päättyy, kun §main§ palauttaa arvon. HTML ei ole sellainen ohjelma. Se on puu, jonka selain pitää muistissa niin kauan kuin välilehti on auki. Mikään ei käynnisty eikä mikään palauta poistumiskoodia. Otsikko ja kappale ovat olemassa yhtä aikaa solmuina.

Osaat jo nimetä dataa tyypeillä. §int§ pitää sisällään luvun, ja funktion runko on aaltosulkeiden välissä. Tagi nimeää sen sijaan dokumentin osan. §<p>§ avaa kappaleen ja §</p>§ sulkee sen. Tagien välissä olevat sanat ovat solmun tekstiä. Sisäkkäiset tagit ovat sisäkkäisiä solmuja, joten tiedosto on puu, jonka juuri on §html§.

Laboratoriossa ero on käytännöllinen. Sivu voi todeta, että jännitteen suure on U ja yksikkö on V, esimerkiksi U = 12 V, ja että resistanssi R on 220 Ω. Merkit ovat solmun tekstiä, eivät muuttujia. Selain ei jaa U:ta R:llä eikä laske virtaa. Jos luku on väärin, muokkaat tekstiä ja lataat sivun uudelleen. Et aseta keskeytyskohtaa, koska mikään lause ei ole ajossa.

Attribuutti kirjaa tiedon alkutagiin. Merkinnässä §lang="fi"§ nimi on §lang§ ja arvo on §fi§. Attribuutti ei ole funktion argumentti eikä se suorita mitään. Se vain kuvaa elementtiä, jonka tagissa se on. Kun opettaja avaa laboratoriotiedoston, hän ei käynnistä ohjelmaa. Hän lukee puun, jonka selain rakensi.

## Esimerkki rivi riviltä

Kurssin ensimmäinen sivu on tämä.

§<!DOCTYPE html>§

§<html lang="fi">§

§<head>§

§<meta charset="utf-8">§

§<title>Kurssisivu</title>§

§</head>§

§<body>§

§<h1>Ohjelmointi</h1>§

§<p>Ensimmäinen sivu.</p>§

§</body>§

§</html>§

§<!DOCTYPE html>§ on julistus, ei otsikko eikä funktio. Se kehottaa selainta käyttämään **standarditilaa**, ei vanhaa *quirks-tilaa*. Quirks-tila on varhaisen webin yhteensopivuustila, jossa asettelun vanhat säännöt voivat vielä päteä. Ilman julistusta kaksi selainta voi olla eri mieltä väleistä, vaikka tagit olisivat samat. Versionumeroa ei kirjoiteta. Sana §html§ tarkoittaa nykyisiä sääntöjä.

§<html lang="fi">§ avaa juuren. Kaikki muu on sen sisällä, ja §</html>§ sulkee sen lopussa. §lang="fi"§ kertoo, että ihmiskieli on suomi. Ruudunlukija voi valita suomenkielisen äänen, ja oikoluku voi valita suomen sanaston. Attribuutti ei käännä sivua. Englanninkielisessä tiedostossa arvo on §en§.

### Head ja body

§<head>§ ja §<body>§ ovat juuren kaksi lasta. Head kuvaa dokumenttia: merkistö, välilehden otsikko ja myöhemmin tyylit sekä skriptit. Body on se osa, jonka lukija näkee. Älä pane näkyvää otsikkoa headiin äläkä §title§-elementtiä bodyyn. Tiedostossa §head§ ja §body§ sisennetään kahdella välilyönnillä, ja niiden sisällä olevat elementit neljällä. Sisennys ei ole solmu. Se näyttää ihmiselle, mikä kuuluu mihinkin.

§<meta charset="utf-8">§ nimeää merkistön. [[UTF-8]] on syy siihen, että ä ja ö toimivat ja että ohmin merkki säilyy myöhemmässä kappaleessa. Tallenna tiedosto editorissakin UTF-8-muodossa. Jos editori käyttää toista merkistöä, kirjaimet rikkoutuvat, vaikka tagit olisivat oikein. Pidä tämä rivi headin alussa. Metalla ei ole sisäistä tekstiä eikä sulkutagia. Tyhjät elementit tulevat myöhemmin. Jokaisella tämän esimerkin elementillä, joka käärii sisältöä, on sulku: §html§, §head§, §title§, §body§, §h1§ ja §p§.

§<title>Kurssisivu</title>§ on välilehden, kirjanmerkin ja historian nimi. Sitä ei piirretä suureksi otsikoksi sivulle. §<h1>Ohjelmointi</h1>§ on näkyvä otsikko. Opiskelija kirjoittaa aiheen usein vain title-elementtiin ja ihmettelee, miksi sivu näyttää nimettömältä. Välilehti ja otsikko ovat eri merkkijonoja tarkoituksella. Välilehti voi nimetä kurssin ja otsikko tämän tiedoston aiheen.

§<p>Ensimmäinen sivu.</p>§ on yksi kappale. Lukija näkee sanat Ensimmäinen sivu. Hän ei näe tageja §<p>§ ja §</p>§.

## Säännöt, jotka on helppo tehdä väärin

Sulje se, minkä avaat. Puuttuva §</p>§ on virhe silloinkin, kun seuraava otsikko tekee lopun sinulle ilmeiseksi.

Sisäkkäisyys ei saa mennä ristiin. Sulje sisempi elementti ennen ulompaa. Kurinalaisuus on sama kuin aaltosulkeissa, mutta seuraus on ikävämpi, koska saat harvoin selvän virheilmoituksen. Tämä menee ristiin ja on väärin:

§<p><strong>U</p></strong>§

Tämä on sisäkkäin ja on oikein:

§<p><strong>U</strong> = 12 V</p>§

Selain korjaa huonon HTML:n. Se ei anna kääntäjän virhettä. Se arvaa, mihin puuttuva sulku kuuluu, ja jatkaa. Sivu voi näyttää ehjältä ja puu olla silti rikki. Myöhempi tyyli tai skripti osuu silloin väärään solmuun.

Näytä lähdekoodi näyttää sen, mitä kirjoitit. Elements-paneeli näyttää puun korjauksen jälkeen. Jos näkymät eroavat, korjaa lähde. Elements-paneeliin tehty muutos katoaa, kun lataat sivun uudelleen.

- Kommentti kirjoitetaan merkeillä §<!--§ ja §-->§.
- Kommentti ei näy piirretyssä sivussa.
- Kommentti näkyy silti lähdekoodissa ja jää palautettavaan tiedostoon.
- Älä kirjoita siihen salasanaa, opiskelijanumeroa tai odotettua numeerista vastausta.

Kommentti on ihmiselle, joka lukee tiedoston, esimerkiksi muistutus siitä, että otsikon pitää pysyä otsikkona. Attribuutin arvo kirjoitetaan suorilla lainausmerkeillä, kuten §charset="utf-8"§. Keskustelusta kopioitu kaareva lainausmerkki voi rikkoa attribuutin hiljaa. Käytä yhtä §html§-elementtiä ja yhtä §body§-elementtiä. Älä pane §h1§-elementtiä §title§-elementin sisään. Titlen sisältö on pelkkää tekstiä.

>> Jos kuva näyttää oikealta mutta puu ei vastaa tiedostoa, sivu ei ole valmis.

## Toinen työstetty esimerkki

Rakenna minimaalinen sivu tasasähköpiirille. Välilehden otsikko on Mittaus. Näkyvä otsikko on Tasavirtapiiri. Yksi kappale kirjaa annetut arvot. Jännitteen suure on U ja yksikkö on V, joten tekstissä lukee U = 12 V. Resistanssi on R = 220 Ω. Sivu toteaa nämä luvut. Se ei jaa niitä.

§<!DOCTYPE html>§

§<html lang="fi">§

§<head>§

§<meta charset="utf-8">§

§<title>Mittaus</title>§

§</head>§

§<body>§

§<h1>Tasavirtapiiri</h1>§

§<p>U = 12 V, R = 220 Ω.</p>§

§</body>§

§</html>§

Lue puu ennen kuin avaat sen. Juuri on §html§. Sen lapset ovat §head§ ja §body§. Headissa on meta ja title, jonka teksti on Mittaus. Bodyssa on §h1§, jonka teksti on Tasavirtapiiri, ja §p§, jonka teksti on kaksi arvoa. Ohmin merkki on tavallinen merkki, siksi merkistörivi on sivulla. Puussa ei ole muuttujaa nimeltä U. Jos huomisen vastus on 330 Ω, muutat kappaletta. Et sijoita arvoa R:ään. Sivu on mittauspöydän muistiinpano, jonka selain näyttää, ei ohjelma, joka mittaa piirin puolestasi.

## Miten tarkistat sen selaimessa

Tallenna ensimmäinen esimerkki nimellä, joka päättyy §.html§, esimerkiksi §sivu.html§. Avaa tiedosto selaimessa. Välilehdessä lukee Kurssisivu. Sivulla näkyy Ohjelmointi ja kappale Ensimmäinen sivu. Tagit eivät näy.

Jos näet tagit, avasit tiedoston tekstinä tai palvelin lähetti väärän tyypin. Tekstieditori näyttää tagit aina. Selain näyttää ne, kun se käsittelee tavut pelkkänä tekstinä eikä HTML:nä. Levyltä avatun §.html§-tiedoston pitäisi piirtyä. Tarkista välilehti ennen kuin luotat kuvaan. Sana Kurssisivu tarkoittaa, että title luettiin. Pelkkä tiedostonimi ja näkyvät kulmasulkeet tarkoittavat, että katsot lähdettä tai latausta.

Avaa sitten lähdekoodi ja Elements-paneeli. Tässä esimerkissä niiden pitää kertoa sama tarina, koska esimerkki on hyvin muodostettu. Muuta kappaleen yhtä sanaa, tallenna ja lataa uudelleen. Uuden sanan pitää näkyä. Jos se ei näy, latasit eri kopion kuin sen, jonka tallensit. Tarkista polku editorin otsikosta ja selaimen osoiteriviltä.

## Mitä tämä ei ole

HTML ei laske virtaa. Se ei toista silmukkaa. Se ei aseta väriä. Virta U:sta ja R:stä on tässä työssä käsin tehtävää laskua tai myöhemmän luvun JavaScriptiä. Monen mittauksen toisto ei ole HTML:n §for§-silmukka. Väri, kirjasin ja asettelu ovat CSS:ää. Esimerkissä ei ole style-elementtiä eikä color-attribuuttia. Älä lisää niitä ennen sitä lukua.

HTML ei myöskään ole ohjelma, joka kaatuu suljetusti. Puuttuva aaltosulje pysäyttää C++-käännöksen. Puuttuva sulkutagi tuottaa usein sivun, joka silti piirtyy. Todellinen tarkistus on puu, ei vain kuva. Merkkijono U = 12 V ei esittele muuttujaa.

>> Välilehden teksti ja §h1§ ovat eri merkkijonoja. Tarkista molemmat.
`, en: `
## What this is, and how a C++ program differs

A C++ program is a sequence of statements. Execution starts at §main§, and the process exits when §main§ returns. HTML is not that kind of program. It is a tree the browser keeps for as long as the tab is open. Nothing starts, and nothing returns an exit code. The heading and the paragraph exist at the same time as nodes.

You already name data with types. An §int§ holds a number, and a function body sits between braces. A tag names a part of a document instead. §<p>§ opens a paragraph and §</p>§ closes it. The words between the tags are the text of that node. Nested tags become nested nodes, so the file is a tree with §html§ at the root.

In the lab the difference is practical. The page may state that the voltage quantity is U and the unit is V, for example U = 12 V, and that the resistance R is 220 Ω. Those characters sit in a node. They are not variables. The browser will not divide U by R, and it will not compute current. If a number is wrong, you edit the text and reload. You do not set a breakpoint, because no statement is running.

An attribute records a fact on the opening tag. In §lang="fi"§ the name is §lang§ and the value is §fi§. An attribute is not a function argument, and it does not execute. It only describes the element it belongs to. When a teacher opens your lab file, they do not launch a program. They read the tree the browser built.

## The sample, line by line

The first page of the course is this.

§<!DOCTYPE html>§

§<html lang="fi">§

§<head>§

§<meta charset="utf-8">§

§<title>Kurssisivu</title>§

§</head>§

§<body>§

§<h1>Ohjelmointi</h1>§

§<p>Ensimmäinen sivu.</p>§

§</body>§

§</html>§

§<!DOCTYPE html>§ is a declaration, not a heading and not a function. It tells the browser to use **standards mode**, not an old *quirks layout*. Quirks mode is a compatibility behavior from the early web, where old layout rules can still apply. Without the declaration, two browsers can disagree about spacing even when the tags match. You do not write a version number. The word §html§ means the current rules.

§<html lang="fi">§ opens the root. Everything else sits inside it, and §</html>§ closes it at the end. §lang="fi"§ says the human language is Finnish, so a screen reader can pick a Finnish voice and a spell checker can pick a Finnish dictionary. The attribute does not translate the words. An English page uses §lang="en"§.

### Head and body

§<head>§ and §<body>§ are the two children of the root. The head describes the document: the encoding, the tab title, and later styles and scripts. The body is the part the reader sees. Do not put the visible heading in the head, and do not put §title§ in the body. In the file, §head§ and §body§ are indented two spaces, and the elements inside them are indented four. Indentation is not a node. It shows a human which part belongs where.

§<meta charset="utf-8">§ names the character encoding. [[UTF-8]] is why ä and ö work, and why the ohm sign in a later paragraph survives. Save the file as UTF-8 in the editor as well. If the editor uses another encoding, the letters break even when the tags are right. Keep this line near the start of the head. The meta line has no inner text and no closing tag. Void elements come later. Every element in this sample that wraps content has a close: §html§, §head§, §title§, §body§, §h1§, and §p§.

§<title>Kurssisivu</title>§ is the tab, the bookmark, and the history entry. It is not drawn as the large heading on the page. §<h1>Ohjelmointi</h1>§ is that heading. Students often fill only the title and then wonder why the page looks unnamed. The tab and the heading are different strings on purpose. The tab can name the course while the heading names the topic of this file.

§<p>Ensimmäinen sivu.</p>§ is one paragraph. The reader sees the words Ensimmäinen sivu. The reader does not see the tags §<p>§ and §</p>§.

## Rules that are easy to get wrong

Close what you open. A missing §</p>§ is still a mistake when the next heading makes the end obvious to you.

Nesting must not cross. Close the inner element before the outer one. The discipline matches braces, but the failure is worse, because you rarely get a clear diagnostic. This crosses, and it is wrong:

§<p><strong>U</p></strong>§

This nests, and it is right:

§<p><strong>U</strong> = 12 V</p>§

The browser repairs bad HTML. It does not give a compiler error. It guesses where a missing close belongs and continues. The page can look fine and still have a broken tree. A later style or script then attaches to the wrong node.

View Source is what you wrote. The Elements panel is the tree after repair. If they disagree, fix the source. A change made only in the Elements panel disappears when you reload.

- A comment is written with §<!--§ and §-->§.
- A comment does not show on the rendered page.
- A comment is still visible in view source and stays in the file you submit.
- Do not put a password, a student id, or the expected numeric answer there.

A comment is for a human who reads the file, for example a reminder that the heading must stay a heading. Attribute values use straight quotes, as in §charset="utf-8"§. A curly quote copied from a chat can break the attribute quietly. Use one §html§ element and one §body§ element. Do not nest §h1§ inside §title§. The title content is plain text.

>> If the picture looks right and the tree does not match the file, the page is not finished.

## A second worked example

Build a minimal page for a DC circuit. The tab title is Mittaus. The visible heading is Tasavirtapiiri. One paragraph records the given values. The quantity of voltage is U and the unit is V, so the text says U = 12 V. Resistance is R = 220 Ω. The page states those numbers. It does not divide them.

§<!DOCTYPE html>§

§<html lang="fi">§

§<head>§

§<meta charset="utf-8">§

§<title>Mittaus</title>§

§</head>§

§<body>§

§<h1>Tasavirtapiiri</h1>§

§<p>U = 12 V, R = 220 Ω.</p>§

§</body>§

§</html>§

Read the tree before you open it. The root is §html§. Its children are §head§ and §body§. The head holds the meta element and a title whose text is Mittaus. The body holds an §h1§ whose text is Tasavirtapiiri and a §p§ whose text is the two values. The ohm sign is an ordinary character, which is why the encoding line is on the page. Nothing in the tree is a variable named U. If tomorrow's resistor is 330 Ω, you change the paragraph. You do not assign to R. The page is a bench note the browser displays, not a program that meters the circuit for you.

## How you check it in the browser

Save the first sample under a name that ends in §.html§, such as §sivu.html§. Open that file in the browser. The tab says Kurssisivu. The page shows Ohjelmointi and the paragraph Ensimmäinen sivu. The tags are not visible.

If you see the tags, you opened the file as text, or the server sent the wrong type. A text editor always shows tags. A browser shows them when it treats the bytes as plain text instead of HTML. Opening a §.html§ file from your disk should render it. Check the tab before you trust the picture. The word Kurssisivu means the title element was read. A raw filename, plus visible angle brackets, means you are looking at source or at a download.

Then open view source and the Elements panel. On this sample they should tell the same story, because the sample is well formed. Change one word in the paragraph, save, and reload. The new word must appear. If it does not, you reloaded a different copy from the one you saved. Compare the path in the editor title with the path in the address bar.

## What this is not

HTML does not compute current. It does not loop. It does not style color. Current from U and R is arithmetic you do by hand in this lab, or JavaScript in a later chapter. Repeating one row for many measurements is not a §for§ loop in HTML. Color, typeface, and layout are CSS. This sample has no style element and no color attribute. Do not add them before that chapter.

HTML is also not a program that fails closed. A missing brace stops a C++ build. A missing close often still paints. The real check is the tree, not only the picture. The characters U = 12 V do not declare a variable.

>> The tab title and the §h1§ are different strings. Check both.
` },
  teksti: { fi: `
## Mitä tämä on, ja miten C++-ohjelma eroaa

HTML:n teksti ei ole virta, jonka tulostat komennolla §cout§. Merkitset jokaisen palan roolin. Otsikko esittelee jakson. Kappale pitää yhden ajatuksen. Korostus merkitsee sanan, jota lukija ei saa ohittaa. C++:ssa samat merkit tulisivat konsoliin järjestyksessä, eikä ohjelmalla olisi käsitystä siitä, mikä rivi oli otsikko. Selain säilyttää roolit puussa. Ruudunlukija voi hypätä otsikon mukaan. Hakutyökalu erottaa otsikon lauseesta.

Tämä luku ei vaihda väriä eikä kirjasinta. Valitset vain oikean elementin. Koko tulee myöhemmin CSS:ssä. Jos valitset elementin siksi, että se näyttää suurelta selaimen oletustyylissä, seuraava tyylitiedosto osoittaa valinnan vääräksi. Laboratoriosivun pitää pysyä ymmärrettävänä silloinkin, kun kukaan ei näe fontin kokoa.

Jännitteen suure on yhä U ja yksikkö V. Tämän luvun lauseet voivat käskeä mittaamaan jännitteen. Ne eivät sijoita arvoa muuttujaan eivätkä piirrä lukua suuremmalla pistekoolla, jotta se näyttäisi tärkeämmältä. Tärkeys on elementin asia, ei koon.

## Esimerkki rivi riviltä

§<h1>Laboratorio</h1>§ on sivun ainoa ylätason otsikko. Se nimeää koko laboratorion, ei ensimmäistä työkalua eikä koko kurssisivustoa. Tällä kurssilla sivulla on **yksi** §h1§.

§<p>Mittaa jännite ennen kuin vaihdat vastuksen.</p>§ on yksi ajatus: mittaa jännite ennen vastuksen vaihtoa. Suure on jännite, siis U, vaikka lause käyttää suomen sanaa. Luvun vieressä yksikkö on myöhemmin V. Piirretyssä sivussa kappaleen tagit eivät näy.

§<h2>Välineet</h2>§ on jakso laboratorion alla, välineiden kohta. Se on tasoa kaksi, koska se on ensimmäisen tason otsikon alla. Et hyppää §h1§-tasolta §h3§-tasolle vain tehdäksesi tekstistä pienempää.

§<p>Tarvitset <strong>yleismittarin</strong> ja johdot.</p>§ on seuraava ajatus. Sana yleismittarin on §strong§-elementin sisällä, koska mittari on se väline, jota ei saa unohtaa. Johdotkin tarvitaan, mutta mittari on merkitty sana. Kappale alkaa uudelta riviltä. Korostettu sana pysyy lauseen sisällä. Lohkon ja rivinsisäisen elementin ero käsitellään kerran alla, ei jokaisella rivillä uudelleen.

## Säännöt, jotka on helppo tehdä väärin

Otsikot §h1§–§h6§ ovat jäsennys, eivät fonttivalikko. §h1§ on sivu. §h2§ on sivun pääjakso. §h3§ on sen jakson osa. Älä hyppää tasojen yli. Sivu, joka hyppää §h1§-tasolta §h4§-tasolle, on jäsennykseltään reikäinen, vaikka koko näyttäisi kivalta.

Ruudunlukija rakentaa sisällysluettelon otsikoista. Lue pelkät otsikot ja katso, ymmärrätkö sivun yhä. Laboratorio, Mittaa, Laske, Ohmin laki kertoo tarinan. Laboratorio, Iso teksti, Sininen ei kerro mitään. Jos otsikkolista ei kelpaa työohjeeksi, otsikot ovat koriste ja ne pitää kirjoittaa uudelleen.

Älä käytä otsikkoa painikkeena. Otsikko ei ole kontrolli, joka suorittaa toiminnon. Mittauksen poistaminen otsikkoa napsauttamalla on väärä työkalu. Dataa muuttavat toiminnot odottavat myöhempää lukua. Tässä otsikko vain nimeää jakson.

§p§ on yksi ajatus. Älä pakkaa turvallisuusvaroitusta, välinelistaa ja kaavaa samaan kappaleeseen siksi, että tyhjä tila harmittaa. Jaa ne. Älä myöskään tee uutta kappaletta yhden lauseen jokaisesta rivistä.

Selain sulauttaa tyhjän tilan tavallisessa tekstissä. Viisi välilyöntiä, rivinvaihto ja sarkain lähteessä muuttuvat sivulla yhdeksi välilyönniksi. Et voi tasata lukusaraketta painamalla välilyöntiä kappaleen sisällä. Se tapa tulee konsolista, jossa välilyönti on välilyönti. HTML:ssä sarakkeiden asettelu ei ole välilyöntejä. Kirjoita sanat, ja anna elementtien kantaa rakenne.

§br§ on pakotettu katko yhden ajatuksen sisällä, ei keino teeskennellä kappaleita. Postiosoite tai runon rivi voi käyttää sitä. Työohjetta ei pidä tehdä kymmenellä §br§-tagilla, jotka esittävät kymmentä kappaletta. Jos ajatukset ovat erillisiä, ne ovat erillisiä §p§-elementtejä. §br§ ei lisää kohtaa jäsennysluetteloon eikä vaihda korostuksen merkitystä. Kuvio §<p>rivi<br>rivi<br>rivi</p>§ on väärä, kun rivit ovat kolme eri ohjetta.

§strong§ tarkoittaa tärkeyttä. §em§ tarkoittaa painotusta, sävyn muutosta, jonka kuulisi, jos lause luettaisiin ääneen. Lauseessa mittaa jännite *ennen* vaihtoa sana ennen voisi olla §<em>ennen</em>§, koska työjärjestys on se, mikä pitää kuulla. §b§ ja §i§ ovat heikompia ulkoasuvinkkejä. Ne eivät kerro, miksi teksti on lihavoitu tai kursivoitu. Tällä kurssilla käytä §strong§ ja §em§ silloin, kun tarkoitat niitä. Älä kääri koko kappaletta §strong§-elementtiin huutaaksesi. Tavallinen mitta on yksi sana tai lyhyt fraasi.

CSS muuttaa myöhemmin kokoa, paksuutta ja väriä. Kappale voidaan piirtää suureksi. Otsikko voidaan piirtää pieneksi. Elementin nimen pitää silti olla oikein, kun niin tapahtuu. Älä valitse §h3§ siksi, että tämän päivän selain maalaa sen mieleiselläsi koolla. Leveys voidaan myöhemmin antaa vanhemman [[prosentti|percent]]-osuutena. Se luku on esitystä. Se ei päätä, minkä tason otsikon kirjoitat.

### Lohko ja rivinsisäinen

§h1§ ja §p§ ovat lohkoja. Ne alkavat uudelta riviltä ja vievät vanhempansa leveyden. §strong§ on rivinsisäinen. Se pysyy lauseessa eikä työnnä seuraavia sanoja uudelle riville. Laitat rivinsisäisen elementin lohkon sisään. Et laita lohko-otsikkoa kappaleen sisään. Tämä on sama sisäkkäisyyssääntö kuin ennen, nyt syyn kanssa: kappaleen sisus on rivinsisäistä tekstiä, ei uusi jakso.

## Toinen työstetty esimerkki

Sama pöytä, nyt jäsennyksenä.

§<h1>Laboratorio</h1>§

§<h2>Mittaa</h2>§

§<p>Mittaa <strong>jännite</strong> vastuksen yli ennen vaihtoa.</p>§

§<h2>Laske</h2>§

§<h3>Ohmin laki</h3>§

§<p>Kirjaa U ja R. Älä laske virtaa sivun sisällä.</p>§

Lue pelkät otsikot: Laboratorio, Mittaa, Laske, Ohmin laki. Sivu ymmärretään yhä. Mittaa tulee ennen Laske-jaksoa, mikä vastaa työn järjestystä. Ohmin laki on Laske-jakson alla, ei toinen sivun nimeävä otsikko, joten se on §h3§ eikä toinen §h1§. Tasoja ei hypätä. Vahva sana on jännite, suure U, koska väärän suureen mittaus tuhlaa tunnin. Yksikkö V kuuluu mitattuun arvoon, ei otsikkoon.

Ensimmäinen kappale on yksi ajatus. Toinen kappale on eri ajatus, joten se on toinen §p§. Niiden välissä ei ole §br§-tagia. Lähteen tyhjä rivi on sinua varten. Selain ei käsittele sitä rakenteena. Tagit ovat rakenne. Otsikko Ohmin laki nimeää kohdan, jossa lasket käsin. Se ei jaa U:ta R:llä.

## Miten tarkistat sen selaimessa

Avaa sivu. Näet otsikon Laboratorio, sitten varoituskappaleen, sitten Välineet, sitten lauseen yleismittarista. Sana yleismittarin on silmin vahvempi, mutta tagit §strong§ ja §</strong>§ eivät näy. Välilehden nimi on se, minkä §title§ asettaa koko dokumentissa. Tämä esimerkki on vain bodyn palanen. Pane se sivun sisään, jonka jo osaat rakentaa: §DOCTYPE§, §html§, §head§ ja §body§.

Valitse teksti ja katso lähdettä. Kappaleen sisään kirjoittamiesi rivinvaihtojen ei pidä näkyä ylimääräisinä pystyrakoina. Jos ne näkyvät, olet ehkä lisännyt §br§-tagin huomaamatta. Elements-paneelissa jäsennys on §h1§, §p§, §h2§, §p§. §strong§ on jälkimmäisen §p§-elementin lapsi, ei sen sisarus. Jos §strong§ on muuttunut kappaleen vanhemmaksi, tagit menivät ristiin ja selain korjasi ne.

Lue pelkät otsikot ääneen. Jos kurssikaveri ei saa selvää, mitä tehdä, jäsennys on koriste. Kokeile ruudunlukijaa tai selaimen otsikkolistaa, jos sellainen on. Listan pitää vastata tarkoittamaasi jäsennystä, ei fonttikokoja, joita toivoit. Piilota kappaleet mielessäsi ja katso, kulkeeko työ yhä otsikosta otsikkoon.

## Mitä tämä ei ole

Otsikko ei ole isompi kappale. Kappale ei ole §div§. Et ole vielä saanut §div§-elementtiä työkaluksi. Älä kurota nimetöntä laatikkoa vain saadaksesi tyhjää tilaa. Jos teksti on jakson nimi, se on otsikko. Jos se on yksi ajatus, se on §p§. Jos se on sana, jota ei saa ohittaa, se on §strong§. Jos se on vain puhutun painon muutos, se on §em§.

Sivu ei yhä laske virtaa. Ohmin laki otsikkona nimeää jakson, jossa opiskelija laskee käsin. Otsikko ei sovella lakia. §h3§ ei kerro lukuja. Väri on yhä CSS:ää. Silmukkaa ei ole. Tyhjä tila ei ole asettelukieli. Kappaleen kasvattaminen otsikoksi pelkän koon takia rikkoo sisällysluettelon, jonka ruudunlukija rakentaa.

Kun palautat työn, opettaja voi piilottaa värit ja silti lukea otsikot. Siksi jäsennys kirjoitetaan elementeillä, ei pistekoolla. Mitattu jännite U ja yksikkö V kuuluvat kappaleeseen, eivät otsikon kokoon.

>> Yksi §h1§. Ei hypättyjä tasoja. Otsikoiden pitää toimia yksin luettuina.
`, en: `
## What this is, and how a C++ program differs

Text in HTML is not a stream you print with §cout§. You mark the role of each piece. A heading introduces a section. A paragraph holds one thought. Emphasis marks a word the reader must not skip. In C++ the same characters would land on the console in order, and the program would have no idea which line was a title. The browser keeps roles in the tree. A screen reader can jump by heading. A search tool can tell a title from a sentence.

This chapter does not change color or typeface. You only choose the right element. Size comes later, in CSS. If you pick an element because it looks large in the browser's default style, the next stylesheet will prove the choice wrong. A lab page must stay understandable when nobody can see the font size.

## The sample, line by line

§<h1>Laboratorio</h1>§ is the only top heading on the page. It names the whole lab, not the first tool and not the whole course site. On this course the page has **one** §h1§.

§<p>Mittaa jännite ennen kuin vaihdat vastuksen.</p>§ is one thought: measure the voltage before you change the resistor. The quantity is voltage, U, even though the sentence uses the Finnish word. Beside a number, the unit is later V. The paragraph tags are not visible on the rendered page.

§<h2>Välineet</h2>§ is a section under the lab, the tools entry. It is level two because it sits under the level-one heading. You do not jump from §h1§ to §h3§ just to make the text smaller.

§<p>Tarvitset <strong>yleismittarin</strong> ja johdot.</p>§ is the next thought. The word yleismittarin sits inside §strong§ because the meter is the tool you must not forget. The wires are required too, but the meter is the marked word. The paragraph starts on a new line. The marked word stays inside the sentence. The difference between a block and an inline element is taught once below, not again on every line.

## Rules that are easy to get wrong

Headings §h1§ through §h6§ are an outline, not a font menu. §h1§ is the page. §h2§ is a major part of the page. §h3§ is a part of that part. Do not skip levels. A page that jumps from §h1§ to §h4§ has a hole in the outline even if the size looks pleasant.

A screen reader builds a table of contents from the headings. Read the headings alone and see whether you still understand the page. Laboratorio, Mittaa, Laske, Ohmin laki tells a story. Laboratorio, Big text, Blue tells nothing. If the heading list cannot serve as the work instruction, the headings are decoration and you must rewrite them.

Do not use a heading as a button. A heading is not a control that performs an action. Deleting a measurement by activating a title is the wrong tool. Actions that change data wait for a later chapter. Here a heading only names a section.

§p§ is one thought. Do not pack the safety warning, the tool list, and the formula into one paragraph because empty space annoys you. Split them. Do not make a new paragraph for every line of a single sentence either.

The browser collapses whitespace in ordinary text. Five spaces, a line break, and a tab in the source become one space on the page. You cannot line up a column of numbers by pressing the space bar inside a paragraph. That habit comes from the console, where a space is a space. In HTML, column layout is not spaces. Write the words, and let the elements carry the structure.

§br§ is a forced break inside one thought, not a way to fake paragraphs. A postal address or a line of a poem can use it. A lab instruction should not be ten §br§ tags pretending to be ten paragraphs. If the thoughts are separate, they are separate §p§ elements. §br§ does not add an entry to the outline, and it does not change what emphasis means. The pattern §<p>line<br>line<br>line</p>§ is wrong when the lines are three different instructions.

§strong§ means importance. §em§ means stress, a change of tone you would hear if the sentence were read aloud. In the idea "measure the voltage *before* you swap the resistor", the word before could be §<em>ennen</em>§, because the work order is what must be heard. §b§ and §i§ are weaker presentational hints. They do not say why the text is bold or italic. On this course, use §strong§ and §em§ when you mean them. Do not wrap a whole paragraph in §strong§ to shout. The usual span is one word or a short phrase.

CSS will later change size, weight, and color. A paragraph can be drawn large. A heading can be drawn small. The element name must still be right when that happens. Do not choose §h3§ because today's browser paints it at a size you like. A width may later be given as a [[prosentti|percent]] of the parent. That number is presentation. It does not decide which heading level you write.

### Block and inline

§h1§ and §p§ are blocks. They start on a new line and take the width of their parent. §strong§ is inline. It stays in the sentence and does not push the following words onto a new line. You put an inline element inside a block. You do not put a block heading inside a paragraph. This is the same nesting rule as before, now with a reason: the inside of a paragraph is inline text, not a new section.

## A second worked example

The same bench, now as an outline.

§<h1>Laboratorio</h1>§

§<h2>Mittaa</h2>§

§<p>Mittaa <strong>jännite</strong> vastuksen yli ennen vaihtoa.</p>§

§<h2>Laske</h2>§

§<h3>Ohmin laki</h3>§

§<p>Kirjaa U ja R. Älä laske virtaa sivun sisällä.</p>§

Read the headings alone: Laboratorio, Mittaa, Laske, Ohmin laki. The page still makes sense. Mittaa comes before Laske, which matches the order of the work. Ohmin laki sits under Laske, not as a second heading that names the page, so it is §h3§ and not another §h1§. Levels are not skipped. The strong word is jännite, the quantity U, because measuring the wrong quantity wastes the hour. The unit V belongs on the measured value, not in the heading.

The first paragraph is one thought. The second paragraph is a different thought, so it is a second §p§. There is no §br§ between them. A blank line in the source is for you. The browser does not treat it as structure. The tags are the structure. The heading Ohmin laki names the place where you compute by hand. It does not divide U by R.

## How you check it in the browser

Open the page. You should see the heading Laboratorio, then the warning paragraph, then Välineet, then the sentence about the multimeter. The word yleismittarin looks stronger, but the tags §strong§ and §</strong>§ are not visible. The tab name is whatever §title§ sets in the full document. This sample is only a body fragment. Put it inside the page you already know how to build, with §DOCTYPE§, §html§, §head§, and §body§.

Select the text and look at the source. Line breaks you typed inside the paragraph should not appear as extra vertical gaps. If they do, you may have inserted §br§ without noticing. In the Elements panel the outline is §h1§, §p§, §h2§, §p§. §strong§ is a child of the second §p§, not a sibling of it. If §strong§ has become the parent of the paragraph, the tags crossed and the browser repaired them.

Read only the headings out loud. If a classmate cannot tell what to do, the outline is decoration. Try a screen reader, or the browser's heading list if one is available. The list should match the outline you intended, not the font sizes you hoped for.

## What this is not

A heading is not a bigger paragraph. A paragraph is not a §div§. You have not been given §div§ as a tool yet. Do not reach for a nameless box just to get empty space. If the text is the name of a section, it is a heading. If it is one thought, it is a §p§. If it is a word that must not be missed, it is §strong§. If it is only a change of spoken stress, it is §em§.

The page still does not compute current. Ohmin laki as a heading names the section where the student computes by hand. The heading does not apply the law. §h3§ does not multiply numbers. Color is still CSS. A loop is still not available. Whitespace is not a layout language. Turning a paragraph into a heading only to change the size breaks the table of contents a screen reader builds.

>> One §h1§. No skipped levels. Headings must work when read alone.
` },
  linkki: { fi: `
## Mitä tämä on, ja miten C++-ohjelma eroaa

Linkki on elementti §a§, jolla on attribuutti §href§. Näkyvä teksti on tagien välissä. Osoite on attribuutissa. C++:ssa voisit avata tiedoston polkujonolla ja kaatua heti, jos polku on väärin. Selain ei tarkista kohteen olemassaoloa, kun se rakentaa puun. Tarkistus tapahtuu, kun lukija seuraa linkkiä. Puuttuva työohje on yhä kelvollinen dokumentti siihen napsautukseen asti.

Linkki on navigointia. Se vie lukijan toiseen dokumenttiin tai toiseen paikkaan. Se ei ole kutsu, joka palauttaa arvon muuttujaan. Linkin seuraaminen lataa uuden sivun, sähköpostiluonnoksen tai puhelimen käsittelijän. HTML ei saa tilakoodia, jota voisit testata §if§-lauseella. Kirjoitat vain osoitteen ja sanat.

Laboratoriosivulla linkki vie mittausohjeeseen tai kaavastoon. Se ei mittaa jännitettä U eikä kerro, onko 12 V oikea lukema. Suure ja yksikkö pysyvät tekstinä kohdesivulla. Linkki vain vie sinne.

## Esimerkki rivi riviltä

Ensimmäisessä kappaleessa sanat ovat linkin ympärillä.

§<p>§ avaa ajatuksen. Sana Lue on tavallista tekstiä. Sitten §<a href="ohje.html">mittausohje</a>§ on linkki. Näkyvät sanat ovat mittausohje. Osoite on suhteellinen URL §ohje.html§, tiedosto samassa kansiossa kuin sivu. Sanat ennen työtä. jatkavat lausetta linkin jälkeen. §</p>§ sulkee ajatuksen. Lukija näkee yhden lauseen: Lue mittausohje ennen työtä. Keskimmäiset sanat ovat linkki. Tagit eivät näy.

Toinen kappale on yksi linkki. §href="https://example.edu/kaavasto"§ on absoluuttinen URL. Siinä on skeema §https§ ja palvelin. Näkyvä teksti on Kurssin kaavasto. Se sanoo, mikä kohde on. Se ei sano klikkaa tästä.

Lähdekappaleen rivinvaihdot sulautuvat välilyönneiksi. Ne ovat olemassa, jotta tagi on helppo lukea. Ne eivät ole osa osoitetta. Jos osoitteeseen eksyy välilyönti tai rivinvaihto, kohde hajoaa, vaikka näkyvä teksti näyttäisi oikealta.

## Säännöt, jotka on helppo tehdä väärin

### Suhteelliset osoitteet

Selain ratkaisee suhteellisen osoitteen nykyisestä sivusta.

- Sama kansio: §ohje.html§
- Alikansio: §mittaukset/poyta.html§
- Ylempi kansio: §../kaavasto.html§
- Sivuston juuri: §/kaavasto.html§ alkaa palvelimen juuresta, ei nykyisestä kansiosta

§../§ tarkoittaa yhtä kansiota ylöspäin, sama ajatus kuin polku päätteessä, mutta selain ratkaisee sen sivun URL:ää vasten, ei komentotulkin työhakemistoa vasten. Työpöydältä §file://§-osoitteena avatulla tiedostolla on yhä kansiopolku. Palvelimelta jaetulla tiedostolla on sivuston kansiot. Älä oleta, että puut ovat samat. Etuliite §./§ tarkoittaa samaa kansiota ja on vapaaehtoinen.

Absoluuttinen URL sisältää skeeman. Käytä verkossa §https§-alkua. Älä liimaa §http§-alkua tottumuksesta. Absoluuttinen osoite ei riipu nykyisestä kansiosta. Käytä sitä toiselle sivustolle, älä omalle työohjeelle, joka on sivun vieressä. Suhteellinen linkki toimii yhä, kun kurssikansio nimetään uudelleen tai siirretään toiselle palvelimelle. Absoluuttinen linkki vanhalle koneellesi ei toimi.

§mailto:lab@example.edu§ avaa sähköpostiluonnoksen. §tel:+358000000§ pyytää laitetta soittamaan. Molemmat ovat §href§-arvoja. Käytä niitä vain, kun laboratorion sivu oikeasti tarjoaa yhteyden. Älä keksi puhelinnumeroa, äläkä julkaise omaa numeroasi esimerkkinä. Näkyvän tekstin pitää yhä nimetä teko, esimerkiksi Sähköposti laboratorioon.

§target="_blank"§ pyytää uutta selauskontekstia, yleensä uutta välilehteä. Jos käytät sitä, kirjoita myös §rel="noopener"§. Ilman sitä uusi sivu voi ylettyä takaisin sivulle, joka avasi sen. Et tarvitse uutta välilehteä työohjeelle. Samaan välilehteen jääminen on tavallinen tapaus. Lisää §target§ vain, kun laboratorion pitäminen auki on tarkoitus, ja lisää silloin §rel="noopener"§. Esimerkki ulos lähtevästä linkistä on §<a href="https://example.edu/kaavasto" target="_blank" rel="noopener">Kurssin kaavasto</a>§.

§download§ samalla sivustolla olevassa linkissä ehdottaa latausta navigoinnin sijaan. Käytä sitä tiedostolle, jonka opiskelija tallentaa, kuten omalla sivustollasi olevalle mittausten csv-tiedostolle: §<a href="mittaukset.csv" download>Lataa mittaukset</a>§. Attribuutti ei ole lupaus toisen sivuston tiedostoista. Se ei myöskään luo tiedostoa. Tiedoston pitää olla olemassa.

Linkin tekstin pitää toimia yksin. Ruudunlukija voi listata linkit. Mittausohje, Mittaukset, Kurssin kaavasto on käyttökelpoinen lista. Klikkaa tästä, tästä, tästä ei ole. Älä kirjoita "klikkaa tästä" äläkä "here". §a§-elementin sisällä olevat sanat ovat kohteen nimi.

Kuva linkin sisällä käyttää alt-tekstiä nimenä. Et sijoita vielä kuvia. Kun sijoitat, alt-tekstin pitää olla ne sanat, jotka olisit kirjoittanut tagien väliin. Tyhjä alt linkitetyssä kuvassa tekee tyhjän kohdan linkkilistaan. Siihen asti kirjoita nimi tekstinä.

Linkki on navigointia, ei poistoa. Poisto kuuluu lomakkeen painikkeeseen, koska selain ja muut työkalut voivat ennakoida linkin ja lukija voi avata sen vahingossa, myös keskinäppäimellä. Navigoinnin, joka muistuttaa hakua, pitää olla turvallista toistaa. "Poista tämä mittaus" elementtinä §a§ on virhe, vaikka osoite näyttäisi komennolta. Rakennat oikeat painikkeet lomakkeilla myöhemmin. Siihen asti älä teeskentele niitä linkeillä. Sivu, joka vain näytettiin, ei saa lähettää poistoa.

Selain ei tarkista, että tiedosto on olemassa, ennen napsautusta. Vihreä sivu ja siisti puu eivät todista, että §ohje.html§ on kansiossa. Editori ei ilmoita määrittelemättömästä linkistä niin kuin C++-kääntäjä ilmoittaa määrittelemättömästä funktiosta.

Näppäimistö: Tab siirtyy linkkiin, Enter avaa sen. Kohdistusmerkin pitää pysyä näkyvissä. Tyyli §:focus§ tulee CSS:ssä. Älä poista sitä myöhemmin, jotta sivu näyttäisi *siistiltä*. Näppäimistön käyttäjä ei silloin näe, mikä linkki on valmis avattavaksi. Hiiren osoitus ei korvaa kohdistusta.

Välilyönti ja varatut merkit tiedostonimessä muuttuvat osoitteessa prosenttikoodaukseksi. Välilyönti ei ole turvallinen merkki. Suosi nimiä §ohje.html§ ja §mittaukset.html§. Jos mekanismista pitää puhua, prosenttikoodattu tavu on merkin [[prosentti|percent]]-muoto, jota URL:n syntaksi ei voi pitää raakana. Älä kirjoita koodausta käsin, ellet tunne tavuja. Nimeä tiedosto uudelleen.

## Toinen työstetty esimerkki

Pieni navigointilohko laboratoriokansiolle. Sivu, jossa lohko on, elää alikansiossa. Kaavasto on yhden tason ylempänä.

§<nav>§

§<a href="ohje.html">Mittausohje</a>§

§<a href="mittaukset.html">Mittaukset</a>§

§<a href="../kaavasto.html">Kaavasto</a>§

§<a href="https://example.edu/kaavasto">Kurssin kaavasto verkossa</a>§

§</nav>§

§ohje.html§ ja §mittaukset.html§ ovat samassa kansiossa kuin sivu. §../kaavasto.html§ on ylempi kansio. Https-osoite on toisen palvelimen kopio, joten se on absoluuttinen, ja näkyvä teksti sanoo sen olevan verkossa oleva kaavasto, ei paikallinen tiedosto. Jokainen linkki voidaan lukea yksin. Mikään ei sano klikkaa tästä. §target§ puuttuu, koska laboratorion pitää pysyä yhdessä välilehdessä. Poistolinkkiä ei ole.

§nav§ on navigointilinkkien jakso. Se ei tyylitä niitä palkiksi. CSS tekee sen myöhemmin. Elementti vain sanoo, miksi nämä linkit on ryhmitetty. Nimet Mittausohje ja Mittaukset kertovat, mitä tiedostoja pöydällä tarvitaan, ennen kuin kukaan laskee U:n ja R:n suhdetta.

## Miten tarkistat sen selaimessa

Tallenna sivu HTML-tiedostona §ohje.html§-tiedoston viereen, jos se on olemassa. Osoita linkkiä. Tilarivi näyttää URL:n, jonka selain avaa. §ohje.html§-linkillä polun pitää olla samassa kansiossa, ei jollain toisella koneella. Https-linkillä tilarivin pitää näyttää §https://example.edu/kaavasto§. Jos tilarivi näyttää väärän kansion, suhteellinen polku on väärin, vaikka sanat näyttäisivät oikeilta.

Napsauta puuttuvaa tiedostoa. Saat selaimen tai palvelimen virhesivun, et kääntäjän ilmoitusta editorissa. Luo tiedosto tai korjaa polku, ja napsauta uudelleen. Keskipainike avaa linkin uuteen välilehteen ja jättää laboratorion paikalleen. Se on toinen syy, miksi tuhoava toiminto ei saa olla linkki: keskinapsaus laukaisisi sen ilman varoitusta.

Paina Tab, kunnes kohdistus on sanassa Mittausohje. Paina Enter. Ohjesivu avautuu. Shift+Tab siirtyy taaksepäin. Jos et näe kohdistusrengasta, selain näyttää sen, ja sinun pitää katsoa uudelleen ennen kuin koskaan piilotat sen CSS:llä. Avaa lähdekoodi ja tarkista, että näkyvät sanat ovat tagien välissä ja osoite vain §href§-attribuutissa. Tavallinen vaihto on näyttää URL tekstinä ja piilottaa oikea nimi. Se on sallittua ja silti huono linkki, jos URL on pitkä kysely. Suosi ihmisen lukemaa nimeä.

## Mitä tämä ei ole

Linkki ei ole painike. Painike käynnistää toiminnan tällä sivulla. Linkki vie jonnekin. §window.location§ JavaScriptissä ei myöskään kuulu tähän lukuun. Et sijoita uutta osoitetta skriptistä siirtääksesi lukijaa. Kirjoitat elementin §a§ ja attribuutin §href§.

Linkki ei todista mittausta oikeaksi. Se ei laske U:ta jaettuna R:llä. Se ei tyylitä itseään värilliseksi painikkeeksi. Jos kohde on tyylitiedosto tai skripti, olet kurssista edellä. Osoita HTML-dokumentteihin ja, kun on pakko, samalla sivustolla olevaan tiedostoon, jonka opiskelija lataa.

>> Tagien välissä olevien sanojen pitää nimetä kohde, kun ne luetaan yksin.
`, en: `
## What this is, and how a C++ program differs

A link is an element, §a§, with an §href§ attribute. The visible text sits between the tags. The address sits in the attribute. In C++ you might open a file by a path string and fail immediately if the path is wrong. The browser does not check that the target exists when it builds the tree. The check happens when the reader follows the link. A missing lab instruction is still a valid document until that click.

A link is navigation. It takes the reader to another document or another place. It is not a call that returns a value into a variable. Following a link loads a new page, a mail draft, or a phone handler. Your HTML does not receive a status code you can test with §if§. You only write the address and the words.

## The sample, line by line

In the first paragraph the words sit around the link.

§<p>§ opens the thought. The word Lue is ordinary text. Then §<a href="ohje.html">mittausohje</a>§ is the link. The visible words are mittausohje. The address is the relative URL §ohje.html§, a file in the same folder as the page. The words ennen työtä. continue the sentence after the link. §</p>§ closes the thought. The reader sees one sentence: Lue mittausohje ennen työtä. The middle words are the link. The tags are not shown.

The second paragraph is a single link. §href="https://example.edu/kaavasto"§ is an absolute URL. It includes the scheme §https§ and a host. The visible text is Kurssin kaavasto. It says what the destination is. It does not say click here.

Line breaks inside the source paragraphs collapse to spaces. They exist so the tag is easy to read. They are not part of the address.

## Rules that are easy to get wrong

### Relative addresses

The browser resolves a relative address from the current page.

- Same folder: §ohje.html§
- Subfolder: §mittaukset/poyta.html§
- Parent folder: §../kaavasto.html§
- Site root: §/kaavasto.html§ starts at the host root, not at the current folder

§../§ means one folder up, the same idea as a path in a terminal, but the browser resolves it against the page URL, not against your shell's working directory. A file opened as a §file://§ URL from the desktop still has a folder path. A file served from a site has the site's folders. Do not assume the trees match.

An absolute URL includes the scheme. Use §https§ for pages on the web. Do not paste §http§ out of habit. An absolute address does not depend on the current folder. Use it for another site, not for your own instruction file that sits next to the page. A relative link still works when the course folder is renamed or moved to another host. An absolute link to your old machine does not.

§mailto:lab@example.edu§ opens a mail draft. §tel:+358000000§ asks the device to place a call. Both are §href§ values. Use them only when the lab page really offers a contact. The visible text should still name the action, for example Email the lab.

§target="_blank"§ asks for a new browsing context, usually a new tab. If you use it, also write §rel="noopener"§. Without that, the new page can reach back to the page that opened it. You do not need a new tab for the lab instructions. Staying in the same tab is the normal case. Add §target§ only when keeping the lab page open is the point, and then add §rel="noopener"§. A link that leaves the site looks like §<a href="https://example.edu/kaavasto" target="_blank" rel="noopener">Kurssin kaavasto</a>§.

§download§ on a same-site link suggests a download instead of navigation. Use it for a file the student should save, such as a csv of measurements on your own site: §<a href="mittaukset.csv" download>Lataa mittaukset</a>§. The attribute is not a promise about another site's files. It does not create the file either. The file must exist.

Link text must make sense alone. A screen reader can list the links. Mittausohje, Mittaukset, Kurssin kaavasto is a usable list. Click here, here, here is not. Do not write "klikkaa tästä" or "here". The words inside §a§ are the name of the destination.

An image inside a link uses its alt text as the name. You are not placing images yet. When you do, the alt text must be the words you would have written between the tags. An empty alt on a linked image makes an empty entry in the links list. Until then, write the name as text.

A link is navigation, not a delete action. Deletion belongs on a form button, because the browser and other tools may prefetch a link, and the reader may open it by accident, including with a middle click. A navigation that behaves like a lookup must be safe to repeat. "Delete this measurement" as an §a§ is a bug even if the address looks like a command. You will build real buttons with forms later. Until then, do not fake them with links.

The browser does not check that the file exists until the click. A green page and a tidy tree do not prove that §ohje.html§ is in the folder. Your editor will not report an undefined link the way a C++ compiler reports an undefined function.

Keyboard: Tab moves to the link, Enter opens it. The focus mark must stay visible. The §:focus§ style comes in CSS. Do not remove it later to make the page look *tidy*. A keyboard user then cannot see which link is armed.

Spaces and reserved characters in a file name become percent-encoding in the address. A space is not a safe character. Prefer names such as §ohje.html§ and §mittaukset.html§. If you must mention the mechanism, a percent-encoded byte is the [[prosentti|percent]] form of a character that URL syntax cannot hold raw. Do not write encodings by hand unless you know the bytes. Rename the file instead.

## A second worked example

A small navigation block for the lab folder. The page that contains it lives in a subfolder. The formula sheet is one level up.

§<nav>§

§<a href="ohje.html">Mittausohje</a>§

§<a href="mittaukset.html">Mittaukset</a>§

§<a href="../kaavasto.html">Kaavasto</a>§

§<a href="https://example.edu/kaavasto">Kurssin kaavasto verkossa</a>§

§</nav>§

§ohje.html§ and §mittaukset.html§ are in the same folder as the page. §../kaavasto.html§ is the parent folder. The https address is another host's copy, so it is absolute, and the visible text says it is the online sheet, not the local file. Each link can be read alone. None of them says click here. There is no §target§, because the lab should stay in one tab. There is no delete link.

§nav§ is a group of navigation links. It does not style them into a bar. CSS will do that later. The element only says why these links are grouped. The names Mittausohje and Mittaukset tell you which files the bench needs before anyone computes a ratio of U and R.

## How you check it in the browser

Save the page as HTML beside §ohje.html§ if that file exists. Hover a link. The status bar shows the URL the browser will open. For §ohje.html§ the path should be in the same folder, not on some other machine. For the https link the status bar should show §https://example.edu/kaavasto§. If the status bar shows the wrong folder, the relative path is wrong even when the words look right.

Click a missing file. You get an error page from the browser or from the server, not a compiler diagnostic in your editor. Create the file or fix the path, then click again. Middle-click opens the link in a new tab and leaves the lab page where it was. That is another reason a destructive action must not be a link: a middle click would fire it without warning.

Press Tab until the focus sits on Mittausohje. Press Enter. The instruction page opens. Shift+Tab moves backward. If you cannot see the focus ring, the browser is showing it, and you should look again before you ever hide it with CSS. Open view source and confirm that the visible words are between the tags and the address is only in §href§. Prefer the name a human can read.

## What this is not

A link is not a button. A button starts a behavior on this page. A link goes somewhere. §window.location§ in JavaScript is not this chapter either. You do not assign a new address from a script to move the reader. You write an §a§ element and an §href§ attribute.

A link does not prove the measurement is correct. It does not compute U divided by R. It does not style itself into a colored button. If the destination is a stylesheet or a script, you are ahead of the course. Point at HTML documents and, when you must, at a same-site file the student should download.

>> The words between the tags must name the destination when they are read alone.
` },
};
