#!/usr/bin/env node
/**
 * 분양라운지 — 정적 SEO 자동 갱신
 *
 * app.js 의 NATIONAL(오실 실거래 날짜·기간·건수)과 SITES(현장 12곳)를 원천 데이터로 삼아
 * 아래 정적 파일을 매번 같은 결과로 다시 만든다(멱등).
 *
 *   1) index.html
 *      - <section class="seo-fallback"> 요약: 오실 실거래 기준 날짜·기간·건수, 지역/현장 링크
 *        (/region/{slug}.html · /jobs/{id}.html)
 *      - 이용안내 문구의 실거래 기준일 "(M.D~M.D 계약, M.D 새벽 공개)"
 *      - JSON-LD ItemList(#sites) → 12개 현장 페이지(/jobs/{id}.html) URL
 *   2) sitemap.xml — 홈 + 지역 4 + 현장 12 = 17개 URL, <lastmod> = 오늘 KST 날짜
 *   3) region/{seoul,daegu,busan,daejeon}.html — 지역별 현장 구인 정적 페이지
 *   4) jobs/{id}.html — 현장별 구인 정적 페이지 (JobPosting · BreadcrumbList JSON-LD)
 *
 * 사용:
 *   node scripts/update-seo.mjs                # 오늘 KST 날짜로 갱신
 *   node scripts/update-seo.mjs --date 2026-12-25
 *   node scripts/update-seo.mjs --check        # 파일을 쓰지 않고, 갱신이 필요한지만 확인(필요하면 exit 1)
 *   node scripts/update-seo.mjs --dry-run      # 파일을 쓰지 않고 결과 요약만 출력
 *
 * 데이터에 없는 값은 만들지 않는다. (홍보관·모델하우스 주소(office)는 의도적으로 페이지에 쓰지 않는다.)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://bunyanglounge.com';
const args = process.argv.slice(2);
const argVal = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : null;
};
const DRY = args.includes('--dry-run');
const CHECK = args.includes('--check');

const REGION_ORDER = ['서울', '대구', '부산', '대전'];
const REGION_SLUG = { 서울: 'seoul', 대구: 'daegu', 부산: 'busan', 대전: 'daejeon' };

/* ---------------- 날짜 (KST) ---------------- */

function kstToday() {
  const d = new Date(Date.now() + 9 * 60 * 60 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}
const DATE = argVal('date') || kstToday();
if (!/^\d{4}-\d{2}-\d{2}$/.test(DATE)) {
  console.error(`[seo] --date 형식이 올바르지 않습니다: ${DATE}`);
  process.exit(2);
}

/* ---------------- app.js 파싱 ---------------- */

function extractJsonArray(src, marker) {
  const i = src.indexOf(marker);
  if (i < 0) throw new Error(`app.js에서 "${marker}"를 찾지 못했습니다.`);
  const start = src.indexOf('[', i);
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let k = start; k < src.length; k++) {
    const c = src[k];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
    } else if (c === '"') inStr = true;
    else if (c === '[') depth++;
    else if (c === ']') {
      depth--;
      if (depth === 0) return JSON.parse(src.slice(start, k + 1));
    }
  }
  throw new Error('SITES 배열의 끝을 찾지 못했습니다.');
}

const appSrc = readFileSync(join(ROOT, 'app.js'), 'utf8');
const nM = appSrc.match(/var NATIONAL = (\{.*?\});/);
if (!nM) throw new Error('app.js에서 NATIONAL을 찾지 못했습니다.');
const NATIONAL = JSON.parse(nM[1]);
for (const k of ['date', 'period', 'newCount', 'newHigh']) {
  if (!NATIONAL[k]) throw new Error(`NATIONAL.${k} 값이 없습니다.`);
}
const SITES = extractJsonArray(appSrc, 'var SITES = ');
if (!Array.isArray(SITES) || !SITES.length) throw new Error('SITES가 비어 있습니다.');

/* ---------------- 공통 유틸 ---------------- */

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
const arr = (v) => (Array.isArray(v) ? v : []);
const txt = (v) => String(v == null ? '' : v).trim();

function telHref(p) {
  const digits = String(p || '').replace(/[^0-9+]/g, '');
  return digits ? `tel:${digits}` : '';
}

/* ---------------- 오실 실거래 위젯 계산 (app.js 와 같은 규칙 이식) ---------------- */

