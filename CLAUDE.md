# Profit S.C. – strona wizytówka (producent mebli na wymiar, Chrzanów)

Pełny brief: `BRIEF.md` (poza repo). Strategia i układy: `notatki/` (poza repo).

## Ustalenia
- Cel: zapytania o wycenę (formularz, telefon). Główny filar to **firmy** (gabinety stomatologiczne i lekarskie), potem dom.
- Domena: `https://profit-sc.eu` (bez www). Główny tel. **605 090 322**, drugi 605 999 919, trzeci 724 244 242 tylko w kontakcie. E-mail: projektyprofitsc@gmail.com.
- Kierunek wizualny (zmiana z 2026-12-28 po porównaniu z meblemorawiec.pl): **czysty, minimalny premium**. Duże zdjęcia, biel, dużo powietrza, lekkie nagłówki, małe etykiety wersalikami z kreską akcentu, przyciski grafitowe wersalikami. Nie kopiujemy ich układu, tekstów ani kolorów (oni: brąz/złoto, tekst na zdjęciu).
- Hero: duże zdjęcie, tekst na białym panelu nachodzącym na zdjęcie (nigdy bezpośrednio na zdjęciu).
- Font: tylko Manrope (zmienny 200–800), lokalnie w `src/assets/fonts/`. Nagłówki 300, tekst 400.
- Kolory: biel `#FFFFFF`, tło sekcji `#F5F4F1`, linie `#E4E1DB`, tekst `#262624`, drugorzędny `#6B6862`, ciemne sekcje `#1B1B1A` (tekst `#B8B5AE`), akcent żółty z logo `#F9B233` (zmiana z 2026-12-29: czerwony kojarzył się z błędem) tylko jako kreski, podkreślenia, tła i wypełnienie przycisku z ciemnym tekstem, nigdy jako tekst na jasnym tle (kontrast 1,8:1); na ciemnym tle może być tekstem. Wyróżnienie tekstu: grafit + żółte podkreślenie (`hl`). Czerwony `#B3261E` (`error`) tylko dla błędów formularza.
- Zdjęcia: tymczasowo ze starej strony klienta (archive.org, `materialy/archiwum-zdjec/`), lekko odsycone. Wymiana na nowe zdjęcia od klienta = priorytet. Realizacje mają `zgodaKlienta: false`, dopóki klient nie potwierdzi.
- Logo: znak narysowany w SVG (`src/components/Logo.astro`), napis składany Manrope. Brak wektora od klienta.
- Menu: Dla firm · Dom i mieszkanie · Realizacje · O firmie · Kontakt + [Wycena]. Na telefonie stały pasek Zadzwoń / Wycena.
- Mapa strony i adresy: `notatki/strategia.md` (sekcje 3–4). Krótkie adresy bez polskich znaków, z ukośnikiem na końcu.
- Formularz: PHP + PHPMailer SMTP (konfigurowalny nadawca), honeypot, czas wypełnienia, limit IP, ALTCHA. Bez Cloudflare.
- Analityka: Google Ads + GA4 dopiero po zgodzie (Consent Mode v2). Własny baner po polsku.

## Zasady
- Nie wymyślać faktów, liczb, opinii, realizacji ani cen. Braki: `[DO UZUPEŁNIENIA]` (komponent `Todo`). Build produkcyjny ma się wywrócić, jeśli w `dist/` zostanie ten znacznik.
- Fakty ze starej strony (od 2001, wspólnicy, NIP, referencje, cytaty) są **do potwierdzenia przez klienta** przed produkcją.
- Bez gradientów, bez rzędów identycznych kart z ikonami, bez haseł typu „najwyższa jakość”.
- Animacje subtelne, wyłączone przy `prefers-reduced-motion`. WCAG 2.2 AA, Lighthouse mobile 95+.
- Linki wewnętrzne zawsze przez `href()` z `src/lib/url.ts` (obsługa `base` na Pages).
- Przed commitem: `npm run build` i sprawdzenie wyniku. Po udanym buildzie od razu commit i push na `main` (podgląd się aktualizuje), bez pytania o zgodę (decyzja użytkownika z 2026-12-29). Paczka produkcyjna i wdrożenie na Zenbox nadal tylko na wyraźne polecenie.

## Struktura
- Tytuły stron: w `title` tylko część strony, bez marki. `Base.astro` dokłada z przodu „Profit S.C. | ” (decyzja użytkownika z 2026-12-29).
- Strona główna, sekcja „Specjalizacje”: gabinety (duży kafel), kuchnie, szafy, łazienki. Zdjęcia w `src/assets/specjalizacje/` z `materialy/realizacje/`; gabinet tymczasowo zdjęciem recepcji.
- Treść usług: `src/lib/services.ts` (szablon `src/pages/[usluga].astro`, huby przez `src/components/Hub.astro`).
- Poradniki: `src/content/poradniki/*.md` (wartości we frontmatterze w cudzysłowach; braki jako `<mark class="todo">[DO UZUPEŁNIENIA: …]</mark>`; linki wewnętrzne od `/`, prefiks podglądu dodaje szablon).
- Menu: „Dla firm” i „Dom i mieszkanie” mają rozwijane podmenu (lista z `servicesBusiness` / `servicesHome` w `site.ts`).
- Serwer: `server/` (formularz PHP, ALTCHA, PHPMailer w `_lib/`, szablon `.htaccess`, przykład konfiguracji). Kopiowane do `dist/` tylko w buildzie produkcyjnym (`scripts/production.mjs`).
- Analityka: identyfikatory w `analytics` w `src/lib/site.ts`; baner `src/components/Consent.astro`.
- Wdrożenie: `WDROZENIE.md`.

## Build
- `npm run build:preview`: GitHub Pages, base `/profitsc/`, `noindex`, formularz nieaktywny.
- `npm run build:production`: Zenbox, base `/`, sitemap, PHP, `.htaccess`, kontrola braków, ZIP w `release/`.
- `npm run build:production:draft`: to samo bez ZIP, przechodzi mimo braków (tylko testy lokalne).
