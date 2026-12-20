/* =========================================================
   분양라운지 — 서비스 워커 (v54 · 빠른 실행/홈화면 아이콘 풀블리드 · Supabase 회원가입·로그인 실연동 · 아이디 전용)
   목적: 앱 설치 요건 충족 + 오프라인에서도 마지막 화면이 뜨게
   · 새 버전이 배포되면 새로고침 한 번으로 바로 최신 본이 뜨게 한다.
     - install: 캐시에 새 파일을 담은 뒤 self.skipWaiting() — 대기 없이 활성화
     - activate: 구버전 캐시(osil-bunyang-v* 중 현재 버전 제외) 즉시 삭제 + self.clients.claim()
     - 핵심 앱 파일(index.html·app.js·styles.css·data.js·install.js·manifest 등): network-first
       — 네트워크가 실패할 때만 캐시로 폴백. 새 버전이 배포되면 늙은 캐시가 먼저 나오지 않는다.
     - 그 밖의 정적 자원(이미지·아이콘 등): 캐시 우선, 없으면 네트워크(성공 시 캐시 저장)
   · CACHE_NAME / 자산 쿼리(?v=54)를 함께 올린다.
   ========================================================= */
'use strict';

var CACHE = 'osil-bunyang-v54';
var CACHE_PREFIX = 'osil-bunyang-';
var CORE = [
  './',
  'index.html',
  'styles.css?v=54',
  'app.js?v=54',
  'install.js?v=54',
  'manifest.webmanifest',
  'icon-192.png?v=54',
  'icon-512.png?v=54',
  'icon-maskable-192.png?v=54',
  'icon-maskable-512.png?v=54',
  'apple-touch-icon.png?v=54',
  'favicon-32.png?v=54',
  'favicon-48.png?v=54',
  'favicon-96.png?v=54',
  'favicon.ico?v=54',
  'img/apt-1.jpg',
  'img/apt-2.jpg',
  'img/apt-3.jpg',
  'img/apt-4.jpg',
  'img/officetel-1.jpg',
  'img/mixed-1.jpg',
  'img/osil-mark.png?v=54'
];

/* network-first 로 다룰 핵심 앱 파일 — 쿼리(?v=54 등)를 뺀 파일 이름으로 판단한다. */
var NETWORK_FIRST = [
  'index.html',
  'app.js',
  'styles.css',
  'data.js',
  'install.js',
  'manifest.webmanifest',
  'sw.js'
];

function isNetworkFirst(url) {
  var path = url.pathname;
  var name = path.slice(path.lastIndexOf('/') + 1);
  if (!name) return true; // 폴더 주소(./)는 index.html
  for (var i = 0; i < NETWORK_FIRST.length; i++) {
    if (name === NETWORK_FIRST[i]) return true;
  }
  return false;
}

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
        keys.filter(function (k) {
          // 구버전 캐시(osil-bunyang-v*)는 현재 버전만 남기고 즉시 삭제
          return k !== CACHE && k.indexOf(CACHE_PREFIX) === 0;
        }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // 폰트 등 외부 자원은 브라우저에 맡긴다

  // 화면 이동·핵심 앱 파일: 네트워크 우선(HTTP 캐시도 건너뛰고 새로 받는다).
  // 성공하면 캐시에 새로 담고, 네트워크가 실패할 때만 캐시로 폴백한다.
  if (req.mode === 'navigate' || isNetworkFirst(url)) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' }).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          var key = req.mode === 'navigate' ? 'index.html' : req;
          caches.open(CACHE).then(function (c) { c.put(key, copy); });
        }
        return res;
      }).catch(function () {
        var lookup = req.mode === 'navigate'
          ? caches.match('index.html').then(function (hit) { return hit || caches.match('./'); })
          : caches.match(req).then(function (hit) { return hit || caches.match(req, { ignoreSearch: true }); });
        return lookup.then(function (hit) { return hit || Response.error(); });
      })
    );
    return;
  }

  // 그 밖의 정적 자원: 캐시 우선, 없으면 네트워크(성공 시 캐시에 저장). ?v= 가 바뀌면 새로 받는다.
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
