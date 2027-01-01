'use strict';
(async () => {
 const $ = id => document.getElementById(id), params = new URLSearchParams(location.search), b = params.get('b') || '', a = params.get('a'), box = $('reader');
 const link = (id) => 'read.html?' + new URLSearchParams({ b, ...(id ? { a:id } : {}), ...(params.get('l') === 'en' ? {l:'en'} : {}) });
 const el = (tag, text, parent) => { const n = document.createElement(tag); n.textContent = text; if (parent) parent.append(n); return n; };
 $('toc').href = link(); $('bibliography').href = 'books.html#/r/' + encodeURIComponent(b);
 let size = Math.min(30,Math.max(15,Number(localStorage.getItem('reader-size')) || 19));
 const apply = () => { document.documentElement.style.setProperty('--size',size+'px'); document.documentElement.dataset.theme = localStorage.getItem('reader-theme') || ''; document.body.className = localStorage.getItem('reader-font') || '';  };
 $('smaller').onclick=()=>{size=Math.max(15,size-1);localStorage.setItem('reader-size',size);apply()}; $('larger').onclick=()=>{size=Math.min(30,size+1);localStorage.setItem('reader-size',size);apply()}; $('font').onclick=()=>{localStorage.setItem('reader-font',localStorage.getItem('reader-font')==='kai'?'':'kai');apply()}; $('theme').onclick=()=>{const themes=['','white','sepia','night'];localStorage.setItem('reader-theme',themes[(themes.indexOf(localStorage.getItem('reader-theme')||'')+1)%themes.length]);apply()}; apply();
 if (!/^[\w*-]+$/.test(b)) { box.textContent='找不到這本書。'; return; }
 try {
  const response=await fetch('data/reader-'+(b.startsWith('n') ? 'nee' : 'lee')+'.json'); if(!response.ok) throw Error(); const book=(await response.json()).books[b]; if(!book){box.textContent='找不到這本書。';return} box.replaceChildren(); const collection=el('div',book.collection === 'nee' ? '倪柝聲文集' : '李常受文集',box); collection.className='collection'; el('h1',book.title,box);
  if(!a){const list=el('ol','',box);list.className='chapters'; for(const chapter of book.chapters){const li=el('li','',list);if(chapter.has_content){const anchor=el('a',chapter.title,li);anchor.href=link(chapter.id)}else el('span',chapter.title+'（無內文）',li)} if(!book.chapters.length)el('p','這本書目前沒有篇目。',box);return}
  const index=book.chapters.findIndex(c=>c.id===a); if(index<0){el('p','找不到這篇文章。',box);return} const ch=book.chapters[index];el('h2',ch.title,box);
  const readable=book.chapters.filter(c=>c.has_content), position=readable.findIndex(c=>c.id===a); if(position>0){$('prev').href=link(readable[position-1].id);$('prev').removeAttribute('aria-disabled')}if(position>=0 && position<readable.length-1){$('next').href=link(readable[position+1].id);$('next').removeAttribute('aria-disabled')}
  const r=await fetch('/api/content/article?id='+encodeURIComponent(a),{cache:'no-store'});
  if(r.status===401){const lock=el('section','',box);lock.className='locked';el('p','登入後閱讀',lock);const buttons=el('div','',lock);buttons.className='login';for(const [provider,label] of [['google','Google 登入'],['line','LINE 登入']]){const x=el('a',label,buttons);x.href='/api/auth/'+provider+'/start?next='+encodeURIComponent(location.pathname+location.search)}return}
  if(r.status===404){el('p','這一篇還沒有放入',box);return}if(!r.ok)throw Error();const article=await r.json();const doc=el('div','',box);doc.className='doc';
  for(const p of article.paragraphs || []){
   const tag=({heading:'h3',para:'p',quote:'blockquote',pre:'pre',list:'div',table:'div'})[p.type]||'p';
   const node=el(tag,'',doc), text=typeof p.text === 'string' ? p.text : '';
   const refs=(Array.isArray(p.refs) ? p.refs : []).filter(x=>typeof x==='string' && x.length).sort((x,y)=>y.length-x.length);
   let pos=0;
   while(pos<text.length){
    let at=text.length, match='';
    for(const ref of refs){const i=text.indexOf(ref,pos);if(i>=0 && (i<at || (i===at && ref.length>match.length))){at=i;match=ref}}
    node.append(document.createTextNode(text.slice(pos,at)));
    if(!match)break;
    const mark=el('span',match,node);mark.className='vr';pos=at+match.length;
   }
  }
 }catch(e){box.replaceChildren();el('p','目前無法載入，請稍後再試。',box)}
})();
