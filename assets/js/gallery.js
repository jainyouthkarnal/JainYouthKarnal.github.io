// Pinterest-style trip gallery. Trips come from trips-data.js.
// Photos are found automatically: assets/trips/<folder>/1.jpg, 2.jpg, ...
(() => {
  const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'JPG'];
  const gallery = document.getElementById('gallery');
  const filters = document.getElementById('trip-filters');
  const viewer = document.getElementById('viewer');
  let selected = 'all';
  let pins = [];        // every card, newest trip first
  let photos = [];      // photo cards currently on screen (for the viewer)
  let current = 0;
  let columnCount = 0;

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function loadImage(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function findPhoto(folder, number) {
    for (const ext of EXTENSIONS) {
      const img = await loadImage(`assets/trips/${folder}/${number}.${ext}`);
      if (img) return img;
    }
    return null;
  }

  // Reads 1, 2, 3 ... and stops at the first missing number.
  async function findPhotos(folder) {
    const found = [];
    for (let n = 1; ; n++) {
      const img = await findPhoto(folder, n);
      if (!img) return found;
      found.push(img);
    }
  }

  function caption(trip) {
    const box = el('span', 'pin-text');
    box.append(el('b', '', trip.place), el('small', '', trip.date));
    return box;
  }

  function photoPin(trip, img, index) {
    const button = el('button', 'pin');
    button.type = 'button';
    img.alt = `${trip.place}, photo ${index + 1}`;
    button.append(img, caption(trip));
    const pin = { trip, node: button, img, height: img.naturalHeight / img.naturalWidth };
    button.addEventListener('click', () => open(photos.indexOf(pin)));
    return pin;
  }

  // Shown for a trip that has no photos yet.
  function textPin(trip) {
    const card = el('article', 'pin pin-empty');
    card.style.borderTopColor = trip.color;
    card.append(caption(trip));
    trip.mandirs.forEach(name => card.append(el('p', '', name)));
    card.append(el('p', 'pin-soon', 'Photos coming soon'));
    return { trip, node: card, img: null, height: 0.8 };
  }

  function columnsFor(width) {
    return width < 300 ? 1 : width < 700 ? 2 : width < 1000 ? 3 : 4;
  }

  // Each card goes into the currently shortest column.
  function layout() {
    columnCount = columnsFor(gallery.clientWidth);
    const columns = Array.from({ length: columnCount }, () => ({ node: el('div', 'column'), height: 0 }));
    const visible = pins.filter(p => selected === 'all' || p.trip.folder === selected);
    photos = visible.filter(p => p.img);
    visible.forEach(pin => {
      const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
      shortest.node.append(pin.node);
      shortest.height += pin.height + 0.25;
    });
    gallery.replaceChildren(...columns.map(c => c.node));
  }

  function renderFilters() {
    const options = [{ folder: 'all', place: 'All' }, ...TRIPS];
    filters.replaceChildren(...options.map(trip => {
      const button = el('button', 'filter', trip.place);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(trip.folder === selected));
      button.addEventListener('click', () => {
        selected = trip.folder;
        renderFilters();
        layout();
      });
      return button;
    }));
  }

  function open(index) {
    current = (index + photos.length) % photos.length;
    const { trip, img } = photos[current];
    const big = document.getElementById('viewer-img');
    big.src = img.src;
    big.alt = img.alt;
    document.getElementById('viewer-caption').textContent =
      [trip.place, trip.date, ...trip.mandirs].join(' · ');
    if (!viewer.open) viewer.showModal();
  }

  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev').addEventListener('click', () => open(current - 1));
  viewer.querySelector('.viewer-next').addEventListener('click', () => open(current + 1));
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') open(current - 1);
    if (e.key === 'ArrowRight') open(current + 1);
  });
  window.addEventListener('resize', () => {
    if (pins.length && columnsFor(gallery.clientWidth) !== columnCount) layout();
  });

  async function start() {
    renderFilters();
    const results = TRIPS.map(trip => findPhotos(trip.folder));
    for (let i = 0; i < TRIPS.length; i++) {
      const found = await results[i];
      pins.push(...(found.length
        ? found.map((img, n) => photoPin(TRIPS[i], img, n))
        : [textPin(TRIPS[i])]));
      layout();
    }
  }
  start();
})();
