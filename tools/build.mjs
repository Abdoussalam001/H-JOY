import {mkdir,copyFile,access} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root=fileURLToPath(new URL('../',import.meta.url));
const files=[
  ['node_modules/three/build/three.module.js','public/vendor/three/three.module.js'],
  ['node_modules/three/build/three.core.js','public/vendor/three/three.core.js'],
  ['node_modules/three/LICENSE','public/vendor/three/LICENSE.txt'],
  ['node_modules/gsap/dist/gsap.min.js','public/vendor/gsap/gsap.min.js'],
  ['node_modules/gsap/dist/ScrollTrigger.min.js','public/vendor/gsap/ScrollTrigger.min.js']
];
for(const [source,destination] of files){
  const dest=join(root,destination);
  await mkdir(join(dest,'..'),{recursive:true});
  await copyFile(join(root,source),dest);
}
for(const id of ['control','production-musicale','studio-son','contenus-video','media-communication','podcast-chroniques'])
  await access(join(root,'public/environments',id+'.webp'));
for(const name of ['logo-white.webp','logo-black.webp','monogram-white.webp','favicon.png'])
  await access(join(root,'public/branding',name));
console.log('Ressources du studio prêtes.');
