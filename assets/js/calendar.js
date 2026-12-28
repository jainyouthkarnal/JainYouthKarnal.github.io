// Jain Calendar. Add or edit events in calendar-events.json (nothing to change here).
const $ = id => document.getElementById(id);
const key = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const make = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null && text !== '') node.textContent = text;
  if (cls) node.className = cls;
  return node;
};

const CATEGORIES = [
  { id: 'kalyanak', label: 'Tirthankara Kalyanak', color: '#D97706', bg: '#FFF4DF' },
  { id: 'parva', label: 'Jain Parva & Festivals', color: '#7C3AED', bg: '#F2EBFF' },
  { id: 'tithi', label: 'Tithi & Panchang', color: '#0D9488', bg: '#E4F6F3' },
  { id: 'fast', label: 'Upvas & Observances', color: '#2563EB', bg: '#EAF1FF' },
  { id: 'trip', label: 'Yatra & Pilgrimage', color: '#16A34A', bg: '#EAF7EC' },
  { id: 'path', label: 'Pathshala', color: '#0891B2', bg: '#E5F7FC' },
  { id: 'event', label: 'Community Events', color: '#DB2777', bg: '#FCEAF3' },
  { id: 'special', label: 'Special Jain Days', color: '#64748B', bg: '#EEF1F5' }
];

let events = [];
let year;
let month;
let selectedEventId = null;
const activeCategories = new Set(CATEGORIES.map(category => category.id));
const categoryById = Object.fromEntries(CATEGORIES.map(category => [category.id, category]));

function eventCategory(event) {
  return categoryById[event.type] || categoryById.special;
}

function eventOccursOn(event, day) {
  const start = event.startDate || event.date;
  const end = event.endDate || event.date;
  return day >= start && day <= end;
}

function visibleEventsOn(day) {
  return events.filter(event => activeCategories.has(event.type || 'special') && eventOccursOn(event, day));
}

function formatDate(dateString) {
  if (!dateString) return '';
  const [y, m, d] = dateString.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });
}

function renderFilters() {
  const wrap = $('cal-filters');
  wrap.replaceChildren();
  CATEGORIES.forEach(category => {
    const label = make('label', null, 'cal-filter');
    const input = make('input');
    input.type = 'checkbox';
    input.checked = activeCategories.has(category.id);
    input.value = category.id;
    input.addEventListener('change', () => {
      if (input.checked) activeCategories.add(category.id);
      else activeCategories.delete(category.id);
      draw();
    });
    const dot = make('span', null, 'cal-filter-dot');
    dot.style.backgroundColor = category.color;
    label.append(input, dot, document.createTextNode(category.label));
    wrap.append(label);
  });
}

function showEvent(event) {
  selectedEventId = event.id;
  const box = $('cal-details');
  const category = eventCategory(event);
  box.replaceChildren();

  const heading = make('h2', event.title || 'Jain observance');
  box.append(heading);
  if (event.titleHi) box.append(make('p', event.titleHi));

  const meta = make('div', null, 'cal-detail-meta');
  const categoryTag = make('span', category.label, 'cal-tag');
  const dot = make('i', null, 'cal-dot');
  dot.style.backgroundColor = category.color;
  categoryTag.prepend(dot);
  meta.append(categoryTag);
  const dateText = event.startDate && event.endDate && event.startDate !== event.endDate
    ? `${formatDate(event.startDate)} – ${formatDate(event.endDate)}`
    : formatDate(event.date);
  meta.append(make('span', dateText, 'cal-tag'));
  if (event.tithi) meta.append(make('span', event.tithi, 'cal-tag'));
  if (event.paksha) meta.append(make('span', event.paksha, 'cal-tag'));
  box.append(meta);

  if (event.subtitle) box.append(make('p', event.subtitle));
  if (event.subtitleHi) box.append(make('p', event.subtitleHi));
  if (event.note) box.append(make('p', event.note));
  if (event.noteHi) box.append(make('p', event.noteHi));

  if (event.panchang) {
    const p = event.panchang;
    const parts = [p.vikramSamvat && `Vikram Samvat: ${p.vikramSamvat}`, p.month && `Month: ${p.month}`, p.nakshatra && `Nakshatra: ${p.nakshatra}`, p.yoga && `Yoga: ${p.yoga}`, p.karana && `Karana: ${p.karana}`].filter(Boolean);
    if (parts.length) box.append(make('p', parts.join(' · ')));
  }

  if (event.itinerary && event.itinerary.length) {
    const list = make('ul', null, 'cal-itinerary');
    event.itinerary.forEach(item => {
      const date = item.dateLabel || formatDate(item.date);
      const time = item.time ? `${item.time}: ` : '';
      list.append(make('li', `${date ? `${date} · ` : ''}${time}${item.title || ''}`));
    });
    box.append(list);
  }
  markSelected();
}

