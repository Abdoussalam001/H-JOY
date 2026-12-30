import * as T from '../vendor/three/three.module.js';
import {group,mesh,box,cylinder,ring,rod,instances,display,monitor,consoleDesk,microphone,headphones,brandSign} from './geometry.js?v=2';

export const worlds = [
  {id:'control',label:'Régie principale',number:'00',position:[3.6,3.15,6.1],target:[0,1.25,-.3]},
  {id:'production-musicale',label:'Production musicale',number:'01',position:[3.5,3.05,5.7],target:[0,1.15,-.15]},
  {id:'studio-son',label:'Studio son',number:'02',position:[2.7,2.25,4.4],target:[0,1.5,-.35]},
  {id:'contenus-video',label:'Contenus vidéo',number:'03',position:[3.9,2.65,5.2],target:[0,1.3,-.2]},
  {id:'media-communication',label:'Média & communication',number:'04',position:[3.5,3,5.5],target:[0,1.4,-.45]},
  {id:'podcast-chroniques',label:'Podcast & chroniques',number:'05',position:[3.6,2.75,5.1],target:[0,1.2,-.15]}
];

function architecture(scene,m,logo) {
  const room=group(scene);
  box(room,m.floor,13,.16,16,0,-.10,1).receiveShadow=true;
  box(room,m.wall,4.75,4.6,.24,-3.35,2.25,-4.1).receiveShadow=true;
  box(room,m.wall,3.05,4.6,.24,4.25,2.25,-4.1).receiveShadow=true;
  box(room,m.wall,3.7,.85,.24,.9,3.99,-4.1);
  box(room,m.wall,3.7,.9,.24,.9,.45,-4.1);
  box(room,m.wall,.24,4.6,12,-5.7,2.25,1);
  box(room,m.wall,.24,4.6,12,5.7,2.25,1);
  // Slatted acoustic treatment and the timber framing of the booth.
  const slats=[], side=[];
  for(let i=0;i<96;i++) {
    const x=-5.45+i*.114;
    if(x>-.9 && x<2.7) continue;
    slats.push({p:[x,2.08,-3.91]});
  }
  for(let i=0;i<77;i++) side.push({p:[-5.55,2.12,-3.7+i*.12]});
  instances(room,new T.BoxGeometry(.065,3.8,.085),m.foam,slats);
  instances(room,new T.BoxGeometry(.085,3.8,.064),m.foam,side);
  // The booth extends behind the glazing.
  box(room,m.wall,3.9,3.8,.18,.9,1.9,-6.5);
  for(const x of [-.96,2.76])box(room,m.wall,.14,3.8,2.6,x,1.9,-5.22);
  box(room,m.wood,3.65,.04,2.5,.9,.01,-5.22);
  box(room,m.black,3.6,2.8,.08,.9,1.8,-6.35);
  box(room,m.wood,3.65,.08,.15,.9,3.12,-3.78);
  box(room,m.wood,3.65,.08,.15,.9,.92,-3.78);
  for(const x of [-.93,2.73])box(room,m.wood,.09,2.23,.15,x,2.02,-3.78);
  for(let i=0;i<18;i++)box(room,m.foam,.12,2.7,.1,-.78+i*.195,1.8,-6.25);
  box(room,m.led,2.9,.035,.17,.9,3.25,-5.6);
  const glass=box(room,m.glass,3.55,2.1,.015,.9,2.02,-3.69);
  glass.renderOrder=3;
  cylinder(room,m.dark,.28,.3,.06,1.0,.06,-5.15);
  rod(room,m.metal,[1,.08,-5.15],[1,1.64,-5.15],.025);
  const boothMic=microphone(room,m,1.0,1.85,-5.15,1.05);
  boothMic.rotation.z=-.15;
  rod(room,m.metal,[1,1.62,-5.15],[1.2,1.4,-5.15],.022);
  box(room,m.cyan,11,.027,.035,0,3.84,-3.89);
  box(room,m.blue,.035,.035,8,-5.48,3.83,.2);
  box(room,m.cyan,11,.025,.035,0,.12,-3.85);
  for(const x of [-3.5,0,3.5]) {
    box(room,m.dark,2.1,.12,.35,x,4.22,-1.8,.035);
    box(room,m.led,1.85,.025,.19,x,4.15,-1.8);
  }
  brandSign(room,logo,-3.35,2.65,-3.73,.75);
  // Flush floor joints are kept thin to preserve the architectural scale.
  const joints=[];
  for(let x=-5;x<=5;x++)joints.push({p:[x,-.012,1]});
  instances(room,new T.BoxGeometry(.008,.004,13),m.dark,joints);
  return room;
}

