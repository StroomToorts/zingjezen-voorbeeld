// Vragenpagina voor Gudrun: titels en beschrijvingen in Google (1 december 2026).
// Antwoorden blijven in localStorage op haar toestel; "Kopieer mijn antwoorden" maakt er platte tekst van.
// Met ?bewerk in het adres kan Giorgo elke tekst in de pagina aanpassen en de wijzigingen kopiëren.
'use strict';

const SLEUTEL = 'zingjezen-titels-v1';
const BEWERK_SLEUTEL = 'zingjezen-titels-bewerk-v1';

const PAGINAS = [
  { id: 'home', naam: 'Startpagina', adres: 'www.zingjezen.be',
    nu: { t: 'Zing je zen | stembevrijding en cirkel zang | Belgium',
          d: 'Welkom op de homepagina van Zing je zen. Coaching en workshops in stembevrijding, vrij zingen, cirkel zang, gezond stemgebruik en muzikale relaxatie.' },
    opties: [
      { t: 'Zing je Zen | Cirkelzang en zangworkshops voor groepen',
        d: 'Samen zingen met Gudrun Roos: cirkelzang, workshops Vrije Stem en muzikale relaxatie voor teams, scholen en organisaties, op locatie in en rond Brussel.' },
      { t: 'Zing je Zen | Cirkelzang en zangworkshops voor groepen',
        d: 'Samen zingen met Gudrun Roos: cirkelzang, workshops Vrije Stem en muzikale relaxatie voor teams, scholen en organisaties, op locatie in Vlaanderen en Brussel.' },
    ],
    noot: 'De twee voorstellen verschillen alleen in de streek op het einde.' },
  { id: 'cirkelzang', naam: 'Cirkel Zang', adres: 'www.zingjezen.be › cirkelzang',
    nu: { t: 'Cirkel Zang | Zingjezen',
          d: 'Een cirkel zang is een speelse groepssessie waarin we samen zingen, improviseren en creëren. Met eenvoudige melodieën, ritmes en circle songs ontstaat er muziek, verbinding en plezier.' },
    opties: [
      { t: 'Cirkelzang voor groepen en teams | Zing je Zen',
        d: 'Samen zingen, improviseren en ontspannen met circle songs, zonder partituur en zonder zangervaring. Een cirkelzang voor je team, vrienden, klas of organisatie.' },
    ] },
  { id: 'opmaat', naam: 'Sessie op maat', adres: 'www.zingjezen.be › service-page › boek-een-zing-je-zen-sessie-op-maat',
    nu: { t: 'Boek een Zing je Zen sessie op maat | Zingjezen',
          d: 'Bij Zing je zen kan je een sessie op maat boeken. Een muzikale adempauze voor groepen, teams en organisaties.' },
    opties: [
      { t: 'Zangworkshop of teambuilding op maat | Zing je Zen',
        d: 'Een muzikale adempauze voor groepen van 7 tot 75 personen: cirkelzang, workshop Vrije Stem of muzikale relaxatie, in het Nederlands, Frans of Engels.' },
    ] },
  { id: 'vrijestem', naam: 'Vrije Stem', adres: 'www.zingjezen.be › vrijestem',
    nu: { t: 'Vrije Stem | Zingjezen',
          d: 'Vrijer zingen. Vrijer spreken. Meer vertrouwen. Minder spanning. Wil je je stem vrijer leren gebruiken, meer ademruimte ervaren of opnieuw plezier beleven aan zingen?' },
    opties: [
      { t: 'Vrije Stem: stembevrijding en zangcoaching | Zing je Zen',
        d: 'Vrijer zingen, vrijer spreken, meer vertrouwen en minder spanning. Werken aan adem, stemtechniek en expressie met zangeres en stemcoach Gudrun Roos.' },
    ] },
  { id: 'evenementen', naam: 'Evenementen', adres: 'www.zingjezen.be › evenementen',
    nu: { t: 'Evenementen | Zingjezen', d: 'De evenementen agenda van Zing je zen.' },
    opties: [
      { t: 'Zangcirkels en workshops: agenda | Zing je Zen',
        d: 'De volgende zangcirkels, workshops en muzikale relaxatiemomenten van Zing je Zen in Vlaanderen en Brussel. Zangervaring is niet nodig.' },
    ] },
  { id: 'overmij', naam: 'Over mij', adres: 'www.zingjezen.be › over-mij',
    nu: { t: 'Over mij | Zingjezen', d: 'Gudrun Roos - zangeres, stemcoach en muziektherapeut, en de oprichter van Zing je Zen.' },
    opties: [
      { t: 'Gudrun Roos, stemcoach en muziektherapeut | Zing je Zen',
        d: 'Gudrun Roos is zangeres, stemcoach en muziektherapeut. In haar sessies komen podium, coaching, muziekonderwijs en therapeutisch werk samen.' },
    ] },
  { id: 'contact', naam: 'Contact', adres: 'www.zingjezen.be › contact',
    nu: { t: 'Contact | Zingjezen', d: 'Gudrun Roos. Relaxatie, stembevrijding en zangcoaching. Van zingen word je zen!' },
    opties: [
      { t: 'Contact: een cirkelzang of workshop plannen | Zing je Zen',
        d: 'Een cirkelzang, een workshop op maat of muzikale relaxatie voor je groep? Neem contact op met Gudrun Roos, telefonisch, per mail of via het contactformulier.' },
    ] },
];

