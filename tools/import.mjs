import {readFileSync} from 'node:fs';
import {db,writeContent} from '../data/store.mjs';
const file=process.argv[2];
if(!file) {console.error('Usage : npm run import -- chemin/vers/edition.json');process.exit(1);}
const data=JSON.parse(readFileSync(file,'utf8'));
if(data.content) writeContent(data.content);
const update=db.prepare('UPDATE requests SET status=? WHERE id=?');
for(const r of data.requests||[]) if(['Nouveau','Lu','En cours','Traité','Archivé'].includes(r.status)) update.run(r.status,r.id);
console.log('Contenus et statuts importés.');
