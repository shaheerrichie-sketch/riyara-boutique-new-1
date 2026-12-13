/* Riyara Boutique — page behaviour. Catalogue lives in data.js */
{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = {}; PRODUCTS.forEach(p => byId[p.id] = p);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- images */
const src = (img, w) => img.startsWith('u:') ? `https://images.unsplash.com/photo-${img.slice(2)}?auto=format&fit=crop&w=${w}&q=80` : img;
const pic = (x, w = 700) => x.img
  ? `<img src="${esc(src(x.img, w))}" decoding="async" alt="${esc(x.n)}" loading="lazy"${x.pos ? ` style="object-position:${esc(x.pos)}"` : ''}>`
  : '';
const noimg = '<svg viewBox="0 0 100 120"><use href="#mark"/></svg>';
// if a photo fails to load, show a branded placeholder instead of a broken image
document.addEventListener('error', e => {
  const im = e.target;
  if (im.tagName === 'IMG' && !im.dataset.failed){ im.dataset.failed = 1; const ph = im.parentElement; ph.classList.add('noimg'); im.replaceWith(document.createRange().createContextualFragment(noimg)); }
}, true);

const price = x => (x.from ? '<small style="font-size:.8em;opacity:.7">from </small>' : '') + fmt(x.p);
const SUBS = {daily:DAILY_SUBS, jewellery:JW_SUBS};
const label = x => x.cat === 'material' ? FABRICS[x.fab] + ' · Unstitched' : SUBS[x.cat] ? SUBS[x.cat][x.sub] : CATS[x.cat].name;
const card = x => `<article class="card"><div class="ph" data-open="${x.id}">${x.tag ? `<span class="tag t-${x.tag.toLowerCase()}">${x.tag}</span>` : ''}${pic(x) || noimg}<button class="qv" data-open="${x.id}" type="button">Quick view</button></div><div class="card-tx"><h3>${esc(x.n)}</h3><div class="card-sub"><span class="meta">${label(x)}</span><span class="pr">${price(x)}</span></div></div></article>`;

/* ---------- contact details from data.js */
$$('[data-site]').forEach(el => el.textContent = SITE[el.dataset.site]);
$('#year').textContent = new Date().getFullYear();
const waLink = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
$('#mapBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Riyara Boutique ' + SITE.address);
$('#waBtn').href = $('#ftWa').href = waLink('Hello Riyara, I have a question.');
$('#ftWa').target = '_blank';
$('#igLink').href = SITE.instagram; $('#igLink').textContent = SITE.instagramHandle;
$('#ig').innerHTML = IG.map(id => `<a href="${esc(SITE.instagram)}" target="_blank" rel="noopener" aria-label="Riyara on Instagram"><img src="${esc(src(id, 500))}" alt="" loading="lazy"></a>`).join('');

/* ---------- announcement rotator */
const ann = $$('.ann-track span'); let ai = 0;
ann[0].classList.add('on');
if (!still) setInterval(() => { ann[ai].classList.remove('on'); ai = (ai + 1) % ann.length; ann[ai].classList.add('on'); }, 4200);

/* ---------- header shrink */
const hdr = $('#hdr');
const onScroll = () => hdr.classList.toggle('small', scrollY > 40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* ---------- hero slideshow */
const slides = $$('.hero-slide');
let cur = 0, timer;
$('#dots').innerHTML = slides.map((s, i) => `<button type="button" role="tab" aria-label="${esc(s.querySelector('.eyebrow').textContent)}"></button>`).join('');
function show(k){
  cur = k;
  slides.forEach((s, i) => { s.classList.toggle('on', i === k); s.setAttribute('aria-hidden', i !== k); s.inert = i !== k; });
  $$('#dots button').forEach((d, i) => { d.classList.toggle('on', i === k); d.setAttribute('aria-selected', i === k); });
  $('#heroNum').textContent = `0${k + 1} / 0${slides.length}`;
  const im = slides[k].querySelector('img'); im.loading = 'eager';
  const nx = slides[(k + 1) % slides.length].querySelector('img'); nx.loading = 'eager';
}
function restart(){ clearInterval(timer); if (!still) timer = setInterval(() => show((cur + 1) % slides.length), 7000); }
$$('#dots button').forEach((d, i) => d.onclick = () => { show(i); restart(); });
show(0); restart();

/* ---------- marquee */
const mqText = ['Daily wear', 'Occasion wear', 'Bridal couture', 'Kundan & temple jewellery', 'Made to measure', 'Kerala handloom', 'Hand embroidered', 'Shipped worldwide'];
$('#mq').innerHTML = [...mqText, ...mqText, ...mqText, ...mqText].map(t => `<span>${t}</span>`).join('');

/* ---------- rails (bridal + occasion) */
$('#bRail').innerHTML = PRODUCTS.filter(p => p.cat === 'bridal').map(card).join('');
const occList = PRODUCTS.filter(p => p.cat === 'occasion' || (p.cat === 'sarees' && p.tag));
let occTag = null;
function renderOcc(){
  $('#occTags').innerHTML = OCCASIONS.map(t => `<button type="button" data-occ="${t}" aria-pressed="${occTag === t}" style="${occTag === t ? 'background:var(--wine);color:var(--cream)' : ''}">${t}</button>`).join('');
  const l = occTag ? occList.filter(p => (p.occ || []).includes(occTag)) : occList;
  $('#oRail').innerHTML = l.map(card).join('');
  $('#oRail').scrollLeft = 0;
}
$('#occTags').addEventListener('click', e => { const b = e.target.closest('[data-occ]'); if (b){ occTag = occTag === b.dataset.occ ? null : b.dataset.occ; renderOcc(); } });
renderOcc();
document.addEventListener('click', e => {
  const b = e.target.closest('.rbtn'); if (!b) return;
  const r = document.getElementById(b.dataset.rail);
  r.scrollBy({left: +b.dataset.dir * r.clientWidth * .8, behavior: still ? 'auto' : 'smooth'});
});

/* ---------- shop: tabs, sub-filters, sort, load more */
const S = {cat:'all', sub:'all', sort:'featured', shown:12};
function sorted(list){
  const l = [...list];
  if (S.sort === 'low') return l.sort((a, b) => a.p - b.p);
  if (S.sort === 'high') return l.sort((a, b) => b.p - a.p);
  if (S.sort === 'new') return l.sort((a, b) => (b.tag === 'New') - (a.tag === 'New'));
  if (S.cat === 'all'){ // interleave categories so the grid mixes styles
    const groups = Object.keys(CATS).map(c => l.filter(p => p.cat === c));
    const out = []; let i = 0;
    while (out.length < l.length){ groups.forEach(g => { if (g[i]) out.push(g[i]); }); i++; }
    return out;
  }
  return l;
}
function renderShop(){
  $('#tabs').innerHTML = ['all', ...Object.keys(CATS)].map(c => {
    const n = c === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c).length;
    return `<button type="button" role="tab" data-c="${c}" aria-selected="${S.cat === c}">${c === 'all' ? 'All' : CATS[c].name}<i>${n}</i></button>`;
  }).join('');
  $('#catIntro').textContent = S.cat === 'all' ? 'Daily wear to bridal couture, every piece tailored to you at no extra cost.' : CATS[S.cat].desc;
  $('#subChips').innerHTML = SUBS[S.cat]
    ? [['all', 'All'], ...Object.entries(SUBS[S.cat])].map(([k, n]) => `<button class="chip${S.sub === k ? ' on' : ''}" type="button" data-s="${k}" aria-pressed="${S.sub === k}">${n}</button>`).join('')
    : S.cat === 'material' ? `<span class="count">Stitching service from ${fmt(SITE.stitchingFee)} · ready in 7 to 10 days</span>` : '';
  const list = sorted(PRODUCTS.filter(p => (S.cat === 'all' || p.cat === S.cat) && (!SUBS[S.cat] || S.sub === 'all' || p.sub === S.sub)));
  const vis = list.slice(0, S.shown);
  const grid = $('#grid');
  grid.classList.toggle('plain', vis.length < 7);
  grid.innerHTML = vis.length ? vis.map(card).join('') : '<div class="empty">No pieces match this filter yet.</div>';
  $('#count').textContent = `${list.length} piece${list.length === 1 ? '' : 's'}`;
  $('#shown').textContent = `Showing ${vis.length} of ${list.length}`;
  $('#more').hidden = vis.length >= list.length;
}
function setCat(c){ S.cat = c; S.sub = 'all'; S.shown = 12; renderShop(); }
$('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) setCat(b.dataset.c); });
$('#subChips').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b){ S.sub = b.dataset.s; renderShop(); } });
$('#sort').onchange = e => { S.sort = e.target.value; renderShop(); };
$('#more').onclick = () => { S.shown += 12; renderShop(); };
renderShop();

