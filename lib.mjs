export const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const icons = {
  arrow:'<path d="M5 19 19 5M7 5h12v12"/>',
  right:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
  menu:'<path d="M3 8h18M3 16h18"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  sound:'<path d="M3 10v4m4-7v10m5-15v20m5-15v10m4-7v4"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone:'<path d="M7 3 4 5c-2 5 10 17 15 15l2-3-5-3-2 2c-3-1-5-3-6-6l2-2Z"/>',
  play:'<path d="m8 4 12 8-12 8Z"/>',
  music:'<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="19" rx="3" ry="2"/><ellipse cx="17" cy="17" rx="3" ry="2"/>'
};
Object.assign(icons,{
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3Z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.1"/>',
  tiktok:'<path d="M14 3v13a4 4 0 1 1-4-4m4-9c0 4 3 6 7 6"/>',
  facebook:'<path d="M14 21v-8h3l1-4h-4V7c0-2 1-3 4-2V2c-5-1-8 2-8 6v1H7v4h3v8"/>',
  pinterest:'<path d="m8 22 3-13m-2 8c-4-2-5-6-3-10 3-6 13-5 13 2 0 5-3 9-7 8-2 0-3-2-2-4l2-5"/>',
  snapchat:'<path d="M12 3c-5 0-6 4-6 8l-3 2c0 2 3 2 4 3 0 2-2 3-3 3 2 2 4 1 5 2 2-1 4-1 6 0 1-1 3 0 5-2-1 0-3-1-3-3 1-1 4-1 4-3l-3-2c0-4-1-8-6-8Z"/>'
});
export function icon(name, size=20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||''}</svg>`;
}
export const nav = [['/','Accueil'],['/studio','Studio 3D'],['/poles','Nos univers'],['/realisations','Réalisations'],['/equipe','Le collectif'],['/contact','Contact']];
export const categories = ['Production musicale','Studio son','Vidéos','Capsules','Média & communication','Podcasts & chroniques'];
export const projectPath = p => '/realisations/'+encodeURIComponent(p.slug);
export const polePath = p => '/poles/'+encodeURIComponent(p.slug);
export const memberPath = m => '/equipe/'+encodeURIComponent(m.slug);
export function contactPath(slug='') { return '/contact'+(slug?'?pole='+encodeURIComponent(slug):''); }