const VRAGEN = [
  { id: 'streek', vraag: 'Hoe ver wil je rijden voor een groep? Ik meen me te herinneren dat je de rijtijd liefst onder het uur houdt.',
    opties: ['In en rond Brussel, liefst onder het uur rijden', 'Heel Vlaanderen en Brussel'], anders: true },
  { id: 'schrijfwijze', vraag: 'Op je site staan "Zing je Zen", "Zing je zen" en "Zingjezen" door elkaar. Welke schrijfwijze wil je in Google?',
    opties: ['Zing je Zen', 'Zing je zen', 'Zingjezen'], anders: true },
  { id: 'vrijestem', vraag: 'Je pagina Vrije Stem gaat nu over individuele sessies. Wil je daar voorlopig niets aan veranderen, of zou je ze later liever ombouwen naar de workshop Vrije Stem voor groepen?',
    opties: ['Laten zoals ze is', 'Later ombouwen naar groepen', 'Daar wil ik eerst over praten'], anders: false },
];

// ---------- hulpjes ----------
function el(tag, attrs, ...kinderen) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kinderen.flat()) { if (k === null || k === undefined || k === false) continue; e.append(k); }
  return e;
}
function lees(sleutel) { try { const v = JSON.parse(localStorage.getItem(sleutel) || '{}'); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {}; } catch (e) { return {}; } }
function bewaar(sleutel, waarde) { try { localStorage.setItem(sleutel, JSON.stringify(waarde)); } catch (e) { /* zonder opslag werkt de pagina gewoon verder */ } }

let antwoorden = lees(SLEUTEL);
function zet(sleutel, waarde) { antwoorden[sleutel] = waarde; bewaar(SLEUTEL, antwoorden); }

function google(adres, t, d, id) {
  return el('div', { class: 'google' },
    el('div', { class: 'site', text: 'Zing je Zen' }),
    el('div', { class: 'adres', text: adres }),
    el('div', { class: 'titel', text: t, 'data-tekst': id + '.t' }),
    el('div', { class: 'beschrijving', text: d, 'data-tekst': id + '.d' }));
}

function keuzegroep(naam, opties, sleutel, label) {
  const groep = el('div', { class: 'keuzes', role: 'radiogroup', 'aria-label': label || null });
  const labels = [];
  const kies = (waarde) => {
    zet(sleutel, waarde);
    labels.forEach(l => l.classList.toggle('gekozen', l.dataset.waarde === waarde));
    groep.dispatchEvent(new CustomEvent('keuze', { detail: waarde }));
  };
  opties.forEach((o) => {
    const input = el('input', { type: 'radio', name: naam, value: o.waarde, checked: antwoorden[sleutel] === o.waarde });
    const label = el('label', { class: 'keuze' + (antwoorden[sleutel] === o.waarde ? ' gekozen' : '') }, input, el('span', o.attrs || {}, o.tekst));
    label.dataset.waarde = o.waarde;
    input.addEventListener('change', () => kies(o.waarde));
    labels.push(label); groep.append(label);
  });
  return groep;
}

function tekstvak(sleutel, labelTekst, labelId, rijen) {
  const vak = el('textarea', { rows: rijen || 2 });
  vak.value = antwoorden[sleutel] || '';
  vak.addEventListener('input', () => zet(sleutel, vak.value));
  return el('label', { class: 'veld' }, el('span', { text: labelTekst, 'data-tekst': labelId }), vak);
}

