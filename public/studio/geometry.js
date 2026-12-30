import * as T from '../vendor/three/three.module.js';
import {canvasTexture, screenTexture} from './materials.js?v=2';

const boxes = new Map();
export function mesh(parent, geometry, material, x=0, y=0, z=0) {
  const m = new T.Mesh(geometry, material);
  m.position.set(x,y,z); parent.add(m);
  return m;
}
export function group(parent, x=0, y=0, z=0) {
  const g = new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
}
function rounded(w,h,d,r) {
  const key=[w,h,d,r].join('/');
  if(boxes.has(key)) return boxes.get(key);
  if(!r) { const g=new T.BoxGeometry(w,h,d); boxes.set(key,g); return g; }
  r=Math.min(r,w/4,h/4,d/4);
  const x=w/2-r,y=h/2-r,s=new T.Shape();
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);
  s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);s.lineTo(-x+r,y);
  s.quadraticCurveTo(-x,y,-x,y-r);s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
  const g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:2,steps:1,curveSegments:4});
  g.translate(0,0,-d/2+r); boxes.set(key,g);return g;
}
export function box(p,m,w,h,d,x,y,z,r=0) {return mesh(p,rounded(w,h,d,r),m,x,y,z);}
export function cylinder(p,m,top,bottom,height,x,y,z,segments=24) {
  return mesh(p,new T.CylinderGeometry(top,bottom,height,segments),m,x,y,z);
}
export function ring(p,m,r,t,x,y,z,flat=false) {
  const o=mesh(p,new T.TorusGeometry(r,t,8,40),m,x,y,z);
  if(flat)o.rotation.x=Math.PI/2;
  return o;
}
export function rod(p,m,a,b,r=.025) {
  const from=new T.Vector3(...a),to=new T.Vector3(...b),v=to.clone().sub(from);
  const o=mesh(p,new T.CylinderGeometry(r,r,v.length(),12),m,...from.clone().add(to).multiplyScalar(.5).toArray());
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
}
export function instances(p,geometry,material,transforms) {
  const obj=new T.InstancedMesh(geometry,material,transforms.length), dummy=new T.Object3D();
  transforms.forEach((v,i)=>{
    dummy.position.set(...v.p);dummy.rotation.set(...(v.r||[0,0,0]));dummy.scale.set(...(v.s||[1,1,1]));
    dummy.updateMatrix();obj.setMatrixAt(i,dummy.matrix);
  });
  p.add(obj);return obj;
}
function labelPlane(p,texture,w,h,x,y,z,emissive=0) {
  const mat=new T.MeshStandardMaterial({map:texture,roughness:.5,metalness:.05,
    emissive:emissive?'#ffffff':'#000000',emissiveMap:emissive?texture:null,emissiveIntensity:emissive});
  return mesh(p,new T.PlaneGeometry(w,h),mat,x,y,z);
}
export function display(p,m,x,y,z,w=1.2,mode='audio',variant=0) {
  const g=group(p,x,y,z),h=w*.59;
  box(g,m.black,w+.09,h+.09,.095,0,0,0,.025);
  labelPlane(g,screenTexture(mode,variant),w,h,0,0,.052,.7);
  box(g,m.cyan,.05,.012,.01,w*.41,-h/2-.028,.054);
  box(g,m.metal,.08,.38,.08,0,-h/2-.18,-.025,.02);
  return g;
}
export function monitor(p,m,x,y,z) {
  const g=group(p,x,y,z);
  box(g,m.wood,.69,1.05,.53,0,0,0,.05);
  box(g,m.black,.63,.98,.04,0,0,.275,.02);
  for(const [cy,r] of [[-.19,.215],[.27,.115]]) {
    const cone=cylinder(g,m.rubber,r*.96,r*.46,.075,0,cy,.32,36);cone.rotation.x=Math.PI/2;
    ring(g,m.metal,r,.017,0,cy,.327);
    const cap=cylinder(g,m.dark,r*.43,r*.43,.035,0,cy,.359,32);cap.rotation.x=Math.PI/2;
  }
  box(g,m.led,.035,.012,.012,.22,-.43,.303);
  return g;
}
export function consoleDesk(p,m,meters,compact=false) {
  const g=group(p,0,.95,1.05);g.rotation.x=.13;
  const n=compact?16:24,w=compact?3.45:4.7,d=1.48;
  box(g,m.metal,w,.22,d,0,0,0,.055);
  box(g,m.wood,.12,.23,d+.07,-w/2,0,0,.035);
  box(g,m.wood,.12,.23,d+.07,w/2,0,0,.035);
  box(g,m.rubber,w-.08,.11,.17,0,.05,d/2-.03,.035);
  const print=canvasTexture(1024,512,(c,ww,hh)=>{
    c.fillStyle='#202731';c.fillRect(0,0,ww,hh);
    const step=(ww-44)/n;
    for(let i=0;i<n;i++){
      const x=22+i*step;
      c.fillStyle=i%4===0?'#303a47':'#252e39';c.fillRect(x+1,12,step-2,hh-36);
      c.strokeStyle='#475362';c.lineWidth=1;c.strokeRect(x+1,12,step-2,hh-36);
      c.fillStyle='#92a6b7';c.font='10px monospace';c.textAlign='center';c.fillText(String(i+1).padStart(2,'0'),x+step/2,31);
      for(let j=0;j<3;j++){c.strokeStyle='#526273';c.beginPath();c.arc(x+step/2,68+j*50,15,0,Math.PI*2);c.stroke();}
      c.fillStyle='#0b111b';c.fillRect(x+step/2-3,255,6,165);
      for(let j=0;j<9;j++){c.fillStyle='#778595';c.fillRect(x+step/2+7,260+j*18,5,1);}
    }
  });
  const panel=labelPlane(g,print,w-.24,d-.21,0,.116,-.025);
  panel.rotation.x=-Math.PI/2;
  const knobs=[],caps=[],slots=[],lights=[];
  for(let i=0;i<n;i++){
    const x=-(w-.24)/2+(i+.5)*(w-.24)/n;
    for(let j=0;j<3;j++){
      const z=-(d-.21)/2+(.133+j*.098)*(d-.21)/.95;
      knobs.push({p:[x,.16,z]});
    }
    const z=.23+Math.sin(i*2.1)*.19;
    caps.push({p:[x,.159,z]});slots.push({p:[x,.198,z]});
    lights.push({p:[x,.145,-.58]});
  }
  instances(g,new T.CylinderGeometry(.045,.052,.075,16),m.dark,knobs);
  instances(g,new T.BoxGeometry(.105,.065,.055),m.silver,caps);
  instances(g,new T.BoxGeometry(.075,.008,.012),m.black,slots);
  instances(g,new T.BoxGeometry(.038,.015,.028),m.cyan,lights);
  const bars=[];
  for(let i=0;i<12;i++) for(let j=0;j<8;j++) bars.push({p:[-.32+i*.057,.155,-.48+j*.026]});
  const vu=instances(g,new T.BoxGeometry(.033,.012,.018),m.led,bars);
  meters.push({object:vu,count:bars.length,kind:'vu'});
  return g;
}
export function microphone(p,m,x,y,z,scale=1) {
  const g=group(p,x,y,z);g.scale.setScalar(scale);
  cylinder(g,m.metal,.094,.09,.36,0,0,0);
  cylinder(g,m.silver,.097,.097,.026,0,.15,0);
  cylinder(g,m.silver,.07,.095,.21,0,.263,0);
  for(let j=0;j<9;j++) ring(g,m.dark,.08+j*.001,.005,0,.17+j*.024,0,true);
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    rod(g,m.dark,[Math.cos(a)*.092,.16,Math.sin(a)*.092],[Math.cos(a)*.072,.36,Math.sin(a)*.072],.004);
  }
  ring(g,m.metal,.19,.016,0,-.08,0,true);
  ring(g,m.metal,.19,.016,0,.12,0,true);
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3;
    rod(g,m.silver,[Math.cos(a)*.19,-.08,Math.sin(a)*.19],[Math.cos(a+.8)*.19,.12,Math.sin(a+.8)*.19],.009);
  }
  return g;
}
export function headphones(p,m,x,y,z) {
  const g=group(p,x,y,z);
  const band=mesh(g,new T.TorusGeometry(.18,.025,8,32,Math.PI),m.rubber,0,.05,0);
  band.rotation.z=.1;
  for(const s of [-1,1]){
    const cup=cylinder(g,m.dark,.075,.075,.065,s*.18,.04,0,24);
    cup.rotation.z=Math.PI/2;
    ring(g,m.silver,.058,.009,s*.21,.04,0).rotation.y=Math.PI/2;
  }
  return g;
}
export function brandSign(p,logo,x,y,z,w=1.1) {
  const g=group(p,x,y,z);
  box(g,new T.MeshStandardMaterial({color:'#0c111a',roughness:.35,metalness:.5}),w+.15,w*1.23+.12,.06,0,0,0,.015);
  if(logo){
    const mat=new T.MeshBasicMaterial({map:logo,transparent:true,depthWrite:false,toneMapped:false});
    mesh(g,new T.PlaneGeometry(w,w*1.23),mat,0,0,.034);
  }
  return g;
}
