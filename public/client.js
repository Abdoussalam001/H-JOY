const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
toggle?.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
  nav.classList.toggle('open',open);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && toggle?.getAttribute('aria-expanded')==='true') {
    toggle.click();toggle.focus();
  }
});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const siteHeader=document.querySelector('.site-header');
let scrollPending=false;
function updateHeader(){
  siteHeader?.classList.toggle('compact',scrollY>100);scrollPending=false;
}
addEventListener('scroll',()=>{
  if(!scrollPending){scrollPending=true;requestAnimationFrame(updateHeader);}
},{passive:true});
updateHeader();
if('IntersectionObserver' in window && !motion.matches) {
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target)}
  },{threshold:.08});
  document.querySelectorAll('.section-head,.pole-card,.team-card,.impact-grid').forEach(n=>observer.observe(n));
}
document.addEventListener('play',e=>{
  if(!['AUDIO','VIDEO'].includes(e.target.tagName))return;
  document.querySelectorAll('audio,video').forEach(m=>{if(m!==e.target)m.pause()});
},true);
document.querySelectorAll('.embed-player button').forEach(button=>button.addEventListener('click',()=>{
  const holder=button.closest('.embed-player'), url=holder.dataset.url;
  let src='';
  try{
    const u=new URL(url);
    if(holder.dataset.type==='youtube'){
      const id=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.split('/').pop();
      if(id)src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id);
    }else src='https://w.soundcloud.com/player/?url='+encodeURIComponent(url);
  }catch{}
  if(!src)return;
  document.querySelectorAll('.embed-player iframe').forEach(f=>f.closest('.embed-player').querySelector('button').hidden=false);
  document.querySelectorAll('.embed-player iframe').forEach(f=>f.remove());
  document.querySelectorAll('audio,video').forEach(m=>m.pause());
  const frame=document.createElement('iframe');frame.src=src;frame.title='Lecteur multimédia';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.allowFullscreen=true;
  holder.prepend(frame);button.hidden=true;
}));
document.querySelector('#contact-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.currentTarget, status=document.querySelector('#form-status'), submit=form.querySelector('button[type=submit]');
  submit.disabled=true;status.textContent='Envoi en cours…';
  try {
    const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
    const data=await res.json();
    if(!res.ok) throw new Error(data.error||'Envoi impossible.');
    status.textContent='Votre demande a été enregistrée. Merci de votre message.';
    form.reset();
  } catch(err) {status.textContent=err.message||'Envoi impossible. Contactez-nous par e-mail ou WhatsApp.';}
  finally {submit.disabled=false;}
});
const contactForm=document.querySelector('#contact-form'), whatsapp=document.querySelector('[data-whatsapp]');
if(contactForm && whatsapp){
  const update=()=>{
    const f=contactForm.elements, pole=f.pole.selectedOptions[0]?.textContent;
    const parts=['Bonjour Elgor Creative Hub, je souhaite discuter d’un projet.'];
    if(f.name.value.trim())parts.push('Nom : '+f.name.value.trim());
    if(f.pole.value)parts.push('Pôle : '+pole);
    if(f.message.value.trim())parts.push(f.message.value.trim());
    whatsapp.href='https://wa.me/'+whatsapp.dataset.whatsapp+'?text='+encodeURIComponent(parts.join('\n'));
  };
  contactForm.addEventListener('input',update);contactForm.addEventListener('reset',()=>setTimeout(update,0));update();
}
