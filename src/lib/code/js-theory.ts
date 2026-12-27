import type { Copy } from "./types";

/** Code spans use §like this§ so the file can stay a template literal. */
export const JS_THEORY: Record<string, Copy> = {
  hello: {
    fi: `JavaScript-ohjelma on jono **lauseita**. Jokainen lause tekee yhden asian: laskee, sijoittaa tai tulostaa. [[console.log]] on ohjelman ääni kehityksen aikana. Se ei muuta arvoja, se vain näyttää ne.

Selain ajaa koodin sivun sisällä, [[Node.js]] ajaa saman kielen tiedostosta. Molemmissa §console.log§ kirjoittaa konsoliin. Puolipiste rivin lopussa on vapaaehtoinen, mutta rivinvaihto päättää lauseen. Älä jaa yhtä lausetta kahdelle riville kesken laskutoimituksen.

>> Esimerkki tulostaa ensin tekstin *Hei* ja sitten lausekkeen §2 + 3§ tuloksen. Lainausmerkit tekevät tekstistä merkkijonon. Ilman niitä Hei olisi nimi, jota ei ole olemassa.`,
    en: `A JavaScript program is a sequence of **statements**. Each statement does one thing: it computes, assigns or prints. [[console.log]] is the program's voice while you are learning. It does not change values, it only shows them.

The browser runs the code inside a page, [[Node.js]] runs the same language from a file. In both, §console.log§ writes to the console. A semicolon at the end of a line is optional, but a line break ends the statement. Do not split one statement across two lines in the middle of a calculation.

>> The sample first prints the text *Hei* and then the result of the expression §2 + 3§. Quotes turn text into a string. Without them Hei would be a name that does not exist.`,
  },
  variables: {
    fi: `**Muuttuja** on nimi, joka osoittaa arvoon. §let§ luo nimen, jonka saa myöhemmin osoittaa toiseen arvoon. §const§ luo nimen, jota ei saa siirtää. Itse arvo, esimerkiksi taulukon sisältö, voi silti muuttua.

Sijoitus §count = count + 1§ ei ole vertailu. Oikea puoli lasketaan ensin, ja tulos kirjoitetaan vasemmalle nimelle. Nimet alkavat kirjaimella. [[camelCase]] on tavallinen: §examCount§, ei alaviivaa eikä isoa alkukirjainta.

>> Älä käytä sanaa §var§ uudessa koodissa. Se ei noudata lohkon rajaa, joten silmukan laskuri vuotaa ulos. §let§ ja §const§ elävät siinä aaltosulkeiden välissä, jossa ne luotiin.`,
    en: `A **variable** is a name that points at a value. §let§ creates a name you may later point at another value. §const§ creates a name you must not move. The value itself, for example the contents of an array, may still change.

The assignment §count = count + 1§ is not a comparison. The right side is computed first, and the result is written to the name on the left. Names start with a letter. [[camelCase]] is usual: §examCount§, not an underscore and not a capital first letter.

>> Do not use the word §var§ in new code. It ignores block boundaries, so a loop counter leaks out. §let§ and §const§ live between the braces where they were created.`,
  },
  types: {
    fi: `JavaScript on **dynaamisesti tyypitetty**. Nimeen ei kirjoiteta tyyppiä etukäteen. [[typeof]] kertoo, millainen arvo nimessä on juuri nyt. Samalle nimelle voi myöhemmin sijoittaa toisen tyypin, mutta se tekee koodista vaikean lukea.

Tavalliset tyypit ovat §number§, §string§ ja §boolean§. Luku on aina liukuluku, myös §42§. §Number("12")§ muuttaa tekstin luvuksi. §Number("12a")§ epäonnistuu ja tuottaa [[NaN]]-arvon. §NaN === NaN§ on epätosi, joten tarkistus on §Number.isNaN(x)§.

>> §null§ on tietoinen tyhjä arvo. §undefined§ tarkoittaa, että arvoa ei ole annettu. §typeof null§ palauttaa tekstin object. Se on vanha kielen virhe, ei null-arvon oikea tyyppi.`,
    en: `JavaScript is **dynamically typed**. You do not write a type in front of a name. [[typeof]] tells you what kind of value the name holds right now. You can later assign another type to the same name, but that makes the code hard to read.

The ordinary types are §number§, §string§ and §boolean§. A number is always floating-point, even §42§. §Number("12")§ turns text into a number. §Number("12a")§ fails and produces [[NaN]]. §NaN === NaN§ is false, so the check is §Number.isNaN(x)§.

>> §null§ is a deliberate empty value. §undefined§ means no value was given. §typeof null§ returns the text object. That is an old language bug, not the real type of null.`,
  },
  strings: {
    fi: `**Merkkijono** on teksti. Se kirjoitetaan lainausmerkeillä tai [[mallimerkkijonolla]], jonka rajat ovat backtick-merkit. Vain mallimerkkijono upottaa lausekkeita aaltosulkeisiin dollarimerkin kanssa.

Merkkijonoa ei muuteta paikallaan. §toUpperCase§ ja §slice§ palauttavat *uuden* tekstin ja jättävät vanhan ennalleen. Indeksi alkaa nollasta. §slice(0, 5)§ ottaa merkit paikoista 0, 1, 2, 3 ja 4. Loppupaikka ei kuulu mukaan.

>> §length§ on merkkien määrä, ei viimeinen indeksi. Viimeinen merkki on paikassa §length - 1§. Kenoviiva aloittaa erikoismerkin: rivinvaihto tekstin sisällä kirjoitetaan kenoviivalla ja n-kirjaimella.`,
    en: `A **string** is text. It is written with quotes or as a [[template string]], delimited by backticks. Only a template string embeds expressions in braces after a dollar sign.

A string is not edited in place. §toUpperCase§ and §slice§ return a *new* text and leave the old one alone. Indexes start at zero. §slice(0, 5)§ takes the characters at 0, 1, 2, 3 and 4. The end index is not included.

>> §length§ is the number of characters, not the last index. The last character is at §length - 1§. A backslash starts an escape: a newline inside text is written with a backslash and the letter n.`,
  },
  if: {
    fi: `**Ehto** valitsee, mikä lohko ajetaan. §if§ testaa ensimmäisenä. §else if§ testaa vain, jos edelliset olivat epätosia. §else§ ottaa kaiken jäljelle jäävän, eikä sillä ole omaa testiä.

Vertailu on §===§. Se vaatii saman arvon *ja* saman tyypin. §==§ yrittää muuntaa tyypit ensin, joten luku 1 ja teksti "1" näyttävät yhtä suurilta. Yksi =-merkki sijoittaa. Sitä ei käytetä ehdossa.

>> Osa arvoista on [[epätosia]]: §0§, tyhjä teksti, §null§, §undefined§ ja §NaN§. Kaikki muut arvot ovat tosia, myös teksti "0" ja tyhjä taulukko. Jos haluat testata lukua, kirjoita vertailu näkyviin.`,
    en: `A **condition** chooses which block runs. §if§ tests first. §else if§ tests only when the earlier tests were false. §else§ takes whatever remains, and it has no test of its own.

Comparison is §===§. It demands the same value *and* the same type. §==§ tries to convert types first, so the number 1 and the text "1" look equal. A single equals sign assigns. It does not belong in a condition.

>> Some values are [[falsy]]: §0§, an empty text, §null§, §undefined§ and §NaN§. Every other value is truthy, including the text "0" and an empty array. If you mean to test a number, write the comparison out.`,
  },
  loops: {
    fi: `**Silmukka** toistaa lohkon. §for§ sopii, kun kierrosten määrä tai indeksi on tiedossa. §for...of§ käy listan arvot ilman indeksiä. §while§ toistaa niin kauan kuin ehto pysyy totena.

Indeksi alkaa nollasta. Ehto §i < length§ on oikea. §i <= length§ menee yhden yli ja lukee paikan, jota ei ole. Jokaisella kierroksella jonkin pitää muuttua, muuten silmukka ei pääty.

>> §break§ poistuu koko silmukasta. §continue§ ohittaa vain tämän kierroksen lopun ja siirtyy seuraavaan. Älä muuta listan pituutta kesken §for...of§-kierrosta.`,
    en: `A **loop** repeats a block. §for§ fits when you know the number of rounds or you need the index. §for...of§ walks the values of a list without an index. §while§ repeats as long as the condition stays true.

The index starts at zero. The test §i < length§ is right. §i <= length§ goes one past the end and reads a place that does not exist. Something must change on every round, or the loop never ends.

>> §break§ leaves the whole loop. §continue§ skips only the rest of this round and moves to the next. Do not change a list's length in the middle of §for...of§.`,
  },
  functions: {
    fi: `**Funktio** nimeää laskennan, jotta sitä voi kutsua uudestaan. Parametrit ovat paikallisia nimiä: kutsujan muuttuja ei vaihdu, ellei funktio palauta uutta arvoa ja kutsuja sijoita sitä.

§return§ lähettää arvon takaisin ja lopettaa funktion heti. Ilman sitä funktio palauttaa §undefined§. [[Nuolifunktio]] §(n) => n * 2§ on lyhyt muoto, kun runko on yksi lauseke. Tähti on kertolasku, ei osoitin.

>> Funktio kannattaa pitää lyhyenä: yksi tehtävä, selkeä nimi. Jos nimi on §area§, sen pitää palauttaa pinta-ala eikä tulostaa sitä sivuvaikutuksena.`,
    en: `A **function** names a computation so you can call it again. Parameters are local names: the caller's variable does not change unless the function returns a new value and the caller assigns it.

§return§ sends a value back and ends the function at once. Without it the function returns §undefined§. An [[arrow function]] §(n) => n * 2§ is the short form when the body is one expression. The star is multiplication, not a pointer.

>> Keep a function short: one job, a clear name. If the name is §area§, it should return the area and not print it as a side effect.`,
  },
  arrays: {
    fi: `**Taulukko** on järjestetty lista. Ensimmäinen alkio on indeksissä §0§. §length§ on alkioiden määrä. §push§ lisää loppuun ja *muuttaa* taulukkoa.

§map§, §filter§ ja §reduce§ eivät muuta alkuperäistä. Ne rakentavat uuden arvon. §filter§ pitää alkiot, joille testi on tosi. §map§ tekee jokaisesta alkiosta uuden. Vanha lista säilyy, jos haluat verrata tulosta siihen.

>> Kaksi nimeä voi osoittaa samaan taulukkoon. Sijoitus §const copy = scores§ ei kopioi. Oikea matala kopio on §scores.slice()§. Muutos copy-nimen kautta näkyy myös scores-nimessä, jos ne ovat sama taulukko.`,
    en: `An **array** is an ordered list. The first item is at index §0§. §length§ is the number of items. §push§ appends and *changes* the array.

§map§, §filter§ and §reduce§ do not change the original. They build a new value. §filter§ keeps the items for which the test is true. §map§ makes a new item from each one. The old list stays, if you want to compare the result with it.

>> Two names can point at the same array. The assignment §const copy = scores§ does not copy. A real shallow copy is §scores.slice()§. A change through the name copy also shows up on scores when they are the same array.`,
  },
  objects: {
    fi: `**Olio** kokoaa nimetyt kentät. Kenttä luetaan pisteellä §student.name§ tai hakasuluilla §student["credits"]§. Hakasulut tarvitaan, kun avain on muuttujassa tai siinä on merkki, joka ei kelpaa pisteen jälkeen.

Puuttuva kenttä ei kaada ohjelmaa. Se on §undefined§. Sijoitus §student.credits = 60§ muuttaa oliota. §const§ estää vain sen, että nimi student osoitetaan *toiseen* olioon. Kenttiä saa silti muuttaa.

>> Sijoitus §const other = student§ ei kopioi. Molemmat nimet ovat sama olio. Kenttien pintakopio tehdään levittämällä olio uuteen aaltosulkeiden pariin. Sisäkkäiset oliot jäävät silti jaetuiksi.`,
    en: `An **object** groups named fields. A field is read with a dot §student.name§ or with brackets §student["credits"]§. Brackets are required when the key is in a variable or contains a character that is illegal after a dot.

A missing field does not crash the program. It is §undefined§. The assignment §student.credits = 60§ changes the object. §const§ only stops the name student from being pointed at *another* object. You may still change the fields.

>> The assignment §const other = student§ does not copy. Both names are the same object. A shallow copy of the fields spreads the object into a new pair of braces. Nested objects are still shared.`,
  },
  json: {
    fi: `[[JSON]] on tekstiformaatti, ei JavaScript-olio. Rajapinnat lähettävät tekstiä, koska verkko ei siirrä eläviä olioita. §JSON.stringify§ tekee oliosta tekstin. §JSON.parse§ tekee tekstistä olion.

JSON vaatii **kaksoislainausmerkit** avaimissa ja merkkijonoissa. Yksinkertainen lainausmerkki, kommentti ja pilkku viimeisen kentän jälkeen ovat virheitä. §undefined§ ja funktiot katoavat stringify-kutsussa.

>> §parse§ heittää poikkeuksen, jos teksti on rikki. Käytä sitä §try/catch§-lohkossa, kun teksti tulee käyttäjältä tai verkosta. Oma koodisi voi luottaa stringify-tulokseen, koska se on aina kelvollista JSONia.`,
    en: `[[JSON]] is a text format, not a JavaScript object. APIs send text, because the network does not move live objects. §JSON.stringify§ turns an object into text. §JSON.parse§ turns text into an object.

JSON requires **double quotes** around keys and strings. A single quote, a comment and a comma after the last field are errors. §undefined§ and functions disappear in a stringify call.

>> §parse§ throws if the text is broken. Use it inside §try/catch§ when the text comes from a user or the network. Your own code can trust the result of stringify, because it is always valid JSON.`,
  },
  async: {
    fi: `Hidas työ ei pysäytä koko sivua. Se palauttaa [[Promisen]], joka valmistuu myöhemmin. §await§ odottaa sen tuloksen, mutta vain §async§-funktion sisällä tai moduulin ylimmällä tasolla. Tässä näkymässä await toimii ylimmällä tasolla, koska ajuri käärii koodin.

Ilman await-sanaa näet Promisen, et lukua. Virhe napataan §try/catch§-lohkolla samoin kuin tavallinen poikkeus. §Promise.resolve(55)§ on valmis promise, jolla asynkronisuutta voi harjoitella ilman verkkoa.

>> Oikea §fetch§ käynnistää verkkopyynnön. Tämä ajuri ei päästä verkkoon, joten esimerkki käyttää valmista promisea. Selaimessa await kuuluu async-funktion sisään, ellei tiedosto ole moduuli.`,
    en: `Slow work does not freeze the whole page. It returns a [[Promise]] that finishes later. §await§ waits for its result, but only inside an §async§ function or at the top level of a module. In this view await works at the top level, because the runner wraps the code.

Without the word await you see a Promise, not a number. A failure is caught with §try/catch§, the same way as an ordinary exception. §Promise.resolve(55)§ is an already finished promise, so you can practise asynchrony without a network.

>> A real §fetch§ starts a network request. This runner has no network, so the sample uses a finished promise. In the browser await belongs inside an async function, unless the file is a module.`,
  },
  pitfalls: {
    fi: `Yksi yhtäsuuruusmerkki **sijoittaa**. Ehdossa §if (mode = "admin")§ kirjoittaa muuttujaan tekstin, ja ehto on tosi, koska epätyhjä merkkijono on tosi. Vertailu on §===§.

§const items = ["a"]§ estää sijoituksen, joka vaihtaisi koko taulukon. Se ei estä §items.push("b")§. Vakio on nimi, ei pakastettu sisältö. Jos sisällön pitää pysyä, älä kutsu muuttavaa metodia.

>> §for (var i = 0; ...)§ jakaa yhden i-muuttujan kaikille kierroksille. Myöhemmin luettu i on silmukan loppuarvo. Kirjoita §let§, niin jokaisella kierroksella on oma indeksi.`,
    en: `A single equals sign **assigns**. In the condition §if (mode = "admin")§ the text is written into the variable, and the condition is true because a non-empty string is truthy. Comparison is §===§.

§const items = ["a"]§ forbids an assignment that would replace the whole array. It does not forbid §items.push("b")§. A constant is a name, not a frozen content. If the content must stay, do not call a method that changes it.

>> §for (var i = 0; ...)§ shares one i variable across every round. An i read later is the loop's final value. Write §let§, and each round has its own index.`,
  },
  destructuring: {
    fi: `**Purku** ottaa oliosta tai taulukosta palan omiin nimiin. §const { name, credits } = student§ tekee kaksi muuttujaa. Nimen pitää täsmätä kentän nimeen. §const { name: full } = student§ antaa kentälle name oman nimen full.

Taulukko purkautuu järjestyksessä. §const [first, second] = scores§ ottaa kaksi ensimmäistä. Ylimääräiset alkiot jäävät käyttämättä. Voit ohittaa kohdan tyhjällä paikalla: §const [, second] = scores§.

>> Funktion parametri voi purkaa heti: §function show({ name })§. Kutsuja antaa yhä olion. Funktion sisällä name on jo irrotettu. Jos kenttää ei ole, arvo on undefined, ellet anna oletusta §{ name = "nimetön" }§.`,
    en: `**Destructuring** takes a piece of an object or an array into its own names. §const { name, credits } = student§ creates two variables. The name has to match the field. §const { name: full } = student§ gives the field name its own name full.

An array unpacks in order. §const [first, second] = scores§ takes the first two. Extra items are left unused. You can skip a place with an empty slot: §const [, second] = scores§.

>> A function parameter can unpack immediately: §function show({ name })§. The caller still passes an object. Inside the function name is already pulled out. If the field is missing, the value is undefined, unless you give a default §{ name = "nimetön" }§.`,
  },
  scope: {
    fi: `**Näkyvyys** on se alue, jossa nimi on olemassa. §let§ ja §const§ elävät aaltosulkeiden välissä. Silmukan sisällä luotu nimi ei näy silmukan jälkeen. Ulompi nimi näkyy sisempään lohkoon, ellei sisempi luo samannimistä.

Funktio luo oman alueensa. Parametri on olemassa vain funktion ajan. Sisempi funktio näkee ulomman funktion nimet. Tätä kutsutaan sulkeumaksi. Sisempi funktio muistaa ne, vaikka ulompi olisi jo päättynyt.

>> Älä luo samannimistä muuttujaa sisempään lohkoon vahingossa. Se peittää ulomman, ja sijoitus ei muuta sitä muuttujaa, jota luulit muuttavasi. Nimeä eri asiat eri nimillä.`,
    en: `**Scope** is the region where a name exists. §let§ and §const§ live between braces. A name created inside a loop is not visible after the loop. An outer name is visible in an inner block, unless the inner block creates the same name.

A function creates its own region. A parameter exists only for the call. An inner function can see the outer function's names. That is a closure. The inner function remembers them even after the outer function has finished.

>> Do not accidentally create the same name in an inner block. It hides the outer one, and an assignment does not change the variable you thought you were changing. Name different things differently.`,
  },
  errors: {
    fi: `**Poikkeus** keskeyttää tavallisen etenemisen. §throw new Error("tyhjä")§ hyppää lähimpään §catch§-lohkoon. §try§ on se alue, jossa virhe saa tapahtua. §finally§ ajetaan sen jälkeen joka tapauksessa, onnistui tai ei.

Virhe on olio. §error.message§ on teksti, jonka annoit. Älä nielaise virhettä tyhjällä catch-lohkolla. Kirjoita siihen, mitä ohjelma tekee seuraavaksi: oletusarvo, viesti käyttäjälle tai uusi heitto.

>> §JSON.parse§ heittää, jos teksti ei ole JSON. Jako nollalla ei heitä: luvun jako nollalla tuottaa Infinity tai NaN. Kun teksti tulee käyttäjältä, tarkista parse try-lohkossa.`,
    en: `An **exception** interrupts ordinary progress. §throw new Error("tyhjä")§ jumps to the nearest §catch§ block. §try§ is the region where the failure is allowed to happen. §finally§ runs afterwards either way, success or not.

An error is an object. §error.message§ is the text you gave. Do not swallow an error with an empty catch. Write what the program does next: a default, a message to the user, or a new throw.

>> §JSON.parse§ throws when the text is not JSON. Dividing a number by zero does not throw: it produces Infinity or NaN. When the text comes from a user, check parse inside a try block.`,
  },
  modules: {
    fi: `**Moduuli** on tiedosto, joka kertoo julkiset nimensä. §export function area...§ tekee funktiosta käytettävän muualle. §import { area } from "./area.js"§ hakee sen. Nimi aaltosulkeissa on se, mikä exportissa lukee.

Oletusvienti on yksi nimi tiedostoa kohti: §export default function App§. Silloin tuonti on ilman aaltosulkeita. Älä sekoita tapoja samassa nimessä. Selaimessa moduuli ladataan §<script type="module">§-tunnisteella.

>> Polku alkaa pisteellä, kun tiedosto on oma. §./area.js§ on sama kansio. Ilman päätettä tai ilman pistettä selain etsii pakettia, ei sinun tiedostoa. Moduulin koodi ajetaan kerran, vaikka sen toisi useasta paikasta.`,
    en: `A **module** is a file that states its public names. §export function area...§ makes the function usable elsewhere. §import { area } from "./area.js"§ fetches it. The name in braces is the one written in the export.

A default export is one name per file: §export default function App§. Then the import has no braces. Do not mix the two styles for the same name. In the browser a module is loaded with §<script type="module">§.

>> A path starts with a dot when the file is yours. §./area.js§ is the same folder. Without the ending, or without the dot, the browser looks for a package, not your file. A module's code runs once, even if several files import it.`,
  },
  dom: {
    fi: `**DOM** on selaimen puu sivun HTML:stä. §document.querySelector("h1")§ etsii ensimmäisen otsikon ja palauttaa elementin. Jos sitä ei ole, tulos on null. Tarkista null ennen kuin luet §textContent§.

§textContent§ on elementin teksti. Sijoitus vaihtaa sen. §document.createElement("li")§ luo uuden kohdan, ja §list.append(item)§ liittää sen listan loppuun. Tämä muuttaa sivua ilman, että kirjoitat koko HTML:n uudestaan.

>> Älä etsi elementtiä, ennen kuin HTML on luettu. Skripti bodyn lopussa tai §defer§ näkee valmiin puun. Jos querySelector palauttaa null, valitsin ei täsmää tai skripti ehti ensin.`,
    en: `The **DOM** is the browser's tree of the page's HTML. §document.querySelector("h1")§ finds the first heading and returns the element. If it is missing, the result is null. Check for null before you read §textContent§.

§textContent§ is the element's text. An assignment replaces it. §document.createElement("li")§ creates a new item, and §list.append(item)§ attaches it to the end of the list. This changes the page without you rewriting the whole HTML.

>> Do not look up an element before the HTML has been read. A script at the end of the body, or with §defer§, sees the finished tree. If querySelector returns null, the selector does not match or the script ran too early.`,
  },
  events: {
    fi: `**Tapahtuma** on ilmoitus, että käyttäjä teki jotain. §button.addEventListener("click", onClick)§ rekisteröi funktion. Selain kutsuu sitä myöhemmin. Älä kutsu funktiota itse rekisteröinnin kohdalla.

Funktio saa tapahtumaolion. §event.target§ on se elementti, jota napsautettiin. Lomakkeella §event.preventDefault()§ estää sivun uudelleenlatauksen, jotta ehdit lukea kentät itse. Kentän arvo on §input.value§, ja se on merkkijono.

>> Yksi kuuntelija riittää listalle, jos luet event.target. Silloin uudet kohdat eivät tarvitse omaa kuuntelijaa. Tätä kutsutaan tapahtuman kuplimiseksi: napsautus nousee lapsesta vanhemmalle.`,
    en: `An **event** is a notice that the user did something. §button.addEventListener("click", onClick)§ registers a function. The browser calls it later. Do not call the function yourself at the registration.

The function receives an event object. §event.target§ is the element that was clicked. On a form, §event.preventDefault()§ stops the page from reloading, so you have time to read the fields yourself. A field's value is §input.value§, and it is a string.

>> One listener is enough for a list if you read event.target. Then new items do not need their own listener. This is called bubbling: the click climbs from the child to the parent.`,
  },
  fetch: {
    fi: `**fetch** pyytää osoitteen ja palauttaa Promisen. §await fetch(url)§ antaa vastausolion, ei vielä dataa. §await response.json()§ lukee rungon JSONiksi. Tarkista §response.ok§ ennen kuin luet runkoa. Virhekoodi 404 ei heitä poikkeusta.

Osoite on merkkijono. Sama palvelin voi olla suhteellinen polku §/api/students§. Toinen palvelin vaatii, että palvelin sallii kutsun. Selain estää sen muuten. Tässä näkymässä verkkoon ei pääse, joten oikea fetch kuuluu selaimeen.

>> Älä jätä await-sanaa pois kummastakaan vaiheesta. Ilman ensimmäistä näet Promisen. Ilman toista näet vastausolion, jonka kentissä ei ole vielä opiskelijan nimeä. Molemmat vaiheet voivat epäonnistua, joten ne kuuluvat samaan try-lohkoon.`,
    en: `**fetch** requests an address and returns a Promise. §await fetch(url)§ gives a response object, not the data yet. §await response.json()§ reads the body as JSON. Check §response.ok§ before you read the body. A 404 status does not throw.

The address is a string. The same server can be a relative path §/api/students§. Another server requires that the server allows the call. The browser blocks it otherwise. This view has no network, so a real fetch belongs in the browser.

>> Do not leave out await on either step. Without the first you see a Promise. Without the second you see a response object whose fields do not yet hold the student's name. Both steps can fail, so they belong in the same try block.`,
  },
  "event-loop": {
    fi: `## Yksi asia kerrallaan

**Tapahtumasilmukka** on se sääntö, jolla JavaScript järjestää työn. C++-ohjelmassa voit käynnistää säikeen ja kaksi funktiota etenee samaan aikaan. Tavallinen selaimen JavaScript ei tee niin. Yksi kutsu ajetaan loppuun. Vasta sitten silmukka ottaa jonosta seuraavan työn.

Tämä kuulostaa rajoitteelta. Se on myös syy, miksi et tarvitse lukkoa jokaisen muuttujan ympärille. Kukaan ei muuta §count§-muuttujaa kesken funktion, ellei funktio itse kutsu jotain, joka muuttaa sitä.

## Mitä esimerkki näyttää

§currentTurn§ tulostaa ensin *start*. Sitten se rekisteröi funktion, joka tulostaa *later*. Rekisteröinti ei aja funktiota. Se laittaa sen jonoon. Funktio jatkaa ja tulostaa *end*. Kutsu palaa, ja kutsuja tulostaa *after call*. Vasta sitten silmukka näkee, että jono ei ole tyhjä, ja *later* tulostuu.

Järjestys on siis start, end, after call, later. Jos oletat, että §then§ on kuin C++:n suora kutsu, odotat lateria heti startin jälkeen. Se ei tule. §Promise.resolve().then§ on mikrotehtävä: se ajetaan pian, mutta vasta kun nykyinen kutsu on ohi.

## Ajastin on vielä myöhemmin

§setTimeout(fn, 0)§ ei tarkoita "heti". Se tarkoittaa "laita ajastinjonoon, jonka viive on nolla". Ajastinjonon vuoro on mikrotehtävien jälkeen. Tämän sivun ajuri lopettaa, kun promise-ketju on valmis, joten esimerkki näyttää mikrotehtävän eikä ajastinta. Selaimen konsolissa näkisit ajastimen vielä later-rivin jälkeen.

Sama sääntö koskee klikkausta ja fetch-vastausta. Kuuntelija ei keskeytä kesken toista funktiota. Se odottaa vuoroaan. Jos funktio laskee kauan ilman taukoa, sivu ei piirrä eikä reagoi hiireen. Pitkä työ pitää pilkkoa tai tehdä workerissa, ei yhdessä §while§-silmukassa joka kestää sekunnin.

## Mitä seniori ei oleta

Hän ei oleta, että §await§ käynnistää säikeen. §await§ pysäyttää vain tämän funktion ja päästää silmukan tekemään muuta. Muut funktiot voivat ajaa sillä aikaa. Kun vastaus tulee, funktio jatkaa siitä kohdasta. Jaettu muuttuja voi muuttua odotuksen aikana, koska muut kutsut ehtivät väliin. Se on yleisin "miksi arvo ehti vaihtua" -bugi.

>> Älä korjaa järjestystä lisäämällä mielivaltaista viivettä. Jos later pitää tapahtua ennen loppua, älä laita sitä jonoon. Kutsu se suoraan. Jono on oikea työkalu vasta, kun työ oikeasti odottaa selainta tai verkkoa.`,
    en: `## One thing at a time

The **event loop** is the rule JavaScript uses to order work. In a C++ program you can start a thread and two functions progress at the same time. Ordinary browser JavaScript does not. One call runs to the end. Only then does the loop take the next piece of work from a queue.

That sounds like a limit. It is also why you do not need a lock around every variable. Nothing else changes §count§ in the middle of a function, unless the function itself calls something that changes it.

## What the sample shows

§currentTurn§ prints *start* first. Then it registers a function that prints *later*. Registering does not run the function. It puts it on a queue. The function continues and prints *end*. The call returns, and the caller prints *after call*. Only then does the loop see that the queue is not empty, and *later* prints.

The order is start, end, after call, later. If you expect §then§ to be like a direct C++ call, you expect later immediately after start. It does not come. §Promise.resolve().then§ is a microtask: it runs soon, but only after the current call is over.

## A timer is later still

§setTimeout(fn, 0)§ does not mean "now". It means "put this on the timer queue with a delay of zero". The timer queue runs after microtasks. The runner on this page stops when the promise chain is done, so the sample shows the microtask and not the timer. In the browser console you would see the timer after the later line.

The same rule covers a click and a fetch response. A listener does not interrupt another function halfway. It waits for a turn. If a function calculates for a long time without a pause, the page does not paint and does not react to the mouse. Long work has to be split, or done in a worker, not in one §while§ loop that takes a second.

## What a senior does not assume

They do not assume that §await§ starts a thread. §await§ pauses only this function and lets the loop do other work. Other functions can run during the wait. When the answer arrives, the function continues from that point. A shared variable can change during the wait, because other calls got in between. That is the most common "why did the value change" bug.

>> Do not fix ordering by adding an arbitrary delay. If later must happen before the end, do not queue it. Call it directly. A queue is the right tool only when the work really is waiting on the browser or the network.`,
  },
  classes: {
    fi: `## Luokka ilman otsikkotiedostoa

**Luokka** kokoaa tiedot ja niihin kuuluvat metodit. C++:ssa kirjoitat luokan otsikkotiedostoon ja toteutuksen cpp-tiedostoon, ja kääntäjä tarkistaa tyypit. JavaScriptissä luokka on yksi lohko tiedostossa. Ei ole erillistä otsikkoa. Kenttiä ei julisteta tyypin kanssa, ellei käytä TypeScriptiä. §constructor§ on se funktio, jonka §new§ kutsuu.

§new Reading("akku", 12)§ luo olion, kutsuu constructorin ja palauttaa olion. §this.title§ ja §this.volts§ ovat sen olion kenttiä. Metodissa §label§ sana §this§ on se olio, jonka kautta metodia kutsuttiin. Et kirjoita osoitinta parametrilistalle. Kutsu §reading.label()§ asettaa this-arvoksi reading-olion.

## Prototyyppi

Metodia ei kopioida jokaiseen olioon. Se elää luokan prototyypissä, ja oliot viittaavat siihen. Tuhat Reading-oliota jakaa yhden label-funktion. Kentät ovat oliossa, koska jokaisella mittauksella on oma jännite. Jos laitat funktion konstruktorissa kohtaan §this.label = ...§, saat kopion joka olioon. Sitä tarvitaan harvoin.

## Nuoli ja this

Nuolifunktio ei sido omaa this-arvoa. Se käyttää sitä this-arvoa, joka oli voimassa kun nuoli luotiin. Esimerkin §asText§ on nuoli, joka ei käytä omaa this-arvoa vaan parametria §item§. Se on selkeä. Sekava versio on metodi, jonka irrotat oliosta: §const fn = reading.label§ ja sitten §fn()§. Silloin this ei ole reading, ja kentät ovat undefined. C++:ssa jäsenfunktion osoitin vaatii olion erikseen. JavaScriptissä virhe on hiljaisempi.

Jos haluat viedä metodin tapahtumankuuntelijaksi, käytä nuolta joka kutsuu metodia, tai sido this metodilla §bind§. Älä opettele bindiä ennen kuin näet tämän virheen itse.

## Mitä seniori pitää luokassa

Hän pitää luokan pienenä. Reading tietää otsikon ja jännitteen ja osaa tehdä niistä rivin. Se ei hae verkosta eikä kirjoita DOMiin. Verkko ja sivu ovat eri vastuita. Hän ei käytä luokkaa, jos riittää funktio joka saa olion parametrina. Luokka on oikea, kun useat metodit jakavat samat kentät ja olioita on monta.

>> Älä tallenna this-arvoa globaaliin "varmuuden vuoksi". Jos metodi tarvitsee olion, kutsu sitä olion kautta. Globaali this on tapa saada väärä mittaus väärään riviin, kun toinen olio ehtii vaihtaa sen.`,
    en: `## A class without a header file

A **class** groups data and the methods that belong to it. In C++ you write the class in a header and the implementation in a cpp file, and the compiler checks the types. In JavaScript a class is one block in a file. There is no separate header. Fields are not declared with a type unless you use TypeScript. §constructor§ is the function §new§ calls.

§new Reading("akku", 12)§ creates an object, calls the constructor and returns the object. §this.title§ and §this.volts§ are fields of that object. In the method §label§ the word §this§ is the object the method was called through. You do not write a pointer in the parameter list. The call §reading.label()§ sets this to the reading object.

## The prototype

A method is not copied onto every object. It lives on the class prototype, and the objects point at it. A thousand Reading objects share one label function. The fields are on the object, because each measurement has its own voltage. If you put a function in the constructor as §this.label = ...§, you get a copy on every object. You rarely need that.

## An arrow and this

An arrow function does not bind its own this. It uses the this that was in force when the arrow was created. The sample's §asText§ is an arrow that does not use its own this. It uses the parameter §item§. That is clear. The confusing version is a method you detach from the object: §const fn = reading.label§ and then §fn()§. Then this is not reading, and the fields are undefined. In C++ a pointer to a member function needs the object separately. In JavaScript the failure is quieter.

If you want to pass a method to an event listener, use an arrow that calls the method, or bind this with §bind§. Do not learn bind before you have seen this bug yourself.

## What a senior keeps in a class

They keep the class small. Reading knows a title and a voltage and can make a line from them. It does not fetch the network and it does not write the DOM. The network and the page are different jobs. They do not use a class when a function that takes an object would do. A class is right when several methods share the same fields and there are many objects.

>> Do not store this in a global "just in case". If a method needs the object, call it through the object. A global this is how the wrong measurement ends up on the wrong line, once another object has replaced it.`,
  },
  storage: {
    fi: `## Muisti joka jää välilehteen

**localStorage** on selaimen pieni varasto, joka säilyy sen jälkeen kun sivu suljetaan. C++-ohjelmassa muuttuja kuolee, kun §main§ palaa, ellei kirjoita tiedostoa. Selaimeen ei kirjoiteta tiedostoa sivun kansiosta käsin. Selain antaa avain–arvo-varaston, jossa sekä avain että arvo ovat merkkijonoja.

§sessionStorage§ on sama rajapinta, mutta tyhjenee kun välilehti suljetaan. localStorage jää, kunnes sivu poistaa sen tai käyttäjä tyhjentää selaimen tiedot. Kumpikaan ei ole tietokanta. Niihin mahtuu muutama megatavu, ja ne ovat hitaita jos niihin kirjoitetaan joka näppäimellä.

## Rajapinta

Oikea kutsu selaimessa on §localStorage.setItem("voltage", "12")§ ja §localStorage.getItem("voltage")§. getItem palauttaa §null§, jos avainta ei ole. Arvo on aina merkkijono. Luku pitää muuttaa itse: §Number(localStorage.getItem("voltage"))§. Olio tallennetaan JSONina: §JSON.stringify§ sisään ja §JSON.parse§ ulos.

Tämän sivun ajuri ei anna kutsua localStoragea. Esimerkki näyttää saman idean tavallisella oliolla: setItem kirjoittaa kentän, getItem palauttaa arvon tai null. Kun siirrät koodin selaimeen, vaihda olio localStorageen. Älä pidä kahta totuutta, omaa oliota ja localStoragea, ellei olio ole vain välimuisti.

## Mitä ei saa tallentaa

Salasanaa, istunnon tunnistetta ja mitään minkä varastaminen selaimesta riittää kirjautumiseen. Kuka tahansa, joka pääsee koneelle, lukee localStoragen kehittäjätyökalusta. Mittauksen luonnos ja teeman valinta sopivat. Arvosana, jota käyttäjä ei saa itse muuttaa, ei sovi. Käyttäjä voi muuttaa arvon ennen kuin sivusi lukee sen.

Avainten nimet ovat osa sopimusta. §voltage§ ja §Voltage§ ovat eri avaimia. Päätä etuliite, esimerkiksi §lab:voltage§, jotta toinen saman sivuston harjoitus ei ylikirjoita sinun arvoasi. localStorage on jaettu koko originille: sama protokolla, kone ja portti.

>> Älä tallenna joka muutosta heti, jos arvo muuttuu kymmenen kertaa sekunnissa. Kirjoita kun käyttäjä poistuu kentästä tai painaa tallenna. Varasto on levy, ei muuttuja.

Seniori kysyy, pitääkö tiedon selvitä uudelleenlatauksesta. Jos ei, tavallinen muuttuja tai Reactin tila riittää. localStorage on oikea vasta, kun suljettu välilehti ei saa hävittää luonnosta.`,
    en: `## Memory that stays in the tab

**localStorage** is a small store in the browser that survives after the page is closed. In a C++ program a variable dies when §main§ returns, unless you write a file. A page does not write a file into its folder. The browser gives a key–value store where both the key and the value are strings.

§sessionStorage§ is the same interface, but it empties when the tab closes. localStorage stays until the page removes it or the user clears the browser data. Neither is a database. They hold a few megabytes, and they are slow if you write them on every keystroke.

## The interface

The real call in the browser is §localStorage.setItem("voltage", "12")§ and §localStorage.getItem("voltage")§. getItem returns §null§ when the key is missing. The value is always a string. You convert a number yourself: §Number(localStorage.getItem("voltage"))§. An object is stored as JSON: §JSON.stringify§ on the way in and §JSON.parse§ on the way out.

The runner on this page does not allow a call to localStorage. The sample shows the same idea with an ordinary object: setItem writes a field, getItem returns the value or null. When you move the code to the browser, swap the object for localStorage. Do not keep two sources of truth, your object and localStorage, unless the object is only a cache.

## What must not be stored

A password, a session token, and anything whose theft from the browser is enough to sign in. Anyone who can use the machine can read localStorage from the developer tools. A draft of a measurement and a theme choice fit. A grade the user must not edit does not. The user can change the value before your page reads it.

Key names are part of the contract. §voltage§ and §Voltage§ are different keys. Pick a prefix, for example §lab:voltage§, so another exercise on the same site does not overwrite yours. localStorage is shared by the whole origin: the same protocol, host and port.

>> Do not save every change immediately if the value changes ten times a second. Write when the user leaves the field or presses save. The store is a disk, not a variable.

A senior asks whether the data must survive a reload. If not, an ordinary variable or React state is enough. localStorage is right only when a closed tab must not throw away the draft.`,
  },
};