// ---------- pagina's ----------
function bouwPaginas() {
  const doel = document.getElementById('paginas');
  PAGINAS.forEach((p, i) => {
    const blok = el('section', { class: 'blok' });
    blok.append(el('h2', { text: (i + 1) + '. ' + p.naam, 'data-tekst': p.id + '.naam' }));
    blok.append(el('div', { class: 'etiket', text: 'Nu in Google' }));
    blok.append(google(p.adres, p.nu.t, p.nu.d, p.id + '.nu'));
    p.opties.forEach((o, j) => {
      const etiket = p.opties.length > 1 ? 'Voorstel ' + String.fromCharCode(65 + j) : 'Voorstel';
      blok.append(el('div', { class: 'etiket', text: etiket }));
      blok.append(google(p.adres, o.t, o.d, p.id + '.voorstel' + j));
    });
    if (p.noot) blok.append(el('p', { class: 'klein', text: p.noot, 'data-tekst': p.id + '.noot' }));

    const opties = p.opties.length > 1
      ? p.opties.map((o, j) => ({ waarde: 'voorstel ' + String.fromCharCode(65 + j), tekst: 'Voorstel ' + String.fromCharCode(65 + j) + ' vind ik goed' }))
      : [{ waarde: 'voorstel', tekst: 'Het voorstel vind ik goed' }];
    opties.push({ waarde: 'zoals nu', tekst: 'Liever zoals het nu is' });
    opties.push({ waarde: 'anders', tekst: 'Ik zou het anders schrijven' });
    const groep = keuzegroep('keuze-' + p.id, opties, p.id + '.keuze', 'Jouw keuze voor ' + p.naam);
    blok.append(groep);

    const anders = tekstvak(p.id + '.anders', 'Hoe zou jij het schrijven?', 'algemeen.anderslabel', 2);
    anders.hidden = antwoorden[p.id + '.keuze'] !== 'anders';
    groep.addEventListener('keuze', (e) => { anders.hidden = e.detail !== 'anders'; });
    blok.append(anders);
    blok.append(tekstvak(p.id + '.opmerking', 'Opmerking of vraag (mag leeg blijven)', 'algemeen.opmerkinglabel', 2));
    doel.append(blok);
  });
}

function bouwVragen() {
  const doel = document.getElementById('vragenlijst');
  VRAGEN.forEach((v, i) => {
    const wrap = el('div', { class: 'vraag' });
    wrap.append(el('h3', { text: (i + 1) + '. ' + v.vraag, 'data-tekst': 'vraag.' + v.id }));
    const opties = v.opties.map((o, j) => ({ waarde: 'optie' + j, tekst: o, attrs: { 'data-tekst': 'vraag.' + v.id + '.optie' + j } }));
    if (v.anders) opties.push({ waarde: 'anders', tekst: 'Anders' });
    const groep = keuzegroep('vraag-' + v.id, opties, 'vraag.' + v.id, 'Antwoord op vraag ' + (i + 1));
    wrap.append(groep);
    if (v.anders) {
      const anders = tekstvak('vraag.' + v.id + '.anders', 'Namelijk:', 'algemeen.namelijk', 1);
      anders.hidden = antwoorden['vraag.' + v.id] !== 'anders';
      groep.addEventListener('keuze', (e) => { anders.hidden = e.detail !== 'anders'; });
      wrap.append(anders);
    }
    wrap.append(tekstvak('vraag.' + v.id + '.opmerking', 'Opmerking (mag leeg blijven)', 'algemeen.opmerkingkort', 2));
    doel.append(wrap);
  });
  const vrij = document.getElementById('vrij');
  vrij.value = antwoorden.vrij || '';
  vrij.addEventListener('input', () => zet('vrij', vrij.value));
}

// ---------- antwoorden als tekst ----------
function samenvatting() {
  const r = ['Mijn antwoorden over de titels in Google', ''];
  PAGINAS.forEach((p, i) => {
    const k = antwoorden[p.id + '.keuze'];
    const leesbaar = { 'voorstel': 'het voorstel is goed', 'voorstel A': 'voorstel A is goed', 'voorstel B': 'voorstel B is goed', 'zoals nu': 'liever zoals het nu is', 'anders': 'ik zou het anders schrijven' };
    r.push((i + 1) + '. ' + p.naam + ': ' + (leesbaar[k] || k || 'nog niet gekozen'));
    if (k === 'anders' && antwoorden[p.id + '.anders']) r.push('   Zo zou ik het schrijven: ' + antwoorden[p.id + '.anders'].trim());
    if (antwoorden[p.id + '.opmerking']) r.push('   Opmerking: ' + antwoorden[p.id + '.opmerking'].trim());
  });
  r.push('', 'Vragen');
  VRAGEN.forEach((v, i) => {
    const a = antwoorden['vraag.' + v.id];
    const atekst = a && a.startsWith('optie') ? v.opties[Number(a.slice(5))] : a;
    let regel = (i + 1) + '. ' + v.vraag + '\n   Antwoord: ' + (atekst || 'nog niet gekozen');
    if (a === 'anders' && antwoorden['vraag.' + v.id + '.anders']) regel += ', namelijk: ' + antwoorden['vraag.' + v.id + '.anders'].trim();
    r.push(regel);
    if (antwoorden['vraag.' + v.id + '.opmerking']) r.push('   Opmerking: ' + antwoorden['vraag.' + v.id + '.opmerking'].trim());
  });
  if (antwoorden.vrij && antwoorden.vrij.trim()) r.push('', 'Nog iets: ' + antwoorden.vrij.trim());
  return r.join('\n');
}

