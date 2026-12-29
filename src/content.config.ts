import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Nowa realizacja = nowy folder: src/content/realizacje/<adres>/index.md + zdjęcia w tym folderze.
const realizacje = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/realizacje' }),
  schema: ({ image }) =>
    z.object({
      tytul: z.string(), // np. „Gabinet stomatologiczny z sterylizatornią”
      grupa: z.enum(['firma', 'dom']),
      kategoria: z.enum(['stomatologia', 'gabinet-lekarski', 'salon', 'recepcja', 'biuro', 'hotel-instytucja', 'kuchnia', 'szafa', 'lazienka', 'inne']),
      miasto: z.string(),
      rok: z.number().int().optional(),
      czas: z.string().optional(), // np. „5 tygodni od pomiaru do montażu”
      potrzeba: z.string(),
      rozwiazanie: z.string(),
      materialy: z.array(z.string()).default([]),
      efekt: z.string().optional(),
      okladka: image(),
      okladkaAlt: z.string(), // opis konkretnego mebla i miejsca
      zdjecia: z.array(z.object({ src: image(), alt: z.string(), para: z.enum(['wizualizacja', 'realizacja']).optional() })).default([]),
      wyrozniona: z.boolean().default(false), // pokazuj na stronie głównej
      kolejnosc: z.number().default(100),
      zgodaKlienta: z.boolean(), // zgoda na publikację nazwy/zdjęć
    }),
});

// Poradnik = plik src/content/poradniki/<adres>.md. Treść w Markdownie, braki jako <mark class="todo">[DO UZUPEŁNIENIA: …]</mark>.
const poradniki = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/poradniki' }),
  schema: z.object({
    tytul: z.string(), // H1
    tytulSeo: z.string(), // <title>
    opis: z.string(), // meta description
    lead: z.string(),
    grupa: z.enum(['firma', 'dom']),
    usluga: z.string(), // adres strony usługi, np. /meble-do-gabinetu-stomatologicznego/
    data: z.coerce.date(),
    kolejnosc: z.number().default(100),
  }),
});

export const collections = { realizacje, poradniki };
