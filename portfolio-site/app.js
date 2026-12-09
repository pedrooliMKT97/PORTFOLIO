(() => {
  'use strict';

  const D = window.PC;
  if (!D) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const localeStorageKey = 'peaga-portfolio-language';
  const cardLines = {
    design: { pt: ['Design', ''], en: ['Design', ''] },
    posts: { pt: ['Social', 'Media'], en: ['Social', 'Media'] },
    videos: { pt: ['Edição', 'de vídeo'], en: ['Video', 'editing'] },
    identidades: { pt: ['Identidade', 'visual'], en: ['Visual', 'identity'] },
    sites: { pt: ['Landing', 'Pages'], en: ['Landing', 'Pages'] },
    sobre: { pt: ['Quem', 'sou eu?'], en: ['Who', 'am I?'] }
  };
  const typeNames = {
    art: { pt: 'Design gráfico', en: 'Graphic design' },
    video: { pt: 'Edição de vídeo', en: 'Video editing' },
    id: { pt: 'Identidade visual', en: 'Visual identity' },
    site: { pt: 'Site & landing page', en: 'Website & landing page' }
  };
  const themes = {
    design: 'folder-card--design',
    social: 'folder-card--social',
    video: 'folder-card--video',
    identity: 'folder-card--identity',
    landing: 'folder-card--landing',
    about: 'folder-card--about'
  };

  const route = document.documentElement.dataset.route || '';
  const homeView = $('#homeView');
  const folderView = $('#folderView');
  const aboutView = $('#aboutView');
  const contactView = $('#contactView');
  const folderList = $('#folderList');
  const galleryGrid = $('#galleryGrid');
  const profileCard = $('#profileCard');
  const lightbox = $('#lightbox');
  const lightboxMedia = $('#lightboxMedia');
  let language = 'pt';
  let activeCategory = null;
  let activeIndex = 0;
  let revealObserver = null;

  try {
    const saved = localStorage.getItem(localeStorageKey);
    if (saved === 'pt' || saved === 'en') language = saved;
  } catch (_) {
    language = 'pt';
  }

  const text = key => D.i18n[language]?.[key] ?? D.i18n.pt[key] ?? key;

  function applyTranslations() {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    $$('[data-i18n]').forEach(node => {
      const value = text(node.dataset.i18n);
      if (value !== undefined) node.textContent = value;
    });
    $$('[data-i18n-html]').forEach(node => {
      const value = text(node.dataset.i18nHtml);
      if (value !== undefined) node.innerHTML = value;
    });
    $$('[data-lang]').forEach(button => {
      const selected = button.dataset.lang === language;
      button.setAttribute('aria-pressed', String(selected));
    });
    if ($('#profileAbout')) $('#profileAbout').innerHTML = text('about');
    if ($('#aboutText')) $('#aboutText').innerHTML = text('about');
    renderFolders();
    renderAbout();
    renderContact();
    if (activeCategory) renderFolder(activeCategory);
  }

  function setLanguage(nextLanguage) {
    if (!D.i18n[nextLanguage] || nextLanguage === language) return;
    language = nextLanguage;
    try {
      localStorage.setItem(localeStorageKey, language);
    } catch (_) {
      // The selected language still works when browser storage is unavailable.
    }
    applyTranslations();
  }

  $$('[data-lang]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      setLanguage(button.dataset.lang);
    });
  });

  function categoryTitle(category) {
    return text(category.titleKey);
  }

  function renderFolders() {
    if (!folderList) return;
    folderList.innerHTML = D.categories.map((category, index) => {
      const title = categoryTitle(category);
      const [first, second] = cardLines[category.route]?.[language] || [title, ''];
      const count = category.type === 'about'
        ? '✳'
        : String(category.items.length).padStart(2, '0');
      const countLabel = category.type === 'about' ? '' : text('gallery_count');
      const theme = themes[category.theme] || '';
      return `
        <a class="folder-card ${theme} reveal" href="${escapeHtml(category.route)}/" aria-label="${escapeHtml(title)} — ${escapeHtml(text(category.descKey))}">
          <span class="folder-card__shape" aria-hidden="true"></span>
          <span class="folder-card__top">
            <span class="folder-card__count">${escapeHtml(count)}${countLabel ? `<small>${escapeHtml(countLabel)}</small>` : ''}</span>
            <span class="folder-card__number">0${index + 2}</span>
          </span>
          <span class="folder-card__title">
            <span>${escapeHtml(first)}</span>
            ${second ? `<em>${escapeHtml(second)}</em>` : ''}
          </span>
          <span class="folder-card__description">${escapeHtml(text(category.descKey))}</span>
          <span class="folder-card__open" aria-hidden="true">↗</span>
        </a>`;
    }).join('');
    observeReveals();
  }

  function renderAbout() {
    const facts = $('#factsList');
    const skills = $('#skillList');
    const tools = $('#toolList');
    const services = $('#serviceList');
    const t = D.i18n[language] || D.i18n.pt;
    if (facts) {
      facts.innerHTML = (t.facts || []).map(([big, label]) => `
        <div class="fact"><strong>${escapeHtml(big)}</strong><span>${escapeHtml(label)}</span></div>
      `).join('');
    }
    if (skills) {
      skills.innerHTML = (t.skills || []).map(skill => `<li>${escapeHtml(skill)}</li>`).join('');
    }
    if (tools) {
      tools.innerHTML = D.tools.map(tool => `
        <li class="tool-pill">
          <span class="tool-pill__icon"><img src="${escapeHtml(tool.icon)}" alt="" loading="lazy"></span>
          <span>${escapeHtml(tool.name)}</span>
        </li>
      `).join('');
    }
    if (services) {
      services.innerHTML = (t.svc || []).map(([name, description], index) => `
        <li><span class="service-list__number">0${index + 1}</span><span class="service-list__copy"><strong>${escapeHtml(name)}</strong><small>${escapeHtml(description)}</small></span><span aria-hidden="true">↗</span></li>
      `).join('');
    }
  }

  function renderContact() {
    const list = $('#contactSocials');
    if (!list) return;
    list.innerHTML = D.socialLinks.map(link => `
      <a href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-socials__name">${escapeHtml(link.label)}</span><span aria-hidden="true">↗</span>
      </a>
    `).join('');
  }

  function itemKind(item, category) {
    if (item.type === 'video') return 'video';
    if (item.type === 'site') return 'site';
    if (item.type === 'id') return 'id';
    return category.type === 'art' ? 'art' : item.type;
  }

  function renderGalleryItem(item, index, category) {
    const kind = itemKind(item, category);
    const image = item.src;
    const kindName = typeNames[kind]?.[language] || '';
    const isTall = kind === 'video';
    const presentationLink = item.type === 'id' && item.url;
    const websiteLink = item.type === 'site' && item.url;
    const openText = text('open_project');
    return `
      <article class="gallery-card gallery-card--${escapeHtml(kind)} reveal" style="--card-index:${index}">
        <button class="gallery-card__open" type="button" data-work-index="${index}" aria-label="${escapeHtml(openText)}: ${escapeHtml(item.title)}">
          <span class="gallery-card__media ${isTall ? 'gallery-card__media--video' : ''}">
            <img src="${escapeHtml(image)}" alt="${escapeHtml(item.title)}" loading="lazy" width="${Number(item.w) || 1200}" height="${Number(item.h) || 900}">
            <span class="gallery-card__zoom" aria-hidden="true">↗</span>
            ${kind === 'video' ? '<span class="gallery-card__play" aria-hidden="true">▶</span>' : ''}
          </span>
          <span class="gallery-card__details">
            <span class="gallery-card__kind">${escapeHtml(kindName)}</span>
            <span class="gallery-card__title">${escapeHtml(item.title)}</span>
          </span>
        </button>
        ${presentationLink ? `<a class="gallery-card__external" href="${escapeHtml(presentationLink)}" data-route="${escapeHtml(presentationLink)}" aria-label="${escapeHtml(text('see_pres'))}">${escapeHtml(text('see_pres'))}</a>` : ''}
        ${websiteLink ? `<a class="gallery-card__external" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text('visit'))}</a>` : ''}
        ${item.type === 'site' && !item.url ? `<span class="gallery-card__soon">${escapeHtml(text('soon'))}</span>` : ''}
      </article>`;
  }

  function renderFolder(category) {
    if (!folderView || !category) return;
    activeCategory = category;
    const title = categoryTitle(category);
    const folderTitle = $('#folderTitle');
    if (folderTitle) folderTitle.textContent = title;
    if ($('#folderCrumb')) $('#folderCrumb').textContent = title;
    if ($('#folderDescription')) $('#folderDescription').textContent = text(category.descKey);
    if ($('#folderCount')) $('#folderCount').textContent = String(category.items.length).padStart(2, '0');
    if ($('#galleryHint')) $('#galleryHint').textContent = text('gallery_hint');
    galleryGrid.innerHTML = category.items.map((item, index) => renderGalleryItem(item, index, category)).join('');
    observeReveals();
    document.title = `${title} | peagá criativo`;
  }

  function showRouteView() {
    const category = D.categories.find(candidate => candidate.route === route && candidate.type !== 'about');
    const isAbout = route === 'sobre';
    const isContact = route === 'contato';
    const isGallery = Boolean(category);
    const isHub = route === 'trabalhos';

    if (homeView) homeView.hidden = !(isHub || (!isGallery && !isAbout && !isContact));
    if (folderView) folderView.hidden = !isGallery;
    if (aboutView) aboutView.hidden = !isAbout;
    if (contactView) contactView.hidden = !isContact;

    if (isGallery) renderFolder(category);
    if (isAbout) document.title = `${text('about_title')} | peagá criativo`;
    if (isContact) document.title = `${text('nav_contact')} | peagá criativo`;
    if (!isGallery && !isAbout && !isContact) {
      document.title = route === 'trabalhos' ? `${text('work_title')} | peagá criativo` : 'peagá criativo | Pedro Oliveira';
    }
  }

  function observeReveals() {
    const nodes = $$('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    nodes.forEach(node => revealObserver.observe(node));
  }

  function flipProfile() {
    if (!profileCard) return;
    const flipped = profileCard.classList.toggle('is-flipped');
    const front = $('.profile-card__front', profileCard);
    const back = $('.profile-card__back', profileCard);
    if (front) {
      front.setAttribute('aria-hidden', String(flipped));
      front.inert = flipped;
    }
    if (back) {
      back.setAttribute('aria-hidden', String(!flipped));
      back.inert = !flipped;
    }
  }

  $$('[data-flip]').forEach(button => button.addEventListener('click', event => {
    event.stopPropagation();
    flipProfile();
  }));

  function openLightbox(index) {
    if (!activeCategory || !activeCategory.items[index]) return;
    activeIndex = index;
    const item = activeCategory.items[index];
    const kind = itemKind(item, activeCategory);
    const categoryLabel = categoryTitle(activeCategory);
    $('#lightboxCategory').textContent = categoryLabel;
    $('#lightboxTitle').textContent = item.title;
    $('#lightboxCounter').textContent = `${String(index + 1).padStart(2, '0')} / ${String(activeCategory.items.length).padStart(2, '0')}`;
    const link = $('#lightboxLink');
    link.hidden = true;
    link.removeAttribute('href');
    link.textContent = '';

    if (kind === 'video') {
      lightboxMedia.innerHTML = `<div class="lightbox__video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.yt)}?autoplay=1&rel=0" title="${escapeHtml(item.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
    } else {
      const largeImage = item.type === 'site' ? (item.long || item.full || item.src) : item.src;
      lightboxMedia.innerHTML = `<img src="${escapeHtml(largeImage)}" alt="${escapeHtml(item.title)}" class="lightbox__image">`;
    }

    if (item.type === 'site' && item.url) {
      link.href = item.url;
      link.textContent = text('visit');
      link.hidden = false;
    } else if (item.type === 'id' && item.url) {
      link.href = item.url;
      link.textContent = text('see_pres');
      link.hidden = false;
    }

    if (!lightbox.open) {
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
    }
    document.body.classList.add('modal-open');
    updateLightboxArrows();
  }

  function closeLightbox() {
    if (typeof lightbox.close === 'function' && lightbox.open) lightbox.close();
    else lightbox.removeAttribute('open');
    lightboxMedia.innerHTML = '';
    document.body.classList.remove('modal-open');
  }

  function updateLightboxArrows() {
    const multiple = Boolean(activeCategory && activeCategory.items.length > 1);
    $('[data-lightbox-prev]').hidden = !multiple;
    $('[data-lightbox-next]').hidden = !multiple;
  }

  function moveLightbox(direction) {
    if (!activeCategory?.items.length) return;
    const count = activeCategory.items.length;
    openLightbox((activeIndex + direction + count) % count);
  }

  galleryGrid?.addEventListener('click', event => {
    const button = event.target.closest('[data-work-index]');
    if (button) openLightbox(Number(button.dataset.workIndex));
  });
  $('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
  $('[data-lightbox-prev]')?.addEventListener('click', () => moveLightbox(-1));
  $('[data-lightbox-next]')?.addEventListener('click', () => moveLightbox(1));
  lightbox?.addEventListener('click', event => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox?.addEventListener('close', () => {
    lightboxMedia.innerHTML = '';
    document.body.classList.remove('modal-open');
  });
  document.addEventListener('keydown', event => {
    if (!lightbox?.open) return;
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  });

  D.socialLinks.forEach(link => {
    const anchor = document.querySelector(`[data-social="${link.key}"]`);
    if (anchor) anchor.href = link.href;
  });
  const whatsAppUrl = D.socialLinks.find(link => link.key === 'whatsapp')?.href;
  if (whatsAppUrl) $$('.contact-whatsapp, [data-whatsapp]').forEach(anchor => { anchor.href = whatsAppUrl; });
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  applyTranslations();
  showRouteView();
  observeReveals();
})();