function koppelKopieer() {
  const knop = document.getElementById('kopieer');
  const melding = document.getElementById('kopieer-melding');
  const reserve = document.getElementById('kopie-reserve');
  knop.addEventListener('click', async () => {
    const tekst = samenvatting();
    knop.textContent = 'Bezig…';
    try {
      await navigator.clipboard.writeText(tekst);
      melding.textContent = 'Gekopieerd. Plak je antwoorden nu in een antwoord op mijn mail.';
      reserve.hidden = true;
    } catch (e) {
      reserve.value = tekst; reserve.hidden = false;
      reserve.readOnly = false; reserve.focus(); reserve.setSelectionRange(0, tekst.length);
      let gelukt = false;
      try { gelukt = document.execCommand('copy'); } catch (e2) { gelukt = false; }
      reserve.readOnly = true;
      if (gelukt) { melding.textContent = 'Gekopieerd. Plak je antwoorden nu in een antwoord op mijn mail.'; reserve.hidden = true; }
      else melding.textContent = 'Kopiëren lukte niet vanzelf. Selecteer de tekst hieronder en kopieer hem zelf.';
    }
    melding.hidden = false;
    knop.textContent = 'Kopieer mijn antwoorden';
  });
}

// ---------- bewerkstand voor Giorgo ----------
function bewerkstand() {
  if (!new URLSearchParams(location.search).has('bewerk')) return;
  document.body.classList.add('bewerk');
  document.getElementById('bewerkbalk').hidden = false;
  const wijzigingen = lees(BEWERK_SLEUTEL);
  document.querySelectorAll('[data-tekst]').forEach((node) => {
    const id = node.dataset.tekst;
    if (!node.dataset.origineel) node.dataset.origineel = node.textContent;
    if (wijzigingen[id] !== undefined) { node.textContent = wijzigingen[id]; node.classList.add('gewijzigd'); }
    try { node.contentEditable = 'plaintext-only'; } catch (e) { node.contentEditable = 'true'; }
    if (node.contentEditable !== 'plaintext-only') node.contentEditable = 'true';
    // In de bewerkstand mag een klik op een keuze de tekst bewerken, niet de keuze wijzigen.
    node.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
    node.addEventListener('input', () => {
      const nieuw = node.textContent;
      if (nieuw === node.dataset.origineel) delete wijzigingen[id]; else wijzigingen[id] = nieuw;
      document.querySelectorAll('[data-tekst="' + id + '"]').forEach((ander) => {
        if (ander !== node) ander.textContent = nieuw;
        ander.classList.toggle('gewijzigd', wijzigingen[id] !== undefined);
      });
      bewaar(BEWERK_SLEUTEL, wijzigingen);
    });
  });
  document.getElementById('bewerk-kopieer').addEventListener('click', async (e) => {
    const lijst = Object.entries(wijzigingen).map(([id, t]) => ({ id, oud: (document.querySelector('[data-tekst="' + id + '"]') || {}).dataset?.origineel, nieuw: t }));
    const tekst = JSON.stringify({ pagina: 'vragen-titels', wijzigingen: lijst }, null, 2);
    try { await navigator.clipboard.writeText(tekst); e.target.textContent = 'Gekopieerd (' + lijst.length + ')'; }
    catch (err) { prompt('Kopieer dit:', tekst); }
  });
  document.getElementById('bewerk-wis').addEventListener('click', () => {
    if (!confirm('Alle wijzigingen in de bewerkstand wissen?')) return;
    bewaar(BEWERK_SLEUTEL, {}); location.reload();
  });
}

bouwPaginas();
bouwVragen();
koppelKopieer();
bewerkstand();
