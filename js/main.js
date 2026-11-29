(() => {
'use strict';
const sec = (k, h, body) => `<p class="kick">${k}</p><h2 tabindex="-1">${h}</h2>${body}`;
const chips = a => `<ul class="chips">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const work = [
  ['Hotel Website', 'A calm hotel site with room highlights, amenities and a booking-style enquiry flow.'],
  ['Restaurant Website', 'A menu-led restaurant site with opening hours, location and reservation prompts.'],
  ['Real Estate Website', 'A property listings layout with filters, featured homes and enquiry forms.'],
  ['Corporate Website', 'A clear business site presenting services, team and contact details.'],
  ['School Website', 'An informative school site covering programmes, news and admissions information.']
];
const BOXES = [
  { c: 'o', l: ['PORT', 'FOLIO'], t: 'ALLAN', name: 'Portfolio', html: sec('01 / HELLO', "Hi, I'm <em>Allan.</em>", `<p>I'm a web designer and developer. I turn ideas into digital experiences, creating thoughtful, visually appealing and practical digital experiences.</p>`) },
  { c: 'w', l: ['THE', 'WORK'], t: '02', name: 'The Work', html: sec('02 / THE WORK', 'Selected <em>work.</em>', `<div class="cards">${work.map(w => `<div class="card"><small>Concept / demo</small><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('')}</div><p class="note">These are concept/demo projects, not client work.</p>`) },
  { c: 'o', l: ['ABOUT', 'ME'], t: '03', name: 'About Me', html: sec('03 / ABOUT ME', 'A little about <em>me.</em>', `<p>I'm Allan Kerry, a web designer and developer interested in creating digital experiences that combine visual appeal, thoughtful design and practical functionality. I enjoy exploring ideas and turning them into useful digital experiences.</p>`) },
  { c: 'w', l: ['PRO', 'CESS'], t: '04', name: 'Process', html: sec('04 / PROCESS', 'How I <em>build.</em>', `<ol class="steps">${['Discover', 'Plan', 'Design', 'Develop', 'Refine'].map((s, i) => `<li><b>0${i + 1}</b>${s}</li>`).join('')}</ol>`) },
  { c: 'o', l: ['TOOL', 'KIT'], t: '05', name: 'Toolkit', html: sec('05 / TOOLKIT', "What's in the <em>box.</em>", chips(['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git', 'GitHub'])) },
  { c: 'o', l: ['WHAT', 'I DO'], t: '06', name: 'What I Do', html: sec('06 / WHAT I DO', 'What I <em>do.</em>', chips(['Website Design', 'Responsive Website Development', 'Business Websites & Landing Pages', 'Website Improvements'])) },
  { c: 'w', l: ['SAY', 'HELLO'], t: '07', name: 'Say Hello', html: sec('07 / SAY HELLO', 'Got an <em>idea?</em>', `<p>Have a project or an idea you'd like to bring to life? Let's create something thoughtful and effective.</p><a class="mail" href="mailto:allankerry100@gmail.com">allankerry100@gmail.com ↗</a>`) }
];
const POS = [[.48,.66,-14,-24,6],[.13,.86,-16,28,16],[.36,.90,-12,-20,-10],[.60,.88,-14,24,12],[.86,.86,-16,-30,-14],[.25,.68,-14,30,-12],[.73,.68,-14,-26,16]];
const S = document.getElementById('stage'), P = document.getElementById('pile'), C = document.getElementById('claw');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tm = ms => RM ? 0 : ms, wait = ms => new Promise(r => setTimeout(r, tm(ms)));
const HUB = 56, TOP = 160;
let held = null, busy = false, queue = [];

const B = BOXES.map((b, i) => {
  const el = document.createElement('div');
  el.className = 'box ' + b.c;
  const lbl = b.l.map(x => `<span>${x}</span>`).join('');
  el.innerHTML = `<div class="cub">
   <div class="f back"><div class="inner" inert>${b.html}</div></div>
   <div class="f s l out"><b class="stamp">ALLAN<br>KERRY</b></div><div class="f s r out"><b class="stamp">ALLAN<br>KERRY</b></div>
   <div class="f s l in"></div><div class="f s r in"></div>
   <div class="f t out"><i class="tape"></i><div class="blobs"><u class="pink"></u><u class="sky"></u><u class="yellow"></u><u class="mint"></u><u class="lilac"></u></div></div>
   <div class="f t in"></div>
   <div class="f front">
    <div class="door dl"><div class="out"><div class="span"><div class="lbl">${lbl}</div></div><p class="line">Ideas turned into thoughtful digital experiences</p></div><div class="din"></div></div>
    <div class="door dr"><div class="out"><div class="span"><div class="lbl">${lbl}</div></div><i class="face"></i><em class="num">${b.t}</em></div><div class="din"></div></div>
    <button class="hit" type="button" aria-label="Open box: ${b.name}"></button>
   </div></div>`;
  P.appendChild(el);
  el.querySelector('.hit').addEventListener('click', () => req(i));
  return { el, cub: el.querySelector('.cub'), inner: el.querySelector('.inner') };
});

function metrics() {
  const w = S.clientWidth, h = S.clientHeight, ph = w < 640;
  const W = ph ? Math.min(170, w * .42) : Math.min(310, Math.max(200, w * .2));
  const hr = ph ? .7 : .6, dr = ph ? .66 : .62;
  const sc = Math.min(ph ? 2.4 : 1.95, (w - 16) / W);
  return { w, h, W, hr, dr, sc };
}
function geom(i, isHeld) {
  const m = metrics(), d = POS[i], W = isHeld ? m.W * m.sc : m.W, H = W * m.hr, D = W * m.dr;
  const x = isHeld ? m.w / 2 : d[0] * m.w, y = isHeld ? TOP + H / 2 : d[1] * m.h;
  return { x, y, W, H, D, top: y - H / 2 + 2, z: Math.round(y / m.h * 10) + 1 };
}
function place(i, isHeld, ms) {
  const g = geom(i, isHeld), b = B[i], s = b.el.style, d = POS[i];
  s.setProperty('--t', tm(ms) + 'ms');
  s.setProperty('--W', g.W + 'px'); s.setProperty('--H', g.H + 'px'); s.setProperty('--D', g.D + 'px');
  s.left = g.x + 'px'; s.top = g.y + 'px';
  b.cub.style.transform = isHeld ? 'rotateX(-7deg) rotateY(-11deg)' : `rotateX(${d[2]}deg) rotateY(${d[3]}deg) rotateZ(${d[4]}deg)`;
  b.el.classList.toggle('held', isHeld);
  if (!isHeld && ms === 0) s.zIndex = g.z;
  return g;
}
function cl(g, L, ms) {
  const s = C.style;
  s.setProperty('--t', tm(ms) + 'ms');
  s.left = g.x + 'px';
  s.setProperty('--L', Math.max(6, L) + 'px');
  s.setProperty('--span', g.W * 1.06 + 'px');
  s.setProperty('--ph', g.H * .3 + 'px');
}
const grip = g => g.top - HUB + 6;
const setDoors = (b, ms, ease) => { b.el.style.setProperty('--dt', tm(ms) + 'ms'); b.el.style.setProperty('--de', ease); };
function openBox(b) { setDoors(b, 750, 'cubic-bezier(.34,1.56,.64,1)'); b.el.classList.add('open'); b.inner.removeAttribute('inert'); }
function closeBox(b) { setDoors(b, 450, 'ease-in-out'); b.el.classList.remove('open'); b.inner.setAttribute('inert', ''); }

async function run(i) {
  if (held === i) return;
  if (held !== null) {
    const j = held, h = B[j];
    closeBox(h); await wait(450);
    const g = place(j, false, 850); cl(g, grip(g), 850); await wait(850);
    C.classList.add('open'); await wait(250);
    h.el.style.zIndex = g.z; held = null;
  }
  const g = geom(i, false);
  C.classList.add('open');
  cl(g, grip(g) - 90, 750); await wait(750);
  cl(g, grip(g), 560); await wait(560);
  C.classList.remove('open'); await wait(240);
  B[i].el.style.zIndex = 30; held = i;
  const h = place(i, true, 950); cl(h, grip(h), 950); await wait(950);
  openBox(B[i]); await wait(750);
  B[i].inner.querySelector('h2').focus({ preventScroll: true });
}
async function pump() { busy = true; while (queue.length) await run(queue.shift()); busy = false; }
function req(i) {
  if (queue.length ? queue[queue.length - 1] === i : (held === i && !busy)) return;
  queue.push(i); if (!busy) pump();
}

function layout() {
  document.body.classList.add('nt');
  B.forEach((b, i) => place(i, i === held, 0));
  const g = held !== null ? geom(held, true) : geom(0, false);
  cl(g, held !== null ? grip(g) : 24, 0);
  void S.offsetWidth;
  requestAnimationFrame(() => document.body.classList.remove('nt'));
}
document.querySelectorAll('[data-box]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); req(+a.dataset.box); }));
addEventListener('keydown', e => { if (e.key === 'Escape') req(0); });
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 60); });
layout();
setTimeout(() => req(0), 500);
})();
