import type { Lesson } from "./types";

export const cssSeniorLessons: Lesson[] = [
  {
    id: "transition",
    topic: "senior",
    title: { fi: "Siirtymä ja muunnos", en: "Transition and transform" },
    blurb: {
      fi: "transition animaatioi ominaisuuden muutoksen. transform siirtää, skaalaa ja kiertää laatikkoa ilman että sivun asettelu lasketaan uudelleen.",
      en: "transition animates a property change. transform moves, scales and rotates a box without making the page recalculate layout.",
    },
    points: [
      { fi: "Animoitava ominaisuus pitää mainita. all on viimeinen vaihtoehto.", en: "Name the property you animate. all is the last resort." },
      { fi: "Kunnioita prefers-reduced-motion -asetusta.", en: "Honor the prefers-reduced-motion setting." },
    ],
    file: "motion.css",
    code: `.card {
  transition: transform 180ms ease, background-color 180ms ease;
}

.card:hover {
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .card {
    transition: none;
  }
}`,
    theory: {
      fi: `## Muutos ei ole vielä liike

**Siirtymä** kertoo selaimelle, että ominaisuuden uusi arvo ei vaihdu yhdessä frameessa. §transition: transform 180ms ease§ tarkoittaa: kun transform muuttuu, käytä 180 millisekuntia ja hidasta päätä. Ilman siirtymää hover-tila vain hyppää. Siirtymä ei käynnisty itsestään. Jokin säännön muutos, yleensä §:hover§, §:focus-visible§ tai luokka jonka skripti lisää, vaihtaa arvon. Selain interpoloi vanhan ja uuden väliltä.

Kaikki ominaisuudet eivät interpoloidu järkevästi. Väri, läpinäkyvyys, transform ja pituudet toimivat. §display§ ja §font-family§ eivät. Jos listaat ominaisuudeksi §all§, selain yrittää animoida kaiken, myös sen mitä et ajatellut, ja sivu voi tuntua hitaalta. Nimeä ominaisuus.

## transform

**Muunnos** piirtää laatikon eri paikkaan, kokoon tai kulmaan sen jälkeen kun asettelu on laskettu. §translateY(-2px)§ nostaa korttia kaksi pikseliä. Naapurit eivät siirry, koska laatikon varaama paikka asettelussa ei muutu. §top§ ja §margin§ sen sijaan muuttavat asettelua, ja selain voi joutua laskemaan sivun uudelleen. Hover-nostoon transform on oikea työkalu.

§scale§ ja §rotate§ ovat samaan ominaisuuteen yhdistettävissä: §transform: translateY(-2px) scale(1.02)§. Järjestys luetaan oikealta vasemmalle. Älä animaoi scalea arvosta 0, jos elementin pitää pysyä napsautettavana. Nollakokoinen laatikko ei saa osumia.

§transform-origin§ on piste, jonka ympäri kierto ja skaalaus tapahtuvat. Oletus on keskipiste. Valikolle, joka aukeaa kulmasta, origin on se kulma.

§will-change: transform§ voi auttaa selaajaa varautumaan, mutta se ei ole oletuskorjaus. Liian monessa elementissä se kuluttaa muistia. Laita se vain sille laatikolle, jonka tiedät liikkuvan usein.

## Liike jota käyttäjä ei halua

Osa ihmisistä saa pahoinvoinnin liikkeestä. Käyttöjärjestelmässä on asetus, jonka selain näkee kyselynä §prefers-reduced-motion: reduce§. Sen sisällä siirtymä sammutetaan tai jätetään hyvin lyhyeksi. Tieto ei katoa. Vain liike katoaa. Kurssityössä tämä kysely kuuluu jokaiseen siirtymään, ei vain "jos ehtii".

>> Älä animaatiolla peitä hitautta. 180 millisekuntia on palautetta. 800 millisekuntia on odotusta, jonka käyttäjä yrittää keskeyttää. Jos tila vaihtuu joka tapauksessa, pidä liike lyhyenä.

Seniori kysyy, kertooko liike jotain. Kortin nousu hoverissa kertoo, että se on painettavissa. Jatkuva kellunta ei kerro mitään ja väsyttää. Yksi siirtymä yhdessä ominaisuudessa riittää, kunnes osaat sanoa miksi toinenkin tarvitaan.`,
      en: `## A change is not yet motion

A **transition** tells the browser that a property's new value does not switch in one frame. §transition: transform 180ms ease§ means: when transform changes, take 180 milliseconds and ease the ends. Without a transition a hover state just jumps. A transition does not start by itself. Some rule change, usually §:hover§, §:focus-visible§ or a class a script adds, changes the value. The browser interpolates between the old and the new.

Not every property interpolates sensibly. Color, opacity, transform and lengths do. §display§ and §font-family§ do not. If you list §all§, the browser tries to animate everything, including what you did not think about, and the page can feel slow. Name the property.

## transform

A **transform** draws the box in a different place, size or angle after layout has been calculated. §translateY(-2px)§ lifts a card by two pixels. The neighbors do not move, because the space the box reserved in layout does not change. §top§ and §margin§ do change layout, and the browser may have to recalculate the page. For a hover lift, transform is the right tool.

§scale§ and §rotate§ can share the same property: §transform: translateY(-2px) scale(1.02)§. The order is read from right to left. Do not animate scale from 0 if the element must stay clickable. A zero-size box receives no hits.

§transform-origin§ is the point scale and rotation happen around. The default is the center. For a menu that opens from a corner, the origin is that corner.

§will-change: transform§ can help the browser prepare, but it is not a default fix. On too many elements it spends memory. Put it only on the box you know moves often.

## Motion the user does not want

Some people get sick from motion. The operating system has a setting the browser sees as the query §prefers-reduced-motion: reduce§. Inside it, turn the transition off or keep it very short. The information stays. Only the motion goes. On this course that query belongs on every transition, not only "if there is time".

>> Do not cover slowness with animation. 180 milliseconds is feedback. 800 milliseconds is a wait the user tries to interrupt. If the state changes anyway, keep the motion short.

A senior asks whether the motion tells you something. A card rising on hover says it can be pressed. A constant float says nothing and tires the eye. One transition on one property is enough until you can say why a second one is needed.`,
    },
    tags: ["transition", "transform", "hover", "prefers-reduced-motion", "liike"],
  },
  {
    id: "arkkitehtuuri",
    topic: "senior",
    title: { fi: "Tyylin arkkitehtuuri", en: "Style architecture" },
    blurb: {
      fi: "Luokka tekee yhden työn. Kerros ratkaisee riidan ennen tarkkuutta. !important on merkki siitä, että järjestys on jo hukassa.",
      en: "A class does one job. A layer settles a fight before specificity. !important is a sign the order is already lost.",
    },
    points: [
      { fi: "Nimeä asia, älä ulkoasua: .card, ei .blue-box.", en: "Name the thing, not the look: .card, not .blue-box." },
      { fi: "Uusi komponentti ei yliaja vanhaa kasvattamalla valitsinta.", en: "A new component does not override an old one by growing the selector." },
    ],
    file: "architecture.css",
    code: `@layer reset, components;

@layer reset {
  button {
    font: inherit;
  }
}

@layer components {
  .danger {
    background: #b42318;
    color: white;
  }
}`,
    theory: {
      fi: `## Yksi luokka, yksi syy muuttua

**Arkkitehtuuri** on se, miten tyylit pysyvät muutettavina kun sivuja tulee lisää. Ensimmäinen sivu kestää mitä tahansa. Kymmenes sivu paljastaa, että sininen laatikon luokka on käytössä painikkeessa, kortissa ja varoituksessa, eikä väriä voi vaihtaa yhdessä paikassa.

Nimeä luokka asian mukaan. §.card§ on kortti. §.danger§ on vaarallinen toiminto. §.blue-box§ on tämän päivän väri, ja huomenna väri on toinen mutta nimi valehtelee. C++:ssa et nimeä funktiota sen mukaan, että se sattuu palauttamaan kokonaisluvun tänään. Sama kuri pätee luokkaan.

Luokka tekee yhden työn. Kortin tausta, reunus ja säde kuuluvat samaan luokkaan, jos ne vaihtuvat aina yhdessä. Tekstin koko ei kuulu sinne, jos sama kortti on otsikossa ja taulukossa eri kokoisena. Silloin koko on oma luokka tai otsikon oma sääntö.

## Tarkkuus ei ole arkkitehtuuri

Kun kaksi sääntöä riitelee, voit aina kirjoittaa pidemmän valitsimen. §.page .main .card button.danger§ voittaa lähes kaiken ja häviää seuraavalle, joka lisää vielä yhden kääreen. Tätä kutsutaan tarkkuussodaksi. Sen loppu on §!important§. Important voittaa tavallisen säännön ja häviää seuraavalle importantille. Se on lopetettava tie.

§@layer§ katkaisee tien. Julistat järjestyksen kerran: reset, sitten komponentit. Myöhempi kerros voittaa, vaikka aiemman valitsin olisi pidempi. Reset saa olla karkea, koska se ei voi vahingossa peittää komponenttia. Komponentti saa olla lyhyt luokka, koska sen ei tarvitse huutaa resetin yli.

Kerrosten ulkopuolinen tyyli voittaa kerrokset. Se sopii yhdelle sivulle tehtyyn poikkeukseen. Jos kaikki tyylit ovat ulkopuolella, kerroksista ei ole hyötyä. Kolmannen osapuolen widget saa oman varhaisen kerroksen, jotta sen pitkät valitsimet eivät maalaa sinun nappejasi.

## Mitä ei abstrahoida

Älä rakenna luokkaa jokaista ominaisuutta varten, ennen kuin sama yhdistelmä toistuu. §.margin-top-4§ sata kertaa on työkalu, jonka hinta on se, että HTML alkaa näyttää tyylitiedostolta. Kurssilla riittää komponentin luokka ja muutama tilaluokka: §.card§, §.card.is-selected§. Tila on oma sana, ei uusi kopio koko kortista.

Muuttuja väriin ja väliin kuuluu §:root§-kohtaan, kun sama arvo toistuu. Yksi kerta käytetty väri saa olla suoraan säännössä. Muuttuja, jota kukaan ei vaihda, on vain epäsuora nimi.

>> Älä korjaa yksittäistä sivua importantilla "vain nyt". Se nyt jää. Etsi kumpi sääntö on väärässä kerroksessa tai väärässä komponentissa, ja siirrä se.

Seniori lukee tyylitiedoston kuin moduulin. Hän osaa sanoa, mikä luokka omistaa kortin ulkoasun, mikä luokka omistaa vaaran, ja missä järjestyksessä riita ratkaistaan. Jos vastausta ei ole, seuraava tekijä keksii neljännen sinisen.`,
      en: `## One class, one reason to change

**Architecture** is how styles stay changeable once there are more pages. The first page survives anything. The tenth page reveals that a blue-box class is used on a button, a card and a warning, and the color cannot be changed in one place.

Name a class after the thing. §.card§ is a card. §.danger§ is a dangerous action. §.blue-box§ is today's color, and tomorrow the color is different while the name lies. In C++ you do not name a function after the fact that it happens to return an int today. The same discipline applies to a class.

A class does one job. A card's background, border and radius belong in the same class if they always change together. The text size does not belong there if the same card is a different size in a heading and in a table. Then the size is its own class, or the heading's own rule.

## Specificity is not architecture

When two rules fight, you can always write a longer selector. §.page .main .card button.danger§ beats almost everything and loses to the next person who adds one more wrapper. This is a specificity war. Its ending is §!important§. Important beats an ordinary rule and loses to the next important. It is a road you should stop.

§@layer§ cuts the road. You declare the order once: reset, then components. A later layer wins even when the earlier selector is longer. A reset may be crude, because it cannot accidentally cover a component. A component may be a short class, because it does not have to shout over the reset.

A style outside every layer beats the layers. That fits an exception made for one page. If every style is outside, the layers do nothing. A third-party widget gets its own early layer, so its long selectors do not paint your buttons.

## What not to abstract

Do not build a class for every property before the same combination repeats. §.margin-top-4§ a hundred times is a tool whose cost is that the HTML starts to look like a stylesheet. On this course a component class and a few state classes are enough: §.card§, §.card.is-selected§. A state is its own word, not a new copy of the whole card.

A variable for a color and a space belongs on §:root§ when the same value repeats. A color used once may sit directly in the rule. A variable nobody changes is only an indirect name.

>> Do not fix one page with important "just for now". That now stays. Find which rule is in the wrong layer or the wrong component, and move it.

A senior reads a stylesheet like a module. They can say which class owns the card's look, which class owns danger, and in which order a fight is settled. If there is no answer, the next author invents a fourth blue.`,
    },
    tags: ["architecture", "layer", "specificity", "important", "class", "nimeäminen"],
  },
];
