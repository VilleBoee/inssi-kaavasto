import type { Lesson } from "./types";

function preview(css: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="fi">
<meta charset="utf-8">
<style>
  body { margin: 0; padding: 16px; font-family: Inter, ui-sans-serif, system-ui, sans-serif; color: #15171c; background: #f7f7f5; }
  ${css}
</style>
${body}`;
}

export const cssAdvancedLessons: Lesson[] = [
  {
    id: "auto-fit",
    topic: "advanced",
    title: { fi: "Ruudukko ilman kyselyä", en: "A grid without a query" },
    blurb: {
      fi: "auto-fit ja minmax täyttävät rivin niin monella sarakkeella kuin mahtuu. Erillistä media-kyselyä ei tarvita.",
      en: "auto-fit and minmax fill the row with as many columns as fit. A separate media query is not needed.",
    },
    points: [
      { fi: "minmax(12rem, 1fr) ei anna sarakkeen kutistua alle 12 rem.", en: "minmax(12rem, 1fr) does not let a column shrink under 12 rem." },
      { fi: "gap on sarakkeiden ja rivien väli. Marginia ei lisätä joka korttiin.", en: "gap is the space between columns and rows. You do not add a margin to every card." },
    ],
    file: "grid.css",
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
}

.card {
  display: grid;
  place-items: center;
  min-height: 5rem;
  background: #fff;
  border: 1px solid #dcdcd6;
  border-radius: 0.5rem;
}`,
    preview: preview(
      `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
}
.card {
  display: grid;
  place-items: center;
  min-height: 5rem;
  background: #fff;
  border: 1px solid #dcdcd6;
  border-radius: 0.5rem;
}`,
      `<div class="cards">
  <div class="card">12 V</div>
  <div class="card">220 Ω</div>
  <div class="card">55 mA</div>
  <div class="card">3.3 V</div>
</div>`,
    ),
    theory: {
      fi: `**auto-fit** laskee sarakkeet puolestasi. §repeat(auto-fit, minmax(12rem, 1fr))§ sanoo: tee niin monta saraketta kuin riville mahtuu, mutta älä tee yhtään kapeampaa kuin 12 rem. Ylimääräinen tila jaetaan tasan, koska §1fr§ on joustava [[osuus|percent]].

Ennen tätä sama asettelu tehtiin media-kyselyillä: yksi palsta, sitten kaksi, sitten kolme. Ikkunan leveys ei kuitenkaan ole kortin leveys. Jos kortit ovat kapeassa sivupalkissa, kysely joka katsoo koko ikkunaa vaihtaa palstat liian aikaisin. auto-fit katsoo sitä tilaa, jonka ruudukko oikeasti sai.

§gap§ on väli ruudukon sisällä. Se ei jää viimeisen kortin ulkopuolelle, toisin kuin §margin§. §place-items: center§ keskittää sisällön molempiin suuntiin yhdellä rivillä. Vanha tapa oli §text-align§ ja §line-height§ tai absoluuttinen sijainti.

>> §auto-fill§ jättää tyhjät sarakkeet paikalleen, vaikka kortteja olisi vain yksi. §auto-fit§ sulkee tyhjät sarakkeet ja venyttää olemassa olevat. Korttilistassa fit on yleensä se, jota haet.`,
      en: `**auto-fit** counts the columns for you. §repeat(auto-fit, minmax(12rem, 1fr))§ says: make as many columns as fit on the row, but none narrower than 12 rem. Extra space is shared, because §1fr§ is a flexible [[share|percent]].

The same layout used to be a stack of media queries: one column, then two, then three. The window width is not the card width, though. If the cards sit in a narrow sidebar, a query that watches the whole window switches columns too early. auto-fit watches the space the grid actually received.

§gap§ is space inside the grid. It does not stick to the outside of the last card the way §margin§ does. §place-items: center§ centers the content on both axes in one line. The old way was §text-align§ plus §line-height§, or absolute positioning.

>> §auto-fill§ keeps empty columns even when there is only one card. §auto-fit§ collapses the empty ones and stretches the rest. For a card list, fit is usually the one you want.`,
    },
    tags: ["grid", "auto-fit", "minmax", "gap", "place-items", "ruudukko"],
  },
  {
    id: "clamp",
    topic: "advanced",
    title: { fi: "clamp, min ja max", en: "clamp, min and max" },
    blurb: {
      fi: "clamp lukitsee arvon ala- ja ylärajan väliin. Otsikko kasvaa ikkunan mukana, mutta ei koskaan liian pieneksi tai liian suureksi.",
      en: "clamp locks a value between a floor and a ceiling. A heading grows with the window, but never too small or too large.",
    },
    points: [
      { fi: "Keskimmäinen argumentti on ihanne. Reunat ovat rajat.", en: "The middle argument is the ideal. The ends are the limits." },
      { fi: "min(40rem, 100%) on leveys, joka ei koskaan vuoda vanhemmasta.", en: "min(40rem, 100%) is a width that never overflows the parent." },
    ],
    file: "fluid.css",
    code: `.title {
  font-size: clamp(1.5rem, 1rem + 2vw, 2.75rem);
}

.measure {
  width: min(40rem, 100%);
}`,
    preview: preview(
      `.title { font-size: clamp(1.5rem, 1rem + 2vw, 2.75rem); margin: 0 0 0.5rem; }
.measure { width: min(40rem, 100%); margin: 0; }`,
      `<h1 class="title">Mittauspöytäkirja</h1>
<p class="measure">Leveys on enintään 40 rem, mutta kapealla näytöllä 100 % vanhemmasta.</p>`,
    ),
    theory: {
      fi: `**clamp(min, ideal, max)** valitsee keskimmäisen arvon, paitsi jos se alittaa minimin tai ylittää maksimin. §font-size: clamp(1.5rem, 1rem + 2vw, 2.75rem)§ on siis vähintään 1.5 rem, enintään 2.75 rem, ja siltä väliltä se kasvaa ikkunan leveyden mukana. §vw§ on [[prosentti|percent]] ikkunan leveydestä: 2vw on 2 % ikkunasta.

§1rem + 2vw§ on kikka, joka pitää kasvun rauhallisena. Pelkkä §vw§ muuttuu isolla näytöllä liian nopeasti ja pienellä liian pieneksi. rem-osuus on lattia, vw-osuus on kasvu.

§min(40rem, 100%)§ on lyhyempi kuin kaksi ominaisuutta §width: 100%§ ja §max-width: 40rem§. §max()§ tekee päinvastoin: se valitsee suuremman. §max(1rem, 2vh)§ ei koskaan ole alle 1 rem, vaikka näkymä olisi matala.

>> Älä käytä clampia jokaiseen marginaaliin. Sitä tarvitaan, kun yksi arvo elää näytön mukana ja sillä on oikea ylä- ja alaraja. Otsikko ja palstan leveys ovat tyypilliset paikat.`,
      en: `**clamp(min, ideal, max)** picks the middle value, unless it goes under the minimum or over the maximum. §font-size: clamp(1.5rem, 1rem + 2vw, 2.75rem)§ is at least 1.5 rem, at most 2.75 rem, and between those it grows with the window. §vw§ is a [[percent|percent]] of the window width: 2vw is 2% of the window.

§1rem + 2vw§ keeps the growth calm. A bare §vw§ gets too fast on a large screen and too small on a narrow one. The rem part is the floor, the vw part is the growth.

§min(40rem, 100%)§ is shorter than the two properties §width: 100%§ and §max-width: 40rem§. §max()§ does the opposite: it picks the larger one. §max(1rem, 2vh)§ is never under 1 rem, even when the view is short.

>> Do not clamp every margin. Use it when one value should live with the screen and has a real floor and ceiling. A heading and a measure are the usual places.`,
    },
    tags: ["clamp", "min", "max", "vw", "fluid", "font-size"],
  },
  {
    id: "has",
    topic: "advanced",
    title: { fi: ":has(), vanhempi joka näkee lapsen", en: ":has(), a parent that sees its child" },
    blurb: {
      fi: ":has() valitsee laatikon sen sisällön perusteella. Kortti voi muuttua, kun sen valintaruutu on päällä, ilman JavaScriptiä.",
      en: ":has() selects a box based on what is inside it. A card can change when its checkbox is on, without JavaScript.",
    },
    points: [
      { fi: ".card:has(input:checked) osuu korttiin, ei valintaruutuun.", en: ".card:has(input:checked) matches the card, not the checkbox." },
      { fi: "Sama käy tyhjälle tilalle: form:has(:invalid).", en: "The same works for an empty field: form:has(:invalid)." },
    ],
    file: "has.css",
    code: `.card:has(input:checked) {
  background: #e8eefc;
  border-color: #1d4ed8;
}

.form:has(:invalid) .hint {
  color: #b42318;
}`,
    preview: preview(
      `.card {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 0.75rem;
  padding: 0.75rem 1rem;
  background: #fff;
  border: 1px solid #dcdcd6;
  border-radius: 0.5rem;
}
.card:has(input:checked) {
  background: #e8eefc;
  border-color: #1d4ed8;
}`,
      `<label class="card"><input type="checkbox" checked> Piiri A mitattu</label>
<label class="card"><input type="checkbox"> Piiri B mitattu</label>`,
    ),
    theory: {
      fi: `**:has()** on vanhempivalitsin. §.card:has(input:checked)§ ei tarkoita valintaruutua. Se tarkoittaa korttia, jonka sisällä on päällä oleva valintaruutu. Ennen tätä vanhemman tyyli piti vaihtaa skriptillä: lue tila, lisää luokka. Nyt selain tekee sen itse.

Sama kuvio käy moneen tarkistukseen. §figure:has(img)§ antaa kuvalle eri marginaalin kuin kuviolle, jossa on vain kuvateksti. §form:has(:invalid)§ voi näyttää yhteenvedon, kun yksikin kenttä on virheellinen. §a:has(img)§ erottaa kuvallisen linkin tekstilinkistä.

:has() lukee puun eteenpäin, joten sitä ei kannata käyttää joka sääntöön. Ehto joka katsoo koko sivua, kuten §body:has(.modal)§, lasketaan uudelleen kun mikä tahansa lapsi muuttuu. Pidä ehto lähellä laatikkoa, jota muutat.

>> Valintaruudun oma väri ei tule tästä. Sen maalaa §accent-color§. :has() maalaa laatikon valintaruudun ympäriltä.`,
      en: `**:has()** is a parent selector. §.card:has(input:checked)§ does not mean the checkbox. It means the card that contains a checkbox which is on. The parent's style used to need a script: read the state, add a class. The browser does that itself now.

The same pattern covers many checks. §figure:has(img)§ gives a different margin to a figure that has a picture than to one with only a caption. §form:has(:invalid)§ can show a summary when any one field is invalid. §a:has(img)§ tells a link that contains a picture apart from a text link.

:has() looks forward through the tree, so do not put it on every rule. A condition that watches the whole page, such as §body:has(.modal)§, is recalculated when any child changes. Keep the condition close to the box you change.

>> The checkbox's own color does not come from this. §accent-color§ paints that. :has() paints the box around the checkbox.`,
    },
    tags: ["has", "parent", "checked", "selector", "valitsin"],
  },
  {
    id: "is-where",
    topic: "advanced",
    title: { fi: ":is() ja :where()", en: ":is() and :where()" },
    blurb: {
      fi: ":is() kirjoittaa monta valitsinta yhteen. :where() tekee saman, mutta sen tarkkuus on nolla, joten myöhempi sääntö voittaa helposti.",
      en: ":is() writes many selectors as one. :where() does the same, but its specificity is zero, so a later rule wins easily.",
    },
    points: [
      { fi: ":is(h1, h2, h3) vastaa kolmea erillistä sääntöä.", en: ":is(h1, h2, h3) matches the same as three separate rules." },
      { fi: ":where() ei nosta tarkkuutta. h2 myöhemmin yliajaa sen.", en: ":where() adds no specificity. A later h2 overrides it." },
    ],
    file: "selectors.css",
    code: `:is(h1, h2, h3) {
  font-family: Inter, sans-serif;
  letter-spacing: -0.02em;
}

:where(h1, h2, h3) {
  margin: 0;
}

h2 {
  margin-top: 0.75rem;
}`,
    preview: preview(
      `:is(h1, h2, h3) { font-family: Inter, sans-serif; letter-spacing: -0.02em; }
:where(h1, h2, h3) { margin: 0; }
h2 { margin-top: 0.75rem; }
h1 { font-size: 1.75rem; }
h2, h3 { font-size: 1.15rem; }`,
      `<h1>Laboratorio</h1>
<h2>Välineet</h2>
<h3>Yleismittari</h3>`,
    ),
    theory: {
      fi: `**:is()** on lista valitsimia suluissa. §:is(h1, h2, h3)§ on sama kuin kolme sääntöä, joissa on samat ominaisuudet. Listaa ei tarvitse toistaa, kun lisäät yhden ominaisuuden. Tarkkuus on listan tarkimman jäsenen tarkkuus. §:is(.card, h2)§ on yhtä tarkka kuin §.card§, myös h2:lle. Se yllättää, jos luulit säännön olevan yhtä heikko kuin h2.

**:where()** on sama lista, mutta tarkkuus on aina nolla. Siksi se sopii oletuksiin. §:where(h1, h2, h3) { margin: 0 }§ nollaa otsikoiden marginaalin, ja myöhempi §h2 { margin-top: 0.75rem }§ voittaa sen ilman että joudut kasvattamaan tarkkuutta tai kirjoittamaan §!important§.

Vanha tapaa kirjoittaa §h1, h2, h3, h4, h5, h6§ joka kerta. :is() pitää listan yhdessä paikassa. Reset-tiedostossa :where() on se, joka ei sotke sinun myöhempiä sääntöjäsi.

>> Älä laita :is()-listaan sekä luokkaa että elementtiä, ellet halua luokan tarkkuutta koko listalle. Jos haluat heikon oletuksen, käytä :where().`,
      en: `**:is()** is a list of selectors in parentheses. §:is(h1, h2, h3)§ is the same as three rules with the same properties. You do not repeat the list when you add one property. Specificity is the specificity of the most specific item in the list. §:is(.card, h2)§ is as specific as §.card§, even for an h2. That surprises you if you thought the rule was as weak as h2.

**:where()** is the same list, but its specificity is always zero. That makes it the right tool for defaults. §:where(h1, h2, h3) { margin: 0 }§ clears the heading margin, and a later §h2 { margin-top: 0.75rem }§ beats it without raising specificity or writing §!important§.

The old habit is to write §h1, h2, h3, h4, h5, h6§ every time. :is() keeps the list in one place. In a reset file, :where() is the one that does not fight your later rules.

>> Do not put both a class and an element in an :is() list unless you want the class specificity for the whole list. For a weak default, use :where().`,
    },
    tags: ["is", "where", "specificity", "selector", "tarkkuus"],
  },
  {
    id: "ratio",
    topic: "advanced",
    title: { fi: "aspect-ratio ja object-fit", en: "aspect-ratio and object-fit" },
    blurb: {
      fi: "aspect-ratio varaa laatikon muodon ennen kuin kuva on ladattu. object-fit rajaa kuvan laatikon sisään ilman että se venyy.",
      en: "aspect-ratio reserves the shape of a box before the image has loaded. object-fit crops the image inside the box without stretching it.",
    },
    points: [
      { fi: "16 / 9 on leveys jaettuna korkeudella.", en: "16 / 9 is the width divided by the height." },
      { fi: "object-fit: cover täyttää laatikon ja leikkaa ylimääräisen.", en: "object-fit: cover fills the box and cuts off the rest." },
    ],
    file: "media.css",
    code: `.frame {
  aspect-ratio: 16 / 9;
  background: #e8eefc;
}

.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`,
    preview: preview(
      `.row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.frame { aspect-ratio: 16 / 9; background: #d9e2fb; border-radius: 0.5rem; overflow: hidden; }
.photo { width: 100%; height: 100%; object-fit: cover; display: block; }`,
      `<div class="row">
  <div class="frame"></div>
  <div class="frame">
    <img class="photo" alt="Mittapöytä" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect fill='%231d4ed8' width='800' height='400'/%3E%3Crect fill='%23f29560' x='80' y='40' width='240' height='320'/%3E%3C/svg%3E">
  </div>
</div>`,
    ),
    theory: {
      fi: `**aspect-ratio** lukitsee laatikon muodon. §aspect-ratio: 16 / 9§ tarkoittaa, että korkeus on leveys kertaa 9/16. Selain varaa tilan heti, vaikka kuva latautuisi myöhemmin. Vanha kikka oli tyhjä elementti, jonka §padding-top: 56.25%§ teki korkeuden. Se prosentti on [[suhde|percent]], mutta sitä on vaikea lukea. 16 / 9 sanoo saman suoraan.

**object-fit** päättää, mitä tapahtuu kun kuvan oma muoto ei ole laatikon muoto. §cover§ täyttää laatikon ja leikkaa reunat. §contain§ näyttää koko kuvan ja jättää tyhjää. Ilman object-fit selain venyttää kuvan, jos sekä leveys että korkeus on annettu. §object-position§ siirtää rajauspistettä, oletus on keskellä.

Kuvakehyksessä molemmat kuuluvat yhteen. Frame varaa 16:9-laatikon. Kuva täyttää sen §width: 100%§, §height: 100%§ ja §object-fit: cover§. Ilman aspect-ratioa tyhjä kehys luhistuu nollakorkeuteen, kunnes kuva saapuu, ja sivu hyppää.

>> Älä laita aspect-ratioa ja kiinteää korkeutta samaan aikaan, ellet tiedä kumpi voittaa. Suhde elää leveyden mukana. Kiinteä korkeus rikkoo sen.`,
      en: `**aspect-ratio** locks the shape of a box. §aspect-ratio: 16 / 9§ means the height is the width times 9/16. The browser reserves the space immediately, even if the image arrives later. The old trick was an empty element whose §padding-top: 56.25%§ made the height. That percent is a [[ratio|percent]], but it is hard to read. 16 / 9 says the same thing directly.

**object-fit** decides what happens when the image's own shape is not the box's shape. §cover§ fills the box and crops the edges. §contain§ shows the whole image and leaves empty space. Without object-fit the browser stretches the image when both width and height are set. §object-position§ moves the crop point. The default is the center.

On a picture frame the two belong together. The frame reserves a 16:9 box. The image fills it with §width: 100%§, §height: 100%§ and §object-fit: cover§. Without aspect-ratio an empty frame collapses to zero height until the image arrives, and the page jumps.

>> Do not set aspect-ratio and a fixed height at the same time unless you know which one wins. The ratio lives with the width. A fixed height breaks it.`,
    },
    tags: ["aspect-ratio", "object-fit", "object-position", "cover", "kuva"],
  },
  {
    id: "color-tools",
    topic: "advanced",
    title: { fi: "light-dark, color-mix ja accent-color", en: "light-dark, color-mix and accent-color" },
    blurb: {
      fi: "Yksi sääntö riittää vaaleaan ja tummaan teemaan. color-mix sekoittaa värin, accent-color maalaa selaimen omat kontrollit.",
      en: "One rule is enough for a light and a dark theme. color-mix blends a color, accent-color paints the browser's own controls.",
    },
    points: [
      { fi: "light-dark() seuraa elementin color-scheme-arvoa.", en: "light-dark() follows the element's color-scheme." },
      { fi: "accent-color vaihtaa valintaruudun ja liukusäätimen värin.", en: "accent-color changes the checkbox and the range slider." },
    ],
    file: "color.css",
    code: `.swatch {
  color-scheme: light dark;
  color: light-dark(#15171c, #f2f4f8);
  background: light-dark(#f7f7f5, #1b2130);
}

.tint {
  background: color-mix(in oklab, #1d4ed8 20%, white);
}

.control {
  accent-color: #1d4ed8;
}`,
    preview: preview(
      `.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.swatch { padding: 0.75rem 1rem; border-radius: 0.5rem; border: 1px solid #dcdcd6; }
.swatch { color: light-dark(#15171c, #f2f4f8); background: light-dark(#f7f7f5, #1b2130); }
.tint { margin-top: 0.75rem; padding: 0.75rem 1rem; border-radius: 0.5rem; background: color-mix(in oklab, #1d4ed8 20%, white); }
.control { accent-color: #1d4ed8; margin-right: 0.4rem; }`,
      `<div class="pair">
  <div class="swatch" style="color-scheme: light">Vaalea teema</div>
  <div class="swatch" style="color-scheme: dark">Tumma teema</div>
</div>
<p class="tint"><input class="control" type="checkbox" checked> Korostus #1d4ed8</p>`,
    ),
    theory: {
      fi: `**light-dark(vaalea, tumma)** palauttaa toisen arvoista sen mukaan, onko elementin väriskeema vaalea vai tumma. §color-scheme: light dark§ kertoo, että laatikko osaa molemmat. Ilman sitä selain ei vaihda light-dark-arvoa, vaikka käyttöjärjestelmä olisi tumma. Et tarvitse kahta tiedostoa etkä luokkaa §.dark§ jokaiseen väriin.

**color-mix(in oklab, #1d4ed8 20%, white)** sekoittaa kaksi väriä. 20 % sinistä ja loput valkoista on vaalea sävy samaa sävyä, ei erillinen keksitty heksa. oklab sekoittaa niin, että tulos näyttää tasaiselta. Heksa itsessään on [[kolme kanavaa|color]]. Sekoitus säästää sinut käsin lasketulta pastellilta.

**accent-color** maalaa selaimen oman valintaruudun, valinta-napin ja liukusäätimen. Ilman sitä jokainen selain käyttää omaa sinistään. Yksi rivi riittää. Oma piirretty valintaruutu, joka on span ja piilotettu input, on yleensä turha työ.

>> light-dark ei vaihda kuvaa tai asettelua. Se vaihtaa värin. Jos tumma teema tarvitsee eri rajauksen, se on yhä erillinen sääntö.`,
      en: `**light-dark(light, dark)** returns one of the two values depending on whether the element's color scheme is light or dark. §color-scheme: light dark§ says the box can do both. Without it the browser does not switch the light-dark value, even when the operating system is dark. You do not need two files, or a §.dark§ class on every color.

**color-mix(in oklab, #1d4ed8 20%, white)** blends two colors. 20% blue and the rest white is a light tint of the same hue, not a separate invented hex. oklab blends so the result looks even. A hex itself is [[three channels|color]]. The mix saves you a pastel calculated by hand.

**accent-color** paints the browser's own checkbox, radio and range. Without it every browser uses its own blue. One line is enough. A hand-drawn checkbox, made of a span and a hidden input, is usually wasted work.

>> light-dark does not swap a picture or a layout. It swaps a color. If the dark theme needs a different crop, that is still a separate rule.`,
    },
    tags: ["light-dark", "color-mix", "accent-color", "color-scheme", "väri"],
  },
  {
    id: "container",
    topic: "advanced",
    title: { fi: "Container-kysely", en: "A container query" },
    blurb: {
      fi: "Komponentti vaihtaa asettelua oman laatikkonsa leveyden mukaan, ei koko ikkunan. Sama kortti toimii sivupalkissa ja pääpalstassa.",
      en: "A component changes layout by the width of its own box, not the whole window. The same card works in a sidebar and in the main column.",
    },
    points: [
      { fi: "container-type: inline-size tekee laatikosta mitattavan.", en: "container-type: inline-size makes the box measurable." },
      { fi: "@container katsoo sitä laatikkoa, ei näyttöä.", en: "@container watches that box, not the screen." },
    ],
    file: "container.css",
    code: `.slot {
  container-type: inline-size;
}

.reading {
  display: grid;
  gap: 0.25rem;
}

@container (min-width: 20rem) {
  .reading {
    grid-template-columns: 5rem 1fr;
    align-items: center;
  }
}`,
    preview: preview(
      `.pair { display: grid; grid-template-columns: 9rem 1fr; gap: 0.75rem; }
.slot { container-type: inline-size; }
.reading { display: grid; gap: 0.25rem; padding: 0.75rem; background: #fff; border: 1px solid #dcdcd6; border-radius: 0.5rem; }
.name { font-weight: 600; }
@container (min-width: 20rem) {
  .reading { grid-template-columns: 5rem 1fr; align-items: center; }
}`,
      `<div class="pair">
  <div class="slot"><div class="reading"><span class="name">12 V</span><span>Kapea palkki</span></div></div>
  <div class="slot"><div class="reading"><span class="name">12 V</span><span>Leveä palsta, sama komponentti</span></div></div>
</div>`,
    ),
    theory: {
      fi: `**Container-kysely** mittaa komponentin vanhemman, ei ikkunaa. §container-type: inline-size§ tekee laatikosta säiliön, jonka leveyttä lapset saavat kysyä. §@container (min-width: 20rem)§ on tosi, kun se säiliö on vähintään 20 rem. Media-kysely olisi katsonut koko selainikkunaa ja vaihtanut sivupalkin kortinkin riviksi.

Tämä on se syy, miksi sama kortti voidaan pudottaa kahteen paikkaan. Kapeassa palkissa nimi ja teksti ovat allekkain. Leveässä palstassa ne ovat vierekkäin. Komponentti ei tiedä, millä sivulla se on. Se tietää, paljonko tilaa se sai.

Ilman §container-type§ kysely ei näe mitään. Ominaisuus pitää olla säiliöllä, ei lapsella jota muutat. Lapsi vain kirjoittaa @container-säännön.

>> Älä tee joka divistä säiliötä. Mittaaminen maksaa. Merkitse se laatikko, jonka leveys oikeasti päättää asettelun: kortin paikka, ei jokainen span.`,
      en: `A **container query** measures the component's parent, not the window. §container-type: inline-size§ makes a box a container whose width the children may ask about. §@container (min-width: 20rem)§ is true when that container is at least 20 rem. A media query would have watched the whole browser window and turned the sidebar card into a row as well.

This is why the same card can be dropped in two places. In a narrow rail the name and the text stack. In a wide column they sit side by side. The component does not know which page it is on. It knows how much space it was given.

Without §container-type§ the query sees nothing. The property belongs on the container, not on the child you change. The child only writes the @container rule.

>> Do not make every div a container. Measuring has a cost. Mark the box whose width actually decides the layout: the card's slot, not every span.`,
    },
    tags: ["container", "container-type", "inline-size", "@container", "komponentti"],
  },
  {
    id: "snap",
    topic: "advanced",
    title: { fi: "scroll-snap", en: "scroll-snap" },
    blurb: {
      fi: "Vierittävä rivi pysähtyy kortin kohdalle. Karuselli syntyy ilman JavaScriptiä, kunhan rivi pääsee vierimään.",
      en: "A scrolling row stops on a card. A carousel appears without JavaScript, as long as the row is allowed to scroll.",
    },
    points: [
      { fi: "scroll-snap-type kuuluu vierittävälle vanhemmalle.", en: "scroll-snap-type belongs on the parent that scrolls." },
      { fi: "scroll-snap-align kuuluu lapselle, johon pysähdytään.", en: "scroll-snap-align belongs on the child you stop on." },
    ],
    file: "snap.css",
    code: `.track {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.slide {
  flex: 0 0 70%;
  scroll-snap-align: start;
}`,
    preview: preview(
      `.track {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 0.5rem;
}
.slide {
  flex: 0 0 70%;
  scroll-snap-align: start;
  min-height: 6rem;
  display: grid;
  place-items: center;
  background: #fff;
  border: 1px solid #dcdcd6;
  border-radius: 0.5rem;
}`,
      `<div class="track">
  <div class="slide">Piiri A · 12 V</div>
  <div class="slide">Piiri B · 5 V</div>
  <div class="slide">Piiri C · 3.3 V</div>
</div>`,
    ),
    theory: {
      fi: `**scroll-snap-type** kertoo vierittävälle laatikolle, mihin suuntaan ja miten tiukasti pysähdytään. §x mandatory§ tarkoittaa vaakasuuntaa ja sitä, että selain ei jätä vieritystä kahden kortin väliin. §proximity§ pysähtyy vain, jos olet jo lähellä rajaa. mandatory on karusellissa selkeämpi.

**scroll-snap-align: start** laitetaan kortille. Vieritys lukittuu kortin alkuun. §center§ lukitsee kortin keskelle, mikä sopii jos haluat kurkistaa seuraavaa reunaa. Lapsen leveys pitää olla pienempi kuin rata, muuten mitään ei vieritetä. §flex: 0 0 70%§ pitää kortin 70 % radan leveydestä eikä anna sen kutistua.

Vanha karuselli oli skripti, joka laski siirron ja esti tavallisen vierityksen. scroll-snap jättää vierityksen selaimelle. Näppäimistö, pyyhkäisy ja vierityspalkki toimivat ilman omaa koodia.

>> Piilota vierityspalkki vain, jos jäljellä on muu merkki siitä että riviä voi vierittää. Pakollinen pysäytys ilman vihjettä näyttää rikkinäiseltä sivulta.`,
      en: `**scroll-snap-type** tells a scrolling box which axis to stop on and how firmly. §x mandatory§ means the horizontal axis, and that the browser must not leave the scroll between two cards. §proximity§ stops only when you are already near an edge. mandatory is clearer for a carousel.

**scroll-snap-align: start** goes on the card. The scroll locks to the start of the card. §center§ locks the card in the middle, which fits if you want a peek of the next edge. The child has to be narrower than the track, or nothing scrolls. §flex: 0 0 70%§ keeps the card at 70% of the track and does not let it shrink.

The old carousel was a script that calculated a translate and blocked normal scrolling. scroll-snap leaves scrolling to the browser. The keyboard, a swipe and the scrollbar work without your own code.

>> Hide the scrollbar only if something else still shows that the row can move. A mandatory stop with no hint looks like a broken page.`,
    },
    tags: ["scroll-snap", "carousel", "overflow", "flex", "karuselli"],
  },
  {
    id: "balance",
    topic: "advanced",
    title: { fi: "text-wrap: balance", en: "text-wrap: balance" },
    blurb: {
      fi: "Otsikko jakaa rivit tasaisesti. Viimeiselle riville ei jää yksinäistä sanaa, eikä sitä tarvitse katkoa käsin.",
      en: "A heading splits its lines evenly. The last line does not keep a single leftover word, and you do not break it by hand.",
    },
    points: [
      { fi: "balance tasaa rivien pituuden. pretty välttää yksinäisen sanan.", en: "balance evens the line lengths. pretty avoids a single leftover word." },
      { fi: "Käytä otsikossa, älä pitkässä kappaleessa.", en: "Use it on a heading, not on a long paragraph." },
    ],
    file: "wrap.css",
    code: `.title {
  max-width: 16rem;
  text-wrap: balance;
}

.prose {
  text-wrap: pretty;
}`,
    preview: preview(
      `.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
h2 { margin: 0; font-size: 1.35rem; max-width: 11rem; }
.plain { text-wrap: wrap; }
.balanced { text-wrap: balance; }
.label { display: block; margin-bottom: 0.35rem; font-size: 0.75rem; color: #40444d; }`,
      `<div class="pair">
  <div><span class="label">wrap</span><h2 class="plain">Mittaa jännite ennen vastuksen vaihtoa</h2></div>
  <div><span class="label">balance</span><h2 class="balanced">Mittaa jännite ennen vastuksen vaihtoa</h2></div>
</div>`,
    ),
    theory: {
      fi: `**text-wrap: balance** pyytää selainta tekemään otsikon riveistä suunnilleen yhtä pitkiä. Ilman sitä ensimmäinen rivi täyttyy ja viimeiselle jää yksi sana. Ennen tätä katkaisu tehtiin §<br>§-tunnisteella, joka meni rikki kun teksti käännettiin tai laatikko vaihtoi leveyttä.

**text-wrap: pretty** on kappaleelle. Se ei tasaa kaikkia rivejä, mutta välttää viimeisen rivin yksinäisen sanan, jos sen voi tehdä pientä säätöä liikuttamalla. Pitkässä tekstissä balance on hidas ja tekee kummallisen tasaisia palstoja. pretty on silloin oikea.

Ominaisuus ei muuta sisältöä. Se ei lisää tavutusta. Tavutus on yhä §hyphens: auto§ ja oikea §lang§ html-elementissä. Suomi tavuttaa eri kohdista kuin englanti.

>> balance laskee monta vaihtoehtoa. Rajaa se otsikoihin ja muutaman rivin nostoihin. Älä laita sitä artikkelin jokaiselle kappaleelle.`,
      en: `**text-wrap: balance** asks the browser to make a heading's lines about the same length. Without it the first line fills up and the last line keeps one word. The old fix was a §<br>§, which broke when the text was translated or the box changed width.

**text-wrap: pretty** is for a paragraph. It does not even every line, but it avoids a single word on the last line when a small adjustment can do that. On a long text, balance is slow and makes oddly even columns. pretty is the right one then.

The property does not change the content. It does not add hyphenation. Hyphenation is still §hyphens: auto§ and the right §lang§ on the html element. Finnish hyphenates in different places than English.

>> balance tries many options. Keep it on headings and short pull quotes. Do not put it on every paragraph of an article.`,
    },
    tags: ["text-wrap", "balance", "pretty", "heading", "otsikko"],
  },
  {
    id: "logical",
    topic: "advanced",
    title: { fi: "Loogiset ominaisuudet", en: "Logical properties" },
    blurb: {
      fi: "margin-inline ja padding-block seuraavat tekstin suuntaa. Sama sääntö toimii vasemmalta oikealle ja oikealta vasemmalle.",
      en: "margin-inline and padding-block follow the writing direction. The same rule works left to right and right to left.",
    },
    points: [
      { fi: "inline on rivin suunta. block on rivien pinoamissuunta.", en: "inline is the direction of a line. block is the direction lines stack." },
      { fi: "margin-inline: auto keskittää molemmissa suunnissa.", en: "margin-inline: auto centers in both directions." },
    ],
    file: "logical.css",
    code: `.note {
  margin-inline: auto;
  padding-block: 0.75rem;
  padding-inline: 1rem;
  border-inline-start: 4px solid #1d4ed8;
  max-width: 24rem;
}`,
    preview: preview(
      `.note {
  margin-inline: auto;
  padding-block: 0.75rem;
  padding-inline: 1rem;
  border-inline-start: 4px solid #1d4ed8;
  max-width: 24rem;
  background: #fff;
}
.rtl { direction: rtl; margin-top: 0.75rem; }`,
      `<p class="note">Lue arvo ennen kuin vaihdat vastuksen.</p>
<p class="note rtl">اقرأ القيمة قبل تبديل المقاومة.</p>`,
    ),
    theory: {
      fi: `**Looginen ominaisuus** puhuu tekstin suunnasta, ei näytön vasemmasta reunasta. §padding-inline§ on rivin suuntainen täyte, alussa ja lopussa. §padding-block§ on rivien välissä, ennen ja jälkeen. Kun sivun §direction§ on §rtl§, inline-start on oikea reuna. §padding-left§ olisi yhä vasen reuna, ja reunaviiva jäisi väärälle puolelle.

§margin-inline: auto§ keskittää laatikon molemmissa kirjoitussuunnissa. §margin-left: auto; margin-right: auto§ tekee saman vain vasemmalta oikealle kirjoitetussa sivussa, ja silloinkin kahdella rivillä. §border-inline-start§ on korostusviiva tekstin alussa. Se vaihtaa puolta suunnan mukana.

§inset-inline-start: 0§ on vastaava sijainnille. Vanha §left: 0§ ei vaihdu. Jos komponentti siirtyy suomenkieliseltä sivulta arabiankieliselle, loogiset ominaisuudet eivät vaadi toista tyylitiedostoa.

>> Voit sekoittaa fyysisen ja loogisen säännön. Myöhempi voittaa tavallisen tarkkuuden mukaan. Valitse looginen, kun arvo kuuluu tekstiin, ja fyysinen vain kun suunta on oikeasti näyttö, esimerkiksi koko sivun varjo.`,
      en: `A **logical property** talks about the writing direction, not the left edge of the screen. §padding-inline§ is padding along the line, at the start and the end. §padding-block§ is between lines, before and after. When the page's §direction§ is §rtl§, inline-start is the right edge. §padding-left§ would still be the left edge, and the rule would sit on the wrong side.

§margin-inline: auto§ centers a box in both writing directions. §margin-left: auto; margin-right: auto§ does the same only on a left-to-right page, and it takes two lines. §border-inline-start§ is the accent rule at the start of the text. It switches sides with the direction.

§inset-inline-start: 0§ is the matching idea for position. The old §left: 0§ does not switch. If a component moves from a Finnish page to an Arabic page, logical properties do not need a second stylesheet.

>> You can mix a physical rule and a logical one. The later one wins by ordinary specificity. Pick logical when the value belongs to the text, and physical only when the direction really is the screen, for example a shadow of the whole page.`,
    },
    tags: ["logical", "margin-inline", "padding-block", "rtl", "inline"],
  },
  {
    id: "layer",
    topic: "advanced",
    title: { fi: "@layer", en: "@layer" },
    blurb: {
      fi: "Kerros ratkaisee ristiriidan ennen tarkkuutta. Myöhempi kerros voittaa, vaikka aiemman kerroksen valitsin olisi tarkempi.",
      en: "A layer settles a conflict before specificity. A later layer wins, even when the earlier layer's selector is more specific.",
    },
    points: [
      { fi: "Järjestys julistetaan kerran: @layer reset, components.", en: "Declare the order once: @layer reset, components." },
      { fi: "Kerrosten ulkopuolinen tyyli voittaa kerroksissa olevat.", en: "A style outside any layer beats styles that are in layers." },
    ],
    file: "layer.css",
    code: `@layer reset, components;

@layer reset {
  button.danger {
    background: #b42318;
    color: white;
  }
}

@layer components {
  .danger {
    background: #1d4ed8;
  }
}`,
    preview: preview(
      `@layer reset, components;
@layer reset {
  button.danger { background: #b42318; color: white; border: 0; padding: 0.5rem 0.8rem; border-radius: 0.375rem; }
}
@layer components {
  .danger { background: #1d4ed8; }
}`,
      `<button class="danger">Tallenna</button>`,
    ),
    theory: {
      fi: `**@layer** jakaa tyylit kasoihin, joiden järjestys on sovittu. §@layer reset, components§ sanoo, että components voittaa resetin. Sen jälkeen tarkkuudella ei ole väliä näiden kasojen välillä. Esimerkissä §button.danger§ on tarkempi kuin §.danger§, mutta se on alemmassa kerroksessa, joten nappi on sininen eikä punainen.

Ilman kerroksia tarkempi valitsin voittaa aina. Reset yrittää olla heikko, mutta yksi §button.danger§ reset-tiedostossa kaataa komponentin luokan. Silloin komponentti kasvattaa tarkkuutta tai lisää §!important§. Kerros tekee järjestyksestä näkyvän: reset, sitten teema, sitten komponentit.

Järjestys pitää julistaa ennen kerrosten täyttöä. Ensimmäinen kerta, kun selain näkee nimen, voi lukita järjestyksen. Kirjoita lista tiedoston alkuun. Kerrosten ulkopuolelle jäävä tyyli voittaa kaikki kerrokset. Se sopii sivukohtaiseen poikkeukseen, mutta jos kaikki on ulkopuolella, kerroksista ei ole hyötyä.

>> Älä laita kolmannen osapuolen widgettiä samaan kerrokseen oman komponenttisi kanssa. Anna sille oma varhainen kerros, jotta sen tarkat valitsimet eivät yliaja nappejasi.`,
      en: `**@layer** splits styles into piles whose order is agreed. §@layer reset, components§ says that components beats reset. After that, specificity does not matter between these piles. In the example §button.danger§ is more specific than §.danger§, but it sits in the lower layer, so the button is blue and not red.

Without layers the more specific selector always wins. A reset tries to stay weak, but one §button.danger§ in the reset file overturns a component class. The component then raises specificity or adds §!important§. A layer makes the order visible: reset, then theme, then components.

Declare the order before filling the layers. The first time the browser sees a name, it can lock the order. Write the list at the top of the file. A style left outside every layer beats all layers. That fits a one-page exception, but if everything is outside, the layers do nothing.

>> Do not put a third-party widget in the same layer as your own component. Give it an early layer of its own, so its specific selectors do not override your buttons.`,
    },
    tags: ["layer", "cascade", "specificity", "important", "kaskadi"],
  },
  {
    id: "glass",
    topic: "advanced",
    title: { fi: "backdrop-filter", en: "backdrop-filter" },
    blurb: {
      fi: "backdrop-filter sumentaa sen, mikä näkyy laatikon takana. Himmeä paneeli syntyy ilman erillistä kuvaa.",
      en: "backdrop-filter blurs whatever shows through behind the box. A frosted panel appears without a separate image.",
    },
    points: [
      { fi: "Taustan pitää näkyä läpi. Läpinäkymätön tausta peittää sumennuksen.", en: "The background has to show through. An opaque background hides the blur." },
      { fi: "currentColor vie reunuksen ja ikonin samaan väriin kuin teksti.", en: "currentColor takes the border and the icon to the same color as the text." },
    ],
    file: "glass.css",
    code: `.panel {
  background: rgb(255 255 255 / 0.72);
  backdrop-filter: blur(12px);
  border: 1px solid currentColor;
  color: #15171c;
}`,
    preview: preview(
      `.stage {
  padding: 2rem 1rem;
  background:
    linear-gradient(135deg, #1d4ed8, #9eb6ff 40%, #f2f4f8 40%, #f2f4f8),
    #1d4ed8;
}
.panel {
  max-width: 16rem;
  padding: 0.9rem 1rem;
  background: rgb(255 255 255 / 0.72);
  backdrop-filter: blur(12px);
  border: 1px solid currentColor;
  border-radius: 0.5rem;
  color: #15171c;
}`,
      `<div class="stage"><div class="panel">12 V lasin takana</div></div>`,
    ),
    theory: {
      fi: `**backdrop-filter: blur(12px)** sumentaa pikselit, jotka ovat laatikon takana, ei laatikon omaa taustakuvaa. Siksi laatikon oma §background§ ei saa olla peittävä. §rgb(255 255 255 / 0.72)§ on valkoinen, jonka läpi tausta vielä näkyy. Ilman läpinäkyvyyttä sumennus lasketaan, mutta sitä ei näe.

**currentColor** on tämän elementin §color§. §border: 1px solid currentColor§ seuraa tekstin väriä. Jos teksti vaihtuu tummaksi, reunus vaihtuu mukana. Sama käy svg-ikonille, jonka §stroke§ on currentColor. Et tarvitse erillistä muuttujaa reunusta varten, ellet halua reunuksesta eri sävyä kuin tekstistä.

Sumennus on raskas isoilla pinnoilla. Selain voi joutua piirtämään taustan kahdesti. Käytä sitä pienessä paneelissa, joka kelluu kuvan tai värikentän päällä, ei koko sivun taustana. Jos haluat sumentaa laatikon oman sisällön etkä takaosaa, ominaisuus on §filter§, ei backdrop-filter.

>> Tarkista kontrasti lasin läpi. Valkoinen 72 % sinisen päällä voi pudottaa tekstin alle luettavan rajan. Jos tausta vaihtuu, lasi ei ole automaattisesti turvallinen.`,
      en: `**backdrop-filter: blur(12px)** blurs the pixels behind the box, not the box's own background image. That is why the box's own §background§ must not be opaque. §rgb(255 255 255 / 0.72)§ is white that the background still shows through. Without transparency the blur is calculated, but you cannot see it.

**currentColor** is this element's §color§. §border: 1px solid currentColor§ follows the text color. If the text becomes dark, the border changes with it. The same goes for an svg icon whose §stroke§ is currentColor. You do not need a separate variable for the border, unless you want the border to be a different shade than the text.

Blur is expensive on large surfaces. The browser may have to paint the background twice. Use it on a small panel floating over a picture or a color field, not as the background of the whole page. If you want to blur the box's own content instead of what is behind it, the property is §filter§, not backdrop-filter.

>> Check the contrast through the glass. White at 72% over blue can drop the text below a readable ratio. If the background changes, the glass is not automatically safe.`,
    },
    tags: ["backdrop-filter", "blur", "currentColor", "glass", "sumennus"],
  },
];
