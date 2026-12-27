import type { Lesson } from "./types";

export const reactSeniorLessons: Lesson[] = [
  {
    id: "ajattelu",
    topic: "senior",
    title: { fi: "Reactin malli", en: "The React model" },
    blurb: {
      fi: "Käyttöliittymä on funktion tulos tilasta. Et pidä osoitinta nappiin ja kirjoita siihen tekstiä. Muutat tilaa, ja React piirtää puun uudelleen.",
      en: "The interface is a function of state. You do not keep a pointer to a button and write text into it. You change state, and React draws the tree again.",
    },
    points: [
      { fi: "Älä muuta DOMia käsin komponentin seassa.", en: "Do not change the DOM by hand inside a component." },
      { fi: "Sama tila ja samat propsit tuottavat saman puun.", en: "The same state and the same props produce the same tree." },
    ],
    file: "model.tsx",
    code: `function Counter({ initial }: { initial: number }) {
  const [count, setCount] = useState(initial);
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`,
    theory: {
      fi: `## Funktio, ei olio joka elää sivulla

**Reactin malli** on tämä: käyttöliittymä on funktion tulos. Funktio saa tiedot, propsit ja tilan, ja palauttaa kuvauksen puusta. React vertaa kuvausta edelliseen ja päivittää vain sen, mikä muuttui. Et pidä hallussasi napin osoitinta etkä kirjoita sille §textContent§-arvoa, kuten tekisit DOMissa tai C++:n widget-osoittimella.

Kun käyttäjä painaa nappia, et muuta nappia. Kutsut §setCount§. Se pyytää uuden piirron. Funktio ajetaan uudelleen. Se palauttaa napin, jonka teksti on uusi luku. React hoitaa siirron oikeaan DOM-solmuun. Jos muutat solmua itse funktion keskellä, seuraava piirto kirjoittaa muutoksesi yli tai riitelee sen kanssa.

## Miksi tämä on erilainen kuin main

C++-ohjelmassa rakennat ikkunan kerran ja päivität kontrolleja tapahtumissa. Tila on hajallaan kontrolleissa. Reactissa kontrolli ei omista lukua. Luku on tilassa, ja kontrolli vain näyttää sen. Siksi saman luvun voi näyttää kahdessa paikassa ilman että ne ajautuvat eri arvoihin: molemmat lukevat saman tilan.

Funktion pitää olla ennustettava. Samat propsit ja sama tila tuottavat saman puun. Älä lue kellonaikaa tai satunnaislukua suoraan piirron keskellä, jos sen pitää pysyä vakaana. Älä myöskään työnnä hakua piirtoon. Haku on vaikutus, joka kuuluu §useEffect§-hookiin tai tapahtumankäsittelijään, ei jokaiseen yritykseen kuvata puuta.

## Mitä seniori kieltäytyy tekemästä

Hän ei hae elementtiä §document.querySelector§-kutsulla React-komponentin seasta päivittääkseen sen. Siihen on tila tai, kun pitää oikeasti koskea selaimeen, §ref§. Hän ei tallenna piirrettyä JSX:ää muuttujaan "optimointina" komponentin ulkopuolelle, jos sen sisältö riippuu tilasta. Vanha puu olisi väärä.

>> Jos huomaat kirjoittavasi DOMiin ja heti perään kutsuvasi setStatea, toinen niistä on liikaa. Jätä DOM Reactille. Jätä itsellesi tila.

Malli on kurssin selkäranka. Propsit, listat, efektit ja lomakkeet ovat tämän säännön erikoistapauksia. Kun jokin niistä tuntuu taikuudelta, palaa tähän: mikä on tila, mikä funktio sen näyttää, ja kuka saa muuttaa tilaa.`,
      en: `## A function, not an object that lives on the page

The **React model** is this: the interface is the result of a function. The function receives data, props and state, and returns a description of a tree. React compares the description to the previous one and updates only what changed. You do not hold a pointer to a button and write its §textContent§, the way you would in the DOM or with a C++ widget pointer.

When the user presses the button, you do not change the button. You call §setCount§. That asks for a new draw. The function runs again. It returns a button whose text is the new number. React applies that to the right DOM node. If you change the node yourself in the middle of the function, the next draw overwrites your change or fights it.

## Why this is different from main

In a C++ program you build a window once and update controls from events. State is scattered in the controls. In React the control does not own the number. The number is in state, and the control only shows it. That is why the same number can appear in two places without drifting apart: both read the same state.

The function has to be predictable. The same props and the same state produce the same tree. Do not read the clock or a random number directly in the middle of a draw if it must stay stable. Do not start a fetch during a draw either. A fetch is an effect. It belongs in §useEffect§ or in an event handler, not in every attempt to describe the tree.

## What a senior refuses to do

They do not reach for an element with §document.querySelector§ inside a React component in order to update it. There is state for that, or, when you really must touch the browser, a §ref§. They do not store rendered JSX in a variable outside the component "as an optimization" when its contents depend on state. The old tree would be wrong.

>> If you notice yourself writing to the DOM and then calling setState, one of the two is extra. Leave the DOM to React. Leave yourself the state.

The model is the spine of the course. Props, lists, effects and forms are special cases of this rule. When one of them feels like magic, come back here: what is the state, which function shows it, and who is allowed to change it.`,
    },
    tags: ["state", "render", "model", "react", "malli"],
  },
  {
    id: "lifting",
    topic: "senior",
    title: { fi: "Tilan nostaminen", en: "Lifting state" },
    blurb: {
      fi: "Kun kaksi komponenttia tarvitsevat saman arvon, arvo ei kuulu kummallekaan. Se kuuluu niiden yhteiselle vanhemmalle.",
      en: "When two components need the same value, the value belongs to neither of them. It belongs to their shared parent.",
    },
    points: [
      { fi: "Lapsi saa arvon propina ja muutoksen funktiona.", en: "The child receives the value as a prop and the change as a function." },
      { fi: "Älä kahdenna tilaa lapseen ja vanhempaan.", en: "Do not duplicate state in both the child and the parent." },
    ],
    file: "lift.tsx",
    code: `function VoltageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <input value={value} onChange={(event) => onChange(event.target.value)} />
  );
}

function Meter({ volts }: { volts: string }) {
  return <p>{volts} V</p>;
}

function Panel() {
  const [volts, setVolts] = useState("12");
  return (
    <>
      <VoltageField value={volts} onChange={setVolts} />
      <Meter volts={volts} />
    </>
  );
}`,
    theory: {
      fi: `## Kaksi näkymää, yksi luku

**Tilan nostaminen** ratkaisee tilanteen, jossa kenttä ja mittari näyttävät saman jännitteen. Jos kummallakin on oma §useState§, ne ovat kaksi lukua jotka sattuvat alkamaan samasta arvosta. Käyttäjä kirjoittaa kenttään 5, ja mittari näyttää yhä 12. C++:ssa tämä olisi kaksi muuttujaa, joita kukaan ei sijoita yhdessä.

Yhteinen omistaja on lähin vanhempi, joka renderöi molemmat. Esimerkissä se on §Panel§. Se pitää merkkijonon §volts§. Kenttä ei omista arvoa. Se saa sen propina §value§ ja kertoo muutoksesta funktiolla §onChange§. Mittari vain lukee saman merkkijonon.

## Lapsi on ohjattu

Kentän §input§ on ohjattu: sen value tulee propsista, ja jokainen näppäin kutsuu vanhemman funktiota. Vanhempi vaihtaa tilan, React piirtää sekä kentän että mittarin. Kumpikaan lapsi ei tiedä toisesta. Ne tietävät vain propsinsa. Tämä on se raja, joka pitää komponentin siirrettävänä. Mittarin voi laittaa toiselle sivulle, kunhan joku antaa sille volts-propin.

Älä kopioi propsia lapsen omaan tilaan "jotta sitä voi muokata" ilman tarkkaa syytä. Siitä syntyy kaksi arvoa, ja sinun pitää keksiä kumpi voittaa kun propsi muuttuu. Jos lapsi tarvitsee hetkellisen luonnoksen, joka lähtee vanhemmalle vasta tallennuksessa, oma tila on oikea. Silloinkin alkuarvo tulee propsista kerran, ei joka näppäimellä kahdesta suunnasta.

## Kuinka ylös

Nosta tila vain sille vanhemmalle, jonka molemmat näkijät ovat lapsia. Älä nosta jännitettä koko sovelluksen juureen, jos sen näkevät vain tämän paneelin kenttä ja mittari. Korkealle nostettu tila pakottaa ylimääräiset komponentit piirtymään uudelleen ja tekee prop-listoista pitkiä. Myöhemmin konteksti voi välttää porrasproppeja, mutta konteksti ei ole ensimmäinen työkalu kahdelle sisarukselle.

>> Älä päivitä vanhemman tilaa lapsen piirron aikana. Kutsu onChange tapahtumasta. Piirron aikana tehty setState on merkki siitä, että tila on väärässä komponentissa tai se lasketaan väärään aikaan.

Seniori piirtää ensin kuka omistaa arvon, vasta sitten komponentit. Jos omistajaa ei osaa nimetä, käyttöliittymä ei ole vielä selvä. Kenttä joka sekä omistaa luvun että näyttää sen muualla ei ole kahden komponentin järjestelmä. Se on yksi komponentti, jota ei olisi pitänyt pilkkoa.`,
      en: `## Two views, one number

**Lifting state** solves the case where a field and a meter show the same voltage. If each has its own §useState§, they are two numbers that happen to start equal. The user types 5 into the field, and the meter still shows 12. In C++ that would be two variables nobody assigns together.

The shared owner is the nearest parent that renders both. In the sample that is §Panel§. It holds the string §volts§. The field does not own the value. It receives it as the prop §value§ and reports a change through §onChange§. The meter only reads the same string.

## The child is controlled

The field's §input§ is controlled: its value comes from props, and every key calls the parent's function. The parent changes state, and React draws both the field and the meter. Neither child knows about the other. They know their props. That is the boundary that keeps a component movable. The meter can move to another page, as long as someone passes it a volts prop.

Do not copy a prop into the child's own state "so it can be edited" without a precise reason. That creates two values, and you have to invent which one wins when the prop changes. If the child needs a draft that is sent to the parent only on save, its own state is right. Even then the initial value comes from props once, not from both directions on every key.

## How far up

Lift state only to the parent whose viewers are both children. Do not lift voltage to the root of the app if only this panel's field and meter see it. State lifted too high forces extra components to draw again and makes prop lists long. Later, context can avoid prop drilling, but context is not the first tool for two siblings.

>> Do not update the parent's state during the child's draw. Call onChange from an event. A setState during draw is a sign the state is in the wrong component, or that it is computed at the wrong time.

A senior draws who owns the value first, and the components second. If you cannot name the owner, the interface is not clear yet. A field that both owns the number and shows it somewhere else is not a two-component system. It is one component that should not have been split.`,
    },
    tags: ["state", "props", "lifting", "controlled", "tila"],
  },
  {
    id: "suorituskyky",
    topic: "senior",
    title: { fi: "Milloin optimoida", en: "When to optimize" },
    blurb: {
      fi: "React on nopea niin kauan kuin piirto on halpa. useMemo ja useCallback ovat työkaluja mitattuun ongelmaan, eivät oletus joka komponentin ympärille.",
      en: "React stays fast while a draw is cheap. useMemo and useCallback are tools for a measured problem, not a default around every component.",
    },
    points: [
      { fi: "Mittaa ennen kuin muistat funktion.", en: "Measure before you memoize a function." },
      { fi: "Avain listassa on oikea komponentti, ei indeksin oletus.", en: "The key in a list is the right component, not a default index." },
    ],
    file: "perf.tsx",
    code: `const ReadingRow = memo(function ReadingRow({
  reading,
}: {
  reading: { id: string; volts: number };
}) {
  return <li>{reading.volts} V</li>;
});

function ReadingList({ items }: { items: { id: string; volts: number }[] }) {
  return (
    <ul>
      {items.map((reading) => (
        <ReadingRow key={reading.id} reading={reading} />
      ))}
    </ul>
  );
}`,
    theory: {
      fi: `## Halpa piirto on oletus

**Optimointi** Reactissa alkaa siitä, että piirtofunktion pitää olla halpa. Se laskee JSX:n. Se ei hae verkkoa, ei lajittele tuhatta riviä uudelleen joka näppäimellä eikä rakenna uutta isoa oliota huvikseen. Jos funktio on halpa, se saa ajautua usein. Reactin työ on verrata puuta, ja pieni puu vertautuu nopeasti.

Ensimmäinen hidastus on yleensä iso lista, joka piirretään uudelleen kun yksi kenttä muuttuu, tai lasku joka toistuu turhaan. Silloin katsotaan mitä tila omistaa. Jos hakukentän tila on samassa komponentissa kuin tuhannen rivin lista, jokainen kirjain piirtää listan. Nosta kenttä erilleen tai pilko lista omaksi komponentikseen, jonka propsit eivät muutu joka kirjaimella. Tämä on rakenteen korjaus, ei muistifunktion korjaus.

## memo, useMemo, useCallback

§memo§ komponentin ympärillä ohittaa piirron, jos propsit ovat samat viitteeltään. Siitä on hyötyä raskaalle riville. Siitä ei ole hyötyä napille, jonka piirto on halvempi kuin vertailu. §useMemo§ muistaa laskun tuloksen. §useCallback§ muistaa funktion. Niitä tarvitaan, kun muistettu lapsi saisi muuten uuden funktion joka kerta ja memo menisi hukkaan.

Älä kääri jokaista funktiota useCallbackiin varmuuden vuoksi. Jokainen muisti on koodia, jonka riippuvuuslista voi olla väärä. Väärä lista on bugi: lapsi näkee vanhan arvon. Ilman muistia lapsi näkee uuden arvon, mikä on yleensä oikein.

## Avaimet

Listan §key§ kertoo, mikä rivi on sama rivi kuin viimeksi. Käytä pysyvää id:tä. Indeksi käy vain listalle, joka ei järjestäydy uudelleen eikä poista keskeltä. Indeksiavain saa Reactin käyttämään väärän rivin tilaa, kun järjestys vaihtuu. Se näyttää suorituskykybugilta ja onkin identiteettibugi.

## Mitä seniori mittaa

Hän katsoo Reactin profilerilla, mikä komponentti piirtyy usein ja kauanko se kestää. Jos kukaan ei ole mitannut, memo on arvaus. Hän poistaa turhan tilan ylempää ennen kuin lisää muistia alemmas. Ja hän pitää piirron puhtaana: ei sivuvaikutuksia funktion rungossa. Sivuvaikutus joka piiloutuu piirtoon tuntuu hidastukselta ja on oikeasti väärä ajoitus.

>> Älä optimoi kurssin ensimmäistä lomaketta. Kirjoita se selkeästi. Optimointi alkaa, kun lista on pitkä tai mittaus näyttää että piirto ei ehdi kehykseen. Siihen asti selkeys voittaa mikrosekunnin.`,
      en: `## A cheap draw is the default

**Optimization** in React starts from the draw function being cheap. It computes JSX. It does not fetch the network, does not sort a thousand rows again on every key, and does not build a new large object for fun. If the function is cheap, it may run often. React's job is to compare the tree, and a small tree compares quickly.

The first slowdown is usually a large list that draws again when one field changes, or a calculation that repeats for nothing. Then you look at what owns the state. If the search field's state sits in the same component as a thousand-row list, every letter draws the list. Lift the field out, or split the list into its own component whose props do not change on every letter. That is a structure fix, not a memo fix.

## memo, useMemo, useCallback

§memo§ around a component skips a draw when the props are the same by reference. That helps a heavy row. It does not help a button whose draw is cheaper than the comparison. §useMemo§ remembers a calculation. §useCallback§ remembers a function. You need them when a memoized child would otherwise receive a new function every time and the memo would be wasted.

Do not wrap every function in useCallback just in case. Every cache is code whose dependency list can be wrong. A wrong list is a bug: the child sees a stale value. Without the cache the child sees the new value, which is usually right.

## Keys

A list's §key§ says which row is the same row as last time. Use a stable id. An index is fine only for a list that does not reorder and does not delete from the middle. An index key makes React reuse the wrong row's state when the order changes. It looks like a performance bug and is actually an identity bug.

## What a senior measures

They look in the React profiler at which component draws often and how long it takes. If nobody has measured, memo is a guess. They remove needless state from above before they add memory below. And they keep the draw pure: no side effects in the function body. A side effect hiding in a draw feels like slowness and is actually the wrong time.

>> Do not optimize the first form on the course. Write it clearly. Optimization starts when the list is long or a measurement shows the draw does not fit a frame. Until then, clarity beats a microsecond.`,
    },
    tags: ["memo", "usecallback", "usememo", "key", "performance", "suorituskyky"],
  },
];
