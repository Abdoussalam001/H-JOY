import {readFileSync,writeFileSync} from 'node:fs';
import {db,readContent} from '../data/store.mjs';
const template=readFileSync(new URL('./editor.html',import.meta.url),'utf8');
const data={content:readContent(),requests:db.prepare('SELECT * FROM requests ORDER BY id DESC').all()};
const json=JSON.stringify(data).replace(/</g,'\\u003c');
const out=new URL('../data/editor-local.html',import.meta.url);
writeFileSync(out,template.replace('/*INITIAL_DATA*/',json),'utf8');
console.log('Ouvrir ce fichier dans un navigateur : '+out.pathname);
