const SITE_URL = "https://acsrinterlogistics.ro";
const PHONE_NUMBERS = [
  { display: "0740 908 629", href: "+40740908629" },
  { display: "0774 247 709", href: "+40774247709" }
];

const serviceItems = [
  {
    id: "rutier",
    num: "01",
    name: "Transport rutier",
    image: "/assets/hero-truck.png",
    alt: "Camion pentru transport rutier de marfă în Europa",
    text: "Transport intern și internațional cu camion complet sau în regim de grupaj.",
    detail: "Camion complet · Grupaj · Express"
  },
  {
    id: "maritim",
    num: "02",
    name: "Transport maritim",
    image: "/assets/sea-cargo.png",
    alt: "Navă cargo încărcată cu containere pentru transport maritim",
    text: "O opțiune pentru volume mari și expediții între continente.",
    detail: "FCL · LCL · Door-to-door"
  },
  {
    id: "aerian",
    num: "03",
    name: "Transport aerian",
    image: "/assets/air-cargo.png",
    alt: "Avion cargo pregătit pentru transportul mărfurilor",
    text: "Soluții pentru expedieri unde timpul de tranzit este important.",
    detail: "Airport-to-airport · Charter"
  }
];

const additionalEuropeanCountries = [
  { slug: "albania", name: "Albania", cities: "Tirana, Durrës, Vlorë și Shkodër", intro: "Pentru transport de marfă România–Albania, analizăm ruta în funcție de localitățile exacte, încărcătură și termen.", focus: "Precizează dacă punctul de livrare este în interiorul țării sau într-o zonă de coastă și include codul poștal, dacă îl ai." },
  { slug: "andorra", name: "Andorra", cities: "Andorra la Vella, Escaldes-Engordany, Encamp și La Massana", intro: "Expedițiile România–Andorra se evaluează după adresa exactă, volumul mărfii și condițiile de acces la destinație.", focus: "Include adresa completă și dimensiunile mărfii; relieful și accesul la punctul de livrare pot influența planificarea." },
  { slug: "armenia", name: "Armenia", cities: "Erevan, Gyumri, Vanadzor și Hrazdan", intro: "Pentru transport România–Armenia, ruta și combinația de servicii se stabilesc după origine, destinație și tipul mărfii.", focus: "Menționează localitatea exactă și dacă ai nevoie de transport până la adresă sau până la un terminal." },
  { slug: "azerbaidjan", name: "Azerbaidjan", cities: "Baku, Ganja, Sumqayit și Lankaran", intro: "O solicitare România–Azerbaidjan se analizează după punctele de plecare și livrare, volum și calendarul expedierii.", focus: "Indică adresa sau terminalul de destinație și include orice cerință cunoscută de manipulare ori documentare." },
  { slug: "belarus", name: "Belarus", cities: "Minsk, Brest, Gomel și Grodno", intro: "Pentru o expediție România–Belarus verificăm mai întâi disponibilitatea rutei și condițiile aplicabile transportului.", focus: "Trimite descrierea mărfii, punctele exacte și documentele disponibile; condițiile se confirmă înainte de ofertare." },
  { slug: "bosnia-si-hertegovina", name: "Bosnia și Herțegovina", cities: "Sarajevo, Banja Luka, Mostar și Tuzla", intro: "Transportul România–Bosnia și Herțegovina se planifică după destinația exactă și detaliile încărcăturii.", focus: "Precizează orașul, adresa și programul de recepție pentru a putea evalua accesul și intervalul de livrare." },
  { slug: "croatia", name: "Croația", cities: "Zagreb, Rijeka, Split și Osijek", intro: "Pentru marfă către Croația, analizăm ruta și modalitatea potrivită în funcție de destinație, volum și termen.", focus: "Dacă livrarea este pe coastă sau pe o insulă, precizează punctul final și eventualele segmente suplimentare." },
  { slug: "cipru", name: "Cipru", cities: "Nicosia, Limassol, Larnaca și Paphos", intro: "Expedițiile România–Cipru pot necesita transport maritim sau aerian, alături de segmente rutiere la capetele rutei.", focus: "Menționează dacă destinația este în Nicosia, într-un port sau într-un aeroport și dacă este necesară livrare la adresă." },
  { slug: "cehia", name: "Cehia", cities: "Praga, Brno, Ostrava și Plzeň", intro: "Pentru transport România–Cehia, oferta se construiește pornind de la localități, greutate, dimensiuni și data disponibilității mărfii.", focus: "Include codurile poștale și programul de încărcare și descărcare, mai ales dacă sunt mai multe puncte." },
  { slug: "danemarca", name: "Danemarca", cities: "Copenhaga, Aarhus, Odense și Aalborg", intro: "Solicitările România–Danemarca sunt analizate în funcție de destinație, tipul mărfii și termenul dorit.", focus: "Precizează dacă livrarea este pe continent sau pe o insulă și trimite adresa completă pentru planificarea accesului." },
  { slug: "estonia", name: "Estonia", cities: "Tallinn, Tartu, Narva și Pärnu", intro: "Pentru marfă către Estonia, verificăm ruta și opțiunile de transport după punctele exacte și calendarul expedierii.", focus: "Indică dacă marfa ajunge la un depozit, terminal sau adresă comercială și include programul de recepție." },
  { slug: "finlanda", name: "Finlanda", cities: "Helsinki, Tampere, Turku și Oulu", intro: "Transportul România–Finlanda se evaluează după regiunea de destinație, volumul mărfii și termenul solicitat.", focus: "Include codul poștal și dacă destinația este pe continent sau într-o zonă care necesită o conexiune suplimentară." },
  { slug: "georgia", name: "Georgia", cities: "Tbilisi, Batumi, Kutaisi și Poti", intro: "O expediție România–Georgia poate necesita o combinație de transport rutier și multimodal, stabilită după locațiile exacte.", focus: "Precizează orașul sau terminalul, dimensiunile mărfii și dacă este necesară preluarea ori livrarea la adresă." },
  { slug: "islanda", name: "Islanda", cities: "Reykjavík, Akureyri, Keflavík și Hafnarfjörður", intro: "Pentru marfă între România și Islanda, analizăm transportul maritim sau aerian și serviciile necesare până la destinația finală.", focus: "Trimite adresa, volumul și termenul dorit; menționează dacă expediția trebuie preluată sau livrată la un terminal." },
  { slug: "irlanda", name: "Irlanda", cities: "Dublin, Cork, Galway și Limerick", intro: "Transportul România–Irlanda se planifică după destinație, tipul încărcăturii și soluția de transport disponibilă.", focus: "Precizează dacă livrarea se face în Irlanda continentală sau în Irlanda de Nord și indică adresa completă." },
  { slug: "kazahstan", name: "Kazahstan", cities: "Astana, Almaty, Aktau și Atyrau", intro: "Pentru o expediție România–Kazahstan, modalitatea se alege după distanță, volum, termen și punctul final de livrare.", focus: "Menționează orașul și terminalul, dacă este stabilit; distanțele interne pot afecta segmentul de după sosirea mărfii." },
  { slug: "kosovo", name: "Kosovo", cities: "Pristina, Prizren, Peja și Ferizaj", intro: "Solicitările România–Kosovo se evaluează după punctele exacte, tipul mărfii și condițiile necesare rutei.", focus: "Include localitatea, adresele și descrierea mărfii; documentele și disponibilitatea se confirmă înainte de ofertare." },
  { slug: "letonia", name: "Letonia", cities: "Riga, Daugavpils, Liepāja și Jelgava", intro: "Pentru transport de marfă România–Letonia, ruta se analizează în funcție de localități, greutate și data pregătirii încărcăturii.", focus: "Precizează dacă adresa este în Riga sau în altă regiune și include codul poștal și programul de recepție." },
  { slug: "liechtenstein", name: "Liechtenstein", cities: "Vaduz, Schaan, Balzers și Triesen", intro: "Expedițiile România–Liechtenstein se planifică pornind de la adresa exactă și de la caracteristicile mărfii.", focus: "Trimite adresa de livrare și detaliile privind descărcarea; pentru o ofertă, localitatea singură poate să nu fie suficientă." },
  { slug: "lituania", name: "Lituania", cities: "Vilnius, Kaunas, Klaipėda și Šiauliai", intro: "Pentru marfă către Lituania, analizăm opțiunile în funcție de destinație, volum și intervalul de livrare.", focus: "Menționează dacă destinația este un depozit, o adresă comercială sau un terminal și dacă există mai multe opriri." },
  { slug: "luxemburg", name: "Luxemburg", cities: "Luxemburg, Esch-sur-Alzette, Differdange și Dudelange", intro: "Transportul România–Luxemburg se evaluează după ruta exactă, tipul mărfii și programul punctului de descărcare.", focus: "Adaugă codul poștal și eventualele cerințe de acces pentru vehicul la adresa de livrare." },
  { slug: "malta", name: "Malta", cities: "Valletta, Birkirkara, Sliema și Marsaxlokk", intro: "Pentru marfă către Malta, verificăm soluțiile maritime sau aeriene și legătura până la destinația finală.", focus: "Precizează dacă este necesară livrare la adresă sau la terminal și trimite dimensiunile și greutatea încărcăturii." },
  { slug: "moldova", name: "Republica Moldova", cities: "Chișinău, Bălți, Orhei și Cahul", intro: "O solicitare România–Republica Moldova se analizează după punctele exacte, tipul mărfii și calendarul transportului.", focus: "Include localitățile, codurile poștale și orice informații disponibile despre documentele mărfii." },
  { slug: "monaco", name: "Monaco", cities: "Monaco-Ville, Monte Carlo, La Condamine și Fontvieille", intro: "Pentru transport România–Monaco, planificarea depinde de adresa exactă, volumul încărcăturii și accesul la livrare.", focus: "Menționează condițiile de acces, programul recepției și dacă descărcarea se face într-un spațiu cu restricții." },
  { slug: "muntenegru", name: "Muntenegru", cities: "Podgorica, Bar, Budva și Nikšić", intro: "Transportul de marfă România–Muntenegru se analizează după destinația finală și caracteristicile expediției.", focus: "Precizează dacă punctul de livrare este în interiorul țării sau în zona de coastă și include adresa completă." },
  { slug: "macedonia-de-nord", name: "Macedonia de Nord", cities: "Skopje, Bitola, Kumanovo și Ohrid", intro: "Pentru marfă între România și Macedonia de Nord, ruta se stabilește după localități, volum și termenul dorit.", focus: "Trimite codurile poștale și detaliile încărcăturii; programul de recepție ajută la evaluarea livrării." },
  { slug: "norvegia", name: "Norvegia", cities: "Oslo, Bergen, Trondheim și Stavanger", intro: "Expedițiile România–Norvegia se planifică în funcție de regiune, volum și condițiile punctului de livrare.", focus: "Include adresa și codul poștal, plus informațiile pe care le ai despre documentele și manipularea mărfii." },
  { slug: "portugalia", name: "Portugalia", cities: "Lisabona, Porto, Faro și Braga", intro: "Pentru transport România–Portugalia, oferta depinde de punctele exacte, încărcătură și flexibilitatea termenului.", focus: "Menționează dacă destinația este pe continent sau într-o regiune insulară și indică adresa ori terminalul." },
  { slug: "romania", name: "România", domestic: true, cities: "București, Cluj-Napoca, Timișoara și Constanța", intro: "Pentru transport intern de marfă în România, analizăm traseul, tipul încărcăturii și termenul de livrare.", focus: "Trimite localitățile de încărcare și descărcare, greutatea și dimensiunile mărfii și data disponibilității." },
  { slug: "rusia", name: "Rusia", cities: "Moscova, Sankt Petersburg, Kazan și Novosibirsk", intro: "Pentru solicitările România–Rusia verificăm disponibilitatea transportului și condițiile aplicabile înainte de a analiza o ofertă.", focus: "Trimite descrierea mărfii, localitățile și documentele disponibile; ruta și posibilitatea de transport trebuie confirmate individual." },
  { slug: "san-marino", name: "San Marino", cities: "San Marino, Serravalle, Borgo Maggiore și Domagnano", intro: "Transportul România–San Marino se planifică după adresa exactă și după dimensiunile și greutatea expediției.", focus: "Include codul poștal și condițiile de acces și descărcare de la destinație." },
  { slug: "serbia", name: "Serbia", cities: "Belgrad, Novi Sad, Niš și Kragujevac", intro: "Pentru marfă către Serbia, analizăm ruta, volumul și detaliile necesare la încărcare și livrare.", focus: "Precizează adresele și informațiile disponibile despre documentele mărfii, pentru evaluarea rutei." },
  { slug: "slovacia", name: "Slovacia", cities: "Bratislava, Košice, Žilina și Nitra", intro: "Transportul România–Slovacia se evaluează după localitățile exacte, tipul mărfii și data solicitată.", focus: "Adaugă codul poștal, programul de recepție și dacă ai nevoie de camion dedicat sau grupaj." },
  { slug: "slovenia", name: "Slovenia", cities: "Ljubljana, Maribor, Koper și Celje", intro: "Pentru expediții România–Slovenia, modalitatea potrivită se stabilește în funcție de punctele rutei și caracteristicile mărfii.", focus: "Dacă destinația este într-o zonă de coastă sau la un terminal, menționează acest lucru în cerere." },
  { slug: "suedia", name: "Suedia", cities: "Stockholm, Göteborg, Malmö și Uppsala", intro: "Solicitările România–Suedia se analizează în funcție de regiunea de livrare, volum și termenul de transport.", focus: "Include orașul, codul poștal și dacă destinația este pe continent sau într-o zonă care necesită o legătură suplimentară." },
  { slug: "elvetia", name: "Elveția", cities: "Zurich, Geneva, Basel și Berna", intro: "Pentru transport de marfă România–Elveția, verificăm ruta, destinația și informațiile necesare pentru expediție.", focus: "Trimite adresa completă și detaliile disponibile despre marfă și documente, pentru verificarea condițiilor înainte de ofertare." },
  { slug: "turcia", name: "Turcia", cities: "Istanbul, Ankara, Izmir și Bursa", intro: "Pentru transport de marfă România–Turcia, analizăm varianta potrivită în funcție de oraș, marfă și documentele necesare rutei.", focus: "Indică punctele exacte de încărcare și livrare și dacă este nevoie de o soluție rutieră sau multimodală." },
  { slug: "ucraina", name: "Ucraina", cities: "Kyiv, Liov, Odesa și Dnipro", intro: "Pentru solicitările România–Ucraina verificăm mai întâi disponibilitatea rutei și condițiile de transport pentru destinația indicată.", focus: "Trimite localitățile exacte, tipul mărfii și documentele disponibile; posibilitatea expedierii se confirmă individual." },
  { slug: "vatican", name: "Vatican", cities: "Cetatea Vaticanului și punctele de livrare convenite în zona Romei", intro: "Transportul de marfă către Vatican se evaluează după adresa exactă, accesul la livrare și cerințele de manipulare.", focus: "Precizează punctul de livrare și intervalul disponibil; accesul și descărcarea trebuie stabilite în detaliu." }
];

