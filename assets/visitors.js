'use strict';
(() => {
  // Count each homepage view, even when the globe is never opened. Send a
  // constant canonical URL without search parameters, referrer or cookies.
  function countView() {
    if (location.origin !== 'https://taoranwu.github.io' || !['/', '/index.html'].includes(location.pathname)) return;
    fetch('https://librecounter.org/count?url=https%3A%2F%2Ftaoranwu.github.io%2F', {
      mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true
    }).catch(() => {});
  }
  countView();
  addEventListener('pageshow', e => { if (e.persisted) countView(); });

  const panel = document.getElementById('visitors');
  const canvas = panel.querySelector('canvas');
  const spin = panel.querySelector('.spin');
  const total = panel.querySelector('#visitor-total');
  const list = panel.querySelector('.places');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let globe, stats, lastRead = 0, pending = false, loadingMap = false;

  function describe() {
    const cn = document.documentElement.lang === 'zh-CN';
    list.replaceChildren();
    if (!stats) {
      total.textContent = pending
        ? (cn ? '正在加载访客统计…' : 'Loading visitor counts…')
        : (cn ? '暂时无法获取访客统计' : 'Visitor counts are temporarily unavailable');
      return;
    }
    const n = stats.total.toLocaleString(document.documentElement.lang);
    total.textContent = stats.total === 0
      ? (cn ? '暂无访问记录' : 'No visits recorded yet')
      : (cn ? `首页访问 ${n} 次` : `${n} homepage view${stats.total === 1 ? '' : 's'}`);
    const names = typeof Intl.DisplayNames === 'function'
      ? new Intl.DisplayNames([cn ? 'zh-CN' : 'en'], {type: 'region'}) : null;
    for (const [code, count] of stats.regions) {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = names?.of(code) || code;
      const value = document.createElement('span');
      value.textContent = count.toLocaleString(document.documentElement.lang);
      button.append(value);
      button.dataset.code = code;
      button.disabled = !globe?.has(code);
      if (globe?.selected() === code) button.setAttribute('aria-current','true');
      button.addEventListener('click', () => globe.center(code));
      li.append(button);
      list.append(li);
    }
    if (stats.unknown > 0) {
      const li = document.createElement('li');
      li.textContent = (cn ? '地区未知 · ' : 'Unknown region · ') + stats.unknown.toLocaleString();
      list.append(li);
    }
  }

  async function readCounts() {
    if (pending || Date.now() - lastRead < 300000) return;
    pending = true;
    if (!stats) describe();
    for (const url of [
      'https://raw.githubusercontent.com/TaoranWu/taoranwu.github.io/visitor-data/visitors.json',
      'https://cdn.jsdelivr.net/gh/TaoranWu/taoranwu.github.io@visitor-data/visitors.json'
    ]) {
      try {
        const response = await fetch(url, {
          credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(8000)
        });
        if (!response.ok) continue;
        const data = await response.json();
        if (!Number.isSafeInteger(data.total) || data.total < 0 || !data.countries ||
            !(Date.now() - Date.parse(data.date) < 48*3600000)) continue;
        const regions = Object.entries(data.countries)
          .filter(([k,n]) => /^[A-Z]{2}$/.test(k) && Number.isSafeInteger(n) && n > 0)
          .sort((a,b) => b[1] - a[1]);
        stats = {total: data.total, regions, unknown: data.total - regions.reduce((sum,r)=>sum+r[1],0)};
        lastRead = Date.now();
        globe?.update(regions);
        break;
      } catch { /* A blocked or unavailable host must not break the page. */ }
    }
    pending = false;
    describe();
  }

  function loadMap() {
    if (globe || loadingMap) return;
    loadingMap = true;
    const script = document.createElement('script');
    script.src = 'assets/earth.js?v=1';
    script.onload = () => {
      panel.querySelector('.world').hidden = !canvas.getContext('2d');
      if (panel.querySelector('.world').hidden) return;
      globe = makeGlobe(globeGeometry);
      globe.update(stats?.regions || []);
      describe();
    };
    script.onerror = () => {
      loadingMap = false;
      panel.querySelector('.world').hidden = true;
    };
    document.head.append(script);
  }

  panel.addEventListener('toggle', () => {
    if (panel.open) {
      if (stats) describe();
      loadMap();
      readCounts();
      panel.scrollIntoView({block: 'nearest', behavior: motion.matches ? 'instant' : 'smooth'});
    }
    globe?.redraw();
  });
  new MutationObserver(records => {
    if (records.some(r => r.attributeName === 'lang') && panel.open) describe();
    globe?.redraw();
  }).observe(document.documentElement,{attributeFilter: ['lang','data-theme']});

  function makeGlobe({land, centers}) {
    const ctx = canvas.getContext('2d');
    const rad = Math.PI/180;
    const radius = 160;
    const clamp = x => Math.min(80, Math.max(-80,x));
    // Transform latitude/longitude to a unit sphere once. Rotate the sphere
    // in two axes and project only the hemisphere facing the viewer.
    function xyz(lat,lon) {
      const r = Math.cos(lat*rad);
      return [r*Math.sin(lon*rad), Math.sin(lat*rad), r*Math.cos(lon*rad)];
    }
    const dots = land.flatMap(([lat,...lons]) => lons.map(lon => xyz(lat,lon)));
    const grid = [];
    for (let lon=-180; lon<180; lon+=30) grid.push(Array.from({length:91},(_,i)=>xyz(i*2-90,lon)));
    for (let lat=-60; lat<=60; lat+=30) grid.push(Array.from({length:181},(_,i)=>xyz(lat,i*2-180)));
    let yaw = 84, pitch = 24, rotating = !motion.matches;
    let markers = [], active, drag, frame, lastTime, visible = false, colors;
    const scale = Math.min(2.5, Math.max(1.5, devicePixelRatio));
    canvas.width = canvas.height = Math.round(360*scale);
    ctx.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
    function circle(x,y,r,fill,alpha=1) {
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fill;
      ctx.fill();
    }
    function draw() {
      const cy = Math.cos(yaw*rad), sy = Math.sin(yaw*rad);
      const cp = Math.cos(pitch*rad), sp = Math.sin(pitch*rad);
      const {bg,wash,point,blue,contour,accent,ink} = colors;
      let x,y,z;
      function project([a,b,c]) {
        const depth = a*sy + c*cy;
        x = radius*(a*cy - c*sy);
        y = radius*(depth*sp - b*cp);
        z = depth*cp + b*sp;
        return z > 0;
      }
      ctx.clearRect(-180,-180,360,360);
      const ocean = ctx.createRadialGradient(-48,-65,5,-16,-20,190);
      ocean.addColorStop(0,bg);
      ocean.addColorStop(.8,wash);
      ocean.addColorStop(1,point+'55');
      ctx.shadowColor = blue+'28';
      ctx.shadowBlur = 13*scale;
      ctx.shadowOffsetY = 4*scale;
      circle(0,0,radius,ocean);
      ctx.shadowColor = 'transparent';
      ctx.save();
      ctx.clip();
      ctx.beginPath();
      for (const line of grid) {
        let previous = false;
        for (const pt of line) {
          if (!project(pt)) {previous=false; continue;}
          if (previous) ctx.lineTo(x,y);
          else ctx.moveTo(x,y);
          previous = true;
        }
      }
      ctx.strokeStyle = contour;
      ctx.lineWidth = .6;
      ctx.globalAlpha = .28;
      ctx.stroke();
      ctx.beginPath();
      for (const pt of dots) {
        if (!project(pt)) continue;
        const r = .55 + .89*Math.sqrt(z);
        ctx.moveTo(x+r,y);
        ctx.arc(x,y,r,0,2*Math.PI);
      }
      ctx.fillStyle = contour;
      ctx.globalAlpha = .82;
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.arc(0,0,radius,0,Math.PI*2);
      ctx.strokeStyle = point;
      ctx.lineWidth = .8;
      ctx.globalAlpha = .5;
      ctx.stroke();
      for (const marker of markers) {
        if (!project(marker.pt)) continue;
        const r = 3.6 + Math.min(4, Math.log2(marker.count)*.65);
        circle(x,y,r+7,blue,.24);
        circle(x,y,r+2,bg);
        circle(x,y,r,marker.code === active ? ink : accent);
        if (marker.code === active) {
          ctx.beginPath();
          ctx.arc(x,y,r+8,0,2*Math.PI);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }
    function animate(time) {
      if (time-lastTime >= 40) {
        yaw += Math.min(100,time-lastTime)*.005;
        lastTime = time;
        draw();
      }
      frame = requestAnimationFrame(animate);
    }
    function redraw() {
      cancelAnimationFrame(frame);
      spin.setAttribute('aria-pressed',String(rotating));
      if (!visible || !panel.open || document.hidden) return;
      const styles = getComputedStyle(document.documentElement);
      colors = Object.fromEntries(['bg','wash','point','blue','contour','accent','ink']
        .map(k=>[k,styles.getPropertyValue('--'+k).trim()]));
      draw();
      if (rotating) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }
    function select(code) {
      active = code;
      for (const b of list.querySelectorAll('button')) {
        if (b.dataset.code === code) b.setAttribute('aria-current','true');
        else b.removeAttribute('aria-current');
      }
    }
    function turn(horizontal, vertical) {
      if (active) select(null);
      rotating = false;
      yaw += horizontal;
      pitch = clamp(pitch + vertical);
      redraw();
    }
    spin.hidden = false;
    spin.addEventListener('click', () => {select(null); rotating = !rotating; redraw();});
    motion.addEventListener('change', () => {rotating = !motion.matches; redraw();});
    canvas.addEventListener('keydown', event => {
      const shift = {ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,12],ArrowDown:[0,-12]}[event.key];
      if (shift) {event.preventDefault(); turn(...shift);}
    });
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary) return;
      canvas.setPointerCapture(e.pointerId);
      drag = e;
      turn(0,0);
    });
    canvas.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      turn((drag.clientX-e.clientX)*.46,(e.clientY-drag.clientY)*.4);
      drag = e;
    });
    canvas.addEventListener('lostpointercapture', () => {drag=null;});
    new IntersectionObserver(([entry]) => {visible=entry.isIntersecting; redraw();}).observe(canvas);
    document.addEventListener('visibilitychange', redraw);
    return {
      redraw, selected: () => active, has: code => !!centers[code],
      center(code) {
        select(code);
        rotating = false;
        [pitch,yaw] = centers[code];
        redraw();
      },
      update(regions) {
        const initial = !markers.length;
        markers = regions.filter(([code])=>centers[code])
          .map(([code,count])=>({code,count,pt:xyz(...centers[code])}));
        if (initial && markers.length && !drag && !active) {
          const [lat,lon] = centers[markers[0].code];
          yaw = lon-12;
          pitch = lat*.65;
        }
        redraw();
      }
    };
  }
})();
