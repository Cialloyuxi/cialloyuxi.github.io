const $ = selector => document.querySelector(selector);
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
$('#graph').innerHTML = repeat(24, i => `<ellipse rx="304" ry="168" transform="rotate(${i*7.5})"/>`);
$('#crystal').innerHTML = repeat(6, i => `<path d="M0 0V-29 M-8 -19L0 -12L8 -19 M-5 -24L0 -19L5 -24" transform="rotate(${i*60})"/>`);
$('#about').onclick = () => $('dialog').showModal();
$('dialog').onclick = e => {
 const box = e.target.getBoundingClientRect();
 if (e.target === $('dialog') && (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom)) e.target.close();
};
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