// any element with data-go="<category>" jumps to the shop with that filter
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (!g) return;
  e.preventDefault();
  setCat(g.dataset.go);
  if (g.dataset.sub){ S.sub = g.dataset.sub; renderShop(); }
  closeMenu();
  $('#shop').scrollIntoView({behavior: still ? 'auto' : 'smooth'});
});

/* ---------- jewellery: category circles + gallery + lightbox */
const jw = PRODUCTS.filter(p => p.cat === 'jewellery');
const jwCover = {bridal:'j1', necklaces:'j5', earrings:'j12', bangles:'j15'};
$('#jwCats').innerHTML = Object.entries(JW_SUBS).map(([k, n]) => {
  const items = jw.filter(p => p.sub === k);
  return `<button class="jw-cat rv" type="button" data-go="jewellery" data-sub="${k}"><div class="ring">${pic(byId[jwCover[k]], 500)}</div><b>${n}</b><span>${items.length} pieces · from ${fmt(Math.min(...items.map(p => p.p)))}</span></button>`;
}).join('');

// mix styled looks and products so the gallery alternates people and pieces
const galItems = [];
{ const looks = JW_LOOKS.map((l, i) => ({...l, look:i})); let a = 0, b = 0;
  while (a < looks.length || b < jw.length){ if (looks[a]) galItems.push(looks[a++]); if (jw[b]) galItems.push(jw[b++]); if (jw[b] && b % 3 === 0) galItems.push(jw[b++]); } }
