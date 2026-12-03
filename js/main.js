'use strict';

/* ==========================================================================
   Logika strony: wybór wartości, licznik, prezentacja obok emblematu
   ========================================================================== */

const SVG_NS = 'http://www.w3.org/2000/svg';
const COUNT = VALUES.length;
const LAST = COUNT - 1; // ostatnia wartość (rozwój) otwiera prezentację

const el = {
  root: document.documentElement,
  stage: document.getElementById('stage'),
  emblem: document.getElementById('emblem'),
  ring: document.getElementById('ring'),
  icon: document.getElementById('icon'),
  title: document.getElementById('title'),
  body: document.getElementById('body'),
  textPanel: document.getElementById('textPanel'),
  nav: document.getElementById('nav'),
  counter: document.getElementById('counter'),
  welcomeRing: document.getElementById('welcomeRing'),
  startBtn: document.getElementById('startBtn'),
  deck: document.getElementById('deck'),
  deckFrame: document.getElementById('deckFrame'),
  dots: document.getElementById('dots'),
  presenter: document.getElementById('presenter'),
  host: document.getElementById('host'),
  bubbleText: document.getElementById('bubbleText'),
  bubbleSr: document.getElementById('bubbleSr'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn')
};

const seen = new Set();
const nodes = [];
const buttons = [];
let current = -1;
let slideIndex = 0;
let slideEls = [];
let typingTimer = null;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ---------- Budowa interfejsu ---------- */

function pointOnRing(index, radius) {
  const angle = (index / COUNT) * 2 * Math.PI - Math.PI / 2;
  return { x: 100 + radius * Math.cos(angle), y: 100 + radius * Math.sin(angle) };
}

function svgCircle(attrs) {
  const circle = document.createElementNS(SVG_NS, 'circle');
  Object.keys(attrs).forEach(function (name) {
    circle.setAttribute(name, attrs[name]);
  });
  return circle;
}

function shortName(name) {
  return name.replace(/^Jesteśmy /, '').replace(/^Stawiamy na /, '');
}

function buildRingAndNav() {
  VALUES.forEach(function (value, index) {
    const p = pointOnRing(index, 66);

    // punkt na obracanym pierścieniu
    const node = svgCircle({ cx: p.x, cy: p.y, r: 6, class: 'node' });
    el.ring.appendChild(node);
    nodes.push(node);

    // sześciokątny przycisk w nawigacji
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.style.setProperty('--k', value.color);
    button.innerHTML =
      '<span><svg viewBox="0 0 24 24">' + ICONS[value.icon] + '</svg>' +
      shortName(value.name) + '</span>';
    button.addEventListener('click', function () { pick(index); });

    el.nav.appendChild(button);
    buttons.push(button);

    // kolorowe punkty na ekranie powitalnym
    el.welcomeRing.appendChild(svgCircle({ cx: p.x, cy: p.y, r: 8, fill: value.color }));
  });

  el.welcomeRing.insertBefore(
    svgCircle({ cx: 100, cy: 100, r: 66, fill: 'none', stroke: 'var(--line)' }),
    el.welcomeRing.firstChild
  );
}

function buildDeck() {
  el.deckFrame.innerHTML = SLIDES.map(function (slide, index) {
    // ilustracja zawsze; zdjęcie z images/ przykrywa ją, jeśli plik istnieje
    const style = 'background-image:url(' + slide.photo + ');' +
      (slide.position ? 'background-position:' + slide.position : '');
    const photo = slide.photo
      ? '<div class="slide__img" style="' + style + '"></div>'
      : '';
    const art = '<svg class="art" viewBox="0 0 400 160" aria-hidden="true">' + ART[index] + '</svg>';

    return '<div class="slide"><div class="slide__photo">' + art + photo + '</div>' +
      '<div class="slide__body">' + slide.html + '</div></div>';
  }).join('');

  el.dots.innerHTML = SLIDES.map(function (_, index) {
    return '<u data-index="' + index + '"></u>';
  }).join('');

  slideEls = Array.from(el.deckFrame.children);
}


/* ---------- Wybór wartości ---------- */

function renderText(value) {
  el.title.textContent = value.name;
  el.body.innerHTML = '';

  // każde zdanie jako osobny akapit, pojawiający się z opóźnieniem
  value.text.split(/(?<=\.)\s+/).forEach(function (sentence, i) {
    const p = document.createElement('p');
    p.textContent = sentence;
    p.style.animationDelay = (0.15 + i * 0.35) + 's';
    el.body.appendChild(p);
  });
}

function pick(index) {
  index = (index + COUNT) % COUNT;
  if (index === current) return;

  current = index;
  seen.add(index);
  const value = VALUES[index];

  el.root.style.setProperty('--c', value.color);
  el.ring.style.transform = 'rotate(' + (-index * 360 / COUNT) + 'deg)';

  nodes.forEach(function (node, j) {
    node.setAttribute('class', 'node' + (j === index ? ' on' : seen.has(j) ? ' seen' : ''));
    node.setAttribute('r', j === index ? 9 : 6);
  });

  buttons.forEach(function (button, j) {
    button.setAttribute('aria-selected', j === index);
    button.classList.toggle('seen', seen.has(j));
  });

  el.icon.innerHTML =
    '<g class="icon pop" style="transform-origin:12px 12px">' + ICONS[value.icon] + '</g>';
  el.counter.textContent = seen.size;

  // ostatnia wartość: prezentacja zajmuje miejsce tekstu, obok emblematu
  const showDeck = index === LAST;
  el.textPanel.hidden = showDeck;
  el.deck.hidden = !showDeck;

  if (showDeck) {
    goToSlide(0);
  } else {
    renderText(value);
    hostSay(value.host || { gesture: 'nod', say: value.text.split(/(?<=\.)\s+/)[0] }, index % 2 === 1);
  }
}


/* ---------- Prezentacja ---------- */

function goToSlide(index) {
  slideIndex = Math.max(0, Math.min(SLIDES.length - 1, index));

  slideEls.forEach(function (slide, i) {
    slide.classList.toggle('on', i === slideIndex);
    el.dots.children[i].classList.toggle('on', i === slideIndex);
  });

  el.prevBtn.disabled = slideIndex === 0;
  el.nextBtn.disabled = slideIndex === SLIDES.length - 1;

  hostSay(HOST[slideIndex], slideIndex % 2 === 1);
}


/* ---------- Prowadzący (maskotka): line = { gesture, say } ---------- */

function hostSay(line, onRight) {
  clearInterval(typingTimer);

  el.host.setAttribute('class', 'host g-' + line.gesture);
  el.presenter.classList.toggle('presenter--right', onRight);

  // podskok przy każdym nowym slajdzie
  el.host.classList.remove('hop');
  void el.host.getBoundingClientRect();
  el.host.classList.add('hop');

  el.bubbleSr.textContent = line.say;

  if (reduceMotion) {
    el.bubbleText.textContent = line.say;
    return;
  }

  // „mówi”: tekst pojawia się litera po literze, buzia się rusza
  let typed = 0;
  el.bubbleText.textContent = '';
  el.host.classList.add('talking');

  typingTimer = setInterval(function () {
    typed++;
    el.bubbleText.textContent = line.say.slice(0, typed);

    if (typed >= line.say.length) {
      clearInterval(typingTimer);
      el.host.classList.remove('talking');
    }
  }, 24);
}


/* ---------- Zdarzenia ---------- */

el.prevBtn.addEventListener('click', function () { goToSlide(slideIndex - 1); });
el.nextBtn.addEventListener('click', function () { goToSlide(slideIndex + 1); });

el.dots.addEventListener('click', function (event) {
  if (event.target.dataset.index) goToSlide(Number(event.target.dataset.index));
});

el.startBtn.addEventListener('click', function () {
  document.body.classList.add('started');
  pick(0);
});

document.addEventListener('keydown', function (event) {
  if (!document.body.classList.contains('started')) return;
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;

  const forward = event.key === 'ArrowRight';

  // przy otwartej prezentacji strzałki przewijają slajdy;
  // strzałka w lewo na pierwszym slajdzie wraca do poprzedniej wartości
  if (current === LAST) {
    if (forward) goToSlide(slideIndex + 1);
    else if (slideIndex === 0) pick(current - 1);
    else goToSlide(slideIndex - 1);
    return;
  }

  pick(current + (forward ? 1 : -1));
});


/* ---------- Start ---------- */

buildRingAndNav();
buildDeck();
initEmblemFx(el.emblem);
