const pageRoot = document.getElementById("page-content");
const serviceItems = [
  { id: "rutier", num: "01", name: "Transport rutier", image: "assets/hero-truck.png", alt: "Camion de transport pe un drum european", text: "Transport intern și internațional, cu camion complet sau în regim de grupaj.", detail: "Camion complet · Grupaj · Express" },
  { id: "maritim", num: "02", name: "Transport maritim", image: "assets/sea-cargo.png", alt: "Navă cargo încărcată cu containere", text: "O soluție eficientă pentru volume mari și transporturi intercontinentale.", detail: "FCL · LCL · Door-to-door" },
  { id: "aerian", num: "03", name: "Transport aerian", image: "assets/air-cargo.png", alt: "Avion cargo pregătit pentru încărcare", text: "Livrări rapide către destinații din întreaga lume, cu urmărire atentă.", detail: "Airport-to-airport · Charter" }
];

function serviceCard(item) {
  return '<article class="service-card" id="' + item.id + '"><div class="service-image"><img src="' + item.image + '" alt="' + item.alt + '" loading="lazy"></div><div class="service-body"><span class="service-number">' + item.num + ' / LOGISTICĂ</span><h3>' + item.name + '</h3><p>' + item.text + '</p><a class="text-link" href="#/transporturi#' + item.id + '">Vezi detalii <span>→</span></a></div></article>';
}

function heading(kicker, title, copy, centered) {
  return '<div class="section-heading' + (centered ? ' center' : '') + '"><p class="eyebrow">' + kicker + '</p><h2>' + title + '</h2>' + (copy ? '<p>' + copy + '</p>' : '') + '</div>';
}

function ctaBand() {
  return '<section class="cta-band"><div class="container"><div class="cta-box"><div><p class="eyebrow">Următoarea livrare începe aici</p><h2>Hai să găsim ruta potrivită.</h2><p>Spune-ne ce ai de transportat, iar noi revenim cu o soluție potrivită.</p></div><a class="button button-primary" href="#/contact">Solicită o ofertă <span>↗</span></a></div></div></section>';
}

function homePage() {
  return '<section class="hero"><div class="container hero-inner"><div class="hero-copy"><p class="eyebrow">Transport internațional de marfă</p><h1>Logistica ta.<br><em>Mișcată înainte.</em></h1><p>Conectăm afacerea ta cu piețele din România și din lume prin soluții de transport gândite pentru fiecare marfă.</p><div class="hero-actions"><a class="button button-primary" href="#/contact">Solicită o ofertă <span>↗</span></a><a class="button button-ghost" href="#/transporturi">Descoperă transporturile <span>→</span></a></div></div><span class="hero-note">Un partener pentru fiecare drum</span></div></section>' +
    '<section class="section section-cream"><div class="container">' + heading('Soluții de transport', 'Marfa ta, pe drumul potrivit.', 'De la o expediție locală la un transport internațional complex, alegem împreună soluția potrivită.', true) + '<div class="service-grid">' + serviceItems.map(serviceCard).join('') + '</div></div></section>' +
    '<section class="section"><div class="container split-section"><div class="split-visual"><img src="assets/hero-truck.png" alt="Camion de marfă pe o șosea europeană" loading="lazy"><div class="experience-card"><strong>01</strong><span>partener logistic pentru fiecare expediție</span></div></div><div class="split-copy"><p class="eyebrow">Despre ACSR Interlogistics</p><h2>Mai mult decât transport. Un partener de drum.</h2><p>Fiecare transport are propriile provocări. Punem la dispoziție experiență, comunicare directă și o rețea de parteneri pentru ca marfa ta să ajungă în siguranță la destinație.</p><ul class="check-list"><li>Planificare adaptată tipului de marfă și rutei</li><li>Opțiuni flexibile: camion complet sau grupaj</li><li>Un punct de contact pe tot parcursul expediției</li></ul><a href="#/despre-noi" class="text-link">Află mai multe despre noi <span>→</span></a></div></div></section>' +
    '<section class="stats-strip"><div class="container stats-grid"><div class="stat"><strong>3</strong><span>moduri de transport</span></div><div class="stat"><strong>FTL/LTL</strong><span>camion complet sau grupaj</span></div><div class="stat"><strong>FCL/LCL</strong><span>container complet sau grupaj</span></div><div class="stat"><strong>Door-to-door</strong><span>opțiune de livrare disponibilă</span></div></div></section>' +
    ctaBand();
}