function markSelected() {
  $('cal-grid').querySelectorAll('.cal-chip').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.eventId === selectedEventId));
  });
}

function tithiName(n) {
  if (n === 15) return 'Purnima';
  if (n === 30) return 'Amavasya';
  return n < 15 ? `Shukla ${n}` : `Krishna ${n - 15}`;
}

function draw() {
  $('cal-month').textContent = new Date(year, month, 1).toLocaleDateString('en-IN', {
    month: 'long', year: 'numeric'
  });
  const grid = $('cal-grid');
  grid.replaceChildren();
  const firstWeekday = new Date(year, month, 1).getDay();
  for (let i = 0; i < firstWeekday; i++) grid.append(make('div'));

  const todayDate = new Date();
  const today = key(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= daysInMonth; day++) {
    const dateKey = key(year, month, day);
    const cell = make('div', null, 'cal-day');
    if (dateKey === today) cell.classList.add('is-today');
    cell.append(make('div', day, 'cal-day-number'));
    const tithi = TITHI[dateKey];
    if (tithi && activeCategories.has('tithi')) {
      const parva = [8, 14, 23, 29].includes(tithi);   // Ashtami and Chaturdashi
      cell.append(make('small', tithiName(tithi), parva ? 'cal-tithi parva' : 'cal-tithi'));
    }
    const list = make('div', null, 'cal-day-events');
    visibleEventsOn(dateKey).forEach(event => {
      const category = eventCategory(event);
      const button = make('button', event.shortTitle || event.title, 'cal-chip');
      button.type = 'button';
      button.dataset.eventId = event.id;
      button.style.setProperty('--event-color', category.color);
      button.style.setProperty('--event-bg', category.bg);
      button.setAttribute('aria-label', `${event.title}, ${category.label}`);
      button.setAttribute('aria-pressed', String(event.id === selectedEventId));
      button.addEventListener('click', () => showEvent(event));
      list.append(button);
    });
    cell.append(list);
    grid.append(cell);
  }
}

function moveMonth(step) {
  const next = new Date(year, month + step, 1);
  year = next.getFullYear();
  month = next.getMonth();
  draw();
}

async function loadEvents() {
  try {
    const response = await fetch('calendar-events.json');
    if (!response.ok) throw new Error(`Calendar data returned ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Calendar data must be an array');
    events = data;
  } catch (error) {
    console.error('Could not load calendar-events.json', error);
    $('cal-details').replaceChildren(make('p', 'Events could not be loaded.', 'cal-empty'));
  }

  events.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  renderFilters();
  const now = new Date();
  const today = key(now.getFullYear(), now.getMonth(), now.getDate());
  const nextEvent = events.find(event => (event.endDate || event.date) >= today);
  const initialDate = nextEvent ? nextEvent.date : today;
  const [initialYear, initialMonth] = initialDate.split('-').map(Number);
  year = initialYear;
  month = initialMonth - 1;

  $('cal-prev').addEventListener('click', () => moveMonth(-1));
  $('cal-next').addEventListener('click', () => moveMonth(1));
  draw();

  if (nextEvent) showEvent(nextEvent);
  else if (events.length) $('cal-details').replaceChildren(make('p', 'Select an event on the calendar to see its details.', 'cal-empty'));
}

loadEvents();