const countryGroups = [
  {
    slug: "europa",
    name: "Europa",
    note: "Rute rutiere și soluții multimodale între România și țări europene, inclusiv unele destinații transcontinentale și din zona Caucazului.",
    countries: [
      { slug: "belgia", name: "Belgia", cities: "Bruxelles, Anvers, Gent și Liège", intro: "Pentru expediții între România și Belgia, ruta și modalitatea de transport se stabilesc după localitățile exacte, marfă și termenul dorit.", focus: "Menționează dacă încărcarea sau livrarea este în zona Bruxelles–Anvers, în Flandra ori în apropiere de Liège." },
      { slug: "germania", name: "Germania", cities: "Berlin, Hamburg, Frankfurt, München și Stuttgart", intro: "Transportul de marfă România–Germania poate fi planificat în funcție de regiune, volumul încărcăturii și fereastra de livrare.", focus: "Pentru o ofertă clară, precizează codul poștal sau localitatea din Germania, nu doar landul." },
      { slug: "olanda", name: "Țările de Jos", cities: "Rotterdam, Amsterdam, Eindhoven și Utrecht", intro: "Pentru marfă către Țările de Jos, analizăm ruta în funcție de punctele de încărcare și descărcare și de tipul expedierii.", focus: "Adaugă în cerere dacă destinația este un depozit, un terminal sau o adresă comercială." },
      { slug: "franta", name: "Franța", cities: "Paris, Lyon, Lille, Marseille și Toulouse", intro: "O ofertă pentru ruta România–Franța pornește de la localitățile exacte și de la detaliile mărfii, pentru a putea compara variantele de transport.", focus: "Menționează regiunea de livrare; distanțele și condițiile de acces pot schimba planificarea cursei." },
      { slug: "italia", name: "Italia", cities: "Milano, Torino, Bologna, Roma și Verona", intro: "Pentru transport de marfă România–Italia, planificarea ține cont de oraș, volum, tipul mărfii și data la care aceasta este pregătită.", focus: "Dacă livrarea este într-o zonă cu acces restricționat, precizează adresa și condițiile de descărcare." },
      { slug: "spania", name: "Spania", cities: "Madrid, Barcelona, Valencia, Zaragoza și Sevilla", intro: "Solicitările România–Spania sunt analizate după punctele de încărcare și livrare, cantitatea de marfă și termenul estimat.", focus: "Pentru curse lungi, ajută să indici dacă data de livrare este fixă sau flexibilă." },
      { slug: "austria", name: "Austria", cities: "Viena, Linz, Graz, Salzburg și Innsbruck", intro: "Transportul către Austria se poate organiza după detaliile expediției și localitatea de destinație.", focus: "Include programul de recepție și orice cerință de acces pentru camion la adresa de livrare." },
      { slug: "polonia", name: "Polonia", cities: "Varșovia, Poznań, Wrocław, Cracovia și Gdańsk", intro: "Pentru marfă între România și Polonia, cererea de ofertă trebuie să includă orașele, greutatea, dimensiunile și data disponibilității.", focus: "Precizează dacă marfa este paletizată, dacă se poate stivui și dacă este necesar un camion dedicat." },
      { slug: "ungaria", name: "Ungaria", cities: "Budapesta, Győr, Debrecen și Szeged", intro: "Pe ruta România–Ungaria putem analiza opțiuni pentru încărcături complete sau parțiale, în funcție de expediția solicitată.", focus: "Oferă localitățile și intervalul de încărcare pentru a putea evalua traseul potrivit." },
      { slug: "bulgaria", name: "Bulgaria", cities: "Sofia, Plovdiv, Varna și Burgas", intro: "Pentru transport de marfă România–Bulgaria, disponibilitatea se confirmă după verificarea traseului și a cerințelor de livrare.", focus: "Adaugă localitatea, punctul de trecere preferat dacă este relevant și tipul de marfă." },
      { slug: "regatul-unit", name: "Regatul Unit", cities: "Londra, Manchester, Birmingham, Liverpool și Glasgow", intro: "Expedițiile România–Regatul Unit necesită planificarea traseului și verificarea documentelor aplicabile transportului.", focus: "Trimite adresele complete și descrierea mărfii; formalitățile și ruta se confirmă înainte de ofertare." },
      { slug: "grecia", name: "Grecia", cities: "Atena, Salonic, Patras și Larisa", intro: "Transportul către Grecia se evaluează după destinație, tipul încărcăturii și intervalul de livrare solicitat.", focus: "Menționează dacă destinația este pe continent sau pe o insulă, pentru a include segmentul potrivit în planificare." },
      ...additionalEuropeanCountries
    ]
  },
  {
    slug: "asia",
    name: "Asia",
    note: "Pentru distanțe intercontinentale analizăm transportul maritim, aerian și segmentele rutiere necesare.",
    countries: [
      { slug: "china", name: "China", cities: "Shanghai, Shenzhen, Beijing, Ningbo și Guangzhou", intro: "Expedițiile România–China pot necesita o combinație de transport maritim sau aerian și transport local la capetele rutei.", focus: "Pentru ofertă, precizează dacă marfa pleacă de la furnizor, dintr-un port sau dintr-un aeroport și ce termen urmărești." },
      { slug: "emiratele-arabe-unite", name: "Emiratele Arabe Unite", cities: "Dubai, Abu Dhabi, Sharjah și Jebel Ali", intro: "Pentru marfă între România și Emiratele Arabe Unite, modalitatea de transport se alege după volum, urgență și punctele de preluare și livrare.", focus: "Menționează dacă ai nevoie de preluare de la depozit sau terminal și dacă livrarea trebuie făcută door-to-door." },
      { slug: "india", name: "India", cities: "Mumbai, Delhi, Chennai și Bengaluru", intro: "O solicitare România–India se planifică după originea mărfii, destinație, volum și termenul solicitat.", focus: "Indică portul sau aeroportul, dacă este deja stabilit, precum și cerințele de ambalare și manipulare." },
      { slug: "japonia", name: "Japonia", cities: "Tokyo, Yokohama, Osaka și Nagoya", intro: "Pentru o expediție între România și Japonia, comparăm opțiunile de transport internațional în funcție de marfă și termen.", focus: "Trimite dimensiunile, greutatea și adresa sau terminalul de destinație pentru o evaluare completă." }
    ]
  },
  {
    slug: "america",
    name: "America de Nord și de Sud",
    note: "Rutele intercontinentale se planifică prin transport maritim sau aerian, cu preluare și livrare coordonate la cerere.",
    countries: [
      { slug: "statele-unite", name: "Statele Unite", cities: "New York, Los Angeles, Chicago, Miami și Houston", intro: "Pentru transport de marfă România–Statele Unite, soluția depinde de oraș, volum, urgență și modalitatea de preluare și livrare.", focus: "Precizează dacă solicitarea vizează transport maritim sau aerian și dacă ai nevoie de servicii la adresă, port ori aeroport." },
      { slug: "canada", name: "Canada", cities: "Toronto, Montréal, Vancouver, Calgary și Ottawa", intro: "Expedițiile către Canada se analizează după punctele de plecare și destinație, tipul mărfii și termenul disponibil.", focus: "Distanțele interne pot influența transportul după sosirea în port sau aeroport; include provincia și codul poștal." },
      { slug: "mexic", name: "Mexic", cities: "Mexico City, Monterrey, Guadalajara și Veracruz", intro: "Pentru marfă între România și Mexic, cererea trebuie să includă destinația finală și detaliile complete ale încărcăturii.", focus: "Spune dacă marfa este pregătită pentru transport maritim sau aerian și indică portul ori aeroportul preferat, dacă există." },
      { slug: "brazilia", name: "Brazilia", cities: "São Paulo, Rio de Janeiro, Santos și Curitiba", intro: "Transportul România–Brazilia se planifică în funcție de regiunea de livrare, volum și cerințele expediției.", focus: "Pentru o ofertă utilă, precizează orașul, adresa sau terminalul și dacă sunt necesare servicii de preluare ori distribuție locală." }
    ]
  },
  {
    slug: "africa",
    name: "Africa",
    note: "Pentru destinații africane verificăm traseul, terminalele disponibile și serviciile necesare la livrare.",
    countries: [
      { slug: "egipt", name: "Egipt", cities: "Cairo, Alexandria, Port Said și Giza", intro: "Pentru transport de marfă România–Egipt, variantele se evaluează după punctele de încărcare și descărcare, volum și termen.", focus: "Precizează dacă livrarea este la adresă, în port sau la un alt terminal și ce tip de marfă trebuie expediat." },
      { slug: "maroc", name: "Maroc", cities: "Casablanca, Tanger, Rabat și Marrakech", intro: "O expediție România–Maroc se planifică în funcție de destinația finală și de opțiunile maritime sau aeriene potrivite.", focus: "Menționează orașul, disponibilitatea mărfii și dacă este nevoie de transport până la sau de la un terminal." },
      { slug: "africa-de-sud", name: "Africa de Sud", cities: "Johannesburg, Cape Town, Durban și Pretoria", intro: "Pentru transport între România și Africa de Sud, soluția se stabilește după volumul încărcăturii și punctele exacte ale rutei.", focus: "Include portul sau aeroportul de interes, dacă este cunoscut, și termenul la care trebuie să ajungă marfa." }
    ]
  }
];

