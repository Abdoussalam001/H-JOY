import * as THREE from '../vendor/three/three.module.js';

export function canvasTexture(width, height, paint, color = true) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function random(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

export function createMaterials() {
  const rng = random(1204);
  const grain = canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#9b9b9b'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 12000; i++) {
      const v = Math.floor(100 + rng() * 100);
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.3)';
      ctx.fillRect(rng()*w, rng()*h, 2+rng()*35, .5);
    }
  }, false);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  const normal=canvasTexture(256,256,(ctx,w,h)=>{
    const pixels=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4;
      pixels.data[i]=128+Math.round((rng()-.5)*8);
      pixels.data[i+1]=128+Math.round(Math.sin(y*1.7+x*.025)*12+(rng()-.5)*8);
      pixels.data[i+2]=254;pixels.data[i+3]=255;
    }
    ctx.putImageData(pixels,0,0);
  },false);
  normal.wrapS=normal.wrapT=THREE.RepeatWrapping;
  const wood = canvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#35231e'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y++) {
      ctx.strokeStyle = 'rgba(' + (65+Math.floor(rng()*34)) + ',38,25,' + (.25+rng()*.5) + ')';
      ctx.lineWidth = .5 + rng()*1.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin(x*.014+y*.11)*1.8 + Math.sin(x*.039+y*.05)*.6;
        if (!x) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  });
  const standard = (color, roughness, metalness = 0, extra = {}) =>
    new THREE.MeshStandardMaterial({color, roughness, metalness, ...extra});
  return {
    metal: standard('#252c36', .38, .72, {roughnessMap:grain,normalMap:normal,normalScale:new THREE.Vector2(.18,.18)}),
    dark: standard('#10151e', .49, .42),
    black: standard('#090c12', .65, .15),
    rubber: standard('#171b22', .83, .05),
    silver: standard('#8895a7', .32, .83, {roughnessMap:grain}),
    wall: standard('#1a2230', .82, .08),
    foam: standard('#202936', .94, .02, {roughnessMap:grain}),
    floor: standard('#202630', .62, .22, {roughnessMap:grain}),
    wood: standard('#d5b7a3', .47, .16, {map:wood}),
    glass: new THREE.MeshPhysicalMaterial({color:'#8dbcd0', metalness:.05, roughness:.12, transparent:true, opacity:.075, depthWrite:false, side:THREE.DoubleSide}),
    cyan: standard('#00a7d3', .28, .2, {emissive:'#00b9ee', emissiveIntensity:2.2}),
    blue: standard('#1248a8', .3, .3, {emissive:'#125dff', emissiveIntensity:1.7}),
    amber: standard('#d5a14a', .4, .3, {emissive:'#d79528', emissiveIntensity:.8}),
    led: standard('#74e9fa', .3, .2, {emissive:'#36d4ff', emissiveIntensity:2}),
    grain
  };
}

export function createEnvironment(renderer) {
  const texture = canvasTexture(512, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#71869e'); g.addColorStop(.45, '#25364e'); g.addColorStop(1, '#080b12');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (const [x,y,ww,hh,c] of [[40,38,110,12,'#a5bdd2'],[260,45,90,9,'#7899c8'],[360,70,34,38,'#1e8ac7'],[165,65,16,35,'#167fa7']]) {
      ctx.fillStyle=c; ctx.fillRect(x,y,ww,hh);
    }
  });
  texture.mapping = THREE.EquirectangularReflectionMapping;
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(texture);
  texture.dispose(); generator.dispose();
  return target;
}

export function screenTexture(mode = 'audio', variant = 0) {
  return canvasTexture(512, 288, (ctx, w, h) => {
    ctx.fillStyle = '#07111e'; ctx.fillRect(0,0,w,h);
    ctx.fillStyle = '#10263a'; ctx.fillRect(0,0,w,24);
    ctx.fillStyle = '#5d92b1'; ctx.font = 'bold 10px monospace';
    ctx.fillText(mode === 'video' ? 'PROGRAM / 01' : mode === 'media' ? 'MULTIVIEW / LIVE' : 'SESSION / MIX', 12, 16);
    ctx.fillStyle = '#4fd7ed'; ctx.fillRect(w-22,9,7,6);
    ctx.strokeStyle = '#17344a'; ctx.lineWidth = 1;
    for (let x=12;x<w;x+=24) {ctx.beginPath();ctx.moveTo(x,32);ctx.lineTo(x,h-12);ctx.stroke();}
    for (let y=40;y<h;y+=24) {ctx.beginPath();ctx.moveTo(10,y);ctx.lineTo(w-10,y);ctx.stroke();}
    if (mode === 'video' || mode === 'media') {
      const cols = mode === 'media' ? 3 : 2;
      for (let j=0;j<2;j++) for (let i=0;i<cols;i++) {
        const x=14+i*(w-28)/cols, y=38+j*116, ww=(w-38)/cols, hh=104;
        const g=ctx.createLinearGradient(x,y,x+ww,y+hh);
        g.addColorStop(0, ['#153f5a','#274f67','#314253'][(i+j+variant)%3]);
        g.addColorStop(1, '#091626'); ctx.fillStyle=g;ctx.fillRect(x,y,ww,hh);
        ctx.strokeStyle='#438298';ctx.strokeRect(x,y,ww,hh);
        ctx.fillStyle='#9bcbd6';ctx.font='9px monospace';ctx.fillText('CAM '+(j*cols+i+1),x+5,y+13);
      }
    } else {
      for (let row=0;row<5;row++) {
        const y=51+row*44;
        ctx.fillStyle=['#12394a','#173049','#14434a','#192b45','#123a4e'][row];
        ctx.fillRect(17,y,475,34);
        ctx.strokeStyle=['#35b9cb','#4a89ce','#56c7ba','#447cb7','#38a9cc'][row];ctx.lineWidth=1.6;
        ctx.beginPath();
        for(let x=22;x<487;x+=2) {
          const a=(Math.sin(x*.11+row*2+variant)*Math.cos(x*.041+row)*.5+.5)*13;
          ctx.moveTo(x,y+17-a);ctx.lineTo(x,y+17+a);
        }
        ctx.stroke();
      }
      ctx.fillStyle='#71c6df';ctx.fillRect(105+variant*25,33,2,241);
    }
  });
}
