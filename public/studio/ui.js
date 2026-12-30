const frames=[...document.querySelectorAll('[data-studio]')];
let loading;
function load() {
  loading ||= import('./experience.js?v=2').catch(()=>frames.forEach(f=>f.classList.add('scene-fallback')));
}
if('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){load();observer.disconnect();}
  },{rootMargin:'180px'});
  frames.forEach(f=>observer.observe(f));
} else load();

const viewer=document.querySelector('.studio-viewer');
const links=[...document.querySelectorAll('[data-world]')];
function select(link,push) {
  if(!viewer||!link)return;
  const frame=viewer.querySelector('[data-studio]');
  frame.dataset.studio=link.dataset.world;
  frame.classList.toggle('scene-unsupported',link.dataset.rendered==='false');
  frame.style.setProperty('--scene-fallback',"url('"+(link.dataset.image||'/environments/control.webp')+"')");
  links.forEach(a=>a===link?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  document.querySelector('[data-world-name]').textContent=link.dataset.name;
  document.querySelector('[data-world-description]').textContent=link.dataset.description;
  const action=document.querySelector('[data-world-link]');
  action.href=link.dataset.link;
  action.firstChild.textContent=link.dataset.world==='control'?'Voir tous les univers ':'Découvrir ce pôle ';
  frame.dispatchEvent(new CustomEvent('studio:select',{detail:link.dataset.world}));
  if(push)history.pushState({},'',link.href);
}
for(const link of links)link.addEventListener('click',e=>{
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();select(link,true);
});
window.addEventListener('popstate',()=>{
  const id=new URL(location.href).searchParams.get('univers')||'control';
  select(links.find(a=>a.dataset.world===id),false);
});
