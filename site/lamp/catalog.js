// 會所目錄：臺中照四大區、照顧區排，其餘照縣市排；有 3D 模型的標出來
const Catalog = (() => {
  const q = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), norm = s => s.replaceAll('臺', '台').replaceAll('巿', '市'), byTc = new Map(activeHalls.filter(h => h.tc).map(h => [h.tc, h])), D = '零一二三四五六七八九', num = n => (n < 10 ? D[n] : (n >= 20 ? D[Math.floor(n / 10)] : '') + '十' + (n % 10 ? D[n % 10] : '')) + '會所', of = new Map();
  for (const g of tcGroups) for (const id of g.venueIds) { const h = byTc.get(id); if (h) of.set(h.id, [...(of.get(h.id) || []), g]); }
  const big = g => g.region.replace('區', '大區'), words = a => (of.get(a.id) || []).flatMap(g => [g.region, big(g), g.careZone + '照顧區', g.name, num(g.number), g.districts]), line = a => of.has(a.id) ? `<small>${of.get(a.id).map(g => `${big(g)}・${num(g.number)}・${g.careZone}照顧區`).join('／')}</small>` : '';
  const ORDER = ['基隆市', '台北市', '新北市', '桃園市', '新竹市', '新竹縣', '苗栗縣', '台中市', '彰化縣', '南投縣', '雲林縣', '嘉義市', '嘉義縣', '台南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣', '澎湖縣', '金門縣', '連江縣'], city = a => { const s = norm(a.addr[0] + ' ' + a.names.join(' ')); return ORDER.map(c => [s.indexOf(c), c]).filter(x => x[0] >= 0).sort((x, y) => x[0] - y[0]).map(x => x[1])[0] || '其他'; }, rank = c => (ORDER.indexOf(c) + 99) % 99;
  const item = a => `<button class="rk" data-go="${a.id}"><span>${esc(a.names[0])}${MODEL[a.id]?.status === "historical" ? '（舊址待核）' : MODEL[a.id]?.status === 'address-unverified' ? '（地址待核）' : MODEL[a.id]?.status === 'venue-unverified' ? '（聚會位置待核）' : ''}<small>${esc(a.addr[0])}</small></span><em>${visits[a.id] ? '✦' : ''}${MODEL[a.id]?.noLocation?'<small>場址待核卡</small>':MODEL[a.id] ? '<small>3D 模型</small>' : ''}</em></button>`;
  let tab = 'model'; const show_ = s => s.replaceAll('台', '臺');
  // 飛到一個會所：模型多大，就退多遠
  function visitHall(id) {
    const a = activeHalls.find(h => h.id === id), M = MODEL[id]; q('catalog').close(); if(M?.noLocation)return Social.open(id);if (mode !== 1) show(1); cancel(); if (!ready) return; const size = M ? Math.max(28, M.w, M.d, M.box ? M.box[1] - M.box[0] : 0, M.box ? M.box[3] - M.box[2] : 0, (M.h || 24) * 1.2) : 36;
    fly([a.x, a.y], Math.max(16.6, 18.1 - Math.log2(size / 36)), 58, M ? -M.angle - 18 : -18); const r_ = route; setTimeout(() => { if (r_ === route) tip(M?.status === 'historical' ? a.names[0] + '（歷史舊址，現行聚會地址待核）' : M?.status === 'address-unverified' ? a.names[0] + '（此處為已見招牌外觀，現行聚會地址待核）' : M?.status === 'venue-unverified' ? a.names[0] + '（公布地址已核對，實際聚會位置待核）' : a.names[0] + '，點燈臺可以打卡、禱告、看評論'); }, 3600);
  }
  function visitArea(L, whole) {
    q('catalog').close(); if (mode !== 1) show(1); cancel(); if (!ready) return; if (whole) return home(); L=L.filter(a=>!MODEL[a.id]?.noLocation);if(!L.length)return tip('場址待核');const X = L.map(a => a.x), Y = L.map(a => a.y);
    m.fitBounds([[Math.min(...X), Math.min(...Y)], [Math.max(...X), Math.max(...Y)]], { padding: { top: 120, bottom: 50, left: 40, right: 74 }, maxZoom: 14.5, pitch: 40, bearing: 0, duration: 2600 });
  }
  const PIC = { fx: 'fx0.jpg', xj: 'xj0.jpg', tp: 'tp0.jpg', zy: 'zy0.jpg', nantou: 'nt.jpg' };
  function list() {
    const k = norm(q('cat-q').value.trim()), hit = a => !k || norm([...a.names, ...a.addr, ...words(a)].join(' ')).includes(k), out = [], seen = new Set(); q('cat-tab').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === tab)); q('nearby').hidden = tab !== 'hall'; let unit = '處會所';
    if (tab === 'model') { unit = '筆模型與待核資料'; const L = activeHalls.filter(a => MODEL[a.id] && (hit(a) || norm(MODEL[a.id].title).includes(k))); L.forEach(a => seen.add(a)); if (L.length) out.push(`<div class="mods">${L.map(a => { const M = MODEL[a.id]; return `<button data-go="${a.id}"><img loading="lazy" alt="" src="/lampstand/${M.img || PIC[M.id]}"><span>${esc(M.title)}<small>${M.noLocation?'場址待核':show_(city(a))}</small></span></button>`; }).join('')}</div>`); }
    else if (tab === 'area') {
      unit = '個地區'; const row = (n, L, i, sub) => { const lit = L.filter(a => Social.of(a.id) || visits[a.id]).length; seen.add(n); return `<button class="rk" data-area="${i}"><span>${n}<small>${sub || ''}${L.length} 處會所${lit ? `，${lit} 處已點亮` : ''}</small></span></button>`; }, A = [['全臺灣', activeHalls, 1]], M = new Map(); for (const a of activeHalls) M.set(city(a), [...(M.get(city(a)) || []), a]);
      for (const c of [...M.keys()].sort((a, b) => rank(a) - rank(b))) { A.push([show_(c), M.get(c)]); if (c === '台中市') for (const R of ['南區', '北區', '西區', '中區']) { const L = [...new Set(tcGroups.filter(g => g.region === R).flatMap(g => g.venueIds.map(id => byTc.get(id))).filter(Boolean))]; if (L.length) A.push([`臺中・${R.replace('區', '大區')}`, L]); } }
      A.forEach((x, i) => { if (!k || norm(x[0]).includes(k)) out.push(row(x[0], x[1], i)); }); list.A = A;
    } else {
      for (const R of ['南區', '北區', '西區', '中區']) { const G = tcGroups.filter(g => g.region === R).map(g => [g, g.venueIds.map(id => byTc.get(id)).filter(a => a && hit(a))]).filter(x => x[1].length); if (!G.length) continue; out.push(`<h3>臺中市・${R.replace('區', '大區')}</h3>`); for (const [g, L] of G) { L.forEach(a => seen.add(a)); out.push(`<p class="grp">${num(g.number)}・${esc(g.careZone)}照顧區<small>${esc(g.districts)}</small></p>`, ...L.map(item)); } }
      const M = new Map(); for (const a of activeHalls) if (!of.has(a.id) && hit(a)) M.set(city(a), [...(M.get(city(a)) || []), a]); for (const c of [...M.keys()].sort((a, b) => rank(a) - rank(b))) { M.get(c).forEach(a => seen.add(a)); out.push(`<h3>${show_(c)}</h3>`, ...M.get(c).map(item)); }
    }
    q('cat-n').textContent = `${seen.size} ${unit}`; q('cat-list').innerHTML = out.join('') || '<p>沒有符合的，換個字找找看。</p>'; q('cat-list').scrollTop = 0;
    q('cat-list').querySelectorAll('[data-go]').forEach(b => b.onclick = () => visitHall(b.dataset.go)); q('cat-list').querySelectorAll('[data-area]').forEach(b => b.onclick = () => visitArea(list.A[b.dataset.area][1], list.A[b.dataset.area][2]));
  }
  q('cat-q').oninput = list; q('cat-tab').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { tab = b.dataset.tab; list(); } }; q('cat').onclick = () => { endPilot(); cancel(); list(); q('catalog').showModal(); };
  return { words, line, city };
})();