const G_FILTERS = {all:'All', ...JW_SUBS, styled:'Styled looks'};
let gF = 'all';
const galKey = it => it.look !== undefined ? it.s : it.sub;
function renderGal(){
  $('#galChips').innerHTML = Object.entries(G_FILTERS).map(([k, n]) => `<button class="chip${gF === k ? ' on' : ''}" type="button" data-g="${k}" aria-pressed="${gF === k}">${n}</button>`).join('');
  $('#gal').innerHTML = galItems.filter(it => gF === 'all' || galKey(it) === gF).map(it => it.look !== undefined
    ? `<button class="g-item" type="button" data-look="${it.look}"><img src="${src(it.img, 600)}" alt="${esc(it.cap)}" loading="lazy"><span class="g-cap"><b>${esc(it.cap)}</b><span>View look</span></span></button>`
    : `<button class="g-item" type="button" data-open="${it.id}"><span class="g-kind">${JW_SUBS[it.sub]}</span>${pic(it, 600)}<span class="g-cap"><b>${esc(it.n)}</b><span>${fmt(it.p)}</span></span></button>`).join('');
}
$('#galChips').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b){ gF = b.dataset.g; renderGal(); } });
renderGal();
let lbI = 0;
const lbList = () => $$('#gal [data-look]').map(b => +b.dataset.look);
function showLook(i){ lbI = i; const l = JW_LOOKS[i]; $('#lbImg').src = src(l.img, 1400); $('#lbImg').alt = l.cap; $('#lbCap').textContent = l.cap; }
function stepLook(d){ const l = lbList(); showLook(l[(l.indexOf(lbI) + d + l.length) % l.length]); }
$('#gal').addEventListener('click', e => { const b = e.target.closest('[data-look]'); if (b){ showLook(+b.dataset.look); $('#lb').showModal(); } });
$('#lbPrev').onclick = () => stepLook(-1);
$('#lbNext').onclick = () => stepLook(1);
$('#lbX').onclick = () => $('#lb').close();
$('#lb').addEventListener('click', e => { if (e.target === $('#lb')) $('#lb').close(); });
$('#lb').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') stepLook(-1); if (e.key === 'ArrowRight') stepLook(1); });

