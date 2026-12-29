# Realizacje

Każda realizacja to folder: `<adres-bez-polskich-znakow>/index.md` + zdjęcia obok. Pola: `src/content.config.ts`.

Treść pod nagłówkiem (`---`) to notatki robocze: nie jest wyświetlana na stronie. Opis dla klientów idzie w polach `potrzeba`, `rozwiazanie`, `efekt`.
Build produkcyjny nie przejdzie, dopóki realizacja nie ma `zgodaKlienta: true` i uzupełnionych pól.