function worktop(g,m,w=4.4,d=1.5) {
  box(g,m.wood,w,.17,d,0,.91,.85,.04);
  for(const x of [-w*.39,w*.39]) {
    box(g,m.metal,.12,.86,d*.77,x,.43,.85,.025);
    box(g,m.dark,.3,.07,d*.87,x,.05,.85,.025);
  }
}
function speakerPair(g,m) {
  for(const x of [-1.8,1.8]) {
    box(g,m.metal,.42,.52,.39,x,1.05,-1.2,.025);
    monitor(g,m,x,1.72,-1.2);
  }
}
function mainControl(g,m,meters) {
  box(g,m.wood,4.55,.15,1.48,0,.76,1.04,.045);
  box(g,m.metal,4.38,.20,1.31,0,.62,1.04,.045);
  for(const x of [-1.83,1.83]){
    box(g,m.dark,.3,.61,1.06,x,.31,1.04,.05);
    box(g,m.metal,.43,.06,1.2,x,.045,1.04,.025);
  }
  box(g,m.rubber,3.7,.095,.11,0,.77,1.77,.03);
  consoleDesk(g,m,meters);
  for(const x of [-1.7,1.7]) {
    box(g,m.metal,.43,.42,.39,x,1.05,-1.12,.02);
    monitor(g,m,x,1.68,-1.12);
  }
  display(g,m,-.75,1.85,-1.5,1.28,'audio',0);
  display(g,m,.67,1.85,-1.5,1.28,'audio',1);
  box(g,m.wood,4.3,.12,.85,0,1.08,-1.45,.025);
  headphones(g,m,2.13,1.25,-.6);
}
function keys(g,m) {
  const k=group(g,0,1.09,.95);
  box(k,m.dark,3.5,.18,.89,0,0,0,.045);
  const whites=[], blacks=[];
  const count=28,step=3.24/count;
  for(let i=0;i<count;i++){
    const x=-1.62+(i+.5)*step;
    whites.push({p:[x,.13,.13]});
    if(![2,6].includes(i%7) && i<count-1)blacks.push({p:[x+step/2,.20,-.01]});
  }
  instances(k,new T.BoxGeometry(step-.008,.07,.54),m.silver,whites);
  instances(k,new T.BoxGeometry(.068,.085,.29),m.black,blacks);
  box(k,m.metal,3.25,.04,.16,0,.12,-.35);
  const pads=[];
  for(let i=0;i<8;i++)for(let j=0;j<2;j++)pads.push({p:[-.58+i*.16,.16,-.38+j*.075]});
  instances(k,new T.BoxGeometry(.115,.025,.061),m.cyan,pads);
}
function music(g,m,meters) {
  worktop(g,m,4.8,1.65);keys(g,m);
  speakerPair(g,m);
  display(g,m,0,1.93,-1.38,1.7,'audio',2);
  const pad=group(g,-1.97,1.12,.55);pad.rotation.y=.12;
  box(pad,m.metal,.55,.13,.66,0,0,0,.035);
  const p=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)p.push({p:[-.17+i*.17,.075,-.2+j*.19]});
  const pads=instances(pad,new T.BoxGeometry(.13,.025,.14),m.blue,p);
  meters.push({object:pads,count:p.length,kind:'pads'});
  const synth=group(g,1.98,1.12,.55);
  box(synth,m.dark,.48,.13,.68,0,0,0,.025);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)cylinder(synth,m.silver,.026,.03,.055,-.14+i*.14,.09,-.2+j*.19,12);
}
function popFilter(g,m,x,y,z) {
  ring(g,m.metal,.23,.02,x,y,z);
  const disk=mesh(g,new T.CircleGeometry(.215,40),m.rubber,x,y,z);
  disk.material=m.rubber.clone();disk.material.side=T.DoubleSide;disk.material.transparent=true;disk.material.opacity=.84;
  rod(g,m.metal,[x+.2,y-.05,z],[x+.37,y-.48,z-.13],.014);
}
function sound(g,m) {
  box(g,m.wood,2.6,.13,1.15,0,.95,.45,.04);
  for(const x of [-1,1])box(g,m.metal,.12,.9,.8,x,.45,.45);
  cylinder(g,m.dark,.28,.3,.06,-.38,1.05,.08);
  rod(g,m.metal,[-.38,1.08,.08],[-.38,1.65,.08],.025);
  rod(g,m.metal,[-.38,1.65,.08],[0,1.7,-.12],.025);
  microphone(g,m,0,1.85,-.12,1.35);
  popFilter(g,m,.05,1.85,.2);
  headphones(g,m,.92,1.18,.43);
  display(g,m,-1.65,1.55,-.8,.9,'audio',3);
}
function cameraRig(g,m) {
  const c=group(g,0,1.53,.05);c.rotation.y=-.38;
  box(c,m.metal,.78,.48,.63,0,0,0,.06);
  box(c,m.black,.49,.24,.13,0,.03,-.37,.03);
  const lens=cylinder(c,m.dark,.19,.22,.45,0,0,.48,40);lens.rotation.x=Math.PI/2;
  for(let i=0;i<5;i++)ring(c,m.silver,.202-i*.003,.009,0,0,.3+i*.08);
  box(c,m.black,.46,.36,.12,0,0,.76,.035);
  const glass=cylinder(c,m.glass,.155,.155,.025,0,0,.83,40);glass.rotation.x=Math.PI/2;
  box(c,m.dark,.37,.07,.19,0,.32,0,.02);
  rod(c,m.metal,[-.17,.22,0],[-.17,.34,0],.025);
  rod(c,m.metal,[.17,.22,0],[.17,.34,0],.025);
  box(c,m.amber,.04,.02,.01,.28,.13,.32);
  cylinder(g,m.metal,.095,.095,.35,0,1.11,.05);
  for(let i=0;i<3;i++){
    const a=i*Math.PI*2/3;
    rod(g,m.metal,[0,1,.05],[Math.cos(a)*.75,.04,.05+Math.sin(a)*.75],.045);
    cylinder(g,m.rubber,.075,.075,.05,Math.cos(a)*.75,.04,.05+Math.sin(a)*.75);
  }
}
function filmLight(g,m,x,z) {
  rod(g,m.metal,[x,0,z],[x,2.45,z],.025);
  for(let i=0;i<3;i++){
    const a=i*2.094;
    rod(g,m.metal,[x,.32,z],[x+Math.cos(a)*.42,.04,z+Math.sin(a)*.42],.02);
  }
  const lamp=group(g,x,2.45,z);lamp.rotation.y=x>0?.45:-.45;
  box(lamp,m.dark,.8,.55,.16,0,0,0,.035);
  box(lamp,m.led,.65,.4,.02,0,0,.09);
  for(const y of [-.3,.3])box(lamp,m.metal,.82,.08,.22,0,y,.04);
}
function video(g,m) {
  cameraRig(g,m);filmLight(g,m,-2,-1.15);filmLight(g,m,2,-1.4);
  display(g,m,-1.55,1.25,.15,.94,'video');
}
function media(g,m,meters) {
  consoleDesk(g,m,meters,true);
  for(const x of [-1.38,0,1.38]) display(g,m,x,2.03,-1.5,1.27,'media',Math.round(x+2));
  box(g,m.wood,4.2,.14,.7,0,1.1,-1.5,.03);
}
function arm(g,m,x,z,dir) {
  cylinder(g,m.dark,.13,.13,.06,x,1.06,z);
  const a=[x,1.1,z],b=[x,1.85,z-.12],c=[x+dir*.62,1.73,z+.12];
  rod(g,m.metal,a,b,.032);rod(g,m.metal,b,c,.032);
  rod(g,m.silver,[x,1.78,z-.12],[x+dir*.6,1.66,z+.12],.012);
  const mic=microphone(g,m,c[0],c[1]-.13,c[2],.82);
  mic.rotation.z=dir*.65;
}
function podcast(g,m) {
  worktop(g,m,3.65,1.45);
  arm(g,m,-1.45,.58,1);arm(g,m,1.45,.58,-1);
  headphones(g,m,-.7,1.11,.98);headphones(g,m,.75,1.11,.95);
  box(g,m.dark,.36,.08,.3,0,1.06,.7,.02);
  box(g,m.amber,.17,.012,.1,0,1.11,.7);
}
function roomDetails(g,m,id) {
  if(id==='control')return;
  if(id==='production-musicale') {
    box(g,m.dark,4.7,.12,.16,0,3.35,-3.45,.025);
    for(let i=0;i<16;i++)box(g,i%4===0?m.amber:m.blue,.12,.035,.025,-2.1+i*.28,3.35,-3.35);
  }
  if(id==='studio-son') {
    box(g,m.foam,4.4,2.9,.14,-.15,1.65,-2.9);
    const wedges=[];
    for(let x=0;x<22;x++)for(let y=0;y<5;y++)
      wedges.push({p:[-2.2+x*.2,.45+y*.55,-2.78],r:[0,0,(x%2?1:-1)*.08]});
    instances(g,new T.BoxGeometry(.09,.48,.12),m.dark,wedges);
    box(g,m.amber,1.1,.025,.025,-1.3,3.15,-2.72);
  }
  if(id==='contenus-video') {
    box(g,m.black,5.5,3.3,.12,0,1.72,-2.8);
    const folds=[];
    for(let i=0;i<48;i++)folds.push({p:[-2.65+i*.112,1.72,-2.68+Math.sin(i*.85)*.055]});
    instances(g,new T.BoxGeometry(.084,3.22,.08),m.rubber,folds);
    box(g,m.metal,5.5,.08,.14,0,3.4,-2.65);
  }
  if(id==='media-communication') {
    box(g,m.black,5.15,2.1,.16,0,2.1,-2.85,.04);
    for(let x=0;x<3;x++)for(let y=0;y<2;y++)
      display(g,m,-1.65+x*1.65,1.6+y*.91,-2.72,1.47,'media',x+y);
  }
  if(id==='podcast-chroniques') {
    box(g,m.wood,5.3,2.9,.14,0,1.65,-2.88);
    const slats=[];
    for(let i=0;i<40;i++)slats.push({p:[-2.5+i*.128,1.65,-2.77]});
    instances(g,new T.BoxGeometry(.048,2.8,.055),m.dark,slats);
    box(g,m.amber,3.9,.025,.035,0,3.11,-2.74);
  }
}
export function createStudio(scene,m,logo) {
  architecture(scene,m,logo);
  scene.add(new T.HemisphereLight('#b9d9ff','#263044',1.65));
  const key=new T.DirectionalLight('#e3eaff',2.6);
  key.position.set(1.5,5,3);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:20});
  key.shadow.bias=-.0004;key.shadow.normalBias=.025;scene.add(key);
  const point=(color,intensity,x,y,z,range)=>{
    const l=new T.PointLight(color,intensity,range,2);l.position.set(x,y,z);scene.add(l);return l;
  };
  const fill=point('#00cfff',24,-3,2.6,-2.7,8);
  const rim=point('#1c60ff',30,3,3,-2.8,9);
  point('#b6d9ff',10,1,2.8,-5.3,4);
  point('#d1e4ff',12,0,3.5,1,6);
  let stage=null,meters=[];
  function select(id) {
    if(stage) {
      scene.remove(stage);
      disposeGroup(stage);
    }
    meters=[];stage=group(scene);
    roomDetails(stage,m,id);
    const palette={
      'studio-son':['#45bfe7','#3976da'],
      'contenus-video':['#d0e1ff','#2875ff'],
      'media-communication':['#00d9ff','#1463ff'],
      'podcast-chroniques':['#e3a664','#397acc']
    }[id]||['#00cfff','#1c60ff'];
    fill.color.set(palette[0]);rim.color.set(palette[1]);
    if(id==='production-musicale')music(stage,m,meters);
    else if(id==='studio-son')sound(stage,m);
    else if(id==='contenus-video')video(stage,m);
    else if(id==='media-communication')media(stage,m,meters);
    else if(id==='podcast-chroniques')podcast(stage,m);
    else mainControl(stage,m,meters);
    stage.traverse(o=>{if(o.isMesh && !o.material.transparent){o.castShadow=true;o.receiveShadow=true;}});
  }
  select('control');
  return {select,update(time){
    for(const item of meters) {
      if(item.kind==='vu') {
        const attr=item.object.instanceMatrix;
        for(let i=0;i<item.count;i++) {
          const level=3+Math.floor(3*Math.sin(time*2.1+Math.floor(i/8)*.66));
          item.object.setColorAt(i,new T.Color(i%8>level?'#172937':i%8>5?'#e9ac4c':'#4ce2ee'));
        }
        if(item.object.instanceColor)item.object.instanceColor.needsUpdate=true;
        attr.needsUpdate=false;
      } else {
        for(let i=0;i<item.count;i++)item.object.setColorAt(i,new T.Color((Math.floor(time*2)+i)%4===0?'#ffffff':'#538baf'));
        if(item.object.instanceColor)item.object.instanceColor.needsUpdate=true;
      }
    }
  }};
}
function disposeGroup(root) {
  // Rounded boxes are shared by the scene, while screen textures and other
  // per-object resources are released when changing rooms.
  root.traverse(o=>{
    if(!o.isMesh)return;
    const g=o.geometry;
    if(!['BoxGeometry','ExtrudeGeometry'].includes(g.type))g.dispose();
    const mat=o.material;
    if(mat?.map?.isCanvasTexture){mat.map.dispose();mat.dispose();}
  });
}