/* ---------- atelier steps + form */
const steps = [
  ['Consultation', 'Share your idea in store, on a video call or on WhatsApp. Bring sketches, photos or a feeling.'],
  ['Design & fabric', 'We sketch your piece and help you choose silks, handlooms, nets and embroidery.'],
  ['Measure & craft', 'Measured in store or with our video guide, then cut and hand-finished in our atelier.'],
  ['Fittings & delivery', 'Up to three fittings, free alterations, and delivery across India and worldwide.']
];
$('#steps').innerHTML = steps.map((s, i) => `<li class="rv"><span class="n">0${i + 1}</span><div><b>${s[0]}</b><span>${s[1]}</span></div></li>`).join('');
// links with data-outfit preselect the consultation form
document.addEventListener('click', e => { const a = e.target.closest('[data-outfit]'); if (a) $('#cStyle').value = a.dataset.outfit; });
$('#customForm').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $(id).value.trim();
  const mode = $('input[name=cMode]:checked').value;
  const msg = `Hello Riyara, I'd like a consultation for: ${v('#cStyle')}.\nName: ${v('#cName')}\nPhone: ${v('#cPhone')}\nNeeded by: ${v('#cDate') || 'flexible'}\nConsultation: ${mode}\nIdea: ${v('#cNote') || '-'}`;
  const ok = $('#cOk');
  ok.hidden = false;
  ok.innerHTML = `<span>Thank you, ${esc(v('#cName'))}. Tap below to send your request to our atelier on WhatsApp.</span><a class="btn wine" href="${waLink(msg)}" target="_blank" rel="noopener">Send on WhatsApp</a>`;
});
$('#newsForm').addEventListener('submit', e => {
  if (SITE.newsletterAction){ e.target.action = SITE.newsletterAction; e.target.method = 'POST'; return; }
  e.preventDefault();
  $('#nOk').hidden = false; $('#nOk').textContent = 'Thank you. You are now in the Riyara Circle.'; e.target.reset();
});

/* ---------- toast */
let tt;
function toast(m){ const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 2600); }

/* ---------- bag (saved in this browser) + order on WhatsApp */
let bag = [];
try { bag = JSON.parse(localStorage.getItem('riyaraBag3') || '[]'); } catch (e) {}
if (!Array.isArray(bag)) bag = [];
function saveBag(){
  bag = bag.filter(i => byId[i.id] && i.q > 0);
  try { localStorage.setItem('riyaraBag3', JSON.stringify(bag)); } catch (e) {}
  $('#bagN').textContent = bag.reduce((s, i) => s + i.q, 0);
  renderBag();
}
function addBag(id, opt, p){
  const k = id + '|' + opt, f = bag.find(i => i.k === k);
  if (f) f.q++; else bag.push({k, id, opt, price:p, q:1});
  saveBag();
}
function renderBag(){
  if (!bag.length){ $('#bagList').innerHTML = '<p class="empty-b">Your bag is empty.</p>'; $('#bagFoot').hidden = true; return; }
  $('#bagList').innerHTML = bag.map((i, n) => { const x = byId[i.id]; return `<div class="bi"><div class="ph">${pic(x, 200)}</div><div><b>${esc(x.n)}</b><small>${esc(i.opt)}</small><div class="qty"><button type="button" data-a="-" data-n="${n}" aria-label="Fewer">−</button><span>${i.q}</span><button type="button" data-a="+" data-n="${n}" aria-label="More">+</button><button type="button" class="rm" data-a="x" data-n="${n}">Remove</button></div></div><span class="pr">${fmt(i.price * i.q)}</span></div>`; }).join('');
  const tot = bag.reduce((s, i) => s + i.price * i.q, 0);
  $('#bagTot').textContent = fmt(tot);
  $('#bagFoot').hidden = false;
  $('#bagWa').href = waLink('Hello Riyara, I would like to order:\n' + bag.map(i => `• ${byId[i.id].n} (${i.opt}) × ${i.q} = ${fmt(i.price * i.q)}`).join('\n') + `\nTotal: ${fmt(tot)}`);
}
$('#bagList').addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const it = bag[+b.dataset.n];
  if (b.dataset.a === '+') it.q++; else if (b.dataset.a === '-') it.q--; else it.q = 0;
  saveBag();
});
$('#bagBtn').onclick = () => $('#bagD').showModal();
$('#bagX').onclick = () => $('#bagD').close();
$('#bagD').addEventListener('click', e => { if (e.target === $('#bagD')) $('#bagD').close(); });
saveBag();

