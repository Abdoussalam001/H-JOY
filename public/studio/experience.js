import * as T from '../vendor/three/three.module.js';
import {createMaterials,createEnvironment} from './materials.js?v=2';
import {createStudio,worlds} from './scenes.js?v=2';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

async function start(frame) {
  const surface=frame.querySelector('.scene-surface');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 700px)');
  let renderer, environment, studio, materials, raf=0, visible=true, lost=false;
  let previous=0, elapsed=0, lastMeters=-1, intro={value:0}, transition=null;
  let id=frame.dataset.studio||'control', active=worlds.find(w=>w.id===id)||worlds[0];
  let pointer={x:0,y:0}, aim={x:0,y:0}, drag=null, yaw=0, pitch=0;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(39,1,.1,45);
  const position=new T.Vector3(...active.position), target=new T.Vector3(...active.target);
  const desired=new T.Vector3(), look=new T.Vector3(), base=new T.Vector3(...active.position);
  const setFallback=()=>{
    frame.classList.remove('scene-ready');
    frame.classList.add('scene-fallback');
    if(raf)cancelAnimationFrame(raf);
    raf=0;
  };
  try {
    renderer=new T.WebGLRenderer({antialias:!mobile.matches,alpha:false,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,mobile.matches?1.25:1.7));
    renderer.setClearColor('#07101c');
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.15;
    renderer.shadowMap.enabled=!mobile.matches;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;
    surface.append(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden','true');
    scene.background=new T.Color('#07101c');
    environment=createEnvironment(renderer);
    scene.environment=environment.texture;
    scene.environmentIntensity=.7;
    materials=createMaterials();
    const logo=await new Promise(resolve=>{
      const loader=new T.TextureLoader();
      loader.load('/branding/logo-white.webp',t=>{t.colorSpace=T.SRGBColorSpace;resolve(t);},undefined,()=>resolve(null));
    });
    active=worlds.find(w=>w.id===frame.dataset.studio)||active;
    studio=createStudio(scene,materials,logo);
    studio.select(active.id);
    studio.update(1);
    const lights=[];
    scene.traverse(o=>{if(o.isLight)lights.push([o,o.intensity]);});
    const reveal=v=>{for(const [light,intensity] of lights)light.intensity=intensity*(.22+.78*v);};
    const gsap=window.gsap;
    if(!reduced.matches && gsap) {
      gsap.to(intro,{value:1,duration:1.8,ease:'power2.out',onUpdate:()=>reveal(intro.value)});
    } else {intro.value=1;reveal(1);}
    function resize() {
      const w=surface.clientWidth,h=surface.clientHeight;
      if(!w||!h)return;
      camera.aspect=w/h;camera.updateProjectionMatrix();
      renderer.setSize(w,h,false);
      wake();
    }
    const sizeObserver=new ResizeObserver(resize);sizeObserver.observe(surface);resize();
    let samples=0,frameTime=0,quality=renderer.getPixelRatio();
    const qualityLimit=quality;
    function draw(now) {
      raf=0;
      if(lost||!visible||document.hidden){previous=0;return;}
      const dt=previous?Math.min((now-previous)/1000,.05):0;
      previous=now;elapsed+=dt;
      if(dt&&!reduced.matches){
        frameTime+=dt;samples++;
        if(samples>=90){
          const average=frameTime/samples;
          const next=average>1/30?Math.max(.8,quality-.2):average<1/55?Math.min(qualityLimit,quality+.1):quality;
          if(Math.abs(next-quality)>.01){quality=next;renderer.setPixelRatio(quality);}
          samples=0;frameTime=0;
        }
      }
      const damping=reduced.matches?1:1-Math.exp(-dt*5);
      aim.x+=(pointer.x-aim.x)*damping;aim.y+=(pointer.y-aim.y)*damping;
      base.set(...active.position);
      const offset=base.clone().sub(new T.Vector3(...active.target));
      const distanceScale=Math.max(1,1.25/Math.max(.5,camera.aspect));
      offset.multiplyScalar(distanceScale);
      const angle=yaw+aim.x*.045;
      offset.applyAxisAngle(new T.Vector3(0,1,0),angle);
      desired.set(...active.target).add(offset);
      desired.y+=pitch+aim.y*.12;
      if(!reduced.matches) {
        desired.addScaledVector(offset,-.035*intro.value);
        desired.y+=Math.sin(elapsed*.38)*.018;
      }
      position.lerp(desired,damping);
      target.lerp(new T.Vector3(...active.target),damping);
      camera.position.copy(position);camera.lookAt(target);
      if(!reduced.matches && elapsed-lastMeters>.09){studio.update(elapsed);lastMeters=elapsed;}
      renderer.render(scene,camera);
      frame.classList.remove('scene-fallback');
      frame.classList.add('scene-ready');
      if(!reduced.matches)raf=requestAnimationFrame(draw);
    }
    function wake(){if(!raf&&!lost&&visible&&!document.hidden){previous=0;raf=requestAnimationFrame(draw);}}
    const observer=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting;
      if(visible)wake();else if(raf){cancelAnimationFrame(raf);raf=0;previous=0;}
    },{rootMargin:'80px'});
    observer.observe(frame);
    document.addEventListener('visibilitychange',wake);
    reduced.addEventListener('change',()=>{pointer={x:0,y:0};wake();});
    frame.addEventListener('pointermove',e=>{
      if(reduced.matches)return;
      const rect=surface.getBoundingClientRect();
      if(drag&&e.pointerId===drag.id) {
        yaw=clamp(yaw+(e.clientX-drag.x)*.004,-.48,.48);
        pitch=clamp(pitch+(e.clientY-drag.y)*.003,-.65,.65);
        drag.x=e.clientX;drag.y=e.clientY;wake();
      } else if(e.pointerType==='mouse'&&rect.width&&rect.height) {
        pointer.x=clamp((e.clientX-rect.left)/rect.width*2-1,-1,1);
        pointer.y=clamp(1-(e.clientY-rect.top)/rect.height*2,-1,1);wake();
      }
    });
    frame.addEventListener('pointerleave',()=>{pointer={x:0,y:0};});
    if(frame.dataset.interactive==='true') {
      surface.addEventListener('pointerdown',e=>{
        if(reduced.matches)return;
        drag={id:e.pointerId,x:e.clientX,y:e.clientY};
        surface.setPointerCapture(e.pointerId);
      });
      for(const event of ['pointerup','pointercancel','lostpointercapture'])
        surface.addEventListener(event,()=>{drag=null;});
      frame.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
        e.preventDefault();
        if(e.key==='Home'){yaw=0;pitch=0;}
        if(e.key==='ArrowLeft')yaw=clamp(yaw-.12,-.48,.48);
        if(e.key==='ArrowRight')yaw=clamp(yaw+.12,-.48,.48);
        if(e.key==='ArrowUp')pitch=clamp(pitch+.15,-.65,.65);
        if(e.key==='ArrowDown')pitch=clamp(pitch-.15,-.65,.65);
        wake();
      });
      frame.closest('.studio-viewer')?.querySelector('[data-reset-camera]')?.addEventListener('click',()=>{yaw=0;pitch=0;pointer={x:0,y:0};wake();});
      frame.addEventListener('studio:select',e=>{
        const next=worlds.find(w=>w.id===e.detail);
        if(!next||next.id===active.id)return;
        if(transition)transition.kill();
        const curtain=frame.querySelector('.scene-curtain');
        const change=()=>{active=next;studio.select(next.id);studio.update(1);renderer.shadowMap.needsUpdate=true;yaw=0;pitch=0;wake();};
        if(gsap&&!reduced.matches&&curtain){
          transition=gsap.timeline().to(curtain,{opacity:1,duration:.24,ease:'power1.in'})
            .call(change).to(curtain,{opacity:0,duration:.5,ease:'power2.out'});
        } else change();
      });
    }
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;setFallback();});
    renderer.domElement.addEventListener('webglcontextrestored',()=>{lost=false;wake();});
    if(gsap?.registerPlugin && window.ScrollTrigger && !reduced.matches && frame.closest('.hero')) {
      gsap.registerPlugin(window.ScrollTrigger);
      gsap.to(surface,{opacity:.7,scrollTrigger:{trigger:frame.closest('.hero'),start:'top top',end:'bottom top',scrub:true}});
    }
    wake();
    window.addEventListener('pagehide',event=>{
      if(event.persisted)return;
      if(raf)cancelAnimationFrame(raf);
      observer.disconnect();sizeObserver.disconnect();transition?.kill();
      const geometries=new Set(),mats=new Set(),textures=new Set();
      scene.traverse(o=>{
        if(o.geometry)geometries.add(o.geometry);
        if(o.material)for(const mat of Array.isArray(o.material)?o.material:[o.material])mats.add(mat);
      });
      for(const mat of mats){for(const value of Object.values(mat))if(value?.isTexture)textures.add(value);mat.dispose();}
      for(const g of geometries)g.dispose();
      for(const t of textures)t.dispose();
      environment?.dispose();renderer?.dispose();
    });
  } catch(error) {
    renderer?.dispose();setFallback();
    console.info('La scène 3D est indisponible sur cet appareil.',error.message);
  }
}

document.querySelectorAll('[data-studio]').forEach(frame=>start(frame));
