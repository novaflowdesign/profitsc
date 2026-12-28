# Profit S.C. – strona wizytówka (producent mebli na wymiar, Chrzanów)

Pełny brief: `BRIEF.md` (poza repo). Strategia i układy: `notatki/` (poza repo).

## Ustalenia
- Cel: zapytania o wycenę (formularz, telefon). Główny filar to **firmy** (gabinety stomatologiczne i lekarskie), potem dom.
- Domena: `https://profit-sc.eu` (bez www). Główny tel. **605 090 322**, drugi 605 999 919, trzeci 724 244 242 tylko w kontakcie. E-mail: projektyprofitsc@gmail.com.
- Układ strony głównej: **B „Portfolio studia”**: duże zdjęcia z konkretnymi podpisami, tekst nigdy na zdjęciu.
- Fonty: Instrument Serif (tylko nagłówki ≥ 32 px) + Manrope, lokalnie w `public/fonts/`.
- Kolory: tło `#FAF8F5`, piasek `#E9E3D9`, tekst `#222120`, drugorzędny `#5E5A54`, akcent `#B3261E` (jedyny akcent). Kolory logo tylko w logo.
- Logo: znak narysowany w SVG (`src/components/Logo.astro`), napis składany Manrope. Brak wektora od klienta.
- Menu: Dla firm · Dla domu · Realizacje · O firmie · Kontakt + [Wycena]. Na telefonie stały pasek Zadzwoń / Wycena.
- Mapa strony i adresy: `notatki/strategia.md` (sekcje 3–4). Krótkie adresy bez polskich znaków, z ukośnikiem na końcu.
- Formularz: PHP + PHPMailer SMTP (konfigurowalny nadawca), honeypot, czas wypełnienia, limit IP, ALTCHA. Bez Cloudflare.
- Analityka: Google Ads + GA4 dopiero po zgodzie (Consent Mode v2). Własny baner po polsku.

## Zasady
- Nie wymyślać faktów, liczb, opinii, realizacji ani cen. Braki: `[DO UZUPEŁNIENIA]` (komponent `Todo`). Build produkcyjny ma się wywrócić, jeśli w `dist/` zostanie ten znacznik.
- Fakty ze starej strony (od 2001, wspólnicy, NIP, referencje, cytaty) są **do potwierdzenia przez klienta** przed produkcją.
- Bez gradientów, bez rzędów identycznych kart z ikonami, bez haseł typu „najwyższa jakość”.
- Animacje subtelne, wyłączone przy `prefers-reduced-motion`. WCAG 2.2 AA, Lighthouse mobile 95+.
- Linki wewnętrzne zawsze przez `href()` z `src/lib/url.ts` (obsługa `base` na Pages).
- Przed commitem: `npm run build` i sprawdzenie wyniku. Commit/push dopiero po akceptacji użytkownika.

## Build
- `npm run build:preview`: GitHub Pages, base `/profitsc/`, `noindex`, formularz nieaktywny.
- `npm run build:production`: Zenbox, base `/`, sitemap, PHP, `.htaccess`.
