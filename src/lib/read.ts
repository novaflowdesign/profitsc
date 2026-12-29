/** Szacowany czas czytania w minutach (ok. 200 słów na minutę). */
export const readingMinutes = (text = '') => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
