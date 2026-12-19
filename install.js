/* =========================================================
   분양라운지 — 앱 설치 (PWA)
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

  function lock(on) {
    if (on) document.documentElement.classList.add('is-locked');
    else if (!document.querySelector('.overlay.is-open')) document.documentElement.classList.remove('is-locked');
  }

  function openSheet() {
    if (!sheet) return;
    paintSheet();
    sheet.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    lock(true);
  }

  function closeSheet() {
    if (!sheet) return;
    sheet.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    lock(false);
  }

  function paintSheet() {
    if (!sheet) return;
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
      navigator.serviceWorker.register('sw.js', { scope: './' }).then(function (reg) {
        // 새 서비스 워커가 대기 중이면 바로 활성화해 새 버전이 즉시 반영되게 한다.
        if (reg && reg.waiting) { try { reg.waiting.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {} }
        // v28: 새 버전이 설치를 마치면(updatefound → installed) 대기 없이 활성화시킨다.
        // 새 워커가 활성화되면 app.js의 controllerchange 처리로 페이지가 한 번 새로고침된다.
        if (reg) {
          reg.addEventListener('updatefound', function () {
            var nw = reg.installing;
            if (!nw) return;
            nw.addEventListener('statechange', function () {
              if (nw.state === 'installed' && navigator.serviceWorker.controller) {
                try { nw.postMessage({ type: 'SKIP_WAITING' }); } catch (e) {}
              }
            });
          });
        }
      }).catch(function () {
        /* 등록 실패해도 사이트는 그대로 동작한다 */
      });
    });
  }
})();
