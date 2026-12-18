// All drawings use the page palette. Coordinates are in the local view box.
const range = n => Array.from({length: n}, (_, i) => i);
const round = x => +x.toFixed(2);

export const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
  <path fill="currentColor" d="M6 5H43L40 15H38C39 9 37 8 32 8H27L17 38Q16 41 23 41L22 43H2L3 41Q9 41 10 38L20 8H15Q7 8 4 15H2Z"/>
  <path fill="currentColor" d="M25 17H38L37 19Q33 19 33 21L34 35L44 17H47L49 35L57 21Q59 18 53 18L54 16H64L63 18Q61 18 59 22L47 43H44L42 25L32 43H29L27 22Q27 19 24 19Z"/>
</svg>`;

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

// In normalized coordinates the system rotates at unit speed, with additive
// inputs ||u|| <= 6. Each reachable set is a disk of radius r0 + 6t.
// The group transform below changes the aspect ratio of the phase portrait.
const start = 151, sweep = 284, rad = Math.PI/180, radius = 177, count = 45;
function state(fraction) {
  const theta = (start + sweep * fraction) * rad;
  return [round(radius*Math.cos(theta)),round(radius*Math.sin(theta)),round(11+6*sweep*rad*fraction)];
}
function orbitLine(r) {
  return 'M' + range(100).map(i=>{
    const [x,y,size] = state(i/99);
    return [round(x*(1+r*size/radius)),round(y*(1+r*size/radius))].join(' ');
  }).join('L');
}
function drawSlice(i) {
  const [x,y,r] = state(i/(count-1));
  const featured = [0,14,count-1].includes(i);
  return `<circle cx="${x}" cy="${y}" r="${r}" stroke-width="${featured?1.8:1}" stroke-opacity="${featured ? .97 : .45}" fill-opacity="${featured ? .14 : .028}"/>`;
}
const arrow = f => {
  const [x,y] = state(f);
  return `<path d="M-5 -6L7 0 -5 6 -2 0Z" transform="translate(${x} ${y}) rotate(${round(start+sweep*f+90)})"/>`;
};
export const field = `<svg class="field" viewBox="-245 -202 490 404" fill="none" aria-hidden="true">
  <defs>
    <pattern id="dots" x="-2" y="-2" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="currentColor"/>
    </pattern>
    <radialGradient id="veil"><stop stop-color="white"/><stop offset=".66" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <mask id="fade"><ellipse rx="245" ry="202" fill="url(#veil)"/></mask>
  </defs>
  <rect x="-245" y="-202" width="490" height="404" fill="url(#dots)" mask="url(#fade)" opacity=".32"/>
  <g transform="rotate(-16) scale(1 .79)">
    <g fill="currentColor" stroke="currentColor">
      ${range(count).map(drawSlice).join('\n      ')}
    </g>
    <g stroke="currentColor" stroke-width="1.3">
      <path d="${orbitLine(-1)}" opacity=".42"/>
      <path d="${orbitLine(1)}" opacity=".42"/>
    </g>
    <path d="${orbitLine(0)}" stroke="var(--accent)" stroke-width="1.65" stroke-linecap="round" stroke-dasharray="4 5"/>
    <g fill="var(--accent)">
      ${[.125,.44,.72,.9].map(arrow).join('')}
      ${[0,14,count-1].map(i=>{const [x,y]=state(i/(count-1));return `<circle cx="${x}" cy="${y}" r="4.5"/>`}).join('')}
    </g>
  </g>
  <g class="math" fill="var(--accent)" text-anchor="middle">
    <text x="-150" y="143">X₀</text>
    <text x="-166" y="-116">R(t₁)</text>
    <text x="114" y="175">R(t₂)</text>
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
