/* =========================================================
   오실 분양라인 — app
   실거래 기반 분양 현장 구인 보드 (포트폴리오 데모)
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- site image (inline SVG data URI) ---------------- */

  // 외부 URL 없이 100% 로드되는 기본 단지 조감도 일러스트를 SVG 데이터 URI로 생성한다.
  function siteImage(label, from, to, glow) {
    var t = String(label || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    var towers = [
      { x: 86, y: 50, w: 58, h: 84 },
      { x: 152, y: 24, w: 64, h: 110 },
      { x: 224, y: 44, w: 52, h: 90 },
      { x: 284, y: 62, w: 46, h: 72 }
    ];
    var floors = '';
    towers.forEach(function (b) {
      var op = b.y < 30 ? 0.44 : b.y < 50 ? 0.32 : b.y < 60 ? 0.27 : 0.22;
      floors += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="5" fill="#ffffff" opacity="' + op + '"/>';
      floors += '<rect x="' + (b.x + 5) + '" y="' + (b.y + 7) + '" width="' + (b.w - 10) + '" height="' + (b.h - 12) + '" rx="3" fill="#ffffff" opacity="' + (op * 0.5).toFixed(2) + '"/>';
      for (var ly = b.y + 20; ly < 118; ly += 12) {
        floors += '<rect x="' + (b.x + 8) + '" y="' + ly + '" width="' + (b.w - 16) + '" height="1.3" rx="0.65" fill="#ffffff" opacity="0.3"/>';
      }
      floors += '<rect x="' + (b.x + b.w - 6) + '" y="' + (b.y + 4) + '" width="2" height="' + (b.h - 8) + '" rx="1" fill="#ffffff" opacity="0.28"/>';
    });
    var svg = '' +
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">' +
      '<defs>' +
        '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0" stop-color="' + from + '"/><stop offset="1" stop-color="' + to + '"/>' +
        '</linearGradient>' +
        '<radialGradient id="glow" cx="0.82" cy="0.08" r="0.72">' +
          '<stop offset="0" stop-color="' + glow + '" stop-opacity="0.42"/><stop offset="1" stop-color="' + glow + '" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.34"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect width="400" height="150" fill="url(#bg)"/>' +
      '<rect width="400" height="150" fill="url(#glow)"/>' +
      '<circle cx="322" cy="34" r="22" fill="#ffffff" opacity="0.12"/>' +
      '<circle cx="322" cy="34" r="40" fill="#ffffff" opacity="0.05"/>' +
      '<g opacity="0.16" fill="#ffffff">' +
        '<rect x="16" y="92" width="26" height="42" rx="3"/>' +
        '<rect x="48" y="78" width="20" height="56" rx="3"/>' +
        '<rect x="338" y="84" width="24" height="50" rx="3"/>' +
        '<rect x="366" y="98" width="22" height="36" rx="3"/>' +
      '</g>' +
      floors +
      '<path d="M0 126 Q90 116 200 122 T400 118 L400 150 L0 150 Z" fill="#000000" opacity="0.16"/>' +
      '<rect width="400" height="150" fill="url(#shade)"/>' +
      '<text x="60" y="139" font-family="Noto Sans KR, Apple SD Gothic Neo, Malgun Gothic, sans-serif" font-size="10.5" font-weight="700" fill="#ffffff" opacity="0.92">' + t + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function makeDefaultImage(name, area) {
    var pal = area === '충청' ? ['#0f5f5a', '#2fc4a8', '#99f6e4']
      : area === '영남/호남' ? ['#3b1d7a', '#8b5cf6', '#ddd6fe']
      : ['#1e2f8a', '#5b7cfa', '#c7d2fe'];
    return siteImage((name ? name + ' ' : '단지 ') + '조감도', pal[0], pal[1], pal[2]);
  }

  function siteImageOf(site) {
    return (site && site.image) || makeDefaultImage(site && site.name, site && site.area);
  }

  /* ---------------- data ---------------- */

  var SITES = [
    {
      id: 'songdo-roze',
      area: '수도권',
      name: '송도 대광로제비앙 모아엘가',
      region: '인천 연수구 송도동 · 84㎡ · 1,120세대',
      agency: '한빛C&D',
      role: '본부 / 팀장 / 팀원',
      feeNum: 1100,
      feeDetail: '본부 1,350만 / 팀 1,100만 / 개인 550만',
      payCycle: '익일지급',
      daily: '일비 2만 · 숙소 완비',
      ad: 'LMS · 포털 광고비 50% 선지원',
      terms: '1차 계약금 500만 · 중도금 무이자 · 2027.08 입주',
      bunyang: 7.4,
      osil: 8.1,
      deals: [
        { apt: '송도더샵퍼스트파크', size: '84㎡', date: '12.15', price: 8.3 },
        { apt: '송도자이크리스탈오션', size: '84㎡', date: '12.11', price: 8.0 },
        { apt: 'e편한세상송도', size: '84㎡', date: '12.09', price: 7.9 }
      ],
      fcfs: true, nextday: true, side: false, hot: true,
      mx: 26, my: 34,
      image: siteImage('송도 국제업무지구 조감도', '#1e2f8a', '#5b7cfa', '#c7d2fe'),
      summary: '정당계약 이후 첫 조직 투입 현장. 1차 계약금 500만 조건 변경 뒤 방문객과 계약률이 함께 올랐습니다.'
    },
    {
      id: 'dongtan-akmer',
      area: '수도권',
      name: '아크메르 동탄',
      region: '경기 화성시 반송동 · 59㎡ · 680세대',
      agency: '오실파트너스',
      role: '본부장 / 팀장 / 팀원 / 각개',
      feeNum: 880,
      feeDetail: '팀 880만 / 개인 440만 / 사이드 300만',
      payCycle: '익일지급',
      daily: '일비 2만 · 중식 제공',
      ad: '프리미엄 파트너십 콜 배정',
      terms: '계약금 5% · 반송역 도보 3분 · 즉시 전매 가능',
      bunyang: 5.9,
      osil: 6.3,
      deals: [
        { apt: '동탄시범다은마을월드', size: '59㎡', date: '12.15', price: 6.4 },
        { apt: '시범한빛한화꿈에그린', size: '59㎡', date: '12.12', price: 6.2 },
        { apt: '메타폴리스 인근', size: '59㎡', date: '12.08', price: 6.3 }
      ],
      fcfs: true, nextday: true, side: true, hot: true,
      mx: 42, my: 28,
      image: siteImage('동탄 반송역 조감도', '#0b4f6c', '#22a6c9', '#a5f3fc'),
      summary: '1동탄 반송역 초역세권. 자체 유입 콜이 많아 경력과 무관하게 빠른 계약이 나오는 현장입니다.'
    },
    {
      id: 'cheonan-ipark3',
      area: '충청',
      name: '천안 아이파크 시티 3단지',
      region: '충남 천안시 서북구 · 84㎡ · 1,450세대',
      agency: '세움마케팅',
      role: '팀장 / 팀원 / 각개',
      feeNum: 920,
      feeDetail: '팀 920만 / 개인 460만 / 사이드 350만',
      payCycle: '주간정산',
      daily: '일비 2만 · 중식 제공',
      ad: '현수막 · 온라인 콜 60% 지원',
      terms: '계약금 1,000만 정액 · 중도금 무이자 · 발코니 무상',
      bunyang: 4.8,
      osil: 5.3,
      deals: [
        { apt: '천안성성푸르지오레이크', size: '84㎡', date: '12.15', price: 5.4 },
        { apt: '천안시티자이', size: '84㎡', date: '12.10', price: 5.2 },
        { apt: '두정역효성해링턴', size: '84㎡', date: '12.07', price: 5.3 }
      ],
      fcfs: true, nextday: false, side: true, hot: true,
      mx: 41, my: 55,
      image: siteImage('천안 아이파크 부지도', '#0f5f5a', '#2fc4a8', '#99f6e4'),
      summary: '1군 브랜드 대단지 선착순 동호지정. 성성지구 학군과 호수공원 수요가 몰리는 구간입니다.'
    },
    {
      id: 'seodaejeon-sangtte',
      area: '충청',
      name: '서대전 성원상떼빌 시그니처',
      region: '대전 중구 · 84㎡ · 508세대 민간임대',
      agency: '더라인컴퍼니',
      role: '본부 / 팀장 / 팀원 / 사이드',
      feeNum: 900,
      feeDetail: '팀 900만 (유보 없음) / 사이드 400만',
      payCycle: '익일지급',
      daily: '일비 2만 + 숙소비 전액',
      ad: '광고비 50% 선지급',
      terms: '10년 민간임대 · 주택수 미포함 · HUG 보증',
      bunyang: 4.2,
      osil: 4.6,
      deals: [
        { apt: '목동더샵리슈빌', size: '84㎡', date: '12.14', price: 4.7 },
        { apt: '센트럴파크', size: '84㎡', date: '12.11', price: 4.5 },
        { apt: '문화마을', size: '84㎡', date: '12.06', price: 4.6 }
      ],
      fcfs: false, nextday: true, side: true, hot: false,
      mx: 30, my: 66,
      image: siteImage('서대전 조감도', '#3b1d7a', '#8b5cf6', '#ddd6fe'),
      summary: '사업승인 완료된 민간임대. 세금·주택수 부담이 없어 사이드(MGM) 문의가 꾸준합니다.'
    },
    {
      id: 'godeok-woomi',
      area: '수도권',
      name: '고덕 우미린 더프리미어',
      region: '경기 평택시 고덕동 · 84㎡ · 960세대',
      agency: '태성P&D',
      role: '팀장 / 팀원',
      feeNum: 1050,
      feeDetail: '팀 1,050만 / 개인 525만',
      payCycle: '월 2회 정산',
      daily: '일비 2만원',
      ad: '본부 자체 온라인 광고 지원',
      terms: '계약금 5% 조건변경 · 삼성전자 평택캠퍼스 배후',
      bunyang: 5.7,
      osil: 5.5,
      deals: [
        { apt: '고덕자연앤자이', size: '84㎡', date: '12.16', price: 5.6 },
        { apt: '고덕파라곤', size: '84㎡', date: '12.13', price: 5.5 },
        { apt: '고덕호반써밋', size: '84㎡', date: '12.09', price: 5.4 }
      ],
      fcfs: true, nextday: false, side: false, hot: false,
      mx: 36, my: 42,
      image: siteImage('고덕신도시 조감도', '#122a55', '#3b82c4', '#bae6fd'),
      summary: '고덕신도시 핵심 입지. 직주근접 실수요 중심으로 잔여 세대가 빠르게 소진되고 있습니다.'
    },
    {
      id: 'busan-yeonje',
      area: '영남/호남',
      name: '연제 자이 갤러리',
      region: '부산 연제구 · 84㎡ · 890세대',
      agency: '엠비파트너스',
      role: '팀장 / 팀원 / 각개',
      feeNum: 980,
      feeDetail: '팀 980만 / 개인 490만 / 시상금 별도',
      payCycle: '익일지급',
      daily: '일비 2만 · 즉시투입',
      ad: '부산 전지역 현수막 · LMS 지원',
      terms: '정당계약 후 첫 조직 · 발코니 무상 · 중도금 60% 무이자',
      bunyang: 6.4,
      osil: 7.1,
      deals: [
        { apt: '연산더샵', size: '84㎡', date: '12.15', price: 7.2 },
        { apt: '거제레이카운티', size: '84㎡', date: '12.12', price: 7.3 },
        { apt: '연제롯데캐슬', size: '84㎡', date: '12.08', price: 6.8 }
      ],
      fcfs: true, nextday: true, side: true, hot: true,
      mx: 73, my: 72,
      image: siteImage('연제 지역 조감도', '#16357a', '#5a8df4', '#bfdbfe'),
      summary: '부산 더블역세권 브랜드 단지. 인근 레이카운티 실거래 대비 안전마진이 커 계약률이 좋습니다.'
    },
    {
      id: 'gimpo-pungmu',
      area: '수도권',
      name: '김포 풍무 센트럴자이',
      region: '경기 김포시 풍무동 · 74㎡ · 1,020세대',
      agency: '브릿지파트너스',
      role: '팀장 / 팀원 / 사이드',
      feeNum: 940,
      feeDetail: '팀 940만 / 개인 470만 / 사이드 320만',
      payCycle: '익일지급',
      daily: '일비 2만 · 셔틀 운영',
      ad: '지하철 역사 광고 지원',
      terms: '계약금 1,000만 · 중도금 무이자 · 2027.05 입주',
      bunyang: 5.1,
      osil: 5.5,
      deals: [
        { apt: '풍무푸르지오', size: '74㎡', date: '12.16', price: 5.6 },
        { apt: '풍무센트럴아이파크', size: '74㎡', date: '12.12', price: 5.4 },
        { apt: 'golden풍무', size: '74㎡', date: '12.09', price: 5.5 }
      ],
      fcfs: true, nextday: true, side: true, hot: false,
      mx: 16, my: 26,
      image: siteImage('김포 풍무 조감도', '#0e495f', '#38bdf8', '#e0f2fe'),
      summary: '9호선 급행 연장 수혜권. 김포 실수요와 서울 출퇴근 수요가 겹치는 74㎡ 단일 평형입니다.'
    },
    {
      id: 'cheongju-haneul',
      area: '충청',
      name: '청주 테크노폴리스 하늘채',
      region: '충북 청주시 흥덕구 · 84㎡ · 1,180세대',
      agency: '온커뮤니케이션',
      role: '본부 / 팀장 / 팀원',
      feeNum: 820,
      feeDetail: '팀 820만 / 개인 410만',
      payCycle: '주간정산',
      daily: '일비 2만 · 숙소 제공',
      ad: '온라인 배너 · 블로그 체험단',
      terms: '계약금 500만 · 중도금 60% 무이자 · 발코니 확장 무상',
      bunyang: 3.9,
      osil: 4.2,
      deals: [
        { apt: '청주테크노폴리스푸르지오', size: '84㎡', date: '12.15', price: 4.3 },
        { apt: '청주지웰시티', size: '84㎡', date: '12.11', price: 4.2 },
        { apt: '복대동 아이파크', size: '84㎡', date: '12.08', price: 4.1 }
      ],
      fcfs: true, nextday: false, side: true, hot: false,
      mx: 51, my: 48,
      image: siteImage('청주 테크노폴리스 조감도', '#0f4d3a', '#34b97a', '#bbf7d0'),
      summary: '테크노폴리스 배후 산업단지 직주근접. 3억원대 진입 장벽으로 첫 내집 수요가 두껍습니다.'
    },
    {
      id: 'daegu-suseong',
      area: '영남/호남',
      name: '대구 수성 더팰리스',
      region: '대구 수성구 · 84㎡ · 640세대',
      agency: '남도디앤씨',
      role: '팀장 / 팀원 / 각개',
      feeNum: 1000,
      feeDetail: '팀 1,000만 / 개인 500만 / 시상 별도',
      payCycle: '월 2회 정산',
      daily: '일비 2만 · 중식 제공',
      ad: '지역 신문 · 라디오 광고',
      terms: '계약금 10% · 즉시 전매 · 학군 우수지역',
      bunyang: 6.8,
      osil: 6.6,
      deals: [
        { apt: '수성범어두산위브더제니스', size: '84㎡', date: '12.14', price: 6.9 },
        { apt: '수성효성해링턴타워', size: '84㎡', date: '12.10', price: 6.5 },
        { apt: '만촌자이르네', size: '84㎡', date: '12.06', price: 6.6 }
      ],
      fcfs: false, nextday: false, side: false, hot: false,
      mx: 62, my: 60,
      image: siteImage('대구 수성 조감도', '#5b1f3a', '#e0708f', '#fecdd3'),
      summary: '수성구 학군 프리미엄 단지. 고가 평형 비중이 높아 경력 상담사 중심으로 조직이 꾸려집니다.'
    },
    {
      id: 'gwangju-sangmu',
      area: '영남/호남',
      name: '광주 상무 SK뷰 센트럴',
      region: '광주 서구 · 84㎡ · 760세대',
      agency: '굿데이파트너스',
      role: '본부 / 팀장 / 팀원 / 사이드',
      feeNum: 890,
      feeDetail: '팀 890만 / 개인 445만 / 사이드 300만',
      payCycle: '익일지급',
      daily: '일비 2만 · 숙소 완비',
      ad: '광주 전지역 현수막 · LMS',
      terms: '계약금 500만 · 중도금 무이자 · 발코니 무상',
      bunyang: 5.6,
      osil: 6.0,
      deals: [
        { apt: '상무SK뷰', size: '84㎡', date: '12.16', price: 6.1 },
        { apt: '상무센트럴자이', size: '84㎡', date: '12.12', price: 5.9 },
        { apt: '치평동 호반베르디움', size: '84㎡', date: '12.09', price: 6.0 }
      ],
      fcfs: true, nextday: true, side: true, hot: false,
      mx: 20, my: 76,
      image: siteImage('광주 상무 조감도', '#0f3d5c', '#3ab0d8', '#bae6fd'),
      summary: '상무지구 업무지구 배후 주거지. 전매 가능 조건으로 투자 수요 문의가 함께 들어옵니다.'
    }
  ];

  var PARTNERS = [
    {
      tag: '온라인 · LMS 광고',
      title: '배너스피드 서포터즈',
      desc: '분양 현장 타깃 LMS · 유튜브 · 포털 노출 패키지. 예산에 맞춰 채널을 섞어 집행합니다.',
      price: '일 1만원~'
    },
    {
      tag: '현수막 · 인쇄물',
      title: '프린트데이',
      desc: '수도권·충청권 당일 시공 현수막과 리플렛을 24시간 안에 납품합니다.',
      price: '장당 8천원~'
    },
    {
      tag: '콜 배정 · DB',
      title: '콜링크 파트너스',
      desc: '오실 시세에 관심을 보인 유저 기반으로 실계약 중심 상담 콜을 배정합니다.',
      price: '건당 협의'
    },
    {
      tag: '브리핑 · 교육',
      title: '브리핑킷',
      desc: '오실 실거래 데이터를 활용한 현장별 맞춤 브리핑 PDF와 상담 스크립트를 제작합니다.',
      price: '현장당 5만원~'
    }
  ];

  var AREAS = ['전체', '수도권', '충청', '영남/호남'];
  var TAGS = [
    { key: 'all', label: '모든 조건' },
    { key: 'saved', label: '⭐ 관심만' },
    { key: 'under', label: '📉 시세보다 저렴' },
    { key: 'nextday', label: '⚡ 익일지급' },
    { key: 'fcfs', label: '🏷️ 선착순 가능' },
    { key: 'side', label: '🤝 사이드 환영' }
  ];

  /* ---------------- storage ---------------- */

  var KEY = { saved: 'ob.saved.v1', applied: 'ob.applied.v1', custom: 'ob.custom.v1', prefs: 'ob.prefs.v1' };

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  var savedIds = readJSON(KEY.saved, []);
  var applied = readJSON(KEY.applied, {}); // id -> memo
  var customSites = readJSON(KEY.custom, []);
  var prefs = readJSON(KEY.prefs, {});

  function isSaved(id) { return savedIds.indexOf(id) > -1; }
  function isApplied(id) { return Object.prototype.hasOwnProperty.call(applied, id); }

  /* ---------------- state ---------------- */

  var state = {
    view: prefs.view || 'recruit',
    area: prefs.area || '전체',
    tag: prefs.tag || 'all',
    sort: prefs.sort || 'hot',
    q: '',
    mapSel: null,
    calc: { deals: 3, fee: 500, days: 22 }
  };

  function savePrefs() {
    writeJSON(KEY.prefs, { view: state.view, area: state.area, tag: state.tag, sort: state.sort });
  }

  function allSites() { return customSites.concat(SITES); }
  function findSite(id) {
    var list = allSites();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  /* ---------------- formatting ---------------- */

  function pct(bunyang, osil) {
    if (!osil) return 0;
    return Math.round(((bunyang - osil) / osil) * 1000) / 10;
  }
  function amountText(bunyang, osil) {
    var man = Math.round(Math.abs(bunyang - osil) * 10000);
    if (man >= 10000) {
      var eok = Math.floor(man / 10000);
      var rest = man % 10000;
      return rest > 0 ? '약 ' + eok + '억 ' + rest.toLocaleString('ko-KR') + '만원' : '약 ' + eok + '억원';
    }
    return '약 ' + man.toLocaleString('ko-KR') + '만원';
  }
  function pctText(bunyang, osil) {
    var p = pct(bunyang, osil);
    if (p < 0) return '시세보다 ' + Math.abs(p) + '% 저렴';
    if (p === 0) return '주변 시세와 동일';
    return '시세보다 +' + p + '%';
  }
  function amountLabel(bunyang, osil) {
    var p = pct(bunyang, osil);
    if (p === 0) return '차액 없음';
    return amountText(bunyang, osil) + (p < 0 ? ' 저렴' : ' 높음');
  }
  function eok(n) { return n.toFixed(1) + '억'; }
  function man(n) { return n.toLocaleString('ko-KR') + '만'; }

  /* ---------------- toast / overlay ---------------- */

  var device = document.getElementById('device');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-show'); }, 2200);
  }

  function openOverlay(el) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    device.classList.add('is-locked');
  }
  function closeOverlay(el) {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.overlay.is-open')) device.classList.remove('is-locked');
  }
  function closeAllOverlays() {
    [].forEach.call(document.querySelectorAll('.overlay.is-open'), closeOverlay);
  }

  /* ---------------- actions ---------------- */

  function toggleSave(id) {
    var idx = savedIds.indexOf(id);
    if (idx > -1) {
      savedIds.splice(idx, 1);
      toast('관심 현장에서 뺐어요');
    } else {
      savedIds.push(id);
      toast('관심 현장에 담았어요 ⭐');
    }
    writeJSON(KEY.saved, savedIds);
  }

  function toggleApply(id, memo) {
    if (isApplied(id)) {
      delete applied[id];
      toast('지원을 취소했어요');
    } else {
      applied[id] = memo || '';
      toast('지원 완료 · 담당자가 곧 연락드려요');
    }
    writeJSON(KEY.applied, applied);
  }

  function shareSite(site) {
    var url = location.origin + location.pathname + '?site=' + encodeURIComponent(site.id);
    var text = site.name + ' · 분양가 ' + eok(site.bunyang) + ' (오실 주변 ' + eok(site.osil) + ')';
    if (navigator.share) {
      navigator.share({ title: '오실 분양라인', text: text, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('링크를 복사했어요'); }, function () { toast(url); });
    } else {
      toast('이 현장 주소: ?site=' + site.id);
    }
  }

  /* ---------------- views ---------------- */

  var content = document.getElementById('content');

  function footerHTML() {
    return '' +
      '<footer class="footer">' +
      '  <button class="footer-install" type="button" data-install="1"><span class="fi-ico" aria-hidden="true">⬇</span>홈 화면에 앱으로 설치</button>' +
      '  <div class="footer-links">' +
      '    <a href="https://osil.kr" target="_blank" rel="noopener">오실 실거래가</a>' +
      '    <button type="button" data-info="1">이용안내</button>' +
      '    <button type="button" data-info="1">데모 고지</button>' +
      '    <a href="https://github.com/asdf386666-commits/osil-bunyang" target="_blank" rel="noopener">소스</a>' +
      '  </div>' +
      '  <div class="footer-brand"><span class="dot"></span>오실 분양라인</div>' +
      '  <p style="margin:0">실거래 데이터는 오실(osil.kr)이 공개하는 국토교통부 실거래 신고 자료를 기준으로 안내합니다.<br />' +
      '  이 페이지는 포트폴리오 데모이며, 등록된 현장·수수료·조건은 예시입니다. © 2026 오실 분양라인.</p>' +
      '</footer>';
  }

  function kpiHTML() {
    var list = allSites();
    var savedCount = list.filter(function (s) { return isSaved(s.id); }).length;
    var appliedCount = list.filter(function (s) { return isApplied(s.id); }).length;
    return '' +
      '<section class="kpi-grid" aria-label="현황 요약">' +
      '  <div class="kpi"><div class="kpi-label">모집 현장</div><div class="kpi-val">' + list.length + '개</div></div>' +
      '  <div class="kpi"><div class="kpi-label">관심 현장</div><div class="kpi-val gold">' + savedCount + '개</div></div>' +
      '  <div class="kpi"><div class="kpi-label">지원 완료</div><div class="kpi-val">' + appliedCount + '건</div></div>' +
      '</section>';
  }

  function bestCardHTML(s, i, dup) {
    var p = pct(s.bunyang, s.osil);
    return '' +
      '<button class="best-card" type="button" data-open="' + s.id + '"' +
        (dup ? ' tabindex="-1" aria-hidden="true" data-dup="1"' : '') + '>' +
      '  <img class="best-banner" src="' + siteImageOf(s) + '" alt="' + escapeAttr(s.name) + ' 조감도" draggable="false" />' +
      '  <div class="best-rank"><span class="rank-badge">BEST ' + (i + 1) + '</span>' + s.area + '</div>' +
      '  <div class="best-name">' + s.name + '</div>' +
      '  <div class="best-meta">' + s.payCycle + ' · ' + s.daily + '</div>' +
      '  <div class="best-foot">' +
      '    <span class="fee">팀 ' + man(s.feeNum) + '</span>' +
      '    <span class="diff' + (p < 0 ? '' : ' high') + '">' +
             (p < 0 ? Math.abs(p) + '% 저렴' : '+' + p + '%') + '</span>' +
      '  </div>' +
      '</button>';
  }

  // 베스트 현장 종합 점수 — 안전마진(시세보다 저렴한 폭) + 조건(선착순·익일지급·사이드) + 화제성
  //   저렴한 폭 1%p = 2점 · 조건 최대 9점(선착순 4 · 익일지급 3 · 사이드 2) · hot 3점
  function bestScore(s) {
    var margin = -pct(s.bunyang, s.osil);
    var cond = (s.fcfs ? 4 : 0) + (s.nextday ? 3 : 0) + (s.side ? 2 : 0);
    return margin * 2 + cond + (s.hot ? 3 : 0);
  }

  function bestHTML() {
    var best = allSites()
      .slice()
      .sort(function (a, b) { return bestScore(b) - bestScore(a); })
      .slice(0, 6);

    if (!best.length) return '';

    // 카드 6장을 한 세트로 보고 그대로 한 번 더 복제해 두고,
    // 한 세트 폭만큼 지나가면 되감아(위치가 같아 눈에 안 보임) 끊김 없는 순환을 만든다.
    var run = best.map(function (s, i) { return bestCardHTML(s, i, false); }).join('') +
              best.map(function (s, i) { return bestCardHTML(s, i, true); }).join('');

    return '' +
      '<div class="section-head">' +
      '  <h2 class="section-title">🔥 오늘의 베스트 현장</h2>' +
      '  <div class="best-head-tools">' +
      '    <span class="section-sub">안전마진 · 조건 종합</span>' +
      '    <div class="best-nav" role="group" aria-label="베스트 현장 좌우 이동">' +
      '      <button class="best-nav-btn" type="button" data-best-nav="-1" aria-label="이전 베스트 현장">‹</button>' +
      '      <button class="best-nav-btn" type="button" data-best-nav="1" aria-label="다음 베스트 현장">›</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="best-strip" id="bestStrip" data-best-count="' + best.length + '" aria-label="오늘의 베스트 현장 목록">' + run + '</div>';
  }

  /* ------------- 베스트 현장 가로 슬라이드 -------------
     · 자동 흐름은 rAF로 scrollLeft를 조금씩 밀어 네이티브 스와이프·드래그와 충돌하지 않는다.
     · 호버 · 터치 · 포커스 · 드래그 중에는 멈춘다. */

  var BEST_SPEED = 48; // px / 초
  var bestStrip = null;
  var bestRaf = 0;
  var bestLastTs = 0;
  var bestFlags = { hover: false, touch: false, focus: false, drag: false };
  var bestDrag = null;
  var bestSuppressClickUntil = 0;
  var bestSmoothUntil = 0;
  var bestWheelUntil = 0;
  var bestTouchTimer = 0;
  var bestWindowBound = false;
  var bestAcc = 0; // 소수점 이동량 누적 (px) — 정수 scrollLeft에서도 지정 속도가 나오게

  function bestReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function bestSetCount() {
    if (!bestStrip) return 0;
    return parseInt(bestStrip.getAttribute('data-best-count'), 10) || 0;
  }

  function bestWrapWidth() {
    if (!bestStrip) return 0;
    var n = bestSetCount();
    var kids = bestStrip.children;
    if (!n || kids.length < n + 1) return 0;
    return kids[n].offsetLeft - kids[0].offsetLeft;
  }

  function bestNormalize(force) {
    if (!bestStrip) return;
    if (!force && Date.now() < bestSmoothUntil) return;
    var wrap = bestWrapWidth();
    if (wrap <= 0) return;
    var x = bestStrip.scrollLeft;
    if (x >= wrap) bestStrip.scrollLeft = x - wrap;
    else if (x < 0) bestStrip.scrollLeft = x + wrap;
  }

  function bestPaused() {
    return bestFlags.hover || bestFlags.touch || bestFlags.focus || bestFlags.drag ||
      document.hidden || Date.now() < bestWheelUntil || bestReducedMotion();
  }

  function bestFrame(ts) {
    bestRaf = 0;
    if (!bestStrip || !bestStrip.isConnected) { bestStrip = null; return; }
    var dt = bestLastTs ? Math.min(80, ts - bestLastTs) : 16;
    bestLastTs = ts;
    // 부드러운 이동(좌우 버튼·스냅) 중에 scrollLeft를 직접 쓰면 그 애니메이션이 취소되므로 양보한다.
    if (!bestPaused() && Date.now() >= bestSmoothUntil) {
      // scrollLeft는 정수로 반올림되므로, 프레임마다 더한 소수 이동량을 모아 1px 이상이 될 때만 밀어 준다.
      // (그냥 scrollLeft + 0.8px씩 하면 반올림 때문에 60fps에서 60px/s로 뛰게 된다)
      bestAcc += (BEST_SPEED * dt) / 1000;
      var stepPx = Math.floor(bestAcc);
      if (stepPx > 0) {
        bestAcc -= stepPx;
        bestStrip.scrollLeft = bestStrip.scrollLeft + stepPx;
      }
    }
    bestNormalize(false);
    bestRaf = requestAnimationFrame(bestFrame);
  }

  function bestStep() {
    if (!bestStrip) return 0;
    var card = bestStrip.querySelector('.best-card');
    if (!card) return 0;
    var gap = parseFloat(getComputedStyle(bestStrip).columnGap);
    if (!isFinite(gap) || gap < 0) gap = 8;
    return card.offsetWidth + gap;
  }

  function bestGo(dir) {
    if (!bestStrip) return;
    var step = bestStep();
    if (!step) return;
    var wrap = bestWrapWidth();
    // 왼쪽 끝에서 ‹ 를 누르면 같은 그림이 반복되는 지점으로 먼저 옮겨 두고 부드럽게 이동한다.
    if (dir < 0 && wrap > 0 && bestStrip.scrollLeft < step) {
      bestStrip.scrollLeft = bestStrip.scrollLeft + wrap;
    }
    bestSmoothUntil = Date.now() + 700;
    bestStrip.scrollTo({
      left: bestStrip.scrollLeft + step * dir,
      behavior: bestReducedMotion() ? 'auto' : 'smooth'
    });
  }

  function initBestStrip() {
    if (bestRaf) { cancelAnimationFrame(bestRaf); bestRaf = 0; }
    if (bestTouchTimer) { clearTimeout(bestTouchTimer); bestTouchTimer = 0; }
    bestFlags = { hover: false, touch: false, focus: false, drag: false };
    bestDrag = null;
    bestLastTs = 0;
    bestAcc = 0;
    bestStrip = document.getElementById('bestStrip');
    if (!bestStrip) return;

    [].forEach.call(content.querySelectorAll('[data-best-nav]'), function (btn) {
      btn.addEventListener('click', function () {
        bestGo(parseInt(btn.getAttribute('data-best-nav'), 10) < 0 ? -1 : 1);
      });
    });

    bestStrip.addEventListener('mouseenter', function () { bestFlags.hover = true; });
    bestStrip.addEventListener('mouseleave', function () { bestFlags.hover = false; });
    bestStrip.addEventListener('focusin', function () { bestFlags.focus = true; });
    bestStrip.addEventListener('focusout', function () { bestFlags.focus = false; });

    bestStrip.addEventListener('touchstart', function () {
      bestFlags.touch = true;
      if (bestTouchTimer) { clearTimeout(bestTouchTimer); bestTouchTimer = 0; }
    }, { passive: true });
    function bestTouchEnd() {
      if (bestTouchTimer) clearTimeout(bestTouchTimer);
      bestTouchTimer = setTimeout(function () {
        bestFlags.touch = false;
        bestTouchTimer = 0;
      }, 900);
    }
    bestStrip.addEventListener('touchend', bestTouchEnd, { passive: true });
    bestStrip.addEventListener('touchcancel', bestTouchEnd, { passive: true });

    // 트랙패드·휠로 직접 넘길 때도 자동 흐름이 끼어들지 않게 잠시 쉽다.
    bestStrip.addEventListener('wheel', function () {
      bestWheelUntil = Date.now() + 900;
    }, { passive: true });

    // 마우스 드래그 스크롤
    bestStrip.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      bestDrag = { startX: e.clientX, baseLeft: bestStrip.scrollLeft, moved: 0 };
    });
    bestStrip.addEventListener('pointermove', function (e) {
      if (!bestDrag || e.pointerType !== 'mouse') return;
      var moved = Math.abs(e.clientX - bestDrag.startX);
      if (moved > bestDrag.moved) bestDrag.moved = moved;
      if (bestDrag.moved <= 3) return;
      bestFlags.drag = true;
      bestStrip.classList.add('is-dragging');
      // 잡은 지점을 기준으로 절대 위치를 계산해, 경계에서 막히지 않고 끊김 없이 돌게 한다.
      var target = bestDrag.baseLeft - (e.clientX - bestDrag.startX);
      var wrap = bestWrapWidth();
      if (wrap > 0) {
        while (target < 0) { target += wrap; bestDrag.baseLeft += wrap; }
        while (target >= wrap) { target -= wrap; bestDrag.baseLeft -= wrap; }
      }
      bestStrip.scrollLeft = target;
      if (e.cancelable) e.preventDefault();
    });

    if (!bestWindowBound) {
      bestWindowBound = true;
      var endDrag = function () {
        if (!bestDrag) return;
        var moved = bestDrag.moved;
        bestDrag = null;
        bestFlags.drag = false;
        if (bestStrip) bestStrip.classList.remove('is-dragging');
        if (moved > 6) bestSuppressClickUntil = Date.now() + 400;
      };
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
    }

    // 드래그로 넘긴 직후에는 카드 상세가 열리지 않게 한다.
    bestStrip.addEventListener('click', function (e) {
      if (Date.now() < bestSuppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    bestRaf = requestAnimationFrame(bestFrame);
  }

  function osilBannerHTML() {
    return '' +
      '<a class="osil-banner" href="https://osil.kr" target="_blank" rel="noopener">' +
      '  <span class="osil-logo" aria-hidden="true">오실</span>' +
      '  <span class="osil-banner-txt">' +
      '    <strong>오늘 실거래, 오실에서 확인</strong>' +
      '    <span>전국 아파트 매매 · 전세 · 분양권 신고가 매일 새벽 업데이트</span>' +
      '  </span>' +
      '  <span class="arrow">osil.kr →</span>' +
      '</a>';
  }

  function cardsHTML(list) {
    if (!list.length) {
      return '<div class="empty"><span class="big">🔎</span>조건에 맞는 현장이 없어요.<br />필터를 하나 풀어보세요.</div>';
    }
    return list.map(cardHTML).join('');
  }

  function cardHTML(s) {
    var p = pct(s.bunyang, s.osil);
    var cheaper = p < 0;
    var saved = isSaved(s.id);
    var appliedNow = isApplied(s.id);
    return '' +
      '<div class="site-card' + (appliedNow ? ' is-applied' : '') + '" role="button" tabindex="0" data-open="' + s.id + '" aria-label="' + s.name + ' 상세 보기">' +
      '  <div class="card-main">' +
      '    <div class="card-info">' +
      '      <span class="card-top">' +
      '        <span class="badges">' +
               (s.hot ? '<span class="badge hot">HOT</span>' : '') +
               (s.fcfs ? '<span class="badge blue">선착순</span>' : '') +
               (s.nextday ? '<span class="badge good">익일지급</span>' : '') +
               (appliedNow ? '<span class="badge gray">지원완료</span>' : '') +
      '        </span>' +
      '        <button class="star-btn' + (saved ? ' is-saved' : '') + '" type="button" aria-label="관심 담기" data-star="' + s.id + '">' +
               (saved ? '★' : '☆') + '</button>' +
      '      </span>' +
      '      <span class="site-title" style="display:block">' + s.name + '</span>' +
      '      <span class="site-loc" style="display:block">' + s.region + '</span>' +
      '    </div>' +
      '    <img class="site-thumb" src="' + siteImageOf(s) + '" alt="' + escapeAttr(s.name) + ' 조감도" draggable="false" />' +
      '  </div>' +
      '  <span class="compare">' +
      '    <span>' +
      '      <span class="compare-label">분양가 / 오실 주변 실거래</span>' +
      '      <span class="compare-price">' + s.bunyang.toFixed(1) + '억<small> / ' + s.osil.toFixed(1) + '억</small></span>' +
      '    </span>' +
      '    <span class="compare-right">' +
      '      <span class="diff-pill' + (cheaper ? '' : ' high') + '">' + pctText(s.bunyang, s.osil) + '</span>' +
      '      <span class="diff-amount' + (cheaper ? '' : ' high') + '">' + amountLabel(s.bunyang, s.osil) + '</span>' +
      '    </span>' +
      '  </span>' +
      '  <span class="perks">' + s.daily + ' · ' + s.ad + '</span>' +
      '  <span class="card-meta">' +
      '    <span class="role">' + s.role + '</span>' +
      '    <span class="fee">팀 ' + man(s.feeNum) + '</span>' +
      '  </span>' +
      '</div>';
  }

  function filteredSites() {
    var q = state.q.toLowerCase();
    var list = allSites().filter(function (s) {
      if (state.area !== '전체' && s.area !== state.area) return false;
      if (state.tag === 'saved' && !isSaved(s.id)) return false;
      if (state.tag === 'under' && !(s.bunyang < s.osil)) return false;
      if (state.tag === 'nextday' && !s.nextday) return false;
      if (state.tag === 'fcfs' && !s.fcfs) return false;
      if (state.tag === 'side' && !s.side) return false;
      if (q) {
        var hay = (s.name + ' ' + s.region + ' ' + s.agency + ' ' + s.summary + ' ' + s.feeDetail + ' ' + s.daily + ' ' + s.payCycle).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sort === 'fee') {
      list.sort(function (a, b) { return b.feeNum - a.feeNum; });
    } else if (state.sort === 'margin') {
      list.sort(function (a, b) { return pct(a.bunyang, a.osil) - pct(b.bunyang, b.osil); });
    } else {
      list.sort(function (a, b) { return (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || b.feeNum - a.feeNum; });
    }
    return list;
  }

  function renderRecruit() {
    content.innerHTML = '' +
      '<div class="view">' +
      kpiHTML() +
      bestHTML() +
      osilBannerHTML() +
      '<div class="controls">' +
      '  <div class="search-field' + (state.q ? ' has-value' : '') + '" id="searchWrap">' +
      '    <span class="ico" aria-hidden="true">🔍</span>' +
      '    <input id="searchInput" type="search" inputmode="search" autocomplete="off" placeholder="단지명 · 지역 · 조건 검색" value="' + escapeAttr(state.q) + '" aria-label="현장 검색" />' +
      '    <button class="clear" id="clearSearch" type="button" aria-label="검색어 지우기">✕</button>' +
      '  </div>' +
      '  <select class="sort-select" id="sortSelect" aria-label="정렬 기준">' +
      '    <option value="hot"' + (state.sort === 'hot' ? ' selected' : '') + '>인기순</option>' +
      '    <option value="fee"' + (state.sort === 'fee' ? ' selected' : '') + '>수수료순</option>' +
      '    <option value="margin"' + (state.sort === 'margin' ? ' selected' : '') + '>안전마진순</option>' +
      '  </select>' +
      '</div>' +
      '<div class="chips" role="group" aria-label="권역 필터">' +
        AREAS.map(function (a) {
          return '<button class="chip' + (state.area === a ? ' is-active' : '') + '" type="button" data-area="' + a + '">' + a + '</button>';
        }).join('') +
      '</div>' +
      '<div class="chips" role="group" aria-label="조건 필터">' +
        TAGS.map(function (t) {
          return '<button class="chip' + (state.tag === t.key ? ' is-active' : '') + '" type="button" data-tag="' + t.key + '">' + t.label + '</button>';
        }).join('') +
      '</div>' +
      '<div class="result-line"><span id="resultCount"></span><span>' + sortLabel() + '</span></div>' +
      '<section class="cards" id="list"></section>' +
      footerHTML() +
      '</div>';

    renderList();
    initBestStrip();

    var input = document.getElementById('searchInput');
    var wrap = document.getElementById('searchWrap');
    input.addEventListener('input', function () {
      state.q = input.value.trim();
      wrap.classList.toggle('has-value', !!state.q);
      renderList();
    });
    document.getElementById('clearSearch').addEventListener('click', function () {
      state.q = '';
      input.value = '';
      wrap.classList.remove('has-value');
      renderList();
      input.focus();
    });
    document.getElementById('sortSelect').addEventListener('change', function (e) {
      state.sort = e.target.value;
      savePrefs();
      renderList();
      var line = content.querySelector('.result-line span:last-child');
      if (line) line.textContent = sortLabel();
    });
  }

  function sortLabel() {
    return state.sort === 'fee' ? '수수료 높은 순' : state.sort === 'margin' ? '안전마진 좋은 순' : '인기순';
  }

  function renderList() {
    var list = filteredSites();
    var holder = document.getElementById('list');
    var counter = document.getElementById('resultCount');
    if (holder) holder.innerHTML = cardsHTML(list);
    if (counter) counter.innerHTML = '현장 <b>' + list.length + '</b>곳';
  }

  function escapeAttr(v) {
    return String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* ------------- map ------------- */

  function renderMap() {
    var list = allSites();
    if (!state.mapSel || !findSite(state.mapSel)) {
      state.mapSel = list[0].id;
    }
    var sel = findSite(state.mapSel);

    content.innerHTML = '' +
      '<div class="view">' +
      '  <div class="section-head" style="margin-top:2px">' +
      '    <h2 class="section-title">🗺️ 오실 실거래 연계 지도</h2>' +
      '    <span class="section-sub">핀을 눌러 비교</span>' +
      '  </div>' +
      '  <div class="map-panel">' +
      '    <div class="map-box" id="mapBox">' +
      '      <svg class="map-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '        <rect x="5" y="16" width="44" height="30" rx="13" class="rgn" />' +
      '        <rect x="24" y="46" width="30" height="26" rx="12" class="rgn" />' +
      '        <rect x="8" y="70" width="24" height="26" rx="11" class="rgn" />' +
      '        <rect x="54" y="44" width="32" height="34" rx="14" class="rgn" />' +
      '        <path d="M-2 38 Q16 34 26 40 T52 46 Q66 48 74 42 T104 48" fill="none" stroke="#60a5fa" stroke-width="2.4" opacity="0.18" />' +
      '      </svg>' +
      '      <span class="region-label" style="left:8%;top:14%">수도권</span>' +
      '      <span class="region-label" style="left:26%;top:48%">충청</span>' +
      '      <span class="region-label" style="left:10%;top:92%">호남</span>' +
      '      <span class="region-label" style="left:57%;top:47%">영남</span>' +
           list.map(function (s) {
             var cheaper = s.bunyang < s.osil;
             return '<button class="pin' + (cheaper ? ' cheaper' : '') + (s.id === sel.id ? ' is-selected' : '') + '"' +
               ' style="left:' + s.mx + '%;top:' + s.my + '%" type="button" data-pin="' + s.id + '"' +
               ' aria-label="' + s.name + ' ' + s.bunyang.toFixed(1) + '억">' +
               '<span class="dot"></span>' + s.bunyang.toFixed(1) + '억</button>';
           }).join('') +
      '    </div>' +
      '    <div class="map-legend">' +
      '      <span><i class="legend-dot green"></i>시세보다 저렴</span>' +
      '      <span><i class="legend-dot gold"></i>선택한 현장</span>' +
      '      <span>핀 ' + list.length + '곳</span>' +
      '    </div>' +
      '  </div>' +
      mapDetailHTML(sel) +
      footerHTML() +
      '</div>';

    content.querySelectorAll('[data-pin]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mapSel = btn.dataset.pin;
        renderMap();
      });
    });
  }

  function mapDetailHTML(s) {
    var p = pct(s.bunyang, s.osil);
    return '' +
      '<div class="map-detail">' +
      '  <div class="card-top" style="margin-bottom:8px">' +
      '    <div style="min-width:0">' +
      '      <div class="badges" style="margin-bottom:4px">' +
      '        <span class="badge blue">' + s.area + '</span>' +
             (s.fcfs ? '<span class="badge good">선착순 동호지정</span>' : '') +
      '      </div>' +
      '      <div class="site-title">' + s.name + '</div>' +
      '      <div class="site-loc">' + s.region + '</div>' +
      '    </div>' +
      '    <div class="compare-right">' +
      '      <span class="diff-pill' + (p < 0 ? '' : ' high') + '">' + pctText(s.bunyang, s.osil) + '</span>' +
      '      <span class="diff-amount' + (p < 0 ? '' : ' high') + '">' + amountLabel(s.bunyang, s.osil) + '</span>' +
      '    </div>' +
      '  </div>' +
      compareBoxHTML(s) +
      '  <button class="btn-primary" style="width:100%;margin-top:10px" type="button" data-open="' + s.id + '">모집 조건 · 수수료 보기</button>' +
      '</div>';
  }

  function compareBoxHTML(s) {
    var p = pct(s.bunyang, s.osil);
    return '' +
      '<div class="comp-box">' +
      '  <div class="comp-head">' +
      '    <div class="comp-title">📊 오실 주변 실거래 1:1 비교' +
      '      <small>동일 평형 · 최근 10일 신고 기준</small>' +
      '    </div>' +
      '  </div>' +
      '  <div class="comp-row mine">' +
      '    <span class="name"><strong>이 현장 분양가</strong></span>' +
      '    <span class="val" style="color:var(--blue)">' + s.bunyang.toFixed(1) + '억원</span>' +
      '  </div>' +
        s.deals.map(function (d) {
          return '<div class="comp-row">' +
            '<span class="name">' + d.apt + ' <em>' + d.size + ' · ' + d.date + '</em></span>' +
            '<span class="val">' + d.price.toFixed(1) + '억원</span>' +
            '</div>';
        }).join('') +
      '  <div class="comp-summary">' +
      '    <span class="diff-pill' + (p < 0 ? '' : ' high') + '">' + pctText(s.bunyang, s.osil) + '</span>' +
      '    <span class="diff-amount' + (p < 0 ? '' : ' high') + '">' + amountLabel(s.bunyang, s.osil) + '</span>' +
      '  </div>' +
      '</div>';
  }

  /* ------------- tools ------------- */

  function renderTools() {
    var c = state.calc;
    content.innerHTML = '' +
      '<div class="view">' +
      '  <div class="section-head" style="margin-top:2px">' +
      '    <h2 class="section-title">🧮 예상 월 수익 계산기</h2>' +
      '    <span class="section-sub">수수료 + 일비</span>' +
      '  </div>' +
      '  <div class="panel">' +
      '    <div class="calc-field">' +
      '      <div class="row"><label for="rDeals">월 예상 계약 건수</label><span class="calc-val" id="vDeals">' + c.deals + '건</span></div>' +
      '      <input id="rDeals" type="range" min="0" max="10" step="1" value="' + c.deals + '" />' +
      '    </div>' +
      '    <div class="calc-field">' +
      '      <div class="row"><label for="rFee">건당 수수료</label><span class="calc-val" id="vFee">' + man(c.fee) + '원</span></div>' +
      '      <input id="rFee" type="range" min="200" max="1500" step="50" value="' + c.fee + '" />' +
      '    </div>' +
      '    <div class="calc-field">' +
      '      <div class="row"><label for="rDays">월 출근 일수 (일비 2만원)</label><span class="calc-val" id="vDays">' + c.days + '일</span></div>' +
      '      <input id="rDays" type="range" min="0" max="30" step="1" value="' + c.days + '" />' +
      '    </div>' +
      '    <div class="calc-result">' +
      '      <div><div class="label">예상 월 총 수익</div><div class="num" id="vTotal">0만원</div></div>' +
      '      <span class="tax">세전 기준</span>' +
      '    </div>' +
      '    <div class="calc-breakdown" id="vBreak"></div>' +
      '  </div>' +

      '  <div class="section-head">' +
      '    <h2 class="section-title">📣 분양 서포터즈 · 광고</h2>' +
      '    <span class="section-sub">제휴 구좌</span>' +
      '  </div>' +
      '  <div class="sup-grid">' +
        PARTNERS.map(function (p, i) {
          return '<div class="sup-card">' +
            '<span class="sup-tag">' + p.tag + '</span>' +
            '<h3 class="sup-title">' + p.title + '</h3>' +
            '<p class="sup-desc">' + p.desc + '</p>' +
            '<div class="sup-foot">' +
            '<span class="sup-price">' + p.price + '</span>' +
            '<button class="sup-btn" type="button" data-inquiry="' + p.title + '">문의하기</button>' +
            '</div></div>';
        }).join('') +
      '  </div>' +
      '  <div class="ad-slot" style="margin-top:10px">' +
      '    <strong>이 자리에 광고를 넣어보세요</strong>' +
      '    <span>분양 대행사 · 유관업체 구좌 문의</span>' +
      '  </div>' +
      footerHTML() +
      '</div>';

    ['rDeals', 'rFee', 'rDays'].forEach(function (id) {
      var el = document.getElementById(id);
      paintRange(el);
      el.addEventListener('input', function () {
        state.calc[id === 'rDeals' ? 'deals' : id === 'rFee' ? 'fee' : 'days'] = +el.value;
        paintRange(el);
        updateCalc();
      });
    });
    updateCalc();
  }

  function paintRange(el) {
    var min = +el.min, max = +el.max, v = +el.value;
    var p = max === min ? 0 : ((v - min) / (max - min)) * 100;
    el.style.setProperty('--pct', p + '%');
  }

  function updateCalc() {
    var c = state.calc;
    var feeTotal = c.deals * c.fee;
    var dailyTotal = c.days * 2;
    var total = feeTotal + dailyTotal;
    document.getElementById('vDeals').textContent = c.deals + '건';
    document.getElementById('vFee').textContent = man(c.fee) + '원';
    document.getElementById('vDays').textContent = c.days + '일';
    document.getElementById('vTotal').textContent = total.toLocaleString('ko-KR') + '만원';
    document.getElementById('vBreak').innerHTML =
      '<span>수수료 ' + feeTotal.toLocaleString('ko-KR') + '만</span>' +
      '<span>일비 ' + dailyTotal + '만</span>' +
      '<span>건당 ' + man(c.fee) + '원</span>';
  }

  /* ------------- detail sheet ------------- */

  var detailOverlay = document.getElementById('detailOverlay');
  var detailSheet = document.getElementById('detailSheet');

  function openDetail(id) {
    var s = findSite(id);
    if (!s) return;
    var p = pct(s.bunyang, s.osil);
    var appliedNow = isApplied(id);
    var memo = applied[id] || '';

    detailSheet.innerHTML = '' +
      '<div class="sheet-head">' +
      '  <div style="min-width:0">' +
      '    <div class="badges" style="margin-bottom:5px">' +
      '      <span class="badge blue">' + s.area + '</span>' +
             (s.hot ? '<span class="badge hot">HOT</span>' : '') +
             (s.fcfs ? '<span class="badge blue">선착순</span>' : '') +
      '      <span class="badge good">' + s.payCycle + '</span>' +
      '    </div>' +
      '    <h2 class="sheet-title" id="detailTitle">' + s.name + '</h2>' +
      '    <p class="sheet-sub">' + s.region + ' · ' + s.agency + '</p>' +
      '  </div>' +
      '  <button class="close-btn" type="button" data-close="detailOverlay" aria-label="닫기">✕</button>' +
      '</div>' +

      '<img class="detail-hero" src="' + siteImageOf(s) + '" alt="' + escapeAttr(s.name) + ' 조감도" draggable="false" />' +

      '<p class="detail-summary">' + s.summary + '</p>' +

      compareBoxHTML(s) +

      '<table class="spec">' +
      '  <tr><th>분양 조건</th><td>' + s.terms + '</td></tr>' +
      '  <tr><th>모집 포지션</th><td>' + s.role + '</td></tr>' +
      '  <tr><th>수수료</th><td>' + s.feeDetail + '</td></tr>' +
      '  <tr><th>정산 주기</th><td>' + s.payCycle + '</td></tr>' +
      '  <tr><th>일비 · 숙소</th><td>' + s.daily + '</td></tr>' +
      '  <tr><th>광고 지원</th><td>' + s.ad + '</td></tr>' +
      '  <tr><th>담당자</th><td>지원 후 연락처 문자 안내</td></tr>' +
      '</table>' +

      '<label class="field">' +
      '  <span>간편 지원 메모 (경력 · 팀 인원)</span>' +
      '  <input id="applyMemo" maxlength="80" value="' + escapeAttr(memo) + '" placeholder="예: 아파트 분양 3년차, 2명 동반 투입 가능" />' +
      '</label>' +

      '<div class="sheet-actions">' +
      '  <button class="btn-secondary" id="btnStar" type="button">' + (isSaved(id) ? '★ 관심 해제' : '☆ 관심 담기') + '</button>' +
      '  <button class="btn-primary' + (appliedNow ? ' is-done' : '') + '" id="btnApply" type="button">' +
           (appliedNow ? '✓ 지원 완료 (취소)' : '간편 지원하기') + '</button>' +
      '</div>' +

      '<div class="link-row">' +
      '  <a class="text-link" href="https://osil.kr" target="_blank" rel="noopener">오실에서 이 지역 실거래 보기 →</a>' +
      '  <button class="text-link" id="btnShare" type="button" style="border:0;background:none;padding:0">공유</button>' +
      '</div>';

    openOverlay(detailOverlay);

    detailSheet.querySelector('[data-close]').addEventListener('click', function () {
      closeOverlay(detailOverlay);
    });
    document.getElementById('btnStar').addEventListener('click', function () {
      toggleSave(id);
      openDetail(id);
      refreshCurrentView();
    });
    document.getElementById('btnApply').addEventListener('click', function () {
      var memoEl = document.getElementById('applyMemo');
      toggleApply(id, memoEl ? memoEl.value.trim() : '');
      openDetail(id);
      refreshCurrentView();
    });
    document.getElementById('btnShare').addEventListener('click', function () { shareSite(s); });
  }

  function refreshCurrentView() {
    if (state.view === 'recruit') {
      var kpi = content.querySelector('.kpi-grid');
      if (kpi) kpi.outerHTML = kpiHTML();
      var list = document.getElementById('list');
      if (list) {
        var scroll = state.tag === 'saved' ? content.scrollTop : null;
        list.innerHTML = cardsHTML(filteredSites());
        if (scroll !== null) content.scrollTop = scroll;
        var counter = document.getElementById('resultCount');
        if (counter) counter.innerHTML = '현장 <b>' + filteredSites().length + '</b>곳';
      }
    } else if (state.view === 'map') {
      var m = content.querySelector('.map-detail');
      if (m && findSite(state.mapSel)) m.outerHTML = mapDetailHTML(findSite(state.mapSel));
    }
  }

  /* ---------------- routing / render ---------------- */

  function setView(view, opts) {
    state.view = view;
    savePrefs();
    [].forEach.call(document.querySelectorAll('.tab'), function (t) {
      var on = t.dataset.view === view;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (view === 'recruit') renderRecruit();
    else if (view === 'map') renderMap();
    else renderTools();
    if (!opts || !opts.keepScroll) content.scrollTop = 0;
  }

  /* ---------------- events ---------------- */

  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () { setView(tab.dataset.view); });
  });

  content.addEventListener('click', function (e) {
    var star = e.target.closest('[data-star]');
    if (star) {
      e.preventDefault();
      e.stopPropagation();
      toggleSave(star.dataset.star);
      refreshCurrentView();
      return;
    }
    var open = e.target.closest('[data-open]');
    if (open) {
      openDetail(open.dataset.open);
      return;
    }
    var area = e.target.closest('[data-area]');
    if (area) {
      state.area = area.dataset.area;
      savePrefs();
      [].forEach.call(content.querySelectorAll('[data-area]'), function (b) {
        b.classList.toggle('is-active', b.dataset.area === state.area);
      });
      renderList();
      return;
    }
    var tag = e.target.closest('[data-tag]');
    if (tag) {
      state.tag = tag.dataset.tag;
      savePrefs();
      [].forEach.call(content.querySelectorAll('[data-tag]'), function (b) {
        b.classList.toggle('is-active', b.dataset.tag === state.tag);
      });
      renderList();
      return;
    }
    var inquiry = e.target.closest('[data-inquiry]');
    if (inquiry) {
      toast('데모 사이트예요 · 실제 문의는 접수되지 않아요');
      return;
    }
    var info = e.target.closest('[data-info]');
    if (info) {
      openOverlay(document.getElementById('infoOverlay'));
      return;
    }
  });

  content.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var star = e.target.closest('[data-star]');
    if (star) {
      e.preventDefault();
      toggleSave(star.dataset.star);
      refreshCurrentView();
      return;
    }
    var card = e.target.closest('[data-open]');
    if (card && card.classList.contains('site-card')) {
      e.preventDefault();
      openDetail(card.dataset.open);
    }
  });

  // 등록 모달
  var postOverlay = document.getElementById('postOverlay');
  document.getElementById('btnPost').addEventListener('click', function () {
    paintPostPreview();
    openOverlay(postOverlay);
  });
  document.getElementById('btnClosePost').addEventListener('click', function () {
    closeOverlay(postOverlay);
  });
  document.getElementById('btnCloseInfo').addEventListener('click', function () {
    closeOverlay(document.getElementById('infoOverlay'));
  });

  [detailOverlay, postOverlay, document.getElementById('infoOverlay')].forEach(function (ov) {
    ov.addEventListener('click', function (e) {
      var closer = e.target.closest('[data-close]');
      if (closer) {
        closeOverlay(document.getElementById(closer.dataset.close) || ov);
        return;
      }
      if (e.target === ov) closeOverlay(ov);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllOverlays();
  });

  /* ------------- 현장 등록 이미지 첨부 ------------- */

  var postImage = ''; // 첨부 파일(리사이즈 dataURL) 또는 이미지 URL
  var postForm = document.getElementById('postForm');
  var postFileInput = document.getElementById('postImageFile');
  var postUrlInput = document.getElementById('postImageUrl');
  var postPreviewImg = document.getElementById('postPreviewImg');
  var postPreviewNote = document.getElementById('postPreviewNote');

  function postDefaultPreview() {
    var nameEl = postForm ? postForm.querySelector('[name="name"]') : null;
    var areaEl = postForm ? postForm.querySelector('[name="area"]') : null;
    return makeDefaultImage(nameEl ? nameEl.value.trim() : '', areaEl ? areaEl.value : '');
  }

  function paintPostPreview() {
    if (!postPreviewImg) return;
    if (postImage) {
      postPreviewImg.src = postImage;
      postPreviewNote.textContent = '첨부한 이미지가 카드 · 상세 · 베스트 배너에 표시돼요.';
    } else {
      postPreviewImg.src = postDefaultPreview();
      postPreviewNote.textContent = '이미지를 넣지 않으면 기본 단지 조감도가 자동 적용돼요.';
    }
  }

  function resizePostImage(dataUrl, fileType, cb) {
    if (fileType === 'image/svg+xml' || fileType === 'image/gif') { cb(dataUrl); return; }
    var img = new Image();
    img.onload = function () {
      var w = img.naturalWidth || img.width;
      var h = img.naturalHeight || img.height;
      if (!w || !h) { cb(dataUrl); return; }
      var scale = Math.min(1, 800 / w, 600 / h);
      var cw = Math.max(1, Math.round(w * scale));
      var ch = Math.max(1, Math.round(h * scale));
      try {
        var canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
        ctx.drawImage(img, 0, 0, cw, ch);
        var out = canvas.toDataURL('image/jpeg', 0.78);
        cb(out.length < dataUrl.length ? out : dataUrl);
      } catch (err) {
        cb(dataUrl);
      }
    };
    img.onerror = function () { cb(dataUrl); };
    img.src = dataUrl;
  }

  if (postFileInput) {
    postFileInput.addEventListener('change', function () {
      var file = postFileInput.files && postFileInput.files[0];
      if (!file) return;
      if (!/^image\//.test(file.type)) {
        toast('이미지 파일만 첨부할 수 있어요');
        postFileInput.value = '';
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        resizePostImage(String(reader.result), file.type, function (dataUrl) {
          postImage = dataUrl;
          if (postUrlInput) postUrlInput.value = '';
          paintPostPreview();
        });
      };
      reader.onerror = function () { toast('이미지를 읽지 못했어요'); };
      reader.readAsDataURL(file);
    });
  }

  var postUrlTimer = null;
  if (postUrlInput) {
    postUrlInput.addEventListener('input', function () {
      var v = postUrlInput.value.trim();
      clearTimeout(postUrlTimer);
      if (!v) {
        if (postImage && !/^data:/.test(postImage)) postImage = '';
        paintPostPreview();
        return;
      }
      if (postFileInput && postFileInput.value) postFileInput.value = '';
      postUrlTimer = setTimeout(function () {
        var probe = new Image();
        probe.onload = function () {
          if (postUrlInput.value.trim() !== v) return;
          postImage = v;
          paintPostPreview();
        };
        probe.onerror = function () {
          if (postUrlInput.value.trim() !== v) return;
          postImage = '';
          paintPostPreview();
          postPreviewNote.textContent = '이미지를 불러올 수 없어 기본 조감도로 대체돼요.';
        };
        probe.src = v;
      }, 500);
    });
  }

  if (postPreviewImg) {
    postPreviewImg.addEventListener('error', function () {
      if (!postImage || !/^data:/.test(postImage)) return;
      postImage = '';
      if (postFileInput && postFileInput.value) postFileInput.value = '';
      paintPostPreview();
      postPreviewNote.textContent = '이미지를 불러올 수 없어 기본 조감도로 대체돼요.';
    });
  }

  if (postForm) {
    postForm.addEventListener('input', function (e) {
      if (postImage || e.target === postUrlInput) return;
      if (e.target.name === 'name' || e.target.name === 'area') paintPostPreview();
    });
    postForm.addEventListener('change', function (e) {
      if (postImage) return;
      if (e.target.name === 'area') paintPostPreview();
    });
  }
  paintPostPreview();

  postForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(e.target);
    var feeNum = parseInt(fd.get('feeNum'), 10) || 900;
    var osilPrice = parseFloat(fd.get('osilPrice')) || 0;
    var bunyangPrice = parseFloat(fd.get('bunyangPrice')) || 0;
    var name = String(fd.get('name') || '').trim();
    var area = fd.get('area');
    if (!name) return;
    var imageUrl = String(fd.get('imageUrl') || '').trim();
    var sitePic = postImage || imageUrl || makeDefaultImage(name, area);

    customSites.unshift({
      id: 'custom-' + Date.now(),
      area: area,
      name: name,
      region: fd.get('region'),
      agency: '직접 등록',
      role: fd.get('role'),
      feeNum: feeNum,
      feeDetail: '팀 ' + feeNum.toLocaleString('ko-KR') + '만 / 개인 ' + Math.round(feeNum / 2).toLocaleString('ko-KR') + '만',
      payCycle: '익일지급',
      daily: fd.get('perk'),
      ad: '공고 상세 참고',
      terms: '선착순 동호지정 · 조건 협의',
      bunyang: bunyangPrice,
      osil: osilPrice,
      deals: [
        { apt: '오실 주변 대표단지 A', size: '84㎡', date: '최근', price: osilPrice },
        { apt: '오실 주변 대표단지 B', size: '84㎡', date: '최근', price: Math.max(0, +(osilPrice - 0.1).toFixed(1)) }
      ],
      fcfs: true, nextday: true, side: true, hot: true,
      mx: 30 + Math.round(Math.random() * 30),
      my: 34 + Math.round(Math.random() * 30),
      image: sitePic,
      summary: '직접 등록한 현장입니다. 오실 주변 실거래와 비교해 조건을 확인하세요.'
    });
    writeJSON(KEY.custom, customSites);
    e.target.reset();
    postImage = '';
    paintPostPreview();
    closeOverlay(postOverlay);
    toast('새 현장을 등록했어요 (내 브라우저에 저장)');
    setView('recruit');
  });

  /* ---------------- boot ---------------- */

  var params = new URLSearchParams(location.search);
  var deep = params.get('site');

  setView(state.view, { keepScroll: true });

  if (deep && findSite(deep)) {
    setTimeout(function () { openDetail(deep); }, 120);
  }
})();
