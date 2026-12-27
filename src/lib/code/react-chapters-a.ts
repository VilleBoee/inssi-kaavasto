import type { Copy } from "./types";

/** React chapters, components through composition. Code spans use §like this§. */
export const REACT_CHAPTERS_A: Record<string, Copy> = {
  komponentti: {
    fi: `## Mikä komponentti on

[[Komponentti]] on funktio, jonka nimi alkaa isolla kirjaimella. Se palauttaa [[JSX]]:n. JSX on HTML:n kaltainen syntaksi JavaScriptin sisällä. Tunnisteet näyttävät tutuilta, mutta ne eivät ole HTML-merkkijono. Tunnisteista tulee funktiokutsuja. Kutsut rakentavat kuvauksen käyttöliittymästä: mikä elementti, mitkä attribuutit, mitkä lapset. React lukee kuvauksen ja maalaa sivun. Tässä et kutsu DOMia itse. Et hae solmua, etkä aseta innerHTML-arvoa.

React kutsuu funktiota, kun se tarvitsee käyttöliittymän. Kutsu on osa renderöintiä. Tehtäväsi tässä oppitunnissa on kirjoittaa funktio niin, että jokainen kutsu palauttaa selvän kuvauksen. Kurssi näyttää Reactin JSX-tiedostoissa. Et pystytä kokonaista sovelluksen rakennusvaihetta, bundleria tai projektipohjaa. Opit komponentin muodon lukemalla sen.

### Verrattuna C++:aan

Osaat jo funktioita, jotka tekevät työtä ja joskus tulostavat. C++-funktio voi lähettää tekstiä coutilla. Tulostus on sivuvaikutus. Päätteen kuva muuttuu, koska funktio kirjoitti sinne, ei koska funktio palautti kuvan. Komponentti on toinen asia. Se palauttaa kuvauksen, ja React maalaa sen. Palauttaminen on pointti. Jos funktio tulostaisi eikä palauttaisi mitään, Reactilla ei olisi mitään maalattavaa.

C++-funktio voi olla vapaa funktio tai luokan jäsen. Tämän oppitunnin komponentti on vapaa funktio. Se ei ole luokka. Ei ole konstruktoria eikä näkyvyysmäärettä. Iso alkukirjain on Reactin sääntö komponentin nimelle, ei C++-luokan nimi. Parametrit, kun lisäät niitä myöhemmin, käyttäytyvät kuin syötteet. Tässä ensimmäisessä näytteessä parametreja ei ole. Funktio palauttaa silti saman kuvauksen joka kerta, kun React kutsuu sitä.

Et odottaisi, että cout päivittää painikkeen selaimessa. Samalla tavalla älä odota, että tämä funktio työntää pikseleitä itse. Se vastaa kysymykseen: miltä tämän sivun osan pitäisi näyttää juuri nyt?

### Verrattuna pelkkään HTML:ään

Pelkkä HTML on dokumentti. Kirjoitat section-elementin, otsikon ja kappaleen, ja selain näyttää dokumentin. Komponentti on resepti JavaScriptissä, ja sitä voi käyttää useammin kuin kerran. Sen sisällä olevat tunnisteet muistuttavat HTML:ää, jotta voit lukea ne nopeasti. Erot merkitsevät. Kirjoitat className, et class, koska class on varattu sana JavaScriptissä. Suljet jokaisen tunnisteen. Myöhemmin voit pudottaa JavaScript-lausekkeen aaltosulkeiden sisään, mitä staattinen HTML-tiedosto ei tee samalla tavalla.

HTML-tiedosto ei vie funktiota ulos. JSX-tiedosto voi viedä komponentin, jotta toinen tiedosto voi nimetä sen. Uudelleenkäyttö on syy, miksi komponentteja on. Saman section-lohkon kopioiminen kymmeneen HTML-sivuun on staattisen sivuston tapa toistaa itseään. Saman komponentin kutsuminen kymmenen kertaa on Reactin tapa, kun asetat sen sivulle.

## Näyte rivi riviltä

Näyte on yksi komponentti. Sen englanninkielinen nimi on Card, ja se kuvaa mittauskortin. Tekstissä jännitteen suure on U ja yksikkö on V.

§export function Card() {
  return (
    <section className="card">
      <h2>Mittaus</h2>
      <p>U = 12 V</p>
    </section>
  );
}§

§export§ vie nimen §Card§ sinne, mistä muut moduulit voivat tuoda sen. Yhden tiedoston luvussakin kirjoitat exportin, koska komponentti on tarkoitettu jaettavaksi.

§function Card()§ esittelee komponentin. Sulkeet ovat tyhjät. Dataa ei tule sisään. Iso C vaaditaan komponentilta.

§return§ aloittaa arvon, jota React käyttää. Sulkeet JSX:n ympärillä ovat JavaScriptin tapa. Ne antavat paluuarvon jatkua monelle riville. Ilman niitä automaattiset puolipisteet voivat palauttaa undefined-arvon ja jättää merkinnän käyttämättä. Lue sulkeet niin, että arvo jatkuu.

§<section>§ on se yksi vanhempi elementti. Tämä oppitunti palauttaa yhden elementin. Fragmentti, joka ryhmittelee useita elementtejä ilman oikeaa vanhempisolmua, on myöhempi oppitunti. Älä palauta Cardista kahta sisarusta.

§className="card"§ liittää CSS-luokan card. Lainausmerkeissä oleva sana on tyylitiedoston luokan nimi. Se ei ole komponentti. Attribuutin nimi on className, koska class on varattu.

§<h2>Mittaus</h2>§ on otsikko. Näkyvä sana on Mittaus, koska kurssin sivut puhuvat näin lukijalle. Tunniste on silti toisen tason otsikko.

§<p>U = 12 V</p>§ on kappale. Se ilmoittaa jännitteen muodossa U = 12 V. Luku on kiinteää tekstiä. Tässä ei ole vielä muuttujaa. Kun tarvitset vaihtuvan luvun, välität propsit tai pidät tilan. Ne ovat seuraavat oppitunnit. Tämä kappale on vain merkkejä.

Sulkeva §</section>§ päättää vanhemman. Funktio päättyy, ja kuvaus on valmis. Kun React kutsuu Cardia, se saa section-elementin, otsikon ja kappaleen, ja se maalaa ne.

## Helpot virheet

- Pieni alkukirjain, esimerkiksi §function card§. React käyttää isoa kirjainta tietääkseen, että tarkoitat komponenttia. Pidä nimi Card.
- Kaksi elementtiä vierekkäin ilman vanhempaa. Kääri ne yhteen section-elementtiin, kuten näyte tekee.
- Attribuutti §class§ tunnisteessa. Käytä §className§. Varattu sana class ei hoida CSS-luokan tehtävää tässä.
- Funktion kohtelu kuin cout. Tulostus ei ole sopimus. JSX:n palautus on sopimus.
- Tunnisteen sulkematta jättäminen tai sulkeminen väärässä järjestyksessä. JSX on tiukka. Kuvauksen pitää olla kunnollinen puu.
- Hookin, ajastimen tai DOM-kutsun lisääminen tähän ensimmäiseen komponenttiin. Tämä oppitunti on vain funktio ja palautetut elementit.
- Cardin kutsuminen renderöinnin aikana ikään kuin kutsu itse maalaisi sivun, ja paluuarvon ohittaminen. React tarvitsee paluuarvon.

>> Komponentti palauttaa kuvauksen. React maalaa. Et päivitä dokumenttia käsin Cardin sisällä.

## Toinen esimerkki

Toinen komponentti voi olla vielä pienempi. Yksi ajatus, yksi funktio, yksi elementti.

§export function Title() {
  return <h1>Tasavirtapiiri</h1>;
}§

§Title§ alkaa isolla kirjaimella ja palauttaa JSX:n. Otsikon teksti on Tasavirtapiiri. className puuttuu, koska tämä esimerkki ei tarvitse CSS-luokkaa. return mahtuu yhdelle riville, joten ylimääräiset sulkeet ovat valinnaisia. Asettaisit §<Title />§ sinne, missä sivu tarvitsee otsikon. Vinoviiva ennen sulkevaa kulmasuljetta tarkoittaa, ettei avaavan ja sulkevan tunnisteen välissä ole lapsia. Title ei mittaa jännitettä. Se vain nimeää aiheen. Card ja Title ovat eri ajatuksia. Älä yhdistä niitä yhdeksi jättifunktioksi, joka rakentaa koko sivun. Pieniä komponentteja on helpompi lukea.

### Mitä sivulla näkyisi

Jos Card olisi oikealla sivulla, näkisit laatikon, jonka tyyliluokka on card. Laatikon sisällä olisi toisen tason otsikko Mittaus ja sen alla kappale, jonka teksti on täsmälleen U = 12 V. Suure on U ja yksikkö on V. Luku 12 ei tule muuttujasta. Se on kirjoitettu merkkeinä kappaleen sisään, joten sama kortti näyttää saman jännitteen joka renderöinnillä, kunnes joku muuttaa itse kuvausta. Et näkisi päätettä, cout-riviä etkä C++-olion osoitetta. Et myöskään näkisi sanoja function tai return. Ne kuuluvat JavaScriptille, joka rakensi kuvauksen. Selain näyttää elementit, jotka React loi kuvauksesta.

Lue funktio ylhäältä alas ja pysähdy jokaiseen tunnisteeseen. Kysy: onko tämä vanhempi, lapsi vai attribuutti. Section on vanhempi. h2 ja p ovat lapsia. className on attribuutti, ei lapsi. Sitten kysy, mikä on tekstiä ja mikä on koodia. Mittaus on tekstiä. Card on koodin nimi. card pienellä on CSS-luokka. Kolme eri asiaa sattuvat muistuttamaan toisiaan, ja juuri siksi ne pitää lausua erilleen. Kun osaat lausua ne erilleen, osaat myös korjata virheen, jossa komponentti on nimetty pienellä tai CSS-luokka on kirjoitettu varatulla sanalla class.

Kuvittele vielä, että viet funktion toiseen tiedostoon import-lauseella. Toinen tiedosto ei kopioi section-lohkoa käsin. Se käyttää nimeä Card tunnisteena, esimerkiksi itse sulkeutuvana tunnisteena. Silloin React kutsuu samaa funktiota. Kuvaus syntyy uudelleen. Sivu näyttää saman otsikon ja saman jännitteen. Tämä on uudelleenkäyttö ilman HTML-tiedoston kopiointia. Jos myöhemmin vaihdat kappaleen tekstin, jokainen paikka, joka renderöi Cardin, saa uuden tekstin seuraavalla renderöinnillä. Siksi komponentti on funktio eikä liitetty pala staattista dokumenttia.

## Miten tarkistat

Tarkistat näytteen lukemalla. Varmista iso nimi, export, yksi vanhempi, className ja kappale, joka näyttää U:n yksiköllä V. Varmista, että funktio palauttaa JSX:n eikä koske DOMiin. Jos komponentti olisi sivulla, käyttöliittymä päivittyisi, kun React kutsuisi Cardia ja maalaisi section-elementin. Jos muuttaisit otsikon tekstiä ja React renderöisi uudelleen, sivu näyttäisi uuden otsikon. Tällä kurssilla et aja erillistä testikehystä. Lukeminen on tarkistus. Kuviteltu sivun päivitys kertoo, että kuvaus tekee työnsä.

## Mitä tämä ei ole

Komponentti ei ole CSS-luokka. Luokka card tyylittelee section-elementin. Funktio Card on komponentti. Komponentti ei ole C++-luokka. Et peri peruswidgetistä, etkä tallenna otsikkoa jäsenmuuttujaan tällä oppitunnilla. Komponentti ei ole HTML-dokumentti eikä merkkijono, jonka kaadat sivulle. JSX:stä tulee funktiokutsuja, jotka kuvaavat elementtejä. React tekee kuvauksesta sivun. Seuraavat oppitunnit lisäävät syötteet, muistin ja tapahtumat. Tämä oppitunti päättyy funktioon, joka palauttaa yhden elementin.`,
    en: `## What a component is

A [[component]] is a function whose name starts with a capital letter. It returns [[JSX]]. JSX is HTML-like syntax inside JavaScript. It looks like the tags you already know, but it is not a string of HTML. The tags become function calls. Those calls build a description of the user interface: which element, which attributes, which children. React reads that description and paints the page. You do not call the DOM yourself here. You do not search for a node, and you do not set innerHTML.

React calls the function when it needs the UI. The call is part of rendering. Your job in this lesson is to write the function so that each call returns a clear description. This course shows React in JSX files. You are not setting up a full app build step, a bundler, or a project template. You learn the shape of the component by reading it.

### Compared with C++

You already know functions that do work and sometimes print. A C++ function can send text with cout. That print is a side effect. The screen of the terminal changes because the function wrote there, not because the function returned a picture. A component is different. It returns a description, and React paints it. Returning is the point. If the function printed and returned nothing, React would have nothing to paint.

A C++ function may be a free function or a member of a class. The component in this lesson is a free function. It is not a class. There is no constructor and no access specifier. The capital letter is a React rule for component names, not a C++ class name. Parameters, when you add them later, behave like inputs. In this first sample there are no parameters. The function still returns the same description every time React calls it.

You would not expect cout to update a button inside a browser. In the same way, do not expect this function to push pixels by itself. It answers the question: what should this part of the page look like right now?

### Compared with plain HTML

Plain HTML is a document. You write a section, a heading, and a paragraph, and the browser shows that document. A component is a recipe in JavaScript that can be used more than once. The tags inside it resemble HTML so that you can read them quickly. The differences matter. You write className, not class, because class is a reserved word in JavaScript. You close every tag. You can later drop a JavaScript expression inside curly braces, which a static HTML file does not do in the same way.

An HTML file does not export a function. A JSX file can export a component so another file can name it. The reuse is the reason components exist. Copying the same section into ten HTML pages is how a static site repeats itself. Calling the same component ten times is the React way, once you place it on a page.

## The sample, line by line

The sample is one component, named with an English name, and it describes a measurement card. The voltage quantity in the text is U and the unit is V.

§export function Card() {
  return (
    <section className="card">
      <h2>Mittaus</h2>
      <p>U = 12 V</p>
    </section>
  );
}§

§export§ puts the name §Card§ where other modules can import it. In a one-file reading you still write export, because a component is meant to be shared.

§function Card()§ declares the component. The parentheses are empty. No data comes in. The capital C is required for a component.

§return§ starts the value React will use. The parentheses around the JSX are a JavaScript habit. They let the return value break across lines. Without them, automatic semicolon rules can return undefined and leave the markup unused. Read the parentheses as "the value continues".

§<section>§ is the one parent element. This lesson returns one element. A fragment, which groups several elements without adding a real parent node, is a later lesson. Do not return two siblings from Card.

§className="card"§ attaches the CSS class card. The word in quotes is a class name for the stylesheet. It is not the component. The attribute name is className because class is reserved.

§<h2>Mittaus</h2>§ is a heading. The visible word is Finnish, Mittaus, because the course pages speak that way to the reader. The tag is still a heading level two.

§<p>U = 12 V</p>§ is a paragraph. It states the voltage as U = 12 V. The number is fixed text. Nothing here is a variable yet. When you need a changing number, you will pass props or keep state. Those are the next lessons. This paragraph is only characters.

The closing §</section>§ ends the parent. The function ends, and the description is complete. When React calls Card, it receives that section, heading, and paragraph, and it paints them.

## Easy mistakes

- A lowercase name such as §function card§. React uses the capital letter to know that you mean a component. Keep Card.
- Two elements returned side by side with no parent. Wrap them in one section, as the sample does.
- Writing §class§ on the tag. Use §className§. The reserved word class will not do the job of a CSS class here.
- Treating the function like cout. Printing is not the contract. Returning JSX is the contract.
- Forgetting to close a tag, or closing tags in the wrong order. JSX is strict. The description must be a proper tree.
- Adding a hook, a timer, or a DOM call in this first component. This lesson is only the function and the returned elements.
- Calling Card during render as if the call itself painted the page, and ignoring the returned value. React needs the return value.

>> The component returns a description. React paints. You do not update the document by hand inside Card.

## A second example

A second component can be even smaller. One idea, one function, one element.

§export function Title() {
  return <h1>Tasavirtapiiri</h1>;
}§

§Title§ starts with a capital letter and returns JSX. The heading text is Tasavirtapiiri. There is no className, because this example does not need a CSS class. The return fits on one line, so extra parentheses are optional. You would place §<Title />§ where the page needs that heading. The slash before the closing angle bracket means there are no children between an opening tag and a closing tag. Title does not measure voltage. It only names the topic. Card and Title are separate ideas. Do not merge them into one giant function that builds the whole page. Small components are easier to read.

## How you check it

You check this sample by reading. Confirm the capital name, the export, the single parent, className, and the paragraph that shows U with the unit V. Confirm that the function returns JSX and does not touch the DOM. If the component were on a page, the UI would update when React called Card and painted the section. If you changed the heading text and React rendered again, the page would show the new heading. You are not running a separate test harness in this course. The reading is the check. The imagined page update is how you know the description is doing its job.

## What this is not

A component is not a CSS class. The class card styles the section. The function Card is the component. A component is not a C++ class. You do not derive from a base widget, and you do not store the heading in a member variable in this lesson. A component is not an HTML document and not a string you dump into the page. JSX becomes function calls that describe elements. React turns that description into the page. The next lessons add inputs, memory, and events. This lesson stops at the function that returns one element.`,
  },

  props: {
    fi: `## Mitä propsit ovat

Komponentin argumentit tulevat yhtenä oliona, jonka nimi on [[props]]. React ei välitä erillisiä C++-tyylisiä argumentteja yksi kerrallaan. Se välittää aina yhden olion. Luet kentät siitä oliosta. Tavanomainen tapa tällä kurssilla on purku parametrilistassa: nimet voltage ja resistance tulevat oliosta ja niistä tulee paikallisia sidontoja. Ne ovat tämän renderöinnin syötteitä. Ne ovat vain luettavia. Ajattele niitä const-parametreina. Saat käyttää niitä. Et sijoita uutta lukua nimeen voltage lapsen sisällä.

Vanhempi päättää arvot. Vanhempi kirjoittaa JavaScript-lausekkeen aaltosulkeiden sisään, kun arvo on luku. Merkkijono voi olla lainattu attribuutti, kuten HTML lainaa tekstiä. Lapsi saa sen, minkä vanhempi välitti, ja palauttaa JSX:n, joka kuvaa lukeman. JSX on yhä HTML:n kaltainen syntaksi JavaScriptin sisällä, ja siitä tulee yhä funktiokutsuja. Propsit eivät ohita sitä vaihetta. Ne vain täyttävät kuvauksen datalla.

### Verrattuna C++:aan

C++:ssa voisit kirjoittaa funktion, joka saa double-arvot voltage ja resistance. Kutsujan välittää kaksi argumenttia. Sisällä voit laskea virran, jos varot nollalla jakamista. Komponentti on laskussa samanlainen ja pakkauksessa erilainen. Parametreja on yksi, props-olio, vaikka purat heti kaksi kenttää. Palautat kappaleen kuvauksen. Et tulosta lukuja coutilla. Jos sijoittaisit parametriin C++:ssa, muuttaisit vain paikallista kopiota, ellet käyttäisi viitettä. Reactissa kohtelet propseja muuttumattomina. Sijoitus nimeen voltage rikkoisi mallin. Vanhempi omistaa datan. Lapsi laskee ja kuvaa.

C++-funktio voi tallentaa argumentit jäseneen ja muuttaa niitä myöhemmin. Tämä oppitunti ei tee sitä. Jäsentä ei ole. Luvut elävät tämän kutsun ajan. Seuraava kutsu voi tuoda eri luvut, ja funktio käy taas alusta.

### Verrattuna pelkkään HTML:ään

Pelkässä HTML:ssä kappale on kiinteää tekstiä. Voit kirjoittaa U = 12 V, eikä se muutu, ellet muokkaa tiedostoa. Propsillinen komponentti on kaava. Sama Reading-funktio voi kuvata monta mittausta, koska vanhempi välittää eri jännitteen ja resistanssin. Tunnisteet näyttävät yhä HTML:ltä. Ero on lausekkeet aaltosulkeiden sisällä. Ne ovat JavaScriptiä. Ne eivät ole ylimääräisiä HTML-attribuutteja, jotka keksit selaimelle. React käyttää palautettua kuvausta luodakseen oikeat DOM-solmut myöhemmin. Siihen asti voltage ei ole attribuutti elävässä elementissä. Se on props-olion kenttä.

## Näyte rivi riviltä

§export function Reading({ voltage, resistance }) {
  const current = resistance === 0 ? null : voltage / resistance;
  return (
    <p>
      U = {voltage} V, R = {resistance} ohm, I = {current} A
    </p>
  );
}§

Vanhempi, joka käyttää sitä, näyttää tältä.

§<Reading voltage={12} resistance={220} />§

§export function Reading§ esittelee yhden komponentin. Englanninkielinen nimi alkaa isolla kirjaimella. export tekee nimestä saatavan muille tiedostoille.

Parametrilista §{ voltage, resistance }§ on purku. React välittää yhden olion. Aaltosulkeet nostavat kaksi kenttää. Funktion sisällä voltage ja resistance ovat arvot, jotka vanhempi lähetti. Kyse ei ole kahdesta erillisestä parametrista. Kyse on lyhyemmästä tavasta lukea olio.

§const current§ laskee virran tälle renderöinnille. Ehto käyttää ternääriä. Jos resistance on 0, current on null, koska nollalla jako ei ole lukema. Muuten current on voltage jaettuna resistancella. Jännite, jonka näytät, on suure U, ja sen viereen kirjoittamasi yksikkö on V. Resistanssi on R, tässä lauseessa ohm. Virta on I, ampeereina, merkintä A.

§return§ palauttaa yhden kappaleen. Yksi vanhempi, yksi ajatus. Teksti sekoittaa kiinteitä merkkejä ja JavaScript-lausekkeita aaltosulkeiden sisällä. §{voltage}§ tarkoittaa: laske muuttuja ja pane arvo kuvaukseen. Samoin resistance ja current. Et rakenna kappaletta merkkijonojen yhdistelyllä ja innerHTML:llä.

Vanhemman tunnisteessa §voltage={12}§ välittää luvun 12. Aaltosulkeet merkitsevät JavaScript-lauseketta. §resistance={220}§ välittää luvun 220. Lainatut attribuutit ovat merkkijonoille. Luvut kuuluvat sulkeisiin, jotta ne pysyvät lukuina. Jos kirjoittaisit voltage="12" lainausmerkein, välittäisit merkit 1 ja 2, eikä jako tarkoittaisi sitä mitä luulet.

Kun React tarvitsee käyttöliittymän, se kutsuu Readingiä sillä props-oliolla. Funktio palauttaa kappaleen. React maalaa sen. Näillä luvuilla tuloksena voi olla kappale, jonka teksti näyttää U = 12 V, R = 220 ohm ja I:n arvona 12 jaettuna 220:lla, yksikkönä A.

## Helpot virheet

- Sijoitus nimeen voltage tai resistance Readingin sisällä. Propsit ovat vain luettavia. Laske uusi const.
- Luvun aaltosulkeiden unohtaminen tai lainausmerkit luvun ympärille ja sen jälkeen jako. Tiedä, minkä tyyppisen arvon välitit.
- Jako, kun resistance on 0. Näyte käyttää silloin nullia. Älä näytä tekaistua virtaa.
- Propsien kohtelu globaaleina. Vain vanhempi, joka kirjoittaa tunnisteen, välittää ne. Toinen komponentti ei näe niitä, ellet välitä niitä eteenpäin.
- JavaScript-lause sinne, mihin kuuluu lauseke. JSX:n sulkeissa tarvitaan arvo, kuten voltage tai current, ei if-lausetta.
- Kenttien lukeminen ilman purkua ja väärä nimi. Jos et pura, olio on props ja kenttä on props.voltage. Valitse yksi tyyli. Tämä oppitunti käyttää purkua.
- Odotus, että lapsi muuttaa vanhemman muuttujia sijoituksella. Se ei voi. Data tulee alaspäin. Myöhemmät oppitunnit näyttävät, miten vanhempi muuttaa omaa tilaansa.

>> Propsit ovat const-syötteitä tälle renderöinnille. Lapsi kuvaa. Vanhempi päättää luvut.

## Toinen esimerkki

Badge on pieni komponentti, jolla on yksi tekstiprop.

§export function Badge({ label }) {
  return <span className="badge">{label}</span>;
}§

Vanhempi kirjoittaa §<Badge label="DC" />§. Lainausmerkit välittävät merkkijonon. Badge ei mittaa mitään. Se palauttaa span-elementin, jonka lapset ovat label. className on CSS-luokka, koska class on varattu. Tämä on eri ajatus kuin Reading. Käytä Badgea, kun tarvitset vain lyhyen nimikkeen. Käytä Readingiä, kun tarvitset U:n, R:n ja I:n. Älä lisää virtakaavaa Badgeen. Yksi komponentti, yksi ajatus.

### Luvut ja yksiköt sivulla

Kuvittele vanhempi, joka välittää jännitteeksi 12 ja resistanssiksi 220. Reading laskee virran jakolaskulla. Kappaleessa suure U näkyy lukuna 12 ja yksikkönä V. R näkyy lukuna 220 ja sanana ohm. I näkyy osamääränä ja kirjaimena A. Jos vastus puuttuu ja resistance on 0, current on null, ja kappale näyttää nullin tekstinä, ellei myöhempi ehto piilota sitä. Tämän oppitunnin näyte ei vielä haaraudu sanoihin. Se näyttää arvon. Haara on oma oppituntinsa. Siksi luet nullin tässä merkkinä kelvottomasta jaosta, et suomenkielisenä virheilmoituksena.

Tarkista myös tyyppi. Luku 12 aaltosulkeissa pysyy lukuna, joten jako on jakolasku. Lainausmerkit tekisivät siitä merkkijonon, ja JavaScript yhdistelisi tai pakottaisi arvoja tavalla, joka ei ole piirin lasku. Sama koskee tulosta. current on luku tai null, ei valmis lause. Lauseen kiinteät osat, kuten U = ja V, ovat JSX:n tekstiä laskujen ympärillä. Älä rakenna koko lausetta yhdessä merkkijonossa ja palauta sitä innerHTML:nä. Palauta kappale, jonka seassa on lausekkeita.

Badge muistuttaa erosta. label="DC" on merkkijono, koska nimike on tekstiä, ei jaettava suure. DC ei ole jännite U eikä yksikkö V. Jos myöhemmin näytät badgessa jännitteen, välitä luku sulkeissa ja kirjoita yksikkö V tekstinä tunnisteen viereen. Pidä yksi ajatus komponentissa: Badge nimikoi, Reading laskee.

## Miten tarkistat

Tarkistat näytteen lukemalla. Varmista, että parametrilista purkaa voltagen ja resistancen. Varmista, että current on null, kun resistance on 0, ja muuten voltage jaettuna resistancella. Varmista, että kappale sijoittaa jokaisen arvon JavaScript-lausekkeeksi aaltosulkeiden sisään ja että arvojen ympärillä suure on U ja yksikkö on V. Varmista, että vanhempi välittää luvut sulkeissa, ei lainattuina merkkijonoina. Jos komponentti olisi sivulla, käyttöliittymä päivittyisi, kun vanhempi renderöisi Readingin uusilla luvuilla. React kutsuisi funktion uudelleen, saisi uuden kappaleen ja maalaisi sen. Et kysele DOMia Readingin sisällä tarkistaaksesi laskun. Paluuarvo on tarkistus, jonka näet tiedostossa. Sivun päivitys on se, mitä React tekisi sillä.

## Mitä tämä ei ole

Propsit eivät ole globaaleja muuttujia. Ne eivät ole piilokanava tiedostojen välillä. Ne ovat tämän kutsun argumenttiolio. Propsit eivät ole HTML-attribuutteja oikeassa DOM-solmussa, ennen kuin React luo solmun. voltage={12} Readingissä ei tarkoita, että selaimella olisi jo attribuutti nimeltä voltage. Se tarkoittaa, että props-oliolla on kenttä. Propsit eivät ole C++:n viiteparametreja, jotka ylikirjoitat lähettääksesi tuloksen takaisin. Jos vanhempi tarvitsee uuden jännitteen, vanhempi muuttaa sitä, mitä se välittää. Tämä oppitunti ei tallenna propseja eikä muunna niitä.`,
    en: `## What props are

Arguments to a component arrive as one object called [[props]]. You do not list separate C++-style parameters that React calls one by one. React always passes a single object. You may read fields from that object. The usual way in this course is destructuring in the parameter list: the names voltage and resistance come out of the object and become local bindings. Those bindings are inputs for this render. They are read-only. Think of them as const parameters. You may use them. You do not assign a new number to voltage inside the child.

The parent decides the values. The parent writes a JavaScript expression inside curly braces when the value is a number. A string can be a quoted attribute, the way HTML quotes text. The child receives whatever the parent passed and returns JSX that describes the reading. JSX is still HTML-like syntax inside JavaScript, and it still becomes function calls. Props do not skip that step. They only fill the description with data.

### Compared with C++

In C++ you might write a function that takes double voltage and double resistance. The caller passes two arguments. Inside, you can compute current if you are careful about division by zero. A component is similar in the arithmetic and different in the packaging. There is one parameter, the props object, even when you immediately destructure two fields. You return a description of a paragraph. You do not print the numbers with cout. If you assigned to the parameter in C++, you would only change a local copy unless you used a reference. In React you treat props as immutable. Assigning to voltage would fight the model. The parent owns the data. The child computes and describes.

A C++ function can store the arguments in a member and change them later. This lesson does not do that. There is no member. The numbers live for this call. The next call may bring different numbers, and the function runs again from the top.

### Compared with plain HTML

In plain HTML a paragraph is fixed text. You can type U = 12 V and it never changes unless you edit the file. A component with props is a pattern. The same Reading function can describe many measurements because the parent passes different voltage and resistance values. The tags still look like HTML. The difference is the expressions inside curly braces. Those expressions are JavaScript. They are not extra HTML attributes you invent for the browser. React uses the returned description to create real DOM nodes later. Until then, voltage is not an attribute sitting on a live element. It is a field of the props object.

## The sample, line by line

§export function Reading({ voltage, resistance }) {
  const current = resistance === 0 ? null : voltage / resistance;
  return (
    <p>
      U = {voltage} V, R = {resistance} ohm, I = {current} A
    </p>
  );
}§

The parent that uses it looks like this.

§<Reading voltage={12} resistance={220} />§

§export function Reading§ declares one component. The English name starts with a capital letter. export makes the name available to other files.

The parameter list §{ voltage, resistance }§ is destructuring. React passes one object. The braces pull out the two fields. Inside the function, voltage and resistance are the values the parent sent. This is not two separate parameters. It is a shorter way to read the object.

§const current§ computes the current for this render. The condition uses a ternary. If resistance is 0, current is null, because division by zero is not a reading. Otherwise current is voltage divided by resistance. The quantity you display as voltage is U, and the unit you write next to it is V. Resistance is R, in ohm in this sentence. Current is I, in amperes, written A.

The §return§ hands back one paragraph. One parent, one idea. The text mixes fixed characters and JavaScript expressions inside curly braces. §{voltage}§ means: evaluate the variable and put the value in the description. Same for resistance and current. You do not build this paragraph with string concatenation and innerHTML.

In the parent tag, §voltage={12}§ passes the number 12. The curly braces mark a JavaScript expression. §resistance={220}§ passes 220. Quoted attributes are for strings. Numbers belong in braces so they stay numbers. If you wrote voltage="12" with quotes, you would pass the characters 1 and 2, and the division would not mean what you think.

When React needs the UI, it calls Reading with that props object. The function returns the paragraph. React paints it. A possible result with these numbers is a paragraph whose text shows U = 12 V, R = 220 ohm, and I equal to 12 divided by 220 A.

## Easy mistakes

- Assigning to voltage or resistance inside Reading. Props are read-only. Compute a new const instead.
- Forgetting the curly braces around a number, or putting quotes around a number and then dividing. Know which kind of value you passed.
- Dividing when resistance is 0. The sample uses null for that case. Do not display a fake current.
- Treating props as globals. Only the parent that writes the tag passes them. Another component does not see them unless you pass them on.
- Writing a JavaScript statement where an expression belongs. Inside the braces of JSX you need a value, such as voltage or current, not an if statement.
- Reading fields without destructuring and then using the wrong name. If you do not destructure, the object is props, and the field is props.voltage. Pick one style and keep it. This lesson uses destructuring.
- Expecting the child to change the parent's variables by assigning. It cannot. Data comes down. Later lessons show how a parent changes its own state.

>> Props are const inputs for this render. The child describes. The parent decides the numbers.

## A second example

A badge is a tiny component with one text prop.

§export function Badge({ label }) {
  return <span className="badge">{label}</span>;
}§

The parent writes §<Badge label="DC" />§. The quotes pass a string. Badge does not measure anything. It returns a span whose children are the label. className is the CSS class, because class is reserved. This is a second idea, separate from Reading. Use Badge when you only need a short label. Use Reading when you need U, R, and I. Do not add the current formula to Badge. One component, one idea.

## How you check it

You check the sample by reading. Confirm that the parameter list destructures voltage and resistance. Confirm that current is null when resistance is 0, and voltage divided by resistance otherwise. Confirm that the paragraph places each value in a JavaScript expression inside curly braces, and that the prose around those values names U and the unit V. Confirm that the parent passes numbers in braces, not quoted strings. If this component were on the page, the UI would update when the parent rendered Reading with new numbers. React would call the function again, get a new paragraph, and paint that paragraph. You do not query the DOM inside Reading to check the math. The return value is the check you can see in the file. The page update is what React would do with it.

## What this is not

Props are not global variables. They are not a hidden channel between files. They are the argument object for this call. Props are not HTML attributes on a real DOM node until React creates one. Writing voltage={12} on Reading does not mean the browser already has an attribute named voltage. It means the props object has a field. Props are not C++ reference parameters that you overwrite to send a result back. If the parent needs a new voltage, the parent changes what it passes. This lesson does not store props, and it does not mutate them.`,
  },

  tila: {
    fi: `## Mitä tila on

[[Tila]] on muisti, joka kuuluu yhdelle komponentin ilmentymälle. Hook useState antaa arvon ja asettajan. Kutsut sitä komponentin alussa. Kutsu palauttaa taulukon, jossa on kaksi alkiota, joten kirjoitat purkusijoituksen: ensimmäinen nimi on nykyinen arvo, toinen nimi on funktio, joka pyytää Reactia tallentamaan uuden arvon ja renderöimään uudelleen. Näytteessä nimet ovat count ja setCount, ja ensimmäinen arvo on 0.

Et muuta countia suoraan. Count on tämän renderöinnin arvo. Jos kirjoitat sijoituksen nimeen count, seuraava maalaus ei luota siihen sijoitukseen. setCount on pyyntö. React muistaa arvon renderöintien välillä tälle ilmentymälle. Tavallinen paikallinen muuttuja ei toimi niin. Paikallinen muuttuja syntyy, kun funktio käy, ja se heitetään pois, kun funktio palaa. Seuraava renderöinti alkaa alusta. Tila on se, miten luku säilyy.

Kun seuraava arvo riippuu edellisestä, välitä asettajalle funktio. Funktio saa edellisen arvon ja palauttaa seuraavan. Muoto on setCount ja nuolifunktio, jonka parametri on n ja joka palauttaa n + 1. Käytä sitä, kun monta päivitystä voisi perustua samaan vanhaan lukuun. Yksinkertainen muoto setCount(count + 1) riittää, kun tarvitset vain sen countin, jonka jo näet tässä renderöinnissä.

### Verrattuna C++:aan

C++-luokka voi pitää jäsenen ja muuttaa sitä. Voit kirjoittaa count++ metodin sisällä ja odottaa, että jäsen pitää uuden luvun. Reactin tila ei ole se jäsen. Komponentti on yhä funktio, ei luokka. Muistettu arvo elää Reactissa, sidottuna tähän kohtaan käyttöliittymässä. Et kasvata jäsentä. Kutsut asettajaa ja annat Reactin kutsua funktiotasi uudelleen uudella arvolla. Vanhan renderöinnin muuttujat ovat poissa.

Jos olet tottunut silmukkaan, joka muuntaa paikallista ja tulostaa jokaisen askeleen coutilla, pysähdy ennen kuin kopioit kaavan. Renderöinti ei ole silmukka, jota ohjaat komponentin sisällä. Yksi funktion kutsu kuvaa käyttöliittymän yhdelle arvolle. Asettaja ajastaa toisen kutsun.

### Verrattuna pelkkään HTML:ään

Staattinen HTML-painike näyttää tekstin, jonka kirjoitit. Napsautus ei tee mitään, ellet liitä skriptiä. Tila on Reactin paikka sille, mitä napsautuksen pitää muuttaa. Näytteen painike näyttää countin, koska JSX sisältää JavaScript-lausekkeen aaltosulkeiden sisällä. Kun arvo muuttuu, React kutsuu komponenttia uudelleen ja lauseke lukee uuden countin. Et etsi painiketta kyselyllä etkä muokkaa sen tekstisolmua. Kuvaus muuttuu, ja React maalaa.

### Vanhempi omistaa jaetun tilan

Jos kaksi komponenttia tarvitsee saman arvon, vanhemman pitää omistaa se. Tämä on vain osoitus, ei koko oppitunti. Tilan nosto on myöhempi vaativampi oppitunti. Pidä toistaiseksi tila siinä komponentissa, joka renderöi sen. Jos sisaruskin tarvitsee luvun, siirrä useState-kutsu ylös vanhemmalle ja välitä arvo alas propseina. Älä luo kahta riippumatonta tilaa ja toivo, että ne pysyvät samoina.

## Näyte rivi riviltä

§import { useState } from "react";
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}§

§import { useState } from "react"§ tuo funktion useState tähän tiedostoon. Ilman importia nimeä ei ole. Tämä on ensimmäinen oppitunti, joka käyttää hookia. Komponenttioppitunti ei käyttänyt.

§export function Counter§ on komponentti. Nimi alkaa isolla kirjaimella. Se ei ota propseja. Sen muisti on sisäinen.

§const [count, setCount] = useState(0)§ kutsuu hookia. Argumentti 0 on alkutila, ja sitä käytetään ensimmäisessä renderöinnissä. Taulukossa on nykyinen count ja asettaja. Hakasulkeet vasemmalla ovat taulukon purku, eivät JSX:ää. Järjestys merkitsee. Arvo tulee ensin, asettaja toisena. Älä vaihda nimiä.

§return§ kuvaa yhden painikkeen. Se on se yksi vanhempi elementti.

§onClick§ on tapahtumaprop. Arvo on nuolifunktio. React kutsuu sitä myöhemmin, kun käyttäjä napsauttaa. Runko pyytää setCountia tallentamaan count + 1. Tämä oppitunti näyttää yksinkertaisen muodon. Tapahtumaoppitunti selittää, miksi välität funktion etkä kutsu sitä renderöinnin aikana.

§{count}§ on JavaScript-lauseke aaltosulkeiden sisällä. Se on painikkeen lapsi. Käyttäjä näkee luvun. Ensimmäinen renderöinti näyttää 0. Napsautuksen jälkeen React renderöi uudelleen ja painike näyttää seuraavan kokonaisluvun.

Tässä näytteessä ei ole jännitettä. Ajatus on muisti, ei piiri. Toinen esimerkki tuo U:n takaisin.

## Helpot virheet

- Kirjoitat count = count + 1 etkä koskaan kutsu setCountia. Paikallinen sijoitus kuolee renderöinnin mukana. Sivu jää vanhaan lukuun.
- Kutsut useStatea ehdon tai silmukan sisällä. Kutsu se komponentin ylätasolla, samassa järjestyksessä joka kerta. Näyte tekee niin.
- Vaihdat parin, jolloin asettajan nimessä on luku. Silloin napsautus epäonnistuu.
- Odotat, että paikallinen let count muistaa napsautuksen. Se nollautuu aina, kun Counter käy.
- Kutsut asettajaa renderöinnin aikana, napsautusfunktion ulkopuolella. Se pyytää Reactia päivittämään kesken renderöinnin. Pane asettaja tapahtumafunktioon.
- Käytät monta useState-kutsua matkiaksesi C++-oliota, jonka julkisia kenttiä muutat. Pidä selvä arvo ja asettaja. Älä kurota Reactin sisään ja muuta tallennettua lukua paikallaan.
- Unohdat importin. useState ei ole globaali tässä tiedostossa.

>> setCount pyytää Reactia renderöimään uudelleen. Sijoitus nimeen count ei pyydä.

## Toinen esimerkki

Jännitesäätö voi alkaa arvosta 12 V ja hypätä arvoon 5 V, kun painiketta napsautetaan.

§import { useState } from "react";
export function Supply() {
  const [voltage, setVoltage] = useState(12);
  return (
    <button onClick={() => setVoltage(5)}>
      U = {voltage} V
    </button>
  );
}§

Tila alkaa luvusta 12. Painikkeen teksti näyttää U:n ja yksikön V lausekkeella aaltosulkeiden sisällä. Napsautuksen käsittelijä kutsuu setVoltagea luvulla 5, vakiona seuraavana arvona, koska seuraava jännite ei riipu edellisestä. Napsautuksen jälkeen React renderöi Supplyn uudelleen ja painike näyttää U = 5 V. Tämä komponentti omistaa jännitteen. Lapsi, joka vain näyttää U:n, saisi voltagen propina. Älä pidä toista kopiota U:sta sen lapsen sisällä.

### Muisti ja paikallinen muuttuja

Lue Counter kahdesti peräkkäin mielessäsi. Ensimmäisellä kerralla useState palauttaa 0, koska alkuarvo on 0. Painikkeen lapsi on lauseke, joka lukee countin, joten kuvaus sanoo, että käyttäjä näkee 0. Paikallinen nimi count elää vain tämän kutsun ajan. Jos kirjoittaisit sen alle toisen rivin, joka kasvattaa paikallista muuttujaa, paluuarvo olisi jo rakennettu tai se ei silti olisi Reactin muisti. Vain setCount kertoo Reactille, että seuraavan kutsun count on eri luku.

Toisella kutsulla, napsautuksen jälkeen, count on 1. Funktio ei jatka siitä, mihin edellinen kutsu jäi, kuten C++-metodi jatkaisi jäsenen päältä. Funktio alkaa alusta, mutta useState antaa muistetun arvon. Siksi alkuargumentti 0 ei palaa joka kerralla. Se käytetään vain, kun ilmentymällä ei vielä ole muistia. Jos komponentti poistuu sivulta ja tulee takaisin uutena ilmentymänä, muisti alkaa taas nollasta. Se ei ole globaali laskuri koko välilehdelle.

Supply opettaa saman jännitteellä. Ensimmäinen kuvaus sisältää tekstin U = 12 V. setVoltage(5) ei muuta jo palautettua kuvausta jälkikäteen. Se pyytää uuden renderöinnin, jonka kuvauksessa lauseke lukee 5 ja teksti sanoo U = 5 V. Suure on U ja yksikkö on V molemmissa kuvauksissa. Luku niiden välissä tulee tilasta. Jos kahden komponentin pitää näyttää sama U, nosta tila vanhemmalle. Yksi kappale riittää tästä säännöstä. Noston yksityiskohdat tulevat myöhemmin.

## Miten tarkistat

Tarkistat näytteen lukemalla. Varmista import, taulukon purku, alkuarvo 0 ja se, että napsautus kutsuu setCountia eikä sijoita nimeen count. Varmista, että painikkeen lapsi on lauseke, joka lukee countin. Jos komponentti olisi sivulla, käyttöliittymä päivittyisi napsautuksen jälkeen: React tallentaisi seuraavan luvun ja kutsuisi Counteria uudelleen, ja painikkeen teksti vaihtuisi. Et tutki C++-jäsentä debuggerissa. Luet asettajan ja luotat seuraavaan renderöintiin. Sama lukeminen tarkistaa Supplyn: ensimmäinen maalaus näyttää U = 12 V, ja napsautus maalaisi U = 5 V.

## Mitä tämä ei ole

Tila ei ole C++-jäsen, jota muutat. Tila ei ole paikallinen muuttuja eikä globaali. Tila ei ole props. Propsit tulevat vanhemmalta ja ovat tässä vain luettavia. Tilan muistaa React tälle ilmentymälle. Tila ei ole DOM-teksti. Teksti on se, mitä näet, kun React on maalannut kuvauksen. Tekstisolmun muuttaminen käsin riitelisi seuraavan renderöinnin kanssa. Tämä oppitunti ei opeta efektejä, eikä se opeta nostoa pidemmälle kuin jo sanottu sääntö: jaettu data kuuluu vanhemmalle.`,
    en: `## What state is

[[State]] is memory that belongs to one component instance. The hook useState gives you a value and a setter. You call it at the top of the component. The call returns an array with two items, so you write a destructuring assignment: the first name is the current value, the second name is the function that asks React to store a new value and render again. In the sample those names are count and setCount, and the first value is 0.

You do not change count directly. Count is the value for this render. If you write an assignment to count, the next paint will not trust that assignment. setCount is the request. React remembers the value between renders for this instance. A plain local variable does not work that way. A local variable is created when the function runs and thrown away when the function returns. The next render starts again. State is how the number survives.

When the next value depends on the previous one, pass a function to the setter. The function receives the previous value and returns the next one. That form is setCount with an arrow function of n that returns n + 1. Use it when several updates might be based on the same old number. The simple form setCount(count + 1) is enough when you only need the count you already see in this render.

### Compared with C++

A C++ class can keep a member and mutate it. You might write count++ inside a method and expect the member to hold the new number. React state is not that member. The component is still a function, not a class. The remembered value lives in React, tied to this position in the UI. You do not increment a member. You call the setter and let React call your function again with the new value. The old render's variables are gone.

If you are used to a loop that mutates a local and prints each step with cout, stop before you copy that pattern. Rendering is not a loop you control inside the component. One call of the function describes the UI for one value. The setter schedules another call.

### Compared with plain HTML

A static HTML button shows the text you typed. Clicking it does nothing unless you attach a script. State is the React place to keep what the click should change. The button in the sample shows count because the JSX contains a JavaScript expression inside curly braces. When the value changes, React calls the component again and the expression reads the new count. You do not find the button with a query and edit its text node. The description changes, and React paints.

### A parent owns shared state

If two components need the same value, the parent should own it. This is only a pointer, not the whole lesson. Lifting state is a later senior lesson. For now, keep state in the component that renders it, and if a sibling also needs the number, move the useState call up to the parent and pass the value down as props. Do not create two independent states and hope they stay equal.

## The sample, line by line

§import { useState } from "react";
export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}§

§import { useState } from "react"§ brings the function useState into this file. Without the import, the name does not exist. This is the first lesson that uses a hook. The component lesson did not.

§export function Counter§ is the component. The name starts with a capital letter. It takes no props. Its memory is internal.

§const [count, setCount] = useState(0)§ calls the hook. The argument 0 is the initial state, used on the first render. The array has the current count and the setter. Square brackets on the left are array destructuring, not JSX. Order matters. The value comes first, the setter second. Do not swap the names.

The §return§ describes one button. That is the one parent element.

§onClick§ is the event prop. The value is an arrow function. React will call that function later, when the user clicks. The body asks setCount to store count + 1. This lesson shows the simple form. The event lesson explains why you pass a function and do not call it while rendering.

§{count}§ is a JavaScript expression inside curly braces. It is the button's child. The user sees the number. The first render shows 0. After a click, React renders again and the button shows the next integer.

There is no voltage in this sample. The idea is the memory, not the circuit. The second example brings U back.

## Easy mistakes

- Writing count = count + 1 and never calling setCount. The local assignment dies with the render. The page stays on the old number.
- Calling useState inside a condition or a loop. Call it at the top level of the component, in the same order every time. This sample does that.
- Swapping the pair, so the setter name holds the number. Then a click will fail.
- Expecting a local let count to remember the click. It will reset whenever Counter runs.
- Calling the setter during render, outside the click function. That asks React to update while it is already rendering. Put the setter in the event function.
- Using many useState calls to imitate a C++ object with public fields you mutate. Prefer a clear value and a setter. Do not reach into React and change the stored number in place.
- Forgetting the import. useState is not a global in this file.

>> setCount asks React to render again. Assigning to count does not.

## A second example

A voltage control can start at 12 V and jump to 5 V when a button is clicked.

§import { useState } from "react";
export function Supply() {
  const [voltage, setVoltage] = useState(12);
  return (
    <button onClick={() => setVoltage(5)}>
      U = {voltage} V
    </button>
  );
}§

The state starts at 12. The button text shows U and the unit V through an expression inside curly braces. The click handler calls setVoltage with 5, a constant next value, because the next voltage does not depend on the previous one. After the click, React renders Supply again and the button shows U = 5 V. This component owns the voltage. A child that only displays U would receive voltage as a prop. Do not also keep a second copy of U inside that child.

## How you check it

You check the sample by reading. Confirm the import, the array destructuring, the initial 0, and that the click calls setCount rather than assigning to count. Confirm that the button child is the expression that reads count. If the component were on the page, the UI would update after the click: React would store the next number and call Counter again, and the button label would change. You do not inspect a C++ member in a debugger. You read the setter and you trust the next render. The same reading checks Supply: the first paint shows U = 12 V, and a click would paint U = 5 V.

## What this is not

State is not a C++ member you mutate. State is not a local variable, and it is not a global. State is not props. Props come from the parent and are read-only here. State is remembered by React for this instance. State is not the DOM text. The text is what you see after React paints the description. Changing the text node by hand would fight the next render. This lesson does not teach effects, and it does not teach lifting beyond the one rule already stated: shared data belongs to the parent.`,
  },

  tapahtuma: {
    fi: `## Mikä tapahtumankäsittelijä on

Tapahtuma on tapa sanoa, mitä pitää tapahtua myöhemmin, kun käyttäjä toimii. Reactissa välität funktion propille, jonka nimi alkaa on-etuliitteellä, esimerkiksi onClick. onClickin arvon pitää olla funktio. React kutsuu sitä, kun napsautus tapahtuu. Välität funktion. Et kutsu sitä, kun komponentti renderöi. Oikea muoto on onClick={onAdd}. Väärä muoto on onClick={onAdd()}, koska sulkeet kutsuvat onAddin heti, renderöinnin aikana, ja prop saa sen, mitä onAdd palautti, usein ei mitään käyttökelpoista.

Tapahtumaolio, jonka React antaa funktiolle, on synteettinen tapahtuma. Se näyttää selaimen tapahtumalta ja käärii oikean tapahtuman, jotta käsittelijäsi voi pysyä samana eri selaimissa. Voit ohittaa sen, kun napsautus ei tarvitse lisädataa. Kun tarvitset arvon, kääri kutsu. Nuolifunktio voi sulkea sisäänsä luvun, jonka haluat: onClick ja nuolifunktio, joka kutsuu onAddia luvulla 1. Nuolifunktio on se, minkä välität. onAddin kutsu odottaa sen sisällä napsautukseen asti.

Nimeä funktio handleClick, kun se on paikallinen käsittelijä, tai onAdd, kun se on prop, joka tarkoittaa: vanhempi, lisää. Nimen pitää sanoa, mitä tapahtuu. JSX näyttää yhä HTML:ltä, ja siitä tulee yhä funktiokutsuja. Käsittelijä ei ole JavaScript-merkkijono HTML-attribuutin sisällä. Se on oikea funktioarvo props-oliossa.

### Verrattuna C++:aan

C++ ei renderöi painikkeita, mutta tunnet takaisinkutsut. Funktio-osoitin tai funktio, jonka välität toiselle funktiolle, on sama ajatus: joku muu kutsuu sinua myöhemmin. Et kutsuisi takaisinkutsua sillä hetkellä, kun rekisteröit sen, ellet todella halua työtä nyt. onClick={onAdd()} on se varhainen kutsu. Se on tässä bugi, ei tyylivalinta. Kuvauksen palauttaminen komponentista on yhä eri asia kuin cout. Käsittelijä ei maalaa. Se pyytää työtä. Jos työ muuttaa tilaa, React renderöi uudelleen ja maalaa uudesta kuvauksesta.

### Verrattuna pelkkään HTML:ään

Pelkässä HTML:ssä saatat kirjoittaa onclick-attribuutin tekstinä tai kutsua addEventListeneriä skriptissä. Ne ovat selaimen työkaluja. Komponentissa et kirjoita addEventListeneriä funktion runkoon. Runko käy joka renderöinnillä. Sinne lisätty kuuntelija kasaantuisi: jokainen renderöinti lisäisi uuden, ja yksi napsautus ajaisi myös vanhat käsittelijät. Efektit, jotka ovat myöhempi paikka tilauksille, eivät ole tämä oppitunti. Reactin tapa näytteessä on onClick-prop. React kiinnittää kuuntelijan ja poistaa sen, kun se maalaa.

preventDefault on olemassa lomakkeita varten. Jos käsittelijä saa tapahtuman, se voi kutsua preventDefaultia, jotta selain ei tee oletustoimea, kuten lähetä lomaketta ja lataa sivua uudelleen. Tämä on ennakko, ei lomakeoppitunti. Painike, joka ei ole lomakkeen sisällä, ei usein tarvitse preventDefaultia. Älä ripottele sitä joka napsautukseen ilman syytä.

## Näyte rivi riviltä

§export function Button({ onAdd }) {
  return <button onClick={onAdd}>Lisää</button>;
}§

§export function Button§ on yksi komponentti. Iso kirjain merkitsee sen komponentiksi. Sillä on yksi prop, onAdd, joka otetaan props-oliosta purkamalla. onAdd on funktio, jonka vanhempi antaa. Button ei tiedä, miten lisääminen toimii. Se vain kutsuu funktiota, kun käyttäjä napsauttaa.

§return§ kuvaa yhden button-elementin. Ylimääräistä käärettä ei ole. Painikkeen teksti on Lisää, suomen kielen sana, jota kurssi käyttää lisäämiselle.

§onClick={onAdd}§ välittää funktion itsensä. onAddin perässä ei ole sulkeita. Aaltosulkeet ovat JavaScript-lauseke JSX:n sisällä. Lausekkeen arvo on funktio. Kun käyttäjä napsauttaa, React kutsuu onAddia. Jos olisit kirjoittanut sulkeet, React kutsuisi onAddia renderöinnin aikana ja välittäisi paluuarvon onClickille.

Vanhempi voi kirjoittaa §<Button onAdd={handleAdd} />§. handleAdd elää vanhemmassa. Napsautus kulkee painikkeesta siihen funktioon. Jos vanhempi tarvitsee luvun, Button voi kääriä kutsun sen sijaan, että välittäisi onAddin suoraan. Se on toinen esimerkki.

## Helpot virheet

- Kirjoitat onClick={onAdd()} sulkeineen. Funktio käy renderöinnin aikana. Painike ei ehkä toimi, ja setState onAddin sisällä voi yllättää.
- Kirjoitat onClick={onAdd(1)} samasta syystä. Kutsu tapahtuu nyt. Kääri se: onClick ja nuolifunktio, joka kutsuu onAddia luvulla 1.
- Laitat lainausmerkit käsittelijän ympärille kuin se olisi HTML-tekstiä, esimerkiksi onClick="onAdd". JSX haluaa funktion, ei koodimerkkijonoa.
- Kutsut addEventListeneriä komponentin rungossa. Kuuntelijat kasaantuvat. Käytä onClick-propia.
- Nimeät propin click tai handler ilman vihjettä. Käytä onAdd tai handleClick, jotta seuraava lukija näkee toiminnon.
- Unohdat, että synteettinen tapahtuma ei ole paikka jännitteelle. Lue tarvitsemasi ja päivitä sitten tila tai kutsu vanhempaa. Älä säilytä tapahtumaa myöhemmäksi. React käyttää synteettistä tapahtumaa uudelleen, ja turvallinen tapa on käyttää tapahtumaa vain käsittelijän sisällä.
- Estät oletuksen tavallisessa painikkeessa, jolla ei ole oletusta, josta välität, ja debugaat sitten lomaketta, jota sinulla ei ole.

>> Välitä funktio. Älä kutsu sitä renderöinnin aikana.

## Toinen esimerkki

Painike, joka lisää yhden voltin, käärii argumentin.

§export function AddVolt({ onAdd }) {
  return (
    <button onClick={() => onAdd(1)}>
      Lisää 1 V
    </button>
  );
}§

Teksti sanoo Lisää 1 V. Mielessä oleva suure on jännite U, ja yksikkö on V. Nuolifunktio välittää luvun 1 onAddille. Vanhempi voi lisätä sen 1:n tilaansa U:ta varten. AddVolt ei omista jännitettä. Se vain ilmoittaa napsautuksen. Kääre on uusi funktio joka renderöinnillä, mikä on tässä normaalia. Älä kutsu onAdd(1) rakentaessasi JSX:ää. Sulkeet pysyvät nuolen rungossa, jossa ne käyvät myöhemmin.

### Napsautus ei ole vielä maalaus

Lue Button ja kysy, milloin onAdd käy. Se ei käy, kun React kutsuu Buttonia kuvatakseen painikkeen. Se käy, kun käyttäjä myöhemmin napsauttaa. Siihen asti kuvaus on vain painike, jonka teksti on Lisää. Sivu ei vaihda jännitettä pelkästään siksi, että prop on olemassa. Joku käsittelijän päässä pitää kutsua asettajaa tai muuten pyytää uutta dataa. Jos handleAdd ei muuta tilaa eikä vaihda propseja, seuraava kuvaus on sama ja maalaus näyttää samalta.

AddVoltissa kääre on tärkeää luvun takia. Haluat välittää 1, et koko tapahtumaa. Nuolifunktio ei ota tapahtumaa vastaan, koska se ei tarvitse sitä. Se kutsuu onAddia luvulla 1. Luku ei ole yksikkö. Yksikkö V on painikkeen tekstissä, sanoissa Lisää 1 V. Älä lähetä merkkijonoa "1 V" laskettavaan tilaan. Lähetä luku 1, ja anna sen komponentin, joka omistaa U:n, näyttää yksikkö V omassa kuvauksessaan. Näin tapahtuma ja näyttäminen pysyvät eri töinä.

Jos painike olisi lomakkeessa ja sen tyyppi lähettäisi lomakkeen, selaimen oletus lataisi sivun uudelleen ja pyyhkisi Reactin muistin. Silloin käsittelijä, joka saa tapahtuman, kutsuisi preventDefaultia ennen kuin se pyytää tilan päivitystä. Tavallinen Lisää-painike näytteessä ei ole se tapaus. Älä lisää preventDefaultia tottumuksesta. Lisää se, kun oletus oikeasti haittaa.

## Miten tarkistat

Tarkistat näytteen lukemalla. Varmista, että onClick saa onAddin ilman kutsun sulkeita. Varmista, että näkyvä teksti on Lisää. Varmista, että AddVolt käärii onAdd(1):n nuolifunktion sisään ja että teksti mainitsee 1 V. Jos painike olisi sivulla, käyttöliittymä päivittyisi vain, jos käsittelijä muuttaisi tilaa tai vanhempi renderöisi uudelleen uusilla propseilla. Napsautus itsessään ei ole maalaus. React maalaa, kun data muuttuu. Et rekisteröi kuuntelijaa käsin etkä lokita DOM-solmua todistaaksesi propin. Prop on rekisteröinti. Sen lukeminen on tarkistus.

## Mitä tämä ei ole

Tapahtumaprop ei ole addEventListener, joka on kirjoitettu komponentin runkoon. Se kasaisi kuuntelijoita, ja efektit tulevat myöhemmin. Tapahtumaprop ei ole koodimerkkijono HTML-attribuutissa. Se ei ole C++-keskeytys, jonka sisällä muutat globaalia dataa ilman seuraavaa renderöintiä. Jos mikään ei tallenna uutta arvoa, sivun kuvaus ei muutu. Käsittelijä ei ole komponentti. Button on komponentti. onAdd on syöte. Tämä oppitunti ei rakenna lomaketta, ja preventDefault on vain nimetty työkalu, jota tarvitset, kun lomake muuten lataisi sivun uudelleen.`,
    en: `## What an event handler is

An event is a way to say what should happen later, when the user acts. In React you pass a function on a prop whose name starts with on, such as onClick. The value of onClick must be a function. React will call that function when the click happens. You pass the function. You do not call it while the component is rendering. The correct shape is onClick={onAdd}. The wrong shape is onClick={onAdd()} because the parentheses call onAdd immediately, during render, and the prop then receives whatever onAdd returned, often nothing useful.

The event object React hands to your function is a synthetic event. It looks like a browser event, and it wraps the real one so that your handler can stay the same across browsers. You can ignore it when the click needs no extra data. When you need a value, wrap the call. An arrow function can close over the number you want: onClick={() => onAdd(1)}. The arrow function is what you pass. The call to onAdd waits inside it until the click.

Name the function handleClick when it is the local handler, or onAdd when it is a prop that means "parent, please add". The name should say what will happen. JSX still looks like HTML, and it still becomes function calls. The handler is not a string of JavaScript inside an HTML attribute. It is a real function value in the props object.

### Compared with C++

C++ does not render buttons, but you do know callbacks. A function pointer, or a function you pass to another function, is the same idea: someone else will call you later. You would not call the callback at the moment you register it, unless you truly wanted the work now. onClick={onAdd()} is that early call. It is a bug here, not a style choice. Returning a description from a component is still different from cout. The handler does not paint. It asks for work. If that work changes state, React renders again and paints from the new description.

### Compared with plain HTML

In plain HTML you might write an onclick attribute as text, or you might call addEventListener in a script. Those are browser tools. In a component you do not write addEventListener in the function body. The body runs on every render. A listener added there would stack: each render adds another, and one click would run old handlers too. Effects, which are the later place for subscriptions, are not this lesson. The React way in the sample is the onClick prop. React attaches and clears the listener for you as it paints.

preventDefault exists for forms. If a handler receives the event, it can call preventDefault so the browser does not do its default action, such as submitting a form and reloading the page. This is a preview, not a form lesson. A button that is not inside a form often needs no preventDefault. Do not sprinkle it on every click without a reason.

## The sample, line by line

§export function Button({ onAdd }) {
  return <button onClick={onAdd}>Lisää</button>;
}§

§export function Button§ is one component. The capital letter marks it as a component. It has one prop, onAdd, taken from the props object by destructuring. onAdd is a function the parent provides. Button does not know how adding works. It only calls that function when the user clicks.

§return§ describes one button element. There is no extra wrapper. The text inside the button is Lisää, the Finnish word the course uses for add.

§onClick={onAdd}§ passes the function itself. There are no parentheses after onAdd. The curly braces are a JavaScript expression inside JSX. The expression's value is the function. When the user clicks, React calls onAdd. If you had written the parentheses, React would call onAdd during render and pass the return value to onClick.

The parent might write §<Button onAdd={handleAdd} />§. handleAdd lives in the parent. A click flows from the button to that function. If the parent needs a number, Button can wrap the call instead of passing onAdd directly. That is the second example.

## Easy mistakes

- Writing onClick={onAdd()} with parentheses. The function runs during render. The button may not work, and a setState inside onAdd can surprise you.
- Writing onClick={onAdd(1)} for the same reason. The call happens now. Wrap it: onClick={() => onAdd(1)}.
- Putting quotes around the handler as if it were HTML text, such as onClick="onAdd". JSX wants a function, not a string of code.
- Calling addEventListener inside the component body. Listeners stack. Use the onClick prop.
- Naming the prop click or handler with no hint. Prefer onAdd or handleClick so the next reader sees the action.
- Forgetting that the synthetic event is not the place to store your voltage. Read what you need, then update state or call the parent. Do not keep the event for later. React reuses the synthetic event system, and the safe habit is to use the event only inside the handler.
- Preventing default on a plain button that has no default you care about, and then debugging a form you do not have.

>> Pass the function. Do not call it during render.

## A second example

A button that adds one volt wraps the argument.

§export function AddVolt({ onAdd }) {
  return (
    <button onClick={() => onAdd(1)}>
      Lisää 1 V
    </button>
  );
}§

The label says Lisää 1 V. The quantity in mind is the voltage U, and the unit is V. The arrow function passes the number 1 to onAdd. The parent might add that 1 to its state for U. AddVolt does not own the voltage. It only reports the click. The wrapper is a new function on each render, which is normal here. Do not call onAdd(1) while building the JSX. The parentheses stay inside the arrow body, where they run later.

## How you check it

You check the sample by reading. Confirm that onClick receives onAdd with no call parentheses. Confirm that the visible label is Lisää. Confirm that AddVolt wraps onAdd(1) inside an arrow function and that the label mentions 1 V. If the button were on the page, the UI would update only if the handler changed state or the parent rendered again with new props. The click itself is not a paint. React paints after the data changes. You do not register a listener by hand and you do not log the DOM node to prove the prop. The prop is the registration. Reading it is the check.

## What this is not

An event prop is not addEventListener written in the component body. That would stack listeners, and effects come later. An event prop is not a string of code in an HTML attribute. It is not a C++ interrupt that you mutate global data inside, with no render to follow. If nothing stores a new value, the page description does not change. The handler is not the component. Button is the component. onAdd is an input. This lesson does not build a form, and preventDefault is only a named tool you will need when a form would otherwise reload the page.`,
  },

  ehto: {
    fi: `## Mitä ehdollinen renderöinti on

Komponentti voi palauttaa eri JSX:n eri datalle. Päätös on tavallista JavaScriptiä. Osaat jo ifin ja ternäärin. Käytät niitä valitaksesi elementtejä. Kaksi tyyliä kuuluu tähän oppituntiin. Voit kirjoittaa ifin ennen returnia ja palauttaa yhden elementin kustakin haarasta. Voit kirjoittaa ternäärin JSX:n sisään, missä JavaScript-lauseke aaltosulkeiden sisällä on sallittu. Et saa panna if-lausetta niiden sulkeiden sisään. JSX-lauseke tarvitsee arvon. if-lause ei tuota arvoa, jonka voisit pudottaa sulkeiden väliin.

null tarkoittaa: älä renderöi mitään. nullin palautus on oikea valinta. Komponentti kävi, ja se pyysi Reactia maalaamaan ei yhtään elementtiä. Se on eri asia kuin returnin unohtaminen. Unohtunut return antaa undefined-arvon, mikä on virhe. null on tahallinen tyhjyys.

Operaattori && voi renderöidä oikean puolen, kun vasen puoli on truthy. Se on lyhyt, ja se on vaarallinen lukujen kanssa. Nolla on JavaScriptissä falsy. Lauseke count && span, joka näyttää countin, ei renderöi spania, kun count on 0. Se renderöi 0:n, koska && palauttaa vasemman arvon, kun vasen on falsy. Yksinäinen 0 voi ilmestyä sivulle. Käytä vertailua, kuten count > 0, tai ifiä, kun arvo voi olla nolla. Älä opettele &&-operaattoria luvulla, jonka haluat näyttää.

### Verrattuna C++:aan

C++:ssa haaroitat ifillä ja saatat tulostaa yhden viestin tai toisen coutilla. Haara tässä valitsee kuvauksen, ei tulostusta. Molempien haarojen pitää palauttaa JSX, tai toinen niistä voi palauttaa nullin. Älä jätä funktiota ilman returnia polulla, jota React käyttää. C++-osoitin voi olla null, ja tarkistat sen ennen käyttöä. Näyte tarkistaa current === null samassa hengessä. null tarkoittaa, ettei virtaa ole näytettäväksi, usein koska resistanssi oli 0 aiemmalla oppitunnilla. Et jaa tässä uudelleen. Päätät vain, mitä renderöidään.

### Verrattuna pelkkään HTML:ään

Pelkkä HTML näyttää jokaisen elementin, jonka kirjoitit. Piilottaminen tarkoittaa CSS-sääntöä tai eri tiedostoa. Komponentti voi jättää elementin pois olemalla palauttamatta sitä. Sivu ei ole kiinteä dokumentti. Se on tämän kutsun kuvaus. Kun current on null, näyte palauttaa kappaleen, joka sanoo Ei virtaa. Kun current on luku, se palauttaa kappaleen, jossa on luku ja yksikkö A. HTML:n kaltaiset tunnisteet ovat yhä JSX:ää, ja niistä tulee yhä funktiokutsuja. Ehto on JavaScriptiä niiden tunnisteiden ympärillä tai ternääri niiden sisällä.

## Näyte rivi riviltä

§export function Result({ current }) {
  if (current === null) return <p>Ei virtaa</p>;
  return <p>{current} A</p>;
}§

§export function Result§ on yksi komponentti. Se ottaa propsit ja purkaa currentin. Vanhempi laski virran tai välitti nullin. Result ei omista sitä päätöstä. Se vain näyttää sen.

§if§ käy ennen kuin luvun return onnistuu. Testi on current === null, tiukka vertailu. Kun se täsmää, funktio palauttaa kappaleen, jonka teksti on Ei virtaa. Se return poistuu funktiosta. Toinen return ei käy. Tämä if on laillinen, koska se on funktion rungossa, ei JSX-sulkeiden sisällä.

Toinen §return§ kuvaa kappaleen lukutapaukselle. §{current}§ on JavaScript-lauseke aaltosulkeiden sisällä. Merkki A tarkoittaa ampeeria. Et pane ifiä sen kappaleen sisään. Haara tapahtui jo.

Vanhempi voi kirjoittaa §<Result current={null} />§ tai välittää luvun sulkeissa. Merkkijonot ja luvut noudattavat samoja sääntöjä kuin props-oppitunnilla. null sulkeissa on lauseke.

## Helpot virheet

- Kirjoitat if-lauseen JSX-sulkeiden sisään. Siirrä if returnin yläpuolelle tai käytä ternäärilauseketta.
- Käytät &&-operaattoria luvulla, joka voi olla 0. Sivu voi näyttää 0:n eikä ei mitään tai elementtiäsi. Käytä totuusarvotestiä.
- Palautat undefined-arvon vahingossa, kun haaralla ei ole returnia. Palauta null, jos tarkoitat tyhjää.
- Testaat ==-operaattorilla, kun välität nullista, ja muut arvot lipsahtavat läpi. Näyte käyttää === null.
- Teet jaon Resultin sisällä ja piilotat virheet samassa funktiossa. Pidä yksi ajatus. Result näyttää. Aiempi Reading laski.
- Laitat kaksi kappaletta yhteen haaraan ilman vanhempaa. Kummallakin returnilla näytteessä on yksi kappale.
- Näytät virran, kun arvo on null, pakottamalla sen. nullin pitää kulkea polkua Ei virtaa, ei muuttua tekstiksi null ampeerilauseen sisällä.

>> if kuuluu funktion runkoon. JSX-sulkeiden sisällä käytä arvoa: ternääriä, tai &&-operaattoria vain kun vasen puoli on oikea totuusarvo.

## Toinen esimerkki

Sama tarina voidaan kertoa sanoilla puuttuvasta vastuksesta, ja haara voi istua funktion rungossa samalla tavalla.

§export function CurrentText({ current }) {
  if (current === null) return <p>vastus puuttuu</p>;
  return <p>{current} A</p>;
}§

Kun current on null, kappale sanoo vastus puuttuu. Muuten se näyttää ampeerit. Voit myös kirjoittaa ternäärin yhden returnin sisään. Lauseke valitsisi toisen kahdesta elementistä. Molemmat tyylit ovat sallittuja. Älä sekoita niitä arvoitukseksi. Valitse if, kun haarat ovat kokonaisia returneja. Valitse ternääri, kun pieni pala suuremman puun sisällä vaihtuu. Nollavirta ei ole null. Nolla ampeeria on oikea lukema ja sen pitää ottaa jälkimmäinen return. Siksi testi on === null eikä truthiness-testi.

### Nolla ei ole tyhjä

Lue molemmat polut luvuilla, älä vain sanoilla null ja luku. Jos current on null, Result palauttaa kappaleen Ei virtaa. CurrentText palauttaa kappaleen vastus puuttuu. Kumpikaan ei yritä näyttää ampeeria. Jos current on 0, testi === null epäonnistuu, ja toinen return käy. Sivu näyttää 0 A. Se on eri asia kuin piilotettu rivi. Piirissä nolla ampeeria voi olla totta, jos jännite U on 0 V ja vastus ei ole nolla. Älä käytä &&-operaattoria tähän, koska 0 on falsy ja operaattori palauttaisi 0:n elementin sijaan. Käyttäjä näkisi pelkän nollan ilman kappaletta, jonka tarkoitit.

Ternääri saman päätöksen sisällä näyttäisi tältä ajatuksena: ehto, kysymysmerkki, elementti null-tapaukselle, kaksoispiste, elementti lukutapaukselle. Se on yksi lauseke, joten se saa seistä aaltosulkeissa tai olla koko returnin arvo. if ei ole lauseke, joten se jää rungon lauseeksi. Kun haarassa on monta riviä valmistelua, if on selkeämpi. Kun vain yksi lapsi vaihtuu isommassa puussa, ternääri pitää puun yhdessä returnissa. Älä tee kumpaakin samalle päätökselle. Lukija ei tiedä, kumpi haara voittaa.

Jos vastus puuttuu jo laskennassa, välitä null äläkä keksi virtaa. Näyttävä komponentti ei korjaa laskua. Se valitsee lauseen. Yksikkö A kuuluu vain sille polulle, jolla current on luku. Polulla Ei virtaa tai vastus puuttuu ei ole yksikköä, koska ei ole suuretta näytettäväksi.

## Miten tarkistat

Tarkistat näytteen lukemalla molemmat polut. Vie null mielessäsi ja varmista, että return on kappale Ei virtaa. Vie luku kuten 0.05 ja varmista, että toinen kappale näyttää sen luvun ja A:n. Varmista, ettei JSX-sulkeiden sisällä ole if-lausetta. Lue varoitus &&-operaattorista ja nollasta, jotta et kopioi ansaa laskuriin. Jos Result olisi sivulla, käyttöliittymä päivittyisi, kun vanhempi renderöisi sen uudelleen eri currentilla. React kutsuisi funktion, ottaisi palautetun elementin ja maalaisi sen. Et piilota solmua käsin tyylimuutoksella. Funktion haara on näkyvyys.

## Mitä tämä ei ole

Ehdollinen renderöinti ei ole CSS, joka asettaa displayn noneksi, kun elementti on yhä kuvauksessasi. Voit tehdä niin myöhemmin animaatiota varten, mutta tämä oppitunti valitsee, mitä palautetaan. Se ei ole C++-makro, joka poistaa lähdetekstiä. Molemmat haarat ovat lähteessä. Yksi käy. Se ei ole HTML-kommentti. Se ei ole paikka silmukalle. Listat ovat seuraava oppitunti. Ja && ei ole yleinen if JSX:n sisällä, kun vasen puoli voi olla 0. Se yksi falsy-luku on virhe, jota tämä oppitunti estää.`,
    en: `## What conditional rendering is

A component can return different JSX for different data. The decision is ordinary JavaScript. You already know if and the ternary operator. You use them to choose elements. Two styles belong in this lesson. You may write if before the return, and return one element from each branch. You may write a ternary inside JSX, where a JavaScript expression inside curly braces is allowed. You may not put an if statement inside those braces. JSX expressions need values. An if statement does not produce a value you can drop between the braces.

null means render nothing. Returning null is a real choice. The component ran, and it asked React to paint no element. That is different from forgetting the return. A forgotten return gives undefined, which is a mistake. null is intentional emptiness.

The && operator can render the right side when the left side is truthy. It is short, and it is dangerous with numbers. Zero is falsy in JavaScript. The expression count && a span that shows count will not render the span when count is 0. It will render 0, because && returns the left value when the left value is falsy. A lonely 0 can appear on the page. Prefer a comparison, such as count > 0, or an if, when the value might be zero. Do not learn && on a number you care to show.

### Compared with C++

In C++ you branch with if and you might print one message or another with cout. The branch here chooses a description, not a print. Both branches should return JSX, or one of them may return null. You do not leave the function without a return on a path React will use. A C++ pointer can be null, and you check it before you use it. The sample checks current === null in the same spirit. null means there is no current to show, often because resistance was 0 in an earlier lesson. You do not divide again here. You only decide what to render.

### Compared with plain HTML

Plain HTML shows every element you wrote. Hiding something means a CSS rule or a different file. A component can omit an element by not returning it. The page is not a fixed document. It is the description from this call. When current is null, the sample returns a paragraph that says Ei virtaa. When current is a number, it returns a paragraph with that number and the unit A. The HTML-like tags are still JSX, and they still become function calls. The condition is JavaScript around those tags, or a ternary inside them.

## The sample, line by line

§export function Result({ current }) {
  if (current === null) return <p>Ei virtaa</p>;
  return <p>{current} A</p>;
}§

§export function Result§ is one component. It takes props and destructures current. The parent computed the current, or passed null. Result does not own that decision. It only displays it.

The §if§ runs before any successful return of the number. The test is current === null, a strict comparison. When it matches, the function returns a paragraph whose text is Ei virtaa. That return leaves the function. The second return does not run. This if is legal because it is in the function body, not inside JSX braces.

The second §return§ describes a paragraph for the numeric case. §{current}§ is a JavaScript expression inside curly braces. The characters A mark amperes. You do not put an if inside that paragraph. The branch already happened.

A parent might write §<Result current={null} />§ or pass a number in braces. Strings and numbers follow the same rules as in the props lesson. null in braces is an expression.

## Easy mistakes

- Writing an if statement inside JSX braces. Move the if above the return, or use a ternary expression.
- Using && with a number that can be 0. The page can show 0 instead of nothing, or instead of your element. Use a boolean test.
- Returning undefined by accident, with no return on a branch. Return null if you mean empty.
- Testing with == when you care about null, and letting other values slip through. The sample uses === null.
- Doing the division inside Result and also hiding errors. Keep one idea. Result displays. The earlier Reading component computed.
- Putting two paragraphs in one branch without a parent. Each return in the sample has one paragraph.
- Showing a current when the value is null by coercing it. null should take the Ei virtaa path, not become the text null inside a sentence about amperes.

>> if belongs in the function body. Inside JSX braces, use a value: a ternary, or && only when the left side is a real boolean.

## A second example

The same story can be told with words about a missing resistance, and the branch can sit in the function body in the same way.

§export function CurrentText({ current }) {
  if (current === null) return <p>vastus puuttuu</p>;
  return <p>{current} A</p>;
}§

When current is null, the paragraph says vastus puuttuu. Otherwise it shows the amperes. You could also write a ternary inside one return. The expression would choose one of two elements. Both styles are allowed. Do not mix them into a puzzle. Pick the if when the branches are whole returns. Pick the ternary when a small piece inside a larger tree changes. A zero current is not null. Zero amperes is a real reading and should take the second return, which is why the test is === null and not a truthiness test.

## How you check it

You check the sample by reading both paths. Pass null in your mind and confirm the return is the paragraph Ei virtaa. Pass a number such as 0.05 and confirm the other paragraph shows that number and A. Confirm there is no if statement jammed inside the JSX braces. Read the warning about && and 0 so you do not copy that trap into a counter. If Result were on the page, the UI would update when the parent rendered it again with a different current. React would call the function, take the returned element, and paint that element. You do not hide a node with a manual style change. The branch in the function is the visibility.

## What this is not

Conditional rendering is not CSS that sets display to none while the element is still your description. You can do that later for animation, but this lesson chooses what to return. It is not a C++ macro that deletes source text. Both branches exist in the source. One runs. It is not an HTML comment. It is not a place for a loop. Lists are the next lesson. And && is not a general "if" inside JSX when the left side might be 0. That single falsy number is the mistake this lesson exists to prevent.`,
  },

  lista: {
    fi: `## Mikä lista Reactissa on

Sivun lista alkaa taulukkona JavaScriptissä. Osaat jo taulukot, oliot ja mapin. Komponentti käy taulukon mapilla ja palauttaa elementin jokaista alkiota kohti. map palauttaa uuden taulukon. React hyväksyy elementtien taulukon lapsiksi. Et rakenna DOMia itse, etkä kutsu document.createElementiä silmukassa. Palautat JSX:n. Tunnisteista tulee yhä funktiokutsuja. Kirjoittamasi silmukka on map, tavallinen taulukkometodi, ja sen palauttamat arvot ovat kuvauksia.

Jokainen sisarus tarvitsee keyn. Key on vakaa identiteetti, ainutkertainen sisarusten joukossa siinä listassa. React käyttää sitä sovittaakseen elementit renderöinnistä toiseen. Jos lista järjestetään uudelleen tai suodatetaan, indeksi keynä on huono identiteetti, koska indeksi osoittaa paikkaa, ei alkiota. Kun paikassa 0 oleva alkio vaihtuu, React voi käyttää väärän komponentin tilaa uudelleen. Suosi datan vakaata id:tä. Key ei ole prop, jonka komponenttisi lukee. Kirjoitat keyn elementtiin, jonka palautat mapista. Komponentin sisällä et saa keytä kenttänä näytettäväksi. Jos tarvitset id:n ruudulla, välitä se tavallisena propina toisella nimellä tai lue se oliostasi tekstiä varten. Näyte tarvitsee keyn vain, jotta React erottaa rivit.

### Verrattuna C++:aan

C++-silmukka voi käydä vectorin ja tulostaa jokaisen rivin coutilla. Tulostus on sivuvaikutus, ja tulostusjärjestys on rivien järjestys. map on lähempänä uuden tulosvectorin rakentamista. Muunnat jokaisen olion elementiksi. Palautat koko taulukon listaelementin sisällä. Et liitä lapsia muuntamalla dokumenttia. C++-indeksi kelpaa kertatulostukseen. Se ei ole vakaa identiteetti, jos sama ruutu lisää, poistaa tai lajittelee rivejä. Ajattele keytä identiteettinä, jonka tallentaisit olioon, ei tämän kierroksen alaindeksinä.

### Verrattuna pelkkään HTML:ään

Pelkkä HTML toistaa li-elementit käsin. Jos mittaukset muuttuvat, muokkaat dokumenttia. Komponentti saa rows-propsin ja mapeuttaa ne. ul on vakaa vanhempi. li-elementit ovat lapset, jotka React voi järjestää. Tällä oppitunnilla ei ole HTML-merkkijonomallia. On JSX, joka on HTML:n kaltainen syntaksi JavaScriptin sisällä. JavaScript-lauseke aaltosulkeiden sisällä on map-kutsu. Sen tulos on li-kuvausten lista.

## Näyte rivi riviltä

§export function Readings({ rows }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.name}: {row.voltage} V</li>
      ))}
    </ul>
  );
}§

§export function Readings§ on yksi komponentti. Se purkaa rowsin propseista. rowsin pitää olla olioiden taulukko.

§return§ kuvaa yhden ul-elementin. Se ul on yksittäinen vanhempi. Listan kohdat elävät sen sisällä.

Aaltosulkeet rows.mapin ympärillä alkavat JavaScript-lausekkeen. map kutsuu nuolifunktiota kerran riviä kohti. Nuolifunktio palauttaa yhden li-elementin. Sulkeet li-elementin ympärillä antavat JSX:n palautua nuolesta siististi.

§key={row.id}§ antaa Reactille identiteetin. Sen pitää olla ainutkertainen näiden li-sisarusten joukossa. Sen pitää pysyä samana sille riville, kun taulukko lajitellaan tai suodatetaan. Älä käytä mapin indeksiä tämän kurssin listoissa, kun lista voi vaihtaa järjestystä. Näyte olettaa, että jokaisella rivillä on id.

§{row.name}§ ja §{row.voltage}§ ovat lausekkeita li-elementin sisällä. Teksti näyttää nimen ja sitten jännitteen. Suure on jännite U, tässä kenttänä voltage, ja yksikkö on V. Merkit ": " ja " V" ovat kiinteää tekstiä. Rivi voi esittää lähdettä, jonka jännite on 12, ja li näyttäisi nimen ja 12 V.

ul sulkeutuu, ja funktio päättyy. React maalaa yhden listan. Jos rows on tyhjä, map palauttaa tyhjän taulukon, eikä ulissa ole kohtia. Se käy.

## Helpot virheet

- Keyn unohtaminen. React voi yhä maalata, mutta se varoittaa, ja päivitykset haparoivat. Anna jokaiselle li-elementille vakaa key.
- Taulukon indeksin käyttö keynä lajitellessa tai suodattaessa. Identiteetti ja paikka eivät ole sama asia.
- props.keyn lukeminen lapsikomponentissa. keytä ei välitetä funktiolle sillä propilla. Pidä id oliossa.
- Rowsin muuntaminen Readingsin sisällä, esimerkiksi taulukon lajittelu paikallaan. Propsit ovat vain luettavia. Kopioi ennen lajittelua, ja tee se vanhemmassa kun voit.
- for-silmukka, joka työntää HTML-merkkijonoja. Palauta elementit mapista.
- Unohdus, että mapin pitää palauttaa elementti. Nuoli, jossa on aaltosulkeet eikä returnia, tuottaa taulukon täynnä undefined-arvoja.
- Kaksi sisaruselementtiä riviä kohti ilman keytä uloimmassa. Kääri ne, ja pane key kääreeseen, jonka oikeasti palautat mapista.

>> key on Reactille, se on vakaa, ja se on ainutkertainen sisarusten joukossa. Se ei ole prop, jonka luet.

## Toinen esimerkki

Sama muoto toimii, kun nimeät kentät lauseessa. Kuvittele rows olioksi, joilla on id, name ja voltage. Readings renderöi jo ne kentät ul-listana. Toinen komponentti voi olla täsmällisempi otsikossa ja silti mapata kerran.

§export function VoltageList({ rows }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.name}: U = {row.voltage} V</li>
      ))}
    </ul>
  );
}§

Jokainen kohta sanoo U = sekä luvun ja V:n. Key on yhä row.id. VoltageList ei keksi tunnuksia. Datan pitää tuoda ne. Yksi komponentti, yksi lista. Älä mapaa mapin sisällä, ellet todella tarvitse sisäkkäistä listaa, ja silloinkin kullakin tasolla on omat keynsä omien sisarustensa joukossa.

### Kaksi riviä mielessä

Ota kaksi oliota. Ensimmäisen id on a, nimi Lamppu ja voltage 12. Toisen id on b, nimi Moottori ja voltage 5. Readings palauttaa ul-elementin, jonka lapsina on kaksi li-elementtiä. Ensimmäinen teksti on Lamppu: 12 V. Toinen on Moottori: 5 V. Suure on U, vaikka ensimmäinen näyte ei kirjoita kirjainta U, ja yksikkö on V. VoltageList kirjoittaa U = näkyviin. Keyt ovat a ja b, eivät 0 ja 1. Jos lajittelet niin, että moottori tulee ensin, key b kulkee moottorin mukana. React osaa yhdistää saman rivin. Indeksi 0 olisi nyt eri olio, ja mahdollinen rivin tila menisi väärälle mittaukselle.

Tyhjä taulukko on sallittu. map ei kutsu nuolta kertaakaan, ja ul jää tyhjäksi. Et kirjoita erityistä ei rivejä -elementtiä tässä näytteessä. Jos haluat lauseen tyhjälle listalle, se on ehto listan ympärillä, edellisen oppitunnin asia, ei keyn asia. Älä käytä keytä käyttäjälle näkyvänä numerona. Käyttäjä näkee nimen ja jännitteen. Jos tarvitset id:n näkyviin, kirjoita se tekstiksi tavallisesta kentästä. key jää Reactin käyttöön.

Älä muunna rowsia kesken mapin. Propsit ovat vain luettavia. Jos vanhempi haluaa järjestyksen, se välittää jo järjestyksessä olevan taulukon. Readings vain kuvaa. Jokainen li on yksi elementti, joten yhdellä rivillä on yksi vanhempi. Jos rivillä olisi nimi ja erillinen jännite vierekkäin ilman käärettä, map palauttaisi kaksi sisarusta eikä keyllä olisi yhtä paikkaa. Kääri ne yhteen elementtiin ja pane key siihen.

## Miten tarkistat

Tarkistat näytteen lukemalla yhden rivin ja koko taulukon. Varmista, että map on ulin sisällä, että jokaisella li-elementillä on key={row.id} ja että teksti näyttää nimen ja jännitteen yksiköllä V. Varmista, ettet käyttänyt indeksiä keynä. Vie mielessäsi kaksi riviä eri id:llä ja varmista, että näkisit kaksi kohtaa. Jos vanhempi vaihtaisi taulukon ja renderöisi Readingsin uudelleen, käyttöliittymä päivittyisi: React vertaisi keytä, käyttäisi täsmäävät rivit uudelleen ja maalaisi uuden listan. Et kutsu document.createElementiä varmistaaksesi tämän. Elementtien taulukko on kuvaus. Sivu on se, minkä React maalaisi siitä.

## Mitä tämä ei ole

React-lista ei ole käsin kirjoitettu document.createElement-silmukka. Se ei ole C++-silmukka, joka tulostaa rivit ja unohtaa ne. Se ei ole merkkijono, jonka yhdistät pilkuilla ja pudotat innerHTML:ään. Se ei ole joukko li-tunnisteita, jotka kopioit käsin staattiseen HTML-tiedostoon, vaikka maalattu tulos näyttää niiltä tunnisteilta. Key ei ole käyttäjän nimike. Käyttäjä näkee nimen ja jännitteen. React näkee keyn. Indeksit eivät ole kiellettyjä joka kielessä, mutta ne ovat väärä key, kun tämä lista järjestetään uudelleen tai suodatetaan.`,
    en: `## What a list in React is

A list on the page starts as an array in JavaScript. You already know arrays, objects, and map. A component walks the array with map and returns an element for each item. map returns a new array. React accepts an array of elements as children. You do not build the DOM yourself, and you do not call document.createElement in a loop. You return JSX. The tags still become function calls. The loop you write is map, an ordinary array method, and the values it returns are descriptions.

Each sibling needs a key. The key is a stable identity, unique among the siblings in that list. React uses it to match elements from one render to the next. If the list is reordered or filtered, an index key is a poor identity, because the index points at a position, not at an item. When the item at position 0 changes, React may reuse the wrong component state. Prefer a stable id from the data. The key is not a prop your component reads. You write key on the element you return from map. Inside the component, you do not receive key as a field to display. If you need the id on screen, pass it as a normal prop with another name, or read it from your object for the text. The sample only needs the key so React can tell the rows apart.

### Compared with C++

A C++ loop can walk a vector and print each row with cout. The print is a side effect, and the order of printing is the order of the lines. map is closer to building a new vector of results. You transform each object into an element. You return the whole array inside the list element. You do not append children by mutating a document. A C++ index is fine for a one-shot print. It is not a stable identity if the same screen will insert, delete, or sort rows. Think of the key as the identity you would store in the object, not as the subscript of this pass.

### Compared with plain HTML

Plain HTML repeats li elements by hand. If the measurements change, you edit the document. A component receives rows as props and maps them. The ul is the stable parent. The li elements are the children React can reorder. There is no HTML template string in this lesson. There is JSX, which is HTML-like syntax inside JavaScript. The JavaScript expression inside curly braces is the map call. Its result is the list of li descriptions.

## The sample, line by line

§export function Readings({ rows }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.name}: {row.voltage} V</li>
      ))}
    </ul>
  );
}§

§export function Readings§ is one component. It destructures rows from props. rows should be an array of objects.

The §return§ describes one ul. That ul is the single parent. The list items live inside it.

The braces around rows.map start a JavaScript expression. map calls the arrow function once per row. The arrow function returns one li. Parentheses around the li let the JSX return cleanly from the arrow.

§key={row.id}§ gives React the identity. It must be unique among these li siblings. It should stay the same for that row when the array is sorted or filtered. Do not use the map index for this course's lists when the list can change order. The sample assumes each row has an id.

§{row.name}§ and §{row.voltage}§ are expressions inside the li. The text shows the name, then the voltage. The quantity is the voltage U, written here as the field voltage, and the unit is V. The characters ": " and " V" are fixed text. A row might represent a supply whose voltage is 12, and the li would show that name and 12 V.

The ul closes, and the function ends. React paints one list. If rows is empty, map returns an empty array, and the ul has no items. That is fine.

## Easy mistakes

- Forgetting key. React can still paint, but it warns, and updates get fragile. Give every li a stable key.
- Using the array index as key while sorting or filtering. Identity and position are not the same.
- Reading props.key inside a child component. key is not passed to your function as that prop. Keep the id on the object.
- Mutating rows inside Readings, such as sorting the array in place. Props are read-only. Copy before you sort, and do that in the parent when you can.
- Writing a for loop that pushes strings of HTML. Return elements from map instead.
- Forgetting that map must return the element. An arrow with braces and no return yields an array of undefined.
- Putting two sibling elements per row without a key on the outer one. Wrap them, and put key on the wrapper you actually return from map.

>> key is for React, it is stable, and it is unique among siblings. It is not a prop you read.

## A second example

The same shape works when you name the fields in a sentence. Imagine rows like objects with id, name, and voltage. Readings already renders those fields as a ul. A second component can be stricter about the heading and still map once.

§export function VoltageList({ rows }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.id}>{row.name}: U = {row.voltage} V</li>
      ))}
    </ul>
  );
}§

Each item says U = and the number and V. The key is still row.id. VoltageList does not invent ids. The data must bring them. One component, one list. Do not map inside map unless you truly have a nested list, and then each level needs its own keys among its own siblings.

## How you check it

You check the sample by reading one row and the whole array. Confirm that map is inside the ul, that each li has key={row.id}, and that the text shows the name and the voltage with the unit V. Confirm you did not use the index as the key. In your mind, pass two rows with different ids and confirm you would see two items. If the parent replaced the array and rendered Readings again, the UI would update: React would compare keys, reuse matching rows, and paint the new list. You do not call document.createElement to verify this. The array of elements is the description. The page is what React would paint from it.

## What this is not

A React list is not a manual document.createElement loop. It is not a C++ loop that prints lines and forgets them. It is not a string you join with commas and drop into innerHTML. It is not a set of li tags you copy by hand in a static HTML file, though the painted result looks like those tags. The key is not a label for the user. The user sees the name and the voltage. React sees the key. Indexes are not forbidden in every language, but they are the wrong key when this list is reordered or filtered.`,
  },

  kooste: {
    fi: `## Mitä kooste on

Kooste tarkoittaa, että komponentti renderöi toisia komponentteja. Sivu on puu funktiokutsuja, jotka palauttavat kuvauksia. Vanhempi ei peri lasta. Tässä ei ole Reactin perintää. Asetat komponentin toisen sisään niin kuin asetat tunnisteen. Ulompi komponentti voi kääriä sen, minkä panet sen avaavan ja sulkevan tunnisteen väliin. Se sisus tulee propina children.

children on prop, jonka React täyttää puolestasi. Et keksi oliokenttää käsin, kun kirjoitat sisäkkäisiä tunnisteita. Jos Panel on children-funktio, kaikki Panelin tunnisteiden väliin jäävä muuttuu childreniksi. Panel palauttaa section-elementin ja sijoittaa childrenin sen sisään JavaScript-lausekkeella aaltosulkeiden sisällä. Section on kääre. children on sisältö. Kääreen ei tarvitse tietää, onko sisältö otsikko, lukema vai molemmat. Tietämättömyys on pointti. Pienet komponentit pysyvät uudelleenkäytettävinä.

JSX on yhä HTML:n kaltainen syntaksi JavaScriptin sisällä, ja siitä tulee yhä funktiokutsuja. Panelin kirjoittaminen tunnisteena muuttuu kutsuksi, joka välittää childrenin. Et yhdistä HTML-merkkijonoja. Sisäkkäistät kuvauksia. Kurssi näyttää ajatuksen yhä JSX-tiedostoissa, ei kokonaisena sovelluksen rakennusvaiheena.

### Verrattuna C++:aan

C++:n kooste on sitä, että yksi olio sisältää toisen. Perintä on sitä, että yksi luokka periytyy toisesta. Tämä oppitunti ottaa ensimmäisen ajatuksen ja kieltää toisen. Et kirjoita Panelin aliluokkaa vaihtaaksesi otsikon. Renderöit Panelin ja välität eri childrenin. Ei ole peruswidgetiä eikä virtuaalista maalausmetodia. Komponentti on funktio. Se palauttaa JSX:n. React maalaa. C++:n lapsiolio on jäsen, jonka elinkaarta hallitset. children ei ole se jäsen. Se on sisäkkäinen kuvaus, jonka React välitti propseissa tälle renderöinnille. Et tuhoa sitä, etkä tallenna sitä myöhemmäksi tällä oppitunnilla.

### Verrattuna pelkkään HTML:ään

HTML:ssä sisäkkäistät elementtejä: section sisältää otsikon. Kooste on se sisäkkäisyys plus nimetyt funktiot. Section voi olla Panel aina, kun tarvitset saman kehyksen. Sisus voi vaihtua. Pelkkä HTML kopioisi section-tunnisteet. React antaa Pagen renderöidä Panelin kerran ja panna otsikon sisään. className sectionissa tarkoittaa yhä CSS-luokkaa, koska class on varattu. Selain näyttää lopulta oikeita elementtejä. Kunnes React maalaa, children ei ole HTML-merkkijono eikä elävä solmu. Se on dataa kuvauksessa.

## Näyte rivi riviltä

§function Panel({ children }) {
  return <section className="card">{children}</section>;
}
export function Page() {
  return (
    <Panel>
      <h2>Mittaus</h2>
    </Panel>
  );
}§

§function Panel§ on komponentti, vaikka tämä katkelma vie ulos Pagen eikä Panelia. Molemmat nimet alkavat isolla kirjaimella. Panel ottaa childrenin purkamalla propsit. Yksi parametriolio, yksi kenttä. Panel ei ota otsikkomerkkijonoa tässä näytteessä. Sisältö on se, minkä vanhempi sisäkkäistää.

Panelin §return§ on yksi section. className on card, CSS-luokka kehykselle. §{children}§ panee sisäkkäisen kuvauksen sectionin sisään. Jos unohtaisit lausekkeen, section olisi tyhjä ja otsikko putoaisi pois. Panelin pitää sijoittaa children jonnekin, tai kääre piilottaa sivun.

§export function Page§ on komponentti, jonka muut tiedostot tuovat. Se palauttaa Panelin, ja tunnisteiden väliin se panee yhden otsikon. Otsikon teksti on Mittaus. Nuo sisäkkäiset tunnisteet tulevat Panelin childreniksi. Page ei tiedä luokan nimeä card. Panel ei tiedä sanaa Mittaus. Jako on kooste.

React kutsuu Pagea. Page palauttaa kuvauksen, jonka tyyppi on Panel ja jonka children on otsikko. React kutsuu sitten Panelia ja välittää childrenin. Panel palauttaa sectionin. React maalaa sectionin, joka sisältää otsikon. Kaksi funktiota, yksi puu. Et perinyt mitään.

## Helpot virheet

- Yrität periä komponentista vaihtaaksesi yhden rivin käyttöliittymää. Renderöi se ja välitä eri children tai propsit.
- Unohdat renderöidä childrenin Panelin sisällä. Sisäkkäinen otsikko katoaa.
- Kohtelet childreniä merkkijonona ja yhdistät tunnisteita. Se on kuvaus, tai joskus kuvausten taulukko. Pane se puuhun lausekkeella aaltosulkeiden sisällä.
- Käytät classia classNamen sijaan sectionissa.
- Et vie mitään ulos, tai viet vain Panelin, kun jaettava sivu on Page. Tiedä, minkä nimen vanhempi tiedosto tuo.
- Pakkaat koko sovelluksen Pageen ilman kääreitä. Kooste on se, miten tiedosto pysyy luettavana. Yksi komponentti, yksi ajatus: Panel kehystää, Page järjestää.
- Luet childrenin C++-osoittimena, joka pitää null-tarkistaa ja tuhota. Jos sisäkkäistä sisältöä ei ole, children voi olla tyhjä. Sectionin palautus silti käy.

>> Koosta renderöimällä. Älä peri komponenttia.

## Toinen esimerkki

Page voi sisäkkäistää mittauksen kehyksen sisään. Reading on komponentti props-oppitunnilta. Se saa yhä voltagen ja resistancen propseina. Page omistaa asettelun ja välittää datan alas.

§function Panel({ children }) {
  return <section className="card">{children}</section>;
}
export function Page() {
  return (
    <Panel>
      <h2>Mittaus</h2>
      <Reading voltage={12} resistance={220} />
    </Panel>
  );
}§

Otsikko ja Reading ovat molemmat Panelin childreniä. React välittää ne yhdessä. Reading saa sitten omat propsinsa, luvut 12 ja 220, JavaScript-lausekkeina aaltosulkeiden sisällä. Jännitteen suure on U ja yksikkö on V Readingin sisällä, kuten se oppitunti näytti. Page ei laske virtaa. Reading laskee. Panel ei tiedä U:ta. Tämä on sivun muoto: asettelu ulkona, data alas propseina, yksi työ funktiota kohti. Jos kaksi aluetta tarvitsisi saman U:n, vanhempi omistaisi arvon. Muistutus riittää. Tilan nosto jää myöhemmäksi oppitunniksi.

### Puu ylhäältä alas

Lue toinen esimerkki kutsuina, älä yhtenä HTML-tiedostona. Ensimmäinen kutsu on Page. Se ei sisällä classNamea card eikä jakolaskua. Se vain päättää, että kehyksen sisällä on otsikko Mittaus ja Reading, jolle jännite on 12 ja resistanssi 220. Luvut ovat lausekkeita aaltosulkeissa, joten ne pysyvät lukuina. Toinen kutsu on Panel. Se saa childreniksi otsikon ja Reading-kuvauksen. Se käärii ne sectioniin, jonka CSS-luokka on card. Kolmas kutsu on Reading, ja sen tekee React, koska Page kirjoitti Reading-tunnisteen. Reading purkaa omat propsinsa. Se ei näe childreniä, ellei sille sellaista kirjoiteta. Panel ei näe lukua 12, ellei se ole childrenin kuvauksessa, jota se ei avaa.

Tämä jako estää C++-tyylisen perinnän. Et tarvitse SpecialPage-luokkaa, joka ylikirjoittaa otsikon. Kirjoitat toisen Pagen tai välität otsikon childreninä. Jos kahden sivun pitää jakaa sama jännite U, omistaja on yhteinen vanhempi, ei kopio kummassakin lapsessa. Yksi kappale riittää. Noston mekanismi on myöhempi oppitunti. Tässä näet vain suunnan: data alas, kuvaukset ylös paluuarvoina.

Jos Panel unohtaa lausekkeen children, maalaus on tyhjä kehys. Otsikko Mittaus on yhä Pagen palauttamassa kuvauksessa, mutta Panel ei sijoita sitä sectioniin, joten Reactilla ei ole paikkaa sille sen kehyksen sisällä. Siksi tarkistat kääreen lukemalla, että children esiintyy palautetussa puussa. Kooste on lupaus näyttää se, minkä kutsujan pani väliin, ei lupa piilottaa se.

## Miten tarkistat

Tarkistat näytteen lukemalla sisäkkäisyyden. Varmista, että Panel palauttaa sectionin ja että children istuu sen sisällä. Varmista, että Page panee Mittaus-sanan Panelin tunnisteiden väliin. Varmista, että toinen esimerkki sisäkkäistää myös Readingin ja välittää numeropropseja sulkeissa. Jos nämä komponentit olisivat sivulla, käyttöliittymä päivittyisi, kun Page renderöisi uudelleen. React kutsuisi Pagea, sitten Panelia, sitten Readingiä, ja maalaisi sectionin, jossa on otsikko ja kappale. Et rakenna puuta createElementillä käsin, etkä muokkaa sectionin innerHTML:ää. Sisäkkäiset returnit ovat puu. Maalaus on Reactin työ.

## Mitä tämä ei ole

children ei ole C++:n lapsiolio. Et rakenna sitä newllä, etkä vapauta sitä. children ei ole HTML-merkkijono. Se ei ole CSS-luokka. Luokka card on vain className sectionissa. Kooste ei ole perintää. Et laajenna Panelia tehdäksesi Pagesta sen lapsen. Renderöit Panelin. Kooste ei ole globaali malline. Vanhempi, joka kirjoittaa tunnisteet, päättää childrenin sille paikalle puussa. Välitä data alas propseina. Palauta kuvauksia. Anna Reactin maalata.`,
    en: `## What composition is

Composition means a component renders other components. The page is a tree of function calls that return descriptions. A parent does not subclass a child. There is no React inheritance lesson here. You place a component inside another the way you place a tag. The outer component can wrap whatever you put between its opening tag and its closing tag. That inside part arrives as children.

children is a prop React fills for you. You do not invent the object field by hand when you write nested tags. If Panel is a function of children, then whatever sits between Panel's tags becomes children. Panel returns a section and places children inside it with a JavaScript expression inside curly braces. The section is the wrapper. The children are the content. The wrapper does not need to know whether the content is a heading, a reading, or both. That ignorance is the point. Small components stay reusable.

JSX is still HTML-like syntax inside JavaScript, and it still becomes function calls. Writing Panel as a tag becomes a call that passes children. You are not concatenating HTML strings. You are nesting descriptions. This course still shows the idea in JSX files, not as a full app build step.

### Compared with C++

C++ composition is when one object contains another. Inheritance is when one class derives from another. This lesson takes the first idea and refuses the second. You do not write a subclass of Panel to change the heading. You render Panel and pass different children. There is no base widget and no virtual paint method. A component is a function. It returns JSX. React paints. A C++ child object is a member with a lifetime you manage. children is not that member. It is the nested description React passed in props for this render. You do not delete it, and you do not store it for later in this lesson.

### Compared with plain HTML

In HTML you nest elements: a section contains a heading. Composition is that nesting, plus named functions. The section can be Panel every time you need the same frame. The inside can change. Plain HTML would copy the section tags. React lets Page render Panel once and put the heading inside. className on the section still means the CSS class, because class is reserved. The browser eventually shows real elements. Until React paints, children is not an HTML string and not a live node. It is data in the description.

## The sample, line by line

§function Panel({ children }) {
  return <section className="card">{children}</section>;
}
export function Page() {
  return (
    <Panel>
      <h2>Mittaus</h2>
    </Panel>
  );
}§

§function Panel§ is a component even though this snippet exports Page and not Panel. Both names start with a capital letter. Panel takes children by destructuring props. One parameter object, one field. Panel does not take a title string in this sample. The content is whatever the parent nests.

The §return§ of Panel is one section. className is card, a CSS class for the frame. §{children}§ puts the nested description inside the section. If you forgot that expression, the section would be empty and the heading would be dropped. Panel must place children somewhere, or the wrapper hides the page.

§export function Page§ is the component other files import. It returns Panel, and between the tags it puts one heading. The heading text is Mittaus. Those nested tags become children for Panel. Page does not know the class name card. Panel does not know the word Mittaus. That split is composition.

React calls Page. Page returns a description whose type is Panel and whose children are the heading. React then calls Panel and passes those children. Panel returns the section. React paints a section that contains the heading. Two functions, one tree. You did not subclass anything.

## Easy mistakes

- Trying to inherit from a component to change one line of UI. Render it and pass different children or props instead.
- Forgetting to render children inside Panel. The nested heading disappears.
- Treating children as a string and concatenating tags. It is a description, or sometimes an array of descriptions. Put it in the tree with an expression inside curly braces.
- Using class instead of className on the section.
- Exporting nothing, or exporting only Panel when the page you meant to share is Page. Know which name the parent file imports.
- Packing the whole application into Page with no wrappers. Composition is how the file stays readable. One component, one idea: Panel frames, Page arranges.
- Reading children as a C++ pointer you must null-check and delete. If there is no nested content, children can be empty. Returning the section anyway is fine.

>> Compose by rendering. Do not subclass a component.

## A second example

Page can nest a measurement inside the frame. Reading is the component from the props lesson. It still receives voltage and resistance as props. Page owns the layout and passes data down.

§function Panel({ children }) {
  return <section className="card">{children}</section>;
}
export function Page() {
  return (
    <Panel>
      <h2>Mittaus</h2>
      <Reading voltage={12} resistance={220} />
    </Panel>
  );
}§

The heading and Reading are both children of Panel. React passes them together. Reading then receives its own props, the numbers 12 and 220, in a JavaScript expression inside curly braces. The voltage quantity is U and the unit is V inside Reading, as that lesson showed. Page does not compute the current. Reading does. Panel does not know U. This is the shape of a page: layout outside, data passed down, one job per function. If two areas needed the same U, the parent would own that value. That reminder is enough. Lifting state stays a later lesson.

## How you check it

You check the sample by reading the nest. Confirm that Panel returns a section and that children sit inside it. Confirm that Page puts Mittaus between the Panel tags. Confirm the second example also nests Reading and passes numeric props in braces. If these components were on the page, the UI would update when Page rendered again. React would call Page, then Panel, then Reading, and paint the section with the heading and the paragraph. You do not build that tree with createElement by hand, and you do not edit the section's innerHTML. The nested returns are the tree. The paint is React's job.

## What this is not

children is not a C++ child object. You do not construct it with new, and you do not free it. children is not an HTML string. It is not a CSS class. The class card is only className on the section. Composition is not inheritance. You do not extend Panel to make Page. You render Panel. Composition is not a global template. The parent that writes the tags decides the children for that place in the tree. Pass data down as props. Return descriptions. Let React paint.`,
  },
};
