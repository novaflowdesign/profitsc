/** Pole ze znacznikiem braku nie jest wyświetlane (brak zostaje w pliku źródłowym). */
export const hasTodo = (s?: string) => !s || s.includes('[DO UZUPEŁNIENIA');
export const city = (m: string) => (hasTodo(m) ? '' : m);
