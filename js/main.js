const $=i=>document.getElementById(i),prism=$('prism'),track=$('track'),scr=[...prism.children],tabs=[...document.querySelectorAll('#tabs button')];
$('more').addEventListener('click',()=>{const on=$('faq').classList.toggle('all');$('more').textContent=on?'Ver menos':'Ver mais perguntas';$('more').setAttribute('aria-expanded',on)});
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||innerHeight<540;
const clamp=v=>Math.max(0,Math.min(1,v)),ease=t=>{t=clamp(t);return t*t*(3-2*t)};
let a=0,lenis=null;
function layout(){a=prism.offsetWidth/(2*Math.tan(Math.PI/3));scr.forEach((f,i)=>f.style.transform=`rotateY(${i*120}deg) translateZ(${a}px)`);draw()}
function draw(){
 const p=clamp(-track.getBoundingClientRect().top/(track.offsetHeight-innerHeight))*4;
 let turn=0;for(let k=0;k<4;k++)turn+=ease(p-k);
 const ang=turn*120,mid=Math.sin((turn%1)*Math.PI),cur=Math.round(turn);
 prism.style.transform=`translateZ(${-a-mid*a*.55}px) rotateY(${-ang}deg)`;
 scr.forEach((f,i)=>{const d=i-turn;f.style.setProperty('--d',d);f.style.setProperty('--a',Math.min(1,Math.abs(d)));f.style.setProperty('--shade',Math.min(.55,Math.abs(d)*.6));f.style.visibility=Math.abs(d)<.99?'visible':'hidden';f.inert=i!==cur;f.classList.toggle('on',Math.abs(d)<.45)});
 tabs.forEach((t,i)=>t.setAttribute('aria-current',i===cur));
}
const to=y=>lenis?lenis.scrollTo(y,{duration:1.4}):scrollTo({top:y,behavior:'smooth'});
if(still){document.documentElement.classList.add('static');document.querySelectorAll('.io').forEach(e=>e.classList.add('on'))}
else{
 if(window.Lenis){lenis=new Lenis({lerp:.09});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
 addEventListener('scroll',draw,{passive:true});addEventListener('resize',layout);
 /* quando a rolagem para no meio de um giro, completa sozinho no sentido em que a pessoa ia */
 let idle,lastY=scrollY,dir=1,touching=false;
 const settle=()=>{
  if(touching)return;
  const span=(track.offsetHeight-innerHeight)/4,p=(scrollY-track.offsetTop)/span;
  if(p<=0||p>=4)return;
  const n=Math.max(0,Math.min(4,dir>0?Math.ceil(p-.12):Math.floor(p+.12))),y=Math.round(track.offsetTop+span*n),dist=Math.abs(n-p);
  if(Math.abs(y-scrollY)<2)return;
  if(lenis)lenis.scrollTo(y,{duration:.45+dist*.7,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2});
  else scrollTo({top:y,behavior:'smooth'});
 };
 const arm=()=>{clearTimeout(idle);idle=setTimeout(settle,170)};
 addEventListener('scroll',()=>{if(Math.abs(scrollY-lastY)>.5){dir=scrollY>lastY?1:-1;lastY=scrollY}arm()},{passive:true});
 addEventListener('touchstart',()=>{touching=true;clearTimeout(idle)},{passive:true});
 ['touchend','touchcancel'].forEach(e=>addEventListener(e,()=>{touching=false;arm()},{passive:true}));
 new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}}),{threshold:.08}).observe($('conhecimento'));
 let x0,y0;const st=$('stage');
 st.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){const c=tabs.findIndex(b=>b.getAttribute('aria-current')=='true');go(Math.max(0,Math.min(4,c+(dx<0?1:-1))))}},{passive:true});
 layout();
}
function go(n){to(track.offsetTop+(track.offsetHeight-innerHeight)*n/4)}
document.querySelectorAll('a[href^="#"],[data-go]').forEach(e=>e.addEventListener('click',ev=>{
 if(e.dataset.int)$('int').value=e.dataset.int;
 if(still)return;ev.preventDefault();
 if(e.dataset.go!==undefined)return go(+e.dataset.go);
 const h=e.getAttribute('href');to(h==='#top'?0:document.querySelector(h).getBoundingClientRect().top+scrollY-(h==='#conhecimento'?0:0))}));
const form=$('f'),msg=$('msg');
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(form._honey.value)return;               /* campo isca contra robôs */
 const url=form.dataset.endpoint;            /* endereço de envio: preencher no index.html */
 if(!url){msg.textContent='O envio deste formulário ainda não está ligado. Nada foi enviado.';return}
 const btn=form.querySelector('button');btn.disabled=true;msg.textContent='Enviando...';
 try{const r=await fetch(url,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
  const d=await r.json();if(!r.ok||String(d.success)!=='true')throw 0;form.reset();msg.textContent='Recebemos seu contato. Vamos responder em breve.'}
 catch{msg.textContent='Não foi possível enviar agora. Tente novamente em instantes.'}
 btn.disabled=false;
});
