import type { Language } from "./types";
import { JS_THEORY } from "./js-theory";
import { JS_CHAPTERS_A } from "./js-chapters-a";
import { JS_CHAPTERS_B } from "./js-chapters-b";
import { JS_CHAPTERS_C } from "./js-chapters-c";

const javascriptLessons: Language = {
  id: "js",
  name: "JavaScript",
  short: "JS",
  runnable: true,
  blurb: {
    fi: "Selaimen ja Node.js:n kieli. Esimerkit tulostavat konsoliin, ja niitä voi ajaa tästä näkymästä.",
    en: "The language of the browser and Node.js. Samples print to the console, and you can run them here.",
  },
  run: {
    fi: "Selain: F12 → Console. Node: tallenna tiedostoksi ja aja node tiedosto.js.",
    en: "Browser: F12 → Console. Node: save the file and run node file.js.",
  },
  lessons: [
    {
      id: "hello",
      topic: "perusteet",
      title: { fi: "Hei ja konsoli", en: "Hello and the console" },
      blurb: {
        fi: "Ohjelma on lista lauseita. console.log tulostaa arvon. Puolipiste on vapaaehtoinen, mutta rivin loppu päättää lauseen. C++:n coutin ja main-funktion tilalla on suora lause, eikä käännöstä ole.",
        en: "A program is a list of statements. console.log prints a value. Semicolons are optional, but the end of a line ends the statement. In place of C++ cout and main you write the statement directly, and there is no compile step.",
      },
      points: [
        { fi: "Merkkijono kirjoitetaan lainausmerkkeihin.", en: "A string is written in quotes." },
        { fi: "Jokainen console.log on oma rivinsä tulosteessa.", en: "Each console.log is its own line of output." },
        { fi: "Ei ole int main -funktiota eikä erillistä käännösvirhettä.", en: "There is no int main and no separate compile error." },
      ],
      file: "hello.js",
      code: `console.log("Hei");
console.log(2 + 3);`,
      output: `Hei
5`,
      tags: ["hello", "console", "log", "tulostus", "print"],
    },
    {
      id: "variables",
      topic: "perusteet",
      title: { fi: "Muuttujat", en: "Variables" },
      blurb: {
        fi: "let on arvo, jonka saa vaihtaa. const on nimi, jota ei saa osoittaa uuteen arvoon. Älä käytä var-sanaa uudessa koodissa. C++:n int sitoo tyypin ja paikan, let ja const sitovat vain nimen.",
        en: "let is a value you may change. const is a name you must not point at a new value. Do not use var in new code. A C++ int binds a type and a place; let and const bind only a name.",
      },
      points: [
        { fi: "Nimet alkavat kirjaimella. camelCase on tavallinen: examCount.", en: "Names start with a letter. camelCase is usual: examCount." },
        { fi: "const ei estä olion kenttien muuttamista, vain uudelleensijoituksen.", en: "const does not freeze object fields, only reassignment." },
        { fi: "Tyyppiä ei kirjoiteta nimen eteen, toisin kuin int count.", en: "You do not write a type before the name, unlike int count." },
      ],
      file: "variables.js",
      code: `let count = 3;
count = count + 1;

const name = "Ada";
console.log(count);
console.log(name);`,
      output: `4
Ada`,
      note: {
        fi: "const name = \"Ada\"; name = \"Bob\"; kaatuu: Assignment to constant variable.",
        en: "const name = \"Ada\"; name = \"Bob\"; throws: Assignment to constant variable.",
      },
      tags: ["let", "const", "var", "muuttuja", "variable"],
    },
    {
      id: "types",
      topic: "perusteet",
      title: { fi: "Tyypit", en: "Types" },
      blurb: {
        fi: "JavaScript on dynaamisesti tyypitetty. typeof kertoo arvon tyypin ajon aikana. Number on aina liukuluku. Väärä tyyppi ei kaada käännöstä, koska käännöstä ei ole.",
        en: "JavaScript is dynamically typed. typeof reports a value's type at runtime. Number is always a floating-point value. A wrong type does not fail a compile, because there is no compile.",
      },
      points: [
        { fi: "typeof null on \"object\". Se on vanha kielen virhe, ei null-arvon tyyppi.", en: "typeof null is \"object\". That is an old language bug, not the type of null." },
        { fi: "NaN tarkoittaa epäonnistunutta lukulaskua. NaN === NaN on false.", en: "NaN means a failed numeric operation. NaN === NaN is false." },
        { fi: "Number(\"12a\") ei ole käännösvirhe. Se on NaN ajossa.", en: "Number(\"12a\") is not a compile error. It is NaN at runtime." },
      ],
      file: "types.js",
      code: `console.log(typeof 42);
console.log(typeof "42");
console.log(typeof true);
console.log(Number("12"));
console.log(Number("12a"));`,
      output: `number
string
boolean
12
NaN`,
      note: {
        fi: "NaN === NaN on false. Tarkistus on Number.isNaN(x).",
        en: "NaN === NaN is false. The check is Number.isNaN(x).",
      },
      tags: ["typeof", "number", "string", "boolean", "nan", "tyyppi", "type"],
    },
    {
      id: "strings",
      topic: "perusteet",
      title: { fi: "Merkkijonot", en: "Strings" },
      blurb: {
        fi: "Mallimerkkijono (backtick) upottaa lausekkeita ${}. Tavallinen + liittää osat. length on merkkien määrä. Tekstiä ei muuteta paikallaan, toisin kuin C++:n string-puskuria.",
        en: "A template string (backticks) embeds expressions with ${}. Plain + joins parts. length is the number of characters. Text is not edited in place, unlike a C++ string buffer.",
      },
      points: [
        { fi: "slice(alku, loppu) ei sisällä loppuindeksiä.", en: "slice(start, end) does not include the end index." },
        { fi: "Merkkijonoa ei muuteta paikallaan. Metodit palauttavat uuden.", en: "Strings are not edited in place. Methods return a new one." },
        { fi: "length ei ole strlen. Se ei laske UTF-8-tavuja.", en: "length is not strlen. It does not count UTF-8 bytes." },
      ],
      file: "strings.js",
      code: `const course = "ohjelmointi";
const points = 5;
console.log(\`\${course}: \${points} op\`);
console.log(course.slice(0, 5));
console.log(course.toUpperCase());`,
      output: `ohjelmointi: 5 op
ohjel
OHJELMOINTI`,
      tags: ["string", "template", "slice", "merkkijono"],
    },
    {
      id: "if",
      topic: "ohjaus",
      title: { fi: "Ehto", en: "Conditionals" },
      blurb: {
        fi: "if ajaa lohkon vain, kun ehto on tosi. === vertaa arvoa ja tyyppiä. == yrittää muuntaa tyypit ja yllättää. Aaltosulkeet ovat tutut C++:sta, mutta totuusarvo ei ole pelkkä bool.",
        en: "if runs a block only when the condition is true. === compares value and type. == converts types and surprises you. The braces are familiar from C++, but a condition is not only a bool.",
      },
      points: [
        { fi: "0, \"\", null, undefined ja NaN ovat epätosia.", en: "0, \"\", null, undefined and NaN are falsy." },
        { fi: "Käytä ===, ellei sinulla ole syytä muuntaa tyyppejä.", en: "Use === unless you have a reason to convert types." },
        { fi: "Yksi = sijoittaa, kuten C++:ssa, eikä kukaan estä sitä etukäteen.", en: "A single = assigns, as in C++, and nothing stops it ahead of time." },
      ],
      file: "if.js",
      code: `const score = 12;
if (score >= 15) {
  console.log("hyvaksytty");
} else if (score >= 10) {
  console.log("täydennettävä");
} else {
  console.log("hylätty");
}
console.log(1 == "1");
console.log(1 === "1");`,
      output: `täydennettävä
true
false`,
      tags: ["if", "else", "===", "ehto", "condition", "vertailu"],
    },
    {
      id: "loops",
      topic: "ohjaus",
      title: { fi: "Silmukat", en: "Loops" },
      blurb: {
        fi: "for toistaa laskurin avulla. for...of käy listan arvot. while toistaa niin kauan kuin ehto pysyy totena. for ja while muistuttavat C++:aa, for...of on range-for.",
        en: "for repeats with a counter. for...of walks the values of a list. while repeats while the condition stays true. for and while feel like C++, and for...of is a range-for.",
      },
      points: [
        { fi: "Indeksi alkaa nollasta ja ehto on i < length, ei <=.", en: "The index starts at zero and the test is i < length, not <=." },
        { fi: "break poistuu silmukasta. continue siirtyy seuraavaan kierrokseen.", en: "break leaves the loop. continue skips to the next round." },
        { fi: "for...of ei ole osoitinsilmukka eikä se anna indeksiä.", en: "for...of is not a pointer walk and it does not give you the index." },
      ],
      file: "loops.js",
      code: `const names = ["Aino", "Leevi"];
for (const name of names) {
  console.log(name);
}
let n = 3;
while (n > 0) {
  console.log(n);
  n = n - 1;
}`,
      output: `Aino
Leevi
3
2
1`,
      tags: ["for", "while", "silmukka", "loop", "break"],
    },
    {
      id: "functions",
      topic: "ohjaus",
      title: { fi: "Funktiot", en: "Functions" },
      blurb: {
        fi: "Funktio on nimetty laskenta. return palauttaa arvon ja lopettaa funktion. Nuolifunktio on lyhyt sama asia. Paluutyyppiä ei kirjoiteta, toisin kuin C++:ssa.",
        en: "A function is a named computation. return sends a value back and stops the function. An arrow function is a short form of the same idea. You do not write a return type, unlike in C++.",
      },
      points: [
        { fi: "Parametrit ovat paikallisia. Ulkopuolinen muuttuja ei vaihdu, ellei sitä sijoiteta.", en: "Parameters are local. An outer variable does not change unless you assign it." },
        { fi: "Ilman return-arvoa funktio palauttaa undefined.", en: "Without a return value the function returns undefined." },
        { fi: "Nuoli ei ole funktori-luokka eikä osoitin funktioon.", en: "An arrow is not a functor class and not a function pointer." },
      ],
      file: "functions.js",
      code: `function area(width, height) {
  return width * height;
}

const double = (n) => n * 2;

console.log(area(3, 4));
console.log(double(5));`,
      output: `12
10`,
      tags: ["function", "return", "arrow", "nuolifunktio", "funktio"],
    },
    {
      id: "arrays",
      topic: "tieto",
      title: { fi: "Taulukot", en: "Arrays" },
      blurb: {
        fi: "Taulukko on järjestetty lista. map tekee uuden listan, filter valitsee, reduce kokoaa yhden arvon. Ne eivät muuta alkuperäistä. Ajatus on sama kuin vector, ilman malliparametria.",
        en: "An array is an ordered list. map builds a new list, filter keeps some items, reduce folds them into one value. They do not change the original. The idea is a vector, without a template parameter.",
      },
      points: [
        { fi: "push lisää loppuun ja muuttaa taulukkoa.", en: "push appends and does change the array." },
        { fi: "Indeksi 0 on ensimmäinen alkio.", en: "Index 0 is the first item." },
        { fi: "Taulukko kasvaa. Se ei ole kiinteä int a[4].", en: "An array grows. It is not a fixed int a[4]." },
      ],
      file: "arrays.js",
      code: `const scores = [4, 8, 15, 16];
const passed = scores.filter((n) => n >= 10);
const doubled = scores.map((n) => n * 2);
console.log(passed);
console.log(doubled);
console.log(scores.length);`,
      output: `[15,16]
[8,16,30,32]
4`,
      tags: ["array", "map", "filter", "taulukko", "lista", "list"],
    },
    {
      id: "objects",
      topic: "tieto",
      title: { fi: "Oliot", en: "Objects" },
      blurb: {
        fi: "Olion kentät haetaan pisteellä tai hakasuluilla. Kentän puuttuminen antaa undefined, ei virhettä. Rakenne on lähempänä julkista structia kuin luokkaa, jossa on private-kenttiä.",
        en: "Object fields are read with a dot or brackets. A missing field gives undefined, not an error. The shape is closer to a public struct than to a class with private fields.",
      },
      points: [
        { fi: "Avain on merkkijono, vaikka sen kirjoittaa ilman lainausmerkkejä.", en: "A key is a string, even when you write it without quotes." },
        { fi: "Sama olio voi olla monessa muuttujassa. Kopio ei synny sijoituksella.", en: "The same object can sit in several variables. Assignment does not copy it." },
        { fi: "Otsikkotiedostoa ei ole. Kentät ovat näkyvissä kaikille.", en: "There is no header file. The fields are visible to everyone." },
      ],
      file: "objects.js",
      code: `const student = { name: "Aino", credits: 55 };
student.credits = student.credits + 5;
console.log(student.name);
console.log(student["credits"]);
console.log(student.email);`,
      output: `Aino
60
undefined`,
      tags: ["object", "olio", "property", "kenttä", "key"],
    },
    {
      id: "json",
      topic: "tieto",
      title: { fi: "JSON", en: "JSON" },
      blurb: {
        fi: "JSON on tekstiformaatti, jolla data liikkuu rajapinnoissa. JSON.stringify tekee tekstin, JSON.parse lukee sen takaisin. Verkko ei siirrä elävää oliota, toisin kuin funktion paluuarvo samassa prosessissa.",
        en: "JSON is the text format APIs use to move data. JSON.stringify makes text, JSON.parse reads it back. The network does not move a live object, unlike a return value in the same process.",
      },
      points: [
        { fi: "JSON ei tunne funktioita, undefined-arvoja eikä kommentteja.", en: "JSON has no functions, undefined values or comments." },
        { fi: "Avaimet ovat lainausmerkeissä. Yksinkertainen lainausmerkki ei kelpaa.", en: "Keys are in double quotes. A single quote is not allowed." },
        { fi: "Parse voi heittää. Stringify ei palauta samaa oliota vaan tekstin.", en: "Parse can throw. Stringify does not return the same object, it returns text." },
      ],
      file: "json.js",
      code: `const student = { name: "Aino", credits: 55 };
const text = JSON.stringify(student);
const again = JSON.parse(text);
console.log(text);
console.log(again.credits);`,
      output: `{"name":"Aino","credits":55}
55`,
      tags: ["json", "parse", "stringify", "api"],
    },
    {
      id: "async",
      topic: "rakenne",
      title: { fi: "Async ja await", en: "Async and await" },
      blurb: {
        fi: "Hidas työ, kuten verkkopyyntö, palauttaa Promisen. await odottaa sen sisällä async-funktiossa. Ilman awaitia näet Promisen, et tulosta. Promise ei ole säie, eikä se pysäytä sivua niin kuin cin pysäyttää mainin.",
        en: "Slow work, such as a network call, returns a Promise. await waits for it inside an async function. Without await you see a Promise, not the result. A Promise is not a thread, and it does not freeze the page the way cin freezes main.",
      },
      points: [
        { fi: "await kelpaa vain async-funktion sisällä.", en: "await is only valid inside an async function." },
        { fi: "Virhe napataan try/catch-lohkolla, kuten synkroninen poikkeus.", en: "A failure is caught with try/catch, like a synchronous exception." },
        { fi: "Promise.resolve on jo valmis arvo, ei verkkokutsu.", en: "Promise.resolve is an already finished value, not a network call." },
      ],
      file: "async.js",
      code: `function loadCredits() {
  return Promise.resolve(55);
}

const credits = await loadCredits();
console.log(credits);`,
      output: `55`,
      note: {
        fi: "Tässä näkymässä await toimii ylimmällä tasolla. Tavallisessa skriptissä se pitää laittaa async-funktion sisään. Moduulissa ylimmän tason await kelpaa.",
        en: "In this view, await works at the top level. In a classic script it has to sit inside an async function. A module allows top-level await.",
      },
      tags: ["async", "await", "promise", "fetch"],
    },
    {
      id: "destructuring",
      topic: "tieto",
      title: { fi: "Purku", en: "Destructuring" },
      blurb: {
        fi: "Aaltosulkeet tai hakasulkeet vasemmalla ottavat oliosta tai taulukosta omat nimet. Lähin C++-vastine on structured binding, mutta oletukset kirjoitetaan kuvion sisään.",
        en: "Braces or brackets on the left pull individual names out of an object or an array. The nearest C++ cousin is a structured binding, but defaults are written inside the pattern.",
      },
      points: [
        { fi: "Oliossa nimi vastaa kenttää. Kaksoispiste antaa sille toisen muuttujanimen.", en: "In an object the name matches the field. A colon gives it a different variable name." },
        { fi: "Oletus kirjoitetaan yhtäsuuruusmerkillä purun sisään.", en: "A default is written with an equals sign inside the pattern." },
        { fi: "Purku ei kopioi sisäkkäistä oliota. Se irrottaa viittauksen.", en: "Destructuring does not copy a nested object. It pulls out a reference." },
      ],
      file: "destructure.js",
      code: `const student = { name: "Aino", credits: 55 };
const { name, credits } = student;
const scores = [4, 8, 15];
const [first] = scores;
console.log(name);
console.log(first);`,
      output: `Aino
4`,
      tags: ["destructuring", "purku", "object", "array"],
    },
    {
      id: "scope",
      topic: "rakenne",
      title: { fi: "Näkyvyys", en: "Scope" },
      blurb: {
        fi: "let ja const elävät lohkossa. Sisempi funktio näkee ulomman nimet ja muistaa ne kutsun jälkeenkin. Lohko on tuttu C++:sta, muisti kutsun jälkeen on sulkeuma.",
        en: "let and const live in the block. An inner function sees the outer names and remembers them after the call. The block is familiar from C++; the memory after the call is a closure.",
      },
      points: [
        { fi: "Sisempi samanniminen muuttuja peittää ulomman.", en: "An inner variable with the same name hides the outer one." },
        { fi: "Parametri ei näy funktion ulkopuolelle.", en: "A parameter is not visible outside the function." },
        { fi: "Sulkeuma pitää ulomman muuttujan hengissä, vaikka kutsu palasi.", en: "A closure keeps the outer variable alive even after the call returns." },
      ],
      file: "scope.js",
      code: `function makeAdder(start) {
  return (step) => start + step;
}
const add = makeAdder(10);
console.log(add(5));`,
      output: `15`,
      tags: ["scope", "closure", "näkyvyys", "let", "block"],
    },
    {
      id: "errors",
      topic: "ohjaus",
      title: { fi: "Virheet", en: "Errors" },
      blurb: {
        fi: "throw keskeyttää funktion. try ja catch ottavat virheen kiinni. finally ajetaan joka tapauksessa. Käännös ei pakota catch-lohkoa, toisin kuin osa C++:n tarkistuksista varoittaa etukäteen.",
        en: "throw interrupts the function. try and catch take the error. finally runs either way. Nothing forces a catch ahead of time, unlike the warnings a C++ compiler can give you before the run.",
      },
      points: [
        { fi: "error.message on se teksti, jonka annoit Error-oliolle.", en: "error.message is the text you gave the Error object." },
        { fi: "Tyhjä catch piilottaa vian. Kirjoita, mitä tapahtuu seuraavaksi.", en: "An empty catch hides the fault. Write what happens next." },
        { fi: "Jako nollalla ei heitä. Rikki oleva Number-muunnos pitää heittää itse.", en: "Dividing by zero does not throw. A broken Number conversion you must throw yourself." },
      ],
      file: "errors.js",
      code: `function readCount(text) {
  const n = Number(text);
  if (Number.isNaN(n)) throw new Error("ei luku");
  return n;
}
try {
  console.log(readCount("12"));
  console.log(readCount("xx"));
} catch (error) {
  console.log(error.message);
}`,
      output: `12
ei luku`,
      tags: ["try", "catch", "throw", "error", "virhe"],
    },
    {
      id: "modules",
      topic: "rakenne",
      title: { fi: "Moduulit", en: "Modules" },
      blurb: {
        fi: "export julkaisee nimen tiedostosta. import hakee sen toisessa tiedostossa. #include liittäisi tekstin, import nimeää arvon eikä kopioi tiedostoa lähdekoodiin.",
        en: "export publishes a name from a file. import fetches it in another file. #include would paste text; import names a value and does not copy the file into the source.",
      },
      points: [
        { fi: "Aaltosulkeissa oleva nimi on nimetty vienti.", en: "A name in braces is a named export." },
        { fi: "Oma tiedosto haetaan polulla, joka alkaa pisteellä.", en: "Your own file is fetched with a path that starts with a dot." },
        { fi: "Moduuli ajetaan kerran, vaikka sen toisi monesta paikasta.", en: "A module runs once, even if many files import it." },
      ],
      file: "area.js",
      code: `function area(width, height) {
  return width * height;
}

console.log(area(3, 4));`,
      output: `12`,
      note: {
        fi: "Esimerkki näyttää viennin ja tuonnin peräkkäin. Oikeasti ne ovat kahdessa tiedostossa.",
        en: "The sample shows the export and the import one after the other. In a real project they live in two files.",
      },
      tags: ["import", "export", "module", "moduuli"],
    },
    {
      id: "dom",
      topic: "selain",
      title: { fi: "DOM", en: "The DOM" },
      blurb: {
        fi: "document.querySelector etsii elementin. textContent lukee ja vaihtaa sen tekstin. DOM on se dokumenttipuu, jonka kirjoitit HTML:llä, ei erillinen ikkunakirjasto.",
        en: "document.querySelector finds an element. textContent reads and replaces its text. The DOM is the document tree you wrote in HTML, not a separate window library.",
      },
      points: [
        { fi: "Tulos on null, jos valitsin ei osu. Tarkista se.", en: "The result is null when the selector misses. Check it." },
        { fi: "createElement ja append lisäävät elementin puuhun.", en: "createElement and append add an element to the tree." },
        { fi: "Tämä ajuri ei ole sivu, joten esimerkki tulostaa vain ohjeen.", en: "This runner is not a page, so the sample only prints a hint." },
      ],
      file: "dom.js",
      code: `if (typeof document === "undefined") {
  console.log("aja selaimen sivulla");
} else {
  const title = document.querySelector("h1");
  if (title) title.textContent = "Mittaus";
}`,
      output: `aja selaimen sivulla`,
      note: {
        fi: "Tämä ajuri ei ole selain. Esimerkki näyttää kutsut, joilla sivua muutetaan selaimessa.",
        en: "This runner is not a browser. The sample shows the calls that change a page in the browser.",
      },
      tags: ["dom", "queryselector", "document", "selain"],
    },
    {
      id: "events",
      topic: "selain",
      title: { fi: "Tapahtumat", en: "Events" },
      blurb: {
        fi: "addEventListener rekisteröi funktion. click kutsuu sitä myöhemmin. preventDefault estää lomakkeen lähetyksen. Rekisteröinti ei ole kutsu, toisin kuin funktionimen perään kirjoitetut sulkeet.",
        en: "addEventListener registers a function. click calls it later. preventDefault stops the form from being sent. Registration is not a call, unlike parentheses written after the function name.",
      },
      points: [
        { fi: "Älä kirjoita sulkeita funktion nimen perään rekisteröinnissä.", en: "Do not write parentheses after the function name when you register it." },
        { fi: "event.target on se elementti, jota käyttäjä käytti.", en: "event.target is the element the user used." },
        { fi: "Lomakkeen arvo on merkkijono, vaikka käyttäjä kirjoitti luvun.", en: "A form value is a string, even when the user typed a number." },
      ],
      file: "events.js",
      code: `if (typeof document === "undefined") {
  console.log("aja selaimen sivulla");
} else {
  const form = document.querySelector("form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(new FormData(form).get("voltage"));
  });
}`,
      output: `aja selaimen sivulla`,
      tags: ["addeventlistener", "click", "submit", "preventdefault", "tapahtuma"],
    },
    {
      id: "fetch",
      topic: "selain",
      title: { fi: "fetch", en: "fetch" },
      blurb: {
        fi: "fetch hakee osoitteen. response.json lukee rungon. response.ok kertoo, onko tilakoodi onnistunut. Kutsu ei palaa heti, toisin kuin tavallinen funktio.",
        en: "fetch requests an address. response.json reads the body. response.ok says whether the status succeeded. The call does not return at once, unlike an ordinary function.",
      },
      points: [
        { fi: "404 ei heitä poikkeusta. Tarkista response.ok.", en: "A 404 does not throw. Check response.ok." },
        { fi: "Kaksi await-sanaa: ensin vastaus, sitten runko.", en: "Two awaits: first the response, then the body." },
        { fi: "Tämä näkymä ei avaa verkkoa. Funktio on silti se, jonka selain ajaisi.", en: "This view does not open the network. The function is still the one the browser would run." },
      ],
      file: "fetch.js",
      code: `async function load(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("haku epäonnistui");
  return response.json();
}

console.log("ensin vastaus, sitten response.json()");`,
      output: `ensin vastaus, sitten response.json()`,
      note: {
        fi: "Tämä näkymä ei avaa verkkoyhteyttä. Aja fetch selaimen sivulla.",
        en: "This view does not open a network connection. Run fetch on a page in the browser.",
      },
      tags: ["fetch", "json", "http", "api", "await"],
    },
    {
      id: "pitfalls",
      topic: "rakenne",
      title: { fi: "Yleiset virheet", en: "Common mistakes" },
      blurb: {
        fi: "Kolme virhettä, jotka näyttävät toimivilta mutta tuottavat väärän tuloksen. Mikään niistä ei ole käännösvirhe, koska JavaScript ei käännä ohjelmaa etukäteen.",
        en: "Three mistakes that look like they work but produce the wrong result. None of them is a compile error, because JavaScript does not compile the program ahead of time.",
      },
      points: [
        { fi: "Yksi = sijoittaa. Vertailu on ===.", en: "A single = assigns. Comparison is ===." },
        { fi: "const-taulukon sisältöä voi muuttaa. Itse taulukkoa ei saa vaihtaa.", en: "You may change the contents of a const array. You may not replace the array itself." },
        { fi: "for-silmukan var-muuttuja on yhteinen. Käytä let.", en: "A var in a for loop is shared. Use let." },
      ],
      file: "pitfalls.js",
      code: `let mode = "read";
if (mode = "admin") {
  console.log("sijoitus on aina tosi");
}

const items = ["a"];
items.push("b");
console.log(items);`,
      output: `sijoitus on aina tosi
["a","b"]`,
      tags: ["bug", "virhe", "mistake", "=", "const"],
    },
    {
      id: "event-loop",
      topic: "senior",
      title: { fi: "Tapahtumasilmukka", en: "The event loop" },
      blurb: {
        fi: "JavaScript ajaa yhden kutsun loppuun, ennen kuin se käsittelee jonossa odottavan työn. Promise.resolve().then on se jono, jonka tämä ajuri ehtii näyttää. setTimeout on ajastin ja tulisi vielä myöhemmin.",
        en: "JavaScript finishes the current call before it runs work waiting in a queue. Promise.resolve().then is the queue this runner can still show. setTimeout is a timer and would run even later.",
      },
      points: [
        { fi: "Nykyinen funktio ajetaan loppuun, ennen kuin jonossa oleva työ alkaa.", en: "The current function runs to the end before queued work starts." },
        { fi: "Promise.resolve().then on mikrotehtävä. setTimeout(fn, 0) on myöhempi ajastin.", en: "Promise.resolve().then is a microtask. setTimeout(fn, 0) is a later timer." },
      ],
      file: "event-loop.js",
      code: `function currentTurn() {
  console.log("start");
  Promise.resolve().then(() => {
    console.log("later");
  });
  console.log("end");
}

currentTurn();
console.log("after call");`,
      output: `start
end
after call
later`,
      note: {
        fi: "setTimeout(fn, 0) menisi mikrotehtävän jälkeen. Tämä ajuri lopettaa, kun promise-ketju on valmis, joten esimerkki näyttää mikrotehtävän.",
        en: "setTimeout(fn, 0) would run after the microtask. This runner stops when the promise chain is done, so the sample shows the microtask.",
      },
      tags: ["event loop", "promise", "settimeout", "microtask", "tapahtumasilmukka"],
    },
    {
      id: "classes",
      topic: "senior",
      title: { fi: "Luokka ja this", en: "Class and this" },
      blurb: {
        fi: "Luokka kokoaa kentät ja metodit ilman otsikkotiedostoa. this on olio, jota juuri kutsuttiin, ei osoitin, jonka kirjoitat parametrilistaan.",
        en: "A class groups fields and methods without a header file. this is the object you just called, not a pointer you write in the parameter list.",
      },
      points: [
        { fi: "Metodi elää prototyypissä, ei kopiona jokaisessa oliossa.", en: "A method lives on the prototype, not as a copy on every object." },
        { fi: "Nuolifunktio ei sido omaa this-arvoa. Metodi sitoo sen kutsuun.", en: "An arrow function does not bind its own this. A method binds it to the call." },
      ],
      file: "class.js",
      code: `class Reading {
  constructor(title, volts) {
    this.title = title;
    this.volts = volts;
  }

  label() {
    return this.title + ": " + this.volts + " V";
  }
}

const reading = new Reading("akku", 12);
const asText = (item) => item.label();
console.log(reading.label());
console.log(asText(reading));`,
      output: `akku: 12 V
akku: 12 V`,
      tags: ["class", "this", "prototype", "luokka", "constructor"],
    },
    {
      id: "storage",
      topic: "selain",
      title: { fi: "Selain muistaa", en: "The browser remembers" },
      blurb: {
        fi: "Selain voi pitää pienen tekstin sivulatausten yli. Tässä ajurissa ei ole localStoragea, joten esimerkki näyttää saman idean tavallisella oliolla. Oikea kutsu selaimessa on localStorage.setItem.",
        en: "The browser can keep a small text across page loads. This runner has no localStorage, so the sample shows the same idea with a plain object. The real call in the browser is localStorage.setItem.",
      },
      points: [
        { fi: "localStorage säilyy, kun välilehti suljetaan. sessionStorage ei.", en: "localStorage survives closing the tab. sessionStorage does not." },
        { fi: "Rajapinta tallentaa vain merkkijonoja. Luku pitää muuttaa tekstiksi.", en: "The API stores only strings. A number has to become text." },
      ],
      file: "storage.js",
      code: `const memory = {};

function setItem(key, value) {
  memory[key] = String(value);
}

function getItem(key) {
  if (Object.prototype.hasOwnProperty.call(memory, key)) {
    return memory[key];
  }
  return null;
}

setItem("voltage", 12);
console.log(getItem("voltage"));
console.log(getItem("missing"));`,
      output: `12
null`,
      note: {
        fi: "Älä kutsu localStoragea tässä ajurissa. Se heittäisi. Selaimessa setItem ja getItem ovat localStoragen metodeja, ja getItem palauttaa null, jos avainta ei ole.",
        en: "Do not call localStorage in this runner. It would throw. In the browser setItem and getItem are methods of localStorage, and getItem returns null when the key is missing.",
      },
      tags: ["localstorage", "sessionstorage", "storage", "selain"],
    },
  ],
};

const JS_COURSE = { ...JS_CHAPTERS_A, ...JS_CHAPTERS_B, ...JS_CHAPTERS_C };

export const javascript: Language = {
  ...javascriptLessons,
  lessons: javascriptLessons.lessons.map((lesson) => ({
    ...lesson,
    theory: JS_COURSE[lesson.id] ?? JS_THEORY[lesson.id],
  })),
};
