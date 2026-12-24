'use strict';
const $ = selector => document.querySelector(selector);
const {entries, categories} = window.journal;
const all = [...entries].sort((a,b) => b.date.localeCompare(a.date));
const columns = [...new Set([...categories,...all.map(p => p.category)])];
const tags = [...new Set(all.flatMap(p => p.tags))];
const homeTitle = document.title;
function el(type, text, attrs = {}) {
  const n = document.createElement(type);
  if (text != null) n.textContent = text;
  for (const [k,v] of Object.entries(attrs)) n.setAttribute(k,v);
  return n;
}
function filter(container, label, value, count) {
  const b = el('button',label,{'data-value':value,'aria-pressed':false});
  b.append(el('span',count,{'aria-hidden':true}));
  $(container).append(b);
}
filter('#categories','全部','',all.length);
for(const c of columns) filter('#categories',c,c,all.filter(p=>p.category===c).length);
for(const t of tags) filter('#tagButtons','#'+t,t,all.filter(p=>p.tags.includes(t)).length);

let category='',tag='';
function listURL(){
  const q = new URLSearchParams();
  if (category) q.set('category',category);
  if (tag) q.set('tag',tag);
  return '#work'+(q.size ? '?'+q : '');
}
function apply(c,t){
  category=c;tag=t;
  if(location.hash!==listURL()) history.pushState(null,'',listURL());
  display();
}
$('#categories').onclick = e=>{
  const b=e.target.closest('button');
  if (b) apply(b.dataset.value,b.dataset.value ? tag : '');
};
$('#tagButtons').onclick = e=>{
  const b=e.target.closest('button');
  if (b) apply(category,b.dataset.value===tag ? '' : b.dataset.value);
};
$('#reset').onclick=()=>apply('','');
function metadata(p){
  const m=el('div',null,{class:'meta'});
  m.append(el('span',p.category),el('time',p.date.replaceAll('-','.'),{class:'mono',datetime:p.date}));
  return m;
}
function card(p){
  const article=el('article',null,{class:'entry','data-id':p.id});
  const href=p.url || '#post/'+encodeURIComponent(p.id);
  if(p.cover){
    const link=el('a',null,{class:'cover',href,'aria-label':'打开'+p.title});
    link.append(el('img',null,{src:p.cover,alt:'',loading:'lazy'}));
    article.append(link);
  }
  const heading=el('h3'), title=el('a',p.title+' ',{href});
  title.append(el('span','↗',{'aria-hidden':true})); heading.append(title);
  const links=el('div',null,{class:'links'}), group=el('div');
  for(const t of p.tags){
    const b=el('button','#'+t);
    b.onclick=()=>{apply('',t);$('#work').scrollIntoView();$('#tagButtons [aria-pressed=true]').focus({preventScroll:true})};
    group.append(b);
  }
  links.append(group);
  if(p.notes) links.append(el('a','创作手记 ↗',{href:'#notes'}));
  article.append(metadata(p),heading,el('p',p.summary),links);
  return article;
}
function display(){
  const selected=all.filter(p=>(!category||p.category===category)&&(!tag||p.tags.includes(tag)));
  for(const b of document.querySelectorAll('#categories button')) b.setAttribute('aria-pressed',b.dataset.value===category);
  for(const b of document.querySelectorAll('#tagButtons button')) b.setAttribute('aria-pressed',b.dataset.value===tag);
  $('#count').textContent=category||tag ? '显示 '+selected.length+' / '+all.length+' 篇' : '共 '+all.length+' 篇';
  $('#reset').hidden=!category&&!tag;
  $('#entries').replaceChildren(...selected.map(card));
  if (!selected.length){
    const empty=el('div',null,{class:'empty'});
    const back=el('button','查看全部文章 ↗');
    back.onclick=()=>{apply('','');$('#categories button').focus()};
    const intros = {
      '摄影日记':'还没有发布照片。第一张照片和它背后的故事，会一起出现在这里。',
      '生活感想':'这里留给生活里值得记下来的一句话、一件事，或一篇长文。'
    };
    const msg=category && tag ? '「'+category+'」下还没有带 #'+tag+' 标签的文章。' : intros[category] || '「'+(category||tag)+'」还没有文章。';
    empty.append(el('p',msg),back); $('#entries').append(empty);
  }
}
const profile = $('#profileCard');
const about = $('#about');
const profileHash = about.hash;
let underneath;
about.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  underneath = {hash:location.hash, title:document.title};
  history.pushState({profileFrom: location.hash}, '', profileHash);
  route();
});
profile.addEventListener('click', e => {
  if(e.target !== profile) return;
  const r = profile.getBoundingClientRect();
  if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismissProfile();
});
function dismissProfile(){
  if(!profile.open) return;
  profile.close();
  if(history.state?.profileFrom !== undefined) history.back();
  else {
    history.replaceState(null, '', location.pathname + location.search);
    route();
    about.focus({preventScroll:true});
  }
}
profile.querySelector('.dismiss button').onclick = dismissProfile;
profile.addEventListener('cancel', e => { e.preventDefault(); dismissProfile(); });
function route(){
  if(location.hash === profileHash){
    if(!underneath){
      if(!$('#entries').childElementCount) display();
      underneath = {hash:'', title:homeTitle};
    }
    document.title='个人简介 — Yuxi 的个人博客';
    profile.showModal();
    profile.scrollTop=0;
    return;
  }
  if(profile.open) profile.close();
  if(underneath){
    const previous=underneath;
    underneath=null;
    if(previous.hash===location.hash){
      document.title=previous.title;
      return;
    }
  }
  const [part,query]=location.hash.slice(1).split('?');
  const id=part==='notes'?'glass':part.startsWith('post/')?part.slice(5):null;
  const p=all.find(row=>encodeURIComponent(row.id)===id);
  $('#home').hidden=!!p; $('#reading').hidden=!p;
  if(p){
    document.title=p.title+' — Yuxi 的个人博客';
    $('#reading .back').href=listURL();
    $('#post').replaceChildren(metadata(p));
    $('#post').classList.toggle('letter',p.id==='yuxi');
    $('#glassNotes').hidden=p.id!=='glass';
    if(p.id!=='glass'){
      $('#post').append(el('h1',p.title));
      if(p.byline) $('#post').append(el('div',p.byline,{class:'byline'}));
      const addPhoto = photo => {
        const frame=el('figure');
        frame.append(el('img',null,{src:photo.src,alt:photo.alt||'',loading:'lazy'}));
        if(photo.caption) frame.append(el('figcaption',photo.caption));
        $('#post').append(frame);
      };
      if(p.cover) addPhoto({src:p.cover,alt:p.alt});
      for(const part of p.body||[p.summary]){
        if(typeof part==='string') $('#post').append(el('p',part));
        else if(part && part.src) addPhoto(part);
      }
      if(p.id==='yuxi'){
        $('#post').append(el('div','ChatGPT · 这是那次长谈留给我的印象。',{class:'signature'}));
      }
      if (p.url) $('#post').append(el('a','打开项目 ↗',{href:p.url,class:'under'}));
    }
    window.scrollTo(0,0);
  } else {
    const params=new URLSearchParams(query);
    category=columns.includes(params.get('category'))?params.get('category'):'';
    tag=tags.includes(params.get('tag'))?params.get('tag'):'';
    document.title=homeTitle;display();
    if(part==='work'||part==='tags')$('#'+part).scrollIntoView();
    else if(part==='top')window.scrollTo(0,0);
  }
}
window.addEventListener('hashchange',route);
route();
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
function drawBranch(){
 const value = Number($('#bend').value), d = value * .76;
 $('output').value = value;
 let drawing = '';
 for (const side of [1,-1]) {
   drawing += `<g transform="translate(210 12) scale(${side} 1)" stroke="#224dc1" stroke-width="1.7">`;
   for (let j=0; j<6; j++){
     const t=j/6, x=178*(1-t)**.77, y=65+60*Math.sin(t*Math.PI/2), b=80*(1-t);
     drawing += `<path d="M0 0 Q${x*.44} ${y+d} ${x} ${y} Q${x*.82} ${y+53} ${b} ${y+9} Q${b*.2} ${y*.7} 0 0Z" fill="hsl(219 68% ${93-j%3*5}%)"/>`;
   }
   drawing += `<path d="M0 ${80+d} Q86 ${83+d} 162 73" fill="none"/>`;
   drawing += repeat(8,i=>{
     const u=(i+0.5)/8, x=172*u*(1-u)+162*u*u, y=(80+d)*(1-u)**2+2*(83+d)*u*(1-u)+73*u*u;
     return `<circle cx="${x}" cy="${y}" r="3.8" fill="#ffcf72"/>`;
   });
   drawing += '</g>';
 }
 $('#branches').innerHTML=drawing;
}
$('#bend').oninput = drawBranch;
drawBranch();