/* ---------- quick view */
let qx = null, qSize = 'M', qOpt = 'Unstitched';
function qPrice(){ return qx.p + (qx.cat === 'material' && qOpt !== 'Unstitched' ? SITE.stitchingFee : 0); }
function renderQV(){
  const x = qx, isM = x.cat === 'material', isB = x.cat === 'bridal';
  $('#qPh').innerHTML = pic(x, 1000);
  let opts;
  if (isM) opts = `<ul class="spec"><li>${PIECES}</li><li>Fabric: ${FABRICS[x.fab]}</li><li>Stitched sets are ready in 7 to 10 days</li></ul><div class="opt-l">How would you like it?</div><div class="sizes">${['Unstitched', 'Stitched to measure'].map(o => `<button type="button" data-o="${o}" class="${o === qOpt ? 'on' : ''}">${o}${o === 'Unstitched' ? '' : ' +' + fmt(SITE.stitchingFee)}</button>`).join('')}</div>`;
  else if (x.cat === 'jewellery') opts = `<ul class="spec"><li>${esc(x.mat)}</li><li>Hand-finished, nickel-free and skin-friendly</li><li>Delivered in the Riyara jewellery box</li></ul>`
    + (x.sub === 'bangles' ? `<div class="opt-l">Bangle size</div><div class="sizes">${['2.2', '2.4', '2.6', '2.8'].map(s => `<button type="button" data-z="${s}" class="${s === qSize ? 'on' : ''}">${s}</button>`).join('')}</div>` : '');
  else if (isB) opts = `<ul class="spec"><li>Fabric: ${FABRICS[x.fab]}, hand-embroidered in our atelier</li><li>Made to order in 8 to 12 weeks, with three fittings</li><li>Colours, embroidery and dupatta can be personalised</li><li>Delivered in the Riyara gold-foil bridal box</li></ul>`;
  else opts = `<ul class="spec"><li>Fabric: ${FABRICS[x.fab] || 'Mixed'}</li><li>Ready to wear, or stitched to your measurements at no extra cost</li><li>Free alterations within 7 days</li></ul><div class="opt-l">Size</div><div class="sizes">${['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', 'Custom'].map(s => `<button type="button" data-z="${s}" class="${s === qSize ? 'on' : ''}">${s}</button>`).join('')}</div>`;
  $('#qTx').innerHTML = `<p class="eyebrow" style="margin:0">${label(x)}</p><h3>${esc(x.n)}</h3><div class="price">${isB ? 'from ' : ''}${fmt(qPrice())}${isB ? '<small>Made to order</small>' : ''}</div><p class="desc">${CATS[x.cat].desc}</p>${opts}<div class="qd-btns">`
    + (isB
      ? `<a class="btn wine full" href="${waLink(`Hello Riyara, I would like to book a bridal consultation for ${x.n} (${x.id}).`)}" target="_blank" rel="noopener">Book a bridal consultation</a><button class="btn ghost-d full" type="button" id="addB">Add to bag to enquire</button>`
      : `<button class="btn wine full" type="button" id="addB">Add to bag</button><a class="btn ghost-d full" href="${waLink(`Hello Riyara, I have a question about ${x.n} (${x.id}).`)}" target="_blank" rel="noopener">Ask on WhatsApp</a>`)
    + '</div>';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  qx = byId[b.dataset.open]; qSize = qx.sub === 'bangles' ? '2.4' : 'M'; qOpt = 'Unstitched';
  renderQV(); $('#qd').showModal();
});
$('#qTx').addEventListener('click', e => {
  const z = e.target.closest('[data-z]'), o = e.target.closest('[data-o]');
  if (z){ qSize = z.dataset.z; renderQV(); }
  if (o){ qOpt = o.dataset.o; renderQV(); }
  if (e.target.id === 'addB'){
    const opt = qx.cat === 'material' ? qOpt : qx.cat === 'bridal' ? 'Made to order, from'
      : qx.cat === 'jewellery' ? (qx.sub === 'bangles' ? 'Bangle size ' + qSize : JW_SUBS[qx.sub]) : 'Size ' + qSize;
    addBag(qx.id, opt, qPrice());
    $('#qd').close(); toast(`${qx.n} added to your bag`);
  }
});
$('#qClose').onclick = () => $('#qd').close();
$('#qd').addEventListener('click', e => { if (e.target === $('#qd')) $('#qd').close(); });

/* ---------- mobile menu */
function closeMenu(){ $('#drawerNav').classList.remove('open'); $('#menuBtn').setAttribute('aria-expanded', false); }
$('#menuBtn').onclick = () => { const o = $('#drawerNav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };
$('#drawerNav').addEventListener('click', e => { if (e.target.tagName === 'A') closeMenu(); });

/* ---------- reveal on scroll */
const io = 'IntersectionObserver' in window && !still ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } }), {rootMargin:'0px 0px -8% 0px'}) : null;
$$('.rv').forEach((el, i) => { if (io){ el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); } else el.classList.add('in'); });
}
