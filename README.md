# ACSR Interlogistics — site static

Site de prezentare în română, realizat cu HTML, CSS și JavaScript simplu. Include pagini despre companie, transporturi, servicii, tipuri de marfă, contact, toate țările europene (cu destinații transcontinentale și din Caucaz) și destinații selectate din Asia, America și Africa.

## Rute și SEO

- Paginile folosesc adrese curate, precum `/prezentare` și `/destinatii/europa/belgia`.
- `wrangler.jsonc` configurează fișierele statice și fallback-ul SPA, astfel încât paginile să se deschidă și prin acces direct sau refresh.
- `sitemap.xml` enumeră paginile publice; `robots.txt` îl indică motoarelor de căutare.
- Titlul, descrierea, adresa canonical și datele structurate se actualizează pentru fiecare pagină.

## Formularul Web3Forms

Formularul de ofertă trimite din browser prin Web3Forms, fără server propriu. Cheia de acces este folosită de formularul existent; verifică în contul Web3Forms că notificările ajung la adresa dorită și că domeniul public este autorizat.

## Publicare pe Cloudflare

Repository-ul este pregătit pentru publicarea statică prin `npx wrangler deploy`, conform configurației din `wrangler.jsonc`. Fișierele de control și README-ul sunt excluse din activele publice prin `.assetsignore`. Dacă repository-ul este conectat la Workers Builds, un push pe ramura configurată pornește publicarea automată.

## Actualizare conținut

- Paginile și textele se modifică în `app.js`.
- Aspectul și comportamentul responsive se modifică în `styles.css`.
- Numerele de telefon sunt definite în `app.js` și apar în bara de sus, pagina de contact și footer.
- Imaginile demo sunt în `assets/`.
