import { company } from './site';
// Treść podstron usług. Jeden obiekt = jedna podstrona (jedna fraza główna, patrz notatki/strategia.md).
// Zasada: piszemy, jak podchodzimy do tematu i od czego coś zależy. Konkrety firmy (czas, gwarancja,
// materiały, z których naprawdę korzysta, ceny) mają `todo`, dopóki klient ich nie potwierdzi.

export type Kategoria =
  | 'stomatologia' | 'gabinet-lekarski' | 'salon' | 'recepcja' | 'biuro' | 'hotel-instytucja'
  | 'kuchnia' | 'szafa' | 'lazienka' | 'inne';

export interface Item { t: string; d: string }
export interface Faq { q: string; a?: string; todo?: string }

export interface Service {
  slug: string;
  grupa: 'firma' | 'dom';
  /** Kategorie realizacji pokazywane na tej stronie. */
  kategorie: Kategoria[];
  label: string; // krótka nazwa (okruszki, menu w stopce)
  title: string; // <title>
  description: string; // meta description
  eyebrow: string;
  h1: string;
  lead: string;
  forWho: string[];
  scopeTitle: string;
  scope: Item[];
  materials: Item[];
  materialsTodo?: string;
  extraTitle?: string;
  extra?: Item[];
  priceFactors: string[];
  faq: Faq[];
  fallback: 'gabinet' | 'kuchnia' | 'recepcja';
  /** Typ usługi do schema.org Service. */
  serviceType: string;
}

const faqCommonFirma: Faq[] = [
  { q: 'Czy wystawiacie fakturę VAT?', todo: 'potwierdzić; zaliczka i etapy płatności' },
  { q: 'Jaką dajecie gwarancję?', todo: 'okres i zakres gwarancji, serwis po montażu' },
];
const faqCommonDom: Faq[] = [
  { q: 'Czy pomiar i projekt są płatne?', todo: 'czy płatne, czy wliczane w cenę zamówienia' },
  { q: 'Jaką dajecie gwarancję?', todo: 'okres i zakres gwarancji, serwis po montażu' },
];

