/* =====================================================================
   LIBHU HILL RESORT — RENDER ENGINE
   Binabasa nito ang laman mula sa data.js (o sa localStorage kapag may
   naka-save na live edit mula sa admin.html) at ipinapakita sa page.
   HINDI ito kailangang i-edit — sa admin.html o data.js gawin ang edits.
   ===================================================================== */
(function(){
  function normalizeRoomImages(source){
    if(!source || !Array.isArray(source.rooms)) return source;
    source.rooms = source.rooms.map(room => {
      if(room && typeof room.images === 'string') {
        room.images = room.images.split('\n').map(s => s.trim()).filter(Boolean);
      }
      return room;
    });
    return source;
  }

  function getData(){
    try{
      const live = localStorage.getItem('libhuLiveData');
      if(live) return normalizeRoomImages(JSON.parse(live));
    }catch(e){ /* ignore malformed override, fall back to default */ }
    return normalizeRoomImages(window.LIBHU_DATA);
  }

  const D = getData();
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  /* ---- head / meta (best-effort refresh; static tags already cover crawlers) ---- */
  if(D.meta){
    if(D.meta.siteTitle) document.title = D.meta.siteTitle;
    const desc = document.querySelector('meta[name="description"]');
    if(desc && D.meta.description) desc.setAttribute('content', D.meta.description);
  }

  /* ---- brand (header + footer) ---- */
  document.querySelectorAll('[data-bind="brand-name"]').forEach(el => el.textContent = D.brand.name);
  document.querySelectorAll('[data-bind="brand-sub"]').forEach(el => el.textContent = D.brand.sub);
  document.querySelectorAll('[data-bind="brand-phone-href"]').forEach(el => el.setAttribute('href','tel:'+D.brand.phone));
  document.querySelectorAll('[data-bind="brand-phone-text"]').forEach(el => el.textContent = D.brand.phoneDisplay);

  /* ---- hero ---- */
  const hero = D.hero;
  document.getElementById('heroTagline').textContent = hero.tagline;
  document.getElementById('heroTitle').textContent = hero.title;
  document.getElementById('heroLede').textContent = hero.lede;
  document.getElementById('heroFacts').innerHTML = hero.facts.map(f =>
    `<div class="fact"><div class="num">${esc(f.num)}</div><div class="lbl">${esc(f.lbl)}</div></div>`
  ).join('');

  /* ---- about ---- */
  const about = D.about;
  document.getElementById('aboutEyebrow').textContent = about.eyebrow;
  document.getElementById('aboutTitle').textContent = about.title;
  document.getElementById('aboutIntro').textContent = about.intro;
  document.getElementById('aboutGrid').innerHTML = about.cards.map(c =>
    `<div class="about-card"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`
  ).join('');
  document.getElementById('amenityStrip').innerHTML = about.chips.map(c =>
    `<span class="amenity-chip">${esc(c)}</span>`
  ).join('');

  /* ---- reviews ---- */
  const rv = D.reviews;
  document.getElementById('reviewScore').textContent = rv.score;
  document.getElementById('reviewTitle').textContent = rv.title;
  document.getElementById('reviewSubtitle').textContent = rv.subtitle;
  document.getElementById('reviewBars').innerHTML = rv.rows.map(r => `
    <div class="score-row"><span>${esc(r.label)}</span><div class="bar"><div class="bar-fill" style="width:${(r.value/10*100)}%"></div></div><span class="score-val">${esc(r.value)}</span></div>
  `).join('');

  /* ---- services ---- */
  document.getElementById('servicesGrid').innerHTML = D.services.map((s,i) => `
    <div class="service-card"><div class="service-num">${String(i+1).padStart(2,'0')}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>
  `).join('');

  /* ---- rooms ---- */
  document.getElementById('roomGrid').innerHTML = D.rooms.map((r, i) => {
    const thumbUrl = Array.isArray(r.images) && r.images.length ? r.images[0] : '';
    const roomCap = r.beds || r.cap || '';
    const roomAmen = Array.isArray(r.tags) ? r.tags.join(' · ') : r.amen || '';
    const roomTitle = r.name || 'Room';
    return `
    <div class="room-card" data-room-index="${i}" role="button" tabindex="0" aria-label="View ${esc(roomTitle)} details">
      <div class="room-thumb" style="background-image:url('${esc(thumbUrl)}');"></div>
      <div class="room-body">
        <h3>${esc(roomTitle)}</h3>
        <span class="room-cap">${esc(roomCap)}</span>
        <p class="room-amen">${esc(roomAmen)}</p>
        <div class="room-price"><span class="rate-badge">See live rates</span></div>
      </div>
    </div>`;
  }).join('');
  document.getElementById('roomsNote').innerHTML = esc(D.roomsNote).replace(/Policies/, '<a href="#policies" style="text-decoration:underline;">Policies</a>');

  const roomModal = document.getElementById('roomModal');
  const modalRoomName = document.getElementById('modalRoomName');
  const modalRoomCap = document.getElementById('modalRoomCap');
  const modalRoomAmen = document.getElementById('modalRoomAmen');
  const modalRoomDetails = document.getElementById('modalRoomDetails');
  const modalRoomThumb = document.getElementById('modalRoomThumb');
  const modalRoomThumbs = document.getElementById('modalRoomThumbs');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const modalClose = document.getElementById('modalClose');
  let activeRoomImages = [];
  let activeRoomImageIndex = 0;

  function updateRoomModalImage(){
    const imageUrl = activeRoomImages[activeRoomImageIndex] || '';
    modalRoomThumb.style.backgroundImage = imageUrl ? `url('${esc(imageUrl)}')` : 'none';
    modalRoomThumbs.querySelectorAll('.room-modal-thumb-item').forEach((thumb, idx) => {
      thumb.classList.toggle('active', idx === activeRoomImageIndex);
    });
  }

  function openRoomModal(room){
    modalRoomName.textContent = room.name || 'Room details';
    modalRoomCap.textContent = room.beds || room.cap || '';
    modalRoomAmen.textContent = room.rating || (Array.isArray(room.tags) && room.tags.length ? room.tags.join(' · ') : (room.amen || ''));

    const description = room.description || room.details || '';
    const detailsBlocks = [];
    if(Array.isArray(room.bathroom) && room.bathroom.length){
      detailsBlocks.push(`<div class="room-meta-block"><strong>Private Bathroom</strong><p>${esc(room.bathroom.join(', '))}</p></div>`);
    }
    if(Array.isArray(room.view) && room.view.length){
      detailsBlocks.push(`<div class="room-meta-block"><strong>View</strong><p>${esc(room.view.join(', '))}</p></div>`);
    }
    if(Array.isArray(room.facilities) && room.facilities.length){
      detailsBlocks.push(`<div class="room-meta-block"><strong>Facilities</strong><p>${esc(room.facilities.join(', '))}</p></div>`);
    }
    if(room.smoking){
      detailsBlocks.push(`<div class="room-meta-block"><strong>Smoking</strong><p>${esc(room.smoking)}</p></div>`);
    }

    modalRoomDetails.innerHTML = description
      ? `<p>${esc(description).replace(/\n/g, '<br>')}</p>${detailsBlocks.join('')}`
      : (detailsBlocks.length ? detailsBlocks.join('') : 'No additional details available.');

    activeRoomImages = Array.isArray(room.images) ? room.images : [];
    activeRoomImageIndex = 0;
    modalRoomThumbs.innerHTML = activeRoomImages.length ? activeRoomImages.map((img, idx) => `
      <button class="room-modal-thumb-item${idx===0 ? ' active' : ''}" type="button" data-thumb-index="${idx}" style="background-image:url('${esc(img)}');"></button>
    `).join('') : '<div style="color:var(--ink-soft); font-size:14px;">No room images added yet.</div>';
    updateRoomModalImage();
    roomModal.classList.add('open');
    roomModal.setAttribute('aria-hidden', 'false');
  }
  function closeRoomModal(){
    roomModal.classList.remove('open');
    roomModal.setAttribute('aria-hidden', 'true');
  }
  modalClose.addEventListener('click', closeRoomModal);
  roomModal.addEventListener('click', (e) => {
    if(e.target === roomModal) closeRoomModal();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeRoomModal();
  });
  modalPrev.addEventListener('click', () => {
    if(!activeRoomImages.length) return;
    activeRoomImageIndex = (activeRoomImageIndex + activeRoomImages.length - 1) % activeRoomImages.length;
    updateRoomModalImage();
  });
  modalNext.addEventListener('click', () => {
    if(!activeRoomImages.length) return;
    activeRoomImageIndex = (activeRoomImageIndex + 1) % activeRoomImages.length;
    updateRoomModalImage();
  });
  modalRoomThumbs.addEventListener('click', (e) => {
    const button = e.target.closest('.room-modal-thumb-item');
    if(!button) return;
    activeRoomImageIndex = +button.getAttribute('data-thumb-index');
    updateRoomModalImage();
  });
  document.querySelectorAll('.room-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = +card.getAttribute('data-room-index');
      openRoomModal(D.rooms[idx]);
    });
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = +card.getAttribute('data-room-index');
        openRoomModal(D.rooms[idx]);
      }
    });
  });

  /* ---- restaurants ---- */
  document.getElementById('restaurantGrid').innerHTML = D.restaurants.map(r => `
    <div class="restaurant-card">
      <h3>${esc(r.name)}</h3>
      <div class="r-line"><span>Cuisine</span><span>${esc(r.cuisine)}</span></div>
      <div class="r-line"><span>Open for</span><span>${esc(r.openFor)}</span></div>
      <div class="r-line"><span>Ambience</span><span>${esc(r.ambience)}</span></div>
      ${r.dietary ? `<div class="r-line"><span>Dietary</span><span>${esc(r.dietary)}</span></div>` : ''}
    </div>`).join('');

  /* ---- gallery ---- */
  document.getElementById('galGrid').innerHTML = D.gallery.map(g =>
    g.img
      ? `<div class="gal-tile" style="background:#000 url('${esc(g.img)}') center/cover; align-items:flex-end;"><span style="background:rgba(0,0,0,.55); color:#fff; padding:4px 8px; border-radius:4px;">${esc(g.label)}</span></div>`
      : `<div class="gal-tile"><span>${esc(g.label)}</span></div>`
  ).join('');

  /* ---- policies ---- */
  document.getElementById('policyGrid').innerHTML = D.policies.map(p =>
    `<div class="policy-row"><span>${esc(p.label)}</span><span>${esc(p.value)}</span></div>`
  ).join('');
  document.getElementById('nearbyNote').textContent = D.nearby;

  /* ---- contact ---- */
  const c = D.contact;
  document.getElementById('contactAddress').textContent = c.address;
  document.getElementById('contactPhone').textContent = c.phoneDisplay;
  document.getElementById('contactPhone').setAttribute('href','tel:'+c.phone);
  document.getElementById('contactEmail').textContent = c.email;
  document.getElementById('contactEmail').setAttribute('href','mailto:'+c.email);
  document.getElementById('contactFb').textContent = c.facebookDisplay;
  document.getElementById('contactFb').setAttribute('href', c.facebook);
  document.getElementById('mapIframe').setAttribute('src', 'https://www.google.com/maps?q='+encodeURIComponent(c.mapQuery)+'&output=embed');

  /* ---- footer ---- */
  document.getElementById('footerText').textContent = D.footer.text;

  /* ---- accordions: amenities / menu / faq ---- */
  function buildAccordion(containerId, data, panelRenderer, idPrefix){
    const container = document.getElementById(containerId);
    if(!container) return;
    container.innerHTML = '';
    data.forEach((entry, i) => {
      const item = document.createElement('div');
      item.className = 'acc-item';
      const panelId = idPrefix + '-' + i;
      item.innerHTML = `
        <h3>
          <button class="acc-trigger" aria-expanded="false" aria-controls="${panelId}">
            <span>${esc(entry.title || entry.q)}</span><span class="plus">+</span>
          </button>
        </h3>
        <div class="acc-panel" id="${panelId}" role="region">
          <div class="acc-panel-inner">${panelRenderer(entry)}</div>
        </div>`;
      container.appendChild(item);
    });
    container.addEventListener('click', (e) => {
      const trigger = e.target.closest('.acc-trigger');
      if(!trigger) return;
      const panel = trigger.closest('.acc-item').querySelector('.acc-panel');
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      panel.style.maxHeight = expanded ? null : panel.scrollHeight + 'px';
    });
  }

  buildAccordion('menuAccordion', D.menu, (cat) =>
    cat.items.map(([name, price]) => `
      <div class="menu-line"><span class="m-name">${esc(name)}</span><span class="m-price">&#8369;${esc(price)}</span></div>
    `).join(''), 'menu-panel');

  buildAccordion('amenitiesAccordion', D.amenities, (cat) => `
    <ul style="grid-column:1/-1; display:flex; flex-direction:column; gap:8px;">
      ${cat.items.map(txt => `<li class="menu-line" style="border-bottom:1px dotted var(--line); list-style:none;"><span class="m-name">${esc(txt)}</span></li>`).join('')}
    </ul>`, 'amen-panel');

  buildAccordion('faqAccordion', D.faq, (item) =>
    `<p style="grid-column:1/-1; font-size:14px; color:var(--ink-soft); padding-bottom:6px;">${esc(item.a)}</p>`, 'faq-panel');

  /* ---- JSON-LD structured data (SEO) — built from live data so it stays in sync ---- */
  try{
    const ld = {
      "@context":"https://schema.org",
      "@type":"Resort",
      "name": D.brand.name + ' ' + D.brand.sub,
      "image": D.meta.ogImage,
      "telephone": D.contact.phone,
      "email": D.contact.email,
      "address": { "@type":"PostalAddress", "streetAddress": D.contact.address, "addressCountry":"PH" },
      "url": D.meta.canonicalUrl,
      "aggregateRating": { "@type":"AggregateRating", "ratingValue": D.reviews.score, "bestRating":"10", "ratingCount":"23" },
      "amenityFeature": D.about.chips.map(c => ({ "@type":"LocationFeatureSpecification", "name": c }))
    };
    const tag = document.getElementById('ldjson');
    if(tag) tag.textContent = JSON.stringify(ld);
  }catch(e){}
})();
