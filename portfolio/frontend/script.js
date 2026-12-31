/* ===== EDIT YOUR DETAILS HERE ===== */
const ME = {
  name: "Smruti Ranjan Bal",
  tagline: "I'm a developer who builds useful, good-looking things for the web.",
  bio: "Write three or four sentences here: what you study or do, what you enjoy building, and what you're looking for next.",
  email: "smrutiranjanbal87@gmail.com",
  skills: ["HTML", "CSS", "JavaScript", "React", "Python", "Git", "Figma"],
  socials: [["GitHub", "https://github.com/Smruti270505"], ["LinkedIn", "https://www.linkedin.com/in/smrutiranjan-bal-b8390a337/"]],   // [label, "https://..."]
  projects: [  // type creates the filter buttons
    {title:"AI Engineer", type:"AI", about:"My AI engineering project.", more:"Details coming soon.", stack:"", live:"https://autonomous-ai-engineer-orpin.vercel.app/", code:"https://github.com/Smruti270505/autonomous-ai-engineer"},
    {title:"Social Media Platform", type:"Web", about:"A platform for people to connect and share.", more:"Details coming soon.", stack:"", live:"https://wegroup-1.onrender.com/", code:"https://github.com/Smruti270505/wegroup"}
  ],
  achievements: [  // newest first
    ["2026", "Sample award title", "Who gave it and why."],
    ["2025", "Sample certification", "The issuer and what it covers."],
    ["2024", "Sample hackathon result", "The event and your role."]
  ]
};

const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; };
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

$('name').textContent = $('copy').textContent = ME.name;
$('tagline').textContent = ME.tagline;
$('bio').textContent = ME.bio;
$('email').textContent = ME.email;
ME.skills.forEach(s => $('skills').append(el('span', s)));
ME.socials.forEach(([label, url]) => {
  if (!url) return;
  const a = el('a', label, 'btn glass'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; $('socials').append(a);
});
ME.achievements.forEach(([year, title, text]) => {
  const li = el('li'), box = el('div', '', 'glass'), body = el('span');
  body.append(el('h3', title), el('p', text));
  box.append(el('time', year), body); li.append(box); $('timeline').append(li);
});

/* projects */
const art = [['#5fe3d0','#4b5dff'],['#ff7ab6','#7b4dff'],['#ffc857','#ff5f7a'],['#7cc4ff','#18b8a6'],['#c59bff','#ff9a62']];
function show(type) {
  $('grid').replaceChildren(...ME.projects.map((p, i) => ({p, i})).filter(o => type === 'All' || o.p.type === type).map(({p, i}) => {
    const c = el('button', '', 'card glass'), pic = el('span', '', 'art'), [a, b] = art[i % art.length];
    pic.style.background = `radial-gradient(circle at 25% 30%,${a},transparent 60%),radial-gradient(circle at 80% 75%,${b},transparent 65%),#2a2e75`;
    c.append(pic, el('h3', p.title), el('span', p.about, 'd'));
    c.onclick = () => open(p);
    c.onpointermove = e => {
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty('--x', x + 'px'); c.style.setProperty('--y', y + 'px');
      if (!still && e.pointerType === 'mouse') { c.style.setProperty('--ry', (x / r.width - .5) * 7 + 'deg'); c.style.setProperty('--rx', (.5 - y / r.height) * 7 + 'deg'); }
    };
    c.onpointerleave = () => c.removeAttribute('style');
    return c;
  }));
  [...$('filters').children].forEach(b => b.setAttribute('aria-pressed', b.textContent === type));
}
['All', ...new Set(ME.projects.map(p => p.type))].forEach(t => { const b = el('button', t); b.onclick = () => show(t); $('filters').append(b); });
show('All');
function open(p) {
  $('dt').textContent = p.title; $('dd').textContent = p.more; $('ds').textContent = p.stack ? 'Built with ' + p.stack : '';
  [['dl', p.live], ['dc', p.code]].forEach(([id, url]) => { $(id).hidden = !url; if (url) $(id).href = url; });
  $('nolink').hidden = !!(p.live || p.code);
  $('detail').showModal();
}
$('close').onclick = () => $('detail').close();
$('detail').onclick = e => { if (e.target === $('detail')) $('detail').close(); };

$('copybtn').onclick = async () => {
  try { await navigator.clipboard.writeText(ME.email); $('copybtn').textContent = 'Email copied'; }
  catch { $('copybtn').textContent = 'Select the email above to copy'; }
};

/* glass lens: a magnified copy of the headline, clipped to a circle */
const stage = $('stage'), lens = $('lens'), title = $('name'), copy = $('copy'), Z = 1.35;
let x = 0, y = 0, drag = null;
function place(nx, ny) {
  const s = lens.offsetWidth, r = s / 2;
  x = Math.max(0, Math.min(stage.clientWidth - s, nx)); y = Math.max(0, Math.min(stage.clientHeight - s, ny));
  lens.style.transform = `translate(${x}px,${y}px)`;
  copy.style.width = title.offsetWidth + 'px';
  copy.style.transform = `translate(${r - (x + r - title.offsetLeft) * Z}px,${r - (y + r - title.offsetTop) * Z}px) scale(${Z})`;
}
const reset = () => { const r = lens.offsetWidth / 2, two = title.offsetHeight > parseFloat(getComputedStyle(title).fontSize) * 1.5; place(stage.clientWidth / 2 - r, title.offsetTop + title.offsetHeight * (two ? .73 : .5) - r); };
lens.onpointerdown = e => { drag = [e.clientX - x, e.clientY - y]; lens.setPointerCapture(e.pointerId); };
lens.onpointermove = e => { if (drag) place(e.clientX - drag[0], e.clientY - drag[1]); };
lens.onpointerup = lens.onpointercancel = () => drag = null;
lens.onkeydown = e => {
  const d = {ArrowLeft:[-20,0], ArrowRight:[20,0], ArrowUp:[0,-20], ArrowDown:[0,20]}[e.key];
  if (d) { e.preventDefault(); place(x + d[0], y + d[1]); }
};
addEventListener('resize', reset); document.fonts.ready.then(reset); reset();

/* highlight current section in the nav */
const links = [...document.querySelectorAll('nav a')];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(s => io.observe(s));

/* contact form, handled by backend/server.js */
$('form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, button = form.querySelector('button');
  button.disabled = true;
  $('status').textContent = 'Sending... this can take a minute if the server was asleep.';
  try {
    const res = await fetch('/api/contact', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    if (!res.ok) throw new Error();
    form.reset();
    $('status').textContent = 'Message sent.';
  } catch {
    $('status').textContent = 'Your message was not sent. Please try again later or email me directly.';
  }
  button.disabled = false;
};