function marketAreaSqm(v) {
  const mm = String(v || '').match(/(\d+(?:\.\d+)?)\s*㎡/);
  return mm ? parseFloat(mm[1]) : null;
}
function marketWonMan(v) {
  const s = String(v || '').replace(/,/g, '');
  const eok = s.match(/(\d+(?:\.\d+)?)\s*억/);
  const rest = eok ? s.slice(eok.index + eok[0].length) : s;
  const man = rest.match(/(\d+(?:\.\d+)?)/);
  if (!eok && !man) return null;
  return (eok ? Math.round(parseFloat(eok[1]) * 10000) : 0) + (man ? Math.round(parseFloat(man[1])) : 0);
}
function isOfficetelOnlySite(s) {
  const tp = String((s && s.type) || '');
  return tp.indexOf('오피스텔') >= 0 && tp.indexOf('아파트') < 0;
}
function siteMarketDiff(s) {
  const m = (s && s.osil && s.osil.market) || null;
  if (!m || m.tone !== 'low') return null;
  const isOfficetelOnly = isOfficetelOnlySite(s);
  let myArea = marketAreaSqm(m.area);
  if (isOfficetelOnly) {
    const siteArea = marketAreaSqm(m.priceSub);
    if (siteArea !== null) myArea = siteArea;
  }
  let cmpArea = marketAreaSqm(m.rowsLabel);
  if (cmpArea === null) cmpArea = marketAreaSqm(m.nearbySub);
  if (isOfficetelOnly) {
    const ok = myArea !== null && cmpArea !== null && myArea >= 74 && myArea <= 94 && cmpArea >= 55 && cmpArea <= 65;
    if (!ok) return null;
  } else if (myArea !== null && cmpArea !== null && Math.abs(myArea - cmpArea) >= 10) {
    return null;
  }
  const p = marketWonMan(m.price);
  const n = marketWonMan(m.nearby);
  if (p === null || n === null || p <= 0 || n <= 0) return null;
  const diffMan = p - n;
  const eok = Math.round(Math.abs(diffMan) / 1000) / 10;
  if (eok < 0.1) return null;
  return { sign: diffMan < 0 ? '-' : '+', eok: eok.toFixed(1), up: diffMan > 0 };
}
function siteDealKind(site) {
  if (!site || !site.osil) return '';
  const o = site.osil;
  const m = o.market || {};
  if (m.dealKind === 'jeonse' || m.dealKind === 'wolse') return m.dealKind;
  const hay = [site.sub, site.title, m.priceSub, m.banner, site.pinSub].join(' ');
  if (/월세\s*분양/.test(hay)) return 'wolse';
  if (/전세\s*분양/.test(hay)) return 'jeonse';
  return '';
}
function osilSidoSlug(site) {
  return REGION_SLUG[site && site.region] || '';
}
function osilAptName(site) {
  const o = (site && site.osil) || {};
  const apt = String(o.apt || '').trim();
  if (apt) return apt.indexOf('|') > -1 ? apt.slice(apt.indexOf('|') + 1).trim() : apt;
  return String((site && site.name) || '').trim();
}
function osilAreaBand(v) {
  const sqm = marketAreaSqm(v);
  if (sqm === null) return '';
  if (sqm < 70) return '59';
  if (sqm < 105) return '84';
  return '';
}
function osilSiteAreaBand(site) {
  const m = (site && site.osil && site.osil.market) || null;
  if (!m) return '';
  let band = osilAreaBand(m.rowsLabel);
  if (!band) band = osilAreaBand(m.nearbySub);
  if (!band) band = osilAreaBand(m.area);
  return band;
}
function osilMapUrl(site) {
  const o = (site && site.osil) || {};
  const parts = [];
  const sido = osilSidoSlug(site);
  if (sido) parts.push('r=' + sido);
  const apt = osilAptName(site);
  if (apt) parts.push('apt=' + encodeURIComponent(apt));
  if (typeof o.lat === 'number' && typeof o.lng === 'number') parts.push('lat=' + o.lat, 'lng=' + o.lng);
  parts.push('lv=5');
  const area = osilSiteAreaBand(site);
  if (area) parts.push('area=' + area);
  return 'https://osil.kr/map' + (parts.length ? '?' + parts.join('&') : '');
}
function osilRowUrl(site, row) {
  const parts = [];
  const sido = osilSidoSlug(site);
  if (sido) parts.push('r=' + sido);
  parts.push('apt=' + encodeURIComponent(String((row && row.name) || '').trim()));
  const dk = siteDealKind(site);
  parts.push(dk ? 'z=3' : 'lv=5');
  const area = osilAreaBand(row && row.area) || osilSiteAreaBand(site);
  if (area) parts.push('area=' + area);
  if (dk) parts.push('deal=' + dk);
  return 'https://osil.kr/map?' + parts.join('&');
}
function osilDealMapUrl(site, dk) {
  const o = (site && site.osil) || {};
  const parts = [];
  const sido = osilSidoSlug(site);
  if (sido) parts.push('r=' + sido);
  const apt = osilAptName(site);
  if (apt) parts.push('apt=' + encodeURIComponent(apt));
  if (typeof o.lat === 'number' && typeof o.lng === 'number') parts.push('lat=' + o.lat, 'lng=' + o.lng);
  parts.push('z=3');
  parts.push('deal=' + (dk === 'wolse' ? 'wolse' : 'jeonse'));
  return 'https://osil.kr/map?' + parts.join('&');
}

/* ---------------- index.html 읽기 (자산 버전) ---------------- */

const indexPath = join(ROOT, 'index.html');
const indexSrc = readFileSync(indexPath, 'utf8');
const vMatch = indexSrc.match(/styles\.css\?v=(\d+)/);
const ASSET_V = vMatch ? vMatch[1] : '75';
const ogMatch = indexSrc.match(/og-image\.png\?v=(\d+)/);
const OG_V = ogMatch ? ogMatch[1] : ASSET_V;

/* ---------------- 지역 그룹 ---------------- */

const regions = [];
for (const r of REGION_ORDER) {
  const list = SITES.filter((s) => s.region === r);
  if (list.length) regions.push({ name: r, slug: REGION_SLUG[r], sites: list });
}
for (const s of SITES) {
  if (!REGION_SLUG[s.region] && !regions.some((g) => g.name === s.region)) {
    console.warn(`[seo] 알 수 없는 지역 "${s.region}"(${s.id}) — 지역 페이지는 만들지 않습니다.`);
  }
}
const regionBySlug = new Map(regions.map((g) => [g.slug, g]));
const regionOf = (s) => regionBySlug.get(REGION_SLUG[s.region] || '');
const jobPath = (s) => `/jobs/${s.id}.html`;
const regionPath = (g) => `/region/${g.slug}.html`;
const postedDates = [...new Set(SITES.map((s) => txt(s.posted)).filter(Boolean))].sort();
const postedRange =
  postedDates.length === 0
    ? ''
    : postedDates.length === 1
      ? postedDates[0]
      : `${postedDates[0]}~${postedDates[postedDates.length - 1]}`;
const regionCountText = regions.map((g) => `${g.name} ${g.sites.length}곳`).join(' · ');

/* ---------------- 공통 페이지 조각 ---------------- */

