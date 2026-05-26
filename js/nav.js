/* =========================================
   n.oc — Navigation Logic
   ========================================= */

(function () {
  'use strict';

  const nav = document.getElementById('siteNav');
  const hamburger = document.getElementById('navHamburger');
  const mobileNav = document.getElementById('navMobile');

  // ─── 햄버거 메뉴 토글 ────────────────────────────────────────
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });

    // 모바일 메뉴 외부 클릭 시 닫기
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
      }
    });
  }

  // ─── 뷰어 페이지가 아닌 경우: 스크롤 시 헤더 숨기기 ─────────
  if (nav && !document.querySelector('.viewer-header')) {
    let lastScrollY = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 80) {
            nav.classList.add('hidden');
            if (mobileNav) mobileNav.classList.remove('open');
          } else {
            nav.classList.remove('hidden');
          }
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    });
  }
})();
