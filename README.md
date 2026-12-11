# ACSR Interlogistics — site static

Site de prezentare în română: Acasă, Despre noi, Transporturi, Servicii, Destinații, Ce transportăm și Contact. Nu folosește un framework sau un build.

## Formularul Web3Forms

Formularul de ofertă este pregătit pentru Web3Forms și trimite din browser, fără server propriu.

1. Creează un Access Key în contul Web3Forms, cu adresa unde vrei să primești solicitările.
2. În `app.js`, caută `PUNE_AICI_CHEIA_WEB3FORMS` și înlocuiește placeholderul cu cheia ta.
3. Publică din nou site-ul; testarea trimiterii trebuie făcută după ce site-ul este găzduit.

## Publicare pe Cloudflare Pages prin GitHub

1. Fă push pe GitHub cu fișierele proiectului.
2. În Cloudflare, deschide **Workers & Pages** și creează un proiect **Pages** din GitHub.
3. Alege repository-ul și configurează: production branch `main`, framework preset `None`, build command `exit 0`, build output directory `.`.
4. Apasă **Save and Deploy**. Pagina principală este `index.html`, aflat în rădăcina repository-ului.

După conectarea GitHub, push-urile noi se publică automat. Hostingul fișierelor statice Cloudflare Pages nu cere un server sau un plan Pro.

## Înainte de lansare

- Înlocuiește telefonul, emailul, locația și programul demo cu datele firmei.
- Verifică textele și serviciile în `app.js`, culorile și aspectul în `styles.css`.
- Imaginile demo generate se află în `assets/`.
- Unele subdomenii gratuite de hosting pot fi respinse de protecțiile Web3Forms. Dacă formularul nu trimite de pe adresa `*.pages.dev`, verifică politica lor de domenii; poate fi nevoie de un domeniu propriu și aprobarea Web3Forms.