const PAGE_CSS = `
  .sp-head { position: sticky; top: 0; z-index: 20; background: linear-gradient(135deg, #0c2c5f 0%, #153b79 100%); color: #fff; box-shadow: 0 6px 20px -12px rgba(12, 44, 95, 0.55); }
  .sp-head-in { max-width: 1080px; margin: 0 auto; padding: 9px 18px; min-height: 56px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .sp-brand { display: inline-flex; align-items: center; gap: 9px; min-width: 0; }
  .sp-brand img { width: 34px; height: 34px; border-radius: 9px; display: block; flex: none; }
  .sp-brand-title { font-size: 19px; font-weight: 800; letter-spacing: -0.5px; white-space: nowrap; }
  .sp-brand-title .lg-w { color: #ffffff; }
  .sp-brand-title .lg-g { color: #e5be49; }
  .sp-nav { display: flex; flex-wrap: wrap; gap: 5px; }
  .sp-nav a { color: #fff; font-size: 12px; font-weight: 700; padding: 6px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.12); white-space: nowrap; }
  .sp-nav a:hover { background: rgba(255, 255, 255, 0.22); }
  .sp-main { max-width: 1080px; margin: 0 auto; padding: 18px 18px 36px; }
  .sp-crumb { margin: 0 0 12px; font-size: 12px; color: var(--quiet); }
  .sp-crumb ol { list-style: none; display: flex; flex-wrap: wrap; gap: 4px 6px; margin: 0; padding: 0; }
  .sp-crumb li { display: inline-flex; align-items: center; gap: 6px; }
  .sp-crumb li + li::before { content: "›"; color: var(--faint); }
  .sp-crumb a { text-decoration: underline; text-underline-offset: 2px; }
  .sp-crumb a:hover { color: var(--blue); }
  .sp-hero { background: linear-gradient(135deg, #0c2c5f 0%, #153b79 100%); color: #fff; border-radius: 18px; padding: 22px 20px; box-shadow: var(--shadow-2); }
  .sp-hero h1 { margin: 0; font-size: clamp(22px, 3.4vw, 30px); line-height: 1.25; font-weight: 900; letter-spacing: -0.03em; text-wrap: balance; }
  .sp-hero p { margin: 8px 0 0; font-size: 13px; color: rgba(255, 255, 255, 0.86); line-height: 1.6; }
  .sp-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
  .sp-pill { font-size: 11.5px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.14); white-space: nowrap; }
  .sp-pill.gold { background: var(--gold2); color: var(--gold-ink); }
  .sp-sec { margin-top: 22px; }
  .sp-sec > h2 { font-size: 17px; font-weight: 800; letter-spacing: -0.02em; margin: 0 0 10px; }
  .sp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  @media (max-width: 900px) { .sp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
  @media (max-width: 600px) { .sp-grid { grid-template-columns: 1fr; } }
  .sp-card { display: flex; flex-direction: column; gap: 8px; background: var(--card); border: 1.5px solid var(--border); border-radius: 16px; padding: 14px; box-shadow: var(--shadow-1); transition: border-color 0.14s ease, box-shadow 0.14s ease; }
  .sp-card:hover { border-color: var(--blue); box-shadow: var(--shadow-2); }
  .sp-thumb { display: block; height: 140px; border-radius: 12px; overflow: hidden; background: var(--fill-2); }
  .sp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .sp-card h3 { margin: 0; font-size: 16px; font-weight: 800; letter-spacing: -0.025em; line-height: 1.35; text-wrap: balance; }
  .sp-card h3 a { color: var(--text); }
  .sp-card h3 a:hover { color: var(--blue); }
  .sp-role { font-weight: 800; }
  .sp-sub { margin: 0; font-size: 12.5px; color: var(--quiet); font-weight: 600; line-height: 1.45; }
  .sp-facts { display: grid; gap: 3px; margin: 2px 0 0; font-size: 12px; line-height: 1.45; }
  .sp-facts > div { display: flex; gap: 8px; }
  .sp-facts dt { flex: none; width: 44px; color: var(--faint); font-weight: 600; }
  .sp-facts dd { flex: 1; min-width: 0; margin: 0; color: var(--text); font-weight: 600; }
  .sp-actions { display: flex; gap: 6px; margin-top: auto; padding-top: 6px; }
  .sp-btn { flex: 1; display: inline-flex; align-items: center; justify-content: center; min-height: 40px; padding: 0 10px; border-radius: 11px; font-size: 12.5px; font-weight: 800; text-align: center; line-height: 1.3; transition: filter 0.12s ease, background 0.12s ease; }
  .sp-btn:hover { filter: brightness(0.95); }
  .sp-btn-primary { background: var(--navy); color: #fff; }
  .sp-btn-gold { background: var(--gold2); color: var(--gold-ink); }
  .sp-btn-line { border: 1.5px solid var(--border-2); background: var(--card); color: var(--text); }
  .sp-btn-block { flex: none; width: 100%; }
  .sp-region-card { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--card); border: 1.5px solid var(--border); border-radius: 14px; padding: 13px 15px; box-shadow: var(--shadow-1); }
  .sp-region-card:hover { border-color: var(--blue); box-shadow: var(--shadow-2); }
  .sp-region-card b { font-size: 15px; font-weight: 800; }
  .sp-region-card span { font-size: 12px; color: var(--quiet); font-weight: 600; }
  .sp-region-card .go { color: var(--blue); font-weight: 800; white-space: nowrap; }
  .sp-layout { display: grid; grid-template-columns: minmax(0, 1fr) 330px; gap: 18px; align-items: start; }
  @media (max-width: 900px) { .sp-layout { grid-template-columns: 1fr; gap: 14px; } }
  .sp-panel { background: var(--card); border: 1.5px solid var(--border); border-radius: 18px; padding: 16px; box-shadow: var(--shadow-1); }
  .sp-panel + .sp-panel { margin-top: 14px; }
  .sp-panel h2 { margin: 0 0 10px; font-size: 15px; font-weight: 800; letter-spacing: -0.02em; }
  .sp-hero-img { width: 100%; max-height: 300px; object-fit: cover; border-radius: 14px; display: block; background: var(--fill-2); }
  .sp-job .d-title { margin-top: 10px; }
  .sp-side { position: sticky; top: 72px; }
  @media (max-width: 900px) { .sp-side { position: static; } }
  .sp-cta-card .sp-btn + .sp-btn { margin-top: 7px; }
  .sp-sidelist { list-style: none; margin: 0; padding: 0; }
  .sp-sidelist li + li { border-top: 1px solid var(--border); }
  .sp-sidelist a { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 0; font-size: 13px; font-weight: 700; }
  .sp-sidelist a:hover { color: var(--blue); }
  .sp-sidelist span { font-size: 11.5px; color: var(--quiet); font-weight: 600; white-space: nowrap; }
  .sp-textlink { display: inline-block; margin-top: 9px; font-size: 12.5px; font-weight: 800; color: var(--blue); }
  .sp-mini-note p { margin: 0; font-size: 11.5px; color: var(--quiet); line-height: 1.6; }
  .sp-mini-note p + p { margin-top: 8px; }
  .sp-note { margin-top: 20px; font-size: 12px; color: var(--quiet); line-height: 1.6; }
  .sp-note p { margin: 0 0 6px; }
  .sp-footer { margin-top: 22px; padding: 16px 0 8px; border-top: 1px solid var(--border); font-size: 11.5px; color: var(--quiet); line-height: 1.6; }
  .sp-footer-links { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }
  .sp-footer-links a { font-size: 11.5px; color: var(--quiet); text-decoration: underline; text-underline-offset: 2px; }
  .sp-footer-links a:hover { color: var(--text); }
  .sp-footer-brand { display: flex; align-items: center; gap: 6px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
  .sp-footer-brand .dot { width: 6px; height: 6px; border-radius: 999px; background: var(--gold2); }
  .sp-footer p { margin: 0; }
  @media (max-width: 600px) {
    .sp-main { padding: 14px 12px 30px; }
    .sp-head-in { padding: 8px 12px; }
    .sp-hero { padding: 18px 14px; border-radius: 14px; }
    .sp-panel { padding: 14px; border-radius: 14px; }
  }
`;

