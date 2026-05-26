/* =========================================
   n.oc — Universe Page Logic
   ========================================= */

(function () {
  'use strict';

  // ─── 탭 전환 ─────────────────────────────────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(`tab-${target}`);
      if (targetContent) targetContent.classList.add('active');
    });
  });

  // URL 해시로 탭 초기 설정
  if (window.location.hash === '#episodes') {
    const episodeBtn = document.querySelector('[data-tab="episodes"]');
    if (episodeBtn) episodeBtn.click();
  }

  // ─── 세계관 카드 렌더링 ───────────────────────────────────────
  function renderWorldCards() {
    const container = document.getElementById('worldCardsGrid');
    if (!container) return;

    container.innerHTML = WORLD_CARDS.map(card => `
      <div class="world-card">
        <div class="world-card-icon">${card.icon}</div>
        <div class="world-card-title">${card.title}</div>
        <div class="world-card-desc">${card.desc}</div>
      </div>
    `).join('');
  }

  // ─── 아코디언 렌더링 ─────────────────────────────────────────
  function renderAccordion() {
    const container = document.getElementById('worldAccordion');
    if (!container) return;

    container.innerHTML = WORLD_ACCORDION.map((item, i) => `
      <div class="accordion-item">
        <button class="accordion-header" data-index="${i}">
          <span>${item.title}</span>
          <span class="accordion-icon">▾</span>
        </button>
        <div class="accordion-body" id="accordion-body-${i}">
          <div class="accordion-content">${item.content}</div>
        </div>
      </div>
    `).join('');

    // 아코디언 이벤트
    container.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const index = header.dataset.index;
        const body = document.getElementById(`accordion-body-${index}`);
        const isOpen = header.classList.contains('open');

        // 모두 닫기
        container.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('open'));
        container.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));

        // 클릭한 것만 열기 (토글)
        if (!isOpen) {
          header.classList.add('open');
          body.classList.add('open');
        }
      });
    });
  }

  // ─── 시리즈 선택기 렌더링 ────────────────────────────────────
  let currentSeries = 'all';

  function renderSeriesSelector() {
    const container = document.getElementById('seriesSelector');
    if (!container) return;

    const allBtn = `<button class="series-btn active" data-series="all">전체</button>`;
    const seriesBtns = SERIES.map(s => `
      <button class="series-btn" data-series="${s.id}">${s.title}</button>
    `).join('');

    container.innerHTML = allBtn + seriesBtns;

    container.querySelectorAll('.series-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.series-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSeries = btn.dataset.series;
        renderEpisodeList();
      });
    });
  }

  // ─── 에피소드 리스트 렌더링 ──────────────────────────────────
  function renderEpisodeList() {
    const container = document.getElementById('episodeList');
    if (!container) return;

    const filtered = currentSeries === 'all'
      ? EPISODES
      : EPISODES.filter(ep => ep.series === currentSeries);

    if (filtered.length === 0) {
      container.innerHTML = `<p style="text-align:center; color:var(--color-text-light); padding:40px 0;">에피소드가 없습니다.</p>`;
      return;
    }

    container.innerHTML = filtered.map(ep => `
      <a href="viewer.html?episode=${ep.id}" class="episode-item">
        <div class="ep-number">${ep.num}</div>
        <div class="ep-body">
          <div class="ep-title">${ep.title}</div>
          <div class="ep-preview">${ep.preview}</div>
        </div>
        <div class="ep-right">
          <div class="ep-date">${ep.date}</div>
          <span class="badge ep-badge">${ep.tags[0] || ''}</span>
        </div>
      </a>
    `).join('');
  }

  // ─── 초기화 ──────────────────────────────────────────────────
  renderWorldCards();
  renderAccordion();
  renderSeriesSelector();
  renderEpisodeList();

})();
