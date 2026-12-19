/* =========================================================
   분양라운지 — 서비스 워커 (v27 · 모집분야·조건·정렬 필터 영역 제거 · 상세 실거래 CTA 시군구 지도(r=시군구 코드) 연결 · 상세 현장 특징 위로 이동 및 글씨 확대 + 분양라운지 브랜딩 · 지역 선택 패널 · 현장 예시 사진)
   목적: 앱 설치 요건 충족 + 오프라인에서도 마지막 화면이 뜨게
   · CACHE_NAME / 자산 쿼리(?v=27)를 함께 올려 새 버전이 바로 반영되게 한다.
   ========================================================= */
'use strict';

var CACHE = 'osil-bunyang-v27';
var CORE = [
  './',
  'index.html',
  'styles.css?v=27',
  'app.js?v=27',
  'html2canvas.min.js?v=27',
  'install.js?v=27',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'favicon-32.png',
  'img/apt-1.jpg',
  'img/apt-2.jpg',
  'img/apt-3.jpg',
  'img/apt-4.jpg',
  'img/officetel-1.jpg',
  'img/mixed-1.jpg'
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
