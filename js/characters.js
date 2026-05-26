/* =========================================
   n.oc — Characters Page Logic
   ========================================= */

(function () {
  'use strict';

  const grid = document.getElementById('charGrid');
  const modal = document.getElementById('charModal');
  const modalClose = document.getElementById('modalClose');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // ─── 역할 레이블 ─────────────────────────────────────────────
  const ROLE_LABELS = { main: '주인공', sub: '조연', side: '단역' };

  // ─── 캐릭터 카드 렌더링 ───────────────────────────────────────
  function renderCharGrid() {
    if (!grid) return;

    grid.innerHTML = CHARACTERS.map(char => `
      <div class="char-card" data-role="${char.role}" data-id="${char.id}" tabindex="0" role="button" aria-label="${char.name} 프로필 보기">
        <div class="char-card-img-wrap">
          <div class="char-card-img-placeholder">${char.emoji}</div>
          <span class="char-card-role-badge">${ROLE_LABELS[char.role] || char.role}</span>
        </div>
        <div class="char-card-body">
          <div class="char-card-name">${char.name}</div>
          <div class="char-card-alias">${char.alias}</div>
          <div class="char-card-tags">
            ${char.tags.slice(0, 3).map(t => `<span class="badge">${t}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');

    // 카드 클릭 이벤트
    grid.querySelectorAll('.char-card').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') openModal(card.dataset.id);
      });
    });
  }

  // ─── 필터 ────────────────────────────────────────────────────
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      grid.querySelectorAll('.char-card').forEach(card => {
        if (filter === 'all' || card.dataset.role === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ─── 모달 열기 ───────────────────────────────────────────────
  function openModal(charId) {
    const char = CHARACTERS.find(c => c.id === charId);
    if (!char || !modal) return;

    // 이미지/이모지
    document.getElementById('modalImg').innerHTML = `<span style="font-size:5rem;">${char.emoji}</span>`;

    // 배지
    document.getElementById('modalBadges').innerHTML =
      `<span class="badge">${ROLE_LABELS[char.role] || char.role}</span>` +
      char.tags.slice(0, 2).map(t => `<span class="badge">${t}</span>`).join('');

    // 이름 / 별칭
    document.getElementById('modalCharName').textContent = char.name;
    document.getElementById('modalAlias').textContent = char.alias;

    // 스탯
    document.getElementById('modalStats').innerHTML = `
      <div class="stat-item"><span class="stat-label">나이</span><span class="stat-value">${char.age}</span></div>
      <div class="stat-item"><span class="stat-label">성별</span><span class="stat-value">${char.gender}</span></div>
      <div class="stat-item"><span class="stat-label">소속</span><span class="stat-value">${char.affiliation}</span></div>
    `;

    // 외관 / 성격 / 서사
    document.getElementById('modalAppearanceText').textContent = char.appearance;
    document.getElementById('modalPersonalityText').textContent = char.personality;
    document.getElementById('modalBackgroundText').textContent = char.background;

    // 관계
    document.getElementById('modalRelationList').innerHTML = char.relations.map(r => `
      <div class="relation-item">
        <span class="relation-icon">${r.icon}</span>
        <span class="relation-name">${r.name}</span>
        <span class="relation-desc">${r.desc}</span>
      </div>
    `).join('');

    // 키워드
    document.getElementById('modalKeywordList').innerHTML =
      char.keywords.map(k => `<span class="keyword-tag">${k}</span>`).join('');

    // 모달 열기
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    // 포커스 트랩
    setTimeout(() => modalClose.focus(), 100);
  }

  // ─── 모달 닫기 ───────────────────────────────────────────────
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // ─── 초기화 ──────────────────────────────────────────────────
  renderCharGrid();

})();