function headerHTML() {
  const links = regions
    .map((g) => `<a href="${esc(regionPath(g))}">${esc(g.name)}</a>`)
    .join('');
  return `  <header class="sp-head">
    <div class="sp-head-in">
      <a class="sp-brand" href="/" aria-label="분양라운지 홈">
        <img src="/icon-192.png?v=${esc(ASSET_V)}" width="34" height="34" alt="" />
        <span class="sp-brand-title"><span class="lg-w">분양</span><span class="lg-g">라운지</span></span>
      </a>
      <nav class="sp-nav" aria-label="지역 바로가기">${links}</nav>
    </div>
  </header>`;
}

function footerHTML() {
  const links = [
    `<a href="${esc(BASE)}/">분양라운지 홈</a>`,
    `<a href="https://osil.kr/" target="_blank" rel="noopener">오실 실거래가</a>`,
    ...regions.map((g) => `<a href="${esc(regionPath(g))}">${esc(g.name)} 분양 현장 구인</a>`),
  ].join('');
  const posted = postedRange ? `(공고일 ${esc(postedRange)} 확인)` : '';
  return `  <footer class="sp-footer">
    <div class="sp-footer-links">${links}</div>
    <div class="sp-footer-brand"><span class="dot"></span>분양라운지</div>
    <p>현장 공고 ${SITES.length}곳(${esc(regionCountText)})은 분양라인 공개 공고${posted}를 정리했고, 실거래 데이터는 오실(osil.kr)이 공개하는 국토교통부 실거래 신고 자료(${esc(NATIONAL.period)} 계약 · ${esc(NATIONAL.date)} 새벽 공개)를 기준으로 안내합니다. 신고 지연·정정으로 실제와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다.<br />© 2026 분양라운지.</p>
  </footer>`;
}

function jsonLdScript(obj) {
  const body = JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">\n${body}\n</script>`;
}

function headHTML({ title, description, canonical, ogImage, ogImageAlt, jsonLd = [], extraCss = '' }) {
  const image = ogImage || `${BASE}/og-image.png?v=${OG_V}`;
  const ld = jsonLd.map(jsonLdScript).join('\n');
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
<meta name="theme-color" content="#0c2c5f" />
<meta name="color-scheme" content="light dark" />
<link rel="canonical" href="${esc(canonical)}" />

<meta property="og:type" content="website" />
<meta property="og:site_name" content="분양라운지" />
<meta property="og:locale" content="ko_KR" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${esc(canonical)}" />
<meta property="og:image" content="${esc(image)}" />
<meta property="og:image:alt" content="${esc(ogImageAlt || title)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${esc(image)}" />

<link rel="icon" href="/favicon.ico?v=${esc(ASSET_V)}" sizes="16x16 32x32 48x48" type="image/x-icon" />
<link rel="icon" href="/favicon-32.png?v=${esc(ASSET_V)}" sizes="32x32" type="image/png" />
<link rel="icon" href="/icon-192.png?v=${esc(ASSET_V)}" sizes="192x192" type="image/png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=${esc(ASSET_V)}" />
<link rel="manifest" href="/manifest.webmanifest" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap" />
<link rel="stylesheet" href="/styles.css?v=${esc(ASSET_V)}" />
<style>${PAGE_CSS}${extraCss}</style>
${ld}
</head>`;
}

/* ---------------- 현장 카드 (지역 페이지) ---------------- */

function regionCardHTML(s) {
  const img = s.img || '';
  const thumb = img
    ? `<a class="sp-thumb" href="${esc(jobPath(s))}" tabindex="-1" aria-hidden="true"><img src="/${esc(img)}" alt="${esc(s.name)} 예시 사진" loading="lazy" decoding="async" /></a>`
    : '';
  const facts = [
    ['지역', s.districtFull],
    ['위치', s.location],
    ['수수료', s.fee],
    ['일비', s.dayPay],
    ['숙소비', s.stayPay],
    ['중식', s.meal],
    ['경력', s.career],
  ]
    .filter(([, v]) => txt(v))
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
    .join('');
  const chips = [
    s.districtFull ? `<span class="chip2 region">${esc(s.districtFull)}</span>` : '',
    s.roleText ? `<span class="chip2 role">${esc(s.roleText)}</span>` : '',
  ]
    .filter(Boolean)
    .join('');
  return `      <article class="sp-card">
        ${thumb}
        <div class="card-badges">${s.hot ? '<span class="badge hot">HOT</span>' : ''}<span class="badge blue">${esc(s.type || '아파트')}</span></div>
        <h3><a href="${esc(jobPath(s))}">${esc(s.name)} <span class="sp-role">${esc(s.roleText)} 모집</span></a></h3>
        <p class="sp-sub">${esc(s.sub || '')}</p>
        <dl class="sp-facts">${facts}</dl>
        <div class="chips">${chips}</div>
        <div class="sp-actions">
          <a class="sp-btn sp-btn-primary" href="${esc(jobPath(s))}">상세 보기</a>
          <a class="sp-btn sp-btn-gold" href="${esc(BASE)}/?site=${esc(s.id)}">지원하기</a>
        </div>
      </article>`;
}

/* ---------------- 지역 페이지 ---------------- */

function buildRegionPage(g) {
  const region = g.name;
  const n = g.sites.length;
  const roles = [...new Set(g.sites.flatMap((s) => arr(s.roles)).filter(Boolean))];
  const names = g.sites.map((s) => s.name).join(', ');
  const canonical = `${BASE}${regionPath(g)}`;
  const title = `${region} 분양 현장 구인 ${n}곳 | 분양라운지`;
  const description = `${region} 분양 현장 구인 ${n}곳 — ${names}. ${roles.join(' · ')} 모집 현장의 수수료·일비·숙소·중식 조건과 오실 실거래 참고 자료를 확인하세요.`;
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: '분양라운지', item: `${BASE}/` },
    { '@type': 'ListItem', position: 2, name: `${region} 분양 현장 구인`, item: canonical },
  ];
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${region} 분양 현장 구인`,
    numberOfItems: n,
    itemListElement: g.sites.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${s.name} (${s.districtFull})`,
      url: `${BASE}${jobPath(s)}`,
    })),
  };
  const others = regions
    .filter((x) => x.slug !== g.slug)
    .map(
      (x) =>
        `<a class="sp-region-card" href="${esc(regionPath(x))}"><span><b>${esc(x.name)}</b> · ${x.sites.length}곳</span><span class="go">보기 →</span></a>`
    )
    .join('\n        ');

  const body = `${headerHTML()}
<main class="sp-main">
  <nav class="sp-crumb" aria-label="위치">
    <ol>
      <li><a href="${esc(BASE)}/">분양라운지 홈</a></li>
      <li aria-current="page">${esc(region)} 분양 현장 구인</li>
    </ol>
  </nav>

  <section class="sp-hero">
    <h1>${esc(region)} 분양 현장 구인</h1>
    <p>${esc(region)} ${n}곳 · 분양상담사(${esc(roles.join(' · '))}) 모집 현장의 수수료·일비·숙소·중식 조건과 오실(osil.kr) 실거래 참고 자료를 한 눈에 비교하세요.</p>
    <div class="sp-pills">
      <span class="sp-pill gold">현장 ${n}곳</span>
      <span class="sp-pill">실거래 기준 ${esc(NATIONAL.date)} 새벽 공개</span>
      <span class="sp-pill">최근 3일 ${esc(NATIONAL.period)} 계약</span>
    </div>
  </section>

  <section class="sp-sec" aria-label="${esc(region)} 분양 현장 구인 목록">
    <h2>${esc(region)} 분양 현장 구인 ${n}곳</h2>
    <div class="sp-grid">
${g.sites.map(regionCardHTML).join('\n')}
    </div>
  </section>

  <section class="sp-sec" aria-label="다른 지역">
    <h2>다른 지역 분양 현장 구인</h2>
    <div class="sp-grid">
        ${others}
    </div>
  </section>

  <section class="sp-note">
    <p>실거래 데이터는 <a href="https://osil.kr/" target="_blank" rel="noopener">오실(osil.kr)</a>이 공개하는 국토교통부 실거래 신고 자료(${esc(NATIONAL.period)} 계약 · ${esc(NATIONAL.date)} 새벽 공개) 기준입니다. 신고 지연·정정·해제로 실제 시세와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다.</p>
    <p>공고 조건·수수료는 현장 사정에 따라 달라질 수 있으니 지원 전 담당자에게 확인하세요.</p>
  </section>
${footerHTML()}
</main>
</body>
</html>
`;

  return `${headHTML({
    title,
    description,
    canonical,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs },
      itemList,
    ],
  })}