const allCountries = countryGroups.flatMap(function(group) {
  return group.countries.map(function(country) {
    return { ...country, continent: group.name, continentSlug: group.slug, path: "/destinatii/" + group.slug + "/" + country.slug };
  });
});

function phoneLinks(className) {
  return '<span class="' + className + '">' + PHONE_NUMBERS.map(function(phone) {
    return '<a href="tel:' + phone.href + '">' + phone.display + '</a>';
  }).join("") + "</span>";
}

function heading(kicker, title, copy, centered) {
  return '<div class="section-heading' + (centered ? " center" : "") + '"><p class="eyebrow">' + kicker + "</p><h2>" + title + "</h2>" + (copy ? "<p>" + copy + "</p>" : "") + "</div>";
}

function serviceCard(item) {
  return '<article class="service-card" id="' + item.id + '"><div class="service-image"><img src="' + item.image + '" alt="' + item.alt + '" loading="lazy"></div><div class="service-body"><span class="service-number">' + item.num + " / LOGISTICĂ</span><h3>" + item.name + "</h3><p>" + item.text + '</p><a class="text-link" href="/transporturi#' + item.id + '">Vezi detalii <span>→</span></a></div></article>';
}

function ctaBand(label) {
  const cta = label || "Solicită o ofertă";
  return '<section class="cta-band"><div class="container"><div class="cta-box"><div><p class="eyebrow">Următoarea livrare începe aici</p><h2>Hai să găsim ruta potrivită.</h2><p>Spune-ne ce ai de transportat și unde trebuie să ajungă. Revenim cu întrebările necesare și o soluție de analizat.</p></div><a class="button button-primary" href="/contact">' + cta + " <span>↗</span></a></div></div></section>";
}

