/* =========================================================
   오실 분양라인 — 서비스 워커 (v22 · 지역 네비게이터 16개 시·도 전체 + 베스트 자동 흐름 + 로그인·회원가입 분리 버튼)
   목적: 앱 설치 요건 충족 + 오프라인에서도 마지막 화면이 뜨게
   · CACHE_NAME / 자산 쿼리(?v=22)를 함께 올려 새 버전이 바로 반영되게 한다.
   ========================================================= */
'use strict';

var CACHE = 'osil-bunyang-v22';
var CORE = [
  './',
  'index.html',
  'styles.css?v=22',
  'app.js?v=22',
  'html2canvas.min.js?v=22',
  'install.js?v=22',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'favicon-32.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // 하나가 실패해도 나머지는 캐시되도록 개별로 담는다.
      return Promise.all(
        CORE.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
        })
      );
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 폰트 등 외부 자원은 브라우저에 맡긴다

  // 화면 이동: 네트워크 우선, 실패하면 캐시된 첫 화면
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  // 정적 자원: 캐시 우선, 없으면 네트워크(성공 시 캐시에 저장). ?v= 가 바뀌면 새로 받는다.
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
