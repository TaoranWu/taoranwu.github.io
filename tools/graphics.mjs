// All drawings use the page palette. Coordinates are in the local view box.
const range = n => Array.from({length: n}, (_, i) => i);
const round = x => +x.toFixed(2);

export const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 46" fill="none" aria-hidden="true">
  <g stroke="currentColor" stroke-width="1.85">
    ${range(5).map(i=>`<ellipse cx="25" cy="23" rx="22" ry="9.5" transform="rotate(${-68+i*21} 25 23)"/>`).join('')}
  </g>
</svg>`;

const icons = {
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  scholar: '<path d="m1 9 11-5L23 9l-11 5z" fill="currentColor"/><path d="M5.5 12.8v4q6.5 4.5 13 0v-4M22.5 10v6.5"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .85a11.4 11.4 0 0 0-3.6 22.22c.57.1.78-.24.78-.55v-2.14c-3.18.7-3.85-1.36-3.85-1.36-.52-1.32-1.26-1.67-1.26-1.67-1.04-.71.08-.7.08-.7 1.15.09 1.76 1.19 1.76 1.19 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.25.73-1.54-2.54-.29-5.21-1.27-5.21-5.64 0-1.25.45-2.27 1.18-3.07-.12-.3-.51-1.46.12-3.04 0 0 .96-.31 3.14 1.17a10.85 10.85 0 0 1 5.72 0c2.18-1.48 3.14-1.17 3.14-1.17.63 1.58.24 2.74.12 3.04a4.4 4.4 0 0 1 1.18 3.07c0 4.38-2.68 5.34-5.22 5.63.41.36.77 1.06.77 2.13v3.15c0 .31.21.66.79.55A11.4 11.4 0 0 0 12 .85Z"/>',
  language: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  moon: '<path d="M21 13.7A9.1 9.1 0 0 1 10.3 3 9.1 9.1 0 1 0 21 13.7Z"/>',
  sun: '<circle cx="12" cy="12" r="4.3"/><path d="M12 1v2.5m0 17V23M1 12h2.5m17 0H23M4.2 4.2 6 6m12 12 1.8 1.8m0-15.6L18 6M6 18l-1.8 1.8"/>',
  up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
  external: '<path d="M5 19 19 5M6 5h13v13"/>',
  arrow: '<path d="M2.5 12h19m-7-7 7 7-7 7"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  cap: '<path d="m1 9 11-5L23 9l-11 5zM5 11v5q7 5 14 0v-5M22.5 10v6.5"/>'
};
export function icon(id) {
  return `<svg aria-hidden="true" class="icon icon-${id}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[id]}</svg>`;
}

function orbit(t) {
  // A family of curves undergoing a smooth shear around the portrait.
  const v = t * 2 - 1;
  return `M-196 0 C-196 ${-87+v*57} ${-90+68*v} ${-151+14*v} 0 -135
          C84 ${-120-20*v} 196 ${-133-v*64} 196 0
          C196 ${103+v*45} ${70-72*v} 159 0 135
          C-79 ${110-23*v} -196 ${133-v*41} -196 0Z`;
}
export const field = `<svg class="field" viewBox="-255 -198 510 396" fill="none" aria-hidden="true">
  <defs>
    <pattern id="dots" x="-2" y="-2" width="13" height="13" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r=".86" fill="currentColor"/>
    </pattern>
    <radialGradient id="veil"><stop stop-color="white"/><stop offset=".6" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
    <mask id="fade"><ellipse rx="254" ry="194" fill="url(#veil)"/></mask>
  </defs>
  <g mask="url(#fade)" opacity=".36"><rect x="-252" y="-192" width="504" height="384" fill="url(#dots)"/></g>
  <g stroke="currentColor" stroke-width=".95">
    ${range(22).map(i => {
      const t = i/21;
      return `<path transform="rotate(${round(-33+46*t)}) scale(${round(1.055-.17*t)} ${round(.95+.13*t)})" opacity="${round(.24+.35*Math.cos(t*3.14)**2)}" d="${orbit(t)}"/>`;
    }).join('\n    ')}
  </g>
  <g fill="currentColor">
    <circle cx="-174" cy="112" r="4.5"/><circle cx="161" cy="-104" r="4"/>
    <circle cx="-144" cy="-95" r="3" class="ochre"/><circle cx="174" cy="21" r="3.5" class="ochre"/>
  </g>
</svg>`;

// Miniatures of a reachable tube, a probability density and a neural policy.
const tube = `<path d="M10 39 Q32 7 68 17M10 53Q47 54 77 30" opacity=".45"/>
  ${range(7).map(i=>`<ellipse cx="${11+i*10}" cy="${round(46-6*i+.35*i*i)}" rx="${5+i*1.25}" ry="${8+i*1.35}" transform="rotate(${-32+i*2} ${11+i*10} ${round(46-6*i+.35*i*i)})" stroke-opacity="${.4+i*.09}" fill="var(--wash)" fill-opacity=".45"/>`).join('')}
  <path d="M11 46Q34 19 71 23" stroke-width="1.9" stroke-dasharray="3.5 3"/>
  <circle cx="11" cy="46" r="3" fill="currentColor"/><circle cx="71" cy="23" r="3.7" class="ochre" stroke="none"/>`;
const density = `<path d="M5 52H86" stroke-opacity=".63"/>
  <path d="M6 51C31 51 28 11 46 11S61 51 85 51" fill="var(--wash)" stroke-width="1.8"/>
  ${range(10).map(i=>{const x=i*4+28; return `<path d="M${x} 50V${round(51-39*Math.exp(-((x-46)**2)/183))}" opacity=".35"/>`}).join('')}
  <path d="M27 52V23M65 52V23" stroke-dasharray="2 3"/>
  <circle cx="46" cy="11" r="3.3" class="ochre" stroke="none"/><path d="M27 56H65m-38-2v5m38-5v5"/>`;
const layers = [[11,18,32,46],[44,9,24,40,55],[77,21,43]];
const network = layers.slice(0,2).map(([x,...ys],i)=>ys.map(y=>layers[i+1].slice(1).map(z=>`<path d="M${x} ${y}L${layers[i+1][0]} ${z}" opacity=".45"/>`).join('')).join('')).join('')+
  '<path d="M11 32L44 24 77 43" stroke-width="2.3"/>'+
  layers.map(([x,...ys])=>ys.map(y=>`<circle cx="${x}" cy="${y}" r="4.1" fill="${y===24?'var(--gold)':y===32||y===43?'currentColor':'var(--bg)'}" stroke="${y===24?'var(--gold)':'currentColor'}"/>`).join('')).join('');
export const diagrams = [tube,density,network].map(d=>`<svg aria-hidden="true" class="diagram" viewBox="0 0 90 64" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`);
