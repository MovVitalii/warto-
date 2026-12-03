'use strict';

/* ==========================================================================
   Dane: ikony, wartości i slajdy prezentacji
   ========================================================================== */

/** Ścieżki SVG ikon (viewBox 0 0 24 24) */
const ICONS = {
  team:  '<circle cx="12" cy="8" r="3"/><circle cx="5" cy="10" r="2"/><circle cx="19" cy="10" r="2"/><path d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6M1.5 18c0-2 1.5-3.5 3.5-3.5M22.5 18c0-2-1.5-3.5-3.5-3.5"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  bolt:  '<path d="M13 2 5 13h6l-1 9 8-11h-6z"/>',
  up:    '<path d="M3 20h4v-5h4v-5h4V5h6M17 5h4v4"/>',
  coin:  '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5c0-1 1-1.7 2.5-1.7s2.5.7 2.5 1.7-1 1.5-2.5 1.7-2.5.7-2.5 1.7 1 1.7 2.5 1.7 2.5-.7 2.5-1.7"/>',
  talk:  '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  dot:   '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/>'
};

/** Siedem wartości: name = tytuł, color = kolor akcentu, icon = klucz z ICONS, text = opis */
const VALUES = [
  {
    name: 'Jesteśmy jednym zespołem',
    color: '#5eead4',
    icon: 'team',
    text: 'Nasze miejsce pracy jest otwarte i pełne szacunku. Zachęcamy i pomagamy sobie, żeby móc razem zwyciężać. Widzimy szeroką perspektywę i współpracujemy ponad podziałami dzieląc się naszymi umiejętnościami i wiedzą w najlepszym interesie naszej firmy, kreując bezkonkurencyjną wartość dla klienta.'
  },
  {
    name: 'Wierzymy w ludzi',
    color: '#fb7ba2',
    icon: 'heart',
    text: 'Jesteśmy najlepsi, jacy możemy być, i wydobywamy to, co najlepsze w każdym z nas i w naszej firmie. Umożliwiamy innym przejmowanie odpowiedzialności i ufamy im, a także przyjmujemy różne punkty widzenia. Słuchamy naszych kolegów i uczymy się od nich'
  },
  {
    name: 'Jesteśmy przedsiębiorcami',
    color: '#ffb547',
    icon: 'bolt',
    text: 'Mamy silne nastawienie na biznes. Jesteśmy ciekawi i kreatywni oraz wykorzystujemy każdą okazję, aby dostosować się do stale zmieniających się potrzeb klientów. Nasze innowacyjne i elastyczne podejście zapewnia najlepszą ofertę i doświadczenie dla klientów'
  },
  {
    name: 'Ciągle się udoskonalamy',
    color: '#8aa4ff',
    icon: 'up',
    text: 'Zawsze chętnie szukamy lepszej drogi rozwoju. Nieustannie poprawiamy się, bazując na opiniach zwrotnych, aby działać, uczyć się i szybko dostosowywać. Codzienne ulepszenia, duże lub małe kroki, mogą zrobić ogromną różnicę'
  },
  {
    name: 'Jesteśmy świadomi kosztów',
    color: '#9be564',
    icon: 'coin',
    text: 'Dokonujemy ostrożnych, zrównoważonych wyborów, odpowiedzialnie wykorzystując zasoby i robiąc więcej mniejszym kosztem. Dbamy o korzystny stosunek jakości do ceny, sprawiając, że zrównoważony styl życia jest dostępny dla każdego.'
  },
  {
    name: 'Jesteśmy szczerzy i otwarci',
    color: '#ff8a5c',
    icon: 'talk',
    text: 'Jesteśmy otwarci, szczerzy i pokorni. Zastanawiamy się nad swoim zachowaniem i słuchamy innych. Odzywamy się, ale po podjęciu decyzji zobowiązujemy się do jej realizacji. Jesteśmy gotowi do kwestionowania własnych pomysłów i cieszymy się, że najlepszy pomysł zwycięży.'
  },
  {
    name: 'Stawiamy na prostotę',
    color: '#c58bff',
    icon: 'dot',
    text: 'Dążymy do prostoty i przechodzimy od razu do sedna, ponieważ przejrzystość pomaga nam skupić się na tym, co ważne. Nie komplikujemy nadmiernie, dzięki czemu możemy być przejrzyści i skuteczni. Tak naprawdę mniej znaczy więcej'
  }
];

/* „Ciągle się udoskonalamy” przenosimy na koniec — to wartość z prezentacją */
VALUES.push(VALUES.splice(3, 1)[0]);

/** Zdjęcia do prezentacji (folder images/) */
const IMAGES = {
  portrait: 'images/portrait.jpg',
  team:     'images/zespol.jpg',
  stairs:   'images/schody.jpg',
  notes:    'images/notatki.jpg',
  hand:     'images/dlon.jpg'
};

/**
 * Slajdy prezentacji.
 * photo    — (opcjonalnie) zdjęcie nad tekstem
 * position — (opcjonalnie) background-position zdjęcia
 * html     — treść slajdu
 */
