// 前後端共用：只把運算子解讀為語法，詞句保持一般文字。
export function parseQuery(input) {
 if (typeof input !== 'string' || input.length > 200) throw Error('請輸入不超過 200 字的搜尋詞句');
 const tokens = []; const re = /\s+|"[^"]*"|「[^」]*」|[()|+\-]|[^\s()|+\-"「」]+/gu; let m, end=0;
 while ((m=re.exec(input))) { if(m.index!==end) throw Error('引號或搜尋語法不完整'); end=re.lastIndex; if(!/^\s+$/.test(m[0])) tokens.push(m[0]); }
 if(end!==input.length || tokens.length>64) throw Error('搜尋詞句過長或引號不完整');
 let i=0, count=0;
 const kind=t=> t==='或'||/^OR$/i.test(t)||t==='|'?'or':t==='且'||/^AND$/i.test(t)||t==='+'?'and':t==='不含'||t==='-'?'not':t;
 function atom(){let t=tokens[i++]; if(!t)throw Error('請輸入搜尋詞句'); if(kind(t)==='not')return {type:'not', child:atom()}; if(t==='('){let n=or();if(tokens[i++]!==')')throw Error('括號不完整');return n;} if(['or','and',')'].includes(kind(t)))throw Error('搜尋語法不完整'); if((t[0]==='"'&&t.at(-1)==='"')||(t[0]==='「'&&t.at(-1)==='」'))t=t.slice(1,-1); t=t.normalize('NFKC').toLowerCase(); if(!t.trim()||++count>20)throw Error('搜尋詞句不可為空，最多 20 個詞');return {type:'term',value:t};}
 function and(){let n=atom();while(i<tokens.length && tokens[i]!==')' && kind(tokens[i])!=='or'){if(kind(tokens[i])==='and')i++;n={type:'and',left:n,right:atom()};}return n;}
 function or(){let n=and();while(kind(tokens[i])==='or'){i++;n={type:'or',left:n,right:and()};}return n;}
 const root=or();if(i!==tokens.length)throw Error('括號不完整');if(!positiveTerms(root).length)throw Error('請至少輸入一個要尋找的詞'); return root;
}
export function positiveTerms(n, negative=false){if(n.type==='term')return negative?[]:[n.value];if(n.type==='not')return positiveTerms(n.child,!negative);return [...positiveTerms(n.left,negative),...positiveTerms(n.right,negative)];}
export function matchesQuery(n,text){text=String(text).normalize('NFKC').toLowerCase();function walk(x){if(x.type==='term')return text.includes(x.value);if(x.type==='not')return !walk(x.child);return x.type==='and'?walk(x.left)&&walk(x.right):walk(x.left)||walk(x.right);}return walk(n);}
