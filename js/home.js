/* =========================================
   n.oc — Home Page Logic
   ========================================= */

(function () {
  'use strict';

  // ─── 최신 업데이트 렌더링 ─────────────────────────────────────
  function renderRecentUpdates() {
    const container = document.getElementById('recentUpdates');
    if (!container) return;

    container.innerHTML = RECENT_UPDATES.map(item => `
      <a href="${item.link}" class="update-card" style="text-decoration:none;">
        <div class="update-icon">${item.icon}</div>
        <div class="update-info">
          <div class="update-type">${item.type}</div>
          <div class="update-title">${item.title}</div>
          <div class="update-date">${item.date}</div>
        </div>
      </a>
    `).join('');
  }

  // ─── 캐릭터 하이라이트 렌더링 ─────────────────────────────────
  function renderCharHighlight() {
    const container = document.getElementById('charHighlight');
    if (!container) return;

    // 주인공 캐릭터 우선, 최대 6명
    const featured = CHARACTERS
      .filter(c => c.role === 'main')
      .concat(CHARACTERS.filter(c => c.role !== 'main'))
      .slice(0, 6);

    container.innerHTML = featured.map(char => `
      <div class="char-highlight-card" onclick="location.href='characters.html'">
        <div class="char-highlight-img-placeholder">${char.emoji}</div>
        <div class="char-highlight-name">${char.name}</div>
        <div class="char-highlight-role">${char.alias}</div>
      </div>
    `).join('');
  }

  // ─── 최신 에피소드 렌더링 ────────────────────────────────────
  function renderLatestEpisodes() {
    const container = document.getElementById('latestEpisodes');
    if (!container) return;

    // 최신 3개
    const latest = [...EPISODES]
      .sort((a, b) => b.id - a.id)
      .slice(0, 3);

    container.innerHTML = latest.map(ep => `
      <a href="viewer.html?episode=${ep.id}" class="episode-preview-item">
        <div class="ep-num">${ep.num}</div>
        <div class="ep-info">
          <div class="ep-title">${ep.title}</div>
          <div class="ep-preview">${ep.preview}</div>
        </div>
        <div class="ep-meta">
          <div class="ep-date">${ep.date}</div>
        </div>
      </a>
    `).join('');
  }

  // ─── 초기화 ──────────────────────────────────────────────────
  renderRecentUpdates();
  renderCharHighlight();
  renderLatestEpisodes();

})();
