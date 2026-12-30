import {copyFileSync,existsSync} from 'node:fs';
import {basename,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readContent,writeContent} from '../data/store.mjs';
const file=process.argv[2], description=process.argv.slice(3).join(' ');
if(!file||!existsSync(file)) {console.error('Usage : npm run media -- chemin/fichier "Description"');process.exit(1);}
const ext=extname(file).toLowerCase();
if(!['.webp','.png','.jpg','.jpeg','.mp3','.wav','.ogg','.mp4','.webm','.pdf'].includes(ext)) {console.error('Format non pris en charge.');process.exit(1);}
const name=Date.now()+'-'+basename(file).replace(/[^a-zA-Z0-9._-]/g,'-');
const dest=fileURLToPath(new URL('../public/media/'+name,import.meta.url));
copyFileSync(file,dest);
const c=readContent(); c.media.push({path:'/media/'+name,description,alt:description});
writeContent({media:c.media});
console.log('Média disponible : /media/'+name+' — redémarrer le serveur pour le publier.');
