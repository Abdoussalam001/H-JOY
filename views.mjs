import {esc as e, icon, nav, categories, projectPath, polePath, memberPath, contactPath} from './lib.mjs';

const link = (url,label,cls='text-link') => `<a class="${cls}" href="${e(url)}">${e(label)} ${icon('arrow',17)}</a>`;
const button = (url,label,secondary=false) => `<a class="button ${secondary?'button-outline':'button-red'}" href="${e(url)}">${e(label)} ${icon('arrow',18)}</a>`;
const eyebrow = (n,t) => `<div class="eyebrow"><span class="eyebrow-line"></span><span>${e(n)} / ${e(t)}</span></div>`;
const image = (src,alt,cls='',priority=false) => `<img class="${cls}" src="${e(src)}" alt="${e(alt)}" ${priority?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
const wordmark = s => s.logo && s.logo!=='/branding/logo-white.webp'
  ? image(s.logo,s.name,'brand-logo')
  : `<img class="brand-monogram" src="/branding/monogram-white.webp" alt="" width="48" height="35"><span class="brand-type">ELGOR<small>CREATIVE HUB</small></span>`;
const sceneIds=new Set(['control','production-musicale','studio-son','contenus-video','media-communication','podcast-chroniques']);
const sceneStill = id => '/environments/'+id+'.webp';
function sceneFrame(id='control',fallback='/media/studio-c.webp',interactive=false) {
  const known=sceneIds.has(id);
  return `<div class="scene-frame ${!known&&interactive?'scene-unsupported':''}" ${known||interactive?`data-studio="${e(id)}"`:''} ${interactive?'data-interactive="true"':''} style="--scene-fallback:url('${e(known?sceneStill(id):fallback)}')">
    <div class="scene-surface" ${interactive?'tabindex="0" role="img" aria-label="Vue 3D du studio. Utilisez les flèches pour déplacer la caméra."':'aria-hidden="true"'}></div>
    <div class="scene-curtain" aria-hidden="true"></div>
  </div>`;
}
function header(c,path) {
  return `<a class="skip" href="#main">Aller au contenu</a><header class="site-header"><div class="header-inner">
    <a class="brand" href="/" aria-label="${e(c.settings.name)} — Accueil">${wordmark(c.settings)}</a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Ouvrir le menu">${icon('menu',24)}</button>
    <nav id="main-nav" class="main-nav" aria-label="Navigation principale">
      ${nav.map(([url,label])=>`<a href="${url}" ${path===url || (url!=='/'&&path.startsWith(url+'/'))?'aria-current="page"':''}>${label}</a>`).join('')}
    </nav><a class="header-contact" href="/contact">Nous contacter ${icon('arrow',17)}</a>
  </div></header>`;
}
function socials(c,compact=false) {
  return `<div class="social-links ${compact?'compact':''}">${c.socialLinks.filter(s=>s.enabled).map(s=>`<a href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${icon(s.name.toLowerCase().split(' ')[0],16)} ${e(s.name)} ${icon('arrow',14)}</a>`).join('')}</div>`;
}
function footer(c) {
  return `<footer class="footer"><div class="wrap"><div class="footer-grid">
    <div><a class="brand footer-brand" href="/">${image('/branding/logo-white.webp','Elgor Beatz','footer-logo')}<span>CREATIVE HUB</span></a><p>${e(c.settings.footer)}</p><span class="location">${icon('pin',16)} ${e(c.settings.location)}</span></div>
    <div><h3>Navigation</h3>${[...nav,['/a-propos','À propos'],['/performances','Performances']].map(([u,t])=>`<a class="footer-link" href="${u}">${t}</a>`).join('')}</div>
    <div><h3>Pôles créatifs</h3>${c.poles.filter(p=>p.active).map(p=>`<a class="footer-link" href="${polePath(p)}">${e(p.name)}</a>`).join('')}</div>
    <div><h3>Contact</h3><a class="footer-link" href="mailto:${e(c.settings.email)}">${e(c.settings.email)}</a>
      ${c.settings.phones.map(p=>`<a class="footer-link" href="tel:${e(p.replace(/\s/g,''))}">${e(p)}</a>`).join('')}
      <div class="footer-socials">${socials(c,true)}</div></div>
    </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${e(c.settings.name)}</span>
    <a href="/credits">Crédits des visuels ${icon('arrow',13)}</a></div></div></footer>`;
}
function poleCard(p,i,c) {
  const people=p.members.map(s=>c.members.find(m=>m.slug===s)?.name).filter(Boolean).join(' · ');
  const art=p.active&&sceneIds.has(p.slug)?sceneStill(p.slug):p.image;
  return `<a class="pole-card tone-${i%5}" href="${polePath(p)}">
    <div class="pole-art ${art?'':'graphic-art'}">${art?image(art,'Illustration — '+p.name):`<div class="graphic-lines" aria-hidden="true"><span>MEDIA</span><span>MEDIA</span><span>MEDIA</span></div>`}
    <span class="card-number">${String(i+1).padStart(2,'0')}</span><span class="card-arrow">${icon('arrow',20)}</span></div>
    <div class="pole-copy"><h3>${e(p.name)}</h3><p>${e(p.short)}</p><span class="card-person">${e(people)}</span></div></a>`;
}
function teamCard(m,i) {
  return `<a class="team-card" href="${memberPath(m)}"><div class="team-photo">${m.image?image(m.image,'Portrait de '+m.name):`<div class="type-portrait" aria-hidden="true"><span>EB</span><i>ELGOR BEATZ</i></div>`}<span class="card-arrow">${icon('arrow',20)}</span></div>
  <div class="team-copy"><span class="small-index">${String(i+1).padStart(2,'0')} / COLLECTIF</span><h3>${e(m.name)}</h3><p>${e(m.roles.join(' · '))}</p></div></a>`;
}
function heading(kicker,title,description='') {
  return `<div class="page-heading">${eyebrow('ELGOR',kicker)}<h1>${e(title)}</h1>${description?`<p>${e(description)}</p>`:''}</div>`;
}
function collaboration(c) {
  return `<section class="collab"><div class="wrap collab-inner"><div>${eyebrow('CONTACT','COLLABORATION')}<h2>Un projet en tête ?<br><span>Créons ensemble.</span></h2><p>Artiste, entreprise, créateur ou partenaire, parlons de votre projet.</p></div>
  <div class="collab-actions">${button('/contact','Envoyer une demande')}${c.settings.whatsappConfirmed&&c.settings.whatsapp?button('https://wa.me/'+c.settings.whatsapp,'Contacter sur WhatsApp',true):''}</div></div></section>`;
}
function projectCard(p) {
  return `<a class="project-card" href="${projectPath(p)}"><div class="project-art">${p.image?image(p.image,p.title):`<div class="graphic-lines"><span>HUB</span><span>HUB</span></div>`}<span class="card-arrow">${icon('arrow')}</span></div><small>${e(p.category)}</small><h3>${e(p.title)}</h3><p>${e(p.artist)}</p></a>`;
}
function emptyProjects() {
  return `<div class="empty-projects"><div class="wave-art" aria-hidden="true">${Array.from({length:43},(_,i)=>`<i style="--i:${i};--h:${12+Math.round(Math.abs(Math.sin(i*1.73)*Math.cos(i*.21))*74)}%"></i>`).join('')}</div>
  <div><span class="small-index">PORTFOLIO DU HUB</span><h3>Les médias arrivent bientôt.</h3><p>Les réalisations officielles seront publiées ici à mesure de leur disponibilité.</p></div></div>`;
}
export function home(c) {
  const active=c.poles.filter(p=>p.active);
  return `<section class="hero studio-hero">
    ${sceneFrame('control',c.settings.heroImage)}
    <div class="hero-shade" aria-hidden="true"></div>
    <div class="scene-id" aria-hidden="true"><i></i> STUDIO <span>/</span> RÉGIE PRINCIPALE</div>
    <div class="wrap hero-content">${eyebrow('01','STUDIO CRÉATIF · LIBREVILLE')}
      <h1>ELGOR<br>CREATIVE HUB<span class="hero-period">.</span></h1>
      <p class="hero-tagline">L’univers de la création, du son et de l’image.</p>
      <p class="hero-description">Studio créatif indépendant à Libreville, réunissant production musicale, audiovisuel, média et talents.</p>
      <div class="hero-actions">
      <a class="button button-red" href="/studio">Explorer le studio ${icon('right',20)}</a>${button('/poles','Découvrir nos univers',true)}</div>
    </div><div class="wrap hero-bottom"><a href="#decouvrir" class="scroll-cue">${icon('down',17)} DÉFILER POUR EXPLORER</a>
      <span class="scene-caption">ENVIRONNEMENT 3D · VUE DE RÉGIE</span></div>
  </section>
  <div class="discipline-bar"><div class="wrap discipline-inner"><span>${icon('sound',21)} LE HUB</span><div>${['MUSIQUE','SON','IMAGE','MÉDIAS','CULTURE'].map(t=>`<span>${t}</span>`).join('')}</div><span class="bar-place">${icon('pin',16)} LIBREVILLE, GABON</span></div></div>
  <section id="decouvrir" class="section intro"><div class="wrap intro-grid"><div>${eyebrow('01','DÉCOUVRIR LE HUB')}<h2>Un collectif.<br>Plusieurs disciplines<span class="red">.</span></h2></div>
    <div class="intro-text"><p>${e(c.settings.about)}</p>${link('/a-propos','Découvrir le collectif')}</div></div></section>
  <section id="poles" class="section poles-section"><div class="wrap">
    <div class="section-head"><div>${eyebrow('02','NOS UNIVERS')}<h2>Les pôles créatifs<span class="red">.</span></h2></div>${link('/poles','Tous les pôles')}</div>
    <div class="pole-grid">${active.map((p,i)=>poleCard(p,i,c)).join('')}</div></div></section>
  <section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow('03','PORTFOLIO')}<h2>Réalisations sélectionnées<span class="red">.</span></h2></div>${link('/realisations','Toutes les réalisations')}</div>
    ${c.projects.length?`<div class="project-grid">${c.projects.slice(0,3).map(projectCard).join('')}</div>`:emptyProjects()}</div></section>
  <section class="section impact"><div class="wrap impact-grid"><div>${eyebrow('04','PERFORMANCES COLLECTIVES')}<h2>Le Hub en chiffres<span class="red">.</span></h2><p>Accompagnement artistique, son et audiovisuel.</p>${link('/performances','Voir les performances')}</div>
    <div class="impact-number">${e(c.settings.artistCount||'25')}<span>+</span><small>ARTISTES ACCOMPAGNÉS<br>EN INGÉNIERIE SONORE</small></div></div></section>
  <section class="section"><div class="wrap"><div class="section-head"><div>${eyebrow('05','LE COLLECTIF')}<h2>Les talents du Hub<span class="red">.</span></h2></div>${link('/equipe','Découvrir l’équipe')}</div>
    <div class="team-grid">${c.members.map(teamCard).join('')}</div></div></section>
  ${c.poles.some(p=>!p.active&&p.upcomingConfirmed)?`<section class="section future"><div class="wrap"><div class="section-head"><div>${eyebrow('06','À VENIR')}<h2>Les futurs espaces<span class="red">.</span></h2></div></div>
    <div class="future-grid">${c.poles.filter(p=>!p.active&&p.upcomingConfirmed).map(p=>`<a href="${polePath(p)}" class="future-card"><span class="pill">Bientôt disponible</span><h3>${e(p.name)}</h3><p>${e(p.short)}</p>${icon('arrow')}</a>`).join('')}</div></div></section>`:''}
  <section class="section"><div class="wrap social-section"><div>${eyebrow('07','SOCIAL PULSE')}<h2>Suivre le Hub<span class="red">.</span></h2><p>Retrouvez le collectif sur ses réseaux officiels.</p></div>${socials(c)}
  ${socialContent(c)}</div></section>${collaboration(c)}`;
}
function socialContent(c) {
  return c.socialContent.length?`<div class="project-grid">${c.socialContent.map(s=>`<a class="project-card" href="${e(s.url)}" target="_blank" rel="noopener noreferrer">${s.image?image(s.image,s.label):''}<h3>${e(s.label)}</h3>${icon('arrow')}</a>`).join('')}</div>`:'';
}
function poleList(c) {
  return `<div class="wrap inner-page">${heading('PÔLES','Les pôles créatifs','Explorez les disciplines du Hub.')}
    <div class="studio-entry">${sceneFrame()}<div>${eyebrow('STUDIO','VISITE 3D')}<h2>Explorer la régie<span class="red">.</span></h2>${button('/studio','Entrer dans le studio')}</div></div>
    <div class="pole-grid">${c.poles.filter(p=>p.active).map((p,i)=>poleCard(p,i,c)).join('')}</div>
    ${c.poles.some(p=>!p.active&&p.upcomingConfirmed)?`<h2 class="subheading">À venir</h2><div class="future-grid">${c.poles.filter(p=>!p.active&&p.upcomingConfirmed).map(p=>`<a class="future-card" href="${polePath(p)}"><span class="pill">Bientôt disponible</span><h3>${e(p.name)}</h3><p>${e(p.short)}</p>${icon('arrow')}</a>`).join('')}</div>`:''}</div>`;
}
function polePage(c,p) {
  const people=c.members.filter(m=>p.members.includes(m.slug));
  const related=c.projects.filter(x=>x.pole===p.slug);
  return `<div class="wrap inner-page">${link('/poles','Tous les pôles','back-link')}
    <div class="feature-cover ${p.active?'feature-studio':p.image?'':'feature-graphic'}">${p.active?sceneFrame(p.slug,p.image||'/media/studio-c.webp'):p.image?image(p.image,'Illustration — '+p.name,'',true):''}
    <div class="feature-overlay">${eyebrow('PÔLE CRÉATIF',p.active?'ACTIF':'À VENIR')}<h1>${e(p.name)}</h1><p>${e(p.short)}</p>
    ${p.active?button(contactPath(p.slug),p.cta):`<span class="pill">${p.upcomingConfirmed?'Bientôt disponible':'Indisponible'}</span>`}</div></div>
    ${p.active?`<div class="detail-grid"><section><h2>Nos activités</h2><ul class="activity-list">${p.activities.map(a=>`<li>${e(a)}</li>`).join('')}</ul></section>
      <section><h2>Responsables</h2>${people.map(m=>link(memberPath(m),m.name)).join('')}</section></div>
      <section class="detail-section"><h2>Réalisations associées</h2>${related.length?`<div class="project-grid">${related.map(projectCard).join('')}</div>`:emptyProjects()}</section>`:''}
    <section class="detail-section"><h2>Explorer les autres pôles</h2><div class="inline-links">${c.poles.filter(x=>x.slug!==p.slug&&(x.active||x.upcomingConfirmed)).map(x=>link(polePath(x),x.name)).join('')}</div></section></div>`;
}
function studioPage(c,selected) {
  const poles=c.poles.filter(p=>p.active);
  const current=poles.find(p=>p.slug===selected);
  const id=current?.slug||'control';
  return `<section class="studio-page wrap">
    <div class="studio-heading">${eyebrow('ELGOR','VISITE IMMERSIVE')}<h1>Le studio<span class="red">.</span></h1><p>Explorez les espaces de création du Hub.</p></div>
    <nav class="world-list" aria-label="Espaces du studio">
      <a href="/studio" data-world="control" data-rendered="true" data-name="Régie principale" data-description="Le point de départ du studio créatif." data-link="/poles" ${id==='control'?'aria-current="true"':''}><span>00</span> Régie principale</a>
      ${poles.map((p,i)=>`<a href="/studio?univers=${encodeURIComponent(p.slug)}" data-world="${e(p.slug)}" data-rendered="${sceneIds.has(p.slug)}" data-name="${e(p.name)}" data-description="${e(p.short)}" data-link="${polePath(p)}" data-image="${e(sceneIds.has(p.slug)?sceneStill(p.slug):p.image||'/media/studio-c.webp')}" ${id===p.slug?'aria-current="true"':''}><span>${String(i+1).padStart(2,'0')}</span> ${e(p.name)}</a>`).join('')}
    </nav>
    <div class="studio-viewer">
      ${sceneFrame(id,current?.image||'/media/studio-c.webp',true)}
      <div class="viewer-top"><span><i></i> STUDIO 3D</span><button type="button" data-reset-camera>Recentrer la caméra</button></div>
      <div class="viewer-hint">Glisser pour orienter la vue · Flèches au clavier</div>
    </div>
    <div class="studio-controls">
      <div class="world-detail" aria-live="polite"><h2 data-world-name>${e(current?.name||'Régie principale')}</h2><p data-world-description>${e(current?.short||'Le point de départ du studio créatif.')}</p>
        <a class="text-link" data-world-link href="${current?polePath(current):'/poles'}">${current?'Découvrir ce pôle':'Voir tous les univers'} ${icon('arrow',17)}</a>
      </div>
    </div>
  </section>`;
}
function aboutPage(c) {
  return `<div class="wrap inner-page">${heading('À PROPOS','Un espace de création','Musique, son, image et médias réunis à Libreville.')}
  <div class="about-layout"><div class="about-image">${image('/media/studio.webp','Illustration d’un studio de création','',true)}</div>
  <div><h2>La vision du Hub<span class="red">.</span></h2><p>${e(c.settings.about)}</p><h3>Notre mission</h3><p>Faire dialoguer les disciplines, valoriser les talents et accompagner les projets de la composition à leur mise en image.</p>
  ${c.settings.history?`<h3>Histoire du collectif</h3><p>${e(c.settings.history)}</p>`:''}</div></div>
  <section class="detail-section"><h2>Nos valeurs</h2><div class="value-grid">${['Créativité','Collaboration','Qualité d’exécution','Diversité musicale','Ouverture'].map((v,i)=>`<div><span class="small-index">0${i+1}</span><h3>${v}</h3></div>`).join('')}</div></section>
  ${button('/poles','Découvrir les pôles')}</div>`;
}
function teamPage(c,m) {
  if(!m) return `<div class="wrap inner-page">${heading('ÉQUIPE','Le collectif','Trois profils, des compétences complémentaires.')}<div class="team-grid">${c.members.map(teamCard).join('')}</div></div>`;
  return `<div class="wrap inner-page">${link('/equipe','Toute l’équipe','back-link')}<div class="member-detail"><div class="member-visual">${m.image?image(m.image,'Portrait de '+m.name,'',true):`<div class="type-portrait"><span>EB</span><i>${e(m.name)}</i></div>`}</div>
  <div>${eyebrow('COLLECTIF','PROFIL')}<h1>${e(m.name)}</h1><p>${e(m.roles.join(' · '))}</p>${m.bio?`<p>${e(m.bio)}</p>`:''}<h3>Compétences</h3><ul class="activity-list">${m.skills.map(s=>`<li>${e(s)}</li>`).join('')}</ul>
  <h3>Pôles associés</h3><div class="inline-links">${c.poles.filter(p=>p.members.includes(m.slug)).map(p=>link(polePath(p),p.name)).join('')}</div>
  ${(m.socials||[]).map(s=>link(s.url,s.name)).join('')}
  ${c.projects.filter(p=>(p.members||[]).includes(m.slug)).map(projectCard).join('')}${button('/contact','Contacter le Hub')}</div></div>
  ${m.gallery?.length?`<section class="detail-section"><h2>Galerie</h2><div class="portrait-gallery">${m.gallery.map((src,i)=>image(src,'Portrait de '+m.name+' — '+(i+1))).join('')}</div></section>`:''}</div>`;
}
function performances(c) {
  return `<div class="wrap inner-page">${heading('PERFORMANCES','Performances du collectif','Les expériences et reconnaissances communiquées par Elgor Creative Hub.')}
  <div class="impact panel"><div class="impact-number">${e(c.settings.artistCount||'25')}<span>+</span><small>ARTISTES ACCOMPAGNÉS EN INGÉNIERIE SONORE</small></div></div>
  <section class="detail-section"><h2>Reconnaissance & formation</h2><div class="achievement-grid">${c.achievements.map(a=>`<article class="info-card"><span class="small-index">${e(a.type)} ${e(a.period)}</span><h3>${e(a.name)}</h3><p>${e(a.description)}</p></article>`).join('')}</div></section>
  <section class="detail-section"><h2>Événements</h2><div class="timeline">${c.events.map(a=>`<article><span class="small-index">${e(a.period)}</span><h3>${e(a.name)}</h3>${a.description?`<p>${e(a.description)}</p>`:''}</article>`).join('')}</div></section>
  <section class="detail-section"><h2>Accompagnement & collaborations</h2><p>Management de talents, coordination créative et expérience audiovisuelle font partie des domaines d’expérience du collectif.</p>
  ${c.collaborations.map(a=>`<article class="info-card"><h3>${e(a.name)}</h3><p>${e(a.description)}</p></article>`).join('')}</section>
  ${button('/realisations','Voir le portfolio')}</div>`;
}
function portfolio(c,category) {
  return `<div class="wrap inner-page">${heading('PORTFOLIO','Réalisations','Explorez les productions et contenus publiés par le Hub.')}
    <div class="filters" aria-label="Filtrer les réalisations">${['Toutes',...categories].map(t=>`<a class="${t===category?'selected':''}" href="/realisations${t==='Toutes'?'':'?categorie='+encodeURIComponent(t)}" ${t===category?'aria-current="true"':''}>${e(t)}</a>`).join('')}</div>
    ${(()=>{const list=c.projects.filter(p=>category==='Toutes'||p.category===category);return list.length?`<div class="project-grid">${list.map(projectCard).join('')}</div>`:emptyProjects()})()}
    <div class="detail-section">${link('/poles','Explorer les pôles')}</div></div>`;
}
function projectPage(c,p) {
  let media='';
  if(p.mediaUrl && p.mediaType==='audio') media=`<audio controls preload="none" src="${e(p.mediaUrl)}"></audio>`;
  else if(p.mediaUrl && p.mediaType==='video') media=`<video controls preload="none" poster="${e(p.image||'')}" src="${e(p.mediaUrl)}"></video>`;
  else if(p.mediaUrl && ['youtube','soundcloud'].includes(p.mediaType)) media=`<div class="embed-player" data-type="${e(p.mediaType)}" data-url="${e(p.mediaUrl)}"><button class="button button-red" type="button">${icon('play')} Charger le lecteur</button> ${link(p.mediaUrl,'Ouvrir le média')}</div>`;
  else if(p.mediaUrl) media=link(p.mediaUrl,'Ouvrir le média');
  return `<div class="wrap inner-page">${link('/realisations','Toutes les réalisations','back-link')}${heading(p.category||'RÉALISATION',p.title,p.artist||'')}
    ${p.image?`<div class="project-cover">${image(p.image,p.title,'',true)}</div>`:''}<div class="detail-section"><p>${e(p.description)}</p>
    ${p.date?`<p>Publication · ${e(p.date)}</p>`:''}${p.service?`<p>Prestation · ${e(p.service)}</p>`:''}
    ${c.poles.some(x=>x.slug===p.pole)?link(polePath(c.poles.find(x=>x.slug===p.pole)),c.poles.find(x=>x.slug===p.pole).name):''}
    <div class="media-player">${media}</div>
    ${button(contactPath(p.pole),'Parler de mon projet')}</div>
    ${p.gallery?.length?`<section class="detail-section"><h2>Galerie</h2><div class="portrait-gallery">${p.gallery.map(src=>image(src,p.title)).join('')}</div></section>`:''}
    <section class="detail-section"><h2>Projets associés</h2><div class="project-grid">${c.projects.filter(x=>x.slug!==p.slug&&x.pole===p.pole).map(projectCard).join('')}</div></section></div>`;
}
function contact(c,selected,sent) {
  return `<div class="wrap inner-page">${heading('CONTACT','Parlons de votre projet','Une demande de prestation ou de collaboration ? Écrivez au Hub.')}
  <div class="contact-grid"><form class="contact-form" id="contact-form" action="/contact" method="post">
    <label>Nom complet<input name="name" autocomplete="name" required maxlength="120"></label>
    <label>Adresse e-mail<input name="email" type="email" autocomplete="email" required maxlength="254"></label>
    <label>Téléphone <span>(facultatif)</span><input name="phone" type="tel" autocomplete="tel" maxlength="40"></label>
    <label>Pôle concerné<select name="pole"><option value="">Choisir un pôle</option>${c.poles.filter(p=>p.active).map(p=>`<option value="${e(p.slug)}" ${selected===p.slug?'selected':''}>${e(p.name)}</option>`).join('')}</select></label>
    <label>Type de demande<select name="type"><option>Prestation</option><option>Collaboration</option><option>Autre</option></select></label>
    <label>Votre message<textarea name="message" rows="6" required maxlength="5000"></textarea></label>
    <button class="button button-red" type="submit">Envoyer la demande ${icon('right')}</button><p id="form-status" role="status" aria-live="polite">${sent?'Votre demande a été enregistrée. Merci de votre message.':''}</p>
  </form><aside class="contact-aside"><div class="contact-signature"><img src="/branding/logo-black.webp" alt="Elgor Beatz" width="70" height="86"><span>ELGOR CREATIVE HUB<small>LIBREVILLE · GABON</small></span></div><h2>Coordonnées</h2><p class="location">${icon('pin')} ${e(c.settings.location)}</p>
    <a href="mailto:${e(c.settings.email)}">${icon('mail')} ${e(c.settings.email)}</a>
    ${c.settings.phones.map(p=>`<a href="tel:${e(p.replace(/\s/g,''))}">${icon('phone')} ${e(p)}</a>`).join('')}
    ${c.settings.whatsappConfirmed&&c.settings.whatsapp?`<a class="button button-outline" data-whatsapp="${e(c.settings.whatsapp)}" href="https://wa.me/${e(c.settings.whatsapp)}?text=${encodeURIComponent('Bonjour Elgor Creative Hub, je souhaite discuter d’un projet.')}">Contacter sur WhatsApp ${icon('arrow')}</a>`:''}<h3>Réseaux officiels</h3>${socials(c)}</aside></div></div>`;
}
function credits() {
  return `<div class="wrap inner-page">${heading('CRÉDITS','Crédits des visuels','Les photographies de studio et de matériel sont des illustrations éditoriales.')}
    <div class="timeline">
    <article><h3>Studio C Control Room</h3><p>Nicholas Springer · Image redimensionnée en WebP et recadrée à l’affichage.</p><a class="text-link" href="https://commons.wikimedia.org/wiki/File:Studio_C_Control_Room.jpg">Source Wikimedia Commons</a> · <a class="text-link" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></article>
    <article><h3>Studio de création</h3><p>Dayron Villaverde · CC0</p><a class="text-link" href="https://commons.wikimedia.org/wiki/File:Recording_studio_console_for_DAW_work_(2016-03-23_15.01.29_by_DayronV_@pixabay_1290087).jpg">Source</a></article>
    <article><h3>Microphone 1</h3><p>freestocks · CC0</p><a class="text-link" href="https://commons.wikimedia.org/wiki/File:Microphone_1.jpg">Source</a></article>
    <article><h3>Blackmagic camera 2</h3><p>Syced · CC0</p><a class="text-link" href="https://commons.wikimedia.org/wiki/File:Blackmagic_camera_2.jpg">Source</a></article>
    <article><h3>Portraits</h3><p>Visuels fournis pour le projet Elgor Creative Hub.</p></article>
    <article><h3>Environnements 3D</h3><p>Scènes procédurales et rendus créés pour le Hub. Ils illustrent les espaces de création.</p></article>
    </div></div>`;
}
export function render(c,path,query) {
  let body='',title='',status=200;
  if(path==='/'){body=home(c);title=c.settings.name;}
  else if(path==='/studio'){body=studioPage(c,query.get('univers'));title='Explorer le studio';}
  else if(path==='/a-propos'){body=aboutPage(c);title='À propos';}
  else if(path==='/poles'){body=poleList(c);title='Pôles créatifs';}
  else if(path.startsWith('/poles/')&&c.poles.some(p=>p.slug===decodeURIComponent(path.slice(7)))){const p=c.poles.find(p=>p.slug===decodeURIComponent(path.slice(7)));body=polePage(c,p);title=p.name;}
  else if(path==='/equipe'){body=teamPage(c);title='Équipe';}
  else if(path.startsWith('/equipe/')&&c.members.some(m=>m.slug===decodeURIComponent(path.slice(8)))){const m=c.members.find(m=>m.slug===decodeURIComponent(path.slice(8)));body=teamPage(c,m);title=m.name;}
  else if(path==='/performances'){body=performances(c);title='Performances collectives';}
  else if(path==='/realisations'){body=portfolio(c,query.get('categorie')||'Toutes');title='Réalisations';}
  else if(path.startsWith('/realisations/')&&c.projects.some(p=>p.slug===decodeURIComponent(path.slice('/realisations/'.length)))){const p=c.projects.find(p=>p.slug===decodeURIComponent(path.slice('/realisations/'.length)));body=projectPage(c,p);title=p.title;}
  else if(path==='/contact'){body=contact(c,query.get('pole'),query.get('envoye')==='1');title='Contact';}
  else if(path==='/credits'){body=credits();title='Crédits';}
  else {status=404;title='Page introuvable';body=`<div class="wrap inner-page">${heading('404',title)}${button('/','Retour à l’accueil')}</div>`;}
  const description=path==='/'?(c.settings.seoDescription||c.settings.tagline):`${title} — Elgor Creative Hub, collectif créatif à Libreville, Gabon.`;
  const s=c.settings;
  const theme=[['--bg',s.background],['--surface',s.surface],['--panel',s.panel],['--text',s.textColor],['--muted',s.mutedColor],['--accent',s.accent],['--display',s.displayFont],['--body',s.bodyFont]].filter(([,v])=>v).map(([k,v])=>k+':'+v).join(';');
  const share=c.projects.find(p=>path===projectPath(p))?.image||s.shareImage;
  const shareUrl=/^https?:\/\//.test(share)?share:(s.siteUrl||'').replace(/\/$/,'')+share;
  const structured=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:s.name,...(s.siteUrl?{url:s.siteUrl}:{}),location:{'@type':'Place',name:s.location},sameAs:c.socialLinks.filter(x=>x.enabled).map(x=>x.url)}).replace(/</g,'\\u003c');
  const canonical=c.settings.siteUrl?c.settings.siteUrl.replace(/\/$/,'')+path:'';
  return {status,html:`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${e(title)} ${path==='/'?'':'— Elgor Creative Hub'}</title><meta name="description" content="${e(description)}">
    <meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:image" content="${e(shareUrl)}"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${structured}</script>
    ${canonical?`<link rel="canonical" href="${e(canonical)}"><meta property="og:url" content="${e(canonical)}">`:''}
    <link rel="stylesheet" href="/styles.css?v=2"><link rel="stylesheet" href="/studio.css?v=3"><link rel="icon" href="/branding/favicon.png" type="image/png">
    <script src="/client.js?v=2" defer></script>
    ${path==='/'||path==='/studio'||path==='/poles'||path.startsWith('/poles/')?`<script src="/vendor/gsap/gsap.min.js" defer></script><script src="/vendor/gsap/ScrollTrigger.min.js" defer></script><script type="module" src="/studio/ui.js?v=2"></script>`:''}</head>
    <body style="${e(theme)}">${header(c,path)}<main id="main">${body}</main>${footer(c)}</body></html>`};
}
