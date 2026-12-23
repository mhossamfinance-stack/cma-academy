// Cartoon icons and home scene for the site shell. Uses toon() and PLACE from toon.js.
const I_ = `stroke="#2a3142" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const ICON = {
  report: `<path d="M12 5h18l8 8v30H12z" fill="#fff" ${I_}/><path d="M30 5v8h8" fill="#a9d8ff" ${I_}/><path d="M18 21h14M18 28h14M18 35h8" fill="none" ${I_}/>`,
  plan: `<rect x="7" y="10" width="34" height="31" rx="5" fill="#fff" ${I_}/><path d="M7 15a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v5H7z" fill="#ff9d8a" ${I_}/><path d="M16 6v8M32 6v8M16 30l6 6 11-11" fill="none" ${I_}/>`,
  bars: `<path d="M7 41V28h8v13zM20 41V17h8v24zM33 41V7h8v34z" fill="#8fdcb4" ${I_}/>`,
  bag: `<path d="M10 42l3-30h22l3 30z" fill="#c08a5a" ${I_}/><path d="M13 12l2-6h18l2 6z" fill="#e9c79f" ${I_}/><circle cx="24" cy="27" r="7" fill="#fff" ${I_}/><path d="M24 21q-4 6 0 12" fill="none" ${I_}/>`,
  lock: `<path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" ${I_}/><rect x="9" y="21" width="30" height="21" rx="5" fill="#ffd66b" ${I_}/><circle cx="24" cy="30" r="3" fill="#2a3142"/><path d="M24 31v5" ${I_}/>`,
  laptop: `<rect x="9" y="9" width="30" height="22" rx="3" fill="#a9d8ff" ${I_}/><path d="M4 38l5-7h30l5 7z" fill="#fff" ${I_}/><path d="M16 24l5-6 4 4 6-7" fill="none" ${I_}/>`,
  glass: `<path d="M30 30l11 11" stroke="#2a3142" stroke-width="7" stroke-linecap="round"/><circle cx="20" cy="20" r="14" fill="#d3efff" ${I_}/><path d="M13 23v-4M20 25V14M27 23v-6" ${I_}/>`,
  coin: `<ellipse cx="24" cy="36" rx="16" ry="7" fill="#f0b93a" ${I_}/><ellipse cx="24" cy="28" rx="16" ry="7" fill="#ffd66b" ${I_}/><circle cx="24" cy="16" r="11" fill="#ffe59a" ${I_}/><path d="M27 12q-6-2-6 1.500t6 3-6 3.500M24 9v14" fill="none" ${I_}/>`,
  sign: `<path d="M24 5v38" ${I_}/><path d="M10 9h22l7 6-7 6H10z" fill="#c9a8f5" ${I_}/><path d="M38 24H18l-7 6 7 6h20z" fill="#8fdcb4" ${I_}/>`,
  umbrella: `<path d="M24 22v16a5 5 0 0 1-9 0" fill="none" ${I_}/><path d="M5 24a19 18 0 0 1 38 0q-5-4-9.500 0-5-4-9.500 0-5-4-9.500 0-5-4-9.500 0z" fill="#ff9d8a" ${I_}/><path d="M24 6V3" ${I_}/>`,
  plant: `<path d="M24 32V15" ${I_}/><path d="M24 21Q9 22 8 8q15-1 16 13zM24 17Q25 5 40 6q0 13-16 11z" fill="#8fdcb4" ${I_}/><path d="M12 31h24l-4 12H16z" fill="#e39a63" ${I_}/>`,
  scale: `<path d="M24 6v34M14 42h20M8 13h32" ${I_}/><path d="M2 28l7-15 7 15a7 5 0 0 1-14 0zM32 28l7-15 7 15a7 5 0 0 1-14 0z" fill="#ffd66b" ${I_}/>`,
  bolt: `<path d="M28 3L10 27h12l-3 18 19-25H26z" fill="#ffd66b" ${I_}/>`,
  cards: `<rect x="15" y="5" width="25" height="30" rx="4" fill="#c9a8f5" ${I_}/><rect x="8" y="12" width="25" height="30" rx="4" fill="#fff" ${I_}/><path d="M16 23q0-5 5-5t4.500 5q0 3-4.500 4v3" fill="none" ${I_}/><circle cx="21" cy="35" r="1.800" fill="#2a3142"/>`,
  clock: `<circle cx="24" cy="26" r="17" fill="#fff" ${I_}/><path d="M24 16v10l7 5M20 4h8M24 4v5M38 11l3 3" fill="none" ${I_}/>`,
  book: `<path d="M24 12Q15 6 5 9v29q10-3 19 3 9-6 19-3V9q-10-3-19 3z" fill="#fff" ${I_}/><path d="M24 12v29" ${I_}/><path d="M10 17q5-1 9 1M10 24q5-1 9 1M29 18q4-2 9-1M29 25q4-2 9-1" fill="none" ${I_}/>`,
  sliders: `<path d="M7 13h34M7 24h34M7 35h34" ${I_}/><circle cx="16" cy="13" r="5" fill="#ff9d8a" ${I_}/><circle cx="32" cy="24" r="5" fill="#8fdcb4" ${I_}/><circle cx="20" cy="35" r="5" fill="#a9d8ff" ${I_}/>`,
  play: `<rect x="4" y="9" width="40" height="30" rx="8" fill="#ff9d8a" ${I_}/><path d="M20 17v14l12-7z" fill="#fff" ${I_}/>`,
  fx: `<rect x="6" y="6" width="36" height="36" rx="8" fill="#ffd66b" ${I_}/><path d="M16 16v8M12 20h8M28 20h8M13 30l6 6M19 30l-6 6M28 31h8M28 36h8" ${I_}/>`,
  repeat: `<path d="M39 18A16 16 0 1 0 40 28" fill="none" ${I_}/><path d="M41 7v12H29z" fill="#8fdcb4" ${I_}/>`,
  cup: `<path d="M13 6h22v13a11 11 0 0 1-22 0z" fill="#ffd66b" ${I_}/><path d="M13 10H5q0 11 9 12M35 10h8q0 11-9 12M24 30v7M15 42q0-5 9-5t9 5z" fill="none" ${I_}/>` };
const ic = k => `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">${ICON[k]}</svg>`;
const DIC = { '1A': 'report', '1B': 'plan', '1C': 'bars', '1D': 'bag', '1E': 'lock', '1F': 'laptop', '2A': 'glass', '2B': 'coin', '2C': 'sign', '2D': 'umbrella', '2E': 'plant', '2F': 'scale' };
const meter = (a, b) => `<span class="mt" role="img" aria-label="${a} من ${b}"><i style="width:${b ? a / b * 100 : 0}%"></i></span>`;
const card = (href, k, c, h, t, attr) => `<${attr ? 'button' : 'a'} class="cd ${c}" ${attr || `href="#${href}"`}>${ic(k)}<span><b>${h}</b><small>${t}</small></span></${attr ? 'button' : 'a'}>`;
const cast = (a, b) => `<span class="fc">${toon('n', a)}</span><span class="fc">${toon('s', 'happy')}</span><span class="fc">${toon('m', b)}</span>`;
