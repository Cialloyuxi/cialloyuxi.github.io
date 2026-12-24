(()=>{
if(window.yuxiReady)return;
window.yuxiReady=true;
const $=s=>document.querySelector(s);
const card=$('#profileCard');
function openProfile(){
 if(!card.open)card.showModal();
 card.scrollTop=0;
}
function legacy(){
 const h=location.hash;
 if(h==='#profile') openProfile();
 if(location.pathname!=='/')return;
 const target={'#post/yuxi':'/posts/yuxi/','#notes':'/posts/glass/','#post/glass':'/posts/glass/','#post/test':'/posts/test/','#work':'/archive/','#tags':'/archive/'}[h];
 if(target) location.replace(target);
 if(h.startsWith('#work?'))location.replace('/archive/?'+h.slice(6));
}
legacy();
window.addEventListener('hashchange',legacy);
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
 if(a.origin===location.origin && a.pathname==='/about/' && a.textContent.trim()==='个人简介'){
  e.preventDefault();e.stopPropagation();openProfile();
 }
},true);
card.querySelector('.dismiss button').onclick=()=>card.close();
card.onclick=e=>{if(e.target===card)card.close()};
card.addEventListener('close',()=>{if(location.hash==='#profile')history.replaceState(null,'',location.pathname+location.search)});
function setupBranch(){
 if(!$('#bend'))return;
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
function drawBranch(){
 const value = Number($('#bend').value), d = value * .76;
 $('.branch-study output').value = value;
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


}
setupBranch();
document.addEventListener('swup:page:view',setupBranch);
document.addEventListener('swup:content:replace',setupBranch);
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

})();
