(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const state = {
    lang: getInitialLang(),
    theme: getInitialTheme(),
    activeFilter: 'all',
    bannerDismissed: false,
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem('site-lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return DATA.defaultLang || 'zh';
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem('site-theme-anime');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {}
    return DATA.defaultTheme || 'light';
  }

  // Inline SVG icons (零外部图标库依赖，离线同样清晰)
  const ICONS = {
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>',
    x: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    wechat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8.69 4C4.44 4 1 6.91 1 10.5c0 2.02 1.1 3.83 2.83 5.02l-.72 2.15 2.51-1.26c.96.27 1.99.42 3.07.42.34 0 .68-.02 1.01-.05-.21-.58-.33-1.2-.33-1.85 0-3.32 3.16-6.01 7.06-6.01.29 0 .58.02.86.05C16.57 6.1 12.97 4 8.69 4zm-2.6 5.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm5.16 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM16.43 10.1c-3.36 0-6.09 2.25-6.09 5.02s2.73 5.03 6.09 5.03c.72 0 1.41-.11 2.05-.3l2.06 1.04-.56-1.76c1.54-.94 2.55-2.39 2.55-4.01 0-2.77-2.73-5.02-6.1-5.02zm-2.06 4.12a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7zm4.13 0a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z"/></svg>',
    xiaohongshu: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 9h6"/><path d="M9 13h4"/></svg>',
    jike: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3v12a5 5 0 0 1-5 5H6"/><circle cx="17" cy="7" r="1.5" fill="currentColor"/></svg>',
    mail: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    compass: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    arrowRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    qr: '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',
  };

  function el(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('site-theme-anime', theme);
    } catch (e) {}
    const btn = el('theme-toggle');
    if (btn) {
      btn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
      btn.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function toggleLang() {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    state.activeFilter = 'all';
    try {
      localStorage.setItem('site-lang', state.lang);
    } catch (e) {}
    renderAll();
  }

  function renderAll() {
    const t = DATA.i18n[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = t.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.meta.description);

    // 1. Banner
    const banner = el('locale-banner');
    banner.classList.toggle('is-hidden', state.bannerDismissed);
    el('banner-text').textContent = t.banner.text;
    el('banner-switch').textContent = t.banner.action;

    // 2. Header & Nav
    el('brand-wordmark').textContent = t.nav.brand;
    el('lang-toggle-label').textContent = t.nav.langToggle;
    renderNav(el('desktop-nav'), t.nav.items);
    renderNav(el('mobile-nav'), t.nav.items, true);

    // 3. Hero + About Me
    const avatar = el('hero-avatar');
    avatar.src = DATA.avatar;
    avatar.alt = t.hero.name;
    el('hero-name').textContent = t.hero.name;
    el('hero-role').textContent = t.hero.role;
    el('hero-motto').textContent = t.hero.motto;
    el('hero-status').textContent = t.hero.statusBadge;
    el('about-heading').textContent = t.hero.aboutHeading;

    const aboutBody = el('about-body');
    aboutBody.innerHTML = t.hero.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    const cta = el('about-cta');
    cta.href = t.hero.aboutCtaHref;
    el('about-cta-text').textContent = t.hero.aboutCta;

    renderSocials(el('hero-socials'), 'social-btn');

    // 4. Projects / Building
    el('projects-heading').textContent = t.projects.heading;
    el('projects-subtitle').textContent = t.projects.subtitle;
    renderFilters(t.projects.filters);
    renderProjects(t.projects);

    // 5. Learning Notes
    el('notes-heading').textContent = t.notes.heading;
    el('notes-subtitle').textContent = t.notes.subtitle;
    renderNotes(t.notes);

    // 6. Footer
    el('footer-motto').textContent = t.footer.motto;
    renderFooterColumns(t.footer.columns);
    renderSocials(el('footer-socials'), 'footer-social-link', true);
    el('footer-lang-label').textContent = state.lang === 'zh' ? '简体中文' : 'English';
    el('footer-badge').textContent = t.footer.badge;
    el('footer-copyright').textContent = t.footer.copyright;
  }

  function renderNav(container, items, closeMobileOnClick) {
    container.innerHTML = items
      .map((item) => {
        const attrs = item.isContactModal
          ? 'data-open-contact="true"'
          : '';
        return `<a class="nav-link" href="${escapeHtml(item.href)}" ${attrs}>${escapeHtml(item.label)}</a>`;
      })
      .join('');

    container.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', (e) => {
        if (a.dataset.openContact === 'true') {
          e.preventDefault();
          openContactModal();
        }
        if (closeMobileOnClick) {
          closeMobileMenu();
        }
      });
    });
  }

  function renderSocials(container, className, includeEmail) {
    const list = (DATA.contact.socials || []).filter((s) => s.url);
    const items = [...list];
    const hasMail = items.some((s) => s.id === 'mail');
    if (includeEmail && DATA.contact.email && !hasMail) {
      items.push({ id: 'mail', label: 'Email', url: `mailto:${DATA.contact.email}` });
    }

    container.innerHTML = items
      .map((item) => {
        const icon = ICONS[item.id] || ICONS.globe;
        if (item.isWechatModal) {
          return `<button type="button" class="${className}" data-open-contact="true" aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}">${icon}</button>`;
        }
        const external = item.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : '';
        return `<a class="${className}" href="${escapeHtml(item.url)}" ${external} aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}">${icon}</a>`;
      })
      .join('');

    container.querySelectorAll('[data-open-contact="true"]').forEach((btn) => {
      btn.addEventListener('click', openContactModal);
    });
  }

  function renderFilters(filters) {
    const bar = el('projects-filters');
    bar.innerHTML = filters
      .map(
        (f) =>
          `<button type="button" role="tab" aria-selected="${state.activeFilter === f.key}" class="filter-pill ${
            state.activeFilter === f.key ? 'is-active' : ''
          }" data-filter="${escapeHtml(f.key)}">${escapeHtml(f.label)}</button>`
      )
      .join('');

    bar.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFilter = btn.dataset.filter;
        const t = DATA.i18n[state.lang];
        renderFilters(t.projects.filters);
        renderProjects(t.projects);
      });
    });
  }

  function renderProjects(projectsData) {
    const grid = el('projects-grid');
    const filtered =
      state.activeFilter === 'all'
        ? projectsData.items
        : projectsData.items.filter((item) => item.statusKey === state.activeFilter);

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${escapeHtml(projectsData.emptyText)}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const iconSvg = ICONS[item.icon] || ICONS.sparkles;
        const accentClass = `project-icon--${item.accent || 'amber'}`;
        const badgeClass = item.statusKey === 'done' ? 'status-badge--done' : '';
        const tagsHtml = (item.tags || [])
          .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
          .join('');

        return `
          <button type="button" class="project-card" data-project-id="${escapeHtml(item.id)}">
            <div class="project-card__top">
              <div class="project-icon ${accentClass}" aria-hidden="true">${iconSvg}</div>
              <div style="flex:1; min-width:0;">
                <div class="project-card__heading-row">
                  <h3 class="project-card__title">${escapeHtml(item.name)}</h3>
                  <span class="status-badge ${badgeClass}">${escapeHtml(item.statusLabel)}</span>
                </div>
                <p class="project-card__summary">${escapeHtml(item.summary)}</p>
              </div>
            </div>
            <div class="project-card__tags">${tagsHtml}</div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-project-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const item = projectsData.items.find((p) => p.id === card.dataset.projectId);
        if (item) openProjectModal(item);
      });
    });
  }

  function renderNotes(notesData) {
    const list = el('notes-list');
    list.innerHTML = notesData.items
      .map(
        (note) => `
        <button type="button" class="note-item" data-note-id="${escapeHtml(note.id)}">
          <div class="note-meta">
            <span class="note-date">${escapeHtml(note.date)}</span>
            <span class="note-tag">${escapeHtml(note.tag)}</span>
            <span>${escapeHtml(note.readTime)}</span>
          </div>
          <h3 class="note-title">${escapeHtml(note.title)}</h3>
          <p class="note-excerpt">${escapeHtml(note.excerpt)}</p>
          <span class="note-readmore">${escapeHtml(notesData.readLabel)} ${ICONS.arrowRight}</span>
        </button>
      `
      )
      .join('');

    list.querySelectorAll('[data-note-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const note = notesData.items.find((n) => n.id === btn.dataset.noteId);
        if (note) openNoteModal(note);
      });
    });
  }

  function renderFooterColumns(columns) {
    const grid = el('footer-grid');
    grid.innerHTML = columns
      .map(
        (col) => `
        <div>
          <h4 class="footer-col-title">${escapeHtml(col.title)}</h4>
          <ul class="footer-links">
            ${col.links
              .map((link) => {
                const attrs = link.isWechatModal
                  ? 'data-open-contact="true"'
                  : link.href.startsWith('http')
                  ? 'target="_blank" rel="noopener noreferrer"'
                  : '';
                return `<li><a href="${escapeHtml(link.href)}" ${attrs}>${escapeHtml(link.label)}</a></li>`;
              })
              .join('')}
          </ul>
        </div>
      `
      )
      .join('');

    grid.querySelectorAll('[data-open-contact="true"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
      });
    });
  }

  // ============================================================
  // Modals
  // ============================================================
  function openModal(modalEl) {
    modalEl.hidden = false;
    requestAnimationFrame(() => {
      modalEl.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      setTimeout(() => {
        if (!m.classList.contains('is-open')) m.hidden = true;
      }, 180);
    });
    document.body.style.overflow = '';
  }

  function openContactModal() {
    const t = DATA.i18n[state.lang].modals;
    el('contact-modal-title').textContent = t.contactTitle;
    el('contact-modal-subtitle').textContent = t.contactSubtitle;

    const qrBox = el('contact-qr-box');
    if (DATA.contact.wechatQr) {
      qrBox.innerHTML = `<img src="${escapeHtml(DATA.contact.wechatQr)}" alt="WeChat QR Code" />`;
    } else {
      qrBox.innerHTML = `
        <div class="contact-qr-placeholder">
          ${ICONS.qr}
          <div>${escapeHtml(t.qrHint)}</div>
        </div>
      `;
    }

    const rows = [];
    if (DATA.contact.wechatId) {
      rows.push({ label: t.wechatLabel, value: DATA.contact.wechatId });
    }
    if (Array.isArray(DATA.contact.emails) && DATA.contact.emails.length) {
      DATA.contact.emails.forEach((em) => {
        if (!em || !em.value) return;
        const label = state.lang === 'zh' ? em.labelZh || t.emailLabel : em.labelEn || t.emailLabel;
        rows.push({ label, value: em.value });
      });
    } else if (DATA.contact.email) {
      rows.push({ label: t.emailLabel, value: DATA.contact.email });
    }

    const rowsEl = el('contact-rows');
    rowsEl.innerHTML = rows
      .map(
        (r) => `
        <div class="contact-row">
          <div>
            <span class="contact-row__label">${escapeHtml(r.label)}</span>
            <span class="contact-row__value">${escapeHtml(r.value)}</span>
          </div>
          <button type="button" class="btn-subtle" data-copy-value="${escapeHtml(r.value)}">${escapeHtml(t.copyBtn)}</button>
        </div>
      `
      )
      .join('');

    rowsEl.querySelectorAll('[data-copy-value]').forEach((btn) => {
      btn.addEventListener('click', () => {
        copyText(btn.dataset.copyValue, btn, t.copyBtn, t.copiedBtn);
      });
    });

    openModal(el('contact-modal'));
  }

  function openNoteModal(note) {
    el('reader-modal-title').textContent = note.title;
    el('reader-modal-meta').innerHTML = `
      <span class="note-date">${escapeHtml(note.date)}</span>
      <span class="note-tag">${escapeHtml(note.tag)}</span>
      <span>${escapeHtml(note.readTime)}</span>
    `;
    el('reader-modal-body').innerHTML = note.content.map((p) => `<p>${escapeHtml(p)}</p>`).join('');
    openModal(el('reader-modal'));
  }

  function openProjectModal(item) {
    const t = DATA.i18n[state.lang].modals;
    el('reader-modal-title').textContent = item.name;
    el('reader-modal-meta').innerHTML = `
      <span class="status-badge ${item.statusKey === 'done' ? 'status-badge--done' : ''}">${escapeHtml(item.statusLabel)}</span>
      ${(item.tags || []).map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join('')}
    `;

    let actionHtml = '';
    const hasDemo = item.url && item.url.startsWith('http');
    const hasRepo = item.repoUrl && item.repoUrl.startsWith('http');
    if (hasDemo || hasRepo) {
      const buttons = [];
      if (hasDemo) {
        const primaryLabel = hasRepo ? t.openLink : t.visitRepo || t.openLink;
        buttons.push(
          `<a class="btn-primary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            primaryLabel
          )} ${ICONS.external}</a>`
        );
      }
      if (hasRepo) {
        buttons.push(
          `<a class="btn-secondary" href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github} ${escapeHtml(
            t.sourceLink || 'GitHub'
          )}</a>`
        );
      }
      actionHtml = `<div class="modal-actions">${buttons.join('')}</div>`;
    } else if (!item.url) {
      actionHtml = `<div class="project-detail-tip">${escapeHtml(t.inProgressTip)}</div>`;
    }

    el('reader-modal-body').innerHTML = `
      <p>${escapeHtml(item.summary)}</p>
      <p>${escapeHtml(item.detail || '')}</p>
      ${actionHtml}
    `;
    openModal(el('reader-modal'));
  }

  function copyText(text, btn, defaultLabel, copiedLabel) {
    const onDone = () => {
      btn.textContent = copiedLabel;
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, cb) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(textarea);
    cb();
  }

  function closeMobileMenu() {
    el('mobile-drawer').classList.remove('is-open');
    el('mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }

  // ============================================================
  // Event Listeners & Init
  // ============================================================
  el('theme-toggle').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  el('lang-toggle').addEventListener('click', toggleLang);
  el('banner-switch').addEventListener('click', toggleLang);
  el('footer-lang-pill').addEventListener('click', toggleLang);

  el('banner-close').addEventListener('click', () => {
    state.bannerDismissed = true;
    el('locale-banner').classList.add('is-hidden');
  });

  el('mobile-menu-btn').addEventListener('click', () => {
    const drawer = el('mobile-drawer');
    const isOpen = drawer.classList.toggle('is-open');
    el('mobile-menu-btn').setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileMenu();
    }
  });

  window.addEventListener(
    'scroll',
    () => {
      el('site-header').classList.toggle('is-scrolled', window.scrollY > 8);
    },
    { passive: true }
  );

  applyTheme(state.theme);
  renderAll();
})();