const pages = {
  "despre-noi": {
    kicker: "Despre noi", title: "Logistică atent gândită. Relații construite pe încredere.", intro: "Suntem un partener de transport pentru companii care au nevoie de soluții clare, comunicare directă și livrări organizate.", body: '<section class="section"><div class="container split-section"><div class="split-visual"><img src="assets/hero-truck.png" alt="Transport rutier internațional" loading="lazy"><div class="experience-card"><strong>ACSR</strong><span>logistică adaptată afacerii tale</span></div></div><div class="split-copy"><p class="eyebrow">Cine suntem</p><h2>Ne ocupăm de drum, ca tu să te ocupi de afacere.</h2><p>ACSR Interlogistics oferă servicii de transport de marfă pentru companii și persoane care caută o colaborare simplă și de încredere. Ne implicăm în planificarea fiecărei expediții și alegem soluția potrivită în funcție de termen, destinație și tipul mărfii.</p><p>Colaborăm cu o rețea de parteneri pentru transport rutier, maritim și aerian. Rămânem aproape de client, de la prima solicitare până la confirmarea livrării.</p><ul class="check-list"><li>Oferte adaptate nevoilor fiecărei livrări</li><li>Comunicare clară și actualizări pe parcurs</li><li>Soluții pentru transporturi interne și internaționale</li></ul><a class="button button-primary" href="#/contact">Discută cu echipa <span>↗</span></a></div></div></section><section class="section section-cream"><div class="container">' + heading('Cum lucrăm', 'O colaborare simplă, de la început până la livrare.', 'Ne concentrăm pe pași clari și pe informațiile de care ai nevoie.', true) + '<div class="info-grid"><article class="info-card"><span class="service-number">01 / SOLICITARE</span><h3>Înțelegem nevoia</h3><p>Ne trimiți detaliile despre marfă, rută și termen. Clarificăm împreună cerințele expediției.</p></article><article class="info-card"><span class="service-number">02 / PLANIFICARE</span><h3>Propunem soluția</h3><p>Comparăm opțiunile de transport și organizăm expediția în funcție de prioritățile tale.</p></article><article class="info-card"><span class="service-number">03 / LIVRARE</span><h3>Rămânem în contact</h3><p>Urmărim transportul și îți oferim actualizări utile până când marfa ajunge la destinație.</p></article></div></div></section>'
  },
  "transporturi": {
    kicker: "Transporturi", title: "Trei moduri de transport. O singură echipă alături de tine.", intro: "Alegem împreună traseul și modalitatea potrivită, ținând cont de tipul mărfii, buget și termenul de livrare.", body: '<section class="section section-cream"><div class="container">' + heading('Servicii de transport', 'Conectăm rutele care contează.', 'Transport rutier, maritim și aerian pentru fluxurile tale de marfă.', true) + '<div class="service-grid">' + serviceItems.map(serviceCard).join('') + '</div></div></section><section class="section"><div class="container">' + heading('Alegerea potrivită', 'O soluție pentru fiecare expediție.', 'Ne uităm la imaginea completă înainte de a recomanda o rută.', false) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">↗</div><h3>Termenul de livrare</h3><p>Comparam opțiunile disponibile pentru a echilibra viteza și costul transportului.</p></article><article class="info-card"><div class="info-card-icon">▣</div><h3>Tipul de marfă</h3><p>Ținem cont de dimensiuni, greutate și cerințele specifice ale încărcăturii.</p></article><article class="info-card"><div class="info-card-icon">◎</div><h3>Destinația</h3><p>Planificăm traseul în funcție de punctele de încărcare și de livrare.</p></article></div></div></section>'
  },
  "servicii": {
    kicker: "Servicii logistice", title: "Servicii flexibile, construite în jurul transportului tău.", intro: "De la un camion complet la o expediție urgentă, găsim o variantă potrivită volumului și calendarului tău.", body: '<section class="section section-cream"><div class="container">' + heading('Rutier · Maritim · Aerian', 'Opțiuni clare pentru marfă și destinație.', '', true) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">▰</div><h3>Camion complet</h3><p>Transport dedicat pentru încărcături care ocupă un camion sau au nevoie de un traseu direct.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">▤</div><h3>Transport grupaj</h3><p>O opțiune eficientă pentru partide mai mici de marfă, consolidate împreună cu alte expedieri.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">↯</div><h3>Transport urgent</h3><p>Coordonăm soluții rapide atunci când timpul de tranzit este prioritatea principală.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">▣</div><h3>Container complet · FCL</h3><p>Transport maritim într-un container dedicat expediției tale, pentru control mai bun al încărcării.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">▥</div><h3>Grupaj maritim · LCL</h3><p>Consolidăm marfa în container cu alte expediții atunci când volumul nu necesită un container complet.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article><article class="info-card"><div class="info-card-icon">✈</div><h3>Transport aerian</h3><p>Organizare airport-to-airport, door-to-door sau opțiuni charter, în funcție de marfă și termen.</p><a class="text-link" href="#/contact">Cere o ofertă <span>→</span></a></article></div></div></section>'
  },
  "destinatii": {
    kicker: "Unde transportăm", title: "Din România către destinații din întreaga lume.", intro: "Organizăm transporturi interne și internaționale printr-o rețea de parteneri atent selectați.", body: '<section class="section section-cream"><div class="container">' + heading('Rețea internațională', 'Pe aproape sau peste ocean.', 'Spune-ne punctul de plecare și destinația, iar noi analizăm opțiunile pentru expediția ta.', true) + '<div class="destinations"><article class="destination"><span>01 / Rețea regională</span><h3>Europa</h3></article><article class="destination"><span>02 / Rute globale</span><h3>Asia</h3></article><article class="destination"><span>03 / Rute globale</span><h3>America</h3></article><article class="destination"><span>04 / Rute globale</span><h3>Africa</h3></article></div></div></section><section class="section"><div class="container split-section"><div class="split-copy"><p class="eyebrow">Intern și internațional</p><h2>Ruta potrivită începe cu câteva detalii.</h2><p>Disponibilitatea, tranzitul și documentele necesare diferă în funcție de țara de origine, destinație și modalitatea de transport. Echipa noastră te poate ajuta să clarifici opțiunile pentru fiecare expediție.</p><ul class="check-list"><li>Transport rutier în România și Europa</li><li>Conexiuni maritime și aeriene internaționale</li><li>Planificare în funcție de termenele solicitate</li></ul><a class="button button-primary" href="#/contact">Întreabă despre ruta ta <span>↗</span></a></div><div class="info-card"><div class="info-card-icon">⌖</div><h3>Ai o destinație în minte?</h3><p>Trimite-ne localitatea de încărcare, destinația, tipul mărfii și data estimată. Revenim cu detalii despre opțiunile potrivite.</p><a class="text-link" href="#/contact">Contactează-ne <span>→</span></a></div></div></section>'
  },
  "marfuri": {
    kicker: "Ce transportăm", title: "Soluții pentru tipuri diferite de marfă.", intro: "Fiecare încărcătură vine cu cerințe proprii. Ne dai detaliile, iar noi identificăm opțiunile de transport disponibile.", body: '<section class="section section-cream"><div class="container">' + heading('Tipuri de marfă', 'Spune-ne ce ai de livrat.', 'Volumul, dimensiunile și condițiile de transport ne ajută să recomandăm varianta potrivită.', true) + '<div class="info-grid"><article class="info-card"><div class="info-card-icon">▤</div><h3>Marfă paletizată</h3><p>Expediții pe paleți, de la câteva unități de încărcare până la camion complet.</p></article><article class="info-card"><div class="info-card-icon">▣</div><h3>Bunuri generale</h3><p>Produse ambalate pentru distribuție sau aprovizionare, cu detalii clare despre volum și greutate.</p></article><article class="info-card"><div class="info-card-icon">▱</div><h3>Marfă voluminoasă</h3><p>Încărcături cu dimensiuni speciale, pentru care planificarea și măsurătorile contează.</p></article><article class="info-card"><div class="info-card-icon">▦</div><h3>Utilaje și echipamente</h3><p>Transport de echipamente și piese industriale, organizat în funcție de gabarit și destinație.</p></article><article class="info-card"><div class="info-card-icon">▧</div><h3>Containere</h3><p>Transport maritim în regim de container complet sau grupaj, în funcție de volumul expedierii.</p></article><article class="info-card"><div class="info-card-icon">✈</div><h3>Expediții urgente</h3><p>Marfă cu termen scurt de livrare, pentru care viteza și disponibilitatea sunt esențiale.</p></article></div><p class="section-note">Pentru mărfuri cu cerințe speciale, te rugăm să ne contactezi înainte de expediere.</p></div></section>'
  },
  "contact": {
    kicker: "Contact", title: "Hai să vorbim despre următorul tău transport.", intro: "Trimite-ne câteva detalii despre expediție. Revenim cu întrebările necesare și o soluție potrivită.", body: '<section class="section section-cream"><div class="container contact-layout"><div><p class="eyebrow">Contactează echipa</p><h2 style="margin:0;font:700 33px/1.2 var(--display);letter-spacing:-.04em">Suntem aici să te ajutăm.</h2><p style="color:var(--muted);font-size:13px;line-height:1.85">Pentru o ofertă cât mai precisă, include ruta, tipul mărfii, dimensiunile aproximative și termenul dorit.</p><div class="contact-cards"><div class="contact-item"><span class="info-card-icon">☎</span><div><strong>Telefon</strong><a href="tel:+40740908629">0740 908 629</a></div></div><div class="contact-item"><span class="info-card-icon">✉</span><div><strong>Email</strong><a href="mailto:office@acsrinterlogistics.ro">office@acsrinterlogistics.ro</a></div></div><div class="contact-item"><span class="info-card-icon">◷</span><div><strong>Program</strong><span>Luni – Vineri · 09:00 – 18:00</span></div></div><div class="contact-item"><span class="info-card-icon">⌖</span><div><strong>Locație</strong><span>București, România</span></div></div></div></div><form class="quote-form" id="quote-form" method="POST" action="https://api.web3forms.com/submit"><input type="hidden" name="access_key" value="ac5c8bc3-a944-4e85-b1f7-fbf9bb5811d8"><input type="hidden" name="subject" value="Solicitare ofertă — ACSR Interlogistics"><input type="checkbox" name="botcheck" class="honeypot" tabindex="-1" autocomplete="off" aria-hidden="true"><h2>Solicită o ofertă</h2><p>Completează formularul și revenim în cel mai scurt timp.</p><div class="form-grid"><div class="field"><label for="name">Nume *</label><input id="name" name="name" autocomplete="name" required placeholder="Numele tău"></div><div class="field"><label for="company">Companie</label><input id="company" name="company" autocomplete="organization" placeholder="Numele companiei"></div><div class="field"><label for="email">Email *</label><input id="email" name="email" type="email" autocomplete="email" required placeholder="nume@companie.ro"></div><div class="field"><label for="phone">Telefon</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="+40"></div><div class="field full"><label for="service">Tip transport</label><select id="service" name="service"><option value="">Selectează o opțiune</option><option>Transport rutier</option><option>Transport maritim</option><option>Transport aerian</option><option>Nu sunt sigur încă</option></select></div><div class="field full"><label for="message">Detalii despre transport *</label><textarea id="message" name="message" required placeholder="Punct de plecare, destinație, tipul mărfii, termen estimat..."></textarea></div></div><button class="button button-primary form-submit" type="submit">Trimite solicitarea <span>↗</span></button><p class="form-feedback" role="status" aria-live="polite"></p></form></div></section>'
  }
};

function pageHero(data) {
  return '<section class="page-hero"><div class="container"><p class="eyebrow">' + data.kicker + '</p><h1>' + data.title + '</h1><p>' + data.intro + '</p><div class="breadcrumbs"><a href="#/">Acasă</a> &nbsp; / &nbsp; ' + data.kicker + '</div></div></section>';
}

function render() {
  const route = (location.hash.replace(/^#\/?/, "").split("#")[0] || "home");
  const page = pages[route];
  pageRoot.innerHTML = page ? pageHero(page) + page.body + ctaBand() : homePage();
  document.querySelectorAll("[data-link]").forEach(function(link) {
    link.classList.toggle("active", link.getAttribute("data-link") === route);
  });
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  const form = document.querySelector(".quote-form");
  if (form) form.addEventListener("submit", async function(event) {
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
  if (location.hash.indexOf("#") > 1) {
    const targetId = location.hash.split("#").pop();
    setTimeout(function() {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  } else window.scrollTo(0, 0);
}

document.querySelector(".menu-toggle").addEventListener("click", function() {
  const menu = document.querySelector(".main-nav");
  const open = menu.classList.toggle("open");
  this.setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", render);
document.getElementById("year").textContent = new Date().getFullYear();
render();