function homePage() {
  return '<section class="hero"><div class="container hero-inner"><div class="hero-copy"><p class="eyebrow">Transport rutier, maritim și aerian</p><h1>Transport Marfă<br><em>Internațional</em><span class="hero-title-suffix"> - Logistică</span></h1><p>Organizăm transporturi de marfă din România către destinații din Europa și din lume. Spune-ne ruta, marfa și termenul, iar noi analizăm opțiunile potrivite.</p><div class="hero-actions"><a class="button button-primary" href="/contact">Solicită o ofertă <span>↗</span></a><a class="button button-ghost" href="/transporturi">Descoperă transporturile <span>→</span></a></div></div><span class="hero-note">O rută clară pentru fiecare expediție</span></div></section>' +
    '<section class="section section-cream"><div class="container">' + heading("Soluții de transport", "Marfa ta, pe drumul potrivit.", "De la o expediție locală la un transport internațional, analizăm împreună modalitatea potrivită pentru fiecare marfă.", true) + '<div class="service-grid">' + serviceItems.map(serviceCard).join("") + "</div></div></section>" +
    '<section class="section"><div class="container split-section"><div class="split-visual"><img src="/assets/hero-truck.png" alt="Camion de marfă pe o șosea europeană" loading="lazy"><div class="experience-card"><strong>ACSR</strong><span>soluții logistice pentru afacerea ta</span></div></div><div class="split-copy"><p class="eyebrow">Despre ACSR Interlogistics</p><h2>Un singur punct de contact pentru expediția ta.</h2><p>Fiecare transport are propriile cerințe. Discutăm despre marfă, rută și termen, apoi analizăm opțiunile de transport disponibile pentru solicitarea ta.</p><ul class="check-list"><li>Planificare în funcție de marfă și destinație</li><li>Opțiuni de camion complet sau grupaj</li><li>Contact direct pentru detaliile expediției</li></ul><a href="/prezentare" class="text-link">Află mai multe despre noi <span>→</span></a></div></div></section>' +
    '<section class="stats-strip"><div class="container stats-grid"><div class="stat"><strong>Rutier</strong><span>transport intern și european</span></div><div class="stat"><strong>FTL / LTL</strong><span>camion complet sau grupaj</span></div><div class="stat"><strong>Maritim</strong><span>container complet sau grupaj</span></div><div class="stat"><strong>Aerian</strong><span>opțiuni pentru expedieri urgente</span></div></div></section>' + ctaBand();
}

