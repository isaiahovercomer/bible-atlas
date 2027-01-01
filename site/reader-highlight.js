// Render both kinds of annotation from offsets, without interpreting article text as HTML.
export function renderParagraph(document, node, text, refs, terms) {
 const ranges=[];
 function collect(words, kind, ignoreCase) {
  const haystack=ignoreCase ? text.toLowerCase() : text;
  for(const word of words || []) {
   if(typeof word!=='string' || !word.length) continue;
   const needle=ignoreCase ? word.toLowerCase() : word;
   let from=0, at;
   while((at=haystack.indexOf(needle,from))!==-1) {
    ranges.push({start:at,end:at+needle.length,kind}); from=at+1;
   }
  }
 }
 collect(Array.isArray(refs)?refs:[], 'ref', false);
 collect(terms, 'term', true);
 const points=[...new Set([0,text.length,...ranges.flatMap(r=>[r.start,r.end])])].sort((a,b)=>a-b);
 for(let i=0;i<points.length-1;i++) {
  const start=points[i], end=points[i+1], active=ranges.filter(r=>r.start<=start&&r.end>=end);
  let parent=node;
  if(active.some(r=>r.kind==='ref')) { parent=document.createElement('span'); parent.className='vr'; node.append(parent); }
  if(active.some(r=>r.kind==='term')) { const mark=document.createElement('mark'); mark.textContent=text.slice(start,end); parent.append(mark); }
  else parent.append(document.createTextNode(text.slice(start,end)));
 }
}
