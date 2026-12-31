// 會所目錄：臺中照四大區、照顧區排，其餘照縣市排；有 3D 模型的標出來
const Catalog = (() => {
  const q = s => document.getElementById(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';'), norm = s => s.replaceAll('臺', '台').replaceAll('巿', '市'), byTc = new Map(halls.filter(h => h.tc).map(h => [h.tc, h])), D = '零一二三四五六七八九', num = n => (n < 10 ? D[n] : (n >= 20 ? D[Math.floor(n / 10)] : '') + '十' + (n % 10 ? D[n % 10] : '')) + '會所', of = new Map();
  for (const g of tcGroups) for (const id of g.venueIds) { const h = byTc.get(id); if (h) of.set(h.id, [...(of.get(h.id) || []), g]); }
  const big = g => g.region.replace('區', '大區'), words = a => (of.get(a.id) || []).flatMap(g => [g.region, big(g), g.careZone + '照顧區', g.name, num(g.number), g.districts]), line = a => of.has(a.id) ? `<small>${of.get(a.id).map(g => `${big(g)}・${num(g.number)}・${g.careZone}照顧區`).join('／')}</small>` : '';
  const ORDER = ['基隆市', '台北市', '新北市', '桃園市', '新竹市', '新竹縣', '苗栗縣', '台中市', '彰化縣', '南投縣', '雲林縣', '嘉義市', '嘉義縣', '台南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣', '澎湖縣', '金門縣', '連江縣'], city = a => { const s = norm(a.addr[0] + ' ' + a.names.join(' ')); return ORDER.map(c => [s.indexOf(c), c]).filter(x => x[0] >= 0).sort((x, y) => x[0] - y[0]).map(x => x[1])[0] || '其他'; }, rank = c => (ORDER.indexOf(c) + 99) % 99;
  const item = a => `<button class="rk" data-go="${a.id}"><span>${esc(a.names[0])}<small>${esc(a.addr[0])}</small></span><em>${visits[a.id] ? '✦' : ''}${MODEL[a.id] ? '<small>3D 模型</small>' : ''}</em></button>`;
  function list() {
    const k = norm(q('cat-q').value.trim()), r = q('cat-r').value, hit = a => !k || norm([...a.names, ...a.addr, ...words(a)].join(' ')).includes(k), out = [], seen = new Set();
    if (r === '3d') for (const a of halls) { if (MODEL[a.id] && hit(a)) { seen.add(a); out.push(item(a)); } }
    else {
      for (const R of ['南區', '北區', '西區', '中區']) { if (r && r !== R) continue; const G = tcGroups.filter(g => g.region === R).map(g => [g, g.venueIds.map(id => byTc.get(id)).filter(a => a && hit(a))]).filter(x => x[1].length); if (!G.length) continue; out.push(`<h3>台中市・${R.replace('區', '大區')}</h3>`); for (const [g, L] of G) { L.forEach(a => seen.add(a)); out.push(`<p class="grp">${num(g.number)}・${esc(g.careZone)}照顧區<small>${esc(g.districts)}</small></p>`, ...L.map(item)); } }
      if (!r || r === 'other') { const M = new Map(); for (const a of halls) if (!of.has(a.id) && hit(a)) M.set(city(a), [...(M.get(city(a)) || []), a]); for (const c of [...M.keys()].sort((a, b) => rank(a) - rank(b))) { M.get(c).forEach(a => seen.add(a)); out.push(`<h3>${c}</h3>`, ...M.get(c).map(item)); } }
    }
    q('cat-n').textContent = `${seen.size} 處`; q('cat-list').innerHTML = out.join('') || '<p>沒有符合的會所。</p>'; q('cat-list').scrollTop = 0;
    q('cat-list').querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const a = halls.find(h => h.id === b.dataset.go), M = MODEL[a.id]; q('catalog').close(); cancel(); const size = M ? Math.max(28, M.w, M.d, M.box ? M.box[1] - M.box[0] : 0, M.box ? M.box[3] - M.box[2] : 0, (M.h || 24) * 1.2) : 36; fly([a.x, a.y], Math.max(16.6, 18.1 - Math.log2(size / 36)), 58, M ? -M.angle - 18 : -18); const r_ = route; setTimeout(() => { if (r_ === route) tip(a.names[0] + '，點燈臺可以打卡、禱告、看評論'); }, 3600); });
  }
  q('cat-q').oninput = list; q('cat-r').onchange = list; q('cat').onclick = () => { endPilot(); cancel(); list(); q('catalog').showModal(); };
  return { words, line, city };
})();
