/* =========================================
   n.oc — Log Page Logic
   ========================================= */

(function () {
  'use strict';

  const timeline = document.getElementById('logTimeline');
  const filterBar = document.getElementById('logFilterBar');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  let currentTag = 'all';

  // ─── 모든 태그 수집 ──────────────────────────────────────────
  function collectTags() {
    const tagSet = new Set();
    LOG_ENTRIES.forEach(entry => {
      entry.tags.forEach(tag => tagSet.add(tag));
    });
    return [...tagSet];
  }

  // ─── 태그 필터 버튼 렌더링 ───────────────────────────────────
  function renderFilterBtns() {
    if (!filterBar) return;

    const tags = collectTags();
    const tagBtns = tags.map(tag => `
      <button class="filter-btn" data-tag="${tag}">${tag}</button>
    `).join('');

    filterBar.innerHTML = `<button class="filter-btn active" data-tag="all">전체</button>${tagBtns}`;

    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTag = btn.dataset.tag;
        filterEntries();
      });
    });
  }

  // ─── 로그 엔트리 렌더링 ──────────────────────────────────────
  function renderTimeline() {
    if (!timeline) return;

    timeline.innerHTML = LOG_ENTRIES.map(entry => `
      <div class="log-entry" data-tags="${entry.tags.join(',')}" data-id="${entry.id}">
        <div class="log-dot"></div>
        <div class="log-card">
          ${renderCardHeader(entry)}
          <div class="log-card-body">
            ${renderCardContent(entry)}
          </div>
          ${entry.chars && entry.chars.length > 0 ? renderCardFooter(entry) : ''}
        </div>
      </div>
    `).join('');

    // 이미지 라이트박스 이벤트
    timeline.querySelectorAll('.log-image-item').forEach(item => {
      item.addEventListener('click', () => {
        const src = item.dataset.src || '';
        const caption = item.dataset.caption || '';
        openLightbox(src, caption);
      });
    });
  }

  function renderCardHeader(entry) {
    const typeIcons = { text: '✏️', quote: '💬', sketch: '📝', image: '🖼️' };
    return `
      <div class="log-card-header">
        <div class="log-card-meta">
          <span class="log-type-icon">${typeIcons[entry.type] || '📌'}</span>
          <span class="log-date">${entry.date}</span>
          <div class="log-tags">
            ${entry.tags.map(t => `<span class="badge">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderCardContent(entry) {
    switch (entry.type) {
      case 'text':
        return `<div class="log-text-content">${entry.content.split('\n\n').map(p => `<p>${p.trim()}</p>`).join('')}</div>`;

      case 'quote':
        return `
          <div class="log-quote-content">
            ${entry.quote}
            ${entry.source ? `<div class="log-quote-source">${entry.source}</div>` : ''}
          </div>
        `;

      case 'sketch':
        return `
          <div class="log-sketch-content">
            ${entry.title ? `<div class="log-sketch-title">${entry.title}</div>` : ''}
            <pre style="white-space:pre-wrap; font-family:inherit; font-size:0.88rem; line-height:1.7;">${entry.content}</pre>
          </div>
        `;

      case 'image':
        const images = entry.images || [];
        const gridClass = images.length === 1 ? 'single' : images.length === 2 ? 'double' : 'triple';
        return `
          <div class="log-image-grid ${gridClass}">
            ${images.map(img => `
              <div class="log-image-item" data-src="${img.src || ''}" data-caption="${img.caption || ''}">
                ${img.src
                  ? `<img src="${img.src}" alt="${img.caption || ''}" loading="lazy">`
                  : `<div class="log-image-placeholder">🖼️</div>`
                }
              </div>
            `).join('')}
          </div>
          ${entry.caption ? `<p style="font-size:0.82rem; color:var(--color-text-light); margin-top:8px;">${entry.caption}</p>` : ''}
        `;

      default:
        return `<div class="log-text-content"><p>${entry.content || ''}</p></div>`;
    }
  }

  function renderCardFooter(entry) {
    return `
      <div class="log-card-footer">
        ${entry.chars.map(c => `<span class="log-char-tag">👤 ${c}</span>`).join('')}
      </div>
    `;
  }

  // ─── 필터링 ──────────────────────────────────────────────────
  function filterEntries() {
    if (!timeline) return;

    timeline.querySelectorAll('.log-entry').forEach(entry => {
      const tags = entry.dataset.tags.split(',');
      if (currentTag === 'all' || tags.includes(currentTag)) {
        entry.classList.remove('hidden');
      } else {
        entry.classList.add('hidden');
      }
    });
  }

  // ─── 라이트박스 ──────────────────────────────────────────────
  function openLightbox(src, caption) {
    if (!lightboxOverlay) return;
    if (src) {
      lightboxImg.src = src;
      lightboxImg.style.display = 'block';
    } else {
      lightboxImg.style.display = 'none';
    }
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightboxOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxOverlay) return;
    lightboxOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (e) => {
      if (e.target === lightboxOverlay) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ─── 초기화 ──────────────────────────────────────────────────
  renderFilterBtns();
  renderTimeline();

})();