<body>
${body}`;
}

/* ---------------- 현장 페이지 ---------------- */

function marketBanner(s, m) {
  if (isOfficetelOnlySite(s) && !siteMarketDiff(s)) {
    return {
      tone: 'info',
      html: '<span class="wb-line1">ℹ️ 오피스텔 실거래 정보가 정확하지 않습니다</span><span class="wb-line2">주변 아파트 시세는 참고용으로만 확인해 주세요</span>',
    };
  }
  const dk = siteDealKind(s);
  if (dk) {
    const label = dk === 'wolse' ? '월세' : '전세';
    return {
      tone: 'deal',
      html: `<span class="wb-deal-txt">💡 오실에서 <span class="wb-hl">${label} 인근시세</span>를 비교해보세요</span>`,
    };
  }
  return { tone: (m && m.tone) || 'info', html: esc((m && m.banner) || '') };
}

function widgetHTML(s) {
  const o = s.osil;
  if (!o) {
    return `      <section class="widget" aria-label="오실 현장 주변 실거래">
        <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">${esc(NATIONAL.date)} 새벽 공개</div></div>
        <div class="w-body">
          <p class="w-empty">이 현장의 인근 시세 자료는 아직 없어요. 오실에서 실제 주변 시세를 확인해 보세요.</p>
          <a class="btn-gold" href="https://osil.kr/" target="_blank" rel="noopener">오실 실거래 지도로 보기 →</a>
          <p class="w-note">※ 국토교통부 실거래가 공개시스템 신고분(${esc(NATIONAL.period)} 계약) · 오실(osil.kr).</p>
        </div>
      </section>`;
  }
  const m = o.market;
  const dk = siteDealKind(s);
  const cta = dk
    ? `<a class="btn-gold btn-deal" href="${esc(osilDealMapUrl(s, dk))}" target="_blank" rel="noopener">단지 인근 ${dk === 'wolse' ? '월세' : '전세'} 실거래 보기 →</a>`
    : `<a class="btn-gold" href="${esc(osilMapUrl(s))}" target="_blank" rel="noopener">${esc((o.district || s.district || '') + ' 실거래 지도로 보기 →')}</a>`;
  if (!m) {
    return `      <section class="widget" aria-label="오실 현장 주변 실거래">
        <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">${esc(NATIONAL.date)} 새벽 공개</div></div>
        <div class="w-body">
          <p class="w-empty">이 현장의 인근 시세 자료는 아직 없어요. 오실에서 실제 주변 시세를 확인해 보세요.</p>
          ${cta}
          <p class="w-note">※ 국토교통부 실거래가 공개시스템 신고분(${esc(NATIONAL.period)} 계약) · 오실(osil.kr).</p>
        </div>
      </section>`;
  }
  const rowsTitle = dk
    ? `${o.district || s.district || ''} 주요 ${dk === 'wolse' ? '월세' : '전세'} 실거래`
    : m.rowsTitle || '해당 구 주요 단지 실거래';
  const rows = arr(m.rows)
    .map((r) => {
      const kind = r.kind || '매매';
      const price = kind === '월세' ? esc(r.price) : esc(r.price) + '원';
      const rate = r.rate && r.rate !== '—' ? '고점대비 ' + esc(r.rate) : '';
      const meta = [esc(kind), '전용 ' + esc(r.area)];
      if (r.floor) meta.push(esc(r.floor));
      meta.push(esc(r.date) + ' 계약');
      meta.push(esc(r.dong));
      return `          <a class="w-row" href="${esc(osilRowUrl(s, r))}" target="_blank" rel="noopener" title="오실 실거래 지도에서 ${esc(r.name)} 보기">
            <div class="w-row-main">
              <div class="w-name">${esc(r.name)}${r.isNew ? ' <em class="bd-new">신고가</em>' : ''}</div>
              <div class="w-meta">${meta.join(' · ')}</div>
            </div>
            <div class="w-row-right"><div class="w-price">${price}</div>${rate ? `<div class="w-rate">${rate}</div>` : ''}</div>
            <span class="w-go" aria-hidden="true">→</span>
          </a>`;
    })
    .join('\n');
  const banner = marketBanner(s, m);
  const priceCls = m.price && m.price.length > 9 ? ' class="is-long"' : '';
  return `      <section class="widget" aria-label="오실 현장 주변 실거래">
        <div class="w-head"><div class="w-title">오실 현장 주변 실거래</div><div class="w-date">${esc(NATIONAL.date)} 새벽 공개</div></div>
        <div class="w-body">
          <div class="kpis">
            <div class="kpi"><b>${esc(m.area)}</b><span>${esc(m.areaSub)}</span></div>
            <div class="kpi"><b${priceCls}>${esc(m.price)}</b><span>${esc(m.priceSub)}</span></div>
            <div class="kpi"><b>${esc(m.nearby)}</b><span>${esc(m.nearbySub)}</span></div>
          </div>
          <div class="w-banner is-${esc(banner.tone)}">${banner.html}</div>
          <div class="w-label"><span>${esc(rowsTitle)}</span><span class="w-label-r">${esc(m.rowsLabel || '')}</span></div>
