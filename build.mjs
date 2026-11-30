// SOWA税理士法人 静的サイト ビルド
// 使い方: node build.mjs  →  src/pages/*.html をレイアウトで包み、ルートに *.html を出力
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { project, W as MAP_W, H as MAP_H } from './tools/geo.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const pagesDir = join(root, 'src', 'pages');
const L = 'https://gooddrive.tkcnf.com/library/58d2163b2ce1872e01f9c7ef/';
const ORIGIN = 'https://gooddrive.tkcnf.com';
const SITE = 'SOWA税理士法人　広島市中区';

const NAV = [
  { href: 'index.html', label: 'ホーム', en: 'Home', key: 'index' },
  {
    href: 'service.html', label: '事業・サービス', en: 'Service', key: 'service', sub: [
      ['tax.html', '税務・会計・相続'],
      ['specialized.html', '専門法人支援'],
      ['management-dx.html', '経営・AI・DX'],
      ['overseas.html', '海外進出支援'],
    ]
  },
  { href: 'network.html', label: 'SOWAネットワーク', en: 'Network', key: 'network' },
  { href: 'team.html', label: '専門家チーム', en: 'Team', key: 'team' },
  { href: 'info.html', label: 'お役立ち情報', en: 'Information', key: 'info' },
  { href: 'about.html', label: '法人案内', en: 'Office', key: 'about', sub: [['about-us.html', '私たちについて'], ['features.html', '選ばれる理由'], ['recruit.html', '採用情報']] },
  { href: 'contact.html', label: 'お問い合わせ', en: 'Contact', key: 'contact' },
];
// フッターに並べる詳細ページ（旧ページも残してここからたどれるようにする）
const MORE = [
  ['inheritance.html', '相続税・資産税について'], ['flow.html', '顧問契約の流れ'], ['online.html', 'オンライン相談'],
  ['religious-corporation.html', '宗教法人の方へ'], ['risk-management.html', '企業防衛・リスクマネジメント'],
  ['ai-dx-accounting.html', '会計事務所向け AI・DX支援'], ['ai-dx-business.html', '一般企業向け AI・DX支援'],
  ['business-information.html', '事業案内（関連事業）'], ['others.html', '金融機関・支援機関の皆さまへ'], ['illaudit.html', 'アイル監査法人'],
];

const telIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';

const header = cur => `
<div class="progress" aria-hidden="true"></div>
<header class="header${cur === 'index' ? '' : ''}">
  <div class="header__inner">
    <a class="header__logo" href="index.html" aria-label="SOWA税理士法人 ホーム"><img src="${L}6552c7919c32e47f0c650906.png" alt="SOWA税理士法人" width="470" height="64"></a>
    <nav aria-label="グローバルナビゲーション">
      <ul class="gnav">
        ${NAV.map(n => `<li${n.sub ? ' class="has-sub"' : ''}><a href="${n.href}"${n.key === 'contact' ? ' class="gnav__contact"' : ''}${n.key === cur ? ' aria-current="page"' : ''}>${n.label}</a>${n.sub ? `<div class="subnav">${n.sub.map(s => `<a href="${s[0]}">${s[1]}</a>`).join('')}</div>` : ''}</li>`).join('\n        ')}
      </ul>
    </nav>
    <a class="header__tel" href="tel:0825540891"><small>八丁堀オフィス</small><b>082-554-0891</b></a>
    <button class="burger" aria-label="メニュー" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</header>
<div class="drawer" aria-label="メニュー">
  <ul>
    ${NAV.map(n => `<li><a href="${n.href}">${n.label}<small>${n.en}</small></a></li>${n.sub && n.key === 'service' ? `<li><ul class="drawer__sub">${n.sub.map(s => `<li><a href="${s[0]}">${s[1]}</a></li>`).join('')}</ul></li>` : ''}`).join('\n    ')}
  </ul>
  <div class="drawer__tel"><small>八丁堀オフィス</small><a href="tel:0825540891">082-554-0891</a></div>
  <div class="drawer__tel"><small>尾道オフィス</small><a href="tel:09020060455">090-2006-0455</a></div>
</div>`;

const cta = `
<section class="cta" id="contact-cta">
  <div class="cta__glow" aria-hidden="true"></div>
  <div class="container cta__inner">
    <div data-reveal>
      <p class="cta__en">Contact</p>
      <h2>こんなことできないかな？<br>そのモヤモヤをまずお聞かせください。</h2>
      <p>初回のご面談は無料です、まずはお気軽にご相談ください。</p>
      <div class="btn-row" style="margin-top:24px"><a class="btn btn--light btn--jp" href="online.html">オンライン相談<span class="arrow"></span></a></div>
    </div>
    <div class="cta__tels" data-reveal style="--d:.15s">
      <a class="cta__tel" href="tel:0825540891">${telIcon}<span><small>八丁堀オフィス</small><b>082-554-0891</b></span></a>
      <a class="cta__tel" href="tel:09020060455">${telIcon}<span><small>尾道オフィス</small><b>090-2006-0455</b></span></a>
    </div>
  </div>
</section>`;

