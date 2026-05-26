/* =========================================
   n.oc — Viewer Page Logic
   ========================================= */

(function () {
  'use strict';

  // ─── DOM 요소 ─────────────────────────────────────────────────
  const viewerHeader   = document.getElementById('viewerHeader');
  const settingsBtn    = document.getElementById('settingsBtn');
  const settingsPanel  = document.getElementById('settingsPanel');
  const fontDecrease   = document.getElementById('fontDecrease');
  const fontIncrease   = document.getElementById('fontIncrease');
  const fontSizeDisplay = document.getElementById('fontSizeDisplay');
  const viewerContent  = document.getElementById('viewerContent');
  const scrollProgress = document.getElementById('scrollProgress');

  // ─── URL 파라미터 파싱 ───────────────────────────────────────
  const params = new URLSearchParams(window.location.search);
  const episodeId = parseInt(params.get('episode'), 10);
  const episode = EPISODES.find(ep => ep.id === episodeId);

  // ─── 에피소드 메타 렌더링 ─────────────────────────────────────
  function renderMeta() {
    if (!episode) return;

    const series = SERIES.find(s => s.id === episode.series);
    document.title = `${episode.title} — n.oc`;
    document.getElementById('viewerSeriesName').textContent = series ? series.title : '';
    document.getElementById('viewerEpTitle').textContent = episode.title;
    document.getElementById('viewerEpNum').textContent = `Episode ${episode.num}`;
    document.getElementById('viewerEpFullTitle').textContent = episode.title;
    document.getElementById('viewerEpDate').textContent = episode.date;
  }

  // ─── 에피소드 본문 로딩 ──────────────────────────────────────
  async function loadEpisodeContent() {
    if (!episode || !viewerContent) return;

    const loading = document.getElementById('viewerLoading');

    try {
      const response = await fetch(episode.file);
      if (!response.ok) throw new Error('파일을 불러올 수 없습니다.');

      const text = await response.text();
      const html = markdownToHtml(text);

      viewerContent.innerHTML = html;
    } catch (err) {
      // 파일이 없을 경우 샘플 텍스트 표시
      viewerContent.innerHTML = getSampleContent(episode);
    }
  }

  // ─── 간단한 Markdown → HTML 변환 ─────────────────────────────
  function markdownToHtml(md) {
    return md
      .split('\n\n')
      .map(block => {
        block = block.trim();
        if (!block) return '';

        // 수평선
        if (/^---+$/.test(block)) return '<hr>';

        // 인용
        if (block.startsWith('>')) {
          const content = block.replace(/^>\s?/gm, '');
          return `<blockquote>${content}</blockquote>`;
        }

        // 제목
        if (block.startsWith('# ')) return `<h2>${block.slice(2)}</h2>`;
        if (block.startsWith('## ')) return `<h3>${block.slice(3)}</h3>`;

        // 일반 단락
        const lines = block.split('\n').join('<br>');
        return `<p>${lines}</p>`;
      })
      .join('\n');
  }

  // ─── 샘플 콘텐츠 (파일 없을 때 대체) ─────────────────────────
  function getSampleContent(ep) {
    const samples = {
      1: `<p>왕도 알베르타의 아침은 언제나 안개로 시작된다.</p>
<p>엘란은 낡은 가방 하나를 어깨에 메고 왕립 마법사 길드의 정문 앞에 섰다. 거대한 석조 건물은 아침 안개 속에서도 위압적인 존재감을 뿜어냈다. 건물 정면에는 베르다니아 왕국의 문장과 함께 마법사 길드의 상징인 은빛 별이 새겨져 있었다.</p>
<p>그는 잠시 그 자리에 서서 건물을 올려다보았다. 북부 숲에서 왕도까지 걸어오는 데 사흘이 걸렸다. 발은 부르텄고, 배는 고팠다. 하지만 지금 이 순간만큼은 그런 것들이 느껴지지 않았다.</p>
<p>답이 여기 있을 것이다.</p>
<p>엘란은 그렇게 믿었다. 믿어야만 했다.</p>
<hr>
<p>원장실은 건물 꼭대기 층에 있었다. 안내를 맡은 견습생은 엘란의 낡은 행색을 보고 잠깐 눈썹을 찌푸렸지만, 아무 말 없이 계단을 올랐다.</p>
<p>문 앞에 서자 견습생이 말했다.</p>
<p>"원장님께서 기다리고 계십니다."</p>
<p>엘란은 고개를 끄덕이고 문을 두드렸다.</p>
<blockquote>들어오게.</blockquote>
<p>낮고 온화한 목소리였다. 엘란은 문을 열었다.</p>
<p>방 안은 책으로 가득했다. 천장까지 닿는 책장들 사이로 따뜻한 빛이 흘렀고, 그 빛 속에 한 노인이 앉아 있었다. 백발에 두꺼운 안경, 낡은 갈색 코트. 오스카 그레이 원장이었다.</p>
<p>노인은 안경 너머로 엘란을 바라보았다. 그 눈빛에는 무언가 알고 있다는 듯한 빛이 담겨 있었다.</p>
<p>"자네가 엘란이군." 원장이 말했다. "기다리고 있었네."</p>
<p>엘란은 그 말에 잠시 굳었다.</p>
<p>기다리고 있었다고?</p>`,

      2: `<p>리아 도른은 처음 만난 날부터 알았다.</p>
<p>저 사람은 아프다. 몸이 아닌 다른 곳이.</p>
<p>길드 식당에서 혼자 밥을 먹는 그를 처음 본 것은 그가 길드에 들어온 지 사흘째 되는 날이었다. 다른 마법사들은 삼삼오오 모여 이야기를 나누고 있었지만, 은발의 청년은 구석 자리에 혼자 앉아 책을 읽으며 밥을 먹고 있었다.</p>
<p>리아는 그 모습을 보고 자신도 모르게 발걸음을 그쪽으로 옮겼다.</p>
<p>"여기 앉아도 될까요?"</p>
<p>청년은 책에서 눈을 들어 리아를 바라보았다. 깊은 녹색 눈동자였다. 그 눈빛에는 경계심과 피로가 뒤섞여 있었다.</p>
<p>"……마음대로."</p>
<p>리아는 미소를 지으며 맞은편에 앉았다.</p>
<hr>
<p>"저는 리아예요. 리아 도른."</p>
<p>청년은 아무 말도 하지 않았다. 다시 책으로 눈을 내렸다.</p>
<p>리아는 개의치 않고 밥을 먹기 시작했다. 침묵이 흘렀다. 어색하지 않은 침묵이었다. 적어도 리아에게는.</p>
<p>식사가 끝날 무렵, 청년이 처음으로 입을 열었다.</p>
<p>"……엘란."</p>
<p>리아가 고개를 들었다. 청년은 여전히 책을 보고 있었다.</p>
<p>"이름이 엘란이야."</p>
<p>리아는 잠시 그 말을 음미했다. 그러고는 다시 미소를 지었다.</p>
<p>"잘 부탁드려요, 엘란 씨."</p>`,

      3: `<p>길드 지하 서고는 세 개의 구역으로 나뉜다.</p>
<p>일반 마법사가 자유롭게 출입할 수 있는 1구역, 수석 마법사 이상만 접근 가능한 2구역, 그리고 원장의 허가 없이는 누구도 들어갈 수 없는 3구역.</p>
<p>엘란이 찾는 것은 3구역에 있었다.</p>
<p>그는 그것을 알고 있었다. 왼손 손등의 각인이 지하로 내려갈수록 희미하게 반응했다. 마치 무언가를 인식하는 것처럼.</p>
<hr>
<p>밤이 깊어지자 서고에는 엘란 혼자만 남았다. 그는 2구역의 책장 사이를 천천히 걸으며 3구역으로 이어지는 문을 찾았다.</p>
<p>문은 생각보다 쉽게 발견되었다. 오래된 책장 뒤에 숨겨진, 철제 자물쇠가 달린 낡은 문이었다.</p>
<p>자물쇠에 손을 가져다 대자 각인이 빛났다.</p>
<p>딸깍.</p>
<p>자물쇠가 열렸다.</p>
<p>엘란은 잠시 그 자리에 서 있었다. 이것이 우연일 리 없었다. 각인이 이 자물쇠와 연결되어 있다는 것은, 누군가 처음부터 그가 이곳에 오기를 기다렸다는 뜻이었다.</p>
<p>그는 문을 열었다.</p>
<blockquote>자네가 드디어 왔군.</blockquote>
<p>어둠 속에서 목소리가 들렸다.</p>`,

      4: `<p>카이 베른을 처음 본 것은 길드 훈련장에서였다.</p>
<p>엘란은 원소 마법 실습 중이었다. 바람 마법으로 표적을 맞히는 간단한 훈련이었지만, 그는 이미 열 번 연속으로 완벽하게 성공하고 있었다. 주변 마법사들이 하나둘 훈련을 멈추고 구경하기 시작했다.</p>
<p>그때 훈련장 입구에서 목소리가 들렸다.</p>
<p>"인상적이군."</p>
<p>엘란은 고개를 돌렸다. 청색 기사단 복장을 한 청년이 팔짱을 낀 채 서 있었다. 짧은 흑발과 날카로운 청회색 눈동자. 왼쪽 눈 아래의 작은 흉터가 눈에 띄었다.</p>
<p>"하지만 실전에서는 저렇게 여유롭게 서 있을 수 없지."</p>
<hr>
<p>엘란은 아무 말도 하지 않았다.</p>
<p>"카이 베른이야." 청년이 말했다. "왕립 기사단 소속. 오늘부터 길드와 합동 훈련이 있어서."</p>
<p>"……엘란 세이버."</p>
<p>"알아." 카이가 말했다. "최연소 수석 마법사. 소문은 들었어."</p>
<p>그의 목소리에는 감탄도 경멸도 없었다. 순수한 관찰이었다.</p>
<p>"한 번 해볼 의향이 있어?"</p>
<p>엘란은 그를 바라보았다. 카이도 그를 바라보았다.</p>
<p>주변이 조용해졌다.</p>
<p>"……좋아."</p>`,

      5: `<p>봄비가 내리기 시작한 것은 오후 늦게였다.</p>
<p>리아는 길드 도서관 창가에 앉아 빗소리를 듣고 있었다. 손에는 책이 들려 있었지만, 페이지는 한 시간째 넘어가지 않았다.</p>
<p>문이 열리는 소리가 났다. 엘란이었다.</p>
<p>그는 리아를 보고 잠시 멈칫했다. 그러고는 아무 말 없이 그 옆 자리에 앉았다.</p>
<p>창밖으로 빗줄기가 굵어졌다.</p>
<hr>
<p>"엄마가 봄비를 좋아했어요."</p>
<p>리아가 먼저 말을 꺼냈다. 엘란은 고개를 돌려 그녀를 바라보았다.</p>
<p>"비가 오면 항상 창문을 열어두셨거든요. 빗소리가 집 안을 가득 채우는 게 좋다고 하시면서."</p>
<p>리아는 창밖을 바라보며 말을 이었다.</p>
<p>"돌아가신 지 4년이 됐어요. 그래서인지 봄비가 오면 항상 생각이 나요."</p>
<p>엘란은 아무 말도 하지 않았다. 하지만 그 자리를 떠나지도 않았다.</p>
<p>빗소리가 계속되었다.</p>
<p>한참 뒤, 엘란이 낮은 목소리로 말했다.</p>
<p>"……나는 마을이 사라진 날을 기억해."</p>
<p>리아가 그를 바라보았다. 엘란은 창밖을 보고 있었다.</p>
<p>"비가 오던 날이었어."</p>
<blockquote>봄비가.</blockquote>`,

      6: `<p>기사단 훈련이 시작되기 한 시간 전, 카이는 혼자 검을 닦는다.</p>
<p>그것이 그의 기도였다.</p>
<p>검을 닦는 동안 그는 아무것도 생각하지 않는다. 아버지의 기대도, 왕자의 부탁도, 엘란과의 대결도. 오직 검과 자신만이 존재하는 시간.</p>
<p>카이는 어린 시절부터 그래왔다. 무언가가 복잡해질 때마다 검을 꺼내 닦았다. 그러면 머릿속이 조용해졌다.</p>
<hr>
<p>훈련장에 처음 도착하는 것도 항상 카이였다.</p>
<p>빈 훈련장에 혼자 서서 기본 자세를 반복하는 것. 누가 보든 보지 않든 같은 자세로, 같은 속도로.</p>
<p>그것이 카이가 아는 유일한 정직함이었다.</p>
<p>검은 거짓말을 하지 않는다. 실력은 숨길 수 없다. 노력한 만큼만 남는다.</p>
<p>그래서 카이는 검을 믿었다. 사람보다 더.</p>`,

      7: `<p>왕궁의 밤은 언제나 조용하다.</p>
<p>세라는 창가에 앉아 달을 바라보았다. 보름달이었다. 왕궁 정원의 분수 소리가 멀리서 들려왔다.</p>
<p>그녀는 편지지를 꺼냈다.</p>
<p>리아에게 쓰는 편지는 항상 이렇게 시작된다. 달이 밝은 밤에, 혼자.</p>
<hr>
<p>리아에게.</p>
<p>잘 지내고 있어? 나는 그럭저럭이야. 왕궁은 여전히 조용하고, 나는 여전히 조용한 척을 하고 있어.</p>
<p>오늘은 왕자님을 복도에서 마주쳤어. 서로 아무 말도 하지 않았어. 그게 지금 우리 사이야.</p>
<p>가끔 네가 보고 싶어. 아무 말 없이 옆에 앉아 있어도 편한 사람이 네 말고는 없거든.</p>
<p>봄이 오면 한번 만나자. 왕도 근처 찻집, 기억해? 거기서.</p>
<p>— 세라가.</p>
<p>편지를 다 쓰고 나서 세라는 잠시 그것을 바라보았다. 그러고는 조심스럽게 접어 서랍 안에 넣었다.</p>
<p>부치지 않을 편지였다.</p>
<p>아직은.</p>`
    };

    return samples[ep.id] || `<p>에피소드 ${ep.num}: ${ep.title}</p><p>본문 파일을 불러오는 중 오류가 발생했습니다. <code>${ep.file}</code> 경로에 파일을 추가해주세요.</p>`;
  }

  // ─── 이전/다음 화 네비게이션 ─────────────────────────────────
  function setupNavigation() {
    if (!episode) return;

    const allEps = [...EPISODES].sort((a, b) => a.id - b.id);
    const currentIdx = allEps.findIndex(ep => ep.id === episode.id);

    const prevEp = allEps[currentIdx - 1];
    const nextEp = allEps[currentIdx + 1];

    const prevBtn = document.getElementById('prevEpBtn');
    const nextBtn = document.getElementById('nextEpBtn');

    if (prevBtn) {
      if (prevEp) {
        prevBtn.href = `viewer.html?episode=${prevEp.id}`;
        prevBtn.title = prevEp.title;
      } else {
        prevBtn.classList.add('disabled');
        prevBtn.removeAttribute('href');
      }
    }

    if (nextBtn) {
      if (nextEp) {
        nextBtn.href = `viewer.html?episode=${nextEp.id}`;
        nextBtn.title = nextEp.title;
      } else {
        nextBtn.classList.add('disabled');
        nextBtn.removeAttribute('href');
      }
    }
  }

  // ─── 뷰어 설정 패널 ──────────────────────────────────────────
  let fontSize = 18;
  const MIN_FONT = 14;
  const MAX_FONT = 26;

  function updateFontSize(size) {
    fontSize = Math.min(MAX_FONT, Math.max(MIN_FONT, size));
    if (viewerContent) viewerContent.style.fontSize = `${fontSize}px`;
    if (fontSizeDisplay) fontSizeDisplay.textContent = fontSize;
    localStorage.setItem('noc-font-size', fontSize);
  }

  if (fontDecrease) fontDecrease.addEventListener('click', () => updateFontSize(fontSize - 1));
  if (fontIncrease) fontIncrease.addEventListener('click', () => updateFontSize(fontSize + 1));

  // 테마 버튼
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.dataset.theme;
      document.body.setAttribute('data-theme', theme);
      localStorage.setItem('noc-theme', theme);
    });
  });

  // 줄 간격 버튼
  document.querySelectorAll('.lh-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lh-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (viewerContent) viewerContent.style.lineHeight = btn.dataset.lh;
      localStorage.setItem('noc-line-height', btn.dataset.lh);
    });
  });

  // 설정 패널 토글
  if (settingsBtn && settingsPanel) {
    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      settingsPanel.classList.toggle('open');
      settingsBtn.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
        settingsPanel.classList.remove('open');
        settingsBtn.classList.remove('active');
      }
    });
  }

  // ─── 저장된 설정 복원 ─────────────────────────────────────────
  function restoreSettings() {
    const savedFontSize = localStorage.getItem('noc-font-size');
    if (savedFontSize) updateFontSize(parseInt(savedFontSize, 10));

    const savedTheme = localStorage.getItem('noc-theme');
    if (savedTheme) {
      document.body.setAttribute('data-theme', savedTheme);
      document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.theme === savedTheme);
      });
    }

    const savedLh = localStorage.getItem('noc-line-height');
    if (savedLh && viewerContent) {
      viewerContent.style.lineHeight = savedLh;
      document.querySelectorAll('.lh-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lh === savedLh);
      });
    }
  }

  // ─── 헤더 숨기기 (스크롤 다운 시) ───────────────────────────
  if (viewerHeader) {
    let lastScrollY = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            viewerHeader.classList.add('hidden');
          } else {
            viewerHeader.classList.remove('hidden');
          }
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // ─── 스크롤 진행 바 ──────────────────────────────────────────
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
    });
  }

  // ─── 에피소드 없을 때 처리 ───────────────────────────────────
  function handleNoEpisode() {
    if (!episode) {
      document.title = '에피소드를 찾을 수 없습니다 — n.oc';
      if (viewerContent) {
        viewerContent.innerHTML = `
          <div style="text-align:center; padding:60px 0;">
            <p style="font-size:3rem; margin-bottom:16px;">📖</p>
            <p style="color:var(--viewer-muted);">에피소드를 찾을 수 없습니다.</p>
            <a href="universe.html#episodes" style="color:var(--color-main); margin-top:16px; display:inline-block;">목록으로 돌아가기</a>
          </div>
        `;
      }
      return true;
    }
    return false;
  }

  // ─── 초기화 ──────────────────────────────────────────────────
  if (!handleNoEpisode()) {
    restoreSettings();
    renderMeta();
    loadEpisodeContent();
    setupNavigation();
  }

})();