${rows}
          ${cta}
          <p class="w-note">${esc(m.note || '')}</p>
        </div>
      </section>`;
}

function jobPostingDescription(s) {
  const lines = [];
  lines.push(`${s.name} ${s.roleText} 모집 — ${s.districtFull} ${s.type || '아파트'}`);
  lines.push('');
  if (txt(s.sub)) lines.push(txt(s.sub));
  lines.push('');
  const facts = [
    ['현장 위치', s.location],
    ['모집 분야', s.roleText],
    ['수수료', s.fee],
    ['일비', s.dayPay],
    ['숙소비', s.stayPay],
    ['중식', s.meal],
    ['경력', s.career],
    ['공고일', s.posted],
  ];
  for (const [k, v] of facts) if (txt(v)) lines.push(`${k}: ${txt(v)}`);
  const points = arr(s.points).filter(Boolean);
  if (points.length) {
    lines.push('');
    lines.push('현장 특징');
    for (const p of points) lines.push(`- ${p}`);
  }
  if (txt(s.org)) {
    lines.push('');
    lines.push(txt(s.org));
  }
  lines.push('');
  lines.push(
    `실거래 참고: 오실(osil.kr) 국토교통부 실거래 신고 자료(${NATIONAL.period} 계약 · ${NATIONAL.date} 새벽 공개) 기준. 신고 지연·정정으로 실제와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다.`
  );
  return lines.join('\n');
}

function buildJobPage(s) {
  const g = regionOf(s);
  const canonical = `${BASE}${jobPath(s)}`;
  const title = `${s.name} ${s.roleText} 모집 · ${s.districtFull} ${s.type || '아파트'} | 분양라운지`;
  const description = `${s.name} ${s.roleText} 모집 — ${s.districtFull} ${s.type || '아파트'}. ${txt(s.sub)}${txt(s.sub) ? '.' : ''} 현장 위치 ${txt(s.location)}.`;
  const imgAbs = s.img ? `${BASE}/${String(s.img).replace(/^\//, '')}` : `${BASE}/og-image.png?v=${OG_V}`;
  const tel = telHref(s.contactPhone);

  const crumbs = [
    { '@type': 'ListItem', position: 1, name: '분양라운지', item: `${BASE}/` },
    ...(g ? [{ '@type': 'ListItem', position: 2, name: `${g.name} 분양 현장 구인`, item: `${BASE}${regionPath(g)}` }] : []),
    { '@type': 'ListItem', position: g ? 3 : 2, name: `${s.name} ${s.roleText} 모집`, item: canonical },
  ];
  const jobPosting = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: `${s.name} ${s.roleText} 모집`,
    description: jobPostingDescription(s),
    datePosted: s.posted,
    identifier: { '@type': 'PropertyValue', name: '분양라인 공고번호', value: String(s.id) },
    hiringOrganization: { '@type': 'Organization', name: s.org },
    jobLocation: {
      '@type': 'Place',
      name: s.name,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'KR',
        addressRegion: s.region,
        addressLocality: s.district,
        streetAddress: s.location,
      },
    },
    url: canonical,
  };
  // 없는 값은 넣지 않는다 (validThrough · employmentType · baseSalary 등은 데이터에 없어 생략)
  const jsonLd = [
    jobPosting,
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs },
  ];

  const others = g ? g.sites.filter((x) => x.id !== s.id) : [];
  const otherList = others.length
    ? `<ul class="sp-sidelist">${others
        .map(
          (x) =>
            `<li><a href="${esc(jobPath(x))}">${esc(x.name)} <span>${esc(x.roleText)}</span></a></li>`
        )
        .join('')}</ul>`
    : '';
  const regionLink = g
    ? `<a class="sp-btn sp-btn-line sp-btn-block" href="${esc(regionPath(g))}">${esc(g.name)} 현장 ${g.sites.length}곳 보기</a>`
    : '';

  const points = arr(s.points)
    .filter(Boolean)
    .map((p) => `<li>${esc(p)}</li>`)
    .join('');

  const infoRows = [
    ['현장 위치', s.location, ''],
    ['모집 분야', s.roleText, ''],
    ['수수료', s.fee, ''],
    [
      '근무 조건',
      [txt(s.dayPay) ? `일비 ${txt(s.dayPay)}` : '', txt(s.stayPay) ? `숙소비 ${txt(s.stayPay)}` : '', txt(s.meal) ? `중식 ${txt(s.meal)}` : '', txt(s.career) ? txt(s.career) : '']
        .filter(Boolean)
        .join(' · '),
      '',
    ],
    ['공고일', s.posted ? `${s.posted}${s.link ? '' : ''}` : '', ''],
  ]
    .filter(([, v]) => txt(v))
    .map(
      ([k, v]) => `        <div class="info-row"><span class="info-k">${esc(k)}</span><span class="info-v">${esc(v)}</span></div>`
    )
    .join('\n');

  const subLine = [s.roleText, s.type, s.districtFull].filter(Boolean).join(' · ');
  const badgeHtml = `${s.hot ? '<span class="bd bd-hot">HOT 현장</span>' : ''}<span class="bd bd-type">${esc(s.type || '아파트')}</span><span class="bd bd-region">${esc(s.districtFull)}</span>`;

  const body = `${headerHTML()}
<main class="sp-main">
  <nav class="sp-crumb" aria-label="위치">
    <ol>
      <li><a href="${esc(BASE)}/">분양라운지 홈</a></li>
      ${g ? `<li><a href="${esc(regionPath(g))}">${esc(g.name)} 분양 현장 구인</a></li>` : ''}
      <li aria-current="page">${esc(s.name)} ${esc(s.roleText)} 모집</li>
    </ol>
  </nav>

  <div class="sp-layout">
    <article class="sp-panel sp-job">
      ${s.img ? `<img class="sp-hero-img" src="/${esc(s.img)}" alt="${esc(s.name)} 예시 사진" decoding="async" />` : ''}
      <div class="badges" style="margin-top:12px">${badgeHtml}</div>
      <h1 class="d-title">${esc(s.name)} <br>${esc(s.roleText)} 모집</h1>
      <p class="d-sub">${esc(s.sub || subLine)}</p>

      <div class="info-box">
${infoRows}
      </div>

      <section class="points">
        <h2>현장 특징</h2>
        <ul>${points}</ul>
        <p class="org-line">${esc(s.org || '')}${s.posted ? ` · 공고 ${esc(s.posted)}` : ''}</p>
      </section>

${widgetHTML(s)}
    </article>

    <aside class="sp-side">
      <div class="sp-panel sp-cta-card">
        <h2>지원 · 문의</h2>
        <a class="sp-btn sp-btn-gold sp-btn-block" href="${esc(BASE)}/?site=${esc(s.id)}">분양라운지에서 지원하기</a>
        ${tel ? `<a class="sp-btn sp-btn-line sp-btn-block" href="${esc(tel)}">전화 문의${s.contactName ? ` · ${esc(s.contactName)}` : ''} ${esc(s.contactPhone)}</a>` : ''}
        <a class="sp-btn sp-btn-line sp-btn-block" href="https://osil.kr/" target="_blank" rel="noopener">오실(osil.kr) 실거래가</a>
        ${regionLink}
      </div>
      ${
        otherList
          ? `<div class="sp-panel">
        <h2>같은 지역 현장</h2>
        ${otherList}
        <a class="sp-textlink" href="${esc(BASE)}/">전체 ${SITES.length}곳 보기 →</a>
      </div>`
          : ''
      }
      <div class="sp-panel sp-mini-note">
        <p>실거래가는 오실(osil.kr)이 공개하는 국토교통부 실거래 신고 자료(${esc(NATIONAL.period)} 계약 · ${esc(NATIONAL.date)} 새벽 공개)를 기준으로 안내합니다. 신고 지연·정정으로 실제와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다.</p>
        <p>공고 조건과 수수료는 현장 사정에 따라 달라질 수 있으니 지원 전 담당자에게 확인하세요.</p>
      </div>
    </aside>
  </div>
${footerHTML()}
</main>
</body>
</html>
`;

  return `${headHTML({
    title,
    description,
    canonical,
    ogImage: imgAbs,
    ogImageAlt: `${s.name} — ${s.districtFull} ${s.type || '아파트'} ${s.roleText} 모집`,
    jsonLd,
  })}
<body>
${body}`;
}

