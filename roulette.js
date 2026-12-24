// A point at distance d from the center of a circle rolling inside a larger one.
function drawRoulette(canvas,N,pen,phase=0) {
 const ctx=canvas.getContext('2d'), w=canvas.width,h=canvas.height;
 const s=Math.min(w,h);
 const q=N%3===0?2:3;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const turns=q/gcd(N,q);
 const R=N, r=q, d=r*pen/100;
 const bg=ctx.createRadialGradient(.5*w,.5*h,0,.5*w,.5*h,s*.85);
 bg.addColorStop(0,'#163879');bg.addColorStop(.67,'#0f295b');bg.addColorStop(1,'#081734');
 ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(w/2,h/2);
 ctx.strokeStyle='#94beef40';ctx.lineWidth=s*.001;
 for(let j=1;j<=8;j++){
  ctx.beginPath();ctx.arc(0,0,s*j*.075,0,Math.PI*2);ctx.stroke();
 }
 for(let i=0;i<28;i++){
   ctx.rotate(Math.PI/14);ctx.beginPath();ctx.moveTo(0,s*.31);ctx.lineTo(0,s*1.4);ctx.stroke();
 }
 const scale=.45*s/(R-r+d);
 const points=180*N;
 const wheel=Array.from({length:points+1},(_,j)=>{
   const a=j/points*turns*2*Math.PI, b=a*(R-r)/r;
   return [(R-r)*Math.cos(a),(R-r)*Math.sin(a),Math.cos(b),-Math.sin(b)];
 });
 for(let k=0;k<26;k++){
  const t=k/25, len=d*(1-.69*t);
  ctx.save();ctx.rotate(-Math.PI/2+phase+t*1.65/N);
  ctx.beginPath();
  for(const [x,y,u,v] of wheel) ctx.lineTo((x+len*u)*scale,(y+len*v)*scale);
  ctx.closePath();ctx.lineWidth=(k%5===0?.002:.00125)*s;
  ctx.strokeStyle=k<9?'rgba(255,190,116,.86)':k<16?'rgba(255,226,221,.72)':'rgba(98,222,255,.83)';
  ctx.stroke();ctx.restore();
 }
 ctx.beginPath();ctx.arc(0,0,s*.006,0,Math.PI*2);ctx.fillStyle='#ffe0a8';ctx.fill();
 ctx.restore();
}
