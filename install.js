/* =========================================================
   오실 분양라인 — 앱 설치 (PWA)
   - 상단 헤더 / 하단 푸터의 [앱 설치] 버튼 동작
   - beforeinstallprompt 가 있으면 네이티브 설치 창
   - 없으면(iOS Safari 등) 설치 방법 안내 시트
   ========================================================= */
(function () {
  'use strict';

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/.test(ua);
  var isIOSOtherBrowser = isIOS && /CriOS|FxiOS|EdgiOS|Whale|NAVER/.test(ua);

  var deferredPrompt = null;
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  var device = document.getElementById('device');
  var sheet = document.getElementById('installOverlay');

  /* ---------------- helpers ---------------- */

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2400);
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function openSheet() {
    if (!sheet) return;
    paintSheet();
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    if (device) device.classList.add('is-locked');
  }

  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    if (device && !document.querySelector('.overlay.is-open')) device.classList.remove('is-locked');
  }

  function paintSheet() {
    var os = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop';
    [].forEach.call(sheet.querySelectorAll('[data-os]'), function (el) {
      el.hidden = el.getAttribute('data-os') !== os;
    });
    var note = document.getElementById('installNote');
    if (note) {
      note.hidden = !isIOSOtherBrowser;
      if (isIOSOtherBrowser) {
        note.textContent = '아이폰에서는 Safari로 열었을 때만 홈 화면에 앱처럼 추가돼요.';
      }
    }
    var go = document.getElementById('btnInstallGo');
    if (go) go.hidden = !deferredPrompt;
  }

  /* ---------------- install prompt ---------------- */

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var go = document.getElementById('btnInstallGo');
    if (go && sheet && sheet.classList.contains('is-open')) go.hidden = false;
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    document.documentElement.classList.add('is-installed');
    closeSheet();
    toast('앱이 설치됐어요 · 홈 화면에서 실행하세요');
  });

  function runPrompt() {
    if (!deferredPrompt) { openSheet(); return; }
    var p = deferredPrompt;
    deferredPrompt = null;
    p.prompt();
    if (p.userChoice && p.userChoice.then) {
      p.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') {
          toast('앱 설치를 시작했어요');
        } else {
          toast('설치는 언제든 다시 할 수 있어요');
        }
      });
    }
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-install]') : null;
    if (!btn) return;
    e.preventDefault();
    if (isStandalone()) { toast('이미 앱으로 실행 중이에요'); return; }
    if (deferredPrompt) { runPrompt(); return; }
    openSheet();
  });

  if (sheet) {
    sheet.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-close]');
      if (closer) { closeSheet(); return; }
      if (e.target === sheet) closeSheet();
    });
    var closeBtn = document.getElementById('btnCloseInstall');
    if (closeBtn) closeBtn.addEventListener('click', closeSheet);
    var go = document.getElementById('btnInstallGo');
    if (go) go.addEventListener('click', function () {
      if (deferredPrompt) { runPrompt(); return; }
      closeSheet();
    });
  }

  // 앱으로 실행 중이면 푸터 설치 버튼은 감춘다 (헤더 버튼은 상태 안내용으로 남긴다)
  if (isStandalone()) document.documentElement.classList.add('is-standalone');

  /* ---------------- service worker ---------------- */

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {
        /* 등록 실패해도 사이트는 그대로 동작한다 */
      });
    });
  }
})();