/* ---------------- index.html 갱신 ---------------- */

function seoFallbackHTML() {
  const regionBlocks = regions
    .map((g) => {
      const items = g.sites
        .map((s) => {
          const summary = [...arr(s.condChips), s.meal && s.meal !== '미제공' && !arr(s.condChips).some((c) => c.indexOf('중식') >= 0) ? s.meal : '']
            .filter(Boolean)
            .join(' · ');
          return `        <li><a href="${esc(jobPath(s))}">${esc(s.name)}</a> — ${esc(s.districtFull)} · ${esc(s.type || '아파트')} · ${esc(s.roleText)} 모집${summary ? ` · ${esc(summary)}` : ''}</li>`;
        })
        .join('\n');
      return `      <h3><a href="${esc(regionPath(g))}">${esc(g.name)} 분양 현장 구인</a></h3>
      <ul>
${items}
      </ul>`;
    })
    .join('\n');

  const stats = [
    `최근 3일(${NATIONAL.period} 계약)`,
    `새 공개 ${NATIONAL.newCount}건`,
    `신고가 ${NATIONAL.newHigh}건`,
    NATIONAL.saleCount ? `매매·분양권 ${NATIONAL.saleCount}건` : '',
    NATIONAL.rentCount ? `전·월세 ${NATIONAL.rentCount}건` : '',
  ]
    .filter(Boolean)
    .join(' · ');

  return `<section class="seo-fallback" aria-label="분양라운지 소개">
      <h1>분양라운지 — 오실 실거래가로 확인하는 분양 현장 구인</h1>
      <p>분양라운지는 분양상담사(본부장·팀장·팀원)를 위한 <b>분양 현장 구인 보드</b>입니다. ${esc(regionCountText)}, 모두 ${SITES.length}개 현장의 모집 분야와 수수료·일비·숙소·중식 조건을 한 화면에서 비교하고, 현장이 속한 구의 <b>오실(osil.kr) 84㎡ 최고 실거래 비교 단지</b>(최근 12개월 매매 실거래 최고가 단지 1·2등 · 현장 분양가와 비교)와 최근 거래·고점대비를 나란히 확인한 뒤 바로 지원할 수 있습니다.</p>
      <p data-seo-updated="1" data-date="${esc(NATIONAL.date)}" data-period="${esc(NATIONAL.period)}" data-new-count="${esc(NATIONAL.newCount)}" data-new-high="${esc(NATIONAL.newHigh)}"${NATIONAL.saleCount ? ` data-sale-count="${esc(NATIONAL.saleCount)}"` : ''}${NATIONAL.rentCount ? ` data-rent-count="${esc(NATIONAL.rentCount)}"` : ''}><b>실거래 기준: ${esc(NATIONAL.date)} 새벽 공개</b> · ${esc(stats)} — <a href="https://osil.kr/" rel="noopener">오실(osil.kr)</a> 국토교통부 실거래 신고 자료.</p>
      <h2>주요 지역별 분양 현장 구인</h2>
${regionBlocks}
      <h2>오실(osil.kr) 실거래가 연동</h2>
      <p>각 현장 카드에는 오실이 공개하는 국토교통부 실거래 신고 자료를 바탕으로 해당 구 84㎡ 최근 12개월 최고 실거래 비교 단지(1등)와 현장 분양가를 비교하고, 해당 구 1·2등 단지의 최근 거래와 고점대비 비율을 함께 보여줍니다. 실거래가는 신고 지연·정정·해제로 실제 시세와 다를 수 있으며 투자 권유가 아닌 참고 자료입니다. 공고 조건과 수수료는 현장 사정에 따라 달라질 수 있으니 지원 전 담당자에게 확인하세요.</p>
      <p>실거래가 더 알아보기: <a href="https://osil.kr/" rel="noopener">오실 — 오늘의 실거래</a></p>
    </section>`;
}