const pages = {
  prezentare: {
    kicker: "Despre noi",
    title: "Transport internațional organizat în jurul nevoilor tale.",
    intro: "ACSR Interlogistics analizează solicitări de transport de marfă pentru companii care au nevoie de comunicare directă și opțiuni clare.",
    metaTitle: "Despre ACSR Interlogistics | Transport marfă",
    description: "Află despre ACSR Interlogistics și modul în care analizăm transporturi de marfă interne și internaționale, rutier, maritim sau aerian.",
    body: '<section class="section"><div class="container split-section"><div class="split-visual"><img src="/assets/hero-truck.png" alt="Transport rutier internațional de marfă" loading="lazy"><div class="experience-card"><strong>ACSR</strong><span>logistică adaptată fiecărei expediții</span></div></div><div class="split-copy"><p class="eyebrow">Cine suntem</p><h2>Ne ocupăm de planificare, ca tu să te ocupi de afacere.</h2><p>ACSR Interlogistics oferă servicii de transport pentru companii și persoane care caută o colaborare simplă și de încredere. Înțelegem cerințele expedierii și analizăm soluțiile în funcție de termen, destinație și tipul mărfii.</p><p>Lucrăm cu opțiuni de transport rutier, maritim și aerian. Pentru fiecare cerere discutăm detaliile necesare înainte de a propune o variantă.</p><ul class="check-list"><li>Oferte analizate în funcție de ruta solicitată</li><li>Comunicare clară despre pașii expediției</li><li>Opțiuni pentru transport intern și internațional</li></ul><a class="button button-primary" href="/contact">Discută cu echipa <span>↗</span></a></div></div></section><section class="section section-cream"><div class="container">' + heading("Cum lucrăm", "De la solicitare la o opțiune de transport.", "Ne trimiți informațiile esențiale, iar noi analizăm cerințele expediției.", true) + '<div class="info-grid"><article class="info-card"><span class="service-number">01 / SOLICITARE</span><h3>Înțelegem ruta</h3><p>Ne trimiți punctele de încărcare și livrare, tipul mărfii, volumul și termenul dorit.</p></article><article class="info-card"><span class="service-number">02 / ANALIZĂ</span><h3>Comparăm opțiunile</h3><p>Analizăm modalitățile și detaliile disponibile pentru transportul solicitat.</p></article><article class="info-card"><span class="service-number">03 / COMUNICARE</span><h3>Ținem legătura</h3><p>Discutăm informațiile necesare pentru planificare și pentru pașii următori.</p></article></div></div></section>'
  },
  transporturi: {
    kicker: "Transporturi",
    title: "Transport rutier, maritim și aerian de marfă.",
    intro: "Alegem împreună modalitatea potrivită, ținând cont de tipul mărfii, destinație și termenul de livrare.",
    metaTitle: "Transport rutier, maritim și aerian | ACSR Interlogistics",
    description: "Descoperă opțiunile ACSR Interlogistics pentru transport rutier, maritim și aerian de marfă, din România către destinații internaționale.",
    body: '<section class="section section-cream"><div class="container">' + heading("Servicii de transport", "Conectăm rutele care contează.", "Transport rutier, maritim și aerian pentru fluxurile tale de marfă.", true) + '<div class="service-grid">' + serviceItems.map(serviceCard).join("") + '</div></div></section><section class="section"><div class="container">' + heading("Alegerea potrivită", "O soluție pentru fiecare expediție.", "Spune-ne ce transporți și unde trebuie să ajungă. Analizăm solicitarea înainte de ofertare.", false) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">↗</div><h3>Termenul de livrare</h3><p>Menționează data dorită și flexibilitatea intervalului pentru a compara variantele de transport.</p></article><article class="info-card"><div class="info-card-icon">□</div><h3>Tipul de marfă</h3><p>Greutatea, dimensiunile și modul de ambalare ajută la evaluarea încărcăturii.</p></article><article class="info-card"><div class="info-card-icon">◎</div><h3>Destinația</h3><p>Localitățile de încărcare și livrare ne ajută să analizăm ruta completă.</p></article></div></div></section>'
  },
  servicii: {
    kicker: "Servicii logistice",
    title: "Opțiuni flexibile pentru transportul mărfii.",
    intro: "De la camion complet la expediții urgente, analizăm variante în funcție de volum, destinație și calendar.",
    metaTitle: "Servicii logistice și transport marfă | ACSR Interlogistics",
    description: "Transport marfă FTL, grupaj LTL, maritim FCL/LCL și aerian. Cere o analiză pentru ruta și încărcătura ta.",
    body: '<section class="section section-cream"><div class="container">' + heading("Rutier · Maritim · Aerian", "Opțiuni clare pentru marfă și destinație.", "Tipul serviciului se stabilește după detaliile expedierii.", true) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">▰</div><h3>Camion complet · FTL</h3><p>Solicită o variantă dedicată pentru încărcătura ta și indică ruta, volumul și data disponibilității.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">▤</div><h3>Transport în grupaj · LTL</h3><p>O opțiune de analizat pentru partide de marfă care nu necesită ocuparea unui camion complet.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">↯</div><h3>Transport urgent</h3><p>Menționează termenul și caracteristicile mărfii pentru a evalua opțiunile disponibile.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">□</div><h3>Container complet · FCL</h3><p>Trimite dimensiunile și detaliile încărcăturii pentru evaluarea unui container complet.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">▥</div><h3>Grupaj maritim · LCL</h3><p>Poți solicita o opțiune de grupaj maritim atunci când volumul nu ocupă un container întreg.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">✈</div><h3>Transport aerian</h3><p>O variantă de analizat pentru expedieri internaționale unde timpul este un criteriu important.</p><a class="text-link" href="/contact">Cere o ofertă <span>→</span></a></article></div></div></section>'
  },
  destinatii: {
    kicker: "Destinații",
    title: "Transport marfă din România către destinații internaționale.",
    intro: "Alege o țară pentru detalii despre informațiile utile într-o solicitare de transport. Disponibilitatea se confirmă pentru fiecare rută.",
    metaTitle: "Destinații internaționale pentru transport marfă | ACSR",
    description: "Explorează țări din Europa, Asia, America și Africa pentru transport marfă din România. Solicită o analiză pentru ruta ta.",
    body: destinationsBody()
  },
  marfuri: {
    kicker: "Ce transportăm",
    title: "Transport de marfă pentru încărcături diferite.",
    intro: "Fiecare încărcătură vine cu cerințe proprii. Trimite-ne detaliile, iar noi analizăm opțiunile de transport.",
    metaTitle: "Tipuri de marfă și transport | ACSR Interlogistics",
    description: "Solicită transport pentru marfă paletizată, bunuri generale, echipamente, utilaje sau containere. Analizăm fiecare expediție individual.",
    body: '<section class="section section-cream"><div class="container">' + heading("Tipuri de marfă", "Spune-ne ce ai de livrat.", "Volumul, dimensiunile și condițiile de transport ne ajută să analizăm varianta potrivită.", true) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">▤</div><h3>Marfă paletizată</h3><p>Expediții pe paleți, de la câteva unități de încărcare la transport complet.</p></article><article class="info-card"><div class="info-card-icon">□</div><h3>Bunuri generale</h3><p>Produse ambalate pentru distribuție sau aprovizionare, cu detalii clare despre volum și greutate.</p></article><article class="info-card"><div class="info-card-icon">▱</div><h3>Marfă voluminoasă</h3><p>Încărcături cu dimensiuni speciale, pentru care măsurătorile și manipularea contează.</p></article><article class="info-card"><div class="info-card-icon">▦</div><h3>Utilaje și echipamente</h3><p>Transportul echipamentelor se analizează în funcție de gabarit, greutate și destinație.</p></article><article class="info-card"><div class="info-card-icon">▧</div><h3>Containere</h3><p>Solicită o opțiune de container complet sau grupaj, în funcție de volumul expedierii.</p></article><article class="info-card"><div class="info-card-icon">✈</div><h3>Expediții urgente</h3><p>Indică termenul și caracteristicile mărfii pentru evaluarea opțiunilor disponibile.</p></article></div><p class="section-note">Pentru mărfuri cu cerințe speciale, include în solicitare toate informațiile disponibile despre manipulare și documente.</p></div></section>'
  },
  contact: {
    kicker: "Contact",
    title: "Cere o ofertă pentru transportul tău de marfă.",
    intro: "Trimite ruta, tipul mărfii și termenul dorit. Revenim cu întrebările necesare pentru analiza solicitării.",
    metaTitle: "Contact și ofertă transport marfă | ACSR Interlogistics",
    description: "Contactează ACSR Interlogistics pentru transport marfă rutier, maritim sau aerian. Sună la 0740 908 629 ori 0774 247 709.",
    body: contactBody()
  }
};