const footer = `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="footer__logo" href="index.html"><img src="${L}6552c7919c32e47f0c650906.png" alt="SOWA税理士法人" width="470" height="64" loading="lazy"></a>
        <p class="small">事務所名には「和」を「創造」するという願いを込めています。</p>
      </div>
      <div>
        <h4>Offices</h4>
        <address><b>八丁堀オフィス</b>〒730-0013<br>広島県広島市中区八丁堀2番31号<br>広島鴻池ビル901号<br><a href="tel:0825540891">082-554-0891</a><br>FAX 082-554-0890</address>
        <address style="margin-top:22px"><b>尾道オフィス</b>〒722-0034<br>広島県尾道市十四日元町7-11<br>レイクス尾道ビルⅡ403号<br><a href="tel:09020060455">090-2006-0455</a><br>FAX 0848-24-8838</address>
      </div>
      <nav aria-label="サイトマップ">
        <h4>Menu</h4>
        <ul>${NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}${NAV[5].sub.map(s => `<li><a href="${s[0]}">${s[1]}</a></li>`).join('')}</ul>
      </nav>
      <nav aria-label="サービス">
        <h4>Service</h4>
        <ul>${NAV[1].sub.map(s => `<li><a href="${s[0]}">${s[1]}</a></li>`).join('')}${MORE.map(s => `<li><a href="${s[0]}">${s[1]}</a></li>`).join('')}</ul>
      </nav>
    </div>
    <div class="footer__big" aria-hidden="true">SOWA</div>
    <div class="footer__bottom">
      <ul>
        <li><a href="${ORIGIN}/tkc-privacy" target="_blank" rel="noopener">▶ プライバシーポリシー</a></li>
        <li><a href="https://www.tkc.jp/tkcnf/" target="_blank" rel="noopener">TKC全国会</a></li>
      </ul>
      <small>Copyright (c) 2026 SOWA税理士法人 All Rights Reserved.</small>
    </div>
  </div>
</footer>
<button class="totop" aria-label="ページトップへ"><svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26"/></svg><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M7 13V1M1 7l6-6 6 6"/></svg></button>
<div class="curtain" aria-hidden="true"></div>`;

const loader = `
<div class="loader" aria-hidden="true"><div class="loader__inner">
  <div class="loader__mark"><span>S</span><span>O</span><span>W</span><span>A</span></div>
  <div class="loader__sub">税理士法人</div>
  <div class="loader__bar"><i></i></div>
</div></div>`;

const phero = m => `
<section class="phero">
  ${m.hero ? `<div class="phero__bg"><img src="${m.hero}" alt="" data-parallax="0.2"></div>` : ''}
  <svg class="phero__lines" viewBox="0 0 1440 500" preserveAspectRatio="none" aria-hidden="true">
    <path class="line-draw" style="--len:1800" d="M-20 420 C 300 300, 600 520, 900 360 S 1300 180, 1460 260" fill="none" stroke="rgba(212,180,122,.35)" stroke-width="1"/>
    <path class="line-draw" style="--len:1800;transition-delay:.3s" d="M-20 470 C 360 360, 700 560, 1000 400 S 1340 240, 1460 320" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
  </svg>
  <div class="container phero__inner">
    <div class="phero__en split" data-step="0.04">${m.en}</div>
    <h1 class="phero__title" data-reveal style="--d:.4s">${m.title}</h1>
    <nav class="crumb" aria-label="パンくず" data-reveal style="--d:.6s"><a href="index.html">ホーム</a>${(m.crumbs || []).map(c => `<span><a href="${c[1]}">${c[0]}</a></span>`).join('')}<span>${m.title}</span></nav>
  </div>
</section>`;

