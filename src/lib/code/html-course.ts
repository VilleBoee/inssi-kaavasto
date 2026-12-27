import type { Lesson } from "./types";

export const htmlFormLessons: Lesson[] = [
  {
    id: "lomake",
    topic: "lomakkeet",
    title: { fi: "Lomakkeen rakenne", en: "Form structure" },
    blurb: {
      fi: "form kokoaa kentät yhdeksi lähetykseksi. label, name ja button ratkaisevat, mitä palvelin saa ja mitä ihminen ymmärtää.",
      en: "form gathers fields into one submission. label, name and button decide what the server receives and what a person understands.",
    },
    points: [
      { fi: "for ja id yhdistävät nimikkeen kenttään.", en: "for and id connect the label to the field." },
      { fi: "name on lähetyksen avain. id on vain sivun sisäinen osoite.", en: "name is the key in the submission. id is only an address inside the page." },
      { fi: "button type=\"submit\" lähettää. type=\"button\" ei lähetä.", en: "button type=\"submit\" sends. type=\"button\" does not." },
    ],
    file: "form.html",
    code: `<form action="/mittaus" method="post">
  <fieldset>
    <legend>Mittaus</legend>
    <label for="voltage">Jännite (V)</label>
    <input id="voltage" name="voltage" type="number">
    <label for="note">Huomio</label>
    <textarea id="note" name="note"></textarea>
  </fieldset>
  <button type="submit">Tallenna</button>
  <button type="reset">Tyhjennä</button>
</form>`,
    output: `Mittaus
Jännite (V) [    ]
Huomio [      ]
[Tallenna] [Tyhjennä]`,
    theory: {
      fi: `## Mitä lomake on

**Lomake** on HTML:n tapa kysyä käyttäjältä arvoja ja lähettää ne eteenpäin. C++-ohjelmassa kirjoittaisit §cin >> voltage§ ja lukisit yhden luvun päätteen jonosta. Selaimessa käyttäjä ei ole pääte. Hän täyttää laatikoita sivulla, ja selain kokoaa niistä listan pareja: nimi ja arvo.

§form§ on se lista. Sen sisällä olevat kentät kuuluvat samaan lähetykseen. Lomakkeen ulkopuolella oleva §input§ näkyy kyllä sivulla, mutta se ei lähde mukaan, kun käyttäjä painaa lähetä. Tämä on yleisin ensimmäinen bugi: kenttä on sivulla, mutta se ei ole §form§-tunnisteen välissä.

## Minne vastaus menee

§action§ on osoite, johon selain lähettää vastaukset. §method§ on tapa lähettää.

- §get§ liittää vastaukset osoitteen perään, näkyvään kyselyyn. Se sopii hakuun, jonka saa jakaa linkkinä. Älä käytä sitä salasanaan tai pitkään tekstiin.
- §post§ laittaa vastaukset pyynnön runkoon. Se sopii mittauksen tallentamiseen. Käyttäjä ei näe arvoja osoiterivillä.

Jos §action§ puuttuu, selain lähettää vastaukset samalle sivulle, jolla lomake on. Jos §method§ puuttuu, oletus on §get§. Kirjoita molemmat näkyviin heti, kun lomake tekee jotain oikeaa. Harjoitussivulla osoite saa olla vielä keksitty, esimerkiksi §/mittaus§. Selain yrittää avata sen, vaikka palvelinta ei olisi.

§enctype§ kertoo, missä muodossa runko lähetetään. Oletus riittää tekstiin ja numeroihin. Tiedostolle tarvitaan myöhemmin §multipart/form-data§. Älä aseta sitä varmuuden vuoksi joka lomakkeeseen.

## Nimike ja kenttä

§label§ on ihmisen lukema nimi. §input§ on laatikko. Ne eivät yhdisty sillä, että ne ovat vierekkäin sivulla. Ne yhdistyvät attribuuteilla: nimikkeen §for§ on sama merkkijono kuin kentän §id§.

Silloin nimikkeen napsautus siirtää kirjoituskohdan kenttään. Ruudunlukija lukee nimikkeen, kun kenttä saa fokuksen. Ilman liitosta ruudulla näkyy kyllä sana *Jännite*, mutta apuväline kuulee vain tyhjän laatikon. Placeholder-teksti laatikon sisällä ei korvaa nimikettä, koska se katoaa kun käyttäjä alkaa kirjoittaa.

§id§ saa esiintyä sivulla vain kerran. Se on ankkuri tälle yhdelle elementille, samaan tapaan kuin muuttujan osoite on yksikäsitteinen. §name§ saa toistua. Valintanapeissa sama §name§ tarkoittaa samaa kysymystä. Lomakkeen lähetyksessä selain käyttää §name§-arvoa avaimena, ei §id§-arvoa.

## Mitä lähetetään

Lähetys ei ole koko HTML. Selain rakentaa joukon onnistuneita kenttiä. Kenttä lähtee mukaan, jos sillä on §name§, se ei ole §disabled§, eikä se ole rastittamaton valintaruutu. Kentällä ilman §name§-attribuuttia ei ole avainta, joten se jää pois vaikka käyttäjä täytti sen.

Avain ja arvo ovat tekstiä. Vaikka §type="number"§ pyytää lukua, lähetys on yhä merkkijono §"12"§. Palvelin tai myöhempi JavaScript muuttaa sen luvuksi. Tämä yllättää C++-kirjoittajan, joka odottaa että tyyppi olisi §double§. HTML:n tyyppi ohjaa käyttäjää ja tarkistusta. Se ei ole käännettävä tietotyyppi.

## Painikkeet

§button type="submit"§ lähettää sen lomakkeen, jonka sisällä painike on. §type="reset"§ palauttaa kentät siihen tilaan, jossa ne olivat sivun latautuessa. Se ei ole "peruuta tallennus", eikä sitä pidä laittaa lomakkeeseen tottumuksesta. Vahingossa painettu tyhjennys hävittää mittausrivin.

§type="button"§ ei lähetä eikä tyhjennä. Sitä käytetään myöhemmin JavaScript-toimintoon. Jos type puuttuu, §button§ lomakkeen sisällä käyttäytyy kuin submit. Kirjoita type aina. §input type="submit"§ on vanhempi tapa tehdä lähetyspainike. Elementti §button§ on joustavampi, koska sen sisään voi laittaa tekstin lisäksi muutakin.

>> Älä tee painiketta §div§-laatikosta, jota klikataan skriptillä. Oikea §button§ toimii näppäimistöllä ja kertoo roolinsa ilman lisäkoodia.

## Ryhmä

§fieldset§ kokoaa samaan asiaan kuuluvat kentät. §legend§ on ryhmän otsikko, esimerkiksi *Mittaus*. Ryhmä ei ole vain viiva laatikon ympärillä. Ruudunlukija voi kertoa legendin ennen jokaista ryhmän kenttää, joten käyttäjä kuulee "Mittaus, jännite" eikä pelkkää "jännite", kun sivulla on monta saman nimistä lukua.

Yhdellä sivulla saa olla monta lomaketta. Hakukenttä yläpalkissa on oma §form§, eikä se saa kietoutua mittauslomakkeen ympärille. Sisäkkäisiä lomakkeita HTML ei salli. Selain korjaa virheen hiljaa ja lähetyksestä tulee sattumanvarainen.

## Läpikäynti

Ota esimerkkitiedosto ja lue se ääneen kuin tarkistuslista, etkä kuin sivu.

Ensimmäinen rivi on §form§. §action="/mittaus"§ sanoo minne pyyntö menee. §method="post"§ sanoo, että jännite ei jää osoiteriville. Jos vaihdat methodin get-arvoksi, sama lomake toimii yhä selaimessa, mutta arvo näkyy linkissä. Se on oikein haulle ja väärin mittaukselle, jonka ei kuulu jäädä selaimen historiaan.

§fieldset§ ei lähetä omaa arvoaan. Se vain kokoaa. §legend§ *Mittaus* kertoo ryhmän. Ilman legendiä kehys on koriste.

§label for="voltage"§ ja §input id="voltage"§ ovat pari. Jos kirjoitat for-arvoon §Voltage§ isolla alkukirjaimella ja id-arvoon §voltage§, pari ei toimi. Vertailu on tarkka, kuten C++-tunnisteissa. §name="voltage"§ on eri merkkijono tehtävältään, vaikka se sattuu olemaan sama teksti. Palvelin lukee nimen, selain käyttää idiä vain sivun sisällä.

§type="number"§ ei muuta lähetystä luvuksi. Jos käyttäjä kirjoittaa 12, verkkoon lähtee teksti. Palvelin tai myöhempi laskenta tekee §Number§-muunnoksen. Tyhjä kenttä lähtee tyhjänä merkkijonona, ellei §required§ estä lähetystä. Tämä eroaa C++:n §cin§-virrasta, joka jää virhetilaan kun syöte ei ole luku. Selain näyttää virheen ennen kuin pyyntö lähtee, mutta vain jos olet pyytänyt tarkistuksen.

§textarea§ on mukana samassa lähetyksessä, koska se on saman form-tunnisteen sisällä ja sillä on name. Jos siirrät sen fieldsetin ulkopuolelle mutta jätät formin sisään, se lähtee yhä. Fieldset ei ole lähetysraja. Form on.

§button type="submit"§ lähettää. §type="reset"§ ei tallenna mitään palvelimelle. Se palauttaa kentät alkutilaan tässä selaimessa. Laboratoriossa se on vaarallinen, koska alkutila voi olla tyhjä ja käyttäjä luulee painiketta peruutukseksi. Jätä reset pois, kunnes tiedät tarvitsevasi sen.

Kun lomake lähtee, osoiteriville tai pyynnön runkoon syntyy pareja. Tästä esimerkistä tulee vähintään §voltage§ ja §note§, jos molemmissa on name ja kentät eivät ole disabled. Painikkeet eivät lisää paria, ellei niillä ole name-attribuuttia. Anna lähetyspainikkeelle name vain, jos palvelimen pitää tietää mikä monesta painikkeesta painettiin, esimerkiksi *Tallenna* ja *Tallenna luonnoksena*.

## Mitä seniori tarkistaa

Lomake on sopimus. Jokaisella lähettävällä kentällä on §name§, jokaisella näkyvällä kentällä on §label§, ja jokaisella painikkeella on §type§. §action§ ja §method§ on valittu sen mukaan, saako lähetyksen nähdä osoiterivillä. Tarkistus selaimessa auttaa ihmistä, mutta se ei ole tietoturva. Kuka tahansa voi lähettää saman pyynnön ilman lomakettasi. Palvelin tarkistaa arvot uudelleen.

Harjoituksessa riittää, että lomake on luettavissa ilman CSS:ää. Jos sammutat tyylit ja sivu on yhä ymmärrettävä, rakenne on kunnossa. CSS vain asettaa sen myöhemmin.`,
      en: `## What a form is

A **form** is how HTML asks the user for values and sends them on. In a C++ program you would write §cin >> voltage§ and read one number from the terminal. In the browser the user is not a terminal. They fill boxes on a page, and the browser turns those into a list of pairs: a name and a value.

§form§ is that list. Fields inside it belong to the same submission. An §input§ outside the form is still visible, but it does not travel when the user presses send. That is the most common first bug: the field is on the page, but it is not between the §form§ tags.

## Where the answer goes

§action§ is the address the browser sends the answers to. §method§ is how it sends them.

- §get§ appends the answers to the address, as a visible query. It fits a search you can share as a link. Do not use it for a password or a long text.
- §post§ puts the answers in the body of the request. It fits saving a measurement. The user does not see the values in the address bar.

If §action§ is missing, the browser sends the answers back to the same page the form is on. If §method§ is missing, the default is §get§. Write both out as soon as the form does real work. On an exercise page the address may still be invented, for example §/mittaus§. The browser will try to open it even if there is no server.

§enctype§ says which shape the body has. The default is enough for text and numbers. A file needs §multipart/form-data§ later. Do not set it on every form just in case.

## Label and field

§label§ is the name a person reads. §input§ is the box. They are not connected just because they sit next to each other. They are connected by attributes: the label's §for§ is the same string as the field's §id§.

Then a click on the label moves the cursor into the field. A screen reader speaks the label when the field is focused. Without the link the screen still shows the word *Voltage*, but the assistive tool hears an empty box. Placeholder text inside the box does not replace the label, because it disappears when the user starts typing.

§id§ may appear only once on the page. It is the anchor of this one element, the way a variable's address is unique. §name§ may repeat. On radio buttons the same §name§ means the same question. In the submission the browser uses §name§ as the key, not §id§.

## What actually gets sent

A submission is not the whole HTML. The browser builds a set of successful fields. A field is included when it has a §name§, it is not §disabled§, and it is not an unchecked checkbox. A field with no §name§ has no key, so it is dropped even if the user filled it.

The key and the value are text. Even when §type="number"§ asks for a number, the submission is still the string §"12"§. The server, or later JavaScript, turns it into a number. That surprises someone coming from C++, who expects the type to be a §double§. An HTML type guides the user and the check. It is not a compiled data type.

## Buttons

§button type="submit"§ sends the form that contains the button. §type="reset"§ restores the fields to the state they had when the page loaded. It is not "undo the save", and you should not add it out of habit. A reset pressed by accident destroys the measurement row.

§type="button"§ neither sends nor clears. You use it later for a JavaScript action. If type is missing, a §button§ inside a form behaves as submit. Always write the type. §input type="submit"§ is the older way to make a send button. A §button§ element is more flexible, because it can contain more than plain text.

>> Do not build a button out of a §div§ that a script listens to. A real §button§ works from the keyboard and tells its role without extra code.

## A group

§fieldset§ gathers fields that belong to one subject. §legend§ is the group's heading, for example *Measurement*. The group is not just a line around a box. A screen reader can speak the legend before each field in the group, so the user hears "Measurement, voltage" and not only "voltage" when the page has several numbers with the same name.

A page may contain several forms. A search box in the header is its own §form§, and it must not wrap the measurement form. HTML does not allow a form inside a form. The browser repairs that quietly, and the submission becomes accidental.

## A walk-through

Read the sample as a checklist, not as a picture.

The first line is §form§. §action="/mittaus"§ says where the request goes. §method="post"§ says the voltage does not stay in the address bar. If you switch the method to get, the form still works in the browser, but the value shows up in the link. That is right for a search and wrong for a measurement that should not sit in the browser history.

§fieldset§ does not send a value of its own. It only groups. The §legend§ *Measurement* names the group. Without a legend the frame is decoration.

§label for="voltage"§ and §input id="voltage"§ are a pair. If you write §Voltage§ in for and §voltage§ in id, the pair fails. The match is exact, as with C++ identifiers. §name="voltage"§ is a different job even when the text happens to be the same. The server reads the name. The browser uses the id only inside the page.

§type="number"§ does not turn the submission into a number. If the user types 12, the wire carries the text. The server, or a later calculation, does the §Number§ conversion. An empty field is submitted as an empty string, unless §required§ blocks the send. That differs from a C++ §cin§ stream, which enters a failed state when the input is not a number. The browser shows the error before the request leaves, but only if you asked for the check.

The §textarea§ is in the same submission because it sits inside the same form and it has a name. If you move it outside the fieldset but leave it inside the form, it is still sent. A fieldset is not the boundary of a submission. The form is.

§button type="submit"§ sends. §type="reset"§ does not save anything on a server. It restores the initial values in this browser. In a lab that is dangerous, because the initial state may be empty and the user thinks the button is undo. Leave reset out until you know you need it.

When the form is sent, the address bar or the request body receives pairs. This sample produces at least §voltage§ and §note§, if both have a name and the fields are not disabled. Buttons do not add a pair unless they have a name attribute. Give the submit button a name only when the server must know which of several buttons was pressed, for example *Save* and *Save as draft*.

## What a senior checks

A form is a contract. Every field that should be sent has a §name§, every visible field has a §label§, and every button has a §type§. §action§ and §method§ are chosen by whether the submission may appear in the address bar. A check in the browser helps a person, but it is not security. Anyone can send the same request without your form. The server checks the values again.

In an exercise it is enough that the form is readable with CSS turned off. If you disable styles and the page is still understandable, the structure is sound. CSS only lays it out later.`,
    },
    tags: ["form", "label", "fieldset", "legend", "button", "method", "lomake"],
  },
  {
    id: "syotteet",
    topic: "lomakkeet",
    title: { fi: "Tekstikentät", en: "Text fields" },
    blurb: {
      fi: "Yhden rivin teksti, salasana, sähköposti, puhelin, osoite ja haku ovat eri type-arvoja. textarea on monta riviä.",
      en: "One line of text, a password, email, phone, address and search are different type values. textarea is many lines.",
    },
    points: [
      { fi: "type vaihtaa näppäimistön ja tarkistuksen, ei tietotyyppiä.", en: "type changes the keyboard and the check, not the data type." },
      { fi: "placeholder ei ole nimike.", en: "A placeholder is not a label." },
      { fi: "maxlength rajaa pituuden. Se ei korvaa palvelimen tarkistusta.", en: "maxlength limits the length. It does not replace a server check." },
    ],
    file: "text-fields.html",
    code: `<form>
  <label for="name">Nimi</label>
  <input id="name" name="name" type="text" autocomplete="name" maxlength="80">
  <label for="email">Sähköposti</label>
  <input id="email" name="email" type="email" autocomplete="email">
  <label for="secret">Salasana</label>
  <input id="secret" name="secret" type="password" autocomplete="current-password">
  <label for="phone">Puhelin</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel">
  <label for="site">Sivu</label>
  <input id="site" name="site" type="url">
  <label for="query">Haku</label>
  <input id="query" name="query" type="search">
  <label for="note">Huomio</label>
  <textarea id="note" name="note" rows="4" maxlength="500"></textarea>
  <button type="submit">Tallenna</button>
</form>`,
    output: `Nimi, sähköposti, salasana, puhelin, sivu, haku ja huomio`,
    theory: {
      fi: `## Yksi elementti, monta tyyppiä

**Tekstikenttä** on lähes aina elementti §input§. Attribuutti §type§ kertoo, millaista tekstiä pyydetään. Jos type puuttuu, selain käyttää §text§. Älä luota oletukseen harjoituksen ulkopuolella. Kirjoita type, jotta seuraava lukija ei arvaa.

C++:ssa valitsisit tyypin käännösaikana: §std::string§, tai oma luokka sähköpostille. HTML ei käännä. §type§ on vihje selaimelle. Se voi avata oikean näppäimistön puhelimessa, piilottaa salasanan ja estää selvästi väärän muodon. Väärä type ei kaada sivua. Se vain auttaa vähemmän.

## type="text"

Tavallinen yksi rivi. Sopii nimelle, tunnisteelle ja lyhyelle huomiolle, jolla ei ole tiukempaa muotoa. Älä käytä sitä sähköpostiin tai puhelimeen vain siksi, että "kyllä siihenkin voi kirjoittaa". Tarkempi type antaa tarkistuksen ilmaiseksi.

§maxlength§ on pisin sallittu määrä merkkejä. Selain ei anna kirjoittaa yli. §minlength§ vaatii vähintään niin monta, ennen kuin lomake lähtee. Rajat ovat käyttäjälle. Palvelin tarvitsee samat rajat, koska pyynnön voi rakentaa ilman selainta.

## type="password"

Kenttä piilottaa merkit. Se ei salaa lähetystä. Ilman HTTPS-yhteyttä salasana kulkee verkossa luettavana, vaikka laatikko näyttäisi pisteitä. §autocomplete="current-password"§ auttaa salasanojen hallintaa täyttämään nykyisen salasanan. Uudelle salasanalle arvo on §new-password§. Älä laita salasanakenttään §value§-attribuuttia, joka kirjoittaa salasanan HTML-tiedostoon.

## type="email" ja type="url"

§email§ tarkistaa karkeasti, että arvossa on @ ja domain. Se ei tarkista, että laatikko on olemassa. §url§ odottaa osoitetta, yleensä §https://§ alkuun. Molemmat vaihtavat puhelimen näppäimistöä: sähköposti saa @-näppäimen, osoite saa /-näppäimen.

Tyhjä kenttä läpäisee tyyppitarkistuksen. Jos kenttä on pakollinen, lisää §required§. Tyyppi ja pakollisuus ovat eri säännöt.

## type="tel" ja type="search"

§tel§ ei tarkista puhelinnumeron muotoa, koska muodot vaihtelevat maiden välillä. Se kertoo puhelimelle, että numero-näppäimistö on oikea. Jos tarvitset Suomen numeron, voit lisätä §pattern§-säännön, mutta pidä sääntö löysänä. Ihmiset kirjoittavat välilyöntejä ja suuntanumeroita.

§search§ on hakurivi. Joissakin selaimissa siihen tulee tyhjennysruksi. Semantiikka on pieni, mutta hakukenttä ei ole sama asia kuin nimi. Älä lähetä hakua §post§-metodilla, jos haluat että haun voi jakaa linkkinä.

## textarea

§textarea§ ei ole §input§. Se on oma elementti, koska arvo on elementin sisällä, ei §value§-attribuutissa.

- §rows§ ehdottaa näkyvien rivien määrää. Se ei rajaa tekstin pituutta.
- §maxlength§ rajaa pituuden, samoin kuin yhden rivin kentässä.
- Käyttäjä saa rivinvaihtoja. Lähetyksessä ne ovat osa tekstiä.

Älä käytä textarea-kenttää yhdelle numerolle. Numero on §input type="number"§ tai §text§, jos numerossa on etunollia jotka pitää säilyttää, kuten postinumero. Postinumero ei ole luku. Sitä ei lasketa. Silloin §text§ on rehellisempi kuin §number§, joka saattaa pudottaa etunollan.

## placeholder, readonly, disabled

§placeholder§ on esimerkki laatikon sisällä, kuten §12.4§. Se ei ole nimike eikä ohje, joka pitää lukea lähetyksen jälkeen. Kun käyttäjä kirjoittaa, esimerkki katoaa. Ohje, joka pitää jäädä näkyviin, on oma kappale nimikkeen vieressä tai §aria-describedby§ myöhemmin saavutettavuudessa.

§readonly§ antaa lukea ja maalata tekstin, mutta ei muuttaa sitä. Kenttä lähtee silti lähetykseen, jos sillä on §name§. Sopii tunnisteelle, jonka käyttäjän pitää nähdä mutta ei muokata.

§disabled§ harmaannuttaa kentän. Sitä ei fokusoida, eikä sitä lähetetä. Älä piilota pakollista tietoa disabled-kenttään ja odota, että se tallentuu. Se ei tallennu.

## autocomplete

§autocomplete§ kertoo selaimelle, mikä tieto kentässä on: §name§, §email§, §tel§, §street-address§. Salasanojen hallinta ja selaimen muisti täyttävät kentän oikein vain, jos arvo on listalta eikä keksitty sana. Tämä on pieni attribuutti, joka säästää käyttäjältä saman nimen kirjoittamisen joka kurssilla.

>> Älä toista nimikettä placeholderina. "Sähköposti" sekä nimikkeenä että harmaana tekstinä laatikon sisällä on kahdesti sama sana, ja toinen katoaa juuri kun sitä tarvittaisiin malliksi.

## Miten valitset tyypin

Käy kenttä kerrallaan äläkä kopioi §type="text"§ kaikkeen.

Nimi on §text§, koska siinä saa olla välilyönti ja merkkejä, joita sähköpostisääntö ei hyväksy. Rajaa pituus §maxlength§-arvolla, joka vastaa tietokannan saraketta. 80 merkkiä riittää henkilön nimeen. 4000 merkkiä nimikentässä on merkki siitä, että kenttä on väärä.

Sähköposti on §email§. Selain estää muodon *matti* ilman ät-merkkiä. Se ei estä *matti@ei-ole-olemassa.test*. Älä lupaa käyttäjälle, että osoite on varmistettu. Lupaa, että muoto on osoitteen näköinen.

Salasana on §password§ ja autocomplete on §current-password§ tai §new-password§. Kaksi salasanakenttää "kirjoita uudelleen" ovat molemmat §password§. Niiden samuus tarkistetaan myöhemmin skriptillä tai palvelimessa. HTML ei osaa sanoa "tämän kentän pitää olla sama kuin tuon".

Puhelin on §tel§. Älä laita patterniksi §\\d{10}§, jos käyttäjä kirjoittaa +358 ja välilyöntejä. Löysä sääntö tai ei sääntöä on parempi kuin sääntö, joka hylkää oikean numeron.

Osoite on §url§ vain, kun haluat kokonaisen §https://§-osoitteen. Polku §ohje.html§ ei ole url-tyypin onnistunut arvo kaikissa selaimissa. Sivun sisäiseen polkuun §text§ on rehellisempi.

Haku on §search§ ja lomakkeen method on §get§, jotta haun voi avata uudelleen linkistä.

Huomio on §textarea§, koska yksi rivi loppuu kesken lauseen. §rows="4"§ on näytön mitta, ei sisältöraja. Jos raja on 500 merkkiä, kirjoita se myös nimikkeen viereen: käyttäjä ei muuten tiedä, miksi merkki ei enää ilmesty.

§autocomplete§ ei ole koriste. §name§, §email§ ja §tel§ ovat listan sanoja. §autocomplete="on"§ on heikompi kuin tarkka arvo, mutta parempi kuin §off§, jonka jotkin selaimet jättävät huomiotta salasanaa lukuun ottamatta. Älä sammuta automaattitäyttöä lomakkeesta, jonka tarkoitus on nimenomaan tunnistetietojen muistaminen.

## Mitä seniori jättää pois

Yksi lomake kysyy yhden asian. Rekisteröityminen ei tarvitse kahdeksaa vapaata tekstiriviä "varmuuden vuoksi". Jokainen lisäkenttä on mahdollisuus väärään type-arvoon. Jos et tiedä, tarkistaako selain muotoa, lue type dokumentaatiosta ennen kuin lupaat käyttäjälle tarkistuksen. §tel§ on tästä hyvä muistutus: se tuntuu tarkalta, mutta se ei tarkista.`,
      en: `## One element, many types

A **text field** is almost always an §input§ element. The §type§ attribute says what kind of text you want. If type is missing, the browser uses §text§. Do not rely on the default outside an exercise. Write the type so the next reader does not have to guess.

In C++ you would pick the type at compile time: a §std::string§, or your own class for an email. HTML does not compile. §type§ is a hint to the browser. It can open the right keyboard on a phone, hide a password, and reject an obviously wrong shape. A wrong type does not crash the page. It only helps less.

## type="text"

An ordinary single line. It fits a name, an identifier, and a short note that has no stricter shape. Do not use it for email or a phone only because "you can type those too". A stricter type gives you a check for free.

§maxlength§ is the longest allowed number of characters. The browser will not let the user type past it. §minlength§ requires at least that many before the form will send. The limits are for the user. The server needs the same limits, because a request can be built without a browser.

## type="password"

The field hides the characters. It does not encrypt the submission. Without HTTPS the password travels the network in the clear, even while the box shows dots. §autocomplete="current-password"§ lets a password manager fill the current password. For a new password the value is §new-password§. Do not put a §value§ attribute on a password field that writes the password into the HTML file.

## type="email" and type="url"

§email§ roughly checks that the value has an @ and a domain. It does not check that the mailbox exists. §url§ expects an address, usually starting with §https://§. Both change the phone keyboard: email gets an @ key, an address gets a slash.

An empty field passes the type check. If the field is mandatory, add §required§. Type and required are different rules.

## type="tel" and type="search"

§tel§ does not check the shape of a phone number, because shapes differ between countries. It tells the phone that a numeric keyboard is appropriate. If you need a Finnish number you can add a §pattern§, but keep the rule loose. People type spaces and country codes.

§search§ is a search row. Some browsers add a clear button. The semantics are small, but a search field is not the same thing as a name. Do not send a search with §post§ if you want the search to be shareable as a link.

## textarea

§textarea§ is not an §input§. It is its own element, because the value lives inside the element, not in a §value§ attribute.

- §rows§ suggests how many lines are visible. It does not limit how long the text may be.
- §maxlength§ limits the length, the same as on a one-line field.
- The user may enter line breaks. In the submission they are part of the text.

Do not use a textarea for a single number. A number is §input type="number"§, or §text§ when leading zeros must survive, as in a postal code. A postal code is not a quantity. You do not do arithmetic on it. Then §text§ is more honest than §number§, which may drop the leading zero.

## placeholder, readonly, disabled

§placeholder§ is an example inside the box, such as §12.4§. It is not the label, and it is not an instruction that must still be readable after submission. When the user types, the example disappears. An instruction that must stay visible is its own paragraph next to the label, or later §aria-describedby§ in the accessibility chapter.

§readonly§ lets the user read and select the text, but not change it. The field is still submitted if it has a §name§. It fits an identifier the user must see but not edit.

§disabled§ grays the field out. It cannot be focused, and it is not submitted. Do not hide required information in a disabled field and expect it to be saved. It will not be saved.

## autocomplete

§autocomplete§ tells the browser what the field holds: §name§, §email§, §tel§, §street-address§. A password manager and the browser's memory fill the field correctly only if the value comes from that list and is not a made-up word. This is a small attribute that saves the user from typing the same name on every course.

>> Do not repeat the label as the placeholder. "Email" both as the label and as gray text inside the box is the same word twice, and one of them disappears just when it would have been useful as an example.

## How you pick the type

Walk the fields one by one. Do not copy §type="text"§ onto everything.

A name is §text§, because it may contain a space and characters an email rule would reject. Bound the length with §maxlength§ to match the database column. 80 characters is enough for a person's name. 4000 characters on a name field is a sign the field is the wrong one.

Email is §email§. The browser rejects the shape *matti* with no at-sign. It does not reject *matti@does-not-exist.test*. Do not promise the user that the address was verified. Promise that the shape looks like an address.

A password is §password§ and autocomplete is §current-password§ or §new-password§. Two password fields, "type it again", are both §password§. Equality is checked later by a script or by the server. HTML cannot say "this field must equal that one".

A phone is §tel§. Do not set the pattern to §\\d{10}§ if the user types +358 and spaces. A loose rule, or no rule, is better than a rule that rejects a real number.

An address is §url§ only when you want a full §https://§ address. The path §ohje.html§ is not a successful url value in every browser. For a path inside the site, §text§ is more honest.

Search is §search§ and the form method is §get§, so the search can be opened again from a link.

A note is a §textarea§, because one line ends in the middle of a sentence. §rows="4"§ is the size of the box, not a content limit. If the limit is 500 characters, write that next to the label. Otherwise the user does not know why the next character does not appear.

§autocomplete§ is not decoration. §name§, §email§ and §tel§ are words from the spec list. §autocomplete="on"§ is weaker than a specific value, but better than §off§, which some browsers ignore except on passwords. Do not turn autofill off on a form whose purpose is remembering identity.

## What a senior leaves out

One form asks one thing. Registration does not need eight free-text rows "just in case". Every extra field is a chance to pick the wrong type. If you do not know whether the browser checks the shape, read the type in the documentation before you promise the user a check. §tel§ is the useful reminder: it feels strict, and it does not check.`,
    },
    tags: ["input", "text", "email", "password", "tel", "url", "search", "textarea"],
  },
  {
    id: "valinnat",
    topic: "lomakkeet",
    title: { fi: "Valinnat", en: "Choices" },
    blurb: {
      fi: "checkbox, radio, select ja datalist kysyvät valintaa, eivät vapaata lausetta. Sama name sitoo valintanapit yhdeksi kysymykseksi.",
      en: "checkbox, radio, select and datalist ask for a choice, not a free sentence. The same name binds radio buttons into one question.",
    },
    points: [
      { fi: "Valintaruutu lähtee lähetykseen vain, jos se on rastittu.", en: "A checkbox is submitted only when it is checked." },
      { fi: "optionin value on lähetettävä arvo. Näkyvä teksti saa olla pidempi.", en: "An option's value is what gets sent. The visible text may be longer." },
    ],
    file: "choices.html",
    code: `<form>
  <fieldset>
    <legend>Piiri</legend>
    <label><input type="radio" name="circuit" value="a" checked> Piiri A</label>
    <label><input type="radio" name="circuit" value="b"> Piiri B</label>
  </fieldset>
  <label><input type="checkbox" name="safe" value="yes"> Jännite tarkistettu</label>
  <label for="tool">Väline</label>
  <select id="tool" name="tool">
    <optgroup label="Mittaus">
      <option value="meter">Yleismittari</option>
      <option value="scope">Oskilloskooppi</option>
    </optgroup>
  </select>
  <label for="part">Osa</label>
  <input id="part" name="part" list="parts">
  <datalist id="parts">
    <option value="220 ohm">
    <option value="1 kohm">
  </datalist>
  <button type="submit">Tallenna</button>
</form>`,
    output: `Piiri A / B, tarkistus, väline ja osa`,
    theory: {
      fi: `## Valinta ei ole teksti

**Valinta** on kysymys, johon on valmis vastausjoukko. Vapaa teksti sopii nimeen. Se sopii huonosti kysymykseen "kumpi piiri", koska käyttäjä kirjoittaa *A*, *a*, *piiri a* ja *A.*. C++:ssa tämä olisi enum. HTML:ssa se on §radio§, §checkbox§ tai §select§.

## type="radio"

Valintanappi on yksi vaihtoehto ryhmässä. Ryhmän sitoo sama §name§. Selaimessa vain yksi saman nimen napeista voi olla valittuna, samaan tapaan kuin enum-arvo on yksi kerrallaan.

Jokaisella napilla on oma §value§. Lähetykseen lähtee valitun napin value, ei näkyvä teksti. Jos value puuttuu, oletus on merkkijono §on§, mikä on hyödytön tieto palvelimelle. Kirjoita value aina.

§checked§ merkitsee sen napin, joka on valittu sivun auetessa. Vain yksi nappi ryhmässä saa checked-attribuutin. Ilman sitä ryhmä voi lähteä tyhjänä, ellei käyttäjä valitse mitään. Jos kysymys on pakollinen, lisää §required§ yhteen ryhmän napeista. Selain vaatii silloin, että jokin nappi on valittu.

Kääri nappi ja sen teksti samaan §label§-elementtiin, tai yhdistä §for§ ja §id§. Teksti napin vieressä ilman labelia ei ole napsautettava alue, ja ruudunlukija ei yhdistä niitä.

## type="checkbox"

Valintaruutu on kyllä tai ei, tai yksi riippumaton kohta listassa. Toisin kuin radio, rastit eivät sulje toisiaan pois, ellei sinä tee sitä skriptillä. Älä käytä valintaruutuja kysymykseen, johon saa vastata vain yhdellä tavalla.

Rastittamaton ruutu ei lähde lähetykseen ollenkaan. Palvelin ei saa avainta §safe=no§. Se saa hiljaisuuden. Jos tarvitset varmasti arvon, käytä kahta valintanappia *kyllä* ja *ei*, tai tulkitse puuttuva avain palvelimessa kielteiseksi ja dokumentoi se.

§value§ kannattaa kirjoittaa, yleensä §yes§. Ilman sitä lähetys on taas §on§. Sama §name§ usealla ruudulla tuottaa useita arvoja saman avaimen alle. Se on oikea tapa listalle "mitkä välineet olivat pöydällä".

## select ja option

§select§ on pudotuslista. Jokainen §option§ on yksi rivi. Näkyvä teksti on elementin sisällä. §value§ on se, mikä lähetetään. Ne saavat erota: käyttäjä näkee *Yleismittari*, palvelin saa §meter§.

§selected§ valitsee oletusvaihtoehdon. Jos mikään ei ole selected, selain valitsee ensimmäisen. Tyhjä ensimmäinen option, jonka value on tyhjä ja teksti on *Valitse*, estää vahingollisen oletuksen. Yhdistä siihen §required§, jos valinta on pakollinen.

§optgroup§ nimeää ryhmän listan sisällä. Attribuutti §label§ on ryhmän otsikko. Sitä ei voi itse valita. Käytä sitä, kun lista on pitkä ja jakautuu selvästi, ei kolmen rivin listassa.

§multiple§ sallii useita valintoja. Lähetys sisältää saman nimen monta kertaa. Mobiilissa monivalinta on usein kömpelö. Jos vaihtoehtoja on vähän, valintaruudut ovat selvemmät.

## datalist

§datalist§ on ehdotuslista tavalliselle tekstikentälle. Käyttäjä saa kirjoittaa muutakin kuin listalla olevan. Se ei ole enum. Se on muisti: *220 ohm*, *1 kohm*. Kentän §list§ osoittaa datalistin §id§-arvoon.

Tämä sopii osan nimelle, joka yleensä on tuttu mutta joskus uusi. Se ei sovi piirin valinnalle, jossa vain A ja B ovat laillisia. Siihen radio tai select on oikea, koska niihin ei voi kirjoittaa kolmatta arvoa.

## Esimerkki laboratoriosta

Kysymys "kumpi piiri" on kahden arvon joukko. Kaksi §radio§-nappia, sama §name="circuit"§, eri §value§. Näkyvä teksti *Piiri A* saa olla pitkä. Lähetys on §a§ tai §b§. §checked§ ensimmäisessä on oletus vain, jos A on oikea oletus. Jos käyttäjän pitää valita tietoisesti, älä laita checked-arvoa. Laita required ja tyhjä alku.

"Jännite tarkistettu" on yksi totuusarvo. Yksi §checkbox§, §name="safe"§, §value="yes"§. Rastittamattomana avainta ei tule. Palvelin tulkitsee puuttuvan avaimen kielteiseksi. Älä lähetä piilotettua §safe=no§ saman nimen alle ja rastia päälle §yes§, ellet ole varma järjestyksestä. Kaksi arvoa samalla nimellä ovat eri kuvio.

Väline on suljettu lista, joka on vähän pidempi. §select§ ja §optgroup§ pitävät mittarit yhdessä ja muut osat toisessa ryhmässä, kun lista kasvaa. Kolmelle vaihtoehdolle optgroup on turha. Kahdelle vaihtoehdolle select on usein turha: radio näyttää molemmat ilman avaamista.

Osa on puoliavoin. Käyttäjä kirjoittaa yleensä *220 ohm* tai *1 kohm*, mutta joskus osan jota ei ole listalla. §datalist§ ehdottaa, eikä se hylkää uutta riviä. Value-arvot datalistissa ovat ehdotuksia, eivät ainoita laillisia arvoja. Jos *220 ohm* ja *220Ω* ovat eri merkkijonoja, data haarautuu. Seniori normalisoi arvon myöhemmin tai tarjoaa selectin, jos joukko on oikeasti kiinni.

## Mitä ei pidä sekoittaa

- Radio: tasan yksi ryhmästä.
- Checkbox: jokainen kohta itsenäisesti, tai joukko saman nimen alla.
- Select: yksi (tai multiple) valmiista listasta, ei omaa tekstiä.
- Datalist: vapaa teksti, plus ehdotuksia.

>> Älä simuloi valintanappia kahdella valintaruudulla. Käyttäjä voi rastia molemmat, ja sinun pitää estää se skriptillä. Radio tekee sen jo.

Seniori kysyy ensin, onko vastausjoukko suljettu. Jos on, hän ei anna vapaata tekstikenttää ja lupaa "käsittelemme kirjoitusasun myöhemmin". Myöhemmin ei tule. Data jää likaiseksi.`,
      en: `## A choice is not text

A **choice** is a question with a ready set of answers. Free text fits a name. It fits badly for "which circuit", because the user types *A*, *a*, *circuit a* and *A.*. In C++ this would be an enum. In HTML it is a §radio§, a §checkbox§ or a §select§.

## type="radio"

A radio button is one option in a group. The group is bound by the same §name§. In the browser only one button of that name can be selected, the same way an enum value is one at a time.

Each button has its own §value§. The submission sends the selected button's value, not the visible text. If value is missing, the default is the string §on§, which is useless to a server. Always write value.

§checked§ marks the button that is selected when the page opens. Only one button in the group gets the checked attribute. Without it the group may be submitted empty, unless the user picks something. If the question is mandatory, add §required§ to one button in the group. The browser then requires that some button is selected.

Wrap the button and its text in the same §label§, or connect §for§ and §id§. Text beside a button without a label is not a clickable area, and a screen reader will not connect them.

## type="checkbox"

A checkbox is yes or no, or one independent item in a list. Unlike radio, checks do not exclude each other unless you do that with a script. Do not use checkboxes for a question that allows only one answer.

An unchecked box is not submitted at all. The server does not receive the key §safe=no§. It receives silence. If you always need a value, use two radio buttons *yes* and *no*, or treat a missing key as no on the server and document that.

Write §value§, usually §yes§. Without it the submission is again §on§. The same §name§ on several boxes produces several values under one key. That is the right shape for "which tools were on the bench".

## select and option

§select§ is a dropdown. Each §option§ is one row. The visible text is inside the element. §value§ is what gets sent. They may differ: the user sees *Multimeter*, the server receives §meter§.

§selected§ picks the default option. If none is selected, the browser picks the first. An empty first option, with an empty value and the text *Choose*, prevents a harmful default. Combine it with §required§ when the choice is mandatory.

§optgroup§ names a group inside the list. The §label§ attribute is the group's heading. It cannot be selected itself. Use it when the list is long and clearly split, not on a list of three rows.

§multiple§ allows several selections. The submission contains the same name many times. On a phone a multi-select is often awkward. If there are few options, checkboxes are clearer.

## datalist

§datalist§ is a suggestion list for an ordinary text field. The user may type something that is not on the list. It is not an enum. It is a memory: *220 ohm*, *1 kohm*. The field's §list§ points at the datalist's §id§.

This fits a part name that is usually known but sometimes new. It does not fit a circuit choice where only A and B are legal. Radio or select is right there, because the user cannot type a third value.

## A lab example

The question "which circuit" is a set of two values. Two §radio§ buttons, the same §name="circuit"§, different §value§ attributes. The visible text *Circuit A* may be long. The submission is §a§ or §b§. §checked§ on the first is a default only when A is a real default. If the user must choose on purpose, do not set checked. Set required and start empty.

"Voltage checked" is one boolean. One §checkbox§, §name="safe"§, §value="yes"§. Unchecked, the key is absent. The server treats a missing key as no. Do not also submit a hidden §safe=no§ under the same name and a checked §yes§ unless you are sure of the order. Two values under one name are a different pattern.

The tool is a closed list that is a bit longer. §select§ and §optgroup§ keep meters together and other parts in another group when the list grows. For three options, optgroup is noise. For two options, select is often noise: radio shows both without an extra click.

The part name is half open. The user usually types *220 ohm* or *1 kohm*, but sometimes a part that is not on the list. §datalist§ suggests, and it does not reject a new row. Values in a datalist are suggestions, not the only legal values. If *220 ohm* and *220Ω* are different strings, the data forks. A senior normalizes the value later, or offers a select when the set is actually closed.

## What not to mix up

- Radio: exactly one from the group.
- Checkbox: each item on its own, or a set under one name.
- Select: one (or multiple) from a fixed list, no free text.
- Datalist: free text, plus suggestions.

>> Do not fake a radio button with two checkboxes. The user can check both, and you have to prevent that with a script. Radio already does it.

A senior asks first whether the set of answers is closed. If it is, they do not offer a free text field and promise to "clean up the spelling later". Later does not come. The data stays dirty.`,
    },
    tags: ["checkbox", "radio", "select", "option", "datalist", "optgroup"],
  },
  {
    id: "tyypit",
    topic: "lomakkeet",
    title: { fi: "Numerot, aika, väri ja tiedosto", en: "Numbers, time, color and file" },
    blurb: {
      fi: "number, range, päivämäärätyypit, color, file ja hidden kattavat loput input-tyypit. Jokaisella on oma tarkistus ja omat rajat.",
      en: "number, range, the date types, color, file and hidden cover the remaining input types. Each has its own check and its own limits.",
    },
    points: [
      { fi: "min, max ja step rajaavat lukua ja aikaa.", en: "min, max and step bound a number and a time." },
      { fi: "file ei lähetä mitään, ellei lomakkeen enctype ole multipart/form-data.", en: "file sends nothing unless the form enctype is multipart/form-data." },
    ],
    file: "more-types.html",
    code: `<form action="/mittaus" method="post" enctype="multipart/form-data">
  <label for="voltage">Jännite (V)</label>
  <input id="voltage" name="voltage" type="number" min="0" max="24" step="0.1">
  <label for="gain">Vahvistus</label>
  <input id="gain" name="gain" type="range" min="0" max="10" step="1">
  <label for="day">Päivä</label>
  <input id="day" name="day" type="date">
  <label for="clock">Kellonaika</label>
  <input id="clock" name="clock" type="time">
  <label for="stamp">Aikaleima</label>
  <input id="stamp" name="stamp" type="datetime-local">
  <label for="month">Kuukausi</label>
  <input id="month" name="month" type="month">
  <label for="week">Viikko</label>
  <input id="week" name="week" type="week">
  <label for="ink">Väri</label>
  <input id="ink" name="ink" type="color" value="#1d4ed8">
  <label for="photo">Kuva</label>
  <input id="photo" name="photo" type="file" accept="image/*">
  <input type="hidden" name="bench" value="lab-2">
  <button type="submit">Tallenna</button>
</form>`,
    output: `Luku, liukusäädin, kalenteri, kellonaika, väri ja tiedosto`,
    theory: {
      fi: `## type="number"

**Numero** pyytää luvun. Selain voi näyttää nuolet ja puhelimessa numeronäppäimistön. §min§ ja §max§ ovat sallitun välin reunat. §step§ on askel. §step="0.1"§ sallii kymmenesosat. Oletusaskel on usein 1, jolloin §12.4§ hylätään vaikka tyyppi olisi number. Jos mittaat jännitettä, kirjoita step. Yksikkö ei kuulu valueen. Kirjoita *V* nimikkeeseen. Lähetys on yhä teksti §"12.4"§.

Älä käytä number-tyyppiä tunnisteisiin, joissa on etunollia tai kirjaimia. Opiskelijanumero, postinumero ja hex-väri eivät ole laskettavia lukuja. [[Ohmin laki|ohm]] käyttää jännitettä lukuna. Lomake vain kuljettaa sen tekstinä perille.

## type="range"

Liukusäädin on luku ilman vapaata kirjoittamista. §min§, §max§ ja §step§ ovat pakollisia käytännössä, vaikka selaimella on oletukset 0, 100 ja 1. Käyttäjä ei näe tarkkaa arvoa, ellet näytä sitä vieressä §output§-elementillä. Säädin sopii vahvistukselle tai äänenvoimakkuudelle, ei mittarin lukemalle, joka pitää kirjata tarkasti.

## Aika

Päivämäärätyypit avaavat kalenterin tai kellon. Muoto, jonka käyttäjä näkee, riippuu käyttöjärjestelmän kielestä. Lähetys on konemuoto.

- §date§ on päivä, lähetys §2026-01-15§.
- §time§ on kellonaika ilman päivää, lähetys §14:30§.
- §datetime-local§ on päivä ja kellonaika ilman aikavyöhykettä. Älä käytä sitä hetkeen, joka pitää olla yksiselitteinen maailmassa. Vyöhyke puuttuu.
- §month§ on vuosi ja kuukausi.
- §week§ on vuosi ja viikkonumero.

§min§ ja §max§ toimivat näissäkin. Laboratoriovuoro ei saa olla menneisyydessä, jos min on tämä päivä. Selain tarkistaa sen ennen lähetystä. Palvelin tarkistaa sen uudelleen.

## type="color"

Värikenttä antaa värin heksana, esimerkiksi §#1d4ed8§. Arvo on aina seitsemän merkkiä: risuaita ja kuusi hex-merkkiä. Se vastaa [[RGB-väriä|color]]. Käyttäjä ei kirjoita väriä käsin, ellei selain tarjoa myös tekstikenttää. Aseta §value§, koska oletus on musta ja musta lähtee lähetykseen vaikka käyttäjä ei avannut valitsinta.

## type="file"

Tiedostokenttä valitsee tiedoston koneelta. Pelkkä type ei riitä. Lomakkeen §enctype§ on oltava §multipart/form-data§ ja method yleensä §post§. Get-pyyntö ei kuljeta tiedostoa.

§accept§ rajaa valitsinta. §image/*§ tarkoittaa kuvia, §.pdf§ tai tarkka mediatyyppi rajaa tiukemmin. Accept on vihje valintaikkunalle. Käyttäjä voi silti vaihtaa suodatinta. Palvelin tarkistaa tyypin ja koon. [[Datakoko|datasize]] auttaa päättelemään, onko kymmenen megatavun kuva järkevä sivulle.

§multiple§ sallii useita tiedostoja yhdestä kentästä. Ilman sitä toinen tiedosto korvaa ensimmäisen.

## type="hidden"

Piilokentällä ei ole näkyvää laatikkoa. Sillä on §name§ ja §value§, ja se lähtee lähetykseen. Se sopii tiedolle, jonka sivu jo tietää, kuten työpöydän tunniste §lab-2§. Se ei sovi salaisuuteen. Käyttäjä näkee arvon sivun lähdekoodista, ja hän voi muuttaa sen ennen lähetystä. Piilokenttä ei ole salasana eikä käyttöoikeus.

## type="button", submit, reset ja image

Nämä type-arvot eivät ole vastauksia. Ne ovat toimintoja.

- §submit§ lähettää lomakkeen. Elementti §button type="submit"§ on yleensä selkeämpi.
- §reset§ palauttaa alkuarvot. Käytä harvoin.
- §button§ ei tee lomakkeelle mitään ilman skriptiä.
- §image§ on kuvapainike, joka lähettää myös napsautuskohdan koordinaatit. Sitä tarvitaan harvoin. Tavallinen button riittää.

## Mittausrivin kentät

Yksi tallennus laboratoriossa voi tarvita lähes joka tyypin, ja siksi ne eivät saa mennä sekaisin.

Jännite on §number§, min 0, max laitteen raja, step 0.1. Nimikkeessä on yksikkö *V*. Älä pyydä käyttäjää kirjoittamaan yksikköä arvon perään. [[Ohmin laki|ohm]] tarvitsee luvun, ei merkkijonoa "12 V".

Vahvistus on §range§, jos tarkka desimaali ei ole kirjattava arvo vaan asetus. Näytä lukema §output§-elementillä, muuten käyttäjä arvaa kohdan.

Päivä on §date§, kun kellonaika ei kuulu. Vuoron alku, jossa minuutti merkitsee, on §datetime-local§ vain jos aikavyöhyke ei ole olennainen. Jos kaksi laboratoriota eri maissa kirjaavat saman hetken, paikallinen aika ilman vyöhykettä on eri hetki. Silloin et käytä datetime-localia ainoana tietona.

Kellonaika yksin on §time§, kuukausiraportti on §month§, viikkoharjoitus on §week§. Älä käytä text-kenttää ja toivo muotoa pp.kk.vvvv. Käyttäjät kirjoittavat pisteet, viivat ja eri järjestyksen. Kalenteri antaa yhden konemuodon.

Väri on §color§, kun tallennat teeman tai merkintävärin. Aseta value, jotta musta ei lähde vahingossa. Heksa on [[kolme kanavaa|color]].

Kuva kytkennästä on §file§ ja §accept="image/*"§. Lomake tarvitsee §enctype="multipart/form-data"§. Ilman sitä palvelin ei näe tiedostoa, vaikka kenttä olisi täynnä. Kerro nimikkeen vieressä suurin koko. [[Datakoko|datasize]] on se lasku, jolla päätät rajan.

Piilokenttä §bench§ on työpiste, jonka sivu jo valitsi. Se ei ole käyttäjän salasana eikä arvaus siitä, kuka on kirjautunut. Kirjautuminen ei elä hidden-kentässä.

## Mitä seniori kirjoittaa rajoihin

Jokaisella luvulla ja ajalla on min, max ja step, jos niillä on oikea merkitys mittauksessa. Raja, joka on vain "jotta kenttä näyttäisi tarkalta", estää laillisen arvon. 24 voltin pöytä ei tarvitse max-arvoa 1000. Se tarvitsee sen rajan, jonka laite oikeasti kestää. Kirjoita raja nimikkeen ohjetekstiin myös sanoina, koska kaikki selaimet eivät näytä min- ja max-arvoja ennen virhettä.`,
      en: `## type="number"

A **number** asks for a quantity. The browser may show steppers and, on a phone, a numeric keyboard. §min§ and §max§ are the edges of the allowed interval. §step§ is the increment. §step="0.1"§ allows tenths. The default step is often 1, so §12.4§ is rejected even though the type is number. If you measure voltage, write step. The unit does not belong in the value. Write *V* in the label. The submission is still the text §"12.4"§.

Do not use number for identifiers that contain leading zeros or letters. A student id, a postal code and a hex color are not quantities you calculate. [[Ohm's law|ohm]] uses voltage as a number. The form only carries it as text to that point.

## type="range"

A range is a number without free typing. §min§, §max§ and §step§ are mandatory in practice, even though the browser defaults to 0, 100 and 1. The user does not see the exact value unless you show it beside the control with an §output§ element. A slider fits gain or volume, not a meter reading that must be written down exactly.

## Time

The date types open a calendar or a clock. The shape the user sees depends on the operating system's language. The submission is a machine shape.

- §date§ is a day, submitted as §2026-01-15§.
- §time§ is a clock time without a day, submitted as §14:30§.
- §datetime-local§ is a day and a clock time without a time zone. Do not use it for an instant that must be unambiguous in the world. The zone is missing.
- §month§ is a year and a month.
- §week§ is a year and a week number.

§min§ and §max§ work here too. A lab slot must not be in the past if min is today. The browser checks that before sending. The server checks it again.

## type="color"

A color field gives a color as hex, for example §#1d4ed8§. The value is always seven characters: a hash and six hex digits. That matches an [[RGB color|color]]. The user does not type the color by hand, unless the browser also offers a text field. Set §value§, because the default is black and black is submitted even if the user never opened the picker.

## type="file"

A file field picks a file from the computer. The type alone is not enough. The form's §enctype§ must be §multipart/form-data§ and the method is usually §post§. A get request does not carry a file.

§accept§ narrows the picker. §image/*§ means images, §.pdf§ or an exact media type is stricter. Accept is a hint to the dialog. The user can still change the filter. The server checks the type and the size. [[Data size|datasize]] helps you decide whether a ten-megabyte picture is reasonable on a page.

§multiple§ allows several files from one field. Without it the second file replaces the first.

## type="hidden"

A hidden field has no visible box. It has a §name§ and a §value§, and it is submitted. It fits information the page already knows, such as the bench id §lab-2§. It does not fit a secret. The user can read the value from the page source, and they can change it before sending. A hidden field is not a password and not a permission.

## type="button", submit, reset and image

These type values are not answers. They are actions.

- §submit§ sends the form. A §button type="submit"§ is usually clearer.
- §reset§ restores the initial values. Use it rarely.
- §button§ does nothing to the form without a script.
- §image§ is a picture button that also sends the click coordinates. You rarely need it. An ordinary button is enough.

## Fields on one measurement row

One save in the lab can need almost every type, which is why they must not be mixed.

Voltage is §number§, min 0, max the limit of the equipment, step 0.1. The unit *V* sits in the label. Do not ask the user to type the unit after the value. [[Ohm's law|ohm]] needs a number, not the string "12 V".

Gain is §range§ when the exact decimal is not a value you record but a setting. Show the reading with an §output§ element, or the user is guessing the position.

A day is §date§ when the clock time does not belong. A slot where the minute matters is §datetime-local§ only if the time zone does not matter. If two labs in different countries record the same instant, a local time without a zone is a different instant. Then datetime-local is not enough on its own.

Clock time alone is §time§, a monthly report is §month§, a weekly exercise is §week§. Do not use a text field and hope for the shape dd.mm.yyyy. Users type dots, dashes and different orders. A calendar gives one machine shape.

Color is §color§ when you store a theme or a mark. Set value so black is not submitted by accident. Hex is [[three channels|color]].

A photo of the circuit is §file§ and §accept="image/*"§. The form needs §enctype="multipart/form-data"§. Without it the server does not see the file, even if the field looks full. Say the maximum size next to the label. [[Data size|datasize]] is the calculation you use to pick the limit.

The hidden field §bench§ is the bench the page already chose. It is not the user's password and not a guess about who is logged in. A login does not live in a hidden field.

## What a senior writes into the limits

Every number and time has min, max and step when those have a real meaning in the measurement. A limit that exists only "so the field looks strict" rejects a legal value. A 24 volt bench does not need a max of 1000. It needs the limit the equipment actually survives. Write the limit in words next to the label as well, because not every browser shows min and max before the error.`,
    },
    tags: ["number", "range", "date", "time", "color", "file", "hidden", "datetime-local"],
  },
  {
    id: "tarkistus",
    topic: "lomakkeet",
    title: { fi: "Tarkistus", en: "Validation" },
    blurb: {
      fi: "required, pattern, min ja max estävät lähetyksen selaimessa. Ne eivät korvaa palvelinta. output, progress ja meter näyttävät tilan.",
      en: "required, pattern, min and max block sending in the browser. They do not replace the server. output, progress and meter show status.",
    },
    points: [
      { fi: "Tyhjä ei-pakollinen kenttä läpäisee pattern-säännön.", en: "An empty optional field passes a pattern." },
      { fi: "novalidate sammuttaa selaimen tarkistuksen. Älä käytä sitä piilottaaksesi rikkinäisen lomakkeen.", en: "novalidate turns off the browser check. Do not use it to hide a broken form." },
    ],
    file: "validate.html",
    code: `<form>
  <label for="voltage">Jännite (V)</label>
  <input id="voltage" name="voltage" type="number" required min="0" max="24" step="0.1">
  <label for="code">Työpiste</label>
  <input id="code" name="code" type="text" required pattern="[A-Z]-\\d{2}" title="Muoto A-01">
  <button type="submit">Tallenna</button>
</form>`,
    output: `Pakollinen jännite 0–24 ja työpiste muodossa A-01`,
    theory: {
      fi: `## Selain tarkistaa ennen lähetystä

**Tarkistus** on selainta varten. Kun käyttäjä painaa lähetä, selain käy kentät läpi. Jos jokin sääntö pettää, lähetys ei lähde ja selain näyttää oman virheilmoituksensa. C++:ssa tarkistus olisi if-lause ennen laskua. HTML:ssa säännöt ovat attribuutteja, ja selain omistaa if-lauseen.

Tämä ei suojaa palvelinta. Pyynnön voi lähettää curlilla ilman yhtään attribuuttia. Kaikki, mikä on pakollista datalle, tarkistetaan uudelleen siellä minne data tallennetaan. Selaimen tarkistus vain estää selvän virheen heti, kun ihminen vielä näkee kentän.

## required

§required§ tarkoittaa, että kenttä ei saa olla tyhjä. Valintanapin ryhmässä jokin nappi on oltava valittu. Valintaruudulle required tarkoittaa, että juuri se ruutu on rastittava. Se on oikein käyttöehdoille ja väärin vapaaehtoiselle lisäkysymykselle.

Tyhjä ja välilyönti eivät ole sama asia joka tyypillä. Tekstikentässä pelkät välilyönnit voivat mennä läpi. Jos nimi ei saa olla välilyönti, tarvitset myöhemmin tiukemman säännön tai palvelimen tarkistuksen.

## pattern

§pattern§ on säännöllinen lauseke koko arvolle, ei osalle siitä. Selain käyttäytyy kuin lausekkeen ympärillä olisi rivin alku ja loppu. §[A-Z]-\\d{2}§ vaatii koko kentän olevan kirjain, viiva ja kaksi numeroa. HTML-attribuutissa kenoviiva kirjoitetaan kahdesti, koska attribuutti on tekstiä.

§title§ on ihmisen lause, jonka selain voi näyttää virheen vieressä: *Muoto A-01*. Älä jätä ainoaksi ohjeeksi itse lauseketta. Käyttäjä ei lue säännöllisiä lausekkeita.

Tyhjä ei-pakollinen kenttä ohittaa pattern-säännön. Jos haluat muodon vain kun kenttä on täytetty, jätä required pois. Jos haluat muodon aina, laita molemmat.

## min, max, step, minlength, maxlength

Numerolla ja ajalla min ja max ovat arvojen rajat, step on askel. Tekstillä minlength ja maxlength ovat merkkien rajat. Ne on helppo sekoittaa. §min="8"§ numerokentässä tarkoittaa pienintä lukua 8. §minlength="8"§ tekstikentässä tarkoittaa kahdeksaa merkkiä. Välineen nimelle min on väärä attribuutti.

Jos step ja käyttäjän luku eivät osu samaan hilaan, selain hylkää arvon vaikka se olisi minin ja maxin välissä. §step="0.1"§ ja arvo §1.25§ voi epäonnistua liukuluvun takia. Mittauksessa, jossa tarvitaan mielivaltainen desimaali, harkitse §step="any"§.

## Virheen näyttäminen

Selain piirtää oletusilmoituksen. Sen kieli on selaimen kieli, ei välttämättä sivun kieli. Oman tekstin voi myöhemmin asettaa JavaScriptillä metodilla §setCustomValidity§. Älä aloita siitä. Attribuutit riittävät kurssin lomakkeeseen.

CSS:n §:invalid§ ja §:valid§ maalaavat kentän. Älä maalaa kenttää punaiseksi heti sivun auetessa, kun käyttäjä ei ole vielä kirjoittanut mitään. Tyhjä required-kenttä on invalid alusta asti. Näytä väri vasta, kun kentässä on käyty. Sen voi tehdä myöhemmin valitsimella, joka vaatii fokuksen käyneen kentässä. Ennen sitä pidä selainen oma ilmoitus.

§novalidate§ lomakkeessa sammuttaa koko tarkistuksen. Se on työkalu, kun JavaScript hoitaa virheet itse. Se ei ole tapa saada rikkinäinen lomake lähtemään demossa. Jos käytät sitä, olet ottanut tarkistuksen omaksi vastuuksi.

## output, progress ja meter

Nämä eivät tarkista lomaketta. Ne näyttävät tuloksen.

- §output§ on laskennan tulos, jonka voi sitoa kenttiin §for§-attribuutilla. Se sopii liukusäätimen lukemalle.
- §progress§ on eteneminen, kun työ on kesken. §value§ ja §max§ kertovat, miten pitkällä ollaan.
- §meter§ on mittari tunnetulla asteikolla, esimerkiksi levyn täyttöaste. Sillä voi olla §low§, §high§ ja §optimum§. Se ei ole edistymispalkki.

Älä rakenna mittaria div-laatikoista, jos meter kertoo saman. Ja älä käytä progress-palkkia jännitteelle. Jännite ei "etene". Se on luku.

## Yksi tarkistuslista

Kirjoita säännöt samaan järjestykseen kuin kentät lomakkeessa, ja pidä lista lyhyenä.

Jännite: §required§, §min="0"§, §max="24"§, §step="0.1"§. Tyhjä ei lähde. Negatiivinen ei lähde. 24.05 voi kaatua askeleeseen. Jos mittari antaa mielivaltaisen desimaalin, §step="any"§ on rehellisempi kuin askel, joka hylkää oikean lukeman.

Työpiste: §required§ ja §pattern§. Lauseke vastaa koko arvoa. Näytä muoto nimikkeen vieressä ja §title§-attribuutissa, koska selaimen oma virke on usein "Täytä tämä kenttä oikein" ilman esimerkkiä. HTML-attribuutissa kenoviiva kirjoitetaan kahdesti: §\\d§ on attribuutin teksti, joka tarkoittaa numeroa.

Älä tarkista samaa asiaa kahdella ristiriitaisella säännöllä. §maxlength="2"§ ja pattern joka vaatii kolme merkkiä tekee kentästä mahdottoman. Kokeile itse täyttää lomake ennen kuin annat sen luokalle.

§:invalid§-väri heti sivun auetessa huutaa virhettä tyhjälle kentälle. Anna käyttäjän kirjoittaa ensin. Selainen oma kupla lähetyksen hetkellä riittää, kunnes opit näyttämään virheen tekstinä kentän alla. Oma teksti on parempi, koska sen kielen päätät sinä. Kuplan kielen päättää selain.

§output§ liukusäätimen vieressä ei ole tarkistus. Se on näkymä. §progress§ kertoo kopioinnin etenemisen. §meter§ kertoo, että arvo on asteikolla, esimerkiksi lämpö joka saa olla korkea mutta ei rajaton. Jännitemittaus ei ole progress. Se on number-kentän arvo ja myöhemmin laskun tulos.

§novalidate§ on kytkin, ei korjaus. Jos lisäät sen koska pattern on liian tiukka, löysennä pattern. Jos lisäät sen koska JavaScript näyttää virheet itse, silloin olet vastuussa jokaisesta säännöstä jonka attribuuutit olisivat hoitaneet, myös näppäimistöllä ja ilman skriptiä.

## Selaimen ilmoitus ei ole loki

Älä opeta käyttäjää ohittamaan sitä. Jos ilmoitus on väärin, korjaa sääntö. Jos ilmoitus on oikein mutta käsittämätön, kirjoita title ja nimikkeen viereen esimerkkimuoto.

Seniori pitää selaimen tarkistuksen ja palvelimen tarkistuksen samana listana. Jos max on HTML:ssä 24 ja palvelimessa 48, toinen niistä on bugi. Kirjoita rajat yhteen paikkaan mielessäsi ja kopioi ne molempiin, kunnes kurssi näyttää miten ne jaetaan.`,
      en: `## The browser checks before sending

**Validation** is for the browser. When the user presses send, the browser walks the fields. If a rule fails, the submission does not leave and the browser shows its own message. In C++ the check would be an if before the calculation. In HTML the rules are attributes, and the browser owns the if.

This does not protect the server. The request can be sent with curl and no attributes. Everything that matters for the data is checked again where the data is stored. The browser check only stops an obvious mistake while the person can still see the field.

## required

§required§ means the field must not be empty. In a radio group some button must be selected. On a checkbox, required means that particular box must be checked. That is right for terms of use and wrong for an optional extra question.

Empty and whitespace are not the same thing on every type. In a text field spaces alone may pass. If a name must not be a space, you need a stricter rule later, or a server check.

## pattern

§pattern§ is a regular expression for the whole value, not for part of it. The browser behaves as if the expression were anchored to the start and the end. §[A-Z]-\\d{2}§ requires the whole field to be a letter, a dash and two digits. In an HTML attribute you write the backslash twice, because the attribute is text.

§title§ is a human sentence the browser can show next to the error: *Shape A-01*. Do not leave the expression itself as the only instruction. Users do not read regular expressions.

An empty optional field skips the pattern. If you want the shape only when the field is filled, leave required off. If you always want the shape, set both.

## min, max, step, minlength, maxlength

On a number and a time, min and max are value bounds and step is the increment. On text, minlength and maxlength are character bounds. They are easy to mix. §min="8"§ on a number means the smallest quantity is 8. §minlength="8"§ on text means eight characters. min is the wrong attribute for a tool name.

If step and the user's number do not land on the same grid, the browser rejects the value even when it sits between min and max. §step="0.1"§ and the value §1.25§ can fail because of floating point. For a measurement that needs an arbitrary decimal, consider §step="any"§.

## Showing the error

The browser draws the default message. Its language is the browser's language, not necessarily the page's language. Your own text can later be set from JavaScript with §setCustomValidity§. Do not start there. Attributes are enough for a course form.

The CSS selectors §:invalid§ and §:valid§ paint the field. Do not paint a field red the moment the page opens, before the user has typed. An empty required field is invalid from the start. Show the color only after the field has been visited. That can be done later with a selector that requires the field to have been focused. Until then, keep the browser's own message.

§novalidate§ on the form turns the whole check off. It is a tool when JavaScript handles errors itself. It is not a way to make a broken form submit in a demo. If you use it, you have taken the check as your own job.

## output, progress and meter

These do not validate the form. They show a result.

- §output§ is a calculated result you can tie to fields with the §for§ attribute. It fits the reading of a slider.
- §progress§ is progress while work is unfinished. §value§ and §max§ say how far along it is.
- §meter§ is a gauge on a known scale, for example how full a disk is. It may have §low§, §high§ and §optimum§. It is not a progress bar.

Do not build a gauge from divs if meter says the same thing. And do not use a progress bar for voltage. Voltage does not "advance". It is a number.

## One checklist

Write the rules in the same order as the fields, and keep the list short.

Voltage: §required§, §min="0"§, §max="24"§, §step="0.1"§. Empty does not send. Negative does not send. 24.05 may fail the step. If the meter gives an arbitrary decimal, §step="any"§ is more honest than a step that rejects a real reading.

Bench code: §required§ and a §pattern§. The expression matches the whole value. Show the shape next to the label and in the §title§ attribute, because the browser's own sentence is often "Please match the requested format" with no example. In an HTML attribute a backslash is written twice: §\\d§ is the attribute text that means a digit.

Do not check the same fact with two rules that disagree. §maxlength="2"§ and a pattern that requires three characters makes the field impossible. Fill the form yourself before you hand it to the class.

An §:invalid§ color the moment the page opens shouts an error at an empty field. Let the user type first. The browser's own bubble at send time is enough until you learn to show the error as text under the field. Your own text is better, because you choose its language. The browser chooses the bubble's language.

§output§ next to a slider is not validation. It is a view. §progress§ describes a copy still running. §meter§ says a value sits on a scale, for example a temperature that may be high but not unlimited. A voltage reading is not progress. It is the value of a number field and later the result of a calculation.

§novalidate§ is a switch, not a fix. If you add it because the pattern is too tight, loosen the pattern. If you add it because JavaScript shows the errors itself, then you are responsible for every rule the attributes would have handled, including from the keyboard and with the script turned off.

## The browser message is not a log

Do not teach the user to click past it. If the message is wrong, fix the rule. If the message is right but incomprehensible, write a title and an example shape next to the label.

A senior keeps the browser check and the server check as one list. If max is 24 in the HTML and 48 on the server, one of them is a bug. Hold the limits in one place in your head and copy them to both, until the course shows you how to share them.`,
    },
    tags: ["required", "pattern", "min", "max", "step", "output", "progress", "meter", "novalidate"],
  },
  {
    id: "saavutettavuus",
    topic: "senior",
    title: { fi: "Saavutettava sivu", en: "An accessible page" },
    blurb: {
      fi: "Sivu, joka toimii näppäimistöllä ja ruudunlukijalla, on sama sivu jota on helpompi ylläpitää. Kieli, otsikot, nimikkeet ja kontrasti ovat perusta.",
      en: "A page that works with a keyboard and a screen reader is the same page that is easier to maintain. Language, headings, labels and contrast are the base.",
    },
    points: [
      { fi: "Älä poista ääriviivaa ilman että korvaat sen näkyvällä fokuksella.", en: "Do not remove the outline unless you replace it with a visible focus." },
      { fi: "Yksi h1, otsikot järjestyksessä, jokaisella kentällä nimike.", en: "One h1, headings in order, a label on every field." },
    ],
    file: "a11y.html",
    code: `<a href="#sisalto">Siirry sisältöön</a>
<main id="sisalto">
  <h1>Mittaus</h1>
  <form>
    <label for="voltage">Jännite (V)</label>
    <input id="voltage" name="voltage" type="number" required>
    <button type="submit">Tallenna</button>
  </form>
</main>`,
    output: `Siirry sisältöön, sitten otsikko ja lomake`,
    theory: {
      fi: `## Kenelle sivu on

**Saavutettavuus** tarkoittaa, että sivun voi käyttää ilman että aistit, kädet ja selain ovat täsmälleen sinun koneesi kaltaiset. Osa luokasta käyttää näppäimistöä hiiren sijaan. Osa kuulee sivun ruudunlukijalla. Osa suurentaa tekstin. Kurssityö, joka toimii vain sinun hiirelläsi ja sinun fonttikoolla, on keskeneräinen.

Tämä ei ole erillinen kerros lopussa. Se on sama HTML, jonka jo kirjoitit: otsikot, nimikkeet, painikkeet ja kieli. Seniori ei lisää saavutettavuutta kirjastolla. Hän lopettaa rikkomasta sitä.

## Kieli ja otsikot

§lang§ html-elementissä, esimerkiksi §lang="fi"§, kertoo ruudunlukijalle ääntämyksen. Väärä kieli kuulostaa siltä, että suomea luetaan englannin säännöillä. Jos kappale vaihtaa kieltä, sille elementille saa oman lang-arvon.

Otsikot ovat sivun sisällysluettelo. §h1§ on aihe, §h2§ osat, §h3§ niiden kohdat. Älä hyppää h1:stä h4:ään koska h4 sattuu näyttämään oikean kokoiselta. Koko on CSS:n asia. Järjestys on HTML:n asia. Yksi h1 sivua kohti riittää kurssilla.

Alueet §header§, §nav§, §main§ ja §footer§ antavat ruudunlukijalle maamerkit. §main§ kerran. Linkki sivun alussa, joka osoittaa main-elementin id-arvoon, on *siirry sisältöön*. Näppäimistön käyttäjä ohittaa sillä kymmenen navigointilinkkiä.

## Lomake ja kuva

Jokaisella kentällä on nimike, joka on liitetty §for§ ja §id§ -parilla tai kääritty labelin sisään. Placeholder ei riitä. Virheilmoitus, joka on vain selainen pieni työkaluvihje, ei aina jää näkyviin. Tärkeä ohje on tekstiä nimikkeen lähellä.

Kuvan §alt§ kertoo saman tiedon kuin kuva, lyhyesti. Kytkentäkaavion alt ei ole "kuva". Se on *sarjaankytketty vastus ja ledi*. Koristekuvalle alt on tyhjä §alt=""§, jotta ruudunlukija ohittaa sen. Tyhjä ja puuttuva alt ovat eri asiat. Puuttuva alt saa jotkin lukijat lukemaan tiedoston nimen.

Painike on §button§ tai linkki on §a href§. Div, jolla on klikkaus, ei ole kumpaakaan. Näppäimistö ei pääse siihen ilman ylimääräistä koodia, ja silloinkin rooli pitää kertoa erikseen.

## Näkyvä fokus ja kontrasti

Selain piirtää ääriviivan siihen kenttään tai linkkiin, joka on valittuna näppäimistöltä. CSS joka asettaa §outline: none§ poistaa tämän kartan. Käyttäjä ei näe, missä hän on. Jos vaihdat ääriviivan omaan tyyliin, tyylin pitää näkyä sekä vaalealla että tummalla pohjalla.

Tekstin ja taustan kontrasti ratkaisee, lukeeko tekstiä muukin kuin tekijä täydellä näytöllä. [[Värimuunnin|color]] auttaa vertaamaan kahta väriä. Pieni harmaa huomautus vaalealla harmaalla on tavallinen tapa epäonnistua. Älä kuljeta merkitystä pelkällä värillä. Punainen reunus ilman tekstivirhettä on näkymätön värisokealle käyttäjälle.

## Tarkistus ilman hiirtä

Avaa sivu ja siirrä hiiri syrjään. Sarkain vie ensimmäiseen linkkiin. *Siirry sisältöön* vie §main§-alueeseen, jos linkin href on saman elementin id. Ilman tätä linkkiä käyttäjä sarkaintaa koko navigaation joka kerralla.

Seuraava sarkain otsikon yli on oikein: otsikko ei ole kenttä. Seuraava pysähdys on jännitekenttä. Ruudunlukija sanoo nimikkeen, koska for ja id täsmäävät. Jos ne eivät täsmää, kuulet "muokkauskenttä" ilman aihetta. Kirjoita luku. Enter lähettää, jos fokus on lomakkeessa ja painike on submit. Väli lyö valintaruudun, ei divin klikkausta.

Jos ääriviiva on poistettu CSS:llä, et näe pysähdystä. Palauta se ennen kuin harkitset sivua valmiiksi. Kontrasti tarkistetaan kahdella värillä, ei fiiliksellä. [[Värimuunnin|color]] kertoo kanavat. Pieni teksti tarvitsee selvemmän eron kuin iso otsikko.

Kuva ilman alt-tekstiä ja kuva tyhjällä alt-tekstillä ovat eri päätöksiä. Kytkentä, jota ilman ohjetta ei ymmärrä, tarvitsee lauseen. Taustakuvio ei tarvitse. Puuttuva alt ei ole tyhjä alt.

§lang="fi"§ kuuluu html-elementtiin heti, ei vasta kun joku valittaa ääntämyksestä. Sekakielinen sivu merkitsee poikkeavan kappaleen omalla lang-arvollaan. Ruudunlukija ei arvaa kieltä luotettavasti vieraan sanan keskeltä.

## Mitä seniori ei tee

Hän ei piilota sisältöä §display: none§ -säännöllä ja odota, että ruudunlukija silti lukee sen. Display none poistaa elementin myös apuvälineiltä. Hän ei laita koko sivua yhteen tab-indeksien sotkuun. §tabindex="0"§ lisää elementin tab-järjestykseen vain, kun elementti oikeasti toimii kontrollina. Positiivinen tabindex repii järjestyksen.

Hän testaa sivun ilman hiirtä: tab, enter, välilyönti, escape. Jos lomaketta ei saa lähetettyä näin, sivu ei ole valmis. Automaattinen tarkistin löytää puuttuvan alt-tekstin. Se ei löydä otsikkoa, joka on väärässä järjestyksessä mutta teknisesti olemassa. Sen näkee itse, kun lukee sivun otsikot peräkkäin ilman muuta tekstiä.

>> Saavutettava sivu ei ole rumempi sivu. Se on sivu, jonka rakenne on jo kunnossa ennen ulkoasua. CSS saa muuttaa mitat. Sen ei pidä olla ainoa tapa ymmärtää, mikä on otsikko ja mikä on painike.`,
      en: `## Who the page is for

**Accessibility** means the page can be used when senses, hands and the browser are not exactly like your machine. Someone in the class uses a keyboard instead of a mouse. Someone hears the page through a screen reader. Someone enlarges the text. Course work that works only with your mouse and your font size is unfinished.

This is not a separate layer at the end. It is the same HTML you already wrote: headings, labels, buttons and language. A senior does not add accessibility with a library. They stop breaking it.

## Language and headings

§lang§ on the html element, for example §lang="fi"§, tells a screen reader the pronunciation. The wrong language sounds like Finnish read with English rules. If a paragraph switches language, that element may have its own lang.

Headings are the table of contents. §h1§ is the subject, §h2§ the parts, §h3§ the points inside them. Do not jump from h1 to h4 because h4 happens to look the right size. Size is CSS. Order is HTML. One h1 per page is enough on this course.

The regions §header§, §nav§, §main§ and §footer§ give a screen reader landmarks. §main§ once. A link at the start of the page that points at the main element's id is *skip to content*. A keyboard user skips ten navigation links with it.

## Form and image

Every field has a label, connected with §for§ and §id§ or wrapped inside the label. A placeholder is not enough. An error that is only the browser's small tooltip does not always stay visible. An important instruction is text near the label.

An image's §alt§ tells the same information as the picture, briefly. The alt of a circuit diagram is not "image". It is *a resistor and an LED in series*. For a decorative image alt is empty §alt=""§, so a screen reader skips it. Empty and missing alt are different. A missing alt makes some readers speak the file name.

A button is a §button§ and a link is an §a href§. A div with a click is neither. The keyboard cannot reach it without extra code, and even then the role has to be stated separately.

## Visible focus and contrast

The browser draws an outline on the field or link selected from the keyboard. CSS that sets §outline: none§ removes this map. The user cannot see where they are. If you replace the outline with your own style, the style has to be visible on both a light and a dark background.

Contrast between text and background decides whether anyone but the author on a full screen can read the text. A [[color converter|color]] helps you compare two colors. Small gray note on light gray is the usual way to fail. Do not carry meaning by color alone. A red border without a text error is invisible to a color-blind user.

## A check without a mouse

Open the page and move the mouse away. Tab lands on the first link. *Skip to content* moves into §main§ when the link's href is that element's id. Without this link the user tabs through the whole navigation every time.

The next tab skips the heading, which is correct: a heading is not a field. The next stop is the voltage field. A screen reader speaks the label, because for and id match. If they do not, you hear "edit field" with no subject. Type a number. Enter submits when focus is in the form and the button is submit. Space toggles a checkbox. It does not click a div.

If CSS removed the outline, you cannot see the stop. Put it back before you call the page done. Contrast is checked with two colors, not with a feeling. A [[color converter|color]] shows the channels. Small text needs a clearer difference than a large heading.

An image with no alt and an image with an empty alt are different decisions. A circuit the instructions cannot do without needs a sentence. A background pattern does not. A missing alt is not an empty alt.

§lang="fi"§ belongs on the html element immediately, not after someone complains about pronunciation. A mixed-language page marks the odd paragraph with its own lang. A screen reader does not reliably guess the language of one foreign word in the middle of a sentence.

## What a senior does not do

They do not hide content with §display: none§ and expect a screen reader to speak it anyway. Display none removes the element from assistive tools as well. They do not put the whole page into a mess of tab indexes. §tabindex="0"§ adds an element to the tab order only when the element really is a control. A positive tabindex rips the order apart.

They test the page without a mouse: tab, enter, space, escape. If the form cannot be sent that way, the page is not done. An automatic checker finds a missing alt. It does not find a heading that is in the wrong order but technically present. You see that yourself when you read the headings in a row with no other text.

>> An accessible page is not an uglier page. It is a page whose structure is already sound before the visual design. CSS may change sizes. It must not be the only way to tell a heading from a button.`,
    },
    tags: ["accessibility", "a11y", "alt", "label", "lang", "focus", "saavutettavuus"],
  },
];