function destinationsBody() {
  const tiles = [
    { name: "Europa", slug: "europa", number: "01", label: "Transport rutier și multimodal" },
    { name: "Asia", slug: "asia", number: "02", label: "Rute intercontinentale" },
    { name: "America", slug: "america", number: "03", label: "America de Nord și de Sud" },
    { name: "Africa", slug: "africa", number: "04", label: "Rute intercontinentale" }
  ];
  const tileHtml = tiles.map(function(tile) {
    return '<a class="destination" href="#rute-' + tile.slug + '"><span>' + tile.number + " / " + tile.label + "</span><h3>" + tile.name + "</h3></a>";
  }).join("");
  const countrySections = countryGroups.map(function(group) {
    const links = group.countries.slice().sort(function(a, b) {
      return a.name.localeCompare(b.name, "ro");
    }).map(function(country) {
      return '<a class="country-link" href="/destinatii/' + group.slug + "/" + country.slug + '">Transport marfă ' + country.name + "</a>";
    }).join("");
    return '<section class="continent-list" id="rute-' + group.slug + '"><div class="continent-list-heading"><div><p class="eyebrow">Destinații · ' + group.name + "</p><h3>Transport marfă în " + group.name + "</h3></div><p>" + group.note + '</p></div><div class="country-links">' + links + "</div></section>";
  }).join("");
  return '<section class="section section-cream"><div class="container">' + heading("Rute internaționale", "Alege continentul și țara.", "Pagini de destinație cu informații utile pentru cererea unei oferte de transport marfă.", true) + '<div class="destinations">' + tileHtml + '</div></div></section><section class="section"><div class="container">' + heading("Țări și rute", "Destinații pentru care poți solicita o ofertă.", "Lista de mai jos te ajută să ajungi la pagina țării dorite.", false) + '<div class="continent-lists">' + countrySections + '</div><p class="section-note">Lista este orientativă. Confirmăm disponibilitatea, modalitatea de transport și condițiile pentru fiecare solicitare.</p></div></section><section class="section section-cream"><div class="container split-section"><div class="split-copy"><p class="eyebrow">Intern și internațional</p><h2>Ruta potrivită începe cu câteva detalii.</h2><p>Disponibilitatea, tranzitul și documentele depind de țara de origine, destinație și modalitatea de transport. Pentru o analiză, trimite localitățile exacte și detaliile mărfii.</p><ul class="check-list"><li>Transport rutier în România și Europa</li><li>Opțiuni maritime și aeriene pentru rute globale</li><li>Planificare în funcție de cerințele expedierii</li></ul><a class="button button-primary" href="/contact">Întreabă despre ruta ta <span>↗</span></a></div><div class="info-card"><div class="info-card-icon">⌖</div><h3>Ai o destinație în minte?</h3><p>Trimite punctul de încărcare, destinația, tipul mărfii și data estimată.</p><a class="text-link" href="/contact">Contactează-ne <span>→</span></a></div></div></section>';
}

