// Run "node tools/build.mjs" to regenerate the two static pages. No packages required.
import {writeFileSync} from 'node:fs';
import {papers} from './papers.mjs';
import {icon, field, diagrams} from './graphics.mjs';

const write = (file, text) => writeFileSync(new URL('../'+file, import.meta.url), text+'\n');
const esc = s => s.replaceAll('&', '&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const bi = (cn, en) => `<span lang="zh-CN" class="zh">${cn}</span><span lang="en" class="en">${en}</span>`;
const ext = (url, text, css='') => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${css}">${text}</a>`;
const scholar = ext('https://scholar.google.com/citations?user=IxOQoFMAAAAJ', icon('scholar')+'Google Scholar', 'scholar');
const heading = (cn,en,tail='') => `<div class="section-head"><h2>${bi(cn,en)}</h2>${tail}</div>`;
const categories = [
  ['all','全部','All'], ['journal','期刊','Journals'], ['conference','会议','Conferences'],
  ['chapter','书籍章节','Chapters'], ['preprint','预印本','Preprints']
];
const paperLink = p => p.url || (p.doi ? 'https://doi.org/'+p.doi : 'https://arxiv.org/abs/'+p.arxiv);
function names(s, coFirst = false) {
  return s.split(', ').map((name,i) => {
    const author = /^(Taoran Wu|吴陶然)$/.test(name) ? `<strong>${name}</strong>` : esc(name);
    return author + (coFirst && i < 2 ? '<sup>*</sup>' : '');
  }).join(', ');
}

function paper(p, featured = false) {
  const arxiv = p.arxiv && 'https://arxiv.org/abs/'+p.arxiv;
  const primary = paperLink(p);
  const title = p.enTitle ? bi(p.title,p.enTitle) : esc(p.title);
  const people = p.enAuthors ? bi(names(p.authors,p.coFirst),names(p.enAuthors,p.coFirst)) : names(p.authors,p.coFirst);
  const venue = p.enVenue ? bi(p.venue,p.enVenue) : esc(p.venue);
  const type = categories.find(([id])=>id===p.type);
  const links = [];
  if(arxiv && (arxiv !== primary || p.accepted)) links.push(ext(arxiv,'arXiv'));
  if(p.docs) links.push(ext(p.docs,bi('工具文档','Docs')));
  if(p.accepted) links.push(bi('已录用','Accepted'));
  return `<article class="paper" data-type="${p.type}">
    <div class="venue"><span>${p.label}</span>${featured?p.year:bi(type[1],type[2].slice(0,-1))}</div>
    <div class="reference">
      <h3${p.enTitle?'':' lang="en"'}>${ext(primary, title+' '+icon('external'))}</h3>
      <p class="byline">${people}</p>
      <p class="details">${venue}${p.type==='preprint'&&p.arxiv?' '+p.arxiv:''}${links.map(link=>' · '+link).join('')}</p>
    </div>
  </article>`;
}

const interests = [
  ['形式化验证与控制', 'Formal Verification & Control',
   '通过可达性分析等形式化方法，验证动态系统的安全性并设计安全控制器。',
   'Using reachability analysis and other formal methods to verify safety and synthesize controllers.'],
  ['数据驱动的验证与控制', 'Data-Driven Verification & Control',
   '在系统动力学存在不确定性时，利用观测数据验证安全性并设计控制器。',
   'Verifying safety and designing controllers from data when system dynamics are uncertain.'],
  ['可信机器学习与安全强化学习', 'Trustworthy AI & Safe RL',
   '研究机器学习模型的可靠性和智能体在不确定环境中的安全决策。',
   'Building learning systems that make safe, reliable decisions under uncertainty.']
];
const awards = [
  [2025,'王希季奖学金','Wang Xiji Scholarship'],
  [2024,'国家奖学金','National Scholarship'],
  [null,'博士生一等学业奖学金','First-Class Academic Scholarship for Doctoral Students'],
  [2022,'北京航空航天大学优秀毕业生','Outstanding Graduate, Beihang University']
];
const advisor = 'https://lcs.ios.ac.cn/~xuebai/';
const pybdr = 'https://asag-iscas.github.io/docs.pybdr/';
const equalNote = `<p class="equal-note"><sup>*</sup> ${bi('共同第一作者','These authors contributed equally and share first authorship.')}</p>`;

function newsEntry(date, label, titleOverride) {
  const p = papers.find(item => item.label === label);
  const venue = `<strong>${label} ${p.year}</strong>`;
  const title = ext(paperLink(p), esc(titleOverride || p.title));
  const suffix = label === 'ICML' ? 'was accepted as a regular paper at' : 'was accepted by';
  const [y,m] = date.split('.');
  return `<li><time datetime="${y}-${m.padStart(2,'0')}">${date}</time><div>${bi(
    `我们的论文《${title}》被 ${venue} ${label==='ICML'?'作为常规论文':''}录用！`,
    `Our paper ‘${title}’ ${suffix} ${venue}!`
  )}</div></li>`;
}

const home = `
  <section class="hero">
    <div class="identity">
      <h1>${bi('吴陶然 <span class="other-name" lang="en">Taoran Wu</span>', 'Taoran Wu <span class="other-name" lang="zh-CN">吴陶然</span>')}</h1>
      <p class="intro">${bi(
        '你好，我是吴陶然，来自美丽而悠闲的云南大理。',
        'Hi, I’m Taoran Wu (pronounced roughly <span class="pronunciation">“taow-rahn woo”</span>). I’m from Dali, a beautiful, laid-back city in Yunnan, China.'
      )}</p>
      <p class="intro">${bi(
        `我于 2022 年在北京航空航天大学获得计算机科学与技术专业学士学位，同年进入中国科学院软件研究所攻读软件工程博士学位，师从${ext(advisor,'薛白教授')}。`,
        `I earned my bachelor’s degree in Computer Science and Technology at Beihang University in 2022. I’m now pursuing a PhD in Software Engineering at the Institute of Software, Chinese Academy of Sciences, advised by ${ext(advisor,'Prof. Bai Xue')}.`
      )}</p>
      <div class="links">
        <a href="mailto:wutr@ios.ac.cn">${icon('mail')}wutr@ios.ac.cn</a>
        ${scholar}
      </div>
    </div>
    <div class="portrait">${field}
      <div class="photo"><img width="780" height="1098" src="assets/taoran-wu.webp" alt="Taoran Wu · 吴陶然" fetchpriority="high"></div>
    </div>
  </section>
  <section class="block research">
    ${heading('研究兴趣','Research Interests')}
    <div class="interests">
      ${interests.map(([cn,en,zhText,enText],i)=>`<div>${diagrams[i]}<h3>${bi(cn,en)}</h3><p>${bi(zhText,enText)}</p></div>`).join('\n      ')}
    </div>
    <p class="welcome">${bi(
      '我很期待与不同领域的朋友交流想法、探索各种形式的合作。欢迎随时<a href="mailto:wutr@ios.ac.cn">联系我</a>！',
      'I’m always happy to exchange ideas and explore collaborations with people in any field. <a href="mailto:wutr@ios.ac.cn">Feel free to contact me!</a>'
    )}</p>
  </section>
  <section class="block news">
    ${heading('最新动态','News')}
    <ul>
      ${newsEntry('2026.12','ICLR')}
      ${newsEntry('2026.9','IEEE TAC','Controlled Reach-avoid Set Computation for Discrete-time Polynomial Systems via Convex Optimization')}
      ${newsEntry('2026.5','ICML')}
    </ul>
  </section>
  <section class="block featured">
    ${heading('精选论文','Selected Publications', `<a href="publications.html">${bi('全部论文','All publications')} ${icon('arrow')}</a>`)}
    ${papers.filter(p=>p.featured).map(p=>paper(p,true)).join('\n    ')}
  </section>
  <section class="block tools">
    ${heading('开源工具','Open-Source Tools')}
    <div class="tool">
      <figure>
        ${ext(pybdr+'docs/overview', '<img width="800" height="800" loading="lazy" src="assets/pybdr-lotka-volterra.png" alt="PyBDR · Lotka–Volterra">')}
        <figcaption>${bi('Lotka–Volterra 模型','Lotka–Volterra model')}</figcaption>
      </figure>
      <div>
        <h3>${ext(pybdr,bi('PyBDR · 基于集合边界分析的 Python 可达性工具包','PyBDR · Boundary-Based Reachability Analysis in Python')+' '+icon('external'))}</h3>
        <p>${bi(
          '我们开发的 PyBDR 可以计算并可视化非线性系统的可达集。通过跟踪初始集合边界的演化，它能减小长时间计算中累积的近似误差。',
          'We developed PyBDR to compute and visualize the states a nonlinear system can reach. By tracking how the boundary of the initial set evolves, PyBDR can reduce the approximation errors that accumulate over time.'
        )}</p>
      </div>
    </div>
  </section>
  <div class="block milestones">
    <section class="honors">
      ${heading('荣誉与奖励','Honors & Awards')}
      <ul>${awards.map(([date,cn,en])=>`<li><div>${bi(cn,en)}</div>${date?`<time>${date}</time>`:''}</li>`).join('')}</ul>
    </section>
    <section class="activity">
      ${heading('学术服务','Academic Service')}
      <h3>${bi('分会主席','Session Chair')}</h3>
      <p>${bi('2026 年 IFAC 世界大会，统计推断分会，韩国釜山','Statistical Inference, IFAC World Congress 2026, Busan, South Korea')}</p>
      <h3>${bi('审稿人','Reviewer')}</h3>
      <p>${bi('ICLR、IEEE L-CSS、IEEE CDC、ACC 等会议和期刊','ICLR, IEEE Control Systems Letters (L-CSS), IEEE CDC, ACC and other venues')}</p>
    </section>
  </div>
  <details id="visitors">
    <summary>${icon('language')}${bi('访客地图','Visitor Map')}<small>${bi('近 30 天','Last 30 days')}</small></summary>
    <div class="map-body">
      <div class="world">
        <canvas width="360" height="360" tabindex="0" role="img" data-cn="三维访客地图，拖动或使用方向键旋转" data-en="Visitor globe. Drag or use arrow keys to rotate." aria-describedby="visitor-total"></canvas>
        <button type="button" class="spin" hidden>
          <span class="pause">${bi('暂停旋转','Pause rotation')}</span>
          <span class="play">${bi('开始旋转','Start rotation')}</span>
        </button>
      </div>
      <div class="map-stats">
        <h3 id="visitor-total" role="status">${bi('正在加载访客统计…','Loading visitor counts…')}</h3>
        <ol class="places"></ol>
        <p>${bi('每小时汇总一次首页访问，按 IP 估算所在国家或地区。','Homepage views are aggregated hourly by country or region, estimated from IP addresses.')}</p>
        <p>${bi('公开统计','Public statistics')} · ${ext('https://librecounter.org/taoranwu.github.io/show','LibreCounter '+icon('external'))}</p>
      </div>
    </div>
  </details>
  <noscript><img src="https://librecounter.org/counter.svg" alt="" referrerpolicy="origin" width="1" height="1"></noscript>`;

const years = [...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a);
const publications = `
  <div class="pub-top">
    <h1>${bi('论文发表','Publications')}</h1>
    ${scholar}
  </div>
  <div class="controls">
    <div class="filters" role="group" data-cn="论文类别" data-en="Publication type">
      ${categories.map(([key,zh,en])=>`<button type="button" data-filter="${key}" aria-pressed="${key==='all'}">${bi(zh,en)}</button>`).join('\n      ')}
    </div>
    <label class="search">${icon('search')}<input type="search" id="search" autocomplete="off" data-cn="搜索论文、作者或年份" data-en="Search papers, authors or years"></label>
  </div>
  ${equalNote}
  <div id="results" class="visually-hidden" role="status"></div>
  <div class="bibliography">
    ${years.map(year=>`<section class="year" data-year="${year}">
      <h2>${year}</h2>
      <div>${papers.filter(p=>p.year===year).map(p=>paper(p)).join('\n      ')}</div>
    </section>`).join('\n    ')}
  </div>
  <div id="empty" hidden><p>${bi('没有找到匹配的论文。','No publications found.')}</p>
    <button type="button" id="reset">${bi('清除筛选','Clear filters')}</button>
  </div>`;
function layout(isHome) {
  const title = isHome ? 'Taoran Wu · 吴陶然' : 'Publications · Taoran Wu';
  const file = isHome ? '' : 'publications.html';
  const url = 'https://taoranwu.github.io/'+file;
  const current = ' aria-current="page"';
  return `<!doctype html>
<html lang="en" data-page="${isHome?'home':'publications'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${isHome?'吴陶然，博士研究生，中国科学院软件研究所。Taoran Wu, Institute of Software, Chinese Academy of Sciences. Formal verification, safe control and reinforcement learning.':'吴陶然的学术论文与预印本。Publications by Taoran Wu on reachability analysis, safety verification and safe learning.'}">
  <meta property="og:title" content="${title}">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://taoranwu.github.io/assets/taoran-wu.webp">
  <link rel="canonical" href="${url}">
  <script>
    (() => {
      const root = document.documentElement;
      const query = new URLSearchParams(location.search);
      let lang, theme;
      try {
        lang = localStorage.getItem('lang');
        theme = localStorage.getItem('theme');
      } catch {}
      if (['en','zh-CN'].includes(query.get('lang'))) lang = query.get('lang');
      if (['light','dark'].includes(query.get('theme'))) theme = query.get('theme');
      if (lang === 'zh-CN') root.lang = lang;
      root.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      if (theme) root.dataset.manual = 'true';
    })();
  </script>
  <link rel="stylesheet" href="assets/style.css?v=4">
  <script src="assets/site.js?v=2" defer></script>${isHome?'\n  <script defer src="assets/visitors.js?v=1"></script>\n  <noscript><style>#visitors {display:none}</style></noscript>':''}
</head>
<body id="top">
  <a class="skip" href="#main">${bi('跳至正文','Skip to content')}</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="index.html">Taoran Wu</a>
      <nav>
        <a href="index.html"${isHome?current:''}>${bi('首页','Home')}</a>
        <a href="publications.html"${!isHome?current:''}>${bi('论文发表','Publications')}</a>
      </nav>
      <div class="prefs">
        <button type="button" id="language" data-cn="Switch to English" data-en="切换至中文">${icon('language')}${bi('<span lang="en">English</span>','<span lang="zh-CN">中文</span>')}</button>
        <button type="button" id="theme">${icon('moon')}${icon('sun')}</button>
      </div>
    </div>
  </header>
  <main id="main" class="wrap">${isHome?home:publications}
  </main>
  <footer class="wrap">
    <span>© 2026 Taoran Wu</span>
    <a href="#top">${bi('返回顶部','Back to top')}${icon('up')}</a>
  </footer>
</body>
</html>`;
}
write('index.html',layout(true));
write('publications.html',layout(false));
