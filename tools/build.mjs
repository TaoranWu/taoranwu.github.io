// Run "node tools/build.mjs" to regenerate the two static pages. No packages required.
import {writeFileSync} from 'node:fs';
import {papers} from './papers.mjs';
import {mark, icon, field, diagrams} from './graphics.mjs';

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
const names = s => esc(s).replace(/Taoran Wu|吴陶然/g,'<strong>$&</strong>');

function paper(p, featured = false) {
  const arxiv = p.arxiv && 'https://arxiv.org/abs/'+p.arxiv;
  const primary = p.url || (p.doi && 'https://doi.org/'+p.doi) || arxiv;
  const title = p.enTitle ? bi(p.title,p.enTitle) : esc(p.title);
  const people = p.enAuthors ? bi(names(p.authors),names(p.enAuthors)) : names(p.authors);
  const venue = p.enVenue ? bi(p.venue,p.enVenue) : esc(p.venue);
  const type = categories.find(([id])=>id===p.type);
  const links = [];
  if(arxiv && arxiv !== primary) links.push(ext(arxiv,'arXiv'));
  if(p.code) links.push(ext(p.code,bi('代码','Code')));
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
  ['可达性分析与安全控制', 'Reachability & Safe Control',
   '分析非线性系统能够到达哪些状态，设计让系统避开危险、到达目标的控制器。',
   'I study which states a nonlinear system can reach and design controllers that steer it to a goal while avoiding unsafe states.'],
  ['数据驱动的安全验证', 'Data-Driven Verification',
   '在模型或扰动分布未知时，用有限样本为系统安全性提供 PAC 概率保证。',
   'I derive PAC safety guarantees from finite samples when the dynamics or disturbance distribution is unknown.'],
  ['可信机器学习与安全强化学习', 'Trustworthy AI & Safe RL',
   '研究如何让智能体在安全约束下学习策略，以及如何验证和修复神经网络。',
   'I study how agents can learn under safety constraints and how to verify and repair neural networks.']
];
const awards = [
  [2025,'王希季奖学金','Wang Xiji Scholarship'],
  [2024,'国家奖学金','National Scholarship'],
  [2022,'北京航空航天大学优秀毕业生','Outstanding Graduate, Beihang University'],
  [2021,'第 31 届冯如杯一等奖（机械与控制类）','First Prize, 31st Feng Ru Cup (Mechanics and Control)']
];
const ifacURL = 'https://skoge.folk.ntnu.no/prost/proceedings/ifac2026_IFACWC26_preprints/IFAC26_ContentListMedia_2.html#:~:text=TuB09';
const forumURL = 'https://klss.ios.ac.cn/2025/07/4449.html';
const home = `
  <section class="hero">
    <div class="identity">
      <h1>${bi('吴陶然 <span class="other-name" lang="en">Taoran Wu</span>', 'Taoran Wu <span class="other-name" lang="zh-CN">吴陶然</span>')}</h1>
      <p class="affiliation">${bi('博士研究生 <i></i> 中国科学院软件研究所', 'PhD Student <i></i> Institute of Software, Chinese Academy of Sciences')}</p>
      <p class="intro">${bi(
        '我研究智能控制系统的<strong>形式化验证与安全控制</strong>。在系统模型未知、观测数据有限的情况下，我结合控制理论、统计学习和强化学习，估计系统保持安全的概率，并设计满足安全约束的控制策略。',
        'I work on <strong>formal verification and safe control</strong> of intelligent systems. I combine control theory, statistical learning and reinforcement learning to verify safety and design controllers from limited data when the system dynamics are unknown.'
      )}</p>
      <div class="links">
        <a href="mailto:wutr@ios.ac.cn">${icon('mail')}wutr@ios.ac.cn</a>
        ${scholar}
        ${ext('https://github.com/TaoranWu', icon('github')+'GitHub')}
      </div>
    </div>
    <div class="portrait">${field}
      <div class="photo"><img width="780" height="1098" src="assets/taoran-wu.webp" alt="吴陶然 · Taoran Wu" fetchpriority="high"></div>
    </div>
  </section>
  <section class="block research">
    ${heading('研究兴趣','Research Interests')}
    <div class="interests">
      ${interests.map(([cn,en,zhText,enText],i)=>`<div>${diagrams[i]}<h3>${bi(cn,en)}</h3><p>${bi(zhText,enText)}</p></div>`).join('\n      ')}
    </div>
  </section>
  <section class="block education">
    ${heading('教育经历','Education')}
    <div class="degree">
      <div class="cap">${icon('cap')}</div>
      <div><h3>${bi('中国科学院软件研究所','Institute of Software, Chinese Academy of Sciences')}</h3>
      <p>${bi('软件工程 · 博士研究生','PhD in Software Engineering')}</p></div>
      <span class="dates">${bi('2022.09 — 至今','Sep 2022 — Present')}</span>
    </div>
    <div class="degree">
      <div class="cap">${icon('cap')}</div>
      <div><h3>${bi('北京航空航天大学','Beihang University')}</h3>
      <p>${bi('计算机科学与技术 · 本科','Bachelor’s in Computer Science and Technology')}</p></div>
      <span class="dates">${bi('2018.09 — 2022.06','Sep 2018 — Jun 2022')}</span>
    </div>
  </section>
  <section class="block featured">
    ${heading('精选论文','Selected Publications', `<a href="publications.html">${bi('全部论文','All publications')} ${icon('arrow')}</a>`)}
    ${papers.filter(p=>p.featured).map(p=>paper(p,true)).join('\n    ')}
  </section>
  <div class="block milestones">
    <section class="honors">
      ${heading('荣誉与奖励','Honors & Awards')}
      <ul>${awards.map(([date,cn,en])=>`<li><time>${date}</time><div>${bi(cn,en)}</div></li>`).join('')}</ul>
    </section>
    <div class="activity">
      <section>
        ${heading('学术服务','Academic Service')}
        <p>${ext(ifacURL,bi('IFAC 世界大会 · 分会主席','IFAC World Congress · Session Chair')+' '+icon('external'))}</p>
        <p class="muted">Statistical Inference · ${bi('韩国釜山，2026','Busan, South Korea, 2026')}</p>
      </section>
      <section>
        ${heading('学术汇报','Talks')}
        <p>${ext(forumURL,bi('基于集合边界分析的可达性计算','Reachability Computation via Set-Boundary Analysis')+' '+icon('external'))}</p>
        <p class="muted">${bi('中国科学院软件研究所「知行融创」论坛 · 2025.06.25','Zhixing Rongchuang Forum, ISCAS · Jun 25, 2025')}</p>
      </section>
    </div>
  </div>`;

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
  const title = isHome ? '吴陶然 · Taoran Wu' : '论文发表 · Taoran Wu';
  const file = isHome ? '' : 'publications.html';
  const url = 'https://taoranwu.github.io/'+file;
  const current = ' aria-current="page"';
  return `<!doctype html>
<html lang="zh-CN" data-page="${isHome?'home':'publications'}">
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
  <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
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
      if (lang === 'en') root.lang = lang;
      root.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      if (theme) root.dataset.manual = 'true';
    })();
  </script>
  <link rel="stylesheet" href="assets/style.css">
  <script src="assets/site.js" defer></script>
</head>
<body id="top">
  <a class="skip" href="#main">${bi('跳至正文','Skip to content')}</a>
  <header>
    <div class="wrap bar">
      <a class="brand" href="index.html" aria-label="Taoran Wu">${mark}<span>Taoran Wu</span></a>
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
write('assets/mark.svg',mark.replace('currentColor','#278674'));