function contactBody() {
  return '<section class="section section-cream"><div class="container contact-layout"><div><p class="eyebrow">Contactează echipa</p><h2 class="contact-heading">Suntem aici să discutăm despre expediția ta.</h2><p class="contact-intro">Pentru o ofertă cât mai precisă, include ruta, tipul mărfii, dimensiunile aproximative și termenul dorit.</p><div class="contact-cards"><div class="contact-item"><span class="info-card-icon">☎</span><div><strong>Telefon</strong>' + phoneLinks("contact-phone-links") + '</div></div><div class="contact-item"><span class="info-card-icon">✉</span><div><strong>Email</strong><a href="mailto:office@acsrinterlogistics.ro">office@acsrinterlogistics.ro</a></div></div><div class="contact-item"><span class="info-card-icon">◷</span><div><strong>Program</strong><span>Luni – Vineri · 09:00 – 18:00</span></div></div><div class="contact-item"><span class="info-card-icon">⌖</span><div><strong>Acoperire</strong><span>România și destinații internaționale, la cerere</span></div></div></div></div><form class="quote-form" id="quote-form" method="POST" action="https://api.web3forms.com/submit"><input type="hidden" name="access_key" value="ac5c8bc3-a944-4e85-b1f7-fbf9bb5811d8"><input type="hidden" name="subject" value="Solicitare ofertă — ACSR Interlogistics"><input type="checkbox" name="botcheck" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true"><h2>Solicită o ofertă</h2><p>Completează formularul și revenim în cel mai scurt timp.</p><div class="form-grid"><div class="field"><label for="name">Nume *</label><input id="name" name="name" autocomplete="name" required placeholder="Numele tău"></div><div class="field"><label for="company">Companie</label><input id="company" name="company" autocomplete="organization" placeholder="Numele companiei"></div><div class="field"><label for="email">Email *</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="nume@companie.ro"></div><div class="field"><label for="phone">Telefon</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+40"></div><div class="field full"><label for="service">Tip transport</label><select id="service" name="service"><option value="">Selectează o opțiune</option><option>Transport rutier</option><option>Transport maritim</option><option>Transport aerian</option><option>Nu sunt sigur încă</option></select></div><div class="field full"><label for="message">Detalii despre transport *</label><textarea id="message" name="message" required placeholder="Punct de plecare, destinație, tipul mărfii, termen estimat..."></textarea></div></div><button class="button button-primary form-submit" type="submit">Trimite solicitarea <span>↗</span></button><p class="form-feedback" role="status" aria-live="polite"></p></form></div></section>';
}

function countryPage(country) {
  const isDomestic = Boolean(country.domestic);
  const pageTitle = isDomestic ? "Transport marfă intern în România" : "Transport marfă România–" + country.name;
  const routeHeading = isDomestic ? "Transport intern de marfă în România." : "Transport marfă din România către " + country.name + " și retur.";
  const metaTitle = isDomestic
    ? "Transport marfă internă în România | ACSR Interlogistics"
    : "Transport marfă " + country.name + " din România | ACSR Interlogistics";
  const description = isDomestic
    ? "Solicită o ofertă pentru transport intern de marfă în România. Include ruta, încărcătura și termenul dorit."
    : "Solicită o ofertă pentru transport marfă România–" + country.name + ". Analizăm ruta, tipul încărcăturii și opțiunile de transport disponibile.";
  const modeCopy = isDomestic
    ? "Transport rutier intern cu camion complet sau în grupaj, analizat după traseu, volum și termen."
    : country.continentSlug === "europa"
    ? "Transport rutier complet sau în grupaj, unde ruta permite; pentru insule și destinații transcontinentale analizăm și segmente maritime sau aeriene."
    : "Transport maritim sau aerian, cu segmente rutiere analizate la plecare și la destinație, în funcție de expediție.";
  const routeCards = isDomestic
    ? '<article class="info-card"><span class="service-number">RUTA 01</span><h3>Încărcare și livrare în România</h3><p>Trimite localitățile, adresele, tipul mărfii și data la care aceasta este pregătită.</p></article><article class="info-card"><span class="service-number">RUTA 02</span><h3>Distribuție internă</h3><p>Include numărul de puncte de livrare și condițiile de acces sau descărcare.</p></article>'
    : '<article class="info-card"><span class="service-number">RUTA 01</span><h3>România → ' + country.name + '</h3><p>Trimite localitatea de încărcare, adresa de destinație, tipul mărfii și data la care aceasta este pregătită.</p></article><article class="info-card"><span class="service-number">RUTA 02</span><h3>' + country.name + ' → România</h3><p>Putem analiza și transportul de retur. Include punctul de preluare, destinația din România și condițiile de manipulare.</p></article>';
  const related = allCountries.filter(function(item) {
    return item.continentSlug === country.continentSlug && item.slug !== country.slug;
  }).slice(0, 5).map(function(item) {
    return '<a class="country-link" href="' + item.path + '">Transport marfă ' + item.name + '</a>';
  }).join("");
  return {
    key: country.slug,
    path: country.path,
    name: country.name,
    continent: country.continent,
    kicker: "Destinații / " + country.continent,
    title: pageTitle,
    intro: country.intro,
    metaTitle: metaTitle,
    description: description,
    navKey: "destinatii",
    body: `
      <section class="section section-cream">
        <div class="container">
          ${heading(isDomestic ? "Transport intern de marfă" : "Transport internațional de marfă", routeHeading, country.intro, false)}
          <div class="route-grid">${routeCards}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${heading("Opțiuni de transport", "Alegem varianta după marfă și termen.", modeCopy, false)}
          <div class="info-grid">
            <article class="info-card"><div class="info-card-icon">↗</div><h3>Camion complet · FTL</h3><p>O variantă de evaluat pentru încărcături care necesită un vehicul dedicat sau un traseu planificat direct.</p></article>
            <article class="info-card"><div class="info-card-icon">▤</div><h3>Transport în grupaj · LTL</h3><p>Pentru partide parțiale, trimite numărul de paleți, dimensiunile și greutatea pentru analiza volumului.</p></article>
            <article class="info-card"><div class="info-card-icon">◎</div><h3>Rută și livrare</h3><p>${country.focus}</p></article>
          </div>
        </div>
      </section>
      <section class="section section-cream">
        <div class="container split-section">
          <div class="split-copy">
            <p class="eyebrow">Detalii utile pentru ofertă</p>
            <h2>Ce să incluzi în solicitarea pentru ${country.name}?</h2>
            <p>O cerere completă ne ajută să înțelegem expediția și să verificăm opțiunile disponibile.</p>
            <ul class="check-list"><li>Localitățile și adresele de încărcare și descărcare</li><li>Tipul mărfii, numărul de paleți, greutatea și dimensiunile</li><li>Data la care marfa este pregătită și termenul dorit</li><li>Condițiile speciale de manipulare sau documentele cunoscute</li></ul>
            <a class="button button-primary" href="/contact">Cere ofertă pentru ${country.name} <span>↗</span></a>
          </div>
          <div class="info-card country-city-card"><div class="info-card-icon">⌖</div><h3>Orașe de menționat în solicitare</h3><p>Exemple de centre pe care le poți include în cererea de transport:</p><p class="country-cities">${country.cities}</p><p>Confirmăm disponibilitatea și traseul după primirea detaliilor complete.</p></div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          ${heading("Mai multe destinații", "Explorează alte țări din " + country.continent + ".", "Deschide o altă pagină de destinație sau trimite direct solicitarea ta.", false)}
          <div class="country-links">${related}</div>
          <a class="text-link" href="/destinatii">Vezi toate destinațiile <span>→</span></a>
        </div>
      </section>`
  };
}
function pageHero(page) {
  const crumbs = page.path
    ? '<a href="/">Acasă</a> &nbsp; / &nbsp; <a href="/destinatii">Destinații</a> &nbsp; / &nbsp; ' + page.continent + ' &nbsp; / &nbsp; ' + page.name
    : '<a href="/">Acasă</a> &nbsp; / &nbsp; ' + page.kicker;
  return '<section class="page-hero"><div class="container"><p class="eyebrow">' + page.kicker + '</p><h1>' + page.title + '</h1><p>' + page.intro + '</p><div class="breadcrumbs">' + crumbs + '</div></div></section>';
}