// 広島 → バンガロール／シンガポールの連携ルート図（世界地図のアジア部分。陸地データは tools/make-map.mjs で作成）
const LAND = readFileSync(join(root, 'src', 'asia-land.txt'), 'utf8');
const route = (mode, light) => {
  const P = { hiroshima: project(132.46, 34.39), india: project(77.59, 12.97), sg: project(103.82, 1.35), my: project(101.69, 3.14) };
  const showIn = mode !== 'sg', showSg = mode !== 'india';
  const arcIn = `M${P.hiroshima} Q 300 40 ${P.india}`;
  const arcSg = `M${P.hiroshima} Q 440 290 ${P.sg}`;
  let grid = '';
  for (let lon = 70; lon <= 150; lon += 10) { const [x] = project(lon, 0); grid += `M${x},0V${MAP_H}`; }
  for (let lat = -10; lat <= 40; lat += 10) { const [, y] = project(100, lat); grid += `M0,${y}H${MAP_W}`; }
  const pin = (p, cls = '') => `<circle class="pin-ring" cx="${p[0]}" cy="${p[1]}" r="9"/><circle class="pin-ring d2" cx="${p[0]}" cy="${p[1]}" r="9"/><circle class="pin ${cls}" cx="${p[0]}" cy="${p[1]}" r="5"/>`;
  const id = 'mapclip' + (++routeCount);
  return `<div class="route${light ? ' route--light' : ''}" data-io><svg viewBox="0 0 ${MAP_W} ${MAP_H}" role="img" aria-label="アジアの地図：広島のSOWA税理士法人と、インド・バンガロール、シンガポールを結ぶ連携ルート">
  <defs><clipPath id="${id}"><rect width="${MAP_W}" height="${MAP_H}" rx="4"/></clipPath></defs>
  <g clip-path="url(#${id})"><rect class="sea" width="${MAP_W}" height="${MAP_H}"/><path class="graticule" d="${grid}"/><path class="land" d="${LAND}"/></g>
  <g class="${showIn ? '' : 'dim'}"><path class="arc-draw" d="${arcIn}"/><path class="flow" d="${arcIn}"/>${pin(P.india)}
    <text x="${P.india[0] + 14}" y="${P.india[1] + 6}">バンガロール</text><text class="en" x="${P.india[0] + 14}" y="${P.india[1] + 25}">Bengaluru, India</text></g>
  <g class="${showSg ? '' : 'dim'}"><path class="arc-draw d2" d="${arcSg}"/><path class="flow" d="${arcSg}"/>${pin(P.sg)}<circle class="pin" cx="${P.my[0]}" cy="${P.my[1]}" r="3" opacity=".7"/>
    <text x="${P.sg[0] + 14}" y="${P.sg[1] + 8}">シンガポール</text><text class="en" x="${P.sg[0] + 14}" y="${P.sg[1] + 27}">Singapore / ASEAN</text></g>
  ${pin(P.hiroshima, 'pin--home')}
  <text x="${P.hiroshima[0] - 14}" y="${P.hiroshima[1] - 16}" text-anchor="end">広島</text><text class="en" x="${P.hiroshima[0] - 14}" y="${P.hiroshima[1] + 4}" text-anchor="end">SOWA, Hiroshima</text>
</svg></div>`;
};
let routeCount = 0;

const files = readdirSync(pagesDir).filter(f => f.endsWith('.html'));
const drafts = [];
for (const f of files) {
  let src = readFileSync(join(pagesDir, f), 'utf8');
  const m = src.match(/^<!--(\{[\s\S]*?\})-->/);
  if (!m) throw new Error('front matter missing: ' + f);
  const meta = JSON.parse(m[1]);
  let body = src.slice(m[0].length).replaceAll('{{L}}', L).replaceAll('{{ORIGIN}}', ORIGIN)
    .replace(/\{\{ROUTE(_LIGHT)?:(\w+)\}\}/g, (_, light, mode) => route(mode, !!light));
  if (meta.hero) meta.hero = meta.hero.replaceAll('{{L}}', L);
  const key = f.replace('.html', '');
  const title = key === 'index' ? SITE : (meta.docTitle || `${meta.title} | ${SITE}`);
  const draftBar = meta.draft ? `<div class="draft-bar" role="note"><b>非公開ドラフト</b>${meta.draft}</div>` : '';
  const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${meta.desc || 'SOWA税理士法人（広島市中区八丁堀・尾道）。税務顧問、相続・事業承継、コンサルティング、公益法人支援などワンストップでサポートします。'}">
<meta name="theme-color" content="#0c2240">${meta.draft ? '\n<meta name="robots" content="noindex, nofollow">' : ''}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/overseas.css">
<link rel="stylesheet" href="assets/v2.css">
<link rel="stylesheet" href="assets/mono.css">
</head>
<body class="page-${key}${meta.draft ? ' has-draft' : ''}">
${meta.home ? loader : ''}
${draftBar}
${header(meta.current || key)}
<main>
${meta.home || meta.customHero ? '' : phero(meta)}
${body.trim()}
</main>
${meta.noCta ? '' : cta}
${footer}
<script src="assets/main.js" defer></script>
</body>
</html>
`;
  if (meta.draft) drafts.push(f);
  writeFileSync(join(root, f), html);
  console.log('built', f);
}

// 承認前のドラフトは GitHub（公開の閲覧用URL）に載せない：.gitignore の自動管理ブロックに書き出す
const GI = join(root, '.gitignore');
const BEGIN = '# >>> drafts (build.mjs が自動更新)', END = '# <<< drafts';
let gi = existsSync(GI) ? readFileSync(GI, 'utf8') : '';
const ia = gi.indexOf(BEGIN), ib = gi.indexOf(END);
if (ia >= 0 && ib > ia) gi = gi.slice(0, ia) + gi.slice(ib + END.length);
gi = gi.trimEnd();
const NL = String.fromCharCode(10);
gi = (gi ? gi + NL + NL : '') + [BEGIN, ...drafts.flatMap(f => ['/' + f, '/src/pages/' + f]), END].join(NL) + NL;
writeFileSync(GI, gi);
console.log('drafts (非公開):', drafts.join(', ') || 'なし');
