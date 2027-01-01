{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const money = n => new Intl.NumberFormat('en-CA', { style: 'currency', currency: SHOP.currency }).format(n);
  const off = p => Math.round((1 - p.price / p.was) * 100);
  const art = (id, cls = 'aspect-square w-full') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#${id}"/></svg>`;
  const burst = (inner, n = 14) => {
    const pts = Array.from({ length: n * 2 }, (_, i) => { const r = i % 2 ? 42 : 50, a = Math.PI * i / n; return `${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`; }).join(' ');
    return `<div class="relative grid aspect-square -rotate-8 place-items-center text-center text-white"><svg class="absolute inset-0 fill-brand" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${pts}"/></svg><p class="relative grid leading-none font-bold">${inner}</p></div>`;
  };
  const deptName = id => DEPARTMENTS.find(d => d.id === id).name;

  /* Offers, biggest saving first */
  const offers = PRODUCTS.filter(p => p.was).sort((a, b) => off(b) - off(a));
  const big = (n, cls) => `<b class="font-head font-normal ${cls}">${n}%</b>`;
  $('hero-burst').innerHTML = burst(`<span class="text-sm">Up to</span>${big(off(offers[0]), 'text-[clamp(1.4rem,3vw,2.25rem)]')}<span class="text-sm">off</span>`, 18);
  $('offer-list').innerHTML = offers.map(p => `<li class="relative grid grid-cols-[35%_1fr] items-center gap-3 rounded-lg bg-white p-3.5"><div class="absolute -top-2 -left-1.5 z-10 w-14">${burst(`${big(off(p), 'text-base')}<span class="text-xs">off</span>`)}</div>${art(p.art)}<div class="min-w-0"><h3 class="text-lg">${esc(p.name)}</h3><p class="text-sm">${esc(p.unit)}, ${esc(deptName(p.dept))}</p>
    <p class="mt-1 flex flex-wrap items-baseline gap-x-2 font-head text-2xl text-brand-dark">${money(p.price)} <s class="font-sans text-sm font-bold text-leaf"><span class="sr-only">Was </span>${money(p.was)}</s></p></div></li>`).join('');
  const now = new Date(), end = new Date(now);
  end.setDate(now.getDate() + (SHOP.offersEnd - now.getDay() + 7) % 7);
  $('offer-end').textContent = `Until ${new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric' }).format(end)}, while stock lasts.`;

  /* Departments */
  const bg = { food: 'bg-white', 'personal-care': 'bg-rose', 'household-care': 'bg-sky' };
  $('departments').innerHTML = DEPARTMENTS.map(d => `<section class="py-7 md:py-9 ${bg[d.id] || 'bg-white'}" id="${esc(d.id)}"><div class="mx-auto max-w-6xl px-4"><div class="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"><h2 class="text-[clamp(1.6rem,3vw,2.25rem)]">${esc(d.name)}</h2><p>${esc(d.text)}</p></div>
    <ul class="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">${PRODUCTS.filter(p => p.dept === d.id && !p.was).map(p => `<li class="flex flex-col rounded-lg p-3 ${d.id === 'food' ? 'bg-[#f0f9d2]' : 'bg-white'}">${art(p.art, 'mx-auto mb-2 aspect-square w-3/4 max-w-28')}<h3>${esc(p.name)}</h3><p class="text-sm">${esc(p.unit)}</p><p class="mt-auto pt-1.5 font-head text-xl">${money(p.price)}</p></li>`).join('')}</ul></div></section>`).join('');

  /* Shop details */
  document.querySelectorAll('[data-shop]').forEach(el => { el.textContent = SHOP[el.dataset.shop]; });
  document.querySelectorAll('[data-link=phone]').forEach(a => { a.href = 'tel:' + SHOP.phone.replace(/[^\d+]/g, ''); });
  document.querySelector('[data-link=email]').href = 'mailto:' + SHOP.email;
  document.title = `${SHOP.name}, your neighbourhood grocery store`;
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], today = now.getDay(), clock = now.toTimeString().slice(0, 5), h = SHOP.hours[today];
  $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr class="border-t border-leaf/30${d === today ? ' font-extrabold' : ''}"><th class="py-1.5 text-left" scope="row">${DAYS[d]}${d === today ? ' (today)' : ''}</th><td class="py-1.5 text-right whitespace-nowrap tabular-nums">${SHOP.hours[d] ? SHOP.hours[d].join(' to ') : 'Closed'}</td></tr>`).join('');
  $('today').textContent = h ? (clock < h[1] ? `Open today, ${h.join(' to ')}` : 'Closed now, see opening hours') : 'Closed today';

  /* Map: a live Google Map once the real address is set */
  const place = encodeURIComponent(SHOP.mapQuery || SHOP.address);
  $('directions').href = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
  if (SHOP.mapQuery) {
    const f = Object.assign(document.createElement('iframe'), { src: `https://www.google.com/maps?q=${place}&output=embed`, title: `Map showing ${SHOP.name}`, loading: 'lazy', className: 'absolute inset-0 size-full border-0' });
    $('map').replaceChildren(f);
  }

  /* Stall drawing: awning, posts and crates filled from the product drawings */
  const at = (id, x, y, s, r = 0) => `<use href="#${id}" x="${x}" y="${y}" width="${s}" height="${s}" transform="rotate(${r} ${x + s / 2} ${y + s / 2})"/>`;
  const crate = (x, y, w, id, size, n) => {
    const gap = (w - size) / (n - 1);
    return Array.from({ length: n - 1 }, (_, i) => at(id, x + gap * (i + .5), y - size * .82, size, i % 2 ? 9 : -9)).join('') + Array.from({ length: n }, (_, i) => at(id, x + gap * i, y - size * .46, size, i % 2 ? -7 : 7)).join('')
      + `<rect x="${x - 6}" y="${y}" width="${w + 12}" height="62" rx="5" fill="#c98243"/><path d="M${x - 6} ${y + 31}h${w + 12}" stroke="#9a5c26" stroke-width="4"/><path d="M${x + 6} ${y}v62M${x + w - 6} ${y}v62" stroke="#9a5c26" stroke-width="7"/>`;
  };
  const row = (ids, y, s) => ids.map((id, i) => at(id, 100 + i * 88, y - s + 4, s)).join('');
  $('stall').innerHTML = `<rect x="62" y="90" width="16" height="410" fill="#8a4f22"/><rect x="642" y="90" width="16" height="410" fill="#8a4f22"/><rect x="78" y="90" width="564" height="396" fill="#0f3d1e"/>
    ${row(['shampoo', 'laundry', 'towels', 'milk', 'handwash', 'spray'], 262, 84)}<rect x="60" y="262" width="600" height="12" fill="#8a4f22"/>
    ${crate(92, 424, 170, 'tomato', 72, 4)}${crate(283, 424, 156, 'apple', 76, 4)}${crate(460, 424, 170, 'orange', 72, 4)}<rect x="48" y="484" width="624" height="22" rx="4" fill="#8a4f22"/>
    <rect x="34" y="26" width="652" height="18" rx="6" fill="#0f3d1e"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 80} 40h80v84a40 40 0 01-80 0z" fill="${i % 2 ? '#fff' : '#f0432a'}"/>`).join('')}`;
}