function getPath() {
  const path = decodeURIComponent(window.location.pathname || "/").replace(/\/+$/, "");
  return path || "/";
}

function migrateLegacyHash() {
  if (!window.location.hash.startsWith("#/")) return;
  const parts = window.location.hash.slice(2).split("#");
  const route = parts.shift() || "";
  const anchor = parts.length ? "#" + parts.join("#") : "";
  const newPath = route === "despre-noi" ? "/prezentare" : (route ? "/" + route : "/");
  window.history.replaceState(null, "", newPath + anchor);
}

function setMeta(selector, attribute, value) {
  let node = document.head.querySelector(selector);
  if (!node) {
    node = document.createElement("meta");
    document.head.appendChild(node);
  }
  node.setAttribute(attribute, value);
}

function updateSeo(page, path) {
  const title = page.metaTitle || "Transport marfă internațional - Logistică | ACSR Interlogistics";
  const description = page.description || "Transport marfă rutier, maritim și aerian din România către destinații internaționale. Cere o ofertă de la ACSR Interlogistics.";
  const canonical = SITE_URL + (path === "/" ? "/" : path);
  document.title = title;
  setMeta('meta[name="description"]', "name", description);
  setMeta('meta[property="og:title"]', "property", title);
  setMeta('meta[property="og:description"]', "property", description);
  setMeta('meta[property="og:url"]', "property", canonical);
  setMeta('meta[property="og:type"]', "property", "website");
  setMeta('meta[property="og:image"]', "property", SITE_URL + "/assets/hero-truck.png");
  setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", title);
  setMeta('meta[name="twitter:description"]', "name", description);
  setMeta('meta[name="twitter:image"]', "name", SITE_URL + "/assets/hero-truck.png");
  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement("link");
    canonicalLink.rel = "canonical";
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonical;

  let pageSchema = document.getElementById("page-schema");
  if (!pageSchema) {
    pageSchema = document.createElement("script");
    pageSchema.type = "application/ld+json";
    pageSchema.id = "page-schema";
    document.head.appendChild(pageSchema);
  }
  pageSchema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: description,
    url: canonical
  });
}

function pageForPath(path) {
  if (path === "/despre-noi") {
    window.history.replaceState(null, "", "/prezentare");
    path = "/prezentare";
  }
  if (path === "/destinatii/asia/turcia") {
    window.history.replaceState(null, "", "/destinatii/europa/turcia");
    path = "/destinatii/europa/turcia";
  }
  if (path === "/") return {
    page: {
      kicker: "Acasă",
      title: "Transport marfă internațional",
      intro: "Transport rutier, maritim și aerian din România către destinații internaționale.",
      metaTitle: "Transport marfă internațional - Logistică | ACSR Interlogistics",
      description: "Transport marfă internațional din România. ACSR Interlogistics analizează opțiuni de transport rutier, maritim și aerian.",
      navKey: "home"
    },
    key: "home",
    pageHtml: homePage(),
    path: "/"
  };
  const staticKey = path.slice(1);
  if (pages[staticKey]) return { page: pages[staticKey], key: staticKey, pageHtml: pages[staticKey].body, path: path };
  const country = allCountries.find(function(item) { return item.path === path; });
  if (country) {
    const page = countryPage(country);
    return { page: page, key: country.continentSlug, pageHtml: page.body, path: path };
  }
  return {
    page: { kicker: "Pagina negăsită", title: "Nu am găsit această pagină.", intro: "Verifică adresa sau revino la lista destinațiilor.", metaTitle: "Pagină negăsită | ACSR Interlogistics", description: "Pagina căutată nu a fost găsită." },
    key: "",
    pageHtml: '<section class="section"><div class="container"><a class="button button-primary" href="/destinatii">Vezi destinațiile <span>→</span></a></div></section>',
    path: path
  };
}

function bindForm() {
  const form = document.querySelector(".quote-form");
  if (!form) return;
  form.addEventListener("submit", async function(event) {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback");
    const button = form.querySelector(".form-submit");
    const originalButton = button.innerHTML;
    feedback.className = "form-feedback";
    feedback.textContent = "";
    button.disabled = true;
    button.textContent = "Se trimite...";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Web3Forms nu a acceptat solicitarea.");
      feedback.textContent = "Mulțumim! Solicitarea ta a fost trimisă. Revenim în cel mai scurt timp.";
      feedback.classList.add("visible", "success");
      form.reset();
    } catch (error) {
      feedback.textContent = "Nu am putut trimite solicitarea. Verifică legătura la internet și încearcă din nou.";
      feedback.classList.add("visible", "error");
    } finally {
      button.disabled = false;
      button.innerHTML = originalButton;
    }
  });
}

function render() {
  migrateLegacyHash();
  const path = getPath();
  const result = pageForPath(path);
  const main = document.getElementById("page-content");
  if (result.key === "home") {
    main.innerHTML = result.pageHtml;
  } else {
    main.innerHTML = pageHero(result.page) + result.pageHtml + ctaBand();
  }
  updateSeo(result.page, result.path);
  document.querySelectorAll("[data-link]").forEach(function(link) {
    link.classList.toggle("active", link.getAttribute("data-link") === result.key || (result.key && result.page.navKey === link.getAttribute("data-link")));
  });
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  bindForm();
  const anchor = window.location.hash.replace(/^#/, "");
  if (anchor) {
    window.setTimeout(function() {
      const target = document.getElementById(anchor);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  } else {
    window.scrollTo(0, 0);
  }
}

document.querySelector(".menu-toggle").addEventListener("click", function() {
  const menu = document.querySelector(".main-nav");
  const open = menu.classList.toggle("open");
  this.setAttribute("aria-expanded", String(open));
});
window.addEventListener("popstate", render);
window.addEventListener("hashchange", function() {
  if (window.location.hash.startsWith("#/")) render();
  else {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

const whatsappWidget = document.getElementById("whatsapp-widget");
const whatsappLauncher = document.getElementById("whatsapp-launcher");
const whatsappPanel = document.getElementById("whatsapp-panel");
const whatsappClose = document.getElementById("whatsapp-close");

function setWhatsAppPanelOpen(isOpen, restoreFocus) {
  whatsappPanel.hidden = !isOpen;
  whatsappLauncher.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) whatsappClose.focus();
  else if (restoreFocus) whatsappLauncher.focus();
}

whatsappLauncher.addEventListener("click", function() {
  setWhatsAppPanelOpen(whatsappPanel.hidden, false);
});
whatsappClose.addEventListener("click", function() {
  setWhatsAppPanelOpen(false, true);
});
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && !whatsappPanel.hidden) setWhatsAppPanelOpen(false, true);
});
document.addEventListener("pointerdown", function(event) {
  if (!whatsappPanel.hidden && !whatsappWidget.contains(event.target)) setWhatsAppPanelOpen(false, false);
});

document.getElementById("year").textContent = new Date().getFullYear();
render();
