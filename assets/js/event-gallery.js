(() => {
  const filters = document.getElementById('event-filters');
  const gallery = document.getElementById('event-gallery-grid');
  const viewer = document.getElementById('event-viewer');
  const viewerImg = document.getElementById('event-viewer-img');
  const viewerCaption = document.getElementById('event-viewer-caption');
  if (!filters || !gallery || !viewer || !viewerImg || !viewerCaption) return;

  const photos = [];
  (Array.isArray(window.eventsData) ? window.eventsData : []).forEach(event => {
    const count = Math.max(0, Number(event.imageCount) || 0);
    for (let number = 1; number <= count; number++) {
      photos.push({
        category: event.category,
        src: `assets/events/${event.folder}/${number}.jpg`,
        caption: `${event.category} · ${number}`,
        alt: `${event.category}, photograph ${number}`
      });
    }
  });

  let activeCategory = 'All';
  let visiblePhotos = [];
  let currentIndex = 0;

  const categories = ['All', ...new Set(photos.map(photo => photo.category))];
  filters.innerHTML = '';
  categories.forEach(category => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'event-filter-button';
    button.textContent = category;
    button.setAttribute('aria-pressed', String(category === activeCategory));
    button.addEventListener('click', () => {
      activeCategory = category;
      filters.querySelectorAll('button').forEach(item => {
        item.setAttribute('aria-pressed', String(item.textContent === activeCategory));
      });
      renderGallery();
    });
    filters.appendChild(button);
  });

  function renderGallery() {
    visiblePhotos = activeCategory === 'All'
      ? photos
      : photos.filter(photo => photo.category === activeCategory);
    gallery.innerHTML = '';

    if (!visiblePhotos.length) {
      const message = document.createElement('p');
      message.className = 'event-gallery-empty';
      message.textContent = 'Event photographs will appear here soon.';
      gallery.appendChild(message);
      return;
    }

    visiblePhotos.forEach((photo, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'event-gallery-photo';
      button.setAttribute('aria-label', `Open ${photo.alt}`);
      const img = document.createElement('img');
      img.src = photo.src;
      img.alt = photo.alt;
      img.loading = 'lazy';
      img.addEventListener('error', () => button.remove(), { once: true });
      const caption = document.createElement('span');
      caption.textContent = photo.category;
      button.append(img, caption);
      button.addEventListener('click', () => openViewer(index));
      gallery.appendChild(button);
    });
  }

  function openViewer(index) {
    if (!visiblePhotos.length) return;
    currentIndex = index;
    updateViewer();
    if (typeof viewer.showModal === 'function') viewer.showModal();
    else viewer.setAttribute('open', '');
  }

  function updateViewer() {
    const photo = visiblePhotos[currentIndex];
    if (!photo) return;
    viewerImg.src = photo.src;
    viewerImg.alt = photo.alt;
    viewerCaption.textContent = photo.caption;
  }

  function moveViewer(direction) {
    if (!visiblePhotos.length) return;
    currentIndex = (currentIndex + direction + visiblePhotos.length) % visiblePhotos.length;
    updateViewer();
  }

  viewer.querySelector('.viewer-close')?.addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev')?.addEventListener('click', () => moveViewer(-1));
  viewer.querySelector('.viewer-next')?.addEventListener('click', () => moveViewer(1));
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  document.addEventListener('keydown', event => {
    if (!viewer.open) return;
    if (event.key === 'ArrowLeft') moveViewer(-1);
    if (event.key === 'ArrowRight') moveViewer(1);
  });

  renderGallery();
})();