const SLIDES = [
  {
    photo: IMAGES.portrait,
    position: 'center 30%',
    html: `
      <h3>Ciągle się udoskonalamy</h3>`
  },
  {
    html: `
      <p class="slide__kicker">Co to oznacza?</p>
      <h3>Szukamy lepszych rozwiązań i prosimy o feedback</h3>
      <div class="step"><i>1</i><div><b>Brak lęku przed zmianą</b><span>Kwestionujemy rutynę. Nie robimy czegoś tylko dlatego, że ‚zawsze tak było’.</span></div></div>
      <div class="step"><i>2</i><div><b>Opinia innych ludzi</b><span>Proszenie o feedback nie jest słabością – to najszybsza droga do rozwoju.</span></div></div>
      <div class="step"><i>3</i><div><b>Małe kroki</b><span>Nie muszą to być rewolucje. Jeden mały krok dzisiaj sprawia, że jutro pracujemy sprawniej.</span></div></div>`
  },
  {
    html: `
      <p class="slide__kicker">Lekcja, która zmieniła moje podejście</p>
      <p>Plan wyglądał idealnie.</p>
      <p>Rzeczywistość go zweryfikowała.</p>
      <p>Zamiast brnąć w upór – zatrzymałem proces i zapytałem:</p>
      <p class="slide__quote">„Mój plan się nie sprawdza. Co możemy zrobić lepiej?”</p>
      <p><b>Efekt? Proces przyspieszył dwukrotnie.</b></p>`
  },
  {
    photo: IMAGES.team,
    html: `
      <p class="slide__kicker">Siła feedbacku</p>
      <p class="slide__quote">Proszenie o opinię to najszybsza droga do rozwoju</p>
      <p>Nie musimy wiedzieć wszystkiego. Wystarczy, że potrafimy zapytać: „Co mogę zrobić lepiej?”</p>
      <p>Feedback od zespołu, klientów czy kolegów często pokazuje rzeczy, których sami nie widzimy.</p>`
  },
  {
    photo: IMAGES.stairs,
    html: `
      <p class="slide__kicker">Nawyk małych kroków</p>
      <h3>1% każdego dnia</h3>
      <p>Doskonalenie się nie wymaga wielkich rewolucji.</p>
      <p>Często wystarczy jeden mały krok wykonany dzisiaj, aby jutro pracować sprawniej i z lepszą energią.</p>
      <p>Małe, konsekwentne usprawnienia budują z czasem ogromną różnicę.</p>`
  },
  {
    photo: IMAGES.notes,
    html: `
      <p class="slide__kicker">Trzy proste nawyki</p>
      <h3>Jak wdrażać to każdego dnia</h3>
      <div class="step"><i>1</i><div><b>Pytaj po zadaniu</b><span>„Co poszło dobrze, a co mogę poprawić?”</span></div></div>
      <div class="step"><i>2</i><div><b>Traktuj błędy jako lekcje</b><span>Nie szukaj winnych – wyciągaj wnioski.</span></div></div>
      <div class="step"><i>3</i><div><b>Rób jedno usprawnienie dziennie</b><span>Nawet najmniejsze – ale regularnie.</span></div></div>`
  },
  {
    html: `
      <h3>Bądźmy ciekawi. Pytajmy. Rozwijajmy się razem.</h3>
      <p class="slide__quote">Jaki będzie Twój 1% od jutra?</p>`
  },
  {
    photo: IMAGES.hand,
    html: `
      <h3>Dziękuję za uwagę!</h3>`
  }
];

/**
 * Prowadzący (maskotka sowa „Owl”) na slajdach prezentacji: kwestia i gest dla każdego slajdu, w kolejności SLIDES.
 * gesture: wave | point | think | nod | cheer
 */
const HOST = [
  { gesture: 'wave',  say: 'Cześć! Jestem Owl. Dziś opowiem Wam, jak ciągle się udoskonalamy.' },
  { gesture: 'point', say: 'Trzy rzeczy: nie bójmy się zmian, pytajmy o opinię i działajmy małymi krokami.' },
  { gesture: 'think', say: 'Ta historia pokazuje, że czasem warto się zatrzymać i zapytać: co możemy zrobić lepiej?' },
  { gesture: 'nod',   say: 'Feedback to prezent. Pokazuje nam to, czego sami nie widzimy.' },
  { gesture: 'point', say: 'Tylko 1% dziennie – a z czasem różnica robi się ogromna!' },
  { gesture: 'point', say: 'Trzy nawyki na każdy dzień. Zacznijcie od jednego.' },
  { gesture: 'think', say: 'A teraz Wasza kolej. Jaki będzie Wasz 1% od jutra?' },
  { gesture: 'cheer', say: 'Dziękuję za uwagę! Do zobaczenia – i samych małych kroków!' }
];

/**
 * Prowadzący przy pozostałych wartościach — w kolejności VALUES
 * (ostatnia wartość ma prezentację, więc używa HOST powyżej).
 */
const VALUE_HOST = [
  { gesture: 'wave',  say: 'Zacznijmy od zespołu! Razem możemy więcej – dlatego jesteśmy jednym zespołem.' },
  { gesture: 'nod',   say: 'Wierzymy w ludzi: ufamy sobie, słuchamy się i uczymy od siebie nawzajem.' },
  { gesture: 'point', say: 'Przedsiębiorczość to ciekawość i kreatywność – szukamy okazji, by lepiej służyć klientom.' },
  { gesture: 'think', say: 'Świadomość kosztów to mądre wybory: robić więcej mniejszym kosztem, bez utraty jakości.' },
  { gesture: 'point', say: 'Szczerość i otwartość: mówimy, co myślimy, a gdy decyzja zapadnie – wspólnie ją realizujemy.' },
  { gesture: 'nod',   say: 'Prostota: mniej znaczy więcej. Przechodzimy od razu do sedna.' }
];
