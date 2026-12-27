import type { Language } from "./types";
import { htmlFormLessons } from "./html-course";
import { HTML_CHAPTERS } from "./html-chapters";
import { HTML_CHAPTERS_INTRO } from "./html-chapters-intro";

const HTML_COURSE = { ...HTML_CHAPTERS_INTRO, ...HTML_CHAPTERS };

const htmlBase: Language = {
  id: "html",
  name: "HTML",
  short: "HTML",
  runnable: false,
  blurb: {
    fi: "Sivun rakenne. HTML kertoo, mikä on otsikko, linkki tai kuva. Se ei vielä päätä värejä.",
    en: "The structure of a page. HTML says what is a heading, a link or a picture. It does not choose colors yet.",
  },
  run: {
    fi: "Tallenna tiedosto päätteellä .html ja avaa se selaimessa.",
    en: "Save the file with a .html ending and open it in a browser.",
  },
  lessons: [
    {
      id: "sivu",
      topic: "perusteet",
      title: { fi: "Sivu ja tunnisteet", en: "A page and tags" },
      blurb: {
        fi: "HTML-sivu on tunnisteita. Tunniste alkaa kulmasulkeella ja loppuu samaan nimeen kauttaviivalla.",
        en: "An HTML page is tags. A tag starts with an angle bracket and ends with the same name and a slash.",
      },
      points: [
        { fi: "html, head ja body ovat sivun runko.", en: "html, head and body are the skeleton of the page." },
        { fi: "title näkyy selaimen välilehdessä, ei sivun keskellä.", en: "title shows on the browser tab, not in the middle of the page." },
      ],
      file: "page.html",
      code: `<!DOCTYPE html>
<html lang="fi">
  <head>
    <meta charset="utf-8">
    <title>Kurssisivu</title>
  </head>
  <body>
    <h1>Ohjelmointi</h1>
    <p>Ensimmäinen sivu.</p>
  </body>
</html>`,
      output: `Ohjelmointi
Ensimmäinen sivu.`,
      theory: {
        fi: `## HTML ei ole ohjelma

**HTML** kuvaa sivun osat. Se ei laske, ei silmukoi eikä palauta arvoa. C++-ohjelma alkaa §main§-funktiosta ja päättyy, kun funktio palaa. HTML-tiedosto on puu, jonka selain lukee ylhäältä alas ja pitää muistissa niin kauan kuin välilehti on auki. Jos olet tottunut siihen, että kääntäjä hylkää puuttuvan sulun, totuttele tähän: selain yrittää korjata rikkinäisen HTML:n ja näyttää silti jotain. Siksi virhe ei aina näy kaatumisena. Se näkyy vääränä rakenteena.

## Tunniste

Tunniste alkaa merkillä §<§ ja päättyy merkkiin §>§. Alkutunnisteessa on nimi, esimerkiksi §p§. Lopputunnisteessa on sama nimi ja kauttaviiva: §</p>§. Niiden välissä on sisältö. Sisältö voi olla tekstiä tai toisia tunnisteita. Silloin puhutaan sisäkkäisyydestä. Kappaleen sisällä voi olla vahvennus. Vahvennuksen sisällä ei pidä olla koko sivua.

Jotkin tunnisteet eivät kääri sisältöä. §meta§, §img§ ja §input§ päättyvät alkutunnisteeseen. Niihin ei kirjoiteta lopputunnistetta. Attribuutti on nimi ja arvo alkutunnisteen sisällä: §lang="fi"§. Arvo on lainausmerkeissä. Attribuutti ei ole lapsi. Se on tiedon pala itse elementistä.

Sisennys ei muuta puuta. Selain ei näe välilyöntejä rakenteena. Sisennät, jotta sinä näet, mikä elementti on minkäkin sisällä. Kun lopputunniste puuttuu, sisennyksestä näet sen ennen kuin selain arvaa puolestasi.

## Dokumentin runko

§<!DOCTYPE html>§ tiedoston ensimmäisenä rivinä kertoo, että tämä on nykyistä HTML:ää. Ilman sitä vanhat selaimet saattoivat vaihtaa yhteensopivuustilaan ja piirtää laatikoita eri tavalla. Kirjoita se aina.

§html§ on puun juuri. §lang§ kertoo kielen. Suomeksi §lang="fi"§, englanniksi §lang="en"§. Ruudunlukija käyttää tätä ääntämykseen. Väärä kieli ei riko ulkoasua, mutta se rikkoo ääneen luetun sivun.

§head§ on konepelti. Sinne kuuluvat merkistö, välilehden nimi, tyylitiedosto ja skripti. §body§ on se, minkä ihminen näkee: otsikot, kappaleet, kuvat ja lomakkeet. Älä laita näkyvää otsikkoa head-osaan. Älä laita §title§-elementtiä body-osaan ja odota, että se on sivun pääotsikko. title on välilehden teksti. Sivun pääotsikko on §h1§ bodyssa.

## Merkistö

§<meta charset="utf-8">§ sanoo, että tiedoston tavut ovat UTF-8-tekstiä. Ilman sitä ä ja ö voivat muuttua kahdeksi roskamerkiksi. [[Tekstin koko tavuina|textsize]] auttaa muistamaan, että merkki ei aina ole yksi tavu. Kirjoita charset heti head-osan alkuun, ennen muita elementtejä, jotta selain ei ehdi arvata väärin.

Tiedosto kannattaa tallentaa samalla koodauksella. Editori, joka tallentaa vanhalla Windows-koodauksella, ja HTML, joka väittää olevansa UTF-8, riitelevät. Silloin vika ei ole tunnisteessa vaan tiedoston tavuissa.

## Miten luet esimerkin

Esimerkki on kokonainen sivu, pienin järkevä sellainen.

- DOCTYPE kertoo tilan.
- html lang="fi" nimeää kielen.
- head sisältää merkistön ja välilehden nimen *Kurssisivu*.
- body sisältää otsikon ja yhden kappaleen.

Selain näyttää bodyn. Välilehdessä lukee title. Jos näet vain sanan Ohjelmointi ja kappaleen, sivu toimii. Jos näet tunnisteet tekstinä, tiedosto ei ole auki selaimessa vaan editorissa, tai palvelin kertoo tiedoston olevan pelkkää tekstiä.

>> Lopputunniste sulkee sen elementin, jonka nimi siinä on, ei "viimeksi avattua jollakin tavalla". Kun sisäkkäisyys menee ristiin, selain korjaa puun eikä kerro siitä kääntäjän virheenä. Tarkista rakenne, älä vain sitä miltä sivu sattuu näyttämään.

HTML on kurssin ensimmäinen kieli, koska CSS tarvitsee elementtejä joita tyylittää ja JavaScript tarvitsee elementtejä joita etsiä. React myöhemmin palauttaa tätä samaa puuta. Jos puu on epäselvä jo tässä, myöhemmät kielet tuntuvat taikuudelta. Ne eivät ole. Ne käsittelevät näitä tunnisteita.`,
        en: `## HTML is not a program

**HTML** describes the parts of a page. It does not calculate, loop or return a value. A C++ program starts at §main§ and ends when that function returns. An HTML file is a tree the browser reads from top to bottom and keeps for as long as the tab is open. If you are used to a compiler rejecting a missing brace, get used to this: the browser tries to repair broken HTML and still shows something. An error does not always look like a crash. It looks like the wrong structure.

## A tag

A tag starts with §<§ and ends with §>§. The opening tag has a name, for example §p§. The closing tag has the same name and a slash: §</p>§. Between them is the content. The content may be text or other tags. That is nesting. A paragraph may contain a strong word. A strong word should not contain the whole page.

Some tags do not wrap content. §meta§, §img§ and §input§ end at the opening tag. You do not write a closing tag for them. An attribute is a name and a value inside the opening tag: §lang="fi"§. The value is in quotes. An attribute is not a child. It is a fact about the element itself.

Indentation does not change the tree. The browser does not see spaces as structure. You indent so that you can see which element sits inside which. When a closing tag is missing, the indent shows it before the browser guesses for you.

## The skeleton

§<!DOCTYPE html>§ on the first line says this is modern HTML. Without it, old browsers could switch into a compatibility mode and draw boxes differently. Always write it.

§html§ is the root of the tree. §lang§ names the language. Finnish is §lang="fi"§, English is §lang="en"§. A screen reader uses this for pronunciation. The wrong language does not break the layout, but it breaks the page when it is read aloud.

§head§ is under the hood. Character set, the tab name, the stylesheet and the script belong there. §body§ is what a person sees: headings, paragraphs, pictures and forms. Do not put a visible heading in the head. Do not put the §title§ element in the body and expect it to be the page's main heading. title is the tab text. The page's main heading is an §h1§ in the body.

## The character set

§<meta charset="utf-8">§ says the bytes of the file are UTF-8 text. Without it, ä and ö can turn into two garbage characters. [[Text size in bytes|textsize]] is a reminder that a character is not always one byte. Write charset at the start of the head, before other elements, so the browser does not guess wrong first.

Save the file in the same encoding. An editor that saves old Windows bytes, and HTML that claims to be UTF-8, disagree. Then the bug is not the tag. It is the bytes of the file.

## How to read the sample

The sample is a whole page, the smallest one that still makes sense.

- DOCTYPE sets the mode.
- html lang="fi" names the language.
- head holds the character set and the tab name *Kurssisivu*.
- body holds a heading and one paragraph.

The browser shows the body. The tab shows the title. If you see only the word Ohjelmointi and the paragraph, the page works. If you see the tags as text, the file is open in an editor, or the server says the file is plain text.

>> A closing tag closes the element whose name it carries, not "whatever was opened most recently in some sense". When nesting crosses, the browser repairs the tree and does not report it as a compiler error. Check the structure, not only how the page happens to look.

HTML is the first language on this course because CSS needs elements to style and JavaScript needs elements to find. React later returns this same tree. If the tree is unclear already here, the later languages feel like magic. They are not. They handle these tags.`,
      },
      tags: ["html", "doctype", "head", "body", "tunniste", "tag"],
    },
    {
      id: "teksti",
      topic: "perusteet",
      title: { fi: "Otsikot ja kappaleet", en: "Headings and paragraphs" },
      blurb: {
        fi: "h1 on sivun pääotsikko. p on kappale. strong korostaa merkityksen, ei vain lihavointia.",
        en: "h1 is the page's main heading. p is a paragraph. strong marks importance, not just bold type.",
      },
      points: [
        { fi: "Käytä yhtä h1-otsikkoa sivua kohti.", en: "Use one h1 heading per page." },
        { fi: "h2 ja h3 ovat alaotsikoita, eivät isompaa fonttia.", en: "h2 and h3 are subheadings, not a bigger font." },
      ],
      file: "text.html",
      code: `<h1>Laboratorio</h1>
<p>Mittaa jännite ennen kuin vaihdat vastuksen.</p>
<h2>Välineet</h2>
<p>Tarvitset <strong>yleismittarin</strong> ja johdot.</p>`,
      output: `Laboratorio
Mittaa jännite ennen kuin vaihdat vastuksen.
Välineet
Tarvitset yleismittarin ja johdot.`,
      theory: {
        fi: `## Otsikko on rakenne, ei koko

**Otsikko** kertoo, missä kohtaa sivun jäsentelyä ollaan. §h1§ on koko sivun aihe. §h2§ jakaa aiheen osiin. §h3§ jakaa osan kohdiksi. Numerot jatkuvat §h6§ asti. Älä valitse numeroa sen mukaan, että haluat isomman fontin. Fontin koko on CSS:n tehtävä. Numero on taso, samaan tapaan kuin luvun ja alaluvun numerointi raportissa.

Yksi §h1§ sivua kohti riittää. Toinen h1 saa sivun näyttämään siltä kuin siinä olisi kaksi eri dokumenttia. Älä hyppää tasojen yli, koska h4 sattuu näyttämään sopivalta. Ruudunlukija rakentaa otsikoista sisällysluettelon. Hyppy h1:stä h4:ään on puuttuva luku.

## Kappale

**Kappale** §p§ on yksi ajatus. Selain lisää kappaleiden väliin tyhjää. Rivinvaihto tiedostossa ei aloita uutta kappaletta. Selain sulauttaa peräkkäiset välilyönnit ja rivinvaihdot yhdeksi välilyönniksi tekstin sisällä. Jos haluat pakotetun rivin saman ajatuksen sisällä, käytä §br§. Useimmiten uusi §p§ on selkeämpi, koska se on oma elementti johon voi myöhemmin viitata.

Älä tee kappaleita pelkillä §br§-merkeillä. Silloin sivulla ei ole kappaleita, on vain yksi pitkä teksti ja pakotettuja rivejä. CSS ei voi erottaa ajatuksia, joita ei ole merkitty.

## Merkitys ja ulkoasu

§strong§ tarkoittaa, että sana on tärkeä sisällön kannalta. §em§ tarkoittaa painotusta, kuten äänenpainoa lauseessa. Selain näyttää ne oletuksena lihavoituna ja kursiivina, mutta merkitys on elementissä. Myöhemmin CSS voi näyttää strong-sanan värillä. Merkitys säilyy, vaikka ulkoasu vaihtuisi.

§b§ ja §i§ ovat heikompia. Ne sanovat lähinnä "piirrä lihavoituna" ja "piirrä kursiivina" ilman vahvaa painotusta. Kurssilla käytä strong ja em, kun haluat merkityksen. Käytä CSS:ää, kun haluat vain ulkoasun.

Tavallinen teksti ilman tunnistetta bodyssa toimii, mutta se ei ole kappale. Kääri lauseet §p§-elementtiin, jotta rakenteessa on solmu eikä irtonaisia merkkejä.

## Esimerkki

§h1§ *Laboratorio* on sivun aihe. Ensimmäinen kappale kertoo järjestyksen: mittaa ennen kuin vaihdat vastuksen. §h2§ *Välineet* aloittaa osan. Sen kappaleessa §strong§ korostaa yleismittarin, koska ilman sitä ohjetta ei voi tehdä. Tämä on pieni sivu, mutta tasot ovat jo oikein: h1, sitten h2, ei toisinpäin.

>> Älä käytä otsikkoa napin tavoin äläkä nappia otsikon tavoin. Otsikko ei lähetä lomaketta. Painike ei ole sisällysluettelon rivi. Jos teet otsikosta ison värillisen laatikon CSS:llä, se saa näyttää painikkeelta vain jos se on oikeasti linkki tai painike.

Kun kirjoitat raportin sivuksi, lue pelkät otsikot peräkkäin. Jos niistä ei ymmärrä sivun kulkua, rakenne on kesken vaikka kappaleet olisivat hyviä. CSS ei korjaa otsikkotasoa. Se vain suurentaa sen tekstin, jonka taso on jo väärä.`,
        en: `## A heading is structure, not size

A **heading** says where you are in the outline of the page. §h1§ is the subject of the whole page. §h2§ splits the subject into parts. §h3§ splits a part into points. The numbers go on to §h6§. Do not pick the number because you want a bigger font. Font size is CSS. The number is the level, the same way a report numbers a chapter and a section.

One §h1§ per page is enough. A second h1 makes the page look like two documents. Do not skip levels because h4 happens to look right. A screen reader builds a table of contents from the headings. A jump from h1 to h4 is a missing chapter.

## A paragraph

A **paragraph** §p§ is one thought. The browser adds space between paragraphs. A line break in the file does not start a new paragraph. The browser collapses spaces and line breaks inside text into a single space. If you need a forced break inside the same thought, use §br§. Most of the time a new §p§ is clearer, because it is its own element you can point at later.

Do not build paragraphs out of §br§ tags alone. Then the page has no paragraphs, only one long run of text and forced breaks. CSS cannot separate thoughts that were never marked.

## Meaning and look

§strong§ means the word matters for the content. §em§ means emphasis, like stress in a sentence. The browser shows them bold and italic by default, but the meaning is the element. Later CSS may show a strong word in a color. The meaning stays when the look changes.

§b§ and §i§ are weaker. They mostly say "draw this bold" and "draw this italic" without strong emphasis. On this course use strong and em when you want the meaning. Use CSS when you only want the look.

Loose text in the body with no tag still shows, but it is not a paragraph. Wrap sentences in a §p§ so the structure has a node, not stray characters.

## The sample

The §h1§ *Laboratorio* is the subject of the page. The first paragraph gives the order: measure before you change the resistor. The §h2§ *Välineet* starts a part. In its paragraph §strong§ marks the multimeter, because the instruction cannot be followed without it. The page is small, and the levels are already right: h1, then h2, not the other way around.

>> Do not use a heading as a button, and do not use a button as a heading. A heading does not submit a form. A button is not a row in the table of contents. If CSS turns a heading into a big colored box, it may look like a button only when it is actually a link or a button.

When you turn a report into a page, read the headings alone, in order. If they do not tell the path of the page, the structure is unfinished even when the paragraphs are good. CSS does not fix a heading level. It only enlarges text whose level is already wrong.`,
      },
      tags: ["h1", "p", "strong", "em", "otsikko", "heading"],
    },
    {
      id: "linkki",
      topic: "perusteet",
      title: { fi: "Linkit", en: "Links" },
      blurb: {
        fi: "a-tunniste vie toiselle sivulle. href on osoite. Linkin tekstin pitää kertoa, minne se vie.",
        en: "The a tag goes to another page. href is the address. The link text must say where it goes.",
      },
      points: [
        { fi: "href=\"ohje.html\" on samassa kansiossa.", en: "href=\"ohje.html\" is in the same folder." },
        { fi: "https:// aloittaa toisen sivuston osoitteen.", en: "https:// starts an address on another site." },
      ],
      file: "link.html",
      code: `<p>
  Lue
  <a href="ohje.html">mittausohje</a>
  ennen työtä.
</p>
<p>
  <a href="https://example.edu/kaavasto">Kurssin kaavasto</a>
</p>`,
      output: `Lue mittausohje ennen työtä.
Kurssin kaavasto`,
      theory: {
        fi: `## Linkki on osoite, ei koriste

**Linkki** on §a§-elementti, jonka §href§ kertoo minne siirrytään. Ilman href-arvoa sana ei ole linkki. Se on pelkkä teksti, jota ei voi avata. Näkyvä teksti kirjoitetaan tunnisteiden väliin. Osoite ei ole se teksti, jonka ihminen lukee. Esimerkissä sana *mittausohje* vie tiedostoon §ohje.html§. Lukija näkee ohjeen nimen, ei tiedostonimeä.

C++-ohjelmassa siirtymä olisi funktion kutsu tai tiedoston avaus polulla. HTML:ssa et kutsu funktiota. Selain avaa osoitteen, kun käyttäjä aktivoi linkin hiirellä tai näppäimistöllä. Enter näppäimistöltä toimii, koska elementti on oikea linkki.

## Suhteellinen ja täysi osoite

Suhteellinen osoite lasketaan siitä tiedostosta, jossa linkki on.

- §ohje.html§ on samassa kansiossa.
- §mittaus/ohje.html§ on alikansiossa.
- §../ohje.html§ nousee yhden kansion ylös.
- §/ohje.html§ alkaa sivuston juuresta, ei nykyisestä kansiosta.

Täysi osoite alkaa §https://§ ja nimeää palvelimen. §https://example.edu/kaavasto§ toimii, vaikka sivu siirtyisi toiseen kansioon. Suhteellinen osoite hajoaa, jos tiedosto vaihtaa kansiota etkä päivitä linkkiä. Kurssin sisäisissä sivuissa suhteellinen osoite on yleensä oikea. Toiseen sivustoon tarvitaan täysi osoite.

§mailto:nimi@example.edu§ avaa sähköpostiohjelman. §tel:+358401234567§ avaa puhelun puhelimessa. Ne ovat yhä href-arvoja, eivät omia elementtejä.

## Uusi välilehti ja lataus

§target="_blank"§ avaa kohteen uuteen välilehteen. Lisää silloin §rel="noopener"§, jotta uusi sivu ei saa kahvaa takaisin sinun sivuusi. Älä avaa joka linkkiä uuteen välilehteen. Käyttäjä kadottaa paluupolun. Uusi välilehti sopii lähteeseen, jonka halutaan jäävän auki työn alle.

§download§ ehdottaa, että selain tallentaa tiedoston avaamisen sijaan. Se toimii luotettavasti saman sivuston tiedostoille. Toisen palvelimen tiedostoa selain ei aina suostu lataamaan tällä attribuutilla.

## Teksti

Linkin tekstin pitää kertoa kohde ilman ympäröivää lausetta. *Mittausohje* toimii listassa yksinään. *Klikkaa tästä* ei kerro mitään, kun ruudunlukija lukee pelkät linkit. Älä toista osoitetta tekstinä, ellei osoite itse ole se tieto jonka haluat näyttää, kuten lähdeviitteessä.

Kuva voi olla linkin sisältö. Silloin kuvan §alt§ on linkin teksti. Tyhjä alt kuvallisessa linkissä tekee linkistä nimettömän.

## Esimerkki

Ensimmäinen kappale linkittää saman kansion ohjeeseen keskellä lausetta. Toinen kappale on kokonaan linkki toiselle sivustolle. Molemmissa href on osoite ja välissä oleva teksti on nimi. Jos ohje.html puuttuu, selain näyttää virhesivun. HTML ei tarkista tiedoston olemassaoloa etukäteen, toisin kuin C++-kääntäjä joka voi huomata puuttuvan otsaketiedoston vain jos jokin työkalu sen tarkistaa. Selain huomaa puutteen vasta pyynnön lähtiessä.

>> Älä käytä linkkiä toimintoon, joka muuttaa dataa, kuten "poista mittaus". Linkin saa avata vahingossa, esikatsella ja jättää hakukoneen seurattavaksi. Poisto on lomakkeen painike. Linkki vain vie paikasta toiseen.

Kun sivuja on useita, pidä nimet tiedostoissa englanninkielisinä ja pieninä, kuten §guide.html§, jos projekti on jaettu. Näkyvä teksti saa olla suomeksi. Osoite on osa ohjelmaa. Teksti on käyttöliittymää.`,
        en: `## A link is an address, not decoration

A **link** is an §a§ element whose §href§ says where to go. Without href the word is not a link. It is only text, and it cannot be opened. The visible text sits between the tags. The address is not the text a person reads. In the sample the word *mittausohje* goes to the file §ohje.html§. The reader sees the name of the guide, not the file name.

In a C++ program a jump would be a function call or opening a file by path. In HTML you do not call a function. The browser opens the address when the user activates the link with a mouse or the keyboard. Enter works from the keyboard because the element is a real link.

## Relative and full addresses

A relative address is resolved from the file that contains the link.

- §ohje.html§ is in the same folder.
- §mittaus/ohje.html§ is in a subfolder.
- §../ohje.html§ goes up one folder.
- §/ohje.html§ starts at the site root, not at the current folder.

A full address starts with §https://§ and names the server. §https://example.edu/kaavasto§ still works if the page moves to another folder. A relative address breaks if the file changes folder and you do not update the link. Inside a course, a relative address is usually right. Another site needs a full address.

§mailto:name@example.edu§ opens a mail program. §tel:+358401234567§ starts a call on a phone. They are still href values, not their own elements.

## A new tab and a download

§target="_blank"§ opens the target in a new tab. Add §rel="noopener"§ then, so the new page does not get a handle back to yours. Do not open every link in a new tab. The user loses the way back. A new tab fits a source you want to keep open under the work.

§download§ suggests that the browser save the file instead of showing it. It is reliable for files on the same site. A browser will not always download another server's file because of this attribute.

## The text

The link text has to name the target without the sentence around it. *Measurement guide* works alone in a list. *Click here* says nothing when a screen reader reads only the links. Do not repeat the address as the text, unless the address itself is the information you want to show, as in a citation.

A picture may be the content of a link. Then the image's §alt§ is the link text. An empty alt on a linked image makes a nameless link.

## The sample

The first paragraph links to a guide in the same folder, in the middle of a sentence. The second paragraph is entirely a link to another site. In both, href is the address and the text between the tags is the name. If ohje.html is missing, the browser shows an error page. HTML does not check that the file exists ahead of time. The browser notices the gap only when the request leaves.

>> Do not use a link for an action that changes data, such as "delete measurement". A link can be opened by accident, prefetched, and followed by a search engine. Deletion is a form button. A link only moves from one place to another.

When there are many pages, keep file names in English and lowercase, such as §guide.html§, if the project is shared. The visible text may be Finnish. The address is part of the program. The text is the interface.`,
      },
      tags: ["a", "href", "linkki", "link", "url"],
    },
    {
      id: "kuva",
      topic: "tieto",
      title: { fi: "Kuvat", en: "Images" },
      blurb: {
        fi: "img näyttää kuvatiedoston. src on tiedoston osoite ja alt kertoo kuvan, jos sitä ei näe.",
        en: "img shows an image file. src is the file address and alt describes the picture if it cannot be seen.",
      },
      points: [
        { fi: "img ei tarvitse lopputunnistetta.", en: "img does not need a closing tag." },
        { fi: "alt ei ole kuvateksti sivulla. Se on varateksti.", en: "alt is not a caption on the page. It is the fallback text." },
      ],
      file: "image.html",
      code: `<img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">
<p>Kytkentäkaavio.</p>`,
      output: `[kuva: Sarjaankytketty vastus ja ledi]
Kytkentäkaavio.`,
      theory: {
        fi: `**Kuva** on erillinen tiedosto, jonka sivu vain näyttää. §src§ osoittaa tiedostoon, kuten §kytkenta.png§. Jos polku on väärä, selain näyttää rikkinäisen kuvan ja §alt§-tekstin.

Kuvan tiedostokoko on tavuja. Iso kuva hidastaa sivua, koska selain joutuu hakemaan kaikki tavut. [[Datakoon muunnos|datasize]] kertoo, onko kuva kilotavuja vai megatavuja.

>> Kirjoita alt niin, että sen kuulemalla ymmärtää kuvan asian. Koristekuvalle alt saa olla tyhjä: §alt=""§. Älä kirjoita alkuun sanaa *kuva*, ruudunlukija sanoo sen jo.`,
        en: `An **image** is a separate file that the page only displays. §src§ points at the file, such as §kytkenta.png§. If the path is wrong, the browser shows a broken image and the §alt§ text.

An image's file size is bytes. A large image slows the page, because the browser has to fetch every byte. [[Data size conversion|datasize]] tells you whether the image is kilobytes or megabytes.

>> Write alt so that hearing it explains the picture. A decorative image may have an empty alt: §alt=""§. Do not start with the word *image*. A screen reader already says that.`,
      },
      tags: ["img", "src", "alt", "kuva", "image"],
    },
    {
      id: "lista",
      topic: "tieto",
      title: { fi: "Listat", en: "Lists" },
      blurb: {
        fi: "ul on lista ilman järjestystä. ol on numeroitu lista. Jokainen kohta on li.",
        en: "ul is a list without order. ol is a numbered list. Each item is an li.",
      },
      points: [
        { fi: "li on aina ul- tai ol-tunnisteen sisällä.", en: "li is always inside a ul or ol tag." },
        { fi: "Älä tee listaa pelkillä rivinvaihdoilla.", en: "Do not fake a list with line breaks." },
      ],
      file: "list.html",
      code: `<h2>Välineet</h2>
<ul>
  <li>Yleismittari</li>
  <li>Vastus 220 Ω</li>
</ul>
<h2>Työn vaiheet</h2>
<ol>
  <li>Kytke mittari.</li>
  <li>Lue jännite.</li>
</ol>`,
      output: `Välineet
• Yleismittari
• Vastus 220 Ω
Työn vaiheet
1. Kytke mittari.
2. Lue jännite.`,
      theory: {
        fi: `**Lista** kokoaa samanlaiset kohdat. §ul§ on järjestämätön: kohtien järjestys ei ole viesti. §ol§ on järjestetty: ensimmäinen kohta tehdään ennen toista.

Jokainen kohta on oma §li§. Älä laita kahta asiaa samaan kohtaan rivinvaihdolla. Jos kohdan sisällä on kappale tai toinen lista, sekin tulee §li§-tunnisteen sisään.

>> Selain piirtää pallon tai numeron itse. Älä kirjoita numeroa tekstin alkuun, jos käytät §ol§. Muuten numero näkyy kahdesti.`,
        en: `A **list** gathers similar items. §ul§ is unordered: the order is not the message. §ol§ is ordered: the first item happens before the second.

Each item is its own §li§. Do not put two things in one item with a line break. If an item contains a paragraph or another list, that also goes inside the §li§ tag.

>> The browser draws the bullet or the number itself. Do not type a number at the start of the text when you use §ol§. Otherwise the number shows twice.`,
      },
      tags: ["ul", "ol", "li", "lista", "list"],
    },
    {
      id: "rakenne",
      topic: "rakenne",
      title: { fi: "Sivun osat", en: "Parts of a page" },
      blurb: {
        fi: "header, main ja footer nimeävät sivun alueet. section kokoaa yhden aiheen.",
        en: "header, main and footer name the regions of a page. section groups one topic.",
      },
      points: [
        { fi: "main on sivun varsinainen sisältö, kerran sivulla.", en: "main is the real content, once per page." },
        { fi: "div ei kerro merkitystä. Käytä sitä vasta, kun sopivampaa tunnistetta ei ole.", en: "div has no meaning. Use it only when no better tag fits." },
      ],
      file: "layout.html",
      code: `<header>
  <p>Kurssi</p>
  <h1>Tasavirtapiiri</h1>
</header>
<main>
  <section>
    <h2>Mittaus</h2>
    <p>U = 12 V ja R = 220 Ω.</p>
  </section>
</main>
<footer>
  <p>Päivitetty tänään.</p>
</footer>`,
      output: `Kurssi
Tasavirtapiiri
Mittaus
U = 12 V ja R = 220 Ω.
Päivitetty tänään.`,
      theory: {
        fi: `**Alue** kertoo, mitä varten pala sivua on olemassa. §header§ on johdanto, §main§ on itse asia ja §footer§ on loppu, esimerkiksi tekijä tai päiväys. §nav§ on linkkilista, jolla liikutaan.

§section§ on yksi aihe, ja sillä on yleensä otsikko. §article§ on pala, joka voisi olla olemassa yksinään, kuten uutinen. §div§ on tyhjä laatikko ilman merkitystä. Sitä tarvitaan joskus asetteluun, mutta se ei korvaa otsikkoa tai listaa.

>> Älä laita koko sivua peräkkäisiin §div§-laatikoihin. Kun alueella on nimi, sivu on helpompi lukea sekä ihmiselle että myöhemmin CSS:lle ja Reactille.`,
        en: `A **region** says what a piece of the page is for. §header§ is the introduction, §main§ is the actual subject and §footer§ is the end, for example the author or the date. §nav§ is the list of links used to move around.

§section§ is one topic, and it usually has a heading. §article§ is a piece that could stand alone, such as a news item. §div§ is an empty box with no meaning. You sometimes need it for layout, but it does not replace a heading or a list.

>> Do not put the whole page in a row of §div§ boxes. When a region has a name, the page is easier to read for a person and later for CSS and React.`,
      },
      tags: ["header", "main", "footer", "section", "nav", "semanttinen"],
    },
    {
      id: "taulukko",
      topic: "tieto",
      title: { fi: "Taulukko", en: "A table" },
      blurb: {
        fi: "table on rivejä ja sarakkeita. thead kertoo otsikot, tbody varsinaiset rivit ja th on sarakkeen nimi.",
        en: "table is rows and columns. thead holds the headings, tbody the actual rows and th is a column name.",
      },
      points: [
        { fi: "Älä käytä taulukkoa sivun asetteluun.", en: "Do not use a table to lay out the page." },
        { fi: "caption on taulukon otsikko, jonka ruudunlukija lukee ensin.", en: "caption is the table's title, which a screen reader reads first." },
      ],
      file: "table.html",
      code: `<table>
  <caption>Mittaukset</caption>
  <thead>
    <tr><th>Nimi</th><th>Jännite</th></tr>
  </thead>
  <tbody>
    <tr><td>Piiri A</td><td>12 V</td></tr>
    <tr><td>Piiri B</td><td>5 V</td></tr>
  </tbody>
</table>`,
      output: `Mittaukset
Nimi     Jännite
Piiri A  12 V
Piiri B  5 V`,
      theory: {
        fi: `**Taulukko** on dataa, jossa jokaisella rivillä on samat sarakkeet. §tr§ on rivi, §td§ on solu ja §th§ on otsikkosolu. §thead§ ja §tbody§ erottavat otsikkorivin varsinaisista riveistä. Selain osaa toistaa otsikon, ja ruudunlukija osaa kertoa, minkä sarakkeen solu on.

§caption§ on koko taulukon nimi, ei sivun otsikko. Se tulee heti §table§-tunnisteen sisään. Jos taulukko on mittauksia, caption voi olla *Mittaukset*. Älä jätä taulukkoa ilman otsikkoa tai captionia, jos taulukoita on sivulla useita.

>> Taulukko ei ole ruudukko sivun palstoille. Palstat tehdään CSS:n flexillä tai gridillä. Taulukkoon kuuluu vain tieto, jonka voisi avata myös laskentataulukossa.`,
        en: `A **table** is data where every row has the same columns. §tr§ is a row, §td§ is a cell and §th§ is a heading cell. §thead§ and §tbody§ separate the heading row from the real rows. The browser can repeat the heading, and a screen reader can say which column a cell belongs to.

§caption§ is the name of the whole table, not a page heading. It goes immediately inside the §table§ tag. If the table is measurements, the caption can be *Measurements*. Do not leave a table without a heading or a caption when the page has several tables.

>> A table is not a grid for the page's columns. Columns are made with CSS flex or grid. A table is only for information you could also open in a spreadsheet.`,
      },
      tags: ["table", "tr", "td", "th", "taulukko"],
    },
    {
      id: "media",
      topic: "tieto",
      title: { fi: "Kuva, ääni ja video", en: "Image, audio and video" },
      blurb: {
        fi: "img, audio ja video upottavat tiedoston. figure ja figcaption nimeävät sen.",
        en: "img, audio and video embed a file. figure and figcaption name it.",
      },
      points: [
        { fi: "controls näyttää soittimen painikkeet.", en: "controls shows the player's buttons." },
        { fi: "videoon voi laittaa useita source-tunnisteita eri muodoille.", en: "A video can contain several source tags for different formats." },
      ],
      file: "media.html",
      code: `<figure>
  <img src="kytkenta.png" alt="Sarjaankytketty vastus ja ledi">
  <figcaption>Kuva 1. Kytkentäkaavio.</figcaption>
</figure>
<audio src="ohje.mp3" controls></audio>`,
      output: `[kuva ja kuvateksti]
[soitin]`,
      theory: {
        fi: `**Media** on tiedosto, jonka selain soittaa tai näyttää. §img§ näyttää kuvan. §audio§ ja §video§ soittavat äänen ja kuvan. §controls§ lisää painikkeet. Ilman sitä käyttäjä ei voi käynnistää ääntä, ellei sivu tee sitä itse JavaScriptillä.

§figure§ kokoaa median ja sen selitteen. §figcaption§ on se selite, esimerkiksi *Kuva 1*. Se ei korvaa §alt§-tekstiä. alt kertoo kuvan sisällön sille, joka ei näe kuvaa. figcaption on kuvateksti kaikille.

>> Iso video on paljon tavuja. Ennen kuin upotat sen sivulle, tarkista koko [[datakoon muunnoksella|datasize]]. Jos tiedosto on kymmeniä megatavuja, anna sille erillinen latauslinkki äläkä pakota selainta hakemaan sitä heti.`,
        en: `**Media** is a file the browser shows or plays. §img§ shows a picture. §audio§ and §video§ play sound and picture. §controls§ adds the buttons. Without them the user cannot start the audio, unless the page does it with JavaScript.

§figure§ groups the media and its caption. §figcaption§ is that caption, for example *Figure 1*. It does not replace the §alt§ text. alt describes the picture for someone who cannot see it. figcaption is the caption for everyone.

>> A large video is a lot of bytes. Before you embed it, check the size with [[data size conversion|datasize]]. If the file is tens of megabytes, give it a separate download link instead of making the browser fetch it immediately.`,
      },
      tags: ["audio", "video", "figure", "figcaption", "media"],
    },
    ...htmlFormLessons,
    {
      id: "head",
      topic: "rakenne",
      title: { fi: "Head, tyyli ja skripti", en: "Head, style and script" },
      blurb: {
        fi: "headissa on sivun konepellin alinen tieto: merkistö, otsikko, CSS ja JavaScript.",
        en: "The head holds what sits under the hood: character set, title, CSS and JavaScript.",
      },
      points: [
        { fi: "link tuo ulkoisen CSS-tiedoston. script tuo JavaScript-tiedoston.", en: "link brings an external CSS file. script brings a JavaScript file." },
        { fi: "script sivun lopussa ei pysäytä HTML:n lukemista yhtä aikaisin.", en: "A script at the end of the page does not pause HTML reading as early." },
      ],
      file: "head.html",
      code: `<!DOCTYPE html>
<html lang="fi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mittaus</title>
    <link rel="stylesheet" href="tyyli.css">
  </head>
  <body>
    <h1>Mittaus</h1>
    <script src="app.js"></script>
  </body>
</html>`,
      output: `Mittaus`,
      theory: {
        fi: `**head** ei näy sivun keskellä. §meta charset="utf-8"§ kertoo, että teksti on [[UTF-8|textsize]]. Ilman sitä ä ja ö voivat muuttua roskaksi. §title§ on välilehden nimi. §meta name="viewport"§ käskee puhelinta käyttämään sivun oikeaa leveyttä, ei pienennettyä työpöytänäkymää.

§link rel="stylesheet"§ lataa CSS-tiedoston ennen kuin sivu piirretään, jotta tyylit ovat valmiina. §script src="app.js"§ lataa JavaScriptin. Jos skripti on §head§-osassa ilman §defer§-attribuuttia, selain pysähtyy ja ajaa sen ennen kuin body on luettu. Siksi skripti on usein bodyn lopussa tai merkitty §defer§.

>> Älä kirjoita pitkää ohjelmaa suoraan HTML-tiedoston keskelle. HTML kuvaa rakenteen, CSS ulkoasun ja JavaScript toiminnan. Kolme tiedostoa on helpompi lukea kuin yksi sekava.`,
        en: `The **head** does not show in the middle of the page. §meta charset="utf-8"§ says the text is [[UTF-8|textsize]]. Without it, ä and ö can turn into garbage. §title§ is the name of the tab. §meta name="viewport"§ tells a phone to use the page's real width, not a shrunk desktop view.

§link rel="stylesheet"§ loads the CSS file before the page is drawn, so the styles are ready. §script src="app.js"§ loads the JavaScript. If the script is in the §head§ without a §defer§ attribute, the browser stops and runs it before the body has been read. That is why the script is often at the end of the body, or marked §defer§.

>> Do not write a long program in the middle of the HTML file. HTML describes the structure, CSS the look and JavaScript the behaviour. Three files are easier to read than one muddle.`,
      },
      tags: ["head", "meta", "link", "script", "viewport", "charset"],
    },
  ],
};

const html: Language = {
  ...htmlBase,
  lessons: htmlBase.lessons.map((lesson) =>
    HTML_COURSE[lesson.id] ? { ...lesson, theory: HTML_COURSE[lesson.id] } : lesson,
  ),
};

export { html };
