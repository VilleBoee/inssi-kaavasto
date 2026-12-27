import type { Copy } from "./types";

/** CSS chapters, first half. Code spans use §like this§. */
export const CSS_CHAPTERS_A: Record<string, Copy> = {
  saanto: {
    fi: `## Mitä tämä on

Tyylitiedosto on lista sääntöjä, jotka kertovat selaimelle, miltä HTML näyttää. Se ei ole C++-ohjelma. Mikään ei käynnisty funktiosta §main§, mikään sääntö ei palauta jännitettä, eikä resistanssia tallenneta ominaisuuteen. Sivun sanat ovat jo dokumentissa. Suure on U ja yksikkö on V, joten HTML saa lukea U = 5 V. Resistanssi on R. CSS valitsee musteen, koon ja vastaavan esityksen. Sääntöä ei kutsuta argumenteilla. Selain sovittaa sen, kun se piirtää.

Sääntö on *valitsin* ja määrittelylohko. Valitsin nimeää elementit. Lohko on aaltosulkeissa. Jokainen määrittely on ominaisuus, kaksoispiste, arvo ja puolipiste. **Puolipiste** lopettaa arvon samaan tapaan kuin puolipiste lopettaa C++-lauseen. Jos se puuttuu, seuraava ominaisuus jää usein huomiotta, koska jäsennin ei näe, mihin arvo päättyi. Kirjoita yksi ominaisuus rivilleen, niin puuttuva merkki näkyy katselmuksessa.

Laboratoriosivu liittää tiedoston otsikosta, ei funktiokutsusta. Elementti on §link§, suhde on §stylesheet§ ja polku on §styles.css§. Merkintä on §<link rel="stylesheet" href="styles.css">§. Jokainen mittaussivu voi jakaa saman tiedoston. Kun vaihdat kappaleen värin kerran, jokainen linkitetty sivu seuraa. Jos U muuttuu arvosta 5 V arvoon 6 V, muokkaat dokumenttia, et sääntöä. Tyylitiedosto ei tarkista kytkentää eikä korvaa mittaria.

Vertaa tätä pieneen C++-tapaan. Tulostava funktio nimetään, sille annetaan parametrit ja sillä on runko. CSS-säännöllä on valitsin ja määrittelyjen runko, mutta sitä ei kutsuta eikä se palauta lukemaa. Jos tekee mieli välittää U säännön sisään, pysähdy. U kuuluu dokumenttiin. Sääntö valitsee vain värin ja koon. Tiedoston järjestys on osa kaskadia. Kun kaksi sääntöä on yhtä vahvoja, myöhempi voittaa. Tiedosto ei ole komentosarja, joka "suoritetaan" ylhäältä alas. Selain kerää osumat ja ratkaisee ristiriidat.

## Näyte rivi riviltä

Näytteessä on kaksi sääntöä eikä yhtään lausetta. Valitsin §p§ osuu jokaiseen kappaleeseen, ei yhteen valittuun muistiinpanoon. Valitsin §h1§ osuu jokaiseen pääotsikkoon. Kumpikaan sääntö ei luo tekstiä. Jos HTML:ssä ei ole kappaletta, §p§ ei osu mihinkään. Sääntö ei ole konstruktori, joka rakentaisi solmun.

§p {
  color: #1c1917;
  font-size: 1.125rem;
}
h1 {
  font-size: 2rem;
}§

§p§-lohkon §color§ asettaa kirjainten musteen arvoon §#1c1917§, joka on lähes musta ruskea heksana. §font-size§ asettaa kooksi §1.125rem§. Yksi §rem§ on juuren fonttikoko. Luku 1.125 skaalaa sen. Älä kirjoita väliä luvun ja yksikön väliin. Puolipiste sulkee määrittelyn. Aaltosulje sulkee säännön. Tyhjä rivi sääntöjen välissä on ihmiselle. Selain ohittaa tyhjän tilan eikä pidä sitä kommenttina.

§h1§ asettaa vain kooksi §2rem§, siis kaksi kertaa juuren. Se ei kopioi §p§-lohkoa. Säännöt eivät putoa läpi niin kuin §switch§-haarat. Tässä näytteessä otsikolle ei ole väriä. Jos otsikko näyttää erilaiselta kuin kappale, se on odotettua, kunnes jokin toinen sääntö tai periytyminen maalaa sen. Kurssin tapa on yksi ominaisuus riville. Kieli sallisi monta määrittelyä samalla rivillä, mutta puuttuva puolipiste katoaa sinne helposti.

## Säännöt, jotka menevät helposti väärin

C++-tavat aiheuttavat ensimmäiset CSS-virheet. Määrittely ei ole muuttuja, jonka voisit tulostaa myöhemmin. Kaksoispiste ei luo nimettyä oliota. Se sitoo arvon ominaisuuteen vain niille elementeille, joihin valitsin osuu. Lohkon sisällä ei voi haarautua. Aaltosulkeet eivät ole funktion runko.

- Kommentti kirjoitetaan §/* näin */§. Kaksi kauttaviivaa ei aloita kommenttia. Rivi §// color: red;§ on virheellistä CSS:ää, ja jäsennin voi ohittaa myös seuraavan määrittelyn toipuessaan.
- Kaksoispiste erottaa ominaisuuden ja arvon. Puolipiste lopettaa määrittelyn. Järjestys §color; #1c1917§ on nurinkurinen eikä tee mitään hyödyllistä.
- Elementtivalitsin on laaja. Neljä laboratoriomuistiinpanoa, jotka on merkitty §p§-elementeiksi, saavat saman värin ja koon. Et voi välittää yhtä kappaletta argumenttina niin kuin välittäisit yhden §double§-arvon funktioon.
- CSS ei lisää sisältöä. Se ei liitä yksikköä V eikä luo otsikkoa, jossa lukisi U. Jos teksti puuttuu, korjaa HTML.
- Puuttuva puolipiste syö yleensä seuraavan ominaisuuden. Ilman puolipistettä §font-size§ ei koskaan muodostu omaksi määrittelykseen.
- Tuntematon ominaisuus ohitetaan. Kirjoitusvirhe ei pysäytä selainta eikä varoita niin kuin kääntäjä. Säännön muut ominaisuudet pätevät yhä.
- §link§-elementin on oltava otsikossa ja §href§-polun on löydettävä tiedosto. Latautumaton sääntö näyttää samalta kuin sääntö, joka ei tee mitään.

>> Laita puolipiste jokaiseen määrittelyyn, myös lohkon viimeiseen. Kielioppi sallii viimeisen puolipisteen pois jättämisen. Seuraava muokkaaja lisää rivin ja menettää sen hiljaa.

Elementtivalitsin on oikea työkalu, kun jokaisen mittaussivun kappaleen kuuluu olla samankokoinen. Se on väärä työkalu, kun yhden varoituksen pitää näyttää erilaiselta. Siihen tarvitaan myöhemmin luokka. Älä keksi jokaiselle kappaleelle omaa §id§-tunnistetta vain yhtä poikkeusta varten.

## Toinen työstetty esimerkki

Mittaussivu tarvitsee suuren otsikon ja luettavan muistiinpanon. Tyylittele olemassa oleva §h1§ ja olemassa oleva §p§. Älä keksi elementtejä tyylitiedoston vuoksi. Otsikko voi olla Voltage U. Kappale voi sanoa, että U = 5 V vastuksen R yli. Merkit pysyvät HTML:ssä. Alla olevat säännöt asettavat vain musteen ja koon.

§h1 {
  color: #1c1917;
  font-size: 2rem;
}
p {
  color: #1c1917;
  font-size: 1.125rem;
}§

Molemmat säännöt asettavat värin §#1c1917§, jotta penkin valo ei huuhdo tekstiä pois. Otsikon koko on §2rem§. Kappaleen koko on §1.125rem§. Värin toisto on tahallista. Tällä oppitunnilla ei vielä nojata periytymiseen rungosta. Toinen kappale saisi saman §p§-säännön, koska elementtivalitsimella ei ole argumenttilistaa. Jos poistat kappaleen HTML:stä, sääntö ei jätä haamutekstiä.

Jos vain yhden muistiinpanon pitää näyttää erilaiselta, pysähdy. Elementtivalitsin ei voi nimetä yhtä kappaletta nimeämättä muita. Luokka tulee myöhemmin. Älä kasaa päällekkäisiä §p§-sääntöjä, jotka kiistelevät keskenään. Jaettu tyyli pitää jokaisen osion luettavana. Yksi sääntö, jonka osaat kirjoittaa sulkematta arvailua, on tämän luvun mitta.

## Miten tarkistat sen selaimessa

Tallenna molemmat tiedostot ja avaa HTML selaimessa. Varmista ensin, että §styles.css§ latautui. Kehittäjätyökalujen verkkopaneeli näyttää tilan. Väärä §href§ jättää sivun selaimen oletukseen. Oletus on helppo lukea väärin ominaisuuden vikana. Korjaa polku ennen kuin kirjoitat säännöt uusiksi. Lataa sivu uudelleen jokaisen tallennuksen jälkeen. Kun koko tuntuu jumittuvan, ohita välimuisti.

Tarkastele kappaletta. Tyyliruudun pitää näyttää §color§ ja §font-size§ sekä tiedoston nimi ja rivinumero. Puuttuva rivi on pudonnut jäsentimessä, usein koska puolipiste puuttui. Yliviivattu rivi on korvautunut. Lue voittava sääntö ennen kuin muutat arvoja umpimähkään. Laskettu fonttikoko näkyy CSS-pikseleinä, vaikka kirjoitit §rem§. Pikseliluku on juuren koon ja kertoimen tulo. Jätä lähde yksikköön §rem§.

CSS ei avaa valintaikkunaa huonosta ominaisuudesta niin kuin kaatuva C++-ohjelma voi tehdä. Ohitettu ominaisuus on hiljainen. Testi olet sinä ja tyyliruutu, ei kulman kääntäjävaroitus. Lue otsikko ja yksi kappale. Varmista molemmat koot silmällä ja lasketulla arvolla. Jos valitsin ei osu mihinkään, ruutu ei näytä sääntöäsi kyseiselle solmulle.

## Mitä tämä ei ole

Sääntö ei ole funktio eikä oliomielessä tyylitiedoston luokka. Sitä ei kutsuta elementtiargumentilla, eikä se palauta väriä, jonka se sovelsi. Konstruktoria ei ole eikä metodia. Aaltosulkeet vain ryhmittelevät määrittelyjä. Sovittaminen on selaimen työtä, kun se esittää dokumentin. Saman säännön kirjoittaminen kahdesti ei tarkoita, että se suoritettaisiin kahdesti. Sulkeet muistuttavat luokan runkoa. Se yhdennäköisyys on ansa.

CSS ei ole laboratoriopöytäkirja. Älä piilota suuretta U tai resistanssia R ominaisuuden sisään. Luvun ja yksikön V on jäätävä HTML-tekstiin, josta ne voi lukea ääneen ja kopioida. Tyylitiedoston pitää pysyä pätevänä, jos lukema muuttuu arvosta 5 V arvoon 9 V, koska tyyli ei tiennyt lukua. Älä keksi ominaisuuden nimeä mittaustulokselle.

Levyllä oleva tiedosto ei ole todiste. Jos linkki puuttuu, yksikään sääntö ei päde. Jos valitsin ei osu, määrittelyt istuvat käyttämättöminä. Tarkista maalattu sivu. Lähdejärjestys, puolipiste ja ladattu tiedosto ovat koko tämä oppitunti. Sääntö ei myöskään ole silmukka kappaleiden yli. Selain kävelee dokumentin itse, kun sen tarvitsee maalata.
`,
    en: `## What this is

A stylesheet is a list of rules that tell the browser how HTML should look. It is not a C++ program. Nothing starts at §main§, no rule returns a voltage, and nothing stores resistance inside a property. The words already live in the document. The quantity is U and the unit is V, so the HTML may read U = 5 V. Resistance is R. CSS chooses ink, size, and similar presentation. You do not call a rule with arguments. The browser matches it when it paints.

A rule is a *selector* plus a declaration block. The selector names the elements. The block sits in braces. Each declaration is a property, a colon, a value, and a semicolon. The **semicolon** ends the value the way a semicolon ends a C++ statement. Leave it out and the next property is often ignored, because the parser cannot see where the value stopped. Write one property on its own line so a missing mark is obvious in review.

The lab page links the file from the head, not from a function call. The element is §link§, the relationship is §stylesheet§, and the path is §styles.css§. The markup is §<link rel="stylesheet" href="styles.css">§. Every measurement page can share that file. Change the paragraph color once and every linked page follows. If U changes from 5 V to 6 V, you edit the document, not the rule. The stylesheet does not check the circuit and does not replace the meter.

Compare this with a small C++ habit. A function that prints a reading has a name, parameters, and a body. A CSS rule has a selector and a body of declarations, but you never call it and it never returns the reading. If you want to pass U into a rule, stop. U belongs in the document. The rule only chooses color and size. File order is part of the cascade. When two rules are equal in strength, the later one wins. The file is not a script that "runs" from top to bottom. The browser collects matches and then resolves conflicts.

## The sample, line by line

The sample has two rules and no statements. The selector §p§ matches every paragraph, not one chosen note. The selector §h1§ matches every main heading. Neither rule creates text. If the HTML has no paragraph, §p§ matches nothing. A rule is not a constructor that builds a node.

§p {
  color: #1c1917;
  font-size: 1.125rem;
}
h1 {
  font-size: 2rem;
}§

Inside the §p§ block, §color§ sets the ink of the letters to §#1c1917§, a near-black brown written in hex. §font-size§ sets the size to §1.125rem§. One §rem§ is the root font size. The number 1.125 scales it. Do not put a space between the number and the unit. The semicolon closes the declaration. The brace closes the rule. A blank line between rules is for humans. The browser skips whitespace and does not treat it as a comment.

The §h1§ rule sets only §font-size§, to §2rem§, twice the root. It does not copy the §p§ block. Rules do not fall through like §switch§ cases. This sample sets no color on the heading. If the heading looks different from the paragraph, that is expected until some other rule, or inheritance, paints it. This course puts one property on each line. The language would allow several declarations on one line, but a missing semicolon hides there.

## Rules that are easy to get wrong

C++ habits cause the first CSS mistakes. A declaration is not a variable you can print later. The colon does not create a named object. It only binds a value to a property for the elements the selector matches. You cannot branch inside the block. The braces are not a function body.

- A comment is written §/* like this */§. Two slashes do not start a comment. A line §// color: red;§ is invalid CSS, and the parser may skip the next declaration while it recovers.
- The colon separates property and value. The semicolon ends the declaration. The order §color; #1c1917§ is backwards and does nothing useful.
- An element selector is broad. Four lab notes marked up as §p§ all receive the same color and size. You cannot pass one paragraph as an argument the way you pass one §double§ into a function.
- CSS does not add content. It will not append the unit V, and it will not create a heading that says U. If the text is missing, fix the HTML.
- A missing semicolon usually drops the next property. Without it, §font-size§ never becomes its own declaration.
- An unknown property is ignored. A typo does not stop the browser and does not warn you like a compiler. The other properties in the rule still apply.
- The §link§ element must sit in the head, and the §href§ must find the file. A rule that never loads looks the same as a rule that does nothing.

>> Put a semicolon on every declaration, including the last one in the block. The grammar lets you omit the final semicolon. The next edit will add a line and silently lose it.

An element selector is the right tool when every paragraph on the measurement page should share a size. It is the wrong tool when one warning must look different. That need is what a class is for, later. Do not invent an §id§ for every paragraph just to restyle one of them.

## A second worked example

A measurement page needs a large heading and a readable note. Style the existing §h1§ and the existing §p§. Do not invent elements for the sake of the stylesheet. The heading can read Voltage U. The paragraph can state that U = 5 V across a resistor R. Those characters stay in HTML. The rules below only set ink and size.

§h1 {
  color: #1c1917;
  font-size: 2rem;
}
p {
  color: #1c1917;
  font-size: 1.125rem;
}§

Both rules set §color§ to §#1c1917§ so the bench light does not wash the type out. The heading size is §2rem§. The paragraph size is §1.125rem§. Repeating the color is deliberate. This lesson does not yet rely on inheritance from the body. A second paragraph would take the same §p§ rule, because an element selector has no argument list. Delete the paragraph in HTML and the rule leaves no ghost of the text.

If only one note must look different, stop. An element selector cannot name a single paragraph without also naming the others. A class comes later. Do not stack competing §p§ rules that fight each other. A shared look keeps every section readable. One rule you can type without guessing is the measure of this chapter.

## How you check it in the browser

Save both files and open the HTML in a browser. First confirm that §styles.css§ loaded. The network panel in developer tools shows the status. A wrong §href§ leaves the page on the browser default. That default is easy to misread as a property that failed. Fix the path before you rewrite the rules. Reload after every save. When the size seems stuck, bypass the cache.

Inspect a paragraph. The styles pane should list §color§ and §font-size§ with the file name and the line number. A missing line was dropped by the parser, often because a semicolon was absent. A struck-through line was overridden. Read the winning rule before you change values at random. The computed font size appears in CSS pixels even though you typed §rem§. That pixel number is the product of the root size and the factor. Leave the source in §rem§.

CSS will not pop a dialog for a bad property the way a crashing C++ program can. An ignored property is silent. The test is your eye and this pane, not a compiler note in the corner. Read the heading and one paragraph. Confirm both sizes by eye and by the computed value. If a selector matches nothing, the pane will not show your rule on that node.

## What this is not

A rule is not a function and not a stylesheet class in the object-oriented sense. You do not call it with an element argument, and it does not return the color it applied. There is no constructor and no method. The braces only group declarations. Matching is the browser's job when it presents the document. Writing the same rule twice does not mean it executes twice. The braces look a little like a class body. That resemblance is a trap.

CSS is not the lab record. Do not hide the quantity U or the resistance R inside a property. The number and the unit V must stay in the HTML, where they can be read aloud and copied. The stylesheet should stay valid if the reading changes from 5 V to 9 V, because the style never knew the number. Do not invent a property name for a measurement result.

A file on disk is not proof. If the link is missing, no rule applies. If the selector matches nothing, the declarations sit unused. Check the painted page. Source order, the semicolon, and the loaded file are the whole of this lesson. A rule is also not a loop over paragraphs. The browser walks the document itself when it needs to paint.
`,
  },
  vari: {
    fi: `## Mitä tämä on

Väri on CSS:ssä kolme eri työtä, jotka C++:ssa sekoittaisit helposti yhdeksi muuttujaksi. §color§ on etualan muste, siis kirjainten väri. §background-color§ on vain taustan värikerros. §background§ on lyhennys, joka asettaa värin ja nollaa samalla taustakuvan, toiston ja sijainnin oletuksiinsa. Tällä laboratoriosivulla ei ole kuvaa, mutta lyhennys kannattaa tuntea, jotta et myöhemmin pyyhi kuvaa vahingossa. Mikään näistä ei tallenna jännitettä U eikä resistanssia R.

Selaimelle väri on luku, ei mieliala. Kanava on kokonaisluku väliltä 0–255, koska kanavalla on kahdeksan bittiä. Se on pieni [[datakoko|datasize]]: yksi tavu kanavaa kohti. Malli on [[RGB|color]]. Heksan kantaluku on [[kantaluku 16|bases]], joten kaksi merkkiä riittää tavulle. Nimetty väri kuten §red§ tai §brown§ on epämääräinen. Se ei kerro, mikä ruskea eikä pysy samana jokaisessa teemassa. Laboratorioteksti määrittää musteen numeroin.

C++:ssa voisit pitää väriä kolmena §int§-kenttänä ja tulostaa ne. Tyylitiedostossa et tulosta etkä laske piiriä. Kirjoitat arvon, ja selain maalaa. Kontrasti ratkaisee, luetaanko U penkillä. Tumma muste vaalealla paperilla on oletus. Vaalea muste vaalealla taustalla katoaa, vaikka kielioppi on täysin pätevä. Väri ei myöskään saa olla ainoa signaali. Varoituksessa pitää olla sanat, ei vain punainen läiskä.

## Näyte rivi riviltä

Näyte maalaa sivun paperin ja pitää leipätekstin tummana. §strong§ korostaa yksittäisen sanan, esimerkiksi vastuksen nimen, eri musteella. Säännöt eivät lisää sanoja "strong" tai "body". Ne oletat HTML:stä.

§body {
  background: #f5f0e8;
  color: #1c1917;
}
strong {
  color: #9a3412;
}§

§body§ on sivun juurielementti näkyvälle sisällölle. §background: #f5f0e8§ asettaa lämpimän paperin ja, koska käytit lyhennystä §background§ etkä pelkkää §background-color§, nollaa muut taustakerrokset. §color: #1c1917§ asettaa perityvän musteen. Kappaleet ja otsikot saavat sen, ellei myöhempi sääntö sano toisin. Periytyminen kuuluu valintalukuun tarkemmin, mutta näet sen jo tässä: väriä ei tarvitse toistaa jokaiselle §p§-elementille, jos rungon väri riittää.

§strong§ vaihtaa vain vahvennetun tekstin värin arvoon §#9a3412§, ruosteiseen ruskeaan. Tausta jää paperiksi, koska tätä sääntöä ei koske tausta. Heksa §#RRGGBB§ on kolme tavua järjestyksessä punainen, vihreä, sininen. §#1c1917§ on siis punainen 28, vihreä 25 ja sininen 23. Kolmen merkin muoto §#abc§ laajenee kahdentamalla: §#abc§ on §#aabbcc§. Se ei ole lyhennys, joka pudottaisi merkit pois, vaan sama kuuden merkin väri lyhyemmin kirjoitettuna.

### rgb() ja hsl()

§rgb(28, 25, 23)§ on sama väri kuin §#1c1917§, kanavat desimaaleina väliltä 0–255. §hsl§ kiertää sävyn: §hsl(20, 70%, 30%)§ on tumma punaruskea, jossa ensimmäinen luku on sävy asteina 0–360, toinen kylläisyys ja kolmas vaaleus. Prosentit eivät ole kanavatavuja. Käytä §rgb§ tai heksaa, kun kopioit mitatun arvon työkalusta. Käytä §hsl§, kun haluat vaalentaa samaa sävyä säätämällä vain vaaleutta. Molemmat ovat vain toinen kirjoitusasu samalle maalille.

## Säännöt, jotka menevät helposti väärin

- §color§ ei maalaa taustaa, eikä §background-color§ muuta kirjainten väriä. Jos teksti katoaa, tarkista, ettet asettanut molempia samaksi vaaleaksi.
- §background§ lyhennyksenä voi pyyhkiä taustakuvan, jonka joku toinen sääntö asetti. Jos haluat vaihtaa vain värin, kirjoita §background-color§.
- Nimetty väri piilottaa kontrastin. §red§ varoitus vaaleanpunaisella voi olla liian heikko tai liian huutava. Kirjoita heksa, jota voit verrata paperiin §#f5f0e8§.
- Kolmen merkin heksa kahdentaa merkit. §#1c19§ ei ole kolmen eikä kuuden merkin muoto. §#abc§ on §#aabbcc§, ei §#abcabc§.
- Kanava, joka on yli 255, ei ole "enemmän punainen" luotettavasti. Pysy alueessa 0–255. Kahdeksan bittiä ei kanna lukua 256 erillisenä arvona nollasta laskien.
- Läpinäkyvyys ei ole sama asia kuin häivytys. §background-color: transparent§ tekee vain taustasta näkymättömän, ja teksti jää täydeksi. §opacity§ haalistaa elementin ja sen lapset, myös musteen.
- Älä käytä väriä ainoana varoituksena. Punainen kappale ilman sanoja ei kerro, onko U liian suuri. Kirjoita varoitus tekstinä ja tue sitä värillä.

>> *currentColor* tarkoittaa elementin laskettua §color§-arvoa. Reunus voi sanoa §border-color: currentColor§ ja seurata mustetta ilman toista heksaa.

Kontrastin käytännön sääntö tällä kurssilla on tumma teksti vaalealla paperilla. §#1c1917§ paperilla §#f5f0e8§ kestää penkin valon. Käänteinen yhdistelmä vaatii erillisen päätöksen, ei vahinkoa, jossa §color§ ja tausta vaihtuvat keskenään. Värisokea lukija voi menettää pelkän punaisen vihjeen, siksi sanat jäävät.

## Toinen työstetty esimerkki

Varoituskappale kertoo, että jännite U on yli sallitun, ja nimeää resistanssin R. Teksti on §#7f1d1d§ ja tausta §#fef2f2§. Vasen reunus toistaa saman tumman punaisen, jotta vihje ei ole pelkkä täyttöväri. Luokan piste kuuluu valitsimeen. HTML:ssä kirjoitat luokan nimen ilman pistettä. Pisteen merkitys tulee luokkaluvussa. Tässä riittää, että yksi kappale on merkitty ja muut kappaleet jäävät paperille.

§p.warning {
  color: #7f1d1d;
  background-color: #fef2f2;
  border-left: 4px solid #7f1d1d;
}§

§color§ vaihtaa vain tämän kappaleen musteen, ei koko rungon perittyä väriä muilta. §background-color§ maalaa kappaleen taustan eikä käytä lyhennystä §background§, joten et koske mahdolliseen kuvaan. §border-left§ tarvitsee leveyden, tyylin ja värin. Pelkkä väri ilman §solid§ ei piirrä viivaa. Sanat kappaleen sisällä voivat olla "Warning: U exceeds the limit for this R". Tyylitiedosto ei kirjoita niitä puolestasi.

Jos poistaisit tekstin ja jättäisit vain punaisen laatikon, sääntö olisi yhä voimassa ja sivu olisi huonompi. Väri tukee lausetta. Se ei korvaa lausetta. Sama koskee yksikköä V. Älä koodaa vaaraa pelkällä sävyllä ja jätä U:n arvo pois dokumentista.

## Miten tarkistat sen selaimessa

Avaa sivu ja tarkastele runkoa. Tyyliruudussa §background§ tai §background-color§ ja §color§ näkyvät tiedoston rivillä. Laskettu väri näyttää usein §rgb§-muodon, vaikka lähde oli heksa. Se on sama väri, ei merkki siitä, että lähde pitäisi vaihtaa. Vie osoitin väriruutuun ja lue kanavat. §#1c1917§ vastaa pieniä lukuja, siis tummaa. §#f5f0e8§ vastaa suuria lukuja, siis vaaleaa paperia.

Valitse varoituskappale. Kolmen ominaisuuden pitää olla voimassa ilman yliviivausta. Jos tausta on paperi eikä §#fef2f2§, valitsin ei osunut tai myöhempi sääntö voitti. Jos teksti on punainen mutta reunus puuttuu, §border-left§ putosi. Tavallinen syy on puuttuva tyyli tai puuttuva puolipiste edelliseltä riviltä. Vaihda väri hetkeksi räikeään vain kokeeksi, lataa uudelleen ja palauta laboratorioväri. Näin erotat välimuistin oikeasta osumasta.

Zoomaa sivua. Heksa ei muutu zoomatessa. Jos kontrasti pettää suurennoksella, vika on sävyssä, ei yksikössä. Kokeile myös selaimen oletusta ilman tyylitiedostoa. Ero paperin ja oletustaustan välillä kertoo, että §body§-sääntö todella latautui.

## Mitä tämä ei ole

Väri ei ole muuttuja, josta lukisit U:n. Et voi kirjoittaa §color§-arvoa takaisin resistanssiksi R. Et voi haarauttaa tyyliä sillä, onko U yli rajan. Ehto kuuluu HTML:ään tai myöhempään ohjelmaan, joka kirjoittaa eri luokan. CSS maalaa sen luokan, jonka dokumentti jo antoi.

Väri ei ole myöskään pelkkä koriste, jonka voi jättää viimeiseksi. Heikko kontrasti piilottaa lukeman 5 V yhtä tehokkaasti kuin puuttuva kappale. Nimetty väri ei ole tarkkuus. Läpinäkyvyys ei ole taustaväri. Ja §background§ ei ole sama kirjoitusasu kuin §background-color§, vaikka molemmat voivat näyttää samalta paperilta tänään. Valitse se muoto, joka koskee vain kerrosta, jonka haluat muuttaa.
`,
    en: `## What this is

Color in CSS is three jobs that are easy to mash into one variable if you are thinking in C++. §color§ is the foreground ink, the color of the letters. §background-color§ is only the color layer of the background. §background§ is the shorthand that sets the color and also resets a background image, repeat, and position to their defaults. This lab page has no image, but you should know the shorthand so you do not wipe an image later by accident. None of these stores the voltage U or the resistance R.

To the browser a color is a number, not a mood. A channel is an integer from 0 to 255, because a channel has eight bits. That is a small [[datakoko|datasize]]: one byte per channel. The model is [[RGB|color]]. The base of hex is [[kantaluku 16|bases]], so two digits cover a byte. A named color such as §red§ or §brown§ is vague. It does not say which brown, and it does not stay stable across themes. Lab text specifies ink with numbers.

In C++ you might keep a color as three §int§ fields and print them. In a stylesheet you do not print and you do not solve the circuit. You write a value and the browser paints. Contrast decides whether U can be read on the bench. Dark ink on light paper is the default. Light ink on a light background disappears even when the grammar is perfect. Color must not be the only signal. A warning needs words, not only a red patch.

## The sample, line by line

The sample paints the page as paper and keeps body text dark. §strong§ picks out a single word, for example the name of a resistor, in a different ink. The rules do not insert the words "strong" or "body". You already have those elements in HTML.

§body {
  background: #f5f0e8;
  color: #1c1917;
}
strong {
  color: #9a3412;
}§

§body§ is the element that holds the visible page. §background: #f5f0e8§ sets a warm paper and, because you used the shorthand §background§ rather than §background-color§ alone, resets the other background layers. §color: #1c1917§ sets the ink that inherits. Paragraphs and headings pick it up unless a later rule says otherwise. Inheritance is taught with selection, but you already see it here: you do not have to repeat the color on every §p§ if the body color is enough.

§strong§ changes only the emphasized text to §#9a3412§, a rust brown. The background stays paper, because this rule never mentions a background. A hex §#RRGGBB§ is three bytes in order: red, green, blue. §#1c1917§ is red 28, green 25, and blue 23. The three-digit form §#abc§ expands by doubling each digit: §#abc§ is §#aabbcc§. It is not a shorthand that drops digits. It is the same six-digit color written shorter.

### rgb() and hsl()

§rgb(28, 25, 23)§ is the same color as §#1c1917§, with channels in decimal from 0 to 255. §hsl§ turns the hue instead: §hsl(20, 70%, 30%)§ is a dark red-brown, where the first number is the hue in degrees from 0 to 360, the second is saturation, and the third is lightness. Those percents are not channel bytes. Use §rgb§ or hex when you copy a value from a tool. Use §hsl§ when you want to lighten the same hue by moving only lightness. Both are another spelling of the same paint.

## Rules that are easy to get wrong

- §color§ does not paint the background, and §background-color§ does not change the letters. If text vanishes, check that you did not set both to the same light value.
- The §background§ shorthand can wipe a background image that some other rule set. If you mean to change only the color, write §background-color§.
- A named color hides the contrast decision. A §red§ warning on pink may be too weak or too loud. Write a hex you can compare with the paper §#f5f0e8§.
- A three-digit hex doubles digits. §#1c19§ is neither the three-digit nor the six-digit form. §#abc§ is §#aabbcc§, not §#abcabc§.
- A channel above 255 is not reliably "more red". Stay in 0 to 255. Eight bits do not carry 256 as a separate value when you count from zero.
- Transparency is not the same as fading the element. §background-color: transparent§ makes only the background invisible, and the text stays solid. §opacity§ fades the element and its children, ink included.
- Do not use color as the only warning. A red paragraph without words does not say whether U is too high. Write the warning as text and support it with color.

>> *currentColor* means the element's computed §color§. A border can say §border-color: currentColor§ and follow the ink without a second hex.

The practical contrast rule in this course is dark text on light paper. §#1c1917§ on §#f5f0e8§ survives bench light. The reverse pair needs a deliberate choice, not an accident that swaps §color§ and the background. A reader who does not see red still needs the words, which is why the sentence stays.

## A second worked example

A warning paragraph says that the voltage U is over the limit, and it names the resistance R. The text is §#7f1d1d§ and the background is §#fef2f2§. A left border repeats that dark red so the cue is not only a fill. The dot belongs to the selector. In HTML you write the class name without a dot. The dot is explained in the class chapter. Here it is enough that one paragraph is marked and the other paragraphs stay on the paper.

§p.warning {
  color: #7f1d1d;
  background-color: #fef2f2;
  border-left: 4px solid #7f1d1d;
}§

§color§ changes the ink of this paragraph only. It does not repaint the inherited body color on everyone else. §background-color§ paints the paragraph background and does not use the §background§ shorthand, so you do not touch an image if one appears later. §border-left§ needs a width, a style, and a color. A color alone, without §solid§, draws no line. The words inside can read "Warning: U exceeds the limit for this R". The stylesheet will not write them for you.

If you deleted the text and left only a red box, the rule would still be valid and the page would be worse. Color supports a sentence. It does not replace a sentence. The same is true of the unit V. Do not encode danger as a hue and leave the value of U out of the document.

## How you check it in the browser

Open the page and inspect the body. In the styles pane, §background§ or §background-color§ and §color§ should point at a line in your file. The computed color is often shown as §rgb§ even when the source was hex. That is the same color, not a hint that you should rewrite the source. Hover the swatch and read the channels. §#1c1917§ maps to small numbers, so it is dark. §#f5f0e8§ maps to large numbers, so it is light paper.

Select the warning paragraph. All three properties should apply with no strike-through. If the background is still the paper and not §#fef2f2§, the selector missed or a later rule won. If the text is red but the border is missing, §border-left§ was dropped. A usual cause is a missing style or a missing semicolon on the previous line. Change a color to something loud for one reload, then put the lab color back. That separates a cache from a real match.

Zoom the page. A hex does not change when you zoom. If contrast fails when large, the fault is the hue, not the unit. Also try the browser default with the stylesheet blocked. The gap between that default and the paper tells you the §body§ rule really loaded.

## What this is not

A color is not a variable you can read U back out of. You cannot turn a §color§ value into the resistance R. You cannot branch the style on whether U is over a limit. The condition belongs in the HTML, or in a later program that writes a different class. CSS paints the class the document already has.

Color is also not decoration you may leave until the end. Weak contrast hides a reading of 5 V as effectively as a missing paragraph. A named color is not a specification. Opacity is not a background color. And §background§ is not the same spelling as §background-color§, even when both look like the same paper today. Pick the form that touches only the layer you mean to change.
`,
  },
  laatikko: {
    fi: `## Mitä tämä on

Jokainen elementti on laatikko. Sisältö on teksti tai lapsielementit, esimerkiksi lause U = 5 V. Sen ympärillä on *täyte* (§padding§), sitten *reunus* (§border§) ja uloimpana *marginaali* (§margin§). Täyte on laatikon sisäilmaa ja saa taustavärin. Marginaali on ulkopuolista väliä eikä saa tämän elementin taustaa. Reunus on viiva niiden välissä. Tämä ei ole C++-tietue, jonka kentät sinä summaat käsin. Selain laskee ulkomitan laatikkomallin mukaan.

Oletus on §content-box§. Silloin §width§ on vain sisältö, ja täyte sekä reunus tulevat ekstraana sen ulkopuolelle. §box-sizing: border-box§ tarkoittaa, että ilmoittamasi leveys sisältää sisällön, täytteen ja reunuksen. Sisältöalue pienenee, jotta kokonaismitta pysyy. Vertaus: §content-box§ on puskuri, jonka koko on pelkkä hyötykuorma ja otsakkeet varaavat lisää. §border-box§ on puskuri, jonka ilmoitettu koko jo sisältää otsakkeet. Laboratoriosivulla §border-box§ on yleensä se, minkä aiot, kun sanot "tämä kortti on 20 rem leveä".

Tausta maalataan sisältöön ja täytteeseen, ei marginaaliin. Marginaalin läpi näkyy se, mikä on takana, usein rungon paperi. Reunus tarvitsee kolme osaa: leveyden, tyylin ja värin. §border: 1px solid #d6d3d1§ antaa kaikki. Pelkkä väri ei riitä. Ääriviiva (§outline§) piirtyy reunuksen ulkopuolelle eikä vie tilaa asettelussa. Siksi fokusrengas ei työnnä naapureita, kun taas reunus työntää.

## Näyte rivi riviltä

Näyte antaa osiolle täytettä, ohuen reunuksen ja ala-marginaalin. Se ei aseta leveyttä eikä §box-sizing§-arvoa. Leveys jää sisällön mukaan, mikä lohkolla tarkoittaa käytettävissä olevaa leveyttä.

§section {
  padding: 1rem;
  border: 1px solid #d6d3d1;
  margin-bottom: 1rem;
}§

§padding: 1rem§ on yhden arvon lyhennys. Sama täyte menee kaikille neljälle sivulle: ylös, oikealle, alas ja vasemmalle. §1rem§ on juuren fonttikoko, ei tämän osion oma fonttikoko. Sisältö, esimerkiksi kappale jossa U = 5 V, siirtyy irti reunuksesta tuon verran. Tausta peittää tämän täytteen.

§border: 1px solid #d6d3d1§ asettaa yhden pikselin yhtenäisen viivan kaikille sivuille. Väri on vaalea kivi, tummaa mustetta §#1c1917§ hiljaisempi. Ilman sanaa §solid§ viivaa ei ole, vaikka leveys ja väri olisivat paikallaan. §margin-bottom: 1rem§ työntää seuraavaa sisältöä alaspäin. Se ei maalaa mitään. Jos kahdella peräkkäisellä osiolla on alareunan marginaali ja seuraavalla yläreunan marginaali, pystymarginaalit eivät aina summaudu. Siitä lisää virhelistassa.

## Säännöt, jotka menevät helposti väärin

- Lyhennyksen arvot luetaan myötäpäivään. Yksi arvo koskee kaikkia sivuja. Kaksi arvoa ovat pysty ja vaaka, eivät vasen ja oikea. Kolme arvoa ovat ylä, vaaka ja ala. Neljä arvoa ovat ylä, oikea, ala, vasen. §padding: 1rem 2rem§ tekee ylhäältä ja alhaalta §1rem§ ja sivuilta §2rem§.
- §content-box§ lisää täytteen ja reunuksen leveyden päälle. Kortti, jonka §width§ on §20rem§, täyte §1rem§ molemmin puolin ja reunus §1px§, on yhteensä noin §22rem§ plus kaksi pikseliä. §border-box§ pitää ulkoleveyden §20rem§:ssä ja kutistaa sisältöä.
- Pystymarginaalit romahtavat vierekkäisten kappaleiden välissä. Kahdesta marginaalista jää suurempi, ei summa. Kaksi §1rem§-marginaalia tekevät §1rem§ raon, eivät §2rem§. Vaakamarginaalit eivät romahda. Vasemman ja oikean marginaali pysyvät molemmat.
- Ensimmäisen lapsen ylämarginaali voi romahtaa vanhemman kanssa, jos välissä ei ole täytettä eikä reunusta. Näytteen §padding§ ja §border§ katkaisevat sen romahduksen osiolla.
- Tausta ei täytä marginaalia. Jos luulet marginaalin olevan "sisäistä tilaa", joka näyttää kortin värin, olet kirjoittanut väärän ominaisuuden. Se tila on §padding§.
- Reunus ilman tyyliä on nolla viivaa. §border-color§ yksin ei pelasta, jos tyyli on §none§.
- Ääriviiva ei ole reunus. Se ei kasvata laatikon mittaa. Älä käytä sitä korttien välin tekemiseen.

>> Romahdus yllättää, kun kaksi kappaletta näyttävät liian läheisiltä ja lasket 1rem + 1rem. Mittaa rako työkalulla. Näet suuremman, et summaa.

Marginaali ei ole asettelujärjestelmä. Se vain työntää tätä laatikkoa naapureista. Se ei jaa lapsia riviin eikä sarakkeeseen. Leveys prosentteina kuuluu yksikköluukuun. Tässä riittää malli: sisältö, täyte, reunus, marginaali, tässä järjestyksessä sisältä ulos.

## Toinen työstetty esimerkki

Kortti kokoaa yhden mittauksen: otsikon ja lauseen, jossa U ja R näkyvät. Haluat kiinteän ulkoleveyden, jotta täyte ei pullista korttia yli sarakkeen. Siksi §border-box§. Täyte §1rem§ pitää tekstin irti viivasta. Reunus on sama ohut viiva kuin osiolla. Alamarginaali erottaa seuraavan kortin.

§.card {
  box-sizing: border-box;
  width: 20rem;
  padding: 1rem;
  border: 1px solid #d6d3d1;
  margin-bottom: 1rem;
}§

Ilman §border-box§ leveys §20rem§ olisi pelkkä sisältö. Täyte lisäisi kaksi remiä ja reunus kaksi pikseliä, ja kortti olisi leveämpi kuin aioit. Sen kanssa ulkoreuna on §20rem§. Sisällölle jää §20rem§ miinus täyte miinus reunus. Piste luokassa §.card§ on valitsimen piste. HTML:ssä luokka kirjoitetaan ilman pistettä. Luokkaluku kertoo loput. Tässä kortti on vain laatikko lukeman ympärillä, ei olio.

Jos kahdella kortilla on vain §margin-bottom: 1rem§ eikä yläreunan marginaalia, ne eivät romahda keskenään samalla tavalla kuin kaksi vastakkaista marginaalia. Alareunan marginaali on jo rako. Älä "varmuuden vuoksi" lisää molemmille puolille §1rem§ ja oleta kahden remin kuilua. Laske romahdus tai käytä vain yhtä puolta.

## Miten tarkistat sen selaimessa

Kehittäjätyökalujen laatikkomallikaavio on tämän luvun mittari. Valitse osio tai kortti. Kaavio näyttää sisällön, täytteen, reunuksen ja marginaalin kerroksina, usein eri väreillä. Lue pikselit. Täytteen pitää vastata §1rem§ kertaa juuren koko. Jos juuri on 16 CSS-pikseliä, täyte on 16 pikseliä sivua kohti. Reunus on yksi pikseli. Marginaali näkyy uloimmassa kerroksessa eikä kuulu taustavärin alueeseen.

Vie osoitin elementin päälle sivulla. Korostus seuraa usein sisältöä ja täytettä, ja marginaali piirtyy himmeämpänä. Jos korostus ei sisällä väliä, jonka luulit täytteeksi, väli on marginaali. Jos kortin laskettu leveys on selvästi yli §20rem§, §box-sizing§ ei ole §border-box§ tai jokin toinen sääntö ylikirjoitti sen. Yliviivattu §box-sizing§ kertoo häviäjän.

Kokeile poistaa reunus väliaikaisesti ruudusta. Ääriviiva, jos sellainen on fokuksesta, ei siirrä seuraavaa korttia. Reunuksen poistaminen siirtää, koska se vei tilaa. Palauta sääntö tiedostoon. Ruudun tilapäinen muutos katoaa latauksessa. Se on kokeilu, ei tallennus.

## Mitä tämä ei ole

Marginaali ei ole täyte. Täyte on sisällä, saa taustan ja siirtää sisältöä irti reunuksesta. Marginaali on ulkona, on läpinäkyvä tämän laatikon maalin suhteen ja osallistuu romahdukseen pystysuunnassa. Jos vaihdat ne keskenään, kortti joko menettää sisäisen ilman tai saa "sisäisen" välin, joka ei näytä kortin väriä.

Reunus ei ole asettelutyökalu yksinään. Ohut viiva ei jaa mittauksia riviin eikä tasaa sarakkeita. Se vain piirtää ja vie muutaman pikselin. Ääriviiva ei sekään ole asettelu, eikä se edes vie tilaa. Laatikkomalli kertoo yhden elementin mitan. Se ei korvaa myöhempää flex- tai grid-riviä. Älä myöskään tallenna U:ta täytteeseen. Täyte on tilaa, ei lukema.
`,
    en: `## What this is

Every element is a box. The content is the text or the child elements, for example the sentence U = 5 V. Around it sits *padding*, then the *border*, then the *margin* on the outside. Padding is air inside the box and it receives the background. Margin is outside gap and it does not receive this element's background. The border is the line between them. This is not a C++ struct whose fields you add by hand. The browser totals the outer size from the box model.

The default is §content-box§. Then §width§ is only the content, and padding and border are extra outside it. §box-sizing: border-box§ means the width you declare already includes the content, the padding, and the border. The content area shrinks so the outer size stays put. A comparison: §content-box§ is a buffer whose size is the payload, and the headers allocate more. §border-box§ is a buffer whose declared size already includes the headers. On a lab page, §border-box§ is usually what you meant when you said "this card is 20 rem wide".

The background paints the content and the padding, not the margin. Through the margin you see whatever is behind, often the body paper. A border needs three parts: width, style, and color. §border: 1px solid #d6d3d1§ supplies all three. A color alone is not enough. An outline is drawn outside the border and does not take space in the layout. That is why a focus ring does not push neighbors, while a border does.

## The sample, line by line

The sample gives a section padding, a thin border, and a bottom margin. It sets no width and no §box-sizing§. The width stays as the content suggests, which for a block means the available width.

§section {
  padding: 1rem;
  border: 1px solid #d6d3d1;
  margin-bottom: 1rem;
}§

§padding: 1rem§ is the one-value shorthand. The same padding goes to all four sides: top, right, bottom, and left. §1rem§ is the root font size, not the section's own font size. The content, such as a paragraph where U = 5 V, moves in from the border by that amount. The background covers this padding.

§border: 1px solid #d6d3d1§ sets a one-pixel solid line on every side. The color is a light stone, quieter than the dark ink §#1c1917§. Without the word §solid§ there is no line, even if a width and a color are present. §margin-bottom: 1rem§ pushes the following content down. It paints nothing. If two stacked sections carry a bottom margin and a top margin, vertical margins do not always add. The mistake list covers that.

## Rules that are easy to get wrong

- Shorthand values are read clockwise. One value hits every side. Two values are vertical and horizontal, not left and right. Three values are top, horizontal, and bottom. Four values are top, right, bottom, and left. §padding: 1rem 2rem§ makes the top and bottom §1rem§ and the sides §2rem§.
- §content-box§ adds padding and border on top of the width. A card with §width§ §20rem§, §1rem§ of padding on both sides, and a §1px§ border is about §22rem§ plus two pixels overall. §border-box§ keeps the outer width at §20rem§ and shrinks the content.
- Vertical margins collapse between paragraphs. Of the two margins, the larger one remains, not the sum. Two §1rem§ margins make a §1rem§ gap, not §2rem§. Horizontal margins do not collapse. Left and right both stay.
- The first child's top margin can collapse with the parent when no padding and no border sit between them. The sample's §padding§ and §border§ stop that collapse on the section.
- The background does not fill the margin. If you think the margin is "inner space" that shows the card color, you used the wrong property. That space is §padding§.
- A border with no style is no line. §border-color§ alone does not help when the style is §none§.
- An outline is not a border. It does not grow the box. Do not use it to separate cards.

>> Collapse surprises you when two paragraphs look too close and you added 1rem + 1rem. Measure the gap in the tools. You will see the larger one, not the sum.

Margin is not a layout system. It only pushes this box away from its neighbors. It does not place children in a row or a column. Width in percent belongs to the units chapter. Here the model is enough: content, padding, border, margin, from the inside out.

## A second worked example

A card gathers one measurement: a heading and a sentence where U and R are visible. You want a fixed outer width so the padding does not bulge the card past the column. That is why §border-box§ is set. Padding of §1rem§ keeps the text off the line. The border is the same thin line as on the section. The bottom margin separates the next card.

§.card {
  box-sizing: border-box;
  width: 20rem;
  padding: 1rem;
  border: 1px solid #d6d3d1;
  margin-bottom: 1rem;
}§

Without §border-box§, a width of §20rem§ would be only the content. Padding would add two rem and the border two pixels, and the card would be wider than you planned. With it, the outer edge is §20rem§. The content receives §20rem§ minus padding minus border. The dot in §.card§ is the selector dot. In HTML the class is written without a dot. The class chapter finishes that story. Here the card is only a box around a reading, not an object.

If two cards have only §margin-bottom: 1rem§ and no top margin, they do not collapse the way two facing margins do. The bottom margin is already the gap. Do not add §1rem§ on both sides "to be safe" and expect a two-rem gulf. Count the collapse, or set only one side.

## How you check it in the browser

The box-model diagram in developer tools is the meter for this chapter. Select the section or the card. The diagram shows content, padding, border, and margin as layers, often in different colors. Read the pixels. Padding should match §1rem§ times the root size. If the root is 16 CSS pixels, padding is 16 pixels a side. The border is one pixel. Margin shows in the outer layer and is not part of the background-colored region.

Hover the element on the page. The highlight often follows content plus padding, with the margin drawn fainter. If the highlight does not include a gap you thought was padding, the gap is margin. If the card's computed width is clearly over §20rem§, §box-sizing§ is not §border-box§ or another rule overrode it. A struck-through §box-sizing§ shows the loser.

Try disabling the border for a moment in the pane. An outline, if focus added one, will not move the next card. Removing the border will move it, because the border took space. Put the rule back in the file. A temporary edit in the pane dies on reload. It is an experiment, not a save.

## What this is not

Margin is not padding. Padding is inside, receives the background, and moves content off the border. Margin is outside, is transparent as far as this box's paint goes, and joins vertical collapse. Swap them and the card either loses its inner air or gains an "inner" gap that does not show the card color.

A border is not a layout tool by itself. A thin line does not put measurements in a row and does not align columns. It only draws and occupies a few pixels. An outline is not layout either, and it does not even take space. The box model tells you the size of one element. It does not replace a later flex or grid row. Do not store U in the padding either. Padding is space, not a reading.
`,
  },
  yksikot: {
    fi: `## Mitä tämä on

CSS-yksikkö kertoo, mihin mitta vertautuu. Se ei ole C++:n §sizeof§ eikä pelkkä kokonaisluku pikseleitä. §px§ on CSS-pikseli. §rem§ on juurielementin fonttikoko, käytännössä §html§. §em§ on kyseisen elementin oma fonttikoko, ja se kasautuu. §%§ on prosentti jostakin viitteestä, joka riippuu ominaisuudesta. §vw§ on sadasosa näkymän leveydestä ja §vh§ sadasosa näkymän korkeudesta. §ch§ on suunnilleen merkin 0 leveys, kätevä numerosarakkeelle, jossa U:n lukema tasataan. §fr§ ei kuulu tähän lukuun. Se kuuluu ruudukkoon.

Juuren koko on yleensä 16 CSS-pikseliä, mutta käyttäjä saa zoomata tai valita suuremman oletuksen. Siksi §2rem§ ei ole ikuisesti 32 pikseliä. Se on kaksi kertaa se koko, jonka lukija pyysi. §html { font-size: 100%; }§ tarkoittaa sataa prosenttia käyttäjän oletuksesta, ei kikkaa, joka lukitsee 16:een. Prosentin käsite on [[prosentti|percent]]. Leveyden prosentti on prosentti vanhemman leveydestä. Korkeuden prosentti toimii vain, jos vanhemmalla on eksplisiittinen korkeus. Automaattinen korkeus ei anna lapselle prosenttipohjaa.

Suosi §rem§-yksikköä fontissa ja välistyksessä, jotta zoomaus kasvattaa myös korttien ilman. §px§-välistys pysyy paikallaan, kun teksti kasvaa, ja lukema voi pursuta ulos. §em§ fonttikoossa kasautuu: vanhempi §1.2em§ ja lapsi §1.2em§ on 1.44 kertaa isovanhempi. §rem§ ei kasaudu, koska se katsoo aina juurta. Se on yleensä se, minkä haluat laboratoriosivulle.

## Näyte rivi riviltä

Näyte lukitsee juuren käyttäjän oletukseen, kasvattaa otsikon kahteen remiin ja antaa sarakkeelle puolet vanhemman leveydestä.

§html { font-size: 100%; }
h1 { font-size: 2rem; }
.column { width: 50%; }§

Ensimmäinen sääntö ei aseta pikseliä. §100%§ juuressa tarkoittaa: älä taistele lukijan oletusta vastaan. Jos oletus on 16 CSS-pikseliä, §1rem§ on 16. Jos lukija on valinnut 20, §1rem§ on 20. Kappale, jota et ole erikseen skaalannut, jää tähän kokoon. Jännitelause U = 5 V skaalautuu mukana, mikä on tarkoitus.

§h1 { font-size: 2rem; }§ on kaksi kertaa juuri, ei kaksi kertaa kappale, jos kappale olisi eri kokoinen. Otsikko ei kasaa kerrointa vanhemmasta §em§-ketjusta. §.column { width: 50%; }§ on puolet vanhemman sisältöleveydestä. Se ei ole puolet näytöstä, ellei vanhempi itse ole koko näyttö. Piste kuuluu vain CSS-valitsimeen. HTML-luokka on §column§ ilman pistettä.

## Säännöt, jotka menevät helposti väärin

- Älä kirjoita väliä luvun ja yksikön väliin. §1.125 rem§ on virhe. §0§ saa olla ilman yksikköä. §0px§ ja §0rem§ ovat sallittuja mutta turhia.
- §em§ kasautuu sisäkkäisessä fonttikoossa. Kortti, jonka fontti on §1.1em§, ja sen sisäinen varoitus §1.1em§, ei ole "vähän isompi juurta". Laske tulo. Välistys ominaisuudessa §em§ käyttää elementin fonttikokoa, ei juurta.
- Leveyden §%§ on vanhemman leveydestä. Korkeuden §%§ on vanhemman korkeudesta vain, kun vanhemman korkeus on annettu. §height: 50%§ lapsella, jonka vanhempi on pelkkää sisältöä ilman korkeutta, laskee usein nollaan tai jää käyttämättä.
- §100vw§ on näkymän leveys, ei vanhemman leveys. Vierityspalkki voi tehdä siitä sivun, joka on hiukan leveämpi kuin näkyvä alue. Älä käytä §100vw§ kortin leveytenä, jos tarkoitit "täytä sarake".
- §vh§ seuraa näkymän korkeutta. Mobiiliselaimen osoiterivi voi muuttaa käytettyä korkeutta. Tällä kurssilla et rakenna koko näytön sankariosiota. Pidä §vh§ poissa mittauskortista.
- §ch§ mittaa karkeasti numeromerkkejä, ei tarkkaa merkkimäärää joka fontissa. Siitä on apua, kun haluat kentän, johon U:n lukema mahtuu. Se ei ole taulukkosarake.
- §fr§ ei ole prosentti eikä §rem§. Jos kirjoitat sen tähän tyylitiedostoon ilman ruudukkoa, määrittely ohitetaan.

>> Juuren §font-size: 100%§ on kohteliaisuus lukijaa kohtaan. Älä "korjaa" sitä arvoon §16px§, koska silloin käyttäjän suurempi oletus häviää.

CSS-pikseli ei ole aina yksi laitteen kuvapiste. Tiheällä näytöllä monta fyysistä pistettä värittää yhden CSS-pikselin. Kirjoitat silti §1px§ reunukseen, kun haluat ohuen viivan CSS-mitassa. Älä kerro lukuja laitesuhteella tyylitiedostossa. Selain hoitaa piirron. Yksi lyhyt muistutus riittää: §px§ on CSS-pikseli, ei lupaus yhdestä diodista lasilla.

## Toinen työstetty esimerkki

Leveä näyttö venyttäisi mittauslauseen koko ikkunaan, jos sivu olisi sataprosenttinen ilman kattoa. Pääalue saa enimmäisleveyden §40rem§ ja automaattiset sivumarginaalit, jotka keskittävät sen. Sarake alueen sisällä on §50%§, siis puolet pääalueesta, ei puolet monitorista.

§main {
  max-width: 40rem;
  margin-left: auto;
  margin-right: auto;
}
.column {
  width: 50%;
}§

§max-width§ ei ole sama kuin §width§. Alue saa olla kapeampi pienessä ikkunassa ja pysähtyy 40 remiin, kun ikkuna kasvaa. §auto§ marginaali vasemmalla ja oikealla jakaa ylijäävän vaakasuunnan tasan, kun leveys on rajoitettu. Pystymarginaali ei keskity samalla kikalla. §40rem§ seuraa juurta, joten zoomaus leventää kattoa yhdessä tekstin kanssa. Prosenttisarake seuraa pääaluetta. Jos pääalue on 40 remiä, sarake on noin 20 remiä, miinus täyte, jos täyte on §content-box§-maailmassa ekstraa.

Laita kappaleeseen U = 5 V ja R. Rivin pituus pysyy luettavana. Ilman kattoa sama kappale olisi yksi pitkä silmälinja. Ilman prosenttia sarake olisi oman sisältönsä levyinen eikä puolet korttirivistä. Molempia rajoja tarvitaan. Yksikkö valitsee viitteen: rem viittaa juureen, prosentti vanhempaan.

## Miten tarkistat sen selaimessa

Tarkastele otsikkoa. Laskettu §font-size§ on pikseleinä. Jos juuri on 16 ja sääntö on §2rem§, näet 32. Vaihda selaimen oletusfonttia tai zoomaa. Luvun pitää muuttua. Jos se pysyy 32:ssa zoomauksesta huolimatta, osutit ehkä §px§-sääntöön tai välimuistiin. Laskettu tyyli kertoo käytetyn yksikön tuloksen, ei sitä, että lähde pitäisi kirjoittaa uudelleen pikseleinä.

Tarkastele saraketta. Laskettu leveys on puolet vanhemman sisältöleveydestä. Muuta ikkunan leveyttä. Kun pääalue on alle 40 remiä, sarake kutistuu sen mukana. Kun ikkuna on hyvin leveä, pääalue pysähtyy ja sarake pysähtyy puoleen siitä, ei puoleen ikkunasta. Jos korkeusprosentti näyttää nollaa, katso vanhemman laskettua korkeutta. Todennäköisesti se on §auto§.

Kokeile väliaikaisesti §font-size: 1.2em§ sisäkkäin kahdessa elementissä ja lue molemmat lasketut pikselit. Näet tulon, et kahta erillistä lisäystä juureen. Palauta §rem§. Työkalu on laskin, joka estää arvailun. Sama pätee täytteeseen: §1rem§ täyte muuttuu, kun juuri muuttuu, ja §8px§ täyte ei.

## Mitä tämä ei ole

Yksikkö ei ole tyyppi siinä mielessä kuin §double§ on tyyppi. Et muunna §rem§ arvoon §px§ käsin lähdekoodissa, jotta "saisi tarkkaa". Selain muuntaa maalatessa. Lähde saa jäädä siihen viitteeseen, joka käyttäytyy oikein zoomatessa. Pikseli lähteessä on oikea valinta ohuelle reunukselle, ei leipätekstille.

Prosentti ei ole aina sama prosentti. Leveys, korkeus ja fonttikoko käyttävät eri viitteitä. §50%§ leveys ei ole §50%§ fontti. §vw§ ei ole vanhemman prosentti. Ja CSS-pikseli ei ole laitepikseli. Älä rakenna kaavaa, joka jakaa näytön diodit tyylitiedostossa. Kirjoita mitta, lataa sivu ja lue laskettu arvo.
`,
    en: `## What this is

A CSS unit says what a measure is compared with. It is not C++ §sizeof§ and it is not a bare integer of pixels. §px§ is a CSS pixel. §rem§ is the root element's font size, in practice §html§. §em§ is the element's own font size, and it compounds. §%§ is a percent of some reference that depends on the property. §vw§ is one hundredth of the viewport width and §vh§ is one hundredth of the viewport height. §ch§ is about the width of the digit 0, handy for a column of digits where a reading of U should line up. §fr§ is not this lesson. It belongs to grid.

The root size is usually 16 CSS pixels, but the user may zoom or choose a larger default. That is why §2rem§ is not forever 32 pixels. It is twice the size the reader asked for. §html { font-size: 100%; }§ means one hundred percent of the user default, not a trick that locks the page at 16. The idea of a percent is [[prosentti|percent]]. A percent width is a percent of the parent's width. A percent height works only when the parent has an explicit height. An automatic height gives the child no percent base.

Prefer §rem§ for font and spacing so that zoom grows the air in the cards too. §px§ spacing stays put while text grows, and a reading can spill out. §em§ on font size compounds: a parent at §1.2em§ and a child at §1.2em§ is 1.44 times the grandparent. §rem§ does not compound, because it always looks at the root. That is usually what you want on a lab page.

## The sample, line by line

The sample keeps the root at the user default, grows the heading to two rem, and gives a column half of its parent's width.

§html { font-size: 100%; }
h1 { font-size: 2rem; }
.column { width: 50%; }§

The first rule sets no pixel. §100%§ on the root means: do not fight the reader's default. If that default is 16 CSS pixels, §1rem§ is 16. If the reader chose 20, §1rem§ is 20. A paragraph you did not scale stays at that size. A voltage sentence U = 5 V scales with it, which is the point.

§h1 { font-size: 2rem; }§ is twice the root, not twice the paragraph, if the paragraph were some other size. The heading does not compound a factor through a parent §em§ chain. §.column { width: 50%; }§ is half the parent's content width. It is not half the screen unless the parent itself is the screen. The dot belongs only in the CSS selector. The HTML class is §column§ without a dot.

## Rules that are easy to get wrong

- Do not put a space between the number and the unit. §1.125 rem§ is invalid. §0§ may omit the unit. §0px§ and §0rem§ are legal but useless.
- §em§ compounds when font sizes nest. A card whose font is §1.1em§ and a warning inside it at §1.1em§ is not "a bit above the root". Multiply. Spacing in §em§ uses the element's font size, not the root.
- A §%§ width is of the parent's width. A §%§ height is of the parent's height only when that height was set. §height: 50%§ on a child whose parent is only as tall as its content often computes to nothing useful.
- §100vw§ is the viewport width, not the parent width. A scrollbar can make it a page that is slightly wider than the visible area. Do not use §100vw§ as a card width when you meant "fill the column".
- §vh§ follows the viewport height. A mobile browser chrome can change the used height. In this course you are not building a full-screen hero. Keep §vh§ off the measurement card.
- §ch§ roughly counts digit glyphs, not an exact character count in every font. It helps when you want a field that can hold a reading of U. It is not a table column.
- §fr§ is not a percent and not a §rem§. If you write it in this stylesheet without a grid, the declaration is ignored.

>> §font-size: 100%§ on the root is courtesy to the reader. Do not "fix" it to §16px§, because then a larger user default loses.

A CSS pixel is not always one device pixel. On a dense screen several physical pixels color one CSS pixel. You still write §1px§ on a border when you want a thin line in CSS measure. Do not multiply by a device ratio in the stylesheet. The browser handles the paint. One short reminder is enough: §px§ is a CSS pixel, not a promise of one diode on the glass.

## A second worked example

A wide monitor would stretch a measurement sentence across the window if the page were a full-bleed percent with no cap. The main region gets a maximum width of §40rem§ and automatic side margins, which center it. A column inside that region is §50%§, so half of the main region, not half of the monitor.

§main {
  max-width: 40rem;
  margin-left: auto;
  margin-right: auto;
}
.column {
  width: 50%;
}§

§max-width§ is not the same as §width§. The region may be narrower in a small window and stops at 40 rem when the window grows. §auto§ on the left and right margins shares the leftover horizontal space once the width is limited. A vertical margin does not center with the same trick. §40rem§ follows the root, so zoom widens the cap together with the text. The percent column follows the main region. If the main region is 40 rem, the column is about 20 rem, minus padding if padding is extra under §content-box§.

Put U = 5 V and R in a paragraph. The line length stays readable. Without the cap the same paragraph is one long eye-line. Without the percent the column is as wide as its own content and not half of a card row. You need both limits. The unit chooses the reference: rem points at the root, percent points at the parent.

## How you check it in the browser

Inspect the heading. The computed §font-size§ is in pixels. If the root is 16 and the rule is §2rem§, you see 32. Change the browser default font or zoom. The number should move. If it stays at 32 despite zoom, you may be hitting a §px§ rule or a cache. Computed style tells you the used result of the unit, not that the source should be rewritten in pixels.

Inspect the column. The computed width is half the parent's content width. Resize the window. While the main region is under 40 rem, the column shrinks with it. When the window is very wide, the main region stops and the column stops at half of that, not at half of the window. If a percent height looks like zero, read the parent's computed height. It is probably §auto§.

Try §font-size: 1.2em§ nested on two elements for a moment and read both computed pixel sizes. You will see a product, not two separate bumps above the root. Put §rem§ back. The tool is a calculator that stops you guessing. The same check works for padding: a §1rem§ padding changes when the root changes, and an §8px§ padding does not.

## What this is not

A unit is not a type in the sense that §double§ is a type. You do not convert §rem§ to §px§ by hand in the source so that it will be "exact". The browser converts when it paints. The source should keep the reference that behaves under zoom. A pixel in the source is the right choice for a hairline border, not for body text.

A percent is not always the same percent. Width, height, and font size use different references. A §50%§ width is not a §50%§ font. §vw§ is not a percent of the parent. And a CSS pixel is not a device pixel. Do not build a formula that divides the screen's diodes in the stylesheet. Write the measure, load the page, and read the computed value.
`,
  },
  valinta: {
    fi: `## Mitä tämä on

Kaskadi on tapa, jolla selain valitsee yhden arvon, kun monta sääntöä koskee samaa elementtiä. Se ei ole C++:n ylikuormituksen ratkaisin. Ylikuormitus vertaa argumenttityyppejä ja muunnoksia. CSS vertaa sitä, mistä sääntö tulee, onko se merkitty tärkeäksi, kuinka täsmällinen valitsin on, ja lopuksi lähdejärjestystä. Mikään näistä ei tiedä, onko U yhtä suuri kuin 5 V. Dokumentti on jo valinnut elementit. Kaskadi valitsee vain esityksen.

Käytännön järjestys on tämä. Ensin alkuperä. Selain tuo käyttäjäagentin oletukset, esimerkiksi siniset linkit. Tekijä olet sinä ja tiedostosi §styles.css§. Käyttäjällä voi olla oma tyylitiedosto, harvinainen tällä penkillä. Tekijän tavallinen sääntö voittaa agentin oletuksen. Sitten tärkeys: tavallinen määrittely vastaan §!important§. Sitten spesifisyys eli täsmällisyys niiden sääntöjen joukossa, jotka ovat yhä ehdolla. Tasapelin voittaa myöhempi sääntö tiedostossa.

Laskentamalli tällä kurssilla: elementti tai näennäiselementti painaa 1, luokka, attribuutti tai näennäisluokka painaa 10, §id§ painaa 100. Rivinsisäinen tyyli painaa enemmän kuin §id§. Vertaa lokeroita §id§-lokerosta alaspäin. Älä oleteta, että yksitoista luokkaa muuttuu yhdeksi §id§:ksi. Oikea algoritmi vertaa kolmea laskuria järjestyksessä, ei yhtä kymmenkantaista summaa. Et kuitenkaan kirjoita sellaista kasaa. Yksi luokka voittaa yhden elementin. Sitä tarvitset.

## Näyte rivi riviltä

Näyte asettaa kaikille kappaleille tumman musteen ja antaa muistiinpanolle ruosteen värin. Toinen sääntö on täsmällisempi, joten se voittaa niissä kappaleissa, joilla on luokka.

§p { color: #1c1917; }
p.note { color: #9a3412; }§

Ensimmäinen valitsin on pelkkä elementti, paino 1. Jokainen kappale, myös muistiinpano, täsmää siihen. §color: #1c1917§ olisi muistiinpanonkin väri, jos toista sääntöä ei olisi. Toinen valitsin on elementti plus luokka, paino 1 + 10. Se täsmää vain kappaleeseen, jonka HTML-luokka sisältää §note§. HTML:ssä ei ole pistettä. Piste on vain CSS:ssä.

Koska 11 voittaa 1:n, muistiinpanon väri on §#9a3412§, vaikka elementtisääntö olisi tiedostossa myöhemmin. Järjestys ratkaisee vasta tasapelin. Tässä ei ole tasapeliä. Muut kappaleet eivät täsmää §p.note§-valitsimeen, joten ne jäävät väriin §#1c1917§. Lause U = 5 V tavallisessa kappaleessa pysyy lähes mustana. Muistiinpano vastuksesta R saa ruosteen.

## Säännöt, jotka menevät helposti väärin

- Viimeinen rivi ei aina voita. Myöhempi §p§ ei päihitä aiempaa §p.note§-sääntöä. Täsmällisyys tulee ennen järjestystä.
- §id§-valitsin on painava ja hankala ohittaa. Älä käytä §id§:tä toistuvaan tyyliin. §id§ on ainutkertainen, ja se kuuluu fragmentille tai lomakkeen nimelle, ei jokaiselle kortille.
- Rivinsisäinen §style§ HTML:ssä päihittää tavallisen tyylitiedoston. Älä piilota laboratorioväriä attribuuttiin. Se on näkymätön tiedostossa, jota luokkasi lukee.
- Periytyminen ei ole kaskadin tasapeli. Lapsi perii §color§-arvon ja fontin, jos sille itselleen ei löydy määrittelyä. Lapsi ei peri §margin§- eikä §padding§-arvoa. Vanhemman täyte ei kopioidu lapseen.
- Jos sekä peritty väri että suora sääntö ovat ehdolla, suora sääntö voittaa perinnön, myös kevyellä elementtivalitsimella. Perintö on heikko lähde.
- §!important§ nostaa määrittelyn tärkeäksi. Kirjasto voi pakottaa värin sillä. Ohitat sen vain toisella tärkeällä määrittelyllä, joka on yhä kyllin täsmällinen ja riittävän myöhään. Se on ansa. Tällä kurssilla älä kirjoita §!important§.
- Kahden yhtä täsmällisen säännön tasapelin voittaa myöhempi. Kahden eri tiedoston järjestys on se järjestys, jossa ne linkitettiin. Myöhempi tiedosto voittaa tasapelin.

>> Jos kehitystyökalu näyttää yliviivauksen, älä lisää §!important§ "korjataksesi". Lue, mikä valitsin voitti, ja kirjoita tarkoitettu täsmällisyys.

Luokka, jonka nimi on ulkonäkö, kuten punainen laatikko, häviää sisällölle myös kaskadissa: joudut ylikirjoittamaan sen heti, kun varoitus ei olekaan punainen. Nimeä tarkoitus. Täsmällisyys pysyy pienenä, kun et kasa §id§-tunnisteita.

## Toinen työstetty esimerkki

Runko asettaa musteen, jonka lähes kaikki teksti perii. Luokka §note§ vaihtaa vain muistiinpanon. Sama luokka toistetaan tiedoston myöhemmässä kohdassa yhtä täsmällisenä, ja myöhempi väri voittaa.

§body { color: #1c1917; }
.note { color: #9a3412; }
.note { color: #7f1d1d; }§

Tavallinen kappale ei täsmää §.note§-valitsimeen. Se perii rungon värin §#1c1917§. Periytyminen hoitaa työn, jota ensimmäinen luku teki toistamalla värin jokaiseen elementtiin. Muistiinpano täsmää molempiin §.note§-sääntöihin. Molemmat ovat yhden luokan painolla 10. Tasapeli, joten myöhempi §#7f1d1d§ voittaa. Aiempi ruoste yliviivataan työkalussa. Tämä on tahallinen demonstraatio, ei tyyli, jonka haluat jättää tiedostoon. Tuotannossa jäisi yksi §.note§.

Jos lisäät perään §p { color: #1c1917; }§, muistiinpano pysyy tummanpunaisena. Elementin paino 1 häviää luokan painolle 10, vaikka elementtisääntö on viimeisenä. Jos muistiinpano on §p§ ja sillä on luokka, §p.note§ olisi paino 11 ja voittaisi pelkän §.note§-säännön. Sitä tarvitaan harvoin. Pelkkä luokka riittää, kun et tyylittele §id§:llä.

## Miten tarkistat sen selaimessa

Valitse muistiinpano ja avaa tyyliruutu. Hävinneet määrittelyt ovat yliviivattuja. Voittaja on ilman viivaa, ja ruutu näyttää valitsimen sekä tiedoston. Lue paino ennen kuin siirrät rivejä. Jos §p.note§ on voimassa ja §p§ on yliviivattu, kaskadi toimii niin kuin laskit. Jos kumpikaan ei näy, luokka puuttuu HTML:stä tai tiedosto ei latautunut.

Laskettu väri on se, joka maalataan. Se voi tulla perinnästä. Ruutu sanoo usein, että arvo on peritty rungosta. Se ei ole sama asia kuin yliviivattu sääntö. Peritty arvo on voimassa, koska suoraa määrittelyä ei ollut. Yliviivattu arvo oli ehdolla ja hävisi.

Kokeile vaihtaa kahden §.note§-säännön paikkaa ja lataa uudelleen. Voittajan pitää vaihtua, koska täsmällisyys on sama. Kokeile sitten lisätä elementtisääntö loppuun. Voittajan ei pidä vaihtua. Jos §!important§ ilmestyy kirjastosta, ruutu näyttää sen. Älä kopioi tapaa omaan tiedostoosi. Kirjoita mieluummin yksi dokumentoitu poikkeus kuin uusi tapa.

## Mitä tämä ei ole

Kaskadi ei ole "viimeinen rivi voittaa aina". Myöhempi heikko valitsin häviää aiemmalle vahvalle. Se ei ole myöskään funktioiden ylikuormitus. Ei ole muunnosta §int§-arvosta §double§-arvoon eikä parasta osumaa parametrien perusteella. Valitsimen paino on kiinteä lasku sen kirjoitusasusta. Elementin sisältö, esimerkiksi resistanssi R, ei muuta painoa.

§!important§ ei ole kommentti, joka tarkoittaa "olen varma". Se on kytkin, joka siirtää määrittelyn toiseen tärkeysluokkaan ja tekee seuraavasta ohituksesta vaikeamman. Periytyminen ei kopioi laatikkoa. Väri ja fontti kulkevat lapsille. Marginaali, täyte, reunus ja tausta eivät. Jos lapsi tarvitsee täytteen, kirjoita se lapselle. Älä oleta, että vanhemman laatikko periytyi.
`,
    en: `## What this is

The cascade is how the browser picks one value when several rules touch the same element. It is not a C++ overload resolver. Overload resolution compares argument types and conversions. CSS compares where a rule came from, whether it was marked important, how specific the selector is, and finally source order. None of that knows whether U equals 5 V. The document already chose the elements. The cascade only chooses the presentation.

The practical order is this. Origin comes first. The browser ships user-agent defaults, such as blue links. The author is you and the file §styles.css§. A user may have a personal stylesheet, which is rare on this bench. A normal author rule beats an agent default. Then importance: a normal declaration versus §!important§. Then specificity among the rules that are still in the running. A tie is broken by the later rule in the file.

The counting model in this course: an element or pseudo-element weighs 1, a class, attribute, or pseudo-class weighs 10, and an §id§ weighs 100. An inline style weighs more than an §id§. Compare the slots from the §id§ slot downward. Do not expect eleven classes to become one §id§. The real algorithm compares three counters in order, not one base-ten sum. You will not write such a pile anyway. One class beats one element. That is the case you need.

## The sample, line by line

The sample sets dark ink on every paragraph and gives a note a rust color. The second rule is more specific, so it wins on the paragraphs that carry the class.

§p { color: #1c1917; }
p.note { color: #9a3412; }§

The first selector is only an element, weight 1. Every paragraph, including a note, matches it. §color: #1c1917§ would be the note's color too if the second rule were absent. The second selector is an element plus a class, weight 1 + 10. It matches only a paragraph whose HTML class list contains §note§. There is no dot in the HTML. The dot is only in CSS.

Because 11 beats 1, the note's color is §#9a3412§ even if the element rule appears later in the file. Order breaks ties only. This is not a tie. Other paragraphs do not match §p.note§, so they stay §#1c1917§. A sentence U = 5 V in an ordinary paragraph stays near-black. A note about the resistance R takes the rust.

## Rules that are easy to get wrong

- The last line does not always win. A later §p§ does not beat an earlier §p.note§. Specificity comes before order.
- An §id§ selector is heavy and hard to override. Do not use an §id§ for a repeated look. An §id§ is unique. It belongs to a fragment or a label's target, not to every card.
- An inline §style§ in the HTML beats a normal stylesheet. Do not hide a lab color in an attribute. It is invisible in the file your class reads.
- Inheritance is not a cascade tie. A child inherits §color§ and font properties when it has no declaration of its own. A child does not inherit §margin§ or §padding§. The parent's padding is not copied onto the child.
- When both an inherited color and a direct rule apply, the direct rule beats inheritance, even with a light element selector. Inheritance is a weak source.
- §!important§ marks a declaration important. A library may force a color with it. You override that only with another important declaration that is still specific enough and late enough. That is a trap. In this course, do not write §!important§.
- Of two rules with equal specificity, the later one wins. Across two files, the order is the order they were linked. The later file wins a tie.

>> If developer tools show a strike-through, do not add §!important§ to "fix" it. Read which selector won, and write the specificity you meant.

A class named for a look, such as a red box, loses to the content in the cascade too: you must override it the moment the warning is not red. Name the purpose. Specificity stays small when you do not stack ids.

## A second worked example

The body sets an ink that almost all text inherits. The class §note§ changes only the note. The same class is repeated later in the file at the same specificity, and the later color wins.

§body { color: #1c1917; }
.note { color: #9a3412; }
.note { color: #7f1d1d; }§

An ordinary paragraph does not match §.note§. It inherits the body color §#1c1917§. Inheritance does the job the first chapter did by repeating the color on every element. The note matches both §.note§ rules. Both weigh 10, one class. It is a tie, so the later §#7f1d1d§ wins. The earlier rust is struck through in the tools. This is a deliberate demonstration, not a style you should leave in the file. In real work one §.note§ would remain.

If you append §p { color: #1c1917; }§, the note stays dark red. An element weight of 1 loses to a class weight of 10, even when the element rule is last. If the note is a §p§ with the class, §p.note§ would weigh 11 and would beat a bare §.note§. You rarely need that. A bare class is enough when you are not styling with an §id§.

## How you check it in the browser

Select the note and open the styles pane. Losing declarations are struck through. The winner has no line through it, and the pane shows the selector and the file. Read the weight before you move lines around. If §p.note§ applies and §p§ is struck through, the cascade did what you counted. If neither appears, the class is missing in the HTML or the file did not load.

The computed color is the one that will be painted. It may come from inheritance. The pane often says the value is inherited from the body. That is not the same thing as a struck-through rule. An inherited value applies because there was no direct declaration. A struck-through value was a candidate and lost.

Try swapping the two §.note§ rules and reload. The winner should switch, because specificity is equal. Then try adding an element rule at the end. The winner should not switch. If §!important§ shows up from a library, the pane will say so. Do not copy the habit into your file. Prefer one documented exception over a new habit.

## What this is not

The cascade is not "the last line always wins". A later weak selector loses to an earlier strong one. It is also not function overloading. There is no conversion from §int§ to §double§ and no best match on parameters. The weight of a selector is a fixed count of how it is spelled. The element's content, for example the resistance R, does not change the weight.

§!important§ is not a comment that means "I am sure". It is a switch that moves a declaration into another importance class and makes the next override harder. Inheritance does not copy the box. Color and font travel to children. Margin, padding, border, and background do not. If a child needs padding, write it on the child. Do not assume the parent's box was inherited.
`,
  },
  luokka: {
    fi: `## Mitä tämä on

HTML-attribuutti §class§ on nimilappu elementissä. CSS-luokka on valitsin, joka etsii sitä lappua. Ne eivät ole C++-luokka. Ei konstruktoria, ei metodeja, ei yksityisiä kenttiä, ei oliota jonka loisit sanalla new. Lapulla voi olla monta elementtiä, ja elementillä voi olla monta lappua. Nimi on tarkoitusta varten, kuten §card§ tai §warning§, ei ulkonäköä varten, kuten punainen laatikko.

Piste on vain CSS:ssä. HTML sanoo §class="card"§. Tyylitiedosto sanoo §.card§. Jos kirjoitat pisteen HTML-attribuuttiin, lappu ei täsmää. Jos unohdat pisteen CSS:ssä, valitsin on elementti nimeltä card, jota dokumentissa ei ole. Usea luokka kirjoitetaan samaan attribuuttiin välilyönnillä: §class="card warning"§. Elementti täsmää sekä §.card§ että §.warning§. Välilyönti CSS-valitsimessa tarkoittaa muuta. §.card h2§ on jälkeläinen: otsikko kortin sisällä. §.card.h2§ ilman väliä on sama elementti, jolla on molemmat luokat. Sekoitus on tavallinen ja kallis.

§id§ on eri työkalu. Se on ainutkertainen sivulla. Sillä tehdään fragmentti, johon osoite voi hypätä, ja sillä yhdistetään nimike kenttään. Sitä ei käytetä toistuvaan korttityyliin. Kaksi mittauskorttia eivät saa samaa §id§-arvoa. Luokka saa toistua. BEM on sivuhuomio: jotkut kirjoittavat nimet muotoon §card__title§ ja §card--warning§, jotta jälkeläisvalitsin ei ylläty. Tämä laboratorio ei vaadi sitä. Lyhyt tarkoituksen nimi riittää.

## Näyte rivi riviltä

Näyte tyylittelee kortin laatikon ja nollaa kortin sisäisen otsikon ylämarginaalin. Ensimmäinen valitsin osuu jokaiseen elementtiin, jolla on luokka card. Toinen osuu otsikkoon, joka on sellaisen elementin jälkeläinen.

§.card {
  padding: 1rem;
  border: 1px solid #d6d3d1;
}
.card h2 { margin-top: 0; }§

§.card§ alkaa pisteellä, koska ollaan tyylitiedostossa. §padding§ ja §border§ ovat samat ideat kuin laatikkoluvussa. Luokka ei muuta laatikkomallia. Se vain nimet, keihin malli osuu. Ilman pistettä sääntö etsisi elementtiä §<card>§, eikä laboratorio-HTML sisällä sellaista. Täyte §1rem§ ja reunus koskevat korttia, eivät automaattisesti jokaista lasta erillisenä laatikkona. Lapsilla on omat laatikkonsa.

§.card h2§ sisältää välilyönnin. Se ei vaadi, että otsikolla itsellään olisi luokka card. Riittää, että jokin esi-isä on kortti. §margin-top: 0§ poistaa otsikon oletusylämarginaalin, joka muuten romahtaisi tai tekisi ylimääräisen raon täytteen sisään. Vain ylämarginaali muuttuu. Koko, väri ja alamarginaali jäävät ennalleen, ellei muuta sääntöä ole. Jos olisit kirjoittanut §.card.h2§ ilman väliä, sääntö etsisi elementtiä, joka on yhtä aikaa luokissa card ja h2. Otsikkoelementti §h2§ ei ole luokka §h2§. Sääntö ei osuisi, ja rako jäisi.

## Säännöt, jotka menevät helposti väärin

- Piste HTML:ssä tai puuttuva piste CSS:ssä on hiljainen huti. Sivu näyttää oletukselta. Tarkista merkkijono merkiltä, älä "suunnilleen samaa nimeä".
- §.card h2§ ja §.card.h2§ ovat eri valitsimia. Väli tarkoittaa jälkeläistä. Ei väliä tarkoittaa samaa elementtiä. Lapsikombinaattori §.card > h2§ on vielä kolmas: vain suora lapsi, ei syvempi jälkeläinen.
- Luokkien järjestys attribuutissa ei merkitse. §class="warning card"§ täsmää samoihin valitsimiin kuin §class="card warning"§. Järjestys tiedostossa ja täsmällisyys merkitsevät, kuten valintaluvussa.
- Älä nimeä luokkaa §red-box§ tai §big-text§. Kun varoitus muuttuu ruosteesta tummanpunaiseksi, nimi valehtelee. §warning§ pysyy totena. §card§ pysyy totena, vaikka reunus vaihtuisi.
- Älä käytä §id="card"§ kahdelle mittaukselle. HTML on silloin virheellinen, ja valitsin §#card§ on niin täsmällinen, että seuraava poikkeus huutaa §!important§.
- Luokka ei rajaa sisältöä. Se ei estä sinua laittamasta väärää lukemaa korttiin. U = 5 V on yhä HTML-tekstiä. Luokka vain maalaa sen.
- BEM-nimi ei ole velvollisuus. Jos otat sen käyttöön yhdessä kohdassa ja jälkeläisvalitsimen toisessa, tiedosto puhuu kahta kieltä. Valitse lyhyt nimi ja pysy siinä.

>> Yksi elementti, monta lappua, on tavallisin tapa jakaa yhteinen laatikko ja poikkeava väri. Älä kopioi koko §.card§-lohkoa uudeksi luokaksi §.warning-card§, ellet todella halua kahta erillistä laatikkoa.

Jälkeläisvalitsin ulottuu kaiken syvyyteen. Kortin sisäinen kortti saisi saman §h2§-säännön. Jos sisäkkäisyys tulee myöhemmin vastaan, kiristä valitsin suoraksi lapseksi. Älä aloita §id§:stä sen pelon vuoksi.

## Toinen työstetty esimerkki

Mittauskortti ja varoituskortti jakavat laatikon. Varoitus lisää musteen ja taustan. HTML mittaukselle on §class="card"§. HTML varoitukselle on §class="card warning"§. Tekstissä mittaus sanoo U = 5 V ja R. Varoitus sanoo sanoin, että U on yli rajan tälle R:lle.

§.card {
  padding: 1rem;
  border: 1px solid #d6d3d1;
}
.warning {
  color: #7f1d1d;
  background-color: #fef2f2;
}§

Elementti, jolla on molemmat luokat, saa täytteen ja reunuksen kortista sekä värit varoituksesta. Elementti, jolla on vain card, ei saa punaisia värejä, koska se ei täsmää §.warning§-valitsimeen. Kumpikaan sääntö ei luo otsikkoa eikä kappaletta. Jos varoituskortissa on §h2§, aiempi §.card h2§ nollaa yhä sen ylämarginaalin, koska esi-isä tai elementti itse on kortti. Jos otsikko on itse korttielementti, se on eri rakenne. Pysy yksinkertaisessa: kortti on säiliö, otsikko on lapsi.

Huomaa, ettei varoitus toista täytettä. Yhteinen osa elää yhdessä paikassa. Kun reunus muuttuu, muutat sen kerran. Tämä on lähin rehellinen vertaus "uudelleenkäyttöön", jonka CSS tarjoaa ilman olioita. Se on yhä vain kaksi valitsinta, ei kantaluokka virtuaalisine metodeineen.

## Miten tarkistat sen selaimessa

Tarkastele elementtiä ja lue HTML-attribuutti ruudusta. Luokkien lista on totuus, johon valitsimet verrataan. Jos listassa lukee §card warning§, molempien sääntöjen pitää näkyä tyyliruudussa. Jos §.warning§ puuttuu, attribuutti puuttuu tai tiedosto ei latautunut. Jos sääntö näkyy yliviivattuna, jokin täsmällisempi tai myöhempi sääntö vei saman ominaisuuden. Älä lisää toista luokkaa sokkona.

Kokeile elements-ruudussa lisätä tai poistaa luokka väliaikaisesti. Varoitusvärien pitää syttyä ja sammua ilman, että täyte katoaa, koska täyte tulee toisesta luokasta. Palauta attribuutti. Sitten kokeile valitsinta §.card.h2§ tiedostossa yhden latauksen ajan ja katso, ettei otsikko muutu. Palauta väli. Ero välilyönnissä on tämän luvun yleisin hiljainen bugi, ja ruutu näyttää sen heti, kun tiedät mitä etsit.

Tarkista myös, ettei kahdella kortilla ole samaa §id§-arvoa. Selain voi silti maalata jotain, mutta fragmentti ja nimike hajoavat. Tyylitiedosto ei ole oikea paikka korjata kaksoistunnistetta täsmällisyydellä.

## Mitä tämä ei ole

CSS-luokka ei ole C++-luokka. Et kirjoita §.card§-tyyppiä, jolla olisi kenttä U ja metodi, joka tulostaisi yksikön V. Et peri C++-mielessä §.warning§-luokkaa kortista. Kaksi lappua samassa elementissä ei ole perintä. Se on kaksi toisistaan riippumatonta täsmäystä. Konstruktoria ei ole, koska elementti on jo HTML:ssä ennen kuin tyyli nähdään.

Luokka ei ole myöskään §id§ eikä elementin nimi. Se ei ole ainutkertainen, se ei korvaa otsikkotasoa, eikä se tee säiliöstä otsikkoa hakukoneelle tai ruudunlukijalle. Jos mittaus tarvitsee otsikon, käytä otsikkoelementtiä. Luokka saa maalata sen. Nimi saa kuvata tarkoituksen. Sen ulkopuolella luokka ei tiedä piiristä mitään.
`,
    en: `## What this is

The HTML attribute §class§ is a label on an element. A CSS class is a selector that looks for that label. Neither one is a C++ class. There is no constructor, no methods, no private fields, and no object you create with new. Many elements may carry one label, and one element may carry many labels. The name is for a purpose, such as §card§ or §warning§, not for a look, such as a red box.

The dot exists only in CSS. HTML says §class="card"§. The stylesheet says §.card§. If you write the dot in the HTML attribute, the label will not match. If you forget the dot in CSS, the selector is an element named card, which the document does not have. Several classes go in one attribute, separated by spaces: §class="card warning"§. The element matches both §.card§ and §.warning§. A space in a CSS selector means something else. §.card h2§ is a descendant: a heading inside a card. §.card.h2§ with no space is the same element carrying both classes. Mixing those up is common and expensive.

An §id§ is a different tool. It is unique on the page. You use it for a fragment an address can jump to, and to connect a label to a field. You do not use it for a repeated card look. Two measurement cards must not share an §id§ value. A class may repeat. BEM is a short aside: some teams write names like §card__title§ and §card--warning§ so a descendant selector does not surprise them. This lab does not require it. A short purpose name is enough.

## The sample, line by line

The sample styles the card box and clears the top margin of a heading inside the card. The first selector hits every element that has the class card. The second hits a heading that is a descendant of such an element.

§.card {
  padding: 1rem;
  border: 1px solid #d6d3d1;
}
.card h2 { margin-top: 0; }§

§.card§ starts with a dot because this is the stylesheet. §padding§ and §border§ are the same ideas as in the box chapter. A class does not change the box model. It only names who receives it. Without the dot, the rule would look for a §<card>§ element, and the lab HTML has none. The §1rem§ padding and the border apply to the card, not automatically to every child as a separate painted box. Children have their own boxes.

§.card h2§ contains a space. It does not require the heading itself to have the class card. It is enough that some ancestor is a card. §margin-top: 0§ removes the heading's default top margin, which would otherwise collapse or leave an extra gap inside the padding. Only the top margin changes. Size, color, and bottom margin stay as they are unless another rule exists. If you had written §.card.h2§ with no space, the rule would look for one element that is in both classes card and h2. A heading element §h2§ is not the class §h2§. The rule would miss, and the gap would stay.

## Rules that are easy to get wrong

- A dot in the HTML, or a missing dot in CSS, is a silent miss. The page looks like the default. Check the string character by character, not "roughly the same name".
- §.card h2§ and §.card.h2§ are different selectors. A space means a descendant. No space means the same element. The child combinator §.card > h2§ is a third thing: only a direct child, not a deeper descendant.
- The order of classes in the attribute does not matter. §class="warning card"§ matches the same selectors as §class="card warning"§. File order and specificity matter, as in the selection chapter.
- Do not name a class §red-box§ or §big-text§. When the warning changes from rust to dark red, the name lies. §warning§ stays true. §card§ stays true even if the border changes.
- Do not use §id="card"§ on two measurements. The HTML is then invalid, and the selector §#card§ is so specific that the next exception shouts for §!important§.
- A class does not constrain content. It does not stop you putting the wrong reading in the card. U = 5 V is still HTML text. The class only paints it.
- A BEM name is not an obligation. If you use it in one place and a descendant selector in another, the file speaks two dialects. Pick a short name and stay with it.

>> One element, many labels, is the usual way to share a box and add a different color. Do not copy the whole §.card§ block into a new class §.warning-card§ unless you truly want two unrelated boxes.

A descendant selector reaches any depth. A card inside a card would receive the same §h2§ rule. If nesting shows up later, tighten the selector to a direct child. Do not start from an §id§ out of fear of that.

## A second worked example

A measurement card and a warning card share the box. The warning adds ink and background. The HTML for a measurement is §class="card"§. The HTML for a warning is §class="card warning"§. The measurement text says U = 5 V and R. The warning says, in words, that U is over the limit for this R.

§.card {
  padding: 1rem;
  border: 1px solid #d6d3d1;
}
.warning {
  color: #7f1d1d;
  background-color: #fef2f2;
}§

An element with both classes receives the padding and border from the card and the colors from the warning. An element with only card does not receive the red colors, because it does not match §.warning§. Neither rule creates a heading or a paragraph. If the warning card contains an §h2§, the earlier §.card h2§ still clears its top margin, because an ancestor, or the element itself, is a card. If the heading is the card element, that is a different structure. Keep the simple one: the card is a container and the heading is a child.

Notice that the warning does not repeat the padding. The shared part lives in one place. When the border changes, you change it once. That is the nearest honest analogy to "reuse" that CSS offers without objects. It is still just two selectors, not a base class with virtual methods.

## How you check it in the browser

Inspect the element and read the HTML attribute in the pane. The class list is the truth the selectors are compared with. If the list reads §card warning§, both rules should show in the styles pane. If §.warning§ is absent, the attribute is absent or the file did not load. If the rule shows struck through, some more specific or later rule took the same property. Do not add another class blindly.

In the elements pane, add or remove the class for a moment. The warning colors should appear and disappear without the padding vanishing, because the padding comes from the other class. Restore the attribute. Then try the selector §.card.h2§ in the file for one reload and watch the heading fail to change. Put the space back. The space is the most common silent bug in this chapter, and the pane shows it as soon as you know what to look for.

Also check that two cards do not share an §id§ value. The browser may still paint something, but fragments and labels break. The stylesheet is the wrong place to paper over a duplicate id with specificity.

## What this is not

A CSS class is not a C++ class. You do not write a §.card§ type with a field U and a method that prints the unit V. You do not inherit §.warning§ from a card in the C++ sense. Two labels on one element are not inheritance. They are two independent matches. There is no constructor, because the element already exists in HTML before the style is considered.

A class is also not an §id§ and not the element's name. It is not unique, it does not replace a heading level, and it does not make a container into a heading for a search engine or a screen reader. If a measurement needs a heading, use a heading element. The class may paint it. The name may describe the purpose. Outside that, the class knows nothing about the circuit.
`,
  },
  flex: {
    fi: `## Mitä tämä on

§display: flex§ tekee elementistä flex-säiliön. Sen suorat lapset ovat flex-alkioita. Lastenlapset eivät ole. Ne pysyvät tavallisessa virtauksessa oman vanhempansa sisällä, ellei se vanhempi ole itse säiliö. Tämä ei ole silmukka, joka asettaa x- ja y-koordinaatit niin kuin piirtäisit C++:lla. Et laske paikkoja. Sanot suunnan, raon ja sen, miten vapaa tila jaetaan. Selain asettaa alkioit.

Pääakseli on se suunta, jonka §flex-direction§ valitsee. §row§, joka on oletus, vie pääakselin vaakaan. §column§ vie sen pystyyn. Ristiakseli on toinen suunta. §justify-content§ jakaa alkioita pääakselilla. §align-items§ jakaa niitä ristiakselilla. §gap§ on rako alkioiden välissä, ei säiliön ulkoreunassa. Toisin kuin marginaali, rako ei romahda.

§flex: 1§ on lyhennys arvoille kasvu 1, kutistuminen 1 ja pohja §0%§. Sanotaan se tavallisesti: pohja ajatellaan nollaksi, joten vapaa tila jaetaan kasvukertoimilla. Kun jokaisella alkiolla on §flex: 1§, ne saavat yhtä suuren osuuden rivistä, eivät "sisällön levyistä plus loput". Ilman flex-lyhennystä alkio on oletuksena sisältönsä levyinen eikä ota vapaata tilaa kasvaakseen. Kutistuminen voi silti tapahtua. §flex-wrap§ sallii alkioiden siirtyä seuraavalle riville. Oletus on yksi rivi, joka pursuaa.

## Näyte rivi riviltä

Näyte tekee rivin, jättää remmin raon ja antaa jokaiselle suoralle lapselle yhtä suuren osuuden.

§.row { display: flex; gap: 1rem; }
.row > * { flex: 1; }§

§.row§ on luokkavalitsin. Ilman §display: flex§ lapset olisivat tavallisia lohkoja, pinottuna pystyyn, ja §gap§ ei tekisi tätä työtä. §gap: 1rem§ laittaa juuren fonttikoon verran rakoa alkioiden väliin. Kahden alkion väliin tulee yksi rako, ei kaksi marginaalia, jotka voisivat romahtaa. Rako ei näy rivin ulkopuolella vasemmalla eikä oikealla.

§.row > *§ käyttää lapsikombinaattoria ja universaalia valitsinta. Se osuu jokaiseen suoraan lapseen, ei lastenlapsiin, koska merkki on §>§ eikä välilyönti. §flex: 1§ tarkoittaa §flex-grow: 1§, §flex-shrink: 1§ ja §flex-basis: 0%§. Pohja nollana tarkoittaa, että jako ei ala siitä, kuinka leveä teksti U = 5 V sattuu olemaan. Kolme mittaussolua rivillä saavat saman leveyden. Jos yhdessä solussa on pidempi resistanssin nimi, se ei varasta riviltä suurempaa osuutta tämän säännön alla. Universaali lapsivalitsin on karkea. Työkaluriville se on väärä, koska nappi ei saa samaa osuutta kuin otsikko. Toinen esimerkki näyttää sen.

## Säännöt, jotka menevät helposti väärin

- Flex vaikuttaa suoriin lapsiin. Kortin sisäinen otsikko ei asetu riviksi vain siksi, että kortin vanhempi on rivi. Jos haluat otsikon ja luvun vierekkäin kortin sisällä, aseta flex myös kortille.
- §justify-content§ ei ole §align-items§. Rivisuunnassa pääakseli on vaaka. §space-between§ siellä levittää vaakaan. §align-items: center§ keskittää ristiakselilla, siis pystysuunnassa rivillä. Sarakkeessa akselit vaihtavat paikkaa.
- §gap§ ei ole marginaali. Se ei romahda, eikä sitä voi asettaa vain vasemmalle §margin-left§-tyylillä. Yksittäisen alkion irrottamiseen käytät yhä marginaalia, usein §auto§.
- Ilman §flex§-arvoa alkio on sisältönsä levyinen. Pelkkä §display: flex§ säiliössä ei tasaa lapsia yhtä leveiksi. Tarvitset kasvun tai pohjan, jonka lyhennys §flex: 1§ antaa.
- §flex-wrap: nowrap§ on oletus. Pitkä rivi valuu ulos säiliöstä. §wrap§ siirtää ylijäävän alkion seuraavalle riville. Silloin ristiakselilla on useita rivejä. Älä oleta, että §align-items§ yksin jakaa ne rivit. Se kohdistaa alkion rivinsä sisällä.
- Pitkä katkeamaton sana voi kieltäytyä kutistumasta. Flex-alkion oletus §min-width§ on §auto§, mikä käytännössä kunnioittaa sisällön minimileveyttä. Sana tai pitkä lukema U:sta pitää alkion leveänä ja rivi pursuaa. §min-width: 0§ sallii alkion kutistua alle sisällön, minkä jälkeen teksti voi katketa tai vieriä. Yksi kappale riittää muistamaan tämä ansa.
- §.row > *§ osuu myös lapsiin, joita et aikonut venyttää, kuten ikoniin. Nimeä solut luokalla, jos rivi on sekalainen.

>> Älä käytä flexiä kaksiulotteiseen korttiseinään. Yksi rivi tai yksi sarake on tämän työkalun työ. Seinä, jossa on rivit ja sarakkeet yhtä aikaa, on ruudukko, ja se tulee myöhemmissä luvuissa.

Flex ei tee taulukkosemantiikkaa. Eri rivien sarakkeet eivät kohdistu automaattisesti, vaikka jokainen rivi olisi flex. Jos tarvitset sen kohdistuksen, et ole vielä oikean työkalun ääressä.

## Toinen työstetty esimerkki

Työkalurivillä otsikko on vasemmalla ja nappi oikealla. Otsikko voi lukea Voltage U. Nappi voi sanoa, että resistanssi R näytetään tai piilotetaan. Kaksi tapaa toimii. Ensimmäinen työntää napin loppuun automaattisella vasemmalla marginaalilla. Vapaa tila menee sen marginaaliin, ei jaeta kaikkien lasten kesken.

§.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.toolbar button {
  margin-left: auto;
}§

§align-items: center§ keskittää otsikon ja napin ristiakselilla, jotta eri fonttikoot eivät roiku eri korkeudella. §gap§ pitää pienen välin, jos vasemmalla on useampi kuin yksi alkio ennen napin marginaalia. §margin-left: auto§ syö pääakselin vapaan tilan napin vasemmalta puolelta. Otsikko jää alkuun.

Vaihtoehto on §justify-content: space-between§ säiliössä, kun lapsia on tasan kaksi: otsikko ja nappi. Ne menevät vastakkaisiin päihin. Jos lisäät kolmannen kontrollin, §space-between§ levittää kaikki kolme. Automaattinen marginaali työntää yhä vain nappia. Valitse marginaali, kun loppuun kuuluu yksi kontrolli ja muut saavat jäädä alkuun. Valitse §space-between§, kun tasan kaksi ryhmää kuuluvat reunoihin. Älä laita tähän §.row > * { flex: 1; }§. Nappi venyisi samalla mitalla kuin otsikko, ja työkalurivi näyttäisi kolmelta yhtä suurelta solulta.

## Miten tarkistat sen selaimessa

Kehittäjätyökalujen flex-peite tai asetteluruutu näyttää säiliön, alkioit, raon ja akselit. Valitse §.row§ tai §.toolbar§ ja kytke peite. Näet, mitkä elementit ovat alkioita. Jos otsikko kortin sisällä ei korostu alkiona, se on lapsenlapsi, ja niin pitääkin, kunnes asetat flexin korttiin. Rako näkyy alkioiden välissä yhtenä mitana, ei kahtena marginaalina.

Tarkista napin laskettu §margin-left§. Sen pitää olla vapaa tila, ei §0§, kun käytät §auto§ ja tilaa on jäljellä. Jos se on nolla, säiliö ei ole flex tai jokin muu marginaali söi tilan. Lue myös §flex-grow§, §flex-shrink§ ja §flex-basis§ lyhennyksen alta. §flex: 1§ pitää näkyä kasvu 1, kutistuminen 1, pohja 0%. Jos pohja on §auto§, kirjoitit eri lyhennyksen.

Pienennä ikkunaa. Ilman §wrap§ rivi pursuaa tai alkioit kutistuvat. Jos yksi solun pitkä sana estää kutistumisen, kokeile §min-width: 0§ kyseiseen alkioon ja katso, antaako rivi periksi. Palauta arvo, jos teksti leikkautuu rumasti, ja anna sen sijaan sanan katketa. Peite on kartta. Laskettu ruutu on mittari. Yhdessä ne korvaavat arvailun koordinaateilla.

## Mitä tämä ei ole

Flex ei ole ruudukko eikä taulukko. Se ei kohdista kahden rivin soluja samaan sarakkeeseen, eikä se anna taulukon otsikkosemantiikkaa ruudunlukijalle. Älä rakenna sillä kaksiulotteista korttiseinää. Se työ on ruudukon myöhemmissä luvuissa. Yksi akseli kerrallaan on flexin rehellinen käyttö: työkalurivi, mittaussolujen rivi, pinottu sarake.

Flex ei ole myöskään kehys, joka asettelisi lastenlapset. Suora lapsi on raja. Se ei ole C++-silmukka, joka lisää pikseleitä, kunnes summa täyttää leveyden. Jos joudut laskemaan käsin, kuinka monta pikseliä vapaata tilaa jää, olet ohittanut työkalun. Kirjoita suunta, rako ja §flex§ tai automaattinen marginaali, ja tarkista peitteestä, että selain teki sen jaon.
`,
    en: `## What this is

§display: flex§ makes an element a flex container. Its direct children are flex items. Grandchildren are not. They stay in ordinary flow inside their own parent, unless that parent is itself a container. This is not a loop that assigns x and y the way you would draw from C++. You do not compute positions. You name a direction, a gap, and how free space is shared. The browser places the items.

The main axis is the direction §flex-direction§ chooses. §row§, the default, runs the main axis across. §column§ runs it downward. The cross axis is the other direction. §justify-content§ distributes items along the main axis. §align-items§ distributes them along the cross axis. §gap§ is space between items, not outside the container's edges. Unlike margin, gap does not collapse.

§flex: 1§ is shorthand for grow 1, shrink 1, and basis §0%§. In plain words: the basis is treated as zero, so free space is shared by the grow factors. When every item has §flex: 1§, each gets an equal share of the row, not "as wide as the text, plus leftovers". Without a flex shorthand, the item is by default as wide as its content and does not take free space in order to grow. Shrinking can still happen. §flex-wrap§ lets items move to the next line. The default is a single line that overflows.

## The sample, line by line

The sample makes a row, leaves a one-rem gap, and gives every direct child an equal share.

§.row { display: flex; gap: 1rem; }
.row > * { flex: 1; }§

§.row§ is a class selector. Without §display: flex§ the children would be ordinary blocks, stacked downward, and §gap§ would not do this job. §gap: 1rem§ puts one root font size of space between items. Between two items there is one gap, not two margins that might collapse. The gap does not appear outside the row on the left or the right.

§.row > *§ uses the child combinator and the universal selector. It matches every direct child, not grandchildren, because the mark is §>§ and not a space. §flex: 1§ means §flex-grow: 1§, §flex-shrink: 1§, and §flex-basis: 0%§. A zero basis means the share does not start from how wide the text U = 5 V happens to be. Three measurement cells in the row get the same width. If one cell has a longer resistor name, it does not steal a larger share under this rule. A universal child selector is blunt. On a toolbar it is the wrong rule, because a button should not take the same share as the title. The second example shows that.

## Rules that are easy to get wrong

- Flex affects direct children. A heading inside a card does not sit in a row merely because the card's parent is a row. If you want the heading and the value side by side inside the card, set flex on the card too.
- §justify-content§ is not §align-items§. In a row, the main axis is horizontal. §space-between§ there spreads across. §align-items: center§ centers on the cross axis, which is vertical in a row. In a column the axes swap places.
- §gap§ is not margin. It does not collapse, and you cannot set it on only the left the way you set §margin-left§. To push one item you still use margin, often §auto§.
- Without a §flex§ value, the item is as wide as its content. §display: flex§ on the container alone does not make the children equally wide. You need growth or a basis, which the shorthand §flex: 1§ sets.
- §flex-wrap: nowrap§ is the default. A long row spills out of the container. §wrap§ moves the extra item to the next line. The cross axis then has several lines. Do not assume §align-items§ alone distributes those lines. It aligns an item inside its line.
- A long unbreakable word can refuse to shrink. A flex item's default §min-width§ is §auto§, which in practice respects the content's minimum size. A word or a long reading of U keeps the item wide and the row overflows. §min-width: 0§ lets the item shrink below its content, after which the text can wrap or scroll. One paragraph is enough to remember this trap.
- §.row > *§ also hits children you did not mean to stretch, such as an icon. Name the cells with a class if the row is mixed.

>> Do not use flex for a two-dimensional card wall. One row or one column is this tool's job. A wall of rows and columns together is grid, and that comes in later lessons.

Flex does not create table semantics. Columns on separate rows do not line up automatically, even if every row is a flex container. If you need that alignment, you are not at the right tool yet.

## A second worked example

On a toolbar the title sits on the left and a button sits on the right. The title can read Voltage U. The button can say that the resistance R is shown or hidden. Two approaches work. The first pushes the button to the end with an automatic left margin. Free space goes into that margin. It is not shared among all the children.

§.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.toolbar button {
  margin-left: auto;
}§

§align-items: center§ centers the title and the button on the cross axis so different font sizes do not hang at different heights. §gap§ keeps a small space if more than one item sits on the left before the button's margin. §margin-left: auto§ eats the free space on the main axis to the left of the button. The title stays at the start.

The alternative is §justify-content: space-between§ on the container when there are exactly two children: the title and the button. They go to opposite ends. If you add a third control, §space-between§ spreads all three. An automatic margin still pushes only the button. Choose the margin when one control belongs at the end and the others should stay at the start. Choose §space-between§ when exactly two groups belong on the edges. Do not put §.row > * { flex: 1; }§ on this toolbar. The button would stretch as wide as the title, and the bar would look like three equal cells.

## How you check it in the browser

The flex overlay or layout pane in developer tools shows the container, the items, the gap, and the axes. Select §.row§ or §.toolbar§ and turn the overlay on. You see which elements are items. If a heading inside a card is not highlighted as an item, it is a grandchild, which is correct until you set flex on the card. The gap shows between items as one measure, not as two margins.

Check the button's computed §margin-left§. It should be the free space, not §0§, when you use §auto§ and space remains. If it is zero, the container is not flex or some other margin already ate the space. Also read §flex-grow§, §flex-shrink§, and §flex-basis§ under the shorthand. §flex: 1§ should show grow 1, shrink 1, and basis 0%. If the basis is §auto§, you wrote a different shorthand.

Narrow the window. Without §wrap§ the row overflows or the items shrink. If one long word in a cell prevents shrinking, try §min-width: 0§ on that item and see whether the row gives in. Put the value back if the text clips badly, and let the word break instead. The overlay is the map. The computed pane is the meter. Together they replace guessing with coordinates.

## What this is not

Flex is not a grid and not a table. It does not line up cells from two rows into one column, and it does not give a screen reader the semantics of a table. Do not build a two-dimensional card wall with it. That job is grid, in later lessons. One axis at a time is the honest use of flex: a toolbar, a row of measurement cells, a stacked column.

Flex is also not a frame that lays out grandchildren. The direct child is the boundary. It is not a C++ loop that adds pixels until a sum fills the width. If you are computing by hand how many pixels of free space remain, you have stepped past the tool. Write the direction, the gap, and a §flex§ value or an automatic margin, then check the overlay to see that the browser made that share.
`,
  },
};
