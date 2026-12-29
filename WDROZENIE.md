# Wdrożenie na Zenbox

## 1. Paczka
GitHub → Actions → **Paczka produkcyjna (Zenbox)** → Run workflow. Po zakończeniu pobierz `profit-sc-public_html` z sekcji Artifacts.
Lokalnie: `npm run build:production` (plik w `release/`).

Build się nie uda i nie powstanie paczka, jeśli na stronie zostały znaczniki `[DO UZUPEŁNIENIA]`, któraś realizacja nie ma `zgodaKlienta: true` albo został ślad wersji podglądowej. Plików z podglądu (GitHub Pages) nie wolno wgrywać na serwer.

## 2. Serwer (raz)
1. Panel Zenbox: PHP **8.1 lub nowsze** dla domeny, certyfikat SSL (Let's Encrypt) włączony.
2. Skopiuj `server/formularz-config.example.php` jako **`/domains/profit-sc.eu/formularz-config.php`** (katalog NAD `public_html`) i wpisz dane SMTP, odbiorcę i `SECRET_KEY`. Uprawnienia 600.
3. Gmail jako nadawca: weryfikacja dwuetapowa na koncie i hasło aplikacji (Konto Google → Bezpieczeństwo → Hasła aplikacji). `MAIL_FROM` = ten sam adres co `SMTP_USER`.
4. Formularz sam utworzy katalog `/domains/profit-sc.eu/formularz-dane/` (limit zapytań, zużyte zadania ALTCHA). Nie zawiera adresów IP wprost, tylko skróty, usuwane po 24 h.

## 3. Wgranie
1. Zrób kopię obecnego `public_html` (Menedżer plików → spakuj).
2. Wyczyść `public_html` i rozpakuj tam paczkę (z ukrytym plikiem `.htaccess`).
3. `.htaccess` przekierowuje na `https://profit-sc.eu`. Na tymczasowym adresie Zenboxa strona będzie przekierowywać na domenę, to normalne.

## 4. Test po wdrożeniu
- `https://www.profit-sc.eu/` i `http://profit-sc.eu/` → przekierowanie na `https://profit-sc.eu/`.
- Stare adresy, np. `/meble-chrzanow` → `/`, `/realizacje/kuchnie/` → `/kuchnie-na-wymiar/`, `/hello-world/` → 410.
- `/_lib/common.php` i `/.htaccess` → 403.
- Formularz: wysłać testowe zapytanie, sprawdzić skrzynkę i przekierowanie na `/dziekujemy/`.
- Nagłówki: https://securityheaders.com, CSP bez błędów w konsoli przeglądarki (także po zgodzie na cookies).
- Google Search Console: dodać domenę, zgłosić `https://profit-sc.eu/sitemap.xml`.

## Wycofanie
Wgraj z powrotem kopię `public_html` z kroku 3.1.