function updateIndex(src) {
  let out = src;
  const re = /<section class="seo-fallback"[^>]*>[\s\S]*?<\/section>/;
  if (!re.test(out)) throw new Error('index.html에서 seo-fallback 섹션을 찾지 못했습니다.');
  out = out.replace(re, seoFallbackHTML());

  // 이용안내 문구의 실거래 기준일: "(12.16~12.18 계약, 12.19 새벽 공개)" → 현재 NATIONAL
  const staleDate = /\(\d{1,2}\.\d{1,2}~\d{1,2}\.\d{1,2} 계약, \d{1,2}\.\d{1,2} 새벽 공개\)/g;
  if (!staleDate.test(out)) {
    console.warn('[seo] index.html 이용안내의 실거래 기준일 문구를 찾지 못했습니다(이미 갱신됐거나 문구가 바뀜).');
  }
  out = out.replace(staleDate, `(${NATIONAL.period} 계약, ${NATIONAL.date} 새벽 공개)`);

  // JSON-LD ItemList(#sites) → 12개 현장 페이지 URL (블록 서식은 그대로 두고 목록만 교체해 diff를 최소화)
  out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, inner) => {
    if (!/"@type":\s*"ItemList"/.test(inner)) return whole;
    try {
      JSON.parse(inner);
    } catch {
      return whole;
    }
    let next = inner.replace(/"numberOfItems":\s*\d+/, `"numberOfItems": ${SITES.length}`);
    const key = next.indexOf('"itemListElement"');
    const start = next.indexOf('[', key);
    if (key < 0 || start < 0) return whole;
    let depth = 0;
    let inStr = false;
    let esc = false;
    let end = -1;
    for (let k = start; k < next.length; k++) {
      const c = next[k];
      if (inStr) {
        if (esc) esc = false;
        else if (c === '\\') esc = true;
        else if (c === '"') inStr = false;
      } else if (c === '"') inStr = true;
      else if (c === '[') depth++;
      else if (c === ']') {
        depth--;
        if (depth === 0) {
          end = k;
          break;
        }
      }
    }
    if (end < 0) return whole;
    const items = SITES.map((s, i) =>
      `        { "@type": "ListItem", "position": ${i + 1}, "name": ${JSON.stringify(`${s.name} (${s.districtFull})`)}, "url": ${JSON.stringify(`${BASE}${jobPath(s)}`)} }`
    ).join(',\n');
    next = next.slice(0, start) + `[\n${items}\n      ]` + next.slice(end + 1);
    // 결과가 유효한 JSON인지 확인
    JSON.parse(next);
    return `<script type="application/ld+json">${next}</script>`;
  });

  return out;
}

/* ---------------- sitemap.xml ---------------- */

function buildSitemap() {
  const urls = [
    { loc: `${BASE}/`, changefreq: 'daily', priority: '1.0' },
    ...regions.map((g) => ({ loc: `${BASE}${regionPath(g)}`, changefreq: 'daily', priority: '0.8' })),
    ...SITES.map((s) => ({ loc: `${BASE}${jobPath(s)}`, changefreq: 'daily', priority: '0.7' })),
  ];
  const body = urls
    .map(
      (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${esc(DATE)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

/* ---------------- 쓰기 / 검증 ---------------- */

const outputs = new Map();
outputs.set('index.html', updateIndex(indexSrc));
outputs.set('sitemap.xml', buildSitemap());
for (const g of regions) outputs.set(`region/${g.slug}.html`, buildRegionPage(g));
for (const s of SITES) outputs.set(`jobs/${s.id}.html`, buildJobPage(s));

const changed = [];
const wanted = new Set();
for (const [rel, content] of outputs) {
  wanted.add(rel);
  const abs = join(ROOT, rel);
  const prev = existsSync(abs) ? readFileSync(abs, 'utf8') : null;
  if (prev !== content) changed.push(prev === null ? `+ ${rel}` : `~ ${rel}`);
}

if (CHECK) {
  if (changed.length) {
    console.log(`[seo] 갱신 필요 (${changed.length}):\n  ${changed.join('\n  ')}`);
    process.exit(1);
  }
  console.log('[seo] 최신 상태입니다 — 변경 없음.');
  process.exit(0);
}

if (DRY) {
  console.log(`[seo] dry-run · date=${DATE} · NATIONAL ${NATIONAL.date} (${NATIONAL.period}) · 새 공개 ${NATIONAL.newCount} · 신고가 ${NATIONAL.newHigh}`);
  console.log(`[seo] 산출물 ${outputs.size}개 (index 1 · sitemap 1 · region ${regions.length} · jobs ${SITES.length})`);
  console.log(changed.length ? `[seo] 변경 예정 (${changed.length}):\n  ${changed.join('\n  ')}` : '[seo] 변경 없음.');
  process.exit(0);
}

for (const [rel, content] of outputs) {
  if (!changed.some((c) => c.slice(2) === rel)) continue;
  const abs = join(ROOT, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content, 'utf8');
}
console.log(`[seo] date=${DATE} · NATIONAL ${NATIONAL.date} (${NATIONAL.period}) · 새 공개 ${NATIONAL.newCount} · 신고가 ${NATIONAL.newHigh}`);
console.log(`[seo] 산출물 ${outputs.size}개 (index 1 · sitemap 1 · region ${regions.length} · jobs ${SITES.length}) — 변경 ${changed.length}개`);
if (changed.length) console.log(`  ${changed.join('\n  ')}`);
