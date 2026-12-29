<?php
// PRZYKŁAD. Skopiuj jako formularz-config.php do katalogu NAD public_html:
//   /domains/profit-sc.eu/formularz-config.php
// i wpisz prawdziwe dane. Tego pliku nie wrzucaj do repozytorium ani do paczki ZIP.
// Uprawnienia: 600 (czyta tylko właściciel).

return [
    // Serwer poczty wychodzącej (SMTP).
    // Gmail: smtp.gmail.com, port 587, tls. Wymaga weryfikacji dwuetapowej i „hasła aplikacji”.
    // Skrzynka w Zenbox: dane z panelu (serwer, port 465 + ssl albo 587 + tls).
    'SMTP_HOST'   => 'smtp.gmail.com',
    'SMTP_PORT'   => 587,
    'SMTP_SECURE' => 'tls',               // 'tls' (port 587) albo 'ssl' (port 465)
    'SMTP_USER'   => 'adres@gmail.com',
    'SMTP_PASS'   => 'WPISZ-HASLO-APLIKACJI',

    // Nadawca wiadomości. Przy Gmailu musi to być ten sam adres co SMTP_USER.
    'MAIL_FROM'      => 'adres@gmail.com',
    'MAIL_FROM_NAME' => 'Strona Profit S.C.',

    // Odbiorca zapytań (może być kilka: ['a@x.pl', 'b@x.pl']).
    'MAIL_TO' => ['projektyprofitsc@gmail.com'],

    // Losowy ciąg min. 32 znaki (podpisy ALTCHA i skróty IP). Wygeneruj np.:
    //   php -r "echo bin2hex(random_bytes(32));"
    'SECRET_KEY' => 'WPISZ-LOSOWY-CIAG-MIN-32-ZNAKI',

    // Opcjonalne (wartości domyślne):
    // 'RATE_LIMIT_PER_HOUR' => 5,          // zapytań z jednego IP na godzinę
    // 'MIN_SECONDS' => 3,                  // minimalny czas wypełniania formularza
    // 'DATA_DIR' => '/domains/profit-sc.eu/formularz-dane',  // poza public_html
];
