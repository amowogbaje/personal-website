const pages=[['index.html','Home'],['work.html','Work'],['expertise.html','Expertise'],['studio.html','Studio'],['journal.html','Journal'],['contact.html','Contact']];
const cur=location.pathname.split('/').pop()||'index.html';
const hd=document.getElementById('hd');
hd.innerHTML=`<div class="wrap"><a class="logo" href="index.html">ATELIER ROOF</a><button class="burger" aria-expanded="false" aria-controls="nav">Menu</button><nav class="nav" id="nav" aria-label="Main">${pages.slice(1,5).map(p=>`<a href="${p[0]}" ${cur==p[0]?'aria-current="page"':''}>${p[1]}</a>`).join('')}<a class="btn" href="contact.html">Get a quote</a></nav></div>`;
const b=hd.querySelector('.burger'),n=hd.querySelector('.nav');b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
document.getElementById('ft').innerHTML=`<div class="wrap"><div><a class="logo" href="index.html">ATELIER ROOF</a><p style="margin-top:1rem;opacity:.7">Roofing, architecture, longevity.<br>Lagos, Nigeria (replace with real address)</p></div><ul>${pages.map(p=>`<li><a href="${p[0]}">${p[1]}</a></li>`).join('')}</ul><ul><li><a href="tel:+2340000000000">+234 000 000 0000</a></li><li><a href="https://wa.me/2340000000000">WhatsApp</a></li><li><a href="mailto:hello@atelierroof.com">hello@atelierroof.com</a></li><li><a href="#">Instagram</a></li><li><a href="#">LinkedIn</a></li></ul><small>© <span id="y"></span> Atelier Roof. Add real licence and insurance details.</small></div>`;
document.getElementById('y').textContent=new Date().getFullYear();
document.body.insertAdjacentHTML('beforeend','<div class="util"><a href="tel:+2340000000000">Call</a><a href="https://wa.me/2340000000000">WhatsApp</a></div>');
const f=document.getElementById('enquiry');
if(f){const s=[...f.querySelectorAll('fieldset')],p=document.getElementById('prog');let i=0;
f.noValidate=true;const ok=()=>[...s[i].querySelectorAll('input,select,textarea')].every(x=>x.reportValidity());
const show=g=>{s.forEach((x,k)=>x.hidden=k!=i);p.textContent=`Step ${i+1} of ${s.length}`;f.querySelector('[data-back]').hidden=i==0;f.querySelector('[data-next]').textContent=i==s.length-1?'Send enquiry':'Continue';if(g){f.scrollIntoView({behavior:'smooth',block:'start'});const t=s[i].querySelector('input,select,textarea');t&&t.focus({preventScroll:true})}};
f.querySelector('[data-back]').onclick=()=>{i--;show(1)};
f.onsubmit=async e=>{e.preventDefault();if(!ok())return;if(i<s.length-1){i++;show(1);return}
const btn=f.querySelector('[data-next]'),fd=new FormData(f),cfg=window.ATELIER_FORM||{};
if(fd.get('website'))return; fd.delete('website');
const old=f.querySelector('.err');if(old)old.remove();
btn.disabled=true;btn.textContent='Sending…';
try{
 if(cfg.url){
  const m=cfg.map||{},out=new FormData();for(const[k,v]of fd)out.append(m[k]||k,v);
  let opt={method:'POST',headers:{Accept:'application/json',...(cfg.headers||{})}};
  if(cfg.format==='json'){const o={};for(const[k,v]of out)if(!(v instanceof File))o[k]=v;opt.body=JSON.stringify(o);opt.headers['Content-Type']='application/json'}
  else opt.body=out;
  const r=await fetch(cfg.url,opt);if(!r.ok)throw new Error(r.status)
 }else console.warn('Demo mode: set the API url in js/config.js');
 f.outerHTML='<div class="ok" role="status"><h3>Thank you, we have your enquiry.</h3><p>A member of the team will reply within one working day.</p></div>';
}catch(err){btn.disabled=false;btn.textContent='Send enquiry';
 f.insertAdjacentHTML('afterbegin','<p class="err" role="alert">We could not send your enquiry. Please try again, or call or WhatsApp us.</p>')}
};show()}
