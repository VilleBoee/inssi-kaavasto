import type { Copy } from "./types";

/** CSS chapters, second half. Code spans use §like this§. */
export const CSS_CHAPTERS_B: Record<string, Copy> = {
  valitsimet: {
    fi: `
## Mitä tämä on

CSS-valitsin nimeää elementit, joille sääntö annetaan. C++:ssä nimi viittaa yhteen olioon, jonka olet esitellyt näkyvyysalueessa. Valitsin on kuvio. Selain vertaa kuviota dokumenttipuuhun, ja se voi osua moneen elementtiin tai ei yhteenkään. Kuvio voi mainita elementin nimen, luokan, tunnisteen tai sukulaisuuden, esimerkiksi sen, että linkki on navigaation sisällä.

DC-piirin kurssisivulla valitsimet muotoilevat navigaation ja mittauksen ohjaimet. Jännite on suure U ja yksikkö on V. Vastus on R. Valitsin ei laske suuretta U eikä vastusta R eikä tarkista Ohmin lakia. HTML kertoo lukeman jo valmiiksi. CSS valitsee värin, paksuuden ja ääriviivan, joka näyttää, missä näppäimistön kohdistus on.

Kun kaksi kuviota osuu samaan elementtiin, täsmällisempi voittaa. Jos täsmällisyys on sama, myöhempi sääntö voittaa. Tunniste voittaa luokan, ja luokka voittaa elementin nimen. Tämä on tämän luvun koko spesifisyysmuistutus. Cascade, kerrokset ja pitkä keskustelu lähdejärjestyksestä kuuluvat myöhempään oppituntiin.

Kahdella opiskelijalla voi olla sama tyylisivu ja silti eri HTML. Valitsin ei keksi puuttuvaa luokkaa. Jos painikkeessa ei ole luokkaa mittaa, kuvio ei löydä painiketta, vaikka sääntö näyttää tiedostossa valmiilta. Tarkista merkkaus ensin ja kuvio sen jälkeen. Toistuva mittauskortti saa yhteisen luokan. Tunnisteen pitää jäädä yhteen maamerkkiin.

## Näyte rivi riviltä

Näyte on kolme sääntöä. Kolmas on kahdella rivillä, koska pilkku liittää kaksi valitsinta yhteen lohkoon.

### Jälkeläinen

§nav a { color: #1c1917; }§

Väli sanojen nav ja a välissä on jälkeläisyhdistin. Jokainen ankkuri, joka on nav-elementin sisällä, osuu kuvioon, olipa syvyys mikä tahansa. Linkki, joka on listan ja listakohdan sisällä, osuu yhä. Väri on lähes musta muste heksalukuna, siis yhtenä tapana kirjoittaa [[RGB|color]]. Navigaation linkit voivat saada värinsä tästä yhdestä säännöstä.

### Lapsi

§nav > a { font-weight: 600; }§

Merkki > on lapsiyhdistin. Ankkurin vanhemman pitää olla itse nav-elementti. Listan sisällä oleva linkki ei osu, joten sen paksuus ei muutu arvoon 600. Se osuu silti ensimmäiseen sääntöön ja säilyttää tumman värin. Paksuus 600 pyytää puolilihavaa leikkausta. Jos sitä ei ole asennettu, selain valitsee lähimmän paksuuden, joka koneelta löytyy.

### Ryhmä

§a:hover,§

§button:focus { outline: 2px solid #9a3412; }§

Pilkku ryhmittelee kaksi valitsinta saman määrittelylohkon alle. Linkki, jonka päällä osoitin on, tai painike, jolla on kohdistus, saa kahden pikselin yhtenäisen ääriviivan tiilenpunaisena. Ääriviiva piirretään reunalaatikon ulkopuolelle, eikä se työnnä naapuritekstiä sivuun. Siksi se sopii tilapäiseen kohdistusrenkaaseen.

>> Pilkku ja väli tekevät päinvastaiset työt. Pilkku tarkoittaa: myös tämä valitsin. Väli tarkoittaa: tämän jälkeläinen. §a:hover, button:focus§ on näyte. §a:hover button:focus§ tarkoittaisi kohdistettua painiketta, joka on osoittimen alla olevan linkin sisällä. Se on eri kuvio, eikä laboratoriosivu tarvitse sitä.

Aaltosulkeet rajaavat määrittelyt, aivan kuten lohko C++:ssä, mutta rivin lopussa on puolipiste eikä lausetta suoriteta. Selain ei käy sääntöjä järjestyksessä ohjelmana. Se pitää niitä kokoelmana kuvioita ja soveltaa osuvia. Puuttuva puolipiste voi niellä seuraavan ominaisuuden, joten näyte kannattaa lukea merkki merkiltä eikä vain silmällä väriä.

## Säännöt, jotka menevät helposti väärin

- Tyyppivalitsin on elementin nimi, esimerkiksi a tai button. Se osuu jokaiseen sen nimiseen elementtiin, myös alatunnisteeseen, jota et ajatellut.
- Luokka alkaa pisteellä, kuten §.card§. Sama luokka saa olla monella elementillä. Käytä luokkaa toistuvalle kortille, jossa lukee R ja U.
- Tunniste alkaa risuaidalla, kuten §#tulos§. Sen pitää olla sivulla yksikäsitteinen. Älä kuluta tunnistetta tyyliin, jonka aiot toistaa.
- Väli valitsee jälkeläiset. > valitsee vain lapset. + valitsee välittömästi seuraavan sisaruksen eikä ketään sen jälkeen. ~ valitsee myöhemmät sisarukset samalla tasolla.
- §:first-child§ tarkoittaa, että elementti on vanhempansa ensimmäinen lapsi. §li:first-child§ ei osu, jos ensimmäinen lapsi ei ole li. §:last-child§ on sama koe listan toisessa päässä.
- §:hover§ seuraa osoitinta. Opiskelija, joka liikkuu näppäimistöllä, ei koskaan leiju linkin päällä. Pelkkä hover-muutos on hänelle näkymätön.
- §:focus§ osuu kohdistukseen yleensä, myös moniin hiiren napsautuksiin. §:focus-visible§ osuu, kun selain haluaa näkyvän kohdistusmerkin, useimmiten näppäimistöllä. Laita ääriviiva :focus-visible-tilaan, jos napsautuksen ei pidä jättää rengasta.
- Älä kirjoita §outline: none§, ellei korvaava merkki ole jo piirretty. Ääriviivan poisto kätkee näppäimistön paikan. Sivu näyttää hiirellä ehjältä, ja juuri niin vika pääsee läpi.
- Spesifisyys ei palkitse pituutta. Monta elementin nimeä peräkkäin ei voita yhtä luokkaa. Jos kaksi sääntöä riitelee, poista toinen tai lisää luokka, joka sanoo tarkoituksen. Älä pidennä häviäjää.

Ääriviiva ei ole reuna. Reuna vie tilaa asettelussa. Ääriviiva ei vie. Jos vaihdat ne huolimattomasti, koko tekstirivi hyppää, kun kohdistus saapuu. Laboratoriosivun renkaan paikka on outline, ei border.

Yleinen virhe on kirjoittaa lapsiyhdistin, koska se näyttää täsmälliseltä, vaikka merkkauksessa linkit ovat listan sisällä. Sääntö on silloin hiljaa voimaton. Toinen virhe on kopioida ääriviiva vain :hover-tilaan ja poistaa selaimen oma merkki. Osoitin saa vaihtaa väriä. Kohdistuksen pitää näkyä ilman osoitinta.

## Toinen työstetty esimerkki

Navigaation linkit ja mittauspainike tarvitsevat eri kuviot. Linkit pysyvät tummina ja alleviivattuina. Ankkuri, joka todella on nav-elementin lapsi, on puolilihava. Osoitin saa vaihtaa linkin värin. Rengas on varattu :focus-visible-tilalle, jotta näppäimistön käyttäjä näkee sen. Painikkeessa voi lukea tallennettu lukema muodossa U = 12 V, jossa V on vain yksikkö.

§nav a { color: #1c1917; text-decoration: underline; }§

§nav > a { font-weight: 600; }§

§nav a:hover { color: #9a3412; }§

§nav a:focus-visible,§

§button.mittaa:focus-visible { outline: 2px solid #9a3412; outline-offset: 2px; }§

§button.mittaa§ osuu vain, kun elementti on button ja sillä on luokka mittaa. Molemmat ehdot vaaditaan. §outline-offset: 2px§ siirtää renkaan hieman ulospäin, jotta se ei istu kirjainten päällä.

Vertaile kuviota HTML-puuhun, jonka oikeasti kirjoitit. Jos jokainen ankkuri on listakohdan sisällä, ankkurin vanhempi on li eikä nav. Silloin §nav > a§ ei osu mihinkään, eikä puolilihavointi ilmesty. Kirjoita joko todellinen vanhempien ketju tai luovu merkistä > ja muotoile §nav a§. Yhdistin, joka näyttää tiukalta, on silti väärä, jos puu on toinen. Hover saa vaihtaa värin. Kohdistuksen pitää jäädä näkyviin, vaikka osoitin ei ole ohjaimen päällä, joten rengas ei saa elää pelkästään :hover-tilassa.

Jos navigaatiossa on sekä etusivun linkki että linkki mittausohjeeseen, sama sääntö riittää molempiin. Älä tee kummallekin omaa tunnistetta. Luokka mittaa kuuluu painikkeelle, joka tallentaa lukeman, ei jokaiselle linkille. Näin täsmällisyys pysyy pienenä ja myöhempi korttityyli ei joudu taistelemaan tunnistetta vastaan.

## Miten tarkistat sen

Avaa sivu. Vie osoitin navigaation linkille ja varmista, että väri vaihtuu. Vie osoitin pois ja varmista, että väri palaa. Ota käsi pois hiireltä. Paina sarkainta, kunnes kohdistus on mittauspainikkeella. Ääriviivan pitää ilmestyä. Paina sarkainta uudelleen, ja ääriviivan pitää seurata kohdistusta. Tämä näppäimistökierros on luvun varsinainen koe.

Kehittäjätyökalussa valitse painike ja lue tyylit. Hävinnyt määrittely on yliviivattu. Jos ääriviiva on yliviivattu, täsmällisempi sääntö voittaa. Korjaa valitsin. Älä liimaa kaksoiskappaletta tiedoston loppuun. Napsauta painiketta hiirellä erillisenä kokeena. :focus-visible-tilassa rengas ei usein jää napsautuksen jälkeen, ja se on odotettua. Jos puolilihavointi puuttuu, katso ankkurin vanhempaa ennen kuin kosket väriin.

Kirjaa havainto lyhyesti: osoitin vaihtaa värin, sarkain näyttää renkaan, lapsiyhdistin osuu tai ei osu. Kolme riviä riittää. Kuvakaappaus hiiren kanssa ei korvaa sarkainkoetta, koska :hover voi näyttää oikealta silloinkin, kun kohdistustyyli on rikki.

## Mitä tämä ei ole

Valitsin ei ole ehtolause eikä silmukka. Selain ei aja tyylisivua niin kuin C++-ohjelma ajetaan. Se täsmää dokumentin, jonka merkitsit. Nokkelakaan kuvio ei keksi luokkaa, jota et pannut HTML:ään. Jos painikkeella ei ole luokkaa mittaa, kohdistussääntö ei osu mihinkään.

Älä ripusta tunnistetta jokaiseen laatikkoon. Kortit, jotka toistuvat ja kertovat vastuksen R sekä jännitteen U, jakavat luokan. Pidä tunniste yhdelle maamerkille, esimerkiksi tulosalueelle. Älä pidä tätä lukua koko cascaden oppina, äläkä pakota voittoa kasaamalla elementtien nimiä. Älä poista ääriviivoja, jotta kuvakaappaus näyttäisi siistimmältä. Puuttuva kohdistusrengas on vika laboratoriosivulla.
`,
    en: `
## What this is

A CSS selector names which elements receive a rule. In C++ a name refers to one object you declared in a scope. A selector is a pattern. The browser matches it against the document tree, and it may hit many elements or none. The pattern can be a tag, a class, an id, or a relationship, such as a link that sits inside the navigation.

On the DC circuit course page, selectors style the navigation and the controls around a reading. The voltage quantity is U and the unit is V. Resistance is R. A selector does not compute U or R, and it does not test Ohm's law. The HTML already states the reading. CSS chooses the ink, the weight, and the outline that shows where keyboard focus is.

When two patterns match one element, the more specific pattern wins. If specificity ties, the later rule wins. An id beats a class, and a class beats a tag. That is the whole specificity reminder in this chapter. The cascade, layers, and a long argument about source order belong to a later lesson.

## The sample, line by line

The sample is three rules. The third is written on two lines because a comma joins two selectors onto one block.

### Descendant

§nav a { color: #1c1917; }§

The space between nav and a is the descendant combinator. Any anchor nested inside nav matches, at any depth. A link inside a list item still matches. The color is a near-black ink written as hex, one spelling of an [[RGB|color]]. The navigation links can take their color from this single rule.

### Child

§nav > a { font-weight: 600; }§

The > sign is the child combinator. The anchor's parent must be the nav element itself. A link buried in a list does not match, so it does not become weight 600. It still matches the first rule and keeps the dark color. Weight 600 asks for a semibold face. If that face is not installed, the browser substitutes the nearest weight it has.

### Group

§a:hover,§

§button:focus { outline: 2px solid #9a3412; }§

The comma groups two selectors on one declaration block. A link with the pointer over it, or a button that holds focus, gets a two-pixel solid outline in brick red. Outline is drawn outside the border box and does not push neighboring text aside. That is why it suits a temporary focus ring.

>> A comma and a space do opposite jobs. The comma means also this selector. The space means a descendant of. §a:hover, button:focus§ is the sample. §a:hover button:focus§ would mean a focused button inside a hovered link. That is a different pattern, and the lab page does not need it.

## Rules that are easy to get wrong

- A type selector is a tag name, such as a or button. It matches every element of that type, including one in the footer you were not thinking about.
- A class starts with a dot, as in §.card§. Many elements may share it. Use a class for a repeated card that shows R and U.
- An id starts with a hash, as in §#tulos§. It must be unique on the page. Do not spend an id on a style you will repeat.
- A space selects descendants. > selects children only. + selects the adjacent next sibling and nobody after that. ~ selects the later siblings at the same level.
- §:first-child§ means this element is the first child of its parent. §li:first-child§ fails when the first child is not an li. §:last-child§ is the same test at the other end of the list.
- §:hover§ follows the pointer. A student who moves with the keyboard never hovers. A hover-only change is invisible to them.
- §:focus§ matches focus in general, including many mouse clicks. §:focus-visible§ matches when the browser wants a visible focus indicator, usually from the keyboard. Put the outline on :focus-visible when a click should not leave a ring.
- Do not write §outline: none§ unless a replacement mark is already drawn. Deleting the outline hides the keyboard position. The page still looks fine to a mouse, which is how the defect ships.
- Specificity does not reward length. A chain of tags does not beat one class. If two rules fight, delete one or add a class that says what you mean. Do not keep lengthening the loser.

Outline is not border. Border occupies space in the layout. Outline does not. If you swap them carelessly, the whole line jumps when focus arrives. The ring on a lab page belongs on outline, not on border.

A common miss is to write the child combinator because it looks precise, even though the markup puts every link inside a list. The rule then does nothing, quietly. Another miss is to copy the outline only onto :hover and to remove the browser's own mark. The pointer may change a color. Focus must stay visible with no pointer on the control.

## A second worked example

Navigation links and the measure button need different patterns. Links stay dark and underlined. An anchor that really is a child of nav is semibold. Hover may change the link color. The ring is reserved for :focus-visible so a keyboard user can see it. The button can show a stored reading written as U = 12 V, with V only as the unit.

§nav a { color: #1c1917; text-decoration: underline; }§

§nav > a { font-weight: 600; }§

§nav a:hover { color: #9a3412; }§

§nav a:focus-visible,§

§button.mittaa:focus-visible { outline: 2px solid #9a3412; outline-offset: 2px; }§

§button.mittaa§ matches only when the element is a button and has the class mittaa. Both conditions are required. §outline-offset: 2px§ moves the ring a little outward so it does not sit on the glyphs.

Compare the pattern with the HTML tree you actually wrote. If each anchor lives in a list item, the anchor's parent is li, not nav. Then §nav > a§ matches nothing, and the semibold weight never appears. Either write the real parent chain or drop > and style §nav a§. A combinator that looks strict is still wrong when the tree is different. Hover may change a color. Focus must remain visible when the pointer is elsewhere, so the ring must not live only on :hover.

## How you check it

Open the page. Move the pointer onto a navigation link and confirm that the color changes. Move the pointer away and confirm that the color returns. Take your hand off the mouse. Press Tab until focus reaches the measure button. The outline must appear. Press Tab again and the outline must follow focus. That keyboard pass is the real test of this chapter.

In developer tools, select the button and read the styles. A declaration that lost is struck through. If the outline is struck through, a more specific rule is winning. Fix the selector. Do not paste a duplicate at the bottom of the file. Click the button with the mouse as a separate check. With :focus-visible the ring often does not stick after a click, and that is expected. If the semibold weight is missing, inspect the parent of the anchor before you touch the color.

## What this is not

A selector is not an if and not a loop. The browser does not run the stylesheet the way a C++ program runs. It matches the document you marked up. A clever pattern cannot invent a class you never put in the HTML. If the button has no class mittaa, the focus rule matches nothing.

Do not hang an id on every box. Cards that repeat, each stating a resistance R and a voltage U, should share a class. Keep an id for one landmark, such as the result region. Do not treat this chapter as the whole cascade, and do not force a win by stacking tags. Do not remove outlines to make a screenshot look cleaner. A missing focus ring is a defect on a lab page.
`,
  },
  tyyppi: {
    fi: `
## Mitä tämä on

Tässä luvussa tyyppi tarkoittaa laboratoriosivun kirjaimia: perhettä, kokoa, paksuutta ja riviväliä. Se ei tarkoita C++:n tyyppiä. Mukana ei ole int-tyyppiä, double-tyyppiä eikä kääntäjän tarkistusta siitä, että fontin nimi on olemassa. Ehdotat leikkauksia. Lukijan kone valitsee sen, joka sillä oikeasti on.

Kurssisivu on enimmäkseen proosaa: työn tavoite, vaiheet ja rivit, joilla lukee U = 12 V ja R = 220 ohmia. Pitkä teksti tasataan vasemmalle, rungon koko on vähintään 1rem, ja yksikötön rivikorkeus on noin 1.5. Otsikot voivat olla tiiviimpiä. Koodi ja pitkät tunnisteet tarvitsevat tasavälisen pinon sekä katkaisusäännön, jotta tiedostonimi ei työnnä asettelua rikki.

Fonttipino on järjestetty lista. Selain kokeilee ensimmäistä perhettä, sitten seuraavaa, ja pysähtyy ensimmäiseen asennettuun. Viimeisen nimen pitää olla yleisnimi: sans-serif, serif tai monospace. Yleisnimi on takuu. Nimetty fontti, kuten Source Sans 3, on toive eikä lupaus, koska luokan koneilla ja opiskelijoiden puhelimissa ei ole samaa fonttikansiota.

Suomenkielisessä tekstissä sanat ovat pitkiä. Rivikorkeus, joka näyttää riittävältä englannin sanassa, voi tuntua ahtaalta yhdyssanassa. Siksi runko pidetään arvossa 1.5 eikä tiukassa otsikkomitassa. Otsikko on lyhyt, joten se saa pienemmän kertoimen.

## Näyte rivi riviltä

§body { font-family: "Source Sans 3", sans-serif; line-height: 1.5; }§

§h1 { line-height: 1.2; text-align: left; }§

body asettaa pinon ja rivikorkeuden. Lainausmerkit nimen Source Sans 3 ympärillä vaaditaan, koska nimessä on välilyönti. sans-serif kirjoitetaan ilman lainausmerkkejä, koska se on yleisavainsana eikä perhe, jonka nimessä on väli. Jos Source Sans 3 puuttuu, sans-serif valitsee selaimen oletusarvoisen groteskin. Teksti pysyy luettavana.

line-height: 1.5 on ilman yksikköä. Yksikötön rivikorkeus on kerroin elementin omasta font-size-arvosta. Kun koko on 1rem, tavallisesti 16 pikseliä ellei lukija ole muuttanut juurta, rivin laatikko on noin 1.5 kertaa se koko. Jos kirjoitat 1.5rem, rivikorkeus sidotaan juuren kokoon eikä se seuraa otsikkoa, jonka fontti on suurempi. Proosassa yksikötön muoto on parempi.

>> Kirjoita 1.5 pisteellä. CSS ei hyväksy desimaalipilkkua. Suomalainen 1,5 on tyylisivussa virhe, vaikka se on oikein muussa tekstissä.

h1 asettaa tiiviimmän kertoimen 1.2, koska lyhyt otsikko ei tarvitse samaa ilmaa kuin kappale. text-align: left pitää otsikon pitkän tekstin kanssa samassa reunassa. Keskitetty otsikko vasemmalle tasatun ohjeen päällä on laboratoriosivuilla tavallinen ristiriita. Näyte ei aseta h1-elementille fonttikokoa. Selaimen oletusotsikko kelpaa, kunnes sinulla on syy muuttaa sitä. Älä pienennä runkoa alle 1rem, jotta sanoja mahtuisi enemmän.

## Säännöt, jotka menevät helposti väärin

- Päätä jokainen pino yleisnimeen sans-serif, serif tai monospace. Pino, jossa on vain nimettyjä fontteja, voi epäonnistua koneella, jolla ei ole niistä yhtään. Selain valitsee silloin jonkin oletuksen joka tapauksessa. Sano yleisnimi itse.
- font-weight 400 on tavallinen ja 700 on lihava. Nämä kaksi askelta ovat lähes jokaisessa perheessä. 650 ei ole askel, johon voit luottaa. Jotkin vaihtuvat fontit osaavat piirtää sen, monet luokan koneet eivät, ja selain napsahtaa olemassa olevaan leikkaukseen. Käytä 400, 600 tai 700, kun eron pitää näkyä.
- font-style: italic pyytää kursiivia leikkausta. Jos perheessä ei ole kursiivia, selain voi kallistaa pystyasua, ja tulos on usein huonompi. Älä kursivoi pitkiä kappaleita. Käytä kursiivia symbolin nimeen tai lyhyeen painotukseen, samaan tapaan kuin painotat R:n, kun määrittelet sen ensi kertaa.
- letter-spacing on harvoin hyödyksi leipätekstissä. Harva kirjainväli tekee suomesta ja englannista raskaampaa lukea. Jätä se asettamatta, paitsi lyhyessä nimikkeessä.
- text-align: left pitkälle tekstille. Tasapalsta voi avata suuria rakoja, varsinkin suomessa, jossa sanat ovat pitkiä. Keskitys sopii yhden rivin otsikkoon, jonka osaat perustella, ei työohjeeseen.
- Ajatusviiva on välimerkki, jonka kirjoitat tekstiin. Se ei ole katkaisun ominaisuus. Viiva ei kerro selaimelle, mistä pitkä tunniste saa katketa. Katkaisuun vaikuttavat overflow-wrap, word-break ja hyphens.
- Tiedostonimi kuten mittaus-poyta-12-kanava-a.csv voi olla saraketta leveämpi. overflow-wrap: anywhere tai word-break: break-all antaa rivin katketa tunnisteen sisältä. hyphens: auto pyytää selainta tavuttamaan luonnollista kieltä, jos sanastossa on tavuvihjeitä. Tavutus on proosalle. overflow-wrap on tunnisteille. Ne korjaavat eri ylivuodot.
- Älä aseta body-elementin font-size-arvoa alle 1rem. 1rem seuraa lukijan oletusta. Pienempi runko kamppailee lukijan omaa asetusta vastaan ja epäonnistuu myöhemmässä zoomaustarkistuksessa.

Älä sekoita fontin kokoa rivikorkeuteen. Suuri fontti tiheällä rivikorkeudella 1 näyttää otsikolta, joka törmää itseensä. Pieni fontti valtavalla rivikorkeudella näyttää luettelolta, josta puuttuu sisältö. Runko 1rem ja kerroin 1.5 on tämän sivun peruspari. Otsikko saa kertoimen 1.2, ei uutta mittayksikköjärjestelmää.

## Toinen työstetty esimerkki

Laboratoriosivu asettaa runkotekstin kokoon 1rem ja rivikorkeuteen 1.5, otsikot rivikorkeuteen 1.2 ja katkelmat tasaväliseen pinoon. Lukemarivi pysyy rungon fontissa, jotta U = 12 V istuu samaan rytmiin kuin ympäröivä kappale. Katkelma on tiedostonimeä tai lyhyttä tunnistetta varten, ei koko sivua varten.

§body { font-family: "Source Sans 3", sans-serif; font-size: 1rem; line-height: 1.5; color: #1c1917; }§

§h1, h2 { line-height: 1.2; text-align: left; font-weight: 700; }§

§code { font-family: "Source Code Pro", ui-monospace, monospace; font-size: 0.95rem; overflow-wrap: anywhere; }§

font-size: 1rem body-elementissä seuraa juuren kokoa eikä painu sen alle. Otsikot jakavat tiiviin rivikorkeuden ja pysyvät vasemmalla. Paksuus 700 on oikea lihavointi. Koodipino päättyy sanaan monospace, joten puuttuva Source Code Pro tuottaa silti tasavälisen leikkauksen. 0.95rem koodissa on yhä lähellä rungon kokoa. Älä pudota katkelmia pikkuruisiksi. overflow-wrap: anywhere pitää pitkän tiedostonimen sarakkeen sisällä. Väri on sama tumma muste kuin muulla sivulla, yksi [[RGB|color]]-valinta eikä uusi paletti.

ui-monospace on järkevä väliaskel: monet käyttöjärjestelmät tarjoavat sen nimisen käyttöliittymän tasavälisen fontin, vaikka Source Code Pro puuttuisi. Yleisnimi monospace on silti pinon lopussa. Ilman sitä viimeinen turva puuttuu. Koodin väriä ei tarvitse vaihtaa, jotta se näyttäisi koodilta. Tasaväli riittää erottamaan tiedostonimen lauseesta U = 12 V.

## Miten tarkistat sen

Zoomaa selain arvoon 200 [[prosentti|percent]]. Runkotekstin pitää kasvaa, koska rem seuraa käytettyä juuren kokoa zoomauksessa. Sarake mahtuu yhä ikkunaan. Jos leveydet on asetettu pikseleiksi olettaen 16 pikselin kirjaimet, zoomattu teksti vuotaa yli tai törmää. Rem kirjaimissa ja yksikötön rivikorkeus selviävät tästä kokeesta paremmin kuin sivu, joka on viritetty yhteen pikselikokoon.

Katso sitten puuttuvaa fonttia. Kehittäjätyökalussa voit estää verkkofontin, tai avaa sivu koneella, jolla ei ole Source Sans 3 -fonttia. Yleisnimen sans-serif pitää kantaa sivu. Lue kokonainen kappale. Jos rivit tuntuvat ahtailta, rivikorkeus on liian tiukka. Jos tiedostonimi työntyy ulos kortista, katkaisusääntö puuttuu. Tarkista kursiivi ja lihavointi lasketusta font-weight- ja font-style-arvosta, älä kuvakaappauksesta siristellen.

Kokeile myös suomalaista desimaalivirhettä tahallaan erillisessä luonnoksessa: kirjoita line-height: 1,5 ja katso, että sääntö hylätään. Palauta piste. Tämä yksi koe estää myöhemmän hiljaisen vian, jossa koko typografia näyttää palaavan selaimeen oletuksiin.

## Mitä tämä ei ole

CSS:n tyyppi ei ole C++:n tyyppijärjestelmä. font-family ei esittele tyyppiä. Tässä ei ole staattista tarkistusta, malleja eikä muunnosta suureesta U luvuksi. Kirjaimet U ja V ovat tekstiä. Yksikkö V ei ole tyyppi, ja suure on yhä U.

Tämä ei ole myöskään webfonttien oppitunti. Laboratoriosivun ei tarvitse ladata erillistä perhettä ollakseen oikein. Pino, joka päättyy yleisnimeen, riittää. Älä käytä harjoitusta lisenssien hankkimiseen. Älä aseta pientä runkoa matkiaksesi tiheää oppikirjaa. Älä harvenna työohjetta letter-spacing-ominaisuudella. Älä odota, että lauseen ajatusviiva katkaisee tiedostonimen. Välimerkki ja ylivuoto ovat eri työkalut.
`,
    en: `
## What this is

In this chapter, type means the letters on the lab page: family, size, weight, and line spacing. It does not mean a C++ type. There is no int, no double, and no compiler check that a font name exists. You suggest faces. The reader's machine picks one it actually has.

The course page is mostly prose: the aim of the exercise, the steps, and the lines that state U = 12 V and R = 220 ohm. Long text stays left aligned, at a body size of at least 1rem, with a unitless line-height around 1.5. Headings can be tighter. Code and long identifiers need a monospace stack and a wrapping rule so a filename does not break the layout.

A font stack is an ordered list. The browser tries the first family, then the next, and stops at the first one installed. The last name should be a generic: sans-serif, serif, or monospace. That generic is the guarantee. A named font such as Source Sans 3 is a preference, not a promise, because the lab computers and the students' phones do not share one font folder.

Finnish words are long. A line-height that feels fine on a short English word can feel cramped on a compound. That is why the body stays at 1.5 and does not borrow the tight heading measure. A heading is short, so it may use a smaller multiplier.

## The sample, line by line

§body { font-family: "Source Sans 3", sans-serif; line-height: 1.5; }§

§h1 { line-height: 1.2; text-align: left; }§

body sets the stack and the line-height. Quotes around Source Sans 3 are required because the family name contains a space. sans-serif has no quotes because it is a generic keyword, not a family name with a space. If Source Sans 3 is missing, sans-serif selects the browser's default sans face. The text stays readable.

line-height: 1.5 has no unit. A unitless line-height is a multiplier of the element's own font-size. At 1rem, usually 16px unless the reader changed the root, the line box is about 1.5 times that size. If you write 1.5rem, the line-height is tied to the root and will not follow a heading that uses a larger font. Prefer the unitless form for prose.

>> Write 1.5 with a dot. CSS does not accept a decimal comma. The Finnish spelling 1,5 is an error in a stylesheet even though it is correct in other writing.

h1 sets a tighter multiplier, 1.2, because a short heading does not need the same air as a paragraph. text-align: left keeps the heading on the same edge as the long text. A centered heading above a left-aligned procedure is a common mismatch on lab pages. The sample does not set a font-size on h1. The browser's default heading size is acceptable until you have a reason to change it. Do not shrink the body below 1rem to fit more words.

## Rules that are easy to get wrong

- End every stack with sans-serif, serif, or monospace. A stack of only named fonts can fail on a machine that has none of them, and the browser then uses some default anyway. Name the generic yourself.
- font-weight 400 is regular and 700 is bold. Those two steps exist in almost every family. 650 is not a step you can rely on. Some variable fonts can draw it, many lab machines cannot, and the browser snaps to a face it has. Use 400, 600, or 700 when the difference must be visible.
- font-style: italic asks for an italic face. If the family has no italic, the browser may oblique the roman, which often looks worse. Do not italicize long paragraphs. Use italic for a symbol name or a short emphasis, the way you emphasize R when you define it the first time.
- letter-spacing is rarely useful in body copy. Wide tracking makes Finnish and English harder to read in paragraphs. Leave it unset except on a short label.
- text-align: left for long text. Justify can open large gaps, especially in Finnish, where words are long. Center is for a one-line title you can defend, not for the procedure.
- An em dash is a punctuation character you type into the text. It is not a wrapping feature. A dash does not tell the browser where a long identifier may break. Wrapping is controlled by overflow-wrap, word-break, and hyphens.
- A filename such as mittaus-poyta-12-kanava-a.csv can be wider than the column. overflow-wrap: anywhere or word-break: break-all lets the line break inside that token. hyphens: auto asks the browser to hyphenate natural language where it has dictionary hints. Hyphenation is for prose. overflow-wrap is for identifiers. They solve different overflows.
- Do not set the body font-size below 1rem. 1rem follows the reader's default. A smaller body fights the reader's own setting and then fails the zoom check you will do later.

Do not confuse font size with line-height. A large font at line-height 1 looks like a heading that collides with itself. A small font with a huge line-height looks like a list that lost its content. Body at 1rem with a multiplier of 1.5 is the base pair for this page. A heading gets 1.2, not a new system of units.

## A second worked example

The lab page sets body text at 1rem with line-height 1.5, headings at line-height 1.2, and snippets in a monospace stack. The reading line stays in the body font so U = 12 V sits in the same rhythm as the paragraph around it. A snippet is for a filename or a short token, not for the whole page.

§body { font-family: "Source Sans 3", sans-serif; font-size: 1rem; line-height: 1.5; color: #1c1917; }§

§h1, h2 { line-height: 1.2; text-align: left; font-weight: 700; }§

§code { font-family: "Source Code Pro", ui-monospace, monospace; font-size: 0.95rem; overflow-wrap: anywhere; }§

font-size: 1rem on body follows the root size instead of going under it. Headings share the tight line-height and stay left aligned. Weight 700 is a real bold. The code stack ends in monospace, so a missing Source Code Pro still yields a fixed-width face. 0.95rem on code is still close to the body size. Do not drop snippets to a tiny face. overflow-wrap: anywhere keeps a long filename inside the column. The color is the same dark ink as the rest of the page, one [[RGB|color]] choice, not a new palette.

## How you check it

Zoom the browser to 200 [[prosentti|percent]]. The body text should grow, because rem follows the used root size under zoom. The column should still fit the window. If you set widths in px that assumed 16px type, the zoomed text will overflow or collide. rem on type and a unitless line-height survive this test better than a page tuned to one pixel size.

Then look at a missing font. In developer tools you can disable a network font, or open the page on a machine that does not have Source Sans 3. The generic sans-serif must carry the page. Read a full paragraph. If the lines feel cramped, the line-height is too tight. If a filename spills out of a card, the wrap rule is missing. Check italic and bold from the computed font-weight and font-style, not by squinting at a screenshot.

Also try the decimal-comma mistake on purpose in a scratch rule: write line-height: 1,5 and watch the declaration get dropped. Put the dot back. That one check prevents a later silent failure in which the whole typography appears to fall back to browser defaults.

## What this is not

CSS type is not a C++ type system. font-family does not declare a type. Nothing here gives you static checking, templates, or a conversion from the quantity U into a number. The letters U and V are text. The unit V is not a type, and the quantity is still U.

This is also not a webfont tutorial. The lab page does not need a downloaded family to be correct. A stack that ends in a generic is enough. Do not spend the exercise licensing faces. Do not set a tiny body size to imitate a dense textbook. Do not letter-space the procedure. Do not expect an em dash in a sentence to wrap a filename. Punctuation and overflow are different tools.
`,
  },
  grid: {
    fi: `
## Mitä tämä on

CSS-ruudukko on kaksiulotteinen asettelu. display: grid tekee elementistä ruudukon, ja sen lapsista tulee ruudun kohtia. C++:ssä voisit tallentaa lukemat taulukkoon ja tulostaa ne silmukalla. Ruudukko ei tallenna lukemia eikä silmukoi. Se vain sijoittaa jo kirjoitetut elementit riveihin ja sarakkeisiin.

Flex-asettelu on pääosin yksiulotteinen: yksi rivi tai yksi sarake, joka osaa rivittyä. Ruudukko hallitsee rivejä ja sarakkeita yhtä aikaa. Mittauksen kojelauta, jossa on otsikko ja neljä korttia, on ruudukon työtä. Jännite on suure U ja yksikkö on V. Vastus on R. Ruudukko ei laske niitä. Se päättää, missä laatikossa kukin lukema seisoo.

Kohdat virtaavat lähdejärjestyksessä, oletuksena riveittäin. Ensimmäinen lapsi täyttää ensimmäisen vapaan solun, seuraava seuraavan. Jos muutat visuaalista paikkaa span-arvolla, näppäimistön järjestys seuraa yhä HTML:ää. Pidä järjestys sellaisena, että se on järkevä sekä silmälle että sarkaimelle.

Tässä luvussa sarakkeet ovat kiinteä repeat. minmax ja auto-fit mainitaan suuntana eteenpäin, koska myöhempi oppitunti omistaa ne. Idea kannattaa tuntea, mutta tämän luvun näyte ei ole pelkkä auto-fit. Jos auto-fit tulee liian aikaisin, et näe, johtuuko yhden sarakkeen näkymä puhelimesta vai siitä, että malline puuttuu. Pidä kahden sarakkeen malli ensin selvänä.

## Näyte rivi riviltä

§.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }§

### Säiliö

.cards valitsee jokaisen elementin, jolla on luokka cards. Laboratoriosivu käyttää sitä lukema-alueeseen, ei koko sivuun. display: grid tekee elementistä ruudukon. Sen lapsista tulee ruudun kohtia. Säiliön suora teksti, jota ei ole kääritty elementtiin, voi muuttua nimettömäksi kohdaksi. Kääri jokainen lukema omaan elementtiinsä.

### Sarakkeet

grid-template-columns: repeat(2, 1fr) määrittelee kaksi sarakeraitaa. repeat on lyhennys, jotta et kirjoita 1fr kahdesti. 1fr on yksi osuus vapaasta tilasta sen jälkeen, kun raot ja kiinteät raidat on vähennetty. Kaksi 1fr-raitaa ovat yhtä leveät. Jos säiliö on 40rem ja rako on 1rem, kaksi saraketta jakavat jäljelle jäävän leveyden.

### Rako

gap: 1rem lisää tilan kohtien väliin, sekä riveihin että sarakkeisiin. Se ei ole lasten margin. Jos asetat molemmat, välit kasautuvat, ja kojelauta näyttää harvemmalta kuin suunnittelit. Rako ei myöskään väritä taustaa erilliseksi reunukseksi. Se on tyhjää tilaa säiliön taustalla.

>> gap ei ole margin. Molempien asettaminen kasaa välin. Valitse rako säiliöön ja pidä kortin oma margin nollassa, ellei sinulla ole erillistä syytä.

## Säännöt, jotka menevät helposti väärin

- Ruudukko vaikuttaa säiliön lapsiin, ei lapsenlapsiin. Jos kortin sisällä on kappale, kappale ei ole oma ruudun kohta. Kortti on.
- Ilman grid-template-columns-arvoa kohdat pinoutuvat käytännössä yhteen sarakkeeseen. Kaksi saraketta ei synny siitä, että lapsia on kaksi.
- fr ei ole prosentti. [[prosentti|percent]]-leveys suhteuttaa yhden laatikon sisältävään lohkoon. fr jakaa ruudukon vapaan tilan raitojen kesken ja ottaa raon huomioon. Älä sekoita 1fr ja 50% keskenään, kun välissä on gap.
- repeat(2, 1fr) on sama kuin 1fr 1fr. repeat(3, 1fr) on kolme yhtä leveää. Numero on raitojen määrä, ei korttien määrä. Neljä korttia kahdessa sarakkeessa tekevät kaksi riviä.
- Lähdejärjestys on oletus. Älä siirrä kolmatta korttia ensimmäiseksi pelkällä silmällä, jos sarkain sitten hyppää oudosti. Jos järjestyksen pitää muuttua, muuta HTML.
- grid-column: span 2 tekee kohdasta kahden sarakkeen levyisen. span ei luo uusia sarakkeita. Jos sarakkeita on vain kaksi, span 3 ei mahdu siististi ja selain purkaa sijoittelun omilla säännöillään.
- Riviä ei tarvitse määritellä, jos automaattiset rivit riittävät. Sisältö kasvattaa rivin. Kiinteä rivikorkeus leikkaa lukeman U = 12 V, jos fonttia zoomataan.
- minmax(10rem, 1fr) tarkoittaa raitaa, joka on vähintään 10rem ja enintään yksi osuus vapaasta tilasta. repeat(auto-fit, minmax(10rem, 1fr)) voi luoda niin monta saraketta kuin mahtuu ja pudottaa tyhjät. Se on myöhemmän luvun työkalu. Tässä riittää, että tunnistat ajatuksen: raidan koko voi olla väli, ja toistojen määrä voi riippua tilasta.
- Ruudukko ei ole taulukko. Sarakkeiden linjaus ei tee luvuista taulukkodataa.

Jos kortti näyttää tyhjältä, lapsi voi olla väärässä elementissä tai display: grid osui väärään luokkaan. Tarkista säiliö ennen kuin kasvatat fr-arvoja. Kaksi sääntöä, jotka molemmat asettavat grid-template-columns, eivät yhdisty toiveeksi. Myöhempi tai täsmällisempi voittaa.

## Toinen työstetty esimerkki

Kojelaudassa ensimmäinen solu on otsikko, joka kattaa kaksi saraketta. Sen jälkeen tulevat neljä lukemakorttia lähdejärjestyksessä: lähteen jännite, ensimmäinen vastus, toisen pisteen jännite ja toinen vastus. Suure on U, yksikkö V, vastus R.

§.board { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }§

§.board .title { grid-column: span 2; }§

Otsikko on HTML:ssä ensimmäisenä, joten se täyttää rivin 1 ja levittäytyy molempiin sarakkeisiin. Neljä korttia täyttävät rivin 2 ja rivin 3, kaksi kerrallaan. Visuaalinen järjestys ja sarkainjärjestys ovat samat: otsikko, U = 12 V, R = 220 ohmia, U = 5 V, R = 100 ohmia.

Älä käytä span-arvoa siirrelläksesi vastuskorttia jännitteen yläpuolelle vain siksi, että kuva näyttäisi tasapainoiselta. Jos R pitää lukea ennen toista U-arvoa, kirjoita se niin HTML:ään. Ruudukko sijoittaa sen sitten oikeaan soluun ilman temppua.

Jos haluat myöhemmin, että kapea ikkuna näyttää yhden sarakkeen, älä rakenna sitä tähän näytteeseen auto-fitillä. Mukautuva luku lisää sarakkeet mediakyselyyn. Tässä opit kahden sarakkeen kojelaudan, span-otsikon ja raon. Pidä ne erillään, jotta näet, mikä sääntö tekee minkäkin työn.

## Miten tarkistat sen

Avaa kehittäjätyökalujen ruudukkokerros säiliölle. Sinun pitäisi nähdä kaksi sarakeraitaa ja niiden välinen rako. Otsikkokohdan laatikon pitäisi ylittää molemmat sarakkeet. Jos näet yhden sarakkeen, mallinetta ei sovellettu siihen elementtiin, jota luulet. Jos näet neljä kapeaa saraketta, jokin toinen sääntö asetti mallineen myöhemmin.

Valitse yksi kortti ja tarkista, että se on ruudun kohta eikä kohta sen sisäinen kappale. Sitten zoomaa ja katso, ettei kiinteä korkeus leikkaa tekstiä U = 12 V. Liikuta sarkainta neljän kortin läpi ja varmista, että järjestys vastaa lukujärjestystä, jonka kirjoitit lähteeseen.

Jos välit näyttävät kaksinkertaisilta, etsi kortin margin ja säiliön gap. Jätä gap. Nollaa tarpeeton margin. Tämä koe on nopeampi kuin uuden fr-arvon arvaaminen.

## Mitä tämä ei ole

Ruudukko ei ole HTML-taulukko eikä paikka taulukkoluvuille. Mittaustaulukko, jossa on sarakkeet suureelle, luvulle ja yksikölle, kuuluu table-elementtiin. Korttikojelauta on asettelua. Älä pakene taulukkomerkkausta div-korteiksi, jos data on oikeasti taulukko. Älä myöskään käytä table-elementtiä asettaaksesi kaksi esittelykorttia vierekkäin.

Ruudukko ei ole flex, vaikka molemmat jakavat tilaa. Jos tarvitset vain yhden rivin nappeja, flex on suorempi. Jos tarvitset otsikon, joka kattaa sarakkeet, ja kortit sen alla, ruudukko on se työkalu. Tämä luku ei ole auto-fit-oppitunti. Älä korvaa näytteen repeat(2, 1fr) -mallinetta monimutkaisemmalla toistolla, ennen kuin kahden sarakkeen tapaus on selvä.

Ruudukko ei laske piiriä. Neljä korttia voivat näyttää arvot U ja R, mutta osuudet fr eivät ole ohmeja eivätkä voltteja. Yksikkö V pysyy tekstinä kortin sisällä.
`,
    en: `
## What this is

CSS grid is a two-dimensional layout. display: grid makes an element a grid container, and its children become grid items. Flex layout is mostly one-dimensional: one row or one column that knows how to wrap. Grid controls rows and columns at the same time. A measurement dashboard with a title and four cards is grid work. The voltage quantity is U and the unit is V. Resistance is R. The grid does not compute them. It decides which box each reading stands in.

Items flow in source order, row by row by default. The first child fills the first free cell, and the next child takes the next cell. If you change the visual place with a span, keyboard order still follows the HTML. Keep an order that makes sense to the eye and to Tab.

This chapter uses a fixed repeat for the columns. minmax and auto-fit are a forward pointer, because a later lesson owns them. You should recognize the idea, but the sample here is not an auto-fit lesson.

## The sample, line by line

§.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }§

### Container

.cards selects every element with the class cards. The lab page uses it for the reading area, not for the whole page. display: grid makes that element a grid. Its children become items. Raw text in the container that is not wrapped in an element can become an anonymous item. Wrap each reading in its own element.

### Columns

grid-template-columns: repeat(2, 1fr) defines two column tracks. repeat is shorthand so you do not type 1fr twice. 1fr is one share of the free space after gaps and fixed tracks are subtracted. Two 1fr tracks are equal. If the container is 40rem wide and the gap is 1rem, the two columns share what remains.

### Gap

gap: 1rem puts space between items, in both rows and columns. It is not margin on the children. If you set both, the spaces stack and the dashboard looks looser than you planned. Gap also does not paint a separate border. It is empty space on the container's background.

>> gap is not margin. Setting both stacks the space. Put the gap on the container and keep the card margin at zero unless you have a separate reason.

## Rules that are easy to get wrong

- A grid affects the container's children, not the grandchildren. A paragraph inside a card is not its own grid item. The card is.
- Without grid-template-columns, items stack in a single column in practice. Two columns do not appear just because you have two children.
- fr is not a percent. A [[prosentti|percent]] width relates one box to its containing block. fr shares the grid's free space among tracks and accounts for the gap. Do not mix 1fr and 50% when a gap sits between them.
- repeat(2, 1fr) is the same as 1fr 1fr. repeat(3, 1fr) is three equal tracks. The number is how many tracks, not how many cards. Four cards in two columns make two rows.
- Source order is the default. Do not move the third card first by eye if Tab then jumps strangely. If the order must change, change the HTML.
- grid-column: span 2 makes an item two columns wide. span does not create new columns. If you only have two columns, span 3 does not fit cleanly and the browser resolves the placement with its own rules.
- You do not have to define rows when automatic rows are enough. Content grows the row. A fixed row height will clip the text U = 12 V when the font is zoomed.
- minmax(10rem, 1fr) means a track that is at least 10rem and at most one share of the free space. repeat(auto-fit, minmax(10rem, 1fr)) can create as many columns as fit and drop the empty ones. That tool belongs to a later lesson. Here you only need the idea: a track size can be a range, and the repeat count can depend on space.
- Grid is not a table. Alignment in columns does not turn numbers into tabular data.

If a card looks empty, the child may be in the wrong element, or display: grid hit the wrong class. Inspect the container before you inflate fr values. Two rules that both set grid-template-columns do not merge into a wish. The later or more specific one wins.

## A second worked example

On the dashboard the first cell is a title that spans two columns. Four reading cards follow in source order: the source voltage, the first resistance, the voltage at a second point, and a second resistance. The quantity is U, the unit is V, and resistance is R.

§.board { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }§

§.board .title { grid-column: span 2; }§

The title is first in the HTML, so it fills row 1 and stretches across both columns. The four cards fill row 2 and row 3, two at a time. Visual order and Tab order match: title, U = 12 V, R = 220 ohm, U = 5 V, R = 100 ohm.

Do not use span to shove the resistance card above the voltage just because the picture would look balanced. If R must be read before the second U, write it that way in the HTML. The grid will place it in the right cell without a trick.

## How you check it

Open the developer tools grid overlay on the container. You should see two column tracks and the gap between them. The title item's box should cross both columns. If you see one column, the template was not applied to the element you think. If you see four narrow columns, some other rule set the template later.

Select one card and confirm that it is the grid item, not a paragraph inside it. Then zoom and check that a fixed height does not clip the text U = 12 V. Tab through the four cards and confirm that the order matches the reading order you wrote in the source.

If the spaces look doubled, look for margin on the card and gap on the container. Keep the gap. Zero the margin you do not need. That check is faster than guessing a new fr value.

## What this is not

A grid is not an HTML table and not a place for tabular numbers. A measurement table with columns for quantity, number, and unit belongs in a table element. A card dashboard is layout. Do not escape table markup into div cards when the data really is a table. Do not use a table element to place two promotional cards side by side either.

Grid is not flex, even though both share space. If you only need one row of buttons, flex is the direct tool. If you need a title that crosses columns and cards beneath it, grid is the tool. This chapter is not the auto-fit lesson. Do not replace the sample's repeat(2, 1fr) with a cleverer repeat until the two-column case is obvious.

A grid does not solve the circuit. Four cards may show U and R, but fr shares are not ohms and not volts. The unit V stays text inside the card.
`,
  },
  sijainti: {
    fi: `
## Mitä tämä on

position kertoo, mistä laatikon paikka lasketaan. Oletus on static. Silloin top, right, bottom, left ja z-index eivät tee mitään, ja laatikko on normaalissa virtauksessa. relative pitää laatikon virtauksessa, mutta voi siirtää sen piirrettyä kuvaa oman paikkansa suhteen. absolute nostaa laatikon pois virtauksesta. fixed kiinnittää sen katselualueeseen. sticky on välimuoto.

C++:ssä koordinaatti olisi luku, jonka lasket itse. Selaimessa koordinaatti on sivusiirtymä sisältävään lohkoon nähden. Et päivitä sitä silmukassa. Selain laskee sen uudelleen, kun asettelu muuttuu.

Absolute-laatikko asemoidaan lähimpään esivanhempaan, jonka position ei ole static. Jos yhtään sellaista ei ole, viite on sivun alkuperäinen sisältävä lohko. Siksi kehys saa position: relative ilman siirtymiä. Kehys ei liiku. Se vain nimetään merkin ankkuriksi. Laboratoriokortin kulmamerkki, jossa lukee U = 12 V, on tämän luvun tyypillinen käyttö. Vastus R voi seistä samassa kortissa normaalissa virtauksessa.

Älä asemoi jokaista laatikkoa. Normaali virtaus, flex ja ruudukko tulevat ensin. position on poikkeus: merkki, peite tai pysyvä palkki.

## Näyte rivi riviltä

§.frame { position: relative; }§

§.badge { position: absolute; top: 0.5rem; right: 0.5rem; }§

.frame muuttuu sisältäväksi lohkoksi. position: relative ilman top- tai left-arvoa ei siirrä kehystä. Naapurit eivät myöskään muuta paikkaa. Ainoa muutos on se, että kehyksen sisäinen absolute-lapsi mittaa tästä kehyksestä eikä sivun kulmasta.

.badge poistetaan virtauksesta. top ja right kiinnittävät sen 0.5rem päähän kehyksen ylä- ja oikeasta täytereunasta. Leveys ja korkeus tulevat sisällöstä, koska näyte ei aseta niitä. Merkki voi siis sanoa U = 12 V ilman, että keksit laatikon koon etukäteen.

Koska merkki ei ole enää virtauksessa, sen sisarukset sulkeutuvat yhteen. Jos merkki oli aiemmin kappaleen numero, kappale liittyy takaisin ja merkki lepää kulman päällä. Juuri sen haluat nimilapulle. Juuri sitä et halua lauseelle, jonka pitää yhä viedä oma rivinsä.

>> position: relative vanhemmalla ei siirrä vanhempaa. Se nimeää ankkurin merkille. Jos unohdat sen, merkki etsii esivanhempaa kauempaa ja päätyy usein sivun kulmaan.

## Säännöt, jotka menevät helposti väärin

- static on oletus. Jos top ei näytä tekevän mitään, ensimmäinen kysymys on, onko position yhä static.
- relative siirtää piirretyn laatikon, mutta varaa yhä alkuperäisen paikan. Naapuri ei liu'u reikään. Jos halusit reiän umpeen, relative on väärä työkalu.
- absolute poistaa laatikon virtauksesta. Jäljelle jäävä sisältö käyttäytyy kuin merkkiä ei olisi. Korkea merkki voi peittää tekstin, koska virtaus ei väistä sitä.
- Kiinnitys tapahtuu lähimpään ei-static-esivanhempaan, ei automaattisesti välittömään vanhempaan. Vanhempi tarvitsee position: relative, absolute, fixed tai sticky, jos sen pitää olla viite.
- Aseta merkille top ja right, älä kaikkia neljää reunaa yhtä aikaa korkeuden kanssa. Liikaa ehtoja riitelevät. Sisältö saa määrätä korkeuden.
- fixed käyttää katselualuetta. Palkki pysyy, kun sivu vierii. Se peittää sisällön, ellei sivulla ole padding-top, joka on vähintään palkin korkeus. Vieritys ei korjaa päällekkäisyyttä.
- sticky on virtauksessa, kunnes kynnys ylittyy. Esimerkki: mittaustaulukon otsikkorivi, jolla on top: 0. Rivi vierii mukana, kunnes se osuu katselualueen yläreunaan, pysyy näkyvissä rivien vieriessä ja lähtee pois, kun taulukon säiliö loppuu. Se ei ole fixed, koska se ei jää koko sivun ajaksi.
- z-index vertailee vain asemioituja elementtejä, jotka ovat samassa pinoamiskontekstissa. Se ei ole koko sivun pistetaulukko. Kortin sisäinen merkki, jonka z-index on 2, ei kiipeä automaattisesti toisen kortin yläpuolelle, jos tuo toinen kortti on eri kontekstissa. Anna merkille pieni z-index vain, kun myöhempi sisarus maalaa sen päälle. Älä aloita luvusta 9999.
- Esivanhemman transform voi tehdä siitä sisältävän lohkon myös fixed-lapselle. Jos palkki yhtäkkiä vierii mukana, etsi transform, filter tai vastaava esivanhemmasta ennen kuin vaihdat position-arvoa uudelleen.

Älä käytä absolute-arvoa koko palstan rakentamiseen. Palsta kuuluu virtaukseen tai ruudukkoon. Kulmamerkki kuuluu absolute-arvoon. Kun työkalu ja tehtävä sekoittuvat, pieni muutos tekstissä rikkoo koko sivun, koska mikään ei enää työnnä seuraavaa laatikkoa alas.

## Toinen työstetty esimerkki

Kortti näyttää vastuksen R ja lauseen mittauksesta. Kulmassa on pieni merkki U = 12 V. Kehys on relative. Merkki on absolute. Muu teksti jää virtaukseen, joten kappaleella on yhä korkeus ja seuraava kortti alkaa sen alapuolelta.

§.frame { position: relative; padding: 1rem; }§

§.badge { position: absolute; top: 0.5rem; right: 0.5rem; }§

padding: 1rem antaa tekstille ilmaa ja antaa merkille täytereunan, josta top ja right mittaavat. Ilman täytettä merkki istuu aivan reunassa ja voi leikata kulman. Älä aseta merkille vasenta ja oikeaa yhtä aikaa, tai siitä tulee levitetty nauha otsikon päälle.

Jos kortteja on ruudukossa useita, jokaisella kehyksellä on oma relative. Merkki asemoidaan omaan korttiinsa, ei ensimmäiseen relative-esivanhempaan sivun ylätasolla. Tämä on tavallinen vika: yksi relative kaukana ulkona, ja jokainen U = 12 V -merkki kasaantuu samaan kulmaan.

Erottele mielessä kolme koetta. Vieritä sivua: absolute-merkki liikkuu kortin mukana, fixed-palkki ei. Kutista ikkuna: merkki pysyy kortin kulmassa, ei katselualueen kulmassa. Tarkista peitto: jos palkki on fixed, body tarvitsee padding-top. Merkki ei tarvitse sivun täytettä, koska se elää kortin sisällä. Kirjaa, liikkuuko merkki kortin mukana, kun vierität. Jos se pysyy ikkunan kulmassa, arvo on fixed eikä absolute. Tämä ero näkyy vasta vierityksessä.

## Miten tarkistat sen

Vieritä sivua. Fixed-palkki pysyy katselualueessa. Absolute-merkki liikkuu esivanhempansa mukana. Sticky-otsikko pysyy kynnykseen asti ja irtoaa, kun säiliö loppuu. Jos kaikki kolme käyttäytyvät samoin, position-arvot eivät ole niitä, joita luulet.

Kehittäjätyökalu näyttää position-arvon ja offset-vanhemman, siis sisältävän lohkon, johon siirtymä lasketaan. Valitse merkki ja lue, mikä elementti on offset parent. Sen pitää olla .frame. Jos se on body tai jokin kaukainen kääre, relative puuttuu välistä.

Katso myös peittoa. Vieritä niin, että otsikko kohtaa fixed-palkin. Jos otsikko katoaa palkin alle, lisää padding-top. Zoomaa 200 prosenttiin ja varmista, että merkki ei peitä sanaa, joka jäi virtaukseen. Pieni top-arvo pikseleinä voi zoomatessa olla suhteessa liian tiukka. 0.5rem seuraa juuren kokoa paremmin.

## Mitä tämä ei ole

Tämä luku ei käske asemoida jokaista laatikkoa. Normaali virtaus sekä flex ja ruudukko tulevat ensin. Absolute on merkille, kerrokselle tai tilapäiselle peitteelle, ei pääpalstalle. Jos rakennat koko sivun top- ja left-arvoilla, yksikään kappale ei työnnä seuraavaa alas, ja jokainen uusi lause vaatii käsin lasketun koordinaatin. Se on hauraampaa kuin C++-koordinaatti, koska fontti ja ikkuna muuttuvat lukijan koneella.

Fixed-palkki ei ole ilmainen. Se peittää sisällön, ellei sivulla ole täytettä palkin korkeuden verran. Sticky ei ole animaatio eikä vierityskuuntelija. Et kirjoita sitä varten ohjelmaa. z-index ei ole lisenssi kasata lukuja, kunnes jokin näkyy. Jos joudut nostamaan z-index-arvoa jatkuvasti, sisältävä lohko tai pinoamiskonteksti on väärä, ja luvun kasvattaminen vain piilottaa vian.
`,
    en: `
## What this is

position says which box a coordinate is measured from. The default is static. Then top, right, bottom, left, and z-index do nothing, and the box stays in normal flow. relative keeps the box in flow but can shift its painted picture relative to where it would have been. absolute takes the box out of flow. fixed pins it to the viewport. sticky is a hybrid.

An absolute box is positioned against the nearest ancestor whose position is not static. If no such ancestor exists, the reference is the initial containing block of the page. That is why the frame gets position: relative with no offsets. The frame does not move. It is only named as the anchor for the badge. A corner badge on a lab card that reads U = 12 V is the typical use in this chapter. Resistance R can stay in the same card in normal flow.

Do not position every box. Normal flow, flex, and grid come first. position is the exception: a badge, an overlay, or a bar that must stay put.

## The sample, line by line

§.frame { position: relative; }§

§.badge { position: absolute; top: 0.5rem; right: 0.5rem; }§

.frame becomes the containing block. position: relative with no top or left does not move the frame. Neighbors do not move either. The only change is that an absolute child inside the frame measures from this frame instead of from the corner of the page.

.badge is removed from flow. top and right pin it 0.5rem from the frame's top and right padding edges. Width and height come from the content, because the sample does not set them. The badge can say U = 12 V without you inventing a box size in advance.

Because the badge is no longer in flow, its siblings close up. If the badge used to be a number in the paragraph, the paragraph joins again and the badge rests on a corner. That is what you want for a label. It is what you do not want for a sentence that must still occupy its own line.

>> position: relative on the parent does not move the parent. It names the anchor for the badge. If you forget it, the badge searches further up and often ends at the corner of the page.

## Rules that are easy to get wrong

- static is the default. If top seems to do nothing, the first question is whether position is still static.
- relative shifts the painted box but still reserves the original place. A neighbor does not slide into the hole. If you wanted the hole to close, relative is the wrong tool.
- absolute removes the box from flow. The remaining content behaves as if the badge were absent. A tall badge can cover text, because flow does not step aside for it.
- The anchor is the nearest non-static ancestor, not automatically the immediate parent. The parent needs position: relative, absolute, fixed, or sticky if it is supposed to be the reference.
- Set top and right on a badge. Do not set all four edges together with a height. Too many constraints fight. Let the content decide the height.
- fixed uses the viewport. The bar stays while the page scrolls. It covers content unless the page has padding-top at least as tall as the bar. Scrolling does not fix the overlap.
- sticky stays in flow until a threshold. Example: a measurement table header with top: 0. The row scrolls with the page until it meets the top of the viewport, stays visible while the body rows move, and leaves when the table's container ends. It is not fixed, because it does not remain for the whole page.
- z-index only compares positioned elements that share a stacking context. It is not a page-wide scoreboard. A badge with z-index 2 inside one card does not automatically paint above a different card that formed its own context. Give the badge a small z-index only when a later sibling paints over it. Do not start from 9999.
- A transform on an ancestor can become the containing block even for a fixed child. If a bar suddenly scrolls away, look for transform or filter on an ancestor before you change position again.

Do not use absolute to build the main column. The column belongs to flow or to grid. A corner badge belongs to absolute. When the tool and the job get mixed, a small change in the text breaks the whole page, because nothing pushes the next box down anymore.

## A second worked example

A card shows resistance R and a sentence about the measurement. The corner carries a small badge, U = 12 V. The frame is relative. The badge is absolute. The rest of the text stays in flow, so the paragraph still has height and the next card starts below it.

§.frame { position: relative; padding: 1rem; }§

§.badge { position: absolute; top: 0.5rem; right: 0.5rem; }§

padding: 1rem gives the text air and gives the badge a padding edge for top and right to measure from. Without padding the badge sits on the rim and can clip the corner. Do not set both left and right on the badge, or it becomes a stretched band across the title.

If several cards sit in a grid, each frame has its own relative. The badge anchors to its own card, not to the first relative ancestor at the top of the page. That is a common failure: one relative far outside, and every U = 12 V badge piles into the same corner.

## How you check it

Scroll the page. A fixed bar stays in the viewport. An absolute badge moves with its ancestor. A sticky header holds until the threshold and releases when its container ends. If all three behave the same, the position values are not the ones you think.

Developer tools show the position value and the offset parent, the containing block the offset is measured from. Select the badge and read which element is the offset parent. It should be .frame. If it is body or some distant wrapper, relative is missing in between.

Also look at overlap. Scroll until a heading meets the fixed bar. If the heading disappears under the bar, add padding-top. Zoom to 200 percent and confirm that the badge does not cover a word that stayed in flow. A small top in pixels can become too tight under zoom. 0.5rem follows the root size more calmly.

## What this is not

This chapter does not tell you to position every box. Normal flow, flex, and grid come first. Absolute is for a badge, a layer, or a temporary overlay, not for the main column. If you build the whole page from top and left, no paragraph pushes the next one down, and every new sentence needs a hand-computed coordinate. That is more brittle than a C++ coordinate, because the font and the window change on the reader's machine.

A fixed bar is not free. It covers content unless the page has padding equal to the bar height. Sticky is not an animation and not a scroll listener. You do not write a program for it. z-index is not a license to stack numbers until something shows. If you keep raising z-index, the containing block or the stacking context is wrong, and a larger number only hides the defect.
`,
  },
  muuttujat: {
    fi: `

## Mitä tämä on

Mukautettu ominaisuus on nimetty arvo tyylisivussa. Nimi alkaa kahdella viivalla, kuten --ink. Sitä luetaan funktiolla var(--ink). Se ei ole SASS-muuttuja eikä C++-muuttuja. SASS-muuttuja korvataan tekstinä ennen kuin selain näkee tiedoston. C++-muuttujalla on tyyppi, sijoituslause ja elinikä, jonka kääntäjä ymmärtää. Mukautettu ominaisuus jää CSS:ään, ja selain ratkaisee sen lasketun arvon aikana.

Koska ratkaisu tapahtuu selaimessa, mediakysely voi antaa --gap-ominaisuudelle uuden pituuden, ja jokainen var(--gap) ottaa sen käyttöön. Sinun ei tarvitse kirjoittaa jokaista rakoa uudelleen. Et kuitenkaan voi tallettaa ominaisuuden nimeä. Mukautettu ominaisuus säilyttää arvon, ei sitä, että jokin sääntö yhtäkkiä tarkoittaisi margin-left.

Arvo periytyy. :root-kohdassa määritelty --ink on koko dokumentin käytössä, koska juuri on puun huipulla ja ominaisuus valuu alaspäin. Luokassa määritelty --ink koskee sitä elementtiä ja sen jälkeläisiä. Jälkeläinen voi varjostaa nimen omalla arvollaan. Muistutus C++:stä auttaa vain tähän asti: sisälohko voi peittää ulomman nimen. Sen jälkeen yhtäläisyys loppuu. Ei ole pinoa, ei elinikää, jota sinä vapautat, eikä käännösaikaista virhettä alustamattomasta käytöstä.

Laboratoriosivulla toistuvat värit ja väliaskelmat ovat hyviä ehdokkaita. Kertakäyttöinen 2px-ääriviiva saa jäädä literaaliksi. Jännite U ja vastus R eivät muutu muuttujiksi. Ne ovat yhä tekstiä. --ink on mustetta, jolla ne piirretään.

## Näyte rivi riviltä

§:root { --paper: #f5f0e8; --ink: #1c1917; }§

§body { background: var(--paper); color: var(--ink); }§

:root on dokumentin juuri. Kaksi nimeä, --paper ja --ink, saavat värit heksalukuina, siis [[RGB|color]]-arvoina. Nimet kannattaa sitoa merkitykseen. --paper on sivun tausta, --ink on teksti. --color1 ja --left-blue valehtelevat heti, kun samaa arvoa käytetään muualla.

body lukee nimet var-funktiolla. background käyttää paperia ja color mustetta. Selain laskee ominaisuudet konkreettisiksi väreiksi. Lapsi, joka ei aseta omaa color-arvoa, perii lasketun värin. Se ei peri keskeneräistä lausetta var(--ink), ellei se itse kirjoita color: var(--ink) tai ellei väliin tule elementtiä, joka asettaa colorin uudelleen paikallisesta --ink-arvosta.

Jos --ink puuttuu kokonaan, var(--ink, #1c1917) käyttää varaväriä. Varaväri ei korjaa määriteltyä mutta kelvotonta arvoa. Jos --ink on sana dark, color-ominaisuus muuttuu kelvottomaksi, eikä varaväri pelasta sitä. Varaväri on oletus puuttuvalle nimelle, ei oikoluku.

>> var-funktion varaväri toimii, kun mukautettu ominaisuus on asettamatta. Se ei korjaa arvoa, joka on jo kirjoitettu mutta hyödytön ominaisuudelle.

## Säännöt, jotka menevät helposti väärin

- Nimi alkaa -- ja on merkkikokoriippuvainen. --Ink ja --ink ovat eri nimiä. Pysy pienissä kirjaimissa ja väliviivoissa: --ink, --paper, --gap.
- var(--ink) ilman varaväriä tekee ominaisuudesta kelvottoman, jos nimeä ei ole. Silloin tausta tai väri putoaa pois hiljaa. Kehittäjätyökalu näyttää sen, silmä ei aina.
- Et voi kirjoittaa ominaisuuden nimeä muuttujaan. --side: margin-left ja sen jälkeen yritys käyttää nimeä ominaisuutena ei ole CSS:ää. Ominaisuuksien nimet ovat kiinni säännössä, jonka kirjoitit.
- Arvo voi olla pituus, väri tai muu sallittu pala. Koko määrittelylohko ei ole arvo. Älä yritä tallettaa useaa ominaisuutta yhteen nimeen ja toivoa, että var levittää ne.
- Perintä koskee mukautettua ominaisuutta itseään. Jos body asettaa color: var(--ink) ja myöhemmin .warning vaihtaa vain --ink-arvon, lasten perimä color on yhä bodyn jo laskettu väri. Varoitusväri ei synny itsestään.
- Jotta lapset näkevät paikallisen musteen, aseta color: var(--ink) elementissä, joka myös asettaa --ink, tai anna lasten itsensä lukea var(--ink). Molemmat tavat ovat selviä. Pelkkä nimen vaihto kaukana color-säännöstä ei ole.
- Mediakysely saa sijoittaa saman nimen uudelleen. :root { --gap: 1rem; } ja leveässä kyselyssä :root { --gap: 1.5rem; } riittää, jos raot lukevat var(--gap). Tämä on laskenta-ajan hyöty. Se ei ole syy siirtää jokaista lukua nimeen ensimmäisenä päivänä.
- Nimeä asian mukaan, älä ensimmäisen käyttökohdan mukaan. --card-title-brown muuttuu valheeksi, kun varoituskortti käyttää samaa ruskeaa muuhun tekstiin. --ink kestää uudelleenkäytön.
- Älä rakenna päivänä yksi asteikkoa, jota yksikään sääntö ei lue. Käyttämätön --space-xl on kohinaa. Lisää nimi, kun sama arvo toistuu tai kun sen pitää vaihtua.

C++-sijoitus näyttää samalta vain pinnalta. Selain ei suorita tyylisivua ylhäältä alas niin, että myöhempi rivi aina pyyhkii aiemman ohjelman järjestyksessä. Cascade ja perintä päättävät, mikä --ink on voimassa missäkin elementissä. Kahden :root-säännön riita ratkaistaan kuten muukin CSS, ei kuten kahden sijoituksen järjestys funktiossa.

## Toinen työstetty esimerkki

Vaalea sivu käyttää --paper ja --ink. Varoituskortti asettaa --ink-arvon paikallisesti, ja se asettaa myös color: var(--ink), jotta kortin teksti ja ne lapset, jotka eivät yliaja väriä, perivät varoitusvärin. Lapset perivät myös itse nimen, joten lapsi, joka toistaa color: var(--ink), ratkaisee paikallisen musteen.

§:root { --paper: #f5f0e8; --ink: #1c1917; }§

§body { background: var(--paper); color: var(--ink); }§

§.warning { --ink: #9a3412; color: var(--ink); }§

Tavallinen kappale jää tummaksi, koska sen --ink tulee juuresta. Varoituskortin sisällä lause vastuksesta R ja lukemasta U = 12 V piirtyy tiilenpunaisena. Tausta saa jäädä paperiksi, ellei kortti erikseen vaihda --paper-arvoa. Älä vaihda taustaa vain siksi, että väri vaihtui. Yksi paikallinen nimi riittää.

Huono versio jättää color-säännön vain bodyyn ja vaihtaa --ink-arvon kortissa. Kortin lapset perivät yhä tumman lasketun värin. Näyttää siltä, ettei muuttuja toimi. Se toimii. color ehdittiin jo laskea ylempänä. Korjaus on color: var(--ink) kortissa, ei uuden punaisen literaalin kopiointi jokaiseen lapseen.

Jos sama rako toistuu korteissa ja kojelaudassa, --gap on seuraava nimi, ei seuraava väri. Pidä värit ja välit eri nimissä. Älä käytä --ink-arvoa gap-ominaisuudessa. Kelvoton arvo ei laukaise varaväriä, ja rako katoaa.

## Miten tarkistat sen

Valitse varoituskortin lapsi kehittäjätyökalussa. Styles-paneeli näyttää color: var(--ink) ja sen, mistä --ink tulee. Computed-paneeli näyttää ratkaistun värin, ei tekstiä var(--ink). Varoituksessa ratkaistu väri on tiilenpunainen. Tavallisessa kappaleessa se on lähes musta #1c1917.

Sammuta --ink juuresta kokeeksi. Jos käytit varaväriä, väri säilyy. Jos et käyttänyt, color putoaa. Palauta nimi. Vaihda sitten mediakyselyn --gap ja tarkista, että raon laskettu pituus vaihtuu ilman, että kosket jokaiseen gap-sääntöön. Jos pituus ei vaihdu, sääntö ei lue var(--gap) vaan literaalia.

Tarkista vielä kelvoton arvo. Aseta --ink: dark ja katso, että color ei hyppää varaväriin. Poista koe. Tämä erottaa varavärin ja oikoluvun, jotka on helppo sekoittaa, koska molemmat tuntuvat turvaverkolta.

## Mitä tämä ei ole

Mukautetut ominaisuudet eivät ole teema-kirjasto. Et tarvitse pimeää tilaa etkä kymmentä askelta, jotta laboratoriosivu olisi valmis. Ne eivät ole syy panna jokaista lukua nimeen ensimmäisenä päivänä. Käytä niitä arvoihin, jotka toistuvat tai vaihtuvat: väreihin ja väliasteikkoon. Yksi ääriviiva, joka esiintyy kerran, saa jäädä lukuun 2px.

Ne eivät ole SASS eivätkä C++. Selain ei käännä niitä pois. Mediakysely voi sijoittaa nimen uudelleen, ja perintä voi varjostaa sen alipuussa. Et saa tästä tyyppitarkistusta etkä funktion kutsua. Et myöskään tallenna suureita U ja R muuttujiin. Piirin luvut kuuluvat HTML-tekstiin tai myöhempään laskentaan, eivät --ink-nimeen.

Jos huomaat kopioivasi var(--ink) jokaiseen elementtiin varmuuden vuoksi, pysähdy. Aseta color kerran oikeassa kohdassa puuta ja anna perinnän tehdä loput. Nimi on hyödyllinen vain, jos jokin sääntö lukee sen.

`,
    en: `

## What this is

A custom property is a named value in the stylesheet. The name starts with two hyphens, as in --ink. You read it with var(--ink). It is not a SASS variable and it is not a C++ variable. A SASS variable is rewritten as text before the browser sees the file. A C++ variable has a type, an assignment, and a lifetime the compiler understands. A custom property stays in the CSS, and the browser resolves it at computed-value time.

Because the resolution happens in the browser, a media query can assign a new length to --gap, and every var(--gap) picks it up. You do not rewrite each gap by hand. You still cannot store a property name. A custom property holds a value, not a trick that makes a rule suddenly mean margin-left.

The value inherits. An --ink defined on :root is available to the whole document, because the root sits at the top of the tree and the property flows downward. An --ink defined on a class applies to that element and its descendants. A descendant can shadow the name with its own value. A C++ comparison helps only this far: an inner block can hide an outer name. After that the likeness stops. There is no stack, no lifetime you free, and no compile-time error for an uninitialized use.

On the lab page, colors and spacing steps that repeat are good candidates. A one-off 2px outline can stay a literal. The voltage U and the resistance R do not become variables. They are still text. --ink is the ink they are drawn with.

## The sample, line by line

§:root { --paper: #f5f0e8; --ink: #1c1917; }§

§body { background: var(--paper); color: var(--ink); }§

:root is the document root. Two names, --paper and --ink, receive colors as hex, which are [[RGB|color]] values. Bind names to meaning. --paper is the page background. --ink is the text. --color1 and --left-blue become lies as soon as the same value is used somewhere else.

body reads the names with var. background uses the paper and color uses the ink. The browser computes the properties into concrete colors. A child that does not set its own color inherits the computed color. It does not inherit the unfinished phrase var(--ink) unless it writes color: var(--ink) itself, or unless some element in between sets color again from a local --ink.

If --ink is missing entirely, var(--ink, #1c1917) uses the fallback color. The fallback does not repair a defined but useless value. If --ink is the word dark, the color property becomes invalid and the fallback does not save it. A fallback is a default for an unset name, not a spell-checker.

>> The fallback in var runs when the custom property is unset. It does not correct a value that was written but is useless to the property.

## Rules that are easy to get wrong

- A name starts with -- and is case-sensitive. --Ink and --ink are different names. Stay in lowercase with hyphens: --ink, --paper, --gap.
- var(--ink) without a fallback makes the property invalid when the name is absent. The background or the color then drops out quietly. Developer tools show it. The eye does not always.
- You cannot put a property name in a variable. --side: margin-left, and then an attempt to use that name as a property, is not CSS. Property names are fixed in the rule you wrote.
- A value can be a length, a color, or another allowed piece. A whole declaration block is not a value. Do not store several properties in one name and hope that var spreads them.
- Inheritance applies to the custom property itself. If body sets color: var(--ink) and later .warning changes only --ink, the color children inherit is still the color body already computed. The warning color does not appear by itself.
- For children to see the local ink, set color: var(--ink) on the element that also sets --ink, or let the children read var(--ink) themselves. Both ways are clear. Changing the name far away from the color rule is not.
- A media query may assign the same name again. :root { --gap: 1rem; } and, in a wide query, :root { --gap: 1.5rem; } is enough when gaps read var(--gap). That is the benefit of computed-value time. It is not a reason to move every number into a name on day one.
- Name the thing, not the first place you used it. --card-title-brown becomes a lie when a warning card uses the same brown for other text. --ink survives reuse.
- Do not build a scale on day one that no rule reads. An unused --space-xl is noise. Add a name when the same value repeats or when it must change.


## A second worked example

A light page uses --paper and --ink. A warning card sets --ink locally, and it also sets color: var(--ink), so the card's text and the children that do not override color inherit the warning color. Children also inherit the name itself, so a child that repeats color: var(--ink) resolves the local ink.

§:root { --paper: #f5f0e8; --ink: #1c1917; }§

§body { background: var(--paper); color: var(--ink); }§

§.warning { --ink: #9a3412; color: var(--ink); }§

An ordinary paragraph stays dark, because its --ink comes from the root. Inside the warning card, the sentence about resistance R and the reading U = 12 V is drawn in brick red. The background may stay paper unless the card also changes --paper. Do not change the background merely because the ink changed. One local name is enough.

The bad version leaves the color rule only on body and changes --ink on the card. Children of the card still inherit the dark computed color. It looks as if the variable does not work. It does work. color was already computed higher up. The fix is color: var(--ink) on the card, not a copy of a red literal onto every child.

If the same gap repeats on cards and on the dashboard, --gap is the next name, not the next color. Keep colors and spacing under different names. Do not feed --ink to gap. An invalid value does not trigger the fallback, and the gap disappears.

## How you check it

Select a child of the warning card in developer tools. The Styles pane shows color: var(--ink) and where --ink comes from. The Computed pane shows the resolved color, not the text var(--ink). On the warning the resolved color is brick red. On an ordinary paragraph it is the near-black #1c1917.

Disable --ink on the root as a trial. If you used a fallback, the color remains. If you did not, color drops. Restore the name. Then change --gap inside a media query and confirm that the computed gap length changes without you touching every gap rule. If the length does not change, the rule is reading a literal, not var(--gap).

Also try an invalid value. Set --ink: dark and watch that color does not jump to the fallback. Remove the trial. That separates a fallback from a spell-check. They are easy to confuse because both feel like a safety net.

## What this is not

Custom properties are not a theme library. You do not need a dark mode or a ten-step scale for the lab page to be finished. They are not a reason to put every number into a name on day one. Use them for values that repeat or change: colors and a spacing scale. A single outline that appears once can stay the literal 2px.

They are not SASS and not C++. The browser does not compile them away. A media query can assign the name again, and inheritance can shadow it in a subtree. You do not get a type check or a function call. You also do not store the quantities U and R in variables. Circuit numbers belong in the HTML text, or in a later calculation, not in the name --ink.

If you notice yourself copying var(--ink) onto every element just in case, stop. Set color once at the right place in the tree and let inheritance finish the job. A name is useful only when some rule reads it.

`,
  },
  mukautuva: {
    fi: `

## Mitä tämä on

Mukautuva sivu on sama HTML eri levyisissä ikkunoissa. Mobiili ensin tarkoittaa, että tyylisivu ilman kyselyä kuvaa kapean asettelun. Se on perusta. @media (min-width: 48rem) lisää sääntöjä, jotka pätevät, kun katselualue on vähintään 48rem. Kirjoita yksi sarake ensin. Lisää toinen sarake kyselyn sisään.

48rem on 768 pikseliä, kun juuren fonttikoko on tavallinen 16 pikseliä. Jos lukija suurentaa juuren fonttia, 48rem kasvaa mukana. Siksi rem-kynnys seuraa tekstin kokoa paremmin kuin kova pikseliluku. Katkoskohdat ovat suunnittelun muutoksia: yksi sarake muuttuu kahdeksi, sivuhuomautus siirtyy, navigaatio asettuu riviksi. Ne eivät ole uusi kysely jokaista kymmentä pikseliä kohden.

C++:n if ei ole tässä oikea mielikuva. Mediakysely ei haarauta lauseita funktiossa eikä käännä kahta ohjelmaa. Se ottaa käyttöön joukon CSS-sääntöjä, kun ympäristö täyttää ehdon. Merkkaus pysyy samana. Jännite U ja vastus R eivät katoa kapealla näytöllä. Ne vain asettuvat uudelleen.

Katselualueen meta on HTML, ei CSS. Head-osassa oleva merkintä §meta name="viewport" content="width=device-width, initial-scale=1"§ pyytää puhelinta käyttämään laitteen leveyttä. Ilman sitä monet puhelimet esittävät olevansa leveä työpöytä ja kutistavat sivun. Tämä luku mainitsee merkin kerran eikä siirrä sitä tyylisivuun.

Säiliökyselyt ovat olemassa. Ne muotoilevat elementtiä vanhemman koon mukaan eivätkä koko ikkunan mukaan. Myöhempi luku voi käyttää niitä. Tämä luku koskee katselualuetta. Älä kurkota vielä @container-sääntöön.

## Näyte rivi riviltä

§.cards { display: grid; gap: 1rem; }§

§@media (min-width: 48rem) { .cards { grid-template-columns: 1fr 1fr; } }§

Perussääntö tekee korttialueesta ruudukon ja asettaa raon. Se ei aseta sarakkeita. Ilman mallinetta kohdat pinoutuvat yhteen sarakkeeseen, mikä on kapean ikkunan asettelu. Rako on jo tässä, koska yksi sarakkikin tarvitsee väliä korttien väliin.

Kysely alkaa @media ja ehdolla min-width: 48rem. Sulkeiden sisällä on tavallinen sääntö. Kun katselualue on tarpeeksi leveä, .cards saa kaksi yhtä suurta saraketta. Kapeammalla leveydellä tuo sääntö ei ole voimassa, ja perusta jää voimaan. Kysely ei pyyhi display- tai gap-arvoa, koska se ei mainitse niitä. Se lisää vain sarakemallineen.

>> Jos perussääntö asettaa jo kaksi saraketta, kysely ei muuta mitään. Kapea puhelin saa litistyneet kortit, ja leveä kuvakaappaus näyttää silti onnistuneelta.

Kirjoita min-width-kyselyitä. max-width-kysely kääntää logiikan: perusta olisi leveä sivu, ja kapea ikkuna joutuisi kumoamaan sen. Sen näkee muissa tyylisivuissa, mutta tätä kurssisivua ei aloiteta siitä. Yksi suunta on helpompi lukea ensi viikolla.

## Säännöt, jotka menevät helposti väärin

- Perusta on kapea asettelu. Jokainen kyselyn sisällä oleva parannus on lisäys, ei ainoa paikka, jossa asettelu määritellään.
- Katkos on suunnittelun muutos. Älä lisää kyselyä leveyksille 600, 610 ja 620. Yksi kynnys, jossa kortit siirtyvät kahteen sarakkeeseen, riittää tälle sivulle.
- 48rem ei ole taikaluku kaikkeen. Se on leveys, jossa kaksi lukemakorttia mahtuvat vierekkäin järkevällä rivinpituudella. Jos sisältö on eri, kynnys voi olla toinen. Valitse se sisällön eikä puhelinmallin listan mukaan.
- main tarvitsee max-width-arvon, esimerkiksi 40rem, ja margin-inline: auto keskittää palstan. Ilman kattoa työohjeesta tulee leveällä näytöllä kahdensadan merkin rivi. 40rem on lukupituus, ei laitteen nimi. Älä sekoita sitä 48rem-katkoskohtaan.
- Kuva skaalautuu säännöllä §img { max-width: 100%; height: auto; }§. 100 [[prosentti|percent]] estää kytkentäalustan kuvan työntymästä ulos sarakkeesta. height: auto säilyttää suhteen. Kiinteä korkeus yhdessä max-width-arvon kanssa litistää kuvan.
- Älä aseta kuvan leveyttä pikseleinä isommaksi kuin sarake. HTML:n width- ja height-attribuutit saavat kuvata luonnollisen koon, mutta CSS:n max-width päästää sen kutistumaan.
- display: none ei ole mobiilistrategia. Jos vastus R kuuluu työhön, se pysyy. Älä piilota lukemaa U, koska sarake tuntui ahtaalta. Siirrä tai rivitä uudelleen.
- Erillinen mobiilisivusto, toinen HTML ja toinen osoite, ei ole tämän luvun mukautuvuus. Sama dokumentti, eri asettelu.
- Katselualueen meta puuttuu helposti, koska se ei näy tyylisivussa. Jos puhelin kutistaa sivun postimerkkiksi, tarkista head ennen kuin lisäät kyselyitä.
- Säiliökysely ei kuulu tähän näytteeseen. Jos kortin pitäisi muuttua vanhemman eikä ikkunan mukaan, se on myöhempi aihe. Älä sekoita sitä nyt @media-sääntöön.

Yleinen hiljainen vika on kopioida kaksisarakkeinen malline sekä perustaan että kyselyyn. Kysely näyttää huolelliselta ja on voimaton. Poista sarakkeet perustasta. Jätä ne kyselyn sisään. Toinen vika on kirjoittaa kysely tiedoston alkuun ja perusta sen jälkeen niin, että perusta voittaa saman täsmällisyyden myöhempänä sääntönä. Laita perusta ensin ja kysely sen jälkeen.

## Toinen työstetty esimerkki

Kortit ovat yksi sarake. Kun leveys on vähintään 48rem, ne ovat kaksi saraketta. Palsta ei kasva yli 40rem, ja kuva pysyy palstan sisällä. Lukemat U = 12 V ja R = 220 ohmia ovat molemmissa leveyksissä samat sanat.

§main { max-width: 40rem; margin-inline: auto; }§

§img { max-width: 100%; height: auto; }§

§.cards { display: grid; gap: 1rem; }§

§@media (min-width: 48rem) { .cards { grid-template-columns: 1fr 1fr; } }§

Väärä pari näyttää tältä ajatuksena, älä kirjoita sitä sivulle: perusta asettaa grid-template-columns: 1fr 1fr, ja kysely asettaa saman uudelleen. Kapea ikkuna on jo kaksi saraketta, joten puhelin litistää kortit. Oikea pari jättää sarakkeet pois perustasta. Yksi sarake on oletus, kun mallinetta ei ole.

Kuvittele kytkentäalustan valokuva, joka on 2000 pikseliä leveä. Ilman max-width: 100% sivu saa vaakavierityksen. height: auto estää kuvan luhistumisen ohueksi nauhaksi, kun leveys kutistuu. Teksti U ja R pysyy kuvan alla virtauksessa, ei kuvan päällä absolute-arvolla. Mukautuva luku ei tarvitse sijainnin temppua.

Jos myöhemmin --gap tulee muuttujaluvusta, kysely saa sijoittaa --gap-arvon uudelleen. Sarakemäärä pysyy silti tässä kyselyssä, ei muuttujan nimenä. Et tallenna ominaisuuden nimeä grid-template-columns muuttujaan. Tallennat tarvittaessa pituuden.

## Miten tarkistat sen

Muuta ikkunan leveyttä hitaasti 48rem-kynnyksen yli. Yhden sarakkeen pitää vaihtua kahdeksi, ja takaisin, kun kavennat. Käytä sitten puhelimen leveyttä laitetyökalussa, noin 20–24rem. Voimassa pitää olla perusta, ei leveän kyselyn sarakkeet. Leveä kuvakaappaus ei paljasta virhettä, jossa perusta on jo kaksi saraketta.

Zoomaa arvoon 200 [[prosentti|percent]]. Tekstin pitää kasvaa, kuvan pysyä palstassa ja sivun välttää vaakavieritys. rem-kynnys ja max-width kasvavat juuren mukana paremmin kuin sivu, joka on naulattu yhteen pikselileveyteen. Jos zoomaaminen pudottaa asettelun takaisin yhteen sarakkeeseen aiemmin kuin odotit, se voi olla oikein: kirjaimet veivät tilan, jonka toinen sarake tarvitsi.

Tarkista kolme kohtaa erikseen, koska ne hajoavat eri tavoin. Ikkunan veto paljastaa katkoksen. Puhelimen leveys paljastaa perustan. Zoomaus paljastaa kiinteän kuvan ja liian pienen rungon. Yksi onnistunut koe ei korvaa kahta muuta.

## Mitä tämä ei ole

Mukautuvuus ei tarkoita erillistä mobiilisivustoa. Et ylläpidä kahta HTML-tiedostoa, joista toinen piilottaa vastuksen R. Sama sivu järjestyy uudelleen. Sisällön piilottaminen display: none -säännöllä ei ole mobiilistrategia. Ahtaus korjataan rivittämällä, palstan max-width-arvolla ja kuvan max-width-arvolla, ei poistamalla mittaus.

Tämä ei ole säiliökyselyjen luku eikä joka kymmenennen pikselin katkoslista. Yksi min-width-kysely kahdelle sarakkeelle riittää näytteeksi. Katselualueen meta ei muutu CSS-säännöksi sillä, että toistat sen tässä tekstissä. Ja mediakysely ei ole C++:n if. Se ei laske suuretta U. Se vain päättää, milloin .cards saa toisen sarakkeen.

`,
    en: `

## What this is

A responsive page is the same HTML in windows of different widths. Mobile first means the stylesheet without queries describes the narrow layout. That is the base. @media (min-width: 48rem) adds rules that apply when the viewport is at least 48rem wide. Write one column first. Add the second column inside the query.

48rem is 768px when the root font size is the usual 16px. If the reader enlarges the root font, 48rem grows with it. A rem threshold tracks type size better than a hard pixel count. Breakpoints are design changes: one column becomes two, a side note moves, navigation becomes a row. They are not a new query every ten pixels.

A C++ if is the wrong picture here. A media query does not branch statements inside a function and it does not compile two programs. It turns on a set of CSS rules when the environment matches. The markup stays the same. The voltage U and the resistance R do not disappear on a narrow screen. They only reflow.

The viewport meta is HTML, not CSS. A tag in the document head, §meta name="viewport" content="width=device-width, initial-scale=1"§, asks the phone to use the device width. Without it, many phones pretend to be a wide desktop and then shrink the page. This chapter mentions that tag once and does not move it into the stylesheet.

Container queries exist. They style an element from its parent's size rather than from the window. A later lesson can use them. This lesson is the viewport. Do not reach for @container yet.

## The sample, line by line

§.cards { display: grid; gap: 1rem; }§

§@media (min-width: 48rem) { .cards { grid-template-columns: 1fr 1fr; } }§

The base rule makes the card area a grid and sets the gap. It does not set columns. With no template, items stack in one column, which is the narrow layout. The gap is already here, because a single column still needs space between cards.

The query starts with @media and the condition min-width: 48rem. Inside the braces is an ordinary rule. When the viewport is wide enough, .cards receives two equal columns. Below that width the rule is not in force, and the base remains. The query does not wipe display or gap, because it does not mention them. It only adds the column template.

>> If the base rule already sets two columns, the query changes nothing. A narrow phone gets crushed cards, and a wide screenshot still looks successful.

Write min-width queries. A max-width query inverts the logic: the base would be the wide page, and the narrow window would have to undo it. You will see that in other stylesheets, but do not start this course page there. One direction is easier to read next week.

## Rules that are easy to get wrong

- The base is the narrow layout. Every improvement inside a query is an addition, not the only place the layout is defined.
- A breakpoint is a design change. Do not add queries at 600, 610, and 620. One threshold, where the cards move to two columns, is enough for this page.
- 48rem is not a magic number for every page. It is a width where two reading cards fit side by side with a sensible line length. If the content differs, the threshold can differ. Choose it from the content, not from a list of phone models.
- main needs a max-width, for example 40rem, and margin-inline: auto centers the column. Without a cap the procedure becomes a 200-character line on a wide monitor. 40rem is a reading measure, not a device name. Do not confuse it with the 48rem breakpoint.
- An image scales with §img { max-width: 100%; height: auto; }§. 100 [[prosentti|percent]] stops a photo of the breadboard from spilling out of the column. height: auto keeps the ratio. A fixed height together with max-width squishes the picture.
- Do not set the image width in pixels larger than the column. Width and height attributes in HTML may describe the natural size, but max-width in CSS lets it shrink.
- display: none is not a mobile strategy. If resistance R belongs to the exercise, it stays. Do not hide the reading U because the column felt tight. Reflow it.
- A separate mobile site, a second HTML file and a second address, is not the responsiveness in this chapter. Same document, different layout.
- The viewport meta is easy to miss because it does not appear in the stylesheet. If a phone shrinks the page to a postage stamp, check the head before you add queries.
- A container query does not belong in this sample. If a card should change from the parent rather than from the window, that is a later topic. Do not mix it into @media now.

A common silent bug is to copy the two-column template into both the base and the query. The query looks careful and does nothing. Remove the columns from the base. Leave them inside the query. Another bug is to write the query at the top of the file and the base after it, so the base wins as the later rule of equal specificity. Put the base first and the query after it.

## A second worked example

The cards are one column. From 48rem upward they are two columns. The column does not grow past 40rem, and the image stays inside it. The readings U = 12 V and R = 220 ohm are the same words at both widths.

§main { max-width: 40rem; margin-inline: auto; }§

§img { max-width: 100%; height: auto; }§

§.cards { display: grid; gap: 1rem; }§

§@media (min-width: 48rem) { .cards { grid-template-columns: 1fr 1fr; } }§

The wrong pair is an idea, not something to ship: the base sets grid-template-columns: 1fr 1fr, and the query sets the same thing again. The narrow window is already two columns, so the phone crushes the cards. The right pair leaves columns off the base. One column is the default when there is no template.

Picture a breadboard photo that is 2000 pixels wide. Without max-width: 100% the page gains a horizontal scroll. height: auto stops the photo collapsing into a thin band when the width shrinks. The text U and R stays under the image in flow, not on top of it with absolute. This chapter does not need a positioning trick.


## How you check it

Drag the window slowly across the 48rem threshold. One column should become two, and become one again when you narrow it. Then use a phone width in device mode, about 20 to 24rem. The base must be in force, not the wide query's columns. A wide screenshot does not reveal the bug where the base is already two columns.

Zoom to 200 [[prosentti|percent]]. Text should grow, the image should stay in the column, and the page should avoid horizontal scroll. A rem threshold and max-width grow with the root more calmly than a page nailed to one pixel width. If zoom drops the layout back to one column earlier than you expected, that can be correct: the letters took the room the second column needed.

Check three things separately, because they fail in different ways. Dragging the window reveals the breakpoint. A phone width reveals the base. Zoom reveals a fixed image and a body that was set too small. One successful check does not replace the other two.

## What this is not

Responsive does not mean a separate mobile site. You do not maintain two HTML files, one of which hides resistance R. The same page reflows. Hiding content with display: none is not a mobile strategy. Tightness is fixed by reflow, by max-width on the column, and by max-width on the image, not by deleting the measurement.

This is not the container-query chapter and not a list of breakpoints every ten pixels. One min-width query for two columns is enough as the sample. The viewport meta does not become a CSS rule because this text mentions it. And a media query is not a C++ if. It does not compute the quantity U. It only decides when .cards gains a second column.
`,
  },
};
