'use strict';
const el=id=>document.getElementById(id), q=el('query'), topic=el('topic');
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const lessons=Array.from(el('lessons').children);
const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
let forceGuides=false, items=[], fields=[], texts=[], matches=[], limit=0, loaded=false, failed=false;
const state=new URLSearchParams(location.search);
let reference=state.get('view')==='fields', chosen=state.get('category')||'';
q.value=state.get('q')||'';
function categories(){
 const names=reference?items.map(i=>i.cat):lessons.map(i=>i.dataset.topic);
 topic.replaceChildren(new Option('All categories',''));
 for(const name of new Set(names))topic.add(new Option(name,name));
 topic.value=chosen;
 if(topic.selectedIndex<0)topic.value='';
}
function showMore(){
 const end=Math.min(limit+30,matches.length);
 for(;limit<end;limit++){
  const {item,rows}=matches[limit], box=document.createElement('details'), title=node('summary','');
  title.append(node('small',item.cat),node('strong',item.name+' · '+rows.length+(rows.length===1?' field':' fields')));
  box.append(title);
  box.addEventListener('toggle',()=>{
   if(!box.open||box.children.length>1)return;
   if(item.sub){const sub=node('div',item.sub);sub.className='steps';box.append(sub)}
   for(const [path,id] of rows){
    const [label,note,unit,min,max,when,shared,unverified,toggle]=fields[id],div=node('div','');
    div.className='field';
    div.append(node('span',path),node('p',''));
    div.lastChild.append(node('b',texts[label]));
    const meta=[toggle?'On / Off':min!=null&&max!=null?min+' to '+max:'',texts[unit],texts[when]?'Applies: '+texts[when]:'',shared?'Shared':'',unverified?'Effect unverified':''].filter(Boolean);
    if(meta.length)div.append(node('span',meta.join(' · ')));
    if(texts[note])div.append(node('p',texts[note]));
    box.append(div);
   }
  });
  el('results').append(box);
 }
 el('more').hidden=limit>=matches.length;
}
function render(){
 const words=clean(q.value).split(' ').filter(Boolean);
 const has=s=>words.every(w=>s.includes(w));
 const params=new URLSearchParams();
 if(q.value)params.set('q',q.value);
 if(reference)params.set('view','fields');
 if(chosen)params.set('category',chosen);
 history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
 let n=0;
 for(const lesson of lessons){
  lesson.hidden=(!reference&&chosen&&lesson.dataset.topic!==chosen)||!has(clean(lesson.textContent));
  if(!lesson.hidden)n++;
 }
 matches=[];
 for(const item of items){
  if(reference&&chosen&&item.cat!==chosen)continue;
  const missing=words.filter(w=>!item.search.includes(w));
  const rows=missing.length?item.rows.filter(([path,id,key])=>missing.every(w=>key.includes(w))):item.rows;
  if(rows.length)matches.push({item,rows,rank:item.search.includes(clean(q.value))?0:missing.length+1});
 }
 if(words.length)matches.sort((a,b)=>a.rank-b.rank);
 el('how').textContent='How-to guides ('+n+')';
 el('ref').textContent='Field reference'+(loaded?' ('+matches.length+')':'');
 const auto=!reference&&!n&&!chosen&&matches.length>0;
 if(auto && !forceGuides){switchView(true);return}
 const active=reference;
 el('how').setAttribute('aria-pressed',String(!active));el('ref').setAttribute('aria-pressed',String(active));
 el('lessons').hidden=active;el('results').hidden=!active;el('results').replaceChildren();limit=0;el('more').hidden=true;
 if(active)showMore();
 el('count').textContent=failed?'Field index unavailable. Reload to retry. The walkthroughs still work.':active&&!loaded?'Loading the field index…':active&&matches.length?(auto?'Showing field matches. ':'')+matches.length+' items · Expand an item to see matching settings.':!active&&n?'Choose a walkthrough to see the steps.':'No matches here. Try the other tab or clear the category.';
}
function switchView(v){reference=v;chosen='';categories();render()}
el('how').onclick=()=>{forceGuides=true;switchView(false)};
el('ref').onclick=()=>switchView(true);
el('more').onclick=showMore;
el('clear').onclick=()=>{q.value='';switchView(false);q.focus()};
topic.onchange=()=>{chosen=topic.value;render()};
let timer;
q.oninput=()=>{forceGuides=false;clearTimeout(timer);timer=setTimeout(render,120)};
for(const b of el('suggest').children)b.onclick=()=>{q.value=b.textContent;switchView(false)};
categories();render();
(async()=>{
 const res=await fetch('f8-026.dat');
 if(!res.ok)throw Error('Index unavailable');
 const data=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).json();
 [texts,fields]=data;
 const keys=fields.map(([name,note])=>clean(texts[name]+' '+texts[note]));
 items=data[2].map(([cat,name,sub,groups])=>{
  const rows=[];
  for(const [a,b,ids] of groups){
   const path=[...new Set([texts[a],texts[b]])].filter(Boolean).join(' → ');
   const key=clean(path)+' ';
   for(const id of ids)rows.push([path,id,key+keys[id]]);
  }
  return {cat,name,sub,search:clean([cat,name,sub].join(' '))+' '+clean(name).replaceAll(' ',''),rows};
 });
 loaded=true;categories();render();
})().catch(err=>{failed=true;console.error(err);render()});

