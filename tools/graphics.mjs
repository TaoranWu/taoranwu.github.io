// All drawings use the page palette. Coordinates are in the local view box.
const range = n => Array.from({length: n}, (_, i) => i);
const round = x => +x.toFixed(2);

const icons = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  scholar: '<path d="m1 9 11-5L23 9l-11 5z" fill="currentColor"/><path d="M5.5 12.8v4q6.5 4.5 13 0v-4M22.5 10v6.5"/>',
  language: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  moon: '<path d="M21 13.7A9.1 9.1 0 0 1 10.3 3 9.1 9.1 0 1 0 21 13.7Z"/>',
  sun: '<circle cx="12" cy="12" r="4.3"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  arrow: '<path d="M2.5 12h19m-7-7 7 7-7 7"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
};
export function icon(id) {
  return `<svg aria-hidden="true" class="icon icon-${id}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
}

// For unit angular velocity and bounded isotropic inputs, each reachable
// set is a disk. Sample trajectories through these disks, then project the
// phase plane to a tilted ellipse. Only a few time slices are outlined.
const sweep = 291 * Math.PI / 180;
const start = 132 * Math.PI / 180;
function state(t, offset = 0) {
  const theta = start + sweep*t;
  const r = 7 + 6.1*sweep*t;
  const distance = 179 + offset*r;
  return [round(distance*Math.cos(theta)),round(distance*Math.sin(theta)),round(r)];
}
function trajectory(offset) {
  // Cubic Hermite segments keep the trajectories smooth at every scale.
  const segments = 12;
  const step = sweep / segments;
  function handle(i, sign) {
    const theta = start + i*step;
    const [x,y] = state(i/segments,offset);
    const k = sign*step/3;
    return [round(x+k*(offset*6.1*Math.cos(theta)-y)),round(y+k*(offset*6.1*Math.sin(theta)+x))].join(' ');
  }
  return 'M' + handle(0,0) + range(segments).map(i =>
    `C${handle(i,1)} ${handle(i+1,-1)} ${handle(i+1,0)}`
  ).join('');
}
const paths = range(9).map(i => {
  const middle = i === 4;
  const edge = i === 0 || i === 8;
  return `<path d="${trajectory((i-4)/4)}" stroke-width="${middle ? 1.8 : edge ? 1.25 : .9}" opacity="${middle ? .93 : edge ? .68 : .42}"/>`;
});
function slice(t) {
  const [x,y,r] = state(t);
  const end = t===0 || t===1;
  const disk = `cx="${x}" cy="${y}" r="${r}"`;
  const backing = end ? `<circle ${disk} fill="var(--bg)" fill-opacity=".92"/>` : '';
  return `${backing}<circle ${disk} fill="currentColor" fill-opacity="${end ? .16 : .047}" stroke="currentColor" stroke-opacity="${end ? .84 : .43}" stroke-width="1.15"/>
    <circle cx="${x}" cy="${y}" r="${end?5:3.5}" fill="var(--accent)" stroke="var(--bg)" stroke-width="1.6"/>`;
}
export const field = `<svg class="field" viewBox="-245 -202 490 404" fill="none" aria-hidden="true">
  <defs>
    <linearGradient id="stream" x1="0" y1="0" x2="1" y2=".4">
      <stop stop-color="var(--point)"/>
      <stop offset=".55" stop-color="currentColor"/>
      <stop offset="1" stop-color="var(--accent)"/>
    </linearGradient>
    <radialGradient id="wash">
      <stop offset=".5" stop-color="currentColor" stop-opacity=".1"/>
      <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g transform="rotate(-18) scale(1 .825)">
    <circle r="233" fill="url(#wash)"/>
    <g stroke="url(#stream)">
      ${paths.join('\n      ')}
    </g>
    ${[0,.19,.39,.6,.81,1].map(slice).join('\n    ')}
  </g>
</svg>`;

// Miniatures of a reachable tube, a probability density and a neural policy.
const tube = `<path d="M10 39 Q32 7 68 17M10 53Q47 54 77 30" opacity=".45"/>
  ${range(7).map(i=>`<ellipse cx="${11+i*10}" cy="${round(46-6*i+.35*i*i)}" rx="${5+i*1.25}" ry="${8+i*1.35}" transform="rotate(${-32+i*2} ${11+i*10} ${round(46-6*i+.35*i*i)})" stroke-opacity="${.4+i*.09}" fill="var(--wash)" fill-opacity=".45"/>`).join('')}
  <path d="M11 46Q34 19 71 23" stroke-width="1.9" stroke-dasharray="3.5 3"/>
  <circle cx="11" cy="46" r="3" fill="currentColor"/><circle cx="71" cy="23" r="3.7" class="point" stroke="none"/>`;
const density = `<path d="M5 52H86" stroke-opacity=".63"/>
  <path d="M6 51C31 51 28 11 46 11S61 51 85 51" fill="var(--wash)" stroke-width="1.8"/>
  ${range(10).map(i=>{const x=i*4+28; return `<path d="M${x} 50V${round(51-39*Math.exp(-((x-46)**2)/183))}" opacity=".35"/>`}).join('')}
  <path d="M27 52V23M65 52V23" stroke-dasharray="2 3"/>
  <circle cx="46" cy="11" r="3.3" class="point" stroke="none"/><path d="M27 56H65m-38-2v5m38-5v5"/>`;
const layers = [[11,18,32,46],[44,9,24,40,55],[77,21,43]];
const network = layers.slice(0,2).map(([x,...ys],i)=>ys.map(y=>layers[i+1].slice(1).map(z=>`<path d="M${x} ${y}L${layers[i+1][0]} ${z}" opacity=".45"/>`).join('')).join('')).join('')+
  '<path d="M11 32L44 24 77 43" stroke-width="2.3"/>'+
  layers.map(([x,...ys])=>ys.map(y=>`<circle cx="${x}" cy="${y}" r="4.1" fill="${y===24?'var(--point)':y===32||y===43?'currentColor':'var(--bg)'}" stroke="${y===24?'var(--point)':'currentColor'}"/>`).join('')).join('');
export const diagrams = [tube,density,network].map(d=>`<svg aria-hidden="true" class="diagram" viewBox="0 0 90 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`);