export const services: Service[] = [
  {
    slug: 'meble-do-gabinetu-stomatologicznego',
    grupa: 'firma',
    kategorie: ['stomatologia'],
    label: 'Gabinety stomatologiczne',
    title: 'Meble do gabinetu stomatologicznego na wymiar',
    description: 'Zabudowa gabinetu stomatologicznego, sterylizatorni i recepcji na wymiar. Blaty i fronty łatwe do dezynfekcji, projekt pod unit i sprzęt. Producent z Chrzanowa.',
    eyebrow: 'Dla gabinetów stomatologicznych',
    h1: 'Meble do gabinetu stomatologicznego na wymiar',
    lead: 'Zabudowa stanowiska, sterylizatorni i recepcji od jednego wykonawcy. Projektujemy pod unit, sprzęt i sposób pracy z asystą, a potem produkujemy i montujemy.',
    forWho: [
      'nowy gabinet urządzany od zera, także w lokalu po adaptacji',
      'gabinet, który dokłada kolejne stanowisko albo wymienia zużytą zabudowę',
      'klinika z kilkoma gabinetami, która chce jednolitych mebli we wszystkich pomieszczeniach',
      'gabinet, który potrzebuje tylko nowej sterylizatorni albo recepcji',
    ],
    scopeTitle: 'Co wykonujemy w gabinecie stomatologicznym',
    scope: [
      { t: 'Zabudowa przy stanowisku', d: 'Ciągi szafek z szufladami na narzędzia i materiały, ze zlewem i miejscem na sprzęt. Rozplanowane tak, żeby lekarz i asysta mieli wszystko w zasięgu ręki.' },
      { t: 'Sterylizatornia', d: 'Podział na strefę brudną i czystą, miejsce na autoklaw, myjkę, zgrzewarkę i pakiety. Blat i zlew dobrane do codziennej pracy z wodą i środkami dezynfekcyjnymi.' },
      { t: 'Recepcja i poczekalnia', d: 'Lada recepcyjna z miejscem na komputer, drukarkę i dokumenty, z obniżonym fragmentem dla osoby na wózku. Zabudowy i siedziska w poczekalni.' },
      { t: 'Zaplecze i szatnia', d: 'Szafy ubraniowe dla personelu, szafy na zapasy materiałów i dokumentację, aneks socjalny.' },
    ],
    materials: [
      { t: 'Blaty', d: 'Gładkie i nienasiąkliwe: konglomerat kwarcowy, spiek, płyta kompaktowa HPL albo stal nierdzewna. Dobieramy je do miejsca: inny blat przy zlewie w sterylizatorni, inny w recepcji.' },
      { t: 'Fronty', d: 'Gładkie powierzchnie bez frezów, w których zbiera się brud: płyta laminowana o podwyższonej odporności albo fronty lakierowane.' },
      { t: 'Krawędzie i łączenia', d: 'Krawędzie oklejone szczelnie, łączenie blatu ze ścianą i przy zlewie uszczelnione, żeby woda nie dostawała się do płyty.' },
      { t: 'Okucia', d: 'Szuflady na pełny wysuw z cichym domykiem, uchwyty łatwe do przetarcia albo frezowane w froncie.' },
    ],
    materialsTodo: 'potwierdzić materiały i producentów okuć, z których korzystacie',
    extraTitle: 'O czym myślimy przy projekcie',
    extra: [
      { t: 'Unit i przyłącza', d: 'Projekt zaczynamy od położenia unitu, przyłączy wody, odpływu, prądu i sprężonego powietrza. Meble mają je obejść, a nie zasłonić.' },
      { t: 'Ruch lekarza i asysty', d: 'Szuflady z najczęściej używanymi rzeczami trafiają tam, gdzie siedzi asysta. Nic nie wymaga obchodzenia fotela.' },
      { t: 'Sprzęt w zabudowie', d: 'Autoklaw i myjka potrzebują wentylacji i dostępu serwisowego. Zostawiamy na nie miejsce z odpowiednim odstępem.' },
    ],
    priceFactors: [
      'liczba stanowisk i długość zabudowy',
      'materiał blatów: konglomerat i spiek kosztują więcej niż płyta HPL',
      'liczba szuflad i rodzaj okuć',
      'nietypowe elementy: zabudowa sprzętu, przeszklenia, podświetlenie',
      'czy zamówienie obejmuje też recepcję, poczekalnię i zaplecze',
      'termin i warunki montażu, np. praca po godzinach przyjęć',
    ],
    faq: [
      { q: 'Czy dopasujecie meble do konkretnego unitu?', a: 'Tak, projekt zaczyna się od rozmieszczenia unitu, przyłączy i sprzętu. Prześlij model unitu i rzut gabinetu, jeśli je masz, a resztę ustalimy przy pomiarze.' },
      { q: 'Czy możecie montować, gdy gabinet przyjmuje pacjentów?', todo: 'montaż po godzinach, w weekend, etapami; ile trwa montaż jednego gabinetu' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od akceptacji projektu do montażu' },
      { q: 'Czy pracujecie poza Małopolską?', a: 'Tak, zabudowy gabinetów realizujemy także dalej od Chrzanowa. Koszt i termin dojazdu podajemy w wycenie.' },
      ...faqCommonFirma,
    ],
    fallback: 'gabinet',
    serviceType: 'Meble do gabinetu stomatologicznego na wymiar',
  },
  {
    slug: 'meble-do-gabinetu-lekarskiego',
    grupa: 'firma',
    kategorie: ['gabinet-lekarski'],
    label: 'Gabinety lekarskie i przychodnie',
    title: 'Meble do gabinetu lekarskiego na wymiar',
    description: 'Meble medyczne na wymiar do gabinetów lekarskich, zabiegowych i przychodni. Powierzchnie łatwe do dezynfekcji, zabudowy pod sprzęt, recepcje. Projekt i montaż.',
    eyebrow: 'Dla gabinetów lekarskich i przychodni',
    h1: 'Meble do gabinetu lekarskiego i przychodni na wymiar',
    lead: 'Zabudowy gabinetów lekarskich, zabiegowych i rehabilitacji, recepcje i zaplecze. Meble z powierzchni, które znoszą codzienną dezynfekcję, zaprojektowane pod konkretne pomieszczenie.',
    forWho: [
      'gabinety lekarskie i specjalistyczne: ginekologia, okulistyka, dermatologia, pediatria',
      'gabinety zabiegowe i punkty pobrań',
      'przychodnie i centra medyczne z kilkoma gabinetami i rejestracją',
      'gabinety fizjoterapii i rehabilitacji',
    ],
    scopeTitle: 'Co wykonujemy w gabinetach i przychodniach',
    scope: [
      { t: 'Zabudowa gabinetu', d: 'Szafki ze zlewem, blat roboczy, szafy na leki i materiały opatrunkowe, miejsce na sprzęt diagnostyczny i biurko lekarza.' },
      { t: 'Gabinet zabiegowy', d: 'Ciągi szafek z blatem łatwym do dezynfekcji, szuflady z przegrodami, zabudowa lodówki na leki.' },
      { t: 'Rejestracja', d: 'Lada recepcyjna dla jednej lub kilku osób, z obniżonym fragmentem dla osoby na wózku i miejscem na dokumentację.' },
      { t: 'Zaplecze', d: 'Szatnie personelu, pokój socjalny, szafy na dokumenty i zapasy.' },
    ],
    materials: [
      { t: 'Blaty', d: 'Nienasiąkliwe i odporne na środki dezynfekcyjne: płyta kompaktowa HPL, konglomerat, spiek albo stal nierdzewna przy stanowiskach mokrych.' },
      { t: 'Fronty', d: 'Gładkie, bez frezów i ozdobnych profili: płyta laminowana o podwyższonej odporności albo fronty lakierowane.' },
      { t: 'Krawędzie', d: 'Szczelnie oklejone krawędzie i uszczelnione łączenia przy zlewach.' },
      { t: 'Okucia', d: 'Ciche prowadnice, szuflady na pełny wysuw, zamki w szafach na leki.' },
    ],
    materialsTodo: 'potwierdzić materiały i producentów okuć, z których korzystacie',
    priceFactors: [
      'liczba gabinetów i długość zabudowy w każdym z nich',
      'materiał blatów i frontów',
      'liczba szuflad, zamków i elementów specjalnych',
      'czy zamówienie obejmuje rejestrację i zaplecze',
      'warunki i termin montażu',
    ],
    faq: [
      { q: 'Czy możecie urządzić całą przychodnię naraz?', a: 'Tak, możemy przygotować jeden projekt dla wszystkich pomieszczeń, z jednakowymi materiałami i jednym harmonogramem montażu.', todo: 'potwierdzić; czy montaż etapami' },
      { q: 'Czy montujecie bez zamykania przychodni?', todo: 'montaż po godzinach, w weekend, etapami' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od akceptacji projektu do montażu' },
      ...faqCommonFirma,
    ],
    fallback: 'gabinet',
    serviceType: 'Meble medyczne na wymiar',
  },
  {
    slug: 'meble-do-salonu-kosmetycznego',
    grupa: 'firma',
    kategorie: ['salon'],
    label: 'Salony kosmetyczne',
    title: 'Meble do salonu kosmetycznego na wymiar',
    description: 'Meble do salonu kosmetycznego i gabinetu kosmetologii na wymiar: recepcja, stanowiska, szafki na kosmetyki i sprzęt, ekspozycja produktów. Projekt i montaż.',
    eyebrow: 'Dla salonów kosmetycznych',
    h1: 'Meble do salonu kosmetycznego na wymiar',
    lead: 'Recepcja, stanowiska pracy, szafki na kosmetyki i ekspozycja produktów w jednym projekcie. Meble, które dobrze wyglądają dla klientek i są praktyczne dla zespołu.',
    forWho: [
      'salony kosmetyczne i gabinety kosmetologii',
      'salony fryzjerskie i barberskie',
      'studia stylizacji paznokci i rzęs',
      'gabinety medycyny estetycznej',
    ],
    scopeTitle: 'Co wykonujemy w salonie',
    scope: [
      { t: 'Recepcja', d: 'Lada w charakterze salonu, z miejscem na terminal, komputer i drobną sprzedaż.' },
      { t: 'Stanowiska', d: 'Toaletki, stanowiska do manicure i zabiegów, szafki z szufladami na narzędzia i kosmetyki.' },
      { t: 'Ekspozycja produktów', d: 'Regały i półki na kosmetyki do sprzedaży, z podświetleniem.' },
      { t: 'Zaplecze', d: 'Szafy na ręczniki i zapasy, miejsce na pralkę i suszarkę, aneks dla personelu.' },
    ],
    materials: [
      { t: 'Blaty i powierzchnie robocze', d: 'Odporne na kosmetyki, aceton i środki dezynfekcyjne: płyta HPL, konglomerat albo spiek.' },
      { t: 'Fronty', d: 'Płyta laminowana, lakier albo fornir w części reprezentacyjnej. Dobieramy je do wystroju salonu.' },
      { t: 'Oświetlenie', d: 'Podświetlenie półek i luster, z zasilaczami ukrytymi w zabudowie.' },
    ],
    materialsTodo: 'potwierdzić materiały, z których korzystacie',
    priceFactors: [
      'liczba stanowisk',
      'rodzaj frontów i blatów',
      'oświetlenie i elementy dekoracyjne',
      'czy zamówienie obejmuje recepcję i zaplecze',
    ],
    faq: [
      { q: 'Czy pomożecie dobrać wygląd mebli do wnętrza?', a: 'Tak, w projekcie pokazujemy materiały i kolory frontów na tle całego wnętrza. Jeśli pracujesz z architektem, robimy meble według jego projektu.' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od akceptacji projektu do montażu' },
      ...faqCommonFirma,
    ],
    fallback: 'recepcja',
    serviceType: 'Meble do salonu kosmetycznego na wymiar',
  },
  {
    slug: 'lady-recepcyjne',
    grupa: 'firma',
    kategorie: ['recepcja'],
    label: 'Lady recepcyjne',
    title: 'Lady recepcyjne na wymiar',
    description: 'Lady recepcyjne na wymiar do przychodni, gabinetów, salonów, biur i hoteli. Projekt pod wnętrze, obniżony blat dla osoby na wózku, miejsce na sprzęt, montaż.',
    eyebrow: 'Recepcje',
    h1: 'Lady recepcyjne na wymiar',
    lead: 'Recepcja to pierwsze, co widzi klient lub pacjent. Projektujemy ladę pod wnętrze, liczbę stanowisk i sprzęt, z obniżonym blatem dla osoby na wózku.',
    forWho: [
      'przychodnie, gabinety stomatologiczne i lekarskie',
      'salony kosmetyczne i fryzjerskie',
      'hotele i pensjonaty',
      'biura, kancelarie i urzędy',
    ],
    scopeTitle: 'Jak projektujemy ladę recepcyjną',
    scope: [
      { t: 'Kształt i wymiary', d: 'Prosta, w kształcie litery L albo U, z łukiem. Dopasowana do wejścia, ścieżek ruchu i liczby osób, które przy niej pracują.' },
      { t: 'Strona klienta', d: 'Nadstawka na wysokości wygodnej dla osoby stojącej i obniżony fragment dla osoby na wózku.' },
      { t: 'Strona recepcji', d: 'Blat roboczy, szuflady, szafki na dokumenty, miejsce na komputer, drukarkę i terminal, przepusty na kable.' },
      { t: 'Wykończenie', d: 'Logo, podświetlenie, przeszklenia albo panele frontowe w materiale pasującym do wnętrza.' },
    ],
    materials: [
      { t: 'Blat i nadstawka', d: 'Konglomerat, spiek, HPL albo fornir. Na nadstawce, której klienci dotykają najczęściej, dobieramy materiał odporny na zarysowania.' },
      { t: 'Fronty i panele', d: 'Płyta laminowana, lakier, fornir albo panele frezowane.' },
      { t: 'Elektryka', d: 'Przepusty i kanały na kable, miejsce na listwę zasilającą, oświetlenie LED.' },
    ],
    materialsTodo: 'potwierdzić materiały, z których korzystacie',
    priceFactors: [
      'długość i kształt lady (łuki są droższe niż proste odcinki)',
      'liczba stanowisk po stronie recepcji',
      'materiał blatu, nadstawki i frontów',
      'podświetlenie, logo i inne elementy dekoracyjne',
    ],
    faq: [
      { q: 'Jaka powinna być wysokość lady recepcyjnej?', a: 'Blat roboczy recepcji ma zwykle wysokość biurka, a nadstawka od strony klienta jest wyżej, na wygodnej wysokości dla osoby stojącej. Fragment dla osoby na wózku musi być obniżony i mieć wolne miejsce na kolana. Dokładne wymiary ustalamy w projekcie.' },
      { q: 'Czy zrobicie ladę z logo firmy?', a: 'Tak, logo może być frezowane, podświetlane albo naklejone na panel frontowy. Sposób dobieramy do materiału lady.', todo: 'potwierdzić zakres (frezowanie, podświetlenie)' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od akceptacji projektu do montażu' },
      ...faqCommonFirma,
    ],
    fallback: 'recepcja',
    serviceType: 'Lady recepcyjne na wymiar',
  },
  {
    slug: 'meble-biurowe-na-wymiar',
    grupa: 'firma',
    kategorie: ['biuro'],
    label: 'Biura',
    title: 'Meble biurowe na wymiar Chrzanów',
    description: 'Meble biurowe na wymiar: biurka, zabudowy szafowe, sale konferencyjne, aneksy kuchenne i recepcje. Projekt pod biuro, produkcja w Chrzanowie, montaż.',
    eyebrow: 'Dla biur',
    h1: 'Meble biurowe na wymiar',
    lead: 'Biurka, szafy, sale spotkań i aneksy kuchenne dopasowane do pomieszczeń i liczby osób. Jeden projekt dla całego biura, jeden termin montażu.',
    forWho: [
      'biura firm, które się przeprowadzają albo rozbudowują',
      'kancelarie i gabinety, w których liczy się reprezentacyjny wygląd',
      'biura z nietypowymi pomieszczeniami: skosy, wnęki, filary',
      'sale konferencyjne i wykładowe',
    ],
    scopeTitle: 'Co wykonujemy w biurach',
    scope: [
      { t: 'Stanowiska pracy', d: 'Biurka pojedyncze i zespołowe, kontenery, przepusty na kable.' },
      { t: 'Zabudowy szafowe', d: 'Szafy na dokumenty i segregatory, zabudowy wnęk, szafy ubraniowe, zabudowy z zamkami.' },
      { t: 'Sale spotkań', d: 'Stoły konferencyjne, zabudowy z miejscem na ekran i sprzęt, sale wykładowe.' },
      { t: 'Aneks i recepcja', d: 'Aneksy kuchenne dla pracowników i lada recepcyjna przy wejściu.' },
    ],
    materials: [
      { t: 'Płyty', d: 'Płyta laminowana w wielu kolorach i strukturach, fornir w gabinetach i salach reprezentacyjnych.' },
      { t: 'Blaty biurek', d: 'Odporne na zarysowania, z oklejonymi krawędziami i przepustami na kable.' },
      { t: 'Okucia', d: 'Zamki, ciche prowadnice, zawiasy z domykiem.' },
    ],
    materialsTodo: 'potwierdzić materiały, z których korzystacie',
    priceFactors: [
      'liczba stanowisk i szaf',
      'materiał płyt i blatów',
      'liczba zamków i elementów specjalnych',
      'czy montaż musi się odbyć poza godzinami pracy',
    ],
    faq: [
      { q: 'Czy możecie zrobić meble według projektu architekta?', a: 'Tak, wykonujemy meble według gotowej dokumentacji. Przed produkcją sprawdzamy wymiary na miejscu.' },
      { q: 'Czy montujecie poza godzinami pracy biura?', todo: 'potwierdzić: wieczory, weekendy' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od akceptacji projektu do montażu' },
      ...faqCommonFirma,
    ],
    fallback: 'recepcja',
    serviceType: 'Meble biurowe na wymiar',
  },
  {
    slug: 'meble-hotelowe-i-dla-instytucji',
    grupa: 'firma',
    kategorie: ['hotel-instytucja'],
    label: 'Hotele, szkoły i urzędy',
    title: 'Meble hotelowe i dla instytucji na wymiar',
    description: 'Meble na wymiar dla hoteli, pensjonatów, szkół i urzędów: pokoje hotelowe, recepcje, sale, zabudowy biurowe. Seryjna produkcja według projektu i montaż.',
    eyebrow: 'Dla hoteli i instytucji',
    h1: 'Meble hotelowe i dla instytucji na wymiar',
    lead: 'Wyposażenie pokoi hotelowych, recepcji, sal i biur w budynkach publicznych. Produkujemy serię jednakowych mebli według projektu i montujemy je w ustalonym terminie.',
    forWho: [
      'hotele, pensjonaty i apartamenty na wynajem',
      'szkoły i przedszkola',
      'urzędy i instytucje publiczne',
      'zakłady pracy: biura, szatnie, pomieszczenia socjalne',
    ],
    scopeTitle: 'Co wykonujemy dla hoteli i instytucji',
    scope: [
      { t: 'Pokoje hotelowe', d: 'Wezgłowia, szafy, biurka, szafki nocne, zabudowy minibarów i bagażników. Ten sam zestaw w wielu pokojach.' },
      { t: 'Recepcje i strefy wspólne', d: 'Lady recepcyjne, zabudowy holi, baru i sal konferencyjnych.' },
      { t: 'Szkoły', d: 'Zabudowy sal lekcyjnych i pracowni, szafy na pomoce, ławki i siedziska.' },
      { t: 'Urzędy', d: 'Stanowiska obsługi klienta, zabudowy biurowe, szafy na dokumenty.' },
    ],
    materials: [
      { t: 'Płyty i fronty', d: 'Materiały odporne na intensywne użytkowanie: płyta laminowana, HPL na powierzchniach narażonych na uszkodzenia.' },
      { t: 'Okucia', d: 'Zawiasy i prowadnice przeznaczone do częstego otwierania, zamki.' },
    ],
    materialsTodo: 'potwierdzić materiały, z których korzystacie',
    extraTitle: 'Przy większych zamówieniach',
    extra: [
      { t: 'Prototyp pokoju', d: 'Przy serii pokoi hotelowych można zacząć od jednego wzorcowego pokoju i dopiero po jego akceptacji produkować resztę.', },
      { t: 'Harmonogram', d: 'Montaż planujemy tak, żeby wyłączać z użytku jak najmniej pokoi lub sal naraz.' },
      { t: 'Przetargi', d: 'Przygotowujemy wycenę według specyfikacji zamawiającego.' },
    ],
    priceFactors: [
      'liczba jednakowych zestawów (seria obniża koszt jednostkowy)',
      'materiały i okucia określone w specyfikacji',
      'termin i harmonogram montażu',
      'odległość od Chrzanowa',
    ],
    faq: [
      { q: 'Czy bierzecie udział w przetargach?', todo: 'potwierdzić; wymagane dokumenty' },
      { q: 'Czy montujecie w działającym hotelu lub szkole?', todo: 'montaż etapami, w ferie, poza sezonem' },
      { q: 'Ile trwa realizacja serii mebli?', todo: 'typowy czas dla np. 10 pokoi hotelowych' },
      ...faqCommonFirma,
    ],
    fallback: 'recepcja',
    serviceType: 'Meble hotelowe i dla instytucji na wymiar',
  },
  {
    slug: 'kuchnie-na-wymiar',
    grupa: 'dom',
    kategorie: ['kuchnia'],
    label: 'Kuchnie',
    title: 'Kuchnie na wymiar Chrzanów',
    description: 'Kuchnie na wymiar z Chrzanowa: pomiar, projekt, produkcja i montaż. Kuchnie z wyspą, w zabudowie do sufitu, w otwartym salonie. Dojazd w promieniu ok. 50 km.',
    eyebrow: 'Kuchnie na wymiar · Chrzanów',
    h1: 'Kuchnie na wymiar',
    lead: 'Kuchnia zaprojektowana pod Twoje pomieszczenie, sprzęt i sposób gotowania. Mierzymy, projektujemy, produkujemy w Chrzanowie i montujemy.',
    forWho: [
      'nowe mieszkanie lub dom, w którym kuchnia powstaje od zera',
      'wymiana starej kuchni przy remoncie',
      'kuchnia otwarta na salon, w której meble muszą pasować do strefy dziennej',
      'małe i nietypowe kuchnie: skosy, wnęki, krzywe ściany',
    ],
    scopeTitle: 'Co wykonujemy',
    scope: [
      { t: 'Kuchnie w każdym układzie', d: 'W jednym rzędzie, w kształcie litery L i U, z wyspą albo półwyspem.' },
      { t: 'Zabudowa sprzętu', d: 'Lodówka, piekarnik, zmywarka i ekspres w zabudowie, słupki z cargo i spiżarnią.' },
      { t: 'Zabudowa do sufitu', d: 'Szafki do samego sufitu albo z blendą, bez miejsca na kurz nad szafkami.' },
      { t: 'Strefa dzienna', d: 'Szafki RTV, regały i zabudowy w salonie dopasowane do kuchni.' },
    ],
    materials: [
      { t: 'Fronty', d: 'Płyta laminowana, lakier mat albo połysk, fornir, fronty ryflowane i frezowane.' },
      { t: 'Blaty', d: 'Laminowane, z konglomeratu, spieku albo drewna. Różnią się ceną, odpornością na gorące naczynia i wodę.' },
      { t: 'Okucia', d: 'Szuflady na pełny wysuw z cichym domykiem, kosze cargo, podnośniki szafek górnych, systemy narożne.' },
      { t: 'Oświetlenie', d: 'Listwy LED pod szafkami i w środku szuflad, z zasilaczami ukrytymi w zabudowie.' },
    ],
    materialsTodo: 'potwierdzić materiały i producentów okuć, z których korzystacie',
    priceFactors: [
      'długość zabudowy i liczba szafek',
      'materiał frontów: lakier i fornir kosztują więcej niż płyta laminowana',
      'materiał blatu',
      'liczba szuflad i rodzaj okuć (cargo, systemy narożne, podnośniki)',
      'oświetlenie i nietypowe elementy: wyspa, zabudowa do sufitu, przeszklenia',
    ],
    faq: [
      { q: 'Ile kosztuje kuchnia na wymiar?', a: 'Cena zależy od wymiarów, frontów, blatu i okuć. Dokładną wycenę przygotowujemy po pomiarze i wyborze materiałów.', todo: 'orientacyjne ceny „od”, jeśli klient chce je podawać' },
      { q: 'Kiedy zamówić pomiar w nowym mieszkaniu?', a: 'Najlepiej po tynkach i wylewkach, a przed ostatecznym rozprowadzeniem elektryki i wody. Wtedy gniazdka i przyłącza można jeszcze ustawić pod projekt kuchni.' },
      { q: 'Czy sprzęt AGD trzeba kupić przed projektem?', a: 'Warto znać przynajmniej modele sprzętu do zabudowy: lodówki, piekarnika i zmywarki. Ich wymiary wpływają na szafki.' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od pomiaru do montażu' },
      ...faqCommonDom,
    ],
    fallback: 'kuchnia',
    serviceType: 'Kuchnie na wymiar',
  },
  {
    slug: 'szafy-i-garderoby',
    grupa: 'dom',
    kategorie: ['szafa'],
    label: 'Szafy i garderoby',
    title: 'Szafy i garderoby na wymiar Chrzanów',
    description: 'Szafy wnękowe, przesuwne i garderoby na wymiar z Chrzanowa. Zabudowy pod skosy i do sufitu, wnętrza zaplanowane pod Twoje rzeczy. Pomiar, projekt i montaż.',
    eyebrow: 'Szafy na wymiar · Chrzanów',
    h1: 'Szafy i garderoby na wymiar',
    lead: 'Szafy wnękowe, przesuwne i garderoby, które wypełniają miejsce od podłogi do sufitu. Wnętrze planujemy pod to, co naprawdę będziesz w nich trzymać.',
    forWho: [
      'wnęki, w które nie pasuje żadna gotowa szafa',
      'poddasza ze skosami',
      'osobne pomieszczenie na garderobę',
      'przedpokoje i zabudowy pod schodami',
    ],
    scopeTitle: 'Co wykonujemy',
    scope: [
      { t: 'Szafy wnękowe', d: 'Z drzwiami przesuwnymi albo uchylnymi, od podłogi do sufitu.' },
      { t: 'Garderoby', d: 'Otwarte albo zamknięte, z drążkami, półkami, szufladami i miejscem na buty.' },
      { t: 'Zabudowy pod skosami', d: 'Szafy i szuflady dopasowane do kąta dachu.' },
      { t: 'Przedpokój', d: 'Szafy na kurtki i buty, ławki, lustra, zabudowy pod schodami.' },
    ],
    materials: [
      { t: 'Fronty i drzwi', d: 'Płyta laminowana, lakier, lustro, szkło lakierowane albo fornir.' },
      { t: 'Systemy przesuwne', d: 'Drzwi przesuwne z cichym domykiem, prowadzone górą albo dołem.' },
      { t: 'Wnętrze', d: 'Wysuwane kosze i spodniarki, szuflady z cichym domykiem, podświetlenie po otwarciu drzwi.' },
    ],
    materialsTodo: 'potwierdzić materiały i systemy przesuwne, z których korzystacie',
    priceFactors: [
      'szerokość i wysokość zabudowy',
      'rodzaj drzwi: lustro i szkło kosztują więcej niż płyta',
      'wyposażenie wnętrza: szuflady, kosze, oświetlenie',
      'skosy i nietypowe kształty',
    ],
    faq: [
      { q: 'Drzwi przesuwne czy uchylne?', a: 'Przesuwne nie zabierają miejsca przed szafą, więc sprawdzają się w wąskich przedpokojach i sypialniach. Uchylne dają dostęp do całego wnętrza naraz. Pomożemy wybrać przy pomiarze.' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od pomiaru do montażu' },
      ...faqCommonDom,
    ],
    fallback: 'kuchnia',
    serviceType: 'Szafy i garderoby na wymiar',
  },
  {
    slug: 'meble-lazienkowe-na-wymiar',
    grupa: 'dom',
    kategorie: ['lazienka'],
    label: 'Meble łazienkowe',
    title: 'Meble łazienkowe na wymiar Chrzanów',
    description: 'Meble łazienkowe na wymiar: szafki podumywalkowe, słupki, zabudowy pralki i stelaża WC, półki. Materiały odporne na wilgoć. Pomiar, projekt i montaż.',
    eyebrow: 'Łazienki',
    h1: 'Meble łazienkowe na wymiar',
    lead: 'Szafki podumywalkowe, słupki i zabudowy pralki dopasowane do łazienki co do centymetra. Z materiałów, które znoszą wilgoć i parę.',
    forWho: [
      'małe łazienki, w których liczy się każdy centymetr',
      'łazienki na poddaszu, ze skosami',
      'zabudowa pralki i suszarki w łazience lub pralni',
      'umywalki nablatowe na nietypowej szerokości blatu',
    ],
    scopeTitle: 'Co wykonujemy',
    scope: [
      { t: 'Szafki podumywalkowe', d: 'Wiszące albo stojące, pod umywalkę nablatową lub wpuszczaną, z szufladami omijającymi syfon.' },
      { t: 'Słupki i szafki wiszące', d: 'Na kosmetyki, ręczniki i chemię, także z lustrem.' },
      { t: 'Zabudowa pralki', d: 'Pralka i suszarka w słupku albo pod blatem, z dostępem do przyłączy.' },
      { t: 'Półki i wnęki', d: 'Półki w zabudowie stelaża WC i we wnękach.' },
    ],
    materials: [
      { t: 'Płyta', d: 'Płyta o podwyższonej odporności na wilgoć, ze szczelnie oklejonymi krawędziami.' },
      { t: 'Blaty', d: 'Konglomerat, spiek albo HPL. Blat laminowany wymaga starannego uszczelnienia przy umywalce.' },
      { t: 'Okucia', d: 'Zawiasy i prowadnice odporne na wilgoć.' },
    ],
    materialsTodo: 'potwierdzić materiały, z których korzystacie',
    priceFactors: [
      'liczba szafek i szerokość zabudowy',
      'materiał blatu i frontów',
      'zabudowa pralki, lustra z oświetleniem',
    ],
    faq: [
      { q: 'Kiedy zamówić pomiar?', a: 'Po położeniu płytek, ale przed montażem umywalki i baterii, jeśli to możliwe. Wymiary ustalamy w gotowym pomieszczeniu.' },
      { q: 'Ile trwa realizacja?', todo: 'typowy czas od pomiaru do montażu' },
      ...faqCommonDom,
    ],
    fallback: 'kuchnia',
    serviceType: 'Meble łazienkowe na wymiar',
  },
];

export const serviceBySlug = Object.fromEntries(services.map((s) => [s.slug, s]));

export const kategoriaLabel: Record<Kategoria, string> = {
  stomatologia: 'Gabinety', 'gabinet-lekarski': 'Gabinety', salon: 'Salony', recepcja: 'Recepcje', biuro: 'Biura',
  'hotel-instytucja': 'Hotele i instytucje', kuchnia: 'Kuchnie', szafa: 'Szafy', lazienka: 'Łazienki', inne: 'Inne',
};

/** Strona usługi, do której prowadzi realizacja danej kategorii. */
export const serviceForKategoria = (k: Kategoria) => services.find((s) => s.kategorie.includes(k));

export const steps = [
  { n: '01', t: 'Rozmowa i pomiar', d: 'Opowiadasz, czego potrzebujesz. Przyjeżdżamy na miejsce i dokładnie mierzymy.' },
  { n: '02', t: 'Projekt i wycena', d: 'Dostajesz projekt z dobranymi materiałami i okuciami oraz konkretną wycenę.' },
  { n: '03', t: 'Produkcja', d: 'Wykonujemy meble według zatwierdzonego projektu, pod wymiar Twojego wnętrza.' },
  { n: '04', t: 'Montaż', d: 'Montujemy i regulujemy na miejscu. Odbierasz gotowe wnętrze.' },
];

/** Referencje ze starej strony. Do potwierdzenia przez klienta. */
export const references = [
  'Novotel Katowice', 'Hotel Ostaniec', 'Wisła Kraków', 'Tauron Dystrybucja', 'Zatorland',
  'Urząd Miasta Chrzanów', 'Starostwo Powiatowe w Chrzanowie', 'Urząd Miejski w Libiążu', 'Ocynkownia Śląsk', 'Apteka Rodzinna',
];

/** Opinie ze starej strony. Do potwierdzenia przez klienta. */
export const quotes = [
  { text: 'Meble cechują się wysoką jakością i estetyką oraz funkcjonalnością. Montaż przebiegł bardzo profesjonalnie.', who: 'Bartosz Gil', org: 'Gabinet Stomatologii Estetycznej', grupa: 'firma' as const },
  { text: 'Firma reagowała szybko i elastycznie na wszystkie nasze sugestie i oczekiwania. Prace zostały wykonane sprawnie i terminowo.', who: 'Jolanta Koclęga', org: 'BODEKO Hotele', grupa: 'firma' as const },
];

// Pełna lista ze starej strony (do potwierdzenia przez klienta, czy nadal można ją pokazywać).
export const referencesFull = [
  { group: 'Hotele i obiekty', items: ['Novotel Katowice', 'Hotel Ostaniec, Podlesice', 'Apartamenty Kalimera, Grecja', 'Zatorland'] },
  { group: 'Instytucje publiczne', items: ['Urząd Miasta Chrzanów', 'Starostwo Powiatowe w Chrzanowie', 'Urząd Miejski w Libiążu', 'ZS KSW w Libiążu', 'MZOPOW Jaworzno'] },
  { group: 'Firmy', items: ['Wisła Kraków S.A.', 'Tauron Dystrybucja, Trzebinia', 'Ocynkownia Śląsk', 'Lemarpol', 'Max Fliz', 'Schachermayer', 'PPHU Grass, Zabierzów', 'Galeria Sfera, Bielsko-Biała'] },
  { group: 'Zdrowie', items: ['Gabinet Stomatologii Estetycznej', 'Apteka Rodzinna'] },
];

// Liczby do sekcji „O firmie”: tylko z danych, które są na stronie (bez ocen z Google).
export const stats = [
  { value: String(company.foundingYear), label: 'na rynku od' },
  { value: String(referencesFull.reduce((n, g) => n + g.items.length, 0)), label: 'firm i instytucji w referencjach' },
  { value: String(services.length), label: 'rodzajów zabudów w ofercie' },
];
