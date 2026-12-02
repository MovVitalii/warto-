'use strict';

/* ==========================================================================
   Ilustracje do slajdów prezentacji (po jednej na slajd, w kolejności SLIDES).
   Kolory bierze CSS (.art) — kolor akcentu aktualnej wartości.
   Klasy: .fill — wypełnione, .dim — przygaszone.
   ========================================================================== */

const ART = [

  /* 1. Tytuł — schody do celu */
  `<path d="M60 130H130V105H190V80H250V55H320"/>
   <path d="M320 55V22"/>
   <path class="fill" d="M320 22l30 10-30 10z"/>
   <circle class="fill" cx="160" cy="86" r="9"/>
   <path class="dim" d="M60 142H340"/>
   <path d="M366 70v16M358 78h16M60 40v12M54 46h12"/>
   <circle class="dim" cx="96" cy="70" r="3"/>
   <circle class="dim" cx="286" cy="24" r="3"/>`,

  /* 2. Co to oznacza — pomysł i zmiana */
  `<path d="M200 28a32 32 0 0 1 17 59v13h-34V87a32 32 0 0 1 17-59z"/>
   <path d="M188 112h24M192 124h16"/>
   <path class="dim" d="M200 8v8M158 22l6 6M242 22l-6 6M136 64h10M254 64h10"/>
   <path d="M118 82H62M74 70L62 82l12 12"/>
   <path d="M282 82h56M326 70l12 12-12 12"/>`,

  /* 3. Lekcja — plan zawiódł, nowa droga jest 2x szybsza */
  `<path class="dim" stroke-dasharray="6 8" d="M50 120C100 120 100 50 150 50"/>
   <path d="M140 40l20 20M160 40l-20 20"/>
   <path d="M185 80h36M210 68l12 12-12 12"/>
   <path d="M245 118h70"/>
   <circle cx="345" cy="94" r="24"/>
   <path d="M334 94l8 8 14-16"/>
   <path class="dim" d="M252 140l12-10-12-10M274 140l12-10-12-10"/>`,

  /* 4. Siła feedbacku — rozmowa */
  `<rect x="60" y="26" width="150" height="66" rx="12"/>
   <path d="M92 92v24l24-24"/>
   <path d="M82 50h96M82 68h60"/>
   <rect x="196" y="62" width="144" height="62" rx="12" class="dim"/>
   <path d="M310 124v22l-24-22" class="dim"/>
   <path class="fill" d="M268 108s-18-11-18-23a9 9 0 0 1 18-5 9 9 0 0 1 18 5c0 12-18 23-18 23z"/>`,

  /* 5. 1% dziennie — rosnące słupki */
  `<path class="dim" d="M50 142H350"/>
   <rect class="fill" style="fill-opacity:.25" x="70"  y="120" width="24" height="22" rx="3"/>
   <rect class="fill" style="fill-opacity:.35" x="110" y="112" width="24" height="30" rx="3"/>
   <rect class="fill" style="fill-opacity:.45" x="150" y="102" width="24" height="40" rx="3"/>
   <rect class="fill" style="fill-opacity:.55" x="190" y="90"  width="24" height="52" rx="3"/>
   <rect class="fill" style="fill-opacity:.7"  x="230" y="74"  width="24" height="68" rx="3"/>
   <rect class="fill" style="fill-opacity:.85" x="270" y="54"  width="24" height="88" rx="3"/>
   <rect class="fill" x="310" y="28" width="24" height="114" rx="3"/>
   <path d="M82 108L122 100L162 90L202 78L242 62L282 42L322 16M306 14l16 2-2 16"/>`,

  /* 6. Trzy nawyki — lista kontrolna */
  `<rect x="110" y="20" width="28" height="28" rx="7"/>
   <path d="M117 34l6 6 11-13"/>
   <path d="M160 34h130"/>
   <rect x="110" y="66" width="28" height="28" rx="7"/>
   <path d="M117 80l6 6 11-13"/>
   <path d="M160 80h100"/>
   <rect x="110" y="112" width="28" height="28" rx="7"/>
   <path d="M117 126l6 6 11-13"/>
   <path d="M160 126h116"/>`,

  /* 7. Pytanie na koniec */
  `<circle class="dim" cx="200" cy="80" r="62" stroke-dasharray="3 9"/>
   <text x="200" y="118" text-anchor="middle" font-size="96" font-weight="700"
         style="fill:var(--c);stroke:none">?</text>
   <path d="M96 40v14M89 47h14M310 112v14M303 119h14"/>
   <circle class="dim" cx="120" cy="120" r="3"/>
   <circle class="dim" cx="290" cy="40" r="3"/>`,

  /* 8. Podziękowanie */
  `<path d="M200 128s-50-31-50-66a25 25 0 0 1 50-14 25 25 0 0 1 50 14c0 35-50 66-50 66z"/>
   <path class="fill" style="fill-opacity:.18" d="M200 128s-50-31-50-66a25 25 0 0 1 50-14 25 25 0 0 1 50 14c0 35-50 66-50 66z"/>
   <path d="M90 40v16M82 48h16M314 30v16M306 38h16M330 108v12M324 114h12M70 108v12M64 114h12"/>
   <circle class="dim" cx="120" cy="22" r="3"/>
   <circle class="dim" cx="282" cy="130" r="3"/>`
];