// Snow uses a fixed transparent canvas, kept outside pointer and focus handling.
(function snowfall(){
  const canvas=$('#weather'),ctx=canvas.getContext('2d'),btn=$('#flakes');
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  let preference=null;
  try {preference=localStorage.getItem('yuxi-snow')} catch {}
  let active=preference===null?!reduce.matches:preference==='on';
  let flakes=[],w,h,frame=0,last=0;
  function size(){
    const s=Math.min(devicePixelRatio||1,2);
    w=innerWidth;h=innerHeight;
    canvas.width=w*s;canvas.height=h*s;ctx.setTransform(s,0,0,s,0,0);
    flakes=Array.from({length:Math.min(125,Math.max(36,Math.floor(w*h/11100)))},(_,i)=>({
      x:Math.random()*w, y:Math.random()*h, z:Math.random(), offset:Math.random()*6.28, crystal:i%6===0
    }));
  }
  function paint(now){
    frame=requestAnimationFrame(paint);
    if(now-last<32)return;
    const dt=Math.min(.07,(now-last)/1000);last=now;
    ctx.clearRect(0,0,w,h);
    for(const f of flakes){
      f.y+=dt*(15+f.z*31);
      if(f.y>h+9){f.y=-9;f.x=Math.random()*w}
      const x=f.x+17*Math.sin(f.offset+now*.00066)+6*Math.sin(f.y/75);
      if(f.crystal){
        ctx.save();ctx.translate(x,f.y);ctx.rotate(f.offset+now*.00024);ctx.beginPath();
        const r=4+f.z*3;
        for(let j=0;j<6;j++){
          ctx.moveTo(0,0);ctx.lineTo(0,r);ctx.moveTo(-r*.32,r*.75);ctx.lineTo(0,r*.46);ctx.lineTo(r*.32,r*.75);
          ctx.rotate(Math.PI/3);
        }
        ctx.lineWidth=1;ctx.strokeStyle='rgba(79,140,230,.55)';ctx.stroke();ctx.restore();
      }else{
        ctx.beginPath();ctx.arc(x,f.y,.9+f.z*1.75,0,Math.PI*2);
        ctx.fillStyle='rgba(255,255,255,.9)';ctx.fill();
        ctx.lineWidth=.85;ctx.strokeStyle='rgba(100,151,233,.39)';ctx.stroke();
      }
    }
  }
  function update(){
    cancelAnimationFrame(frame);canvas.hidden=!active;
    btn.setAttribute('aria-pressed',active);btn.title=active?'关闭飘雪':'开启飘雪';
    if(active&&!document.hidden)frame=requestAnimationFrame(paint);
  }
  btn.onclick=()=>{active=!active;preference=active?'on':'off';
    try{localStorage.setItem('yuxi-snow',preference)}catch{} update()};
  reduce.addEventListener('change',()=>{if(preference===null){active=!reduce.matches;update()}});
  window.addEventListener('resize',size);document.addEventListener('visibilitychange',update);
  size();update();
})();
