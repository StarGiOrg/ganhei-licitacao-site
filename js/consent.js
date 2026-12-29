/* Aviso de cookies. Nenhuma ferramenta é carregada aqui: ao autorizar, o site dispara o evento
   "consentimento" (detail: {analise, publicidade}). Ligar Analytics e anúncios somente dentro dele. */
(()=>{
const KEY='gl-cookies',ANO=365*864e5;
const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return v&&Date.now()-v.em<ANO?v:null}catch{return null}};
const box=document.createElement('section');
box.id='cookies';box.hidden=true;box.setAttribute('aria-label','Aviso de cookies');box.setAttribute('data-lenis-prevent','');
const item=(id,t,d,fix)=>`<label><input type="checkbox" id="ck-${id}"${fix?' checked disabled':''}><span><b>${t}</b>${d}</span></label>`;
box.innerHTML=`<button type="button" class="x" aria-label="Fechar e manter só os necessários">×</button>
<p>Usamos cookies para análise de audiência e anúncios, somente com a sua autorização.</p>
${item('n','Necessários','Mantêm o site funcionando. Sempre ativos.',true)}
${item('a','Análise de audiência','Contam visitas e o uso do site.')}
${item('p','Publicidade','Medem e personalizam anúncios.')}
<div class="bt"><button type="button" class="cta" data-ok="sim">Aceitar</button><button type="button" class="cta" data-ok="nao">Recusar</button><button type="button" class="save">Salvar escolha</button></div>`;
document.body.appendChild(box);
const a=box.querySelector('#ck-a'),p=box.querySelector('#ck-p');
const emit=v=>dispatchEvent(new CustomEvent('consentimento',{detail:v}));
const open=()=>{const v=read();a.checked=!!(v&&v.analise);p.checked=!!(v&&v.publicidade);box.hidden=false};
const save=(x,y)=>{const v={analise:x,publicidade:y,em:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}box.hidden=true;emit(v)};
box.querySelector('[data-ok=sim]').onclick=()=>save(true,true);
box.querySelector('[data-ok=nao]').onclick=()=>save(false,false);
box.querySelector('.save').onclick=()=>save(a.checked,p.checked);
box.querySelector('.x').onclick=()=>save(false,false);
document.querySelectorAll('[data-cookies]').forEach(e=>e.addEventListener('click',open));
const v=read(); v?emit(v):open();
})();
