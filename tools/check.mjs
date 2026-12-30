import {readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root=fileURLToPath(new URL('../',import.meta.url));
async function check(dir){
  for(const item of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,item.name);
    if(item.isDirectory()){
      if(!['node_modules','vendor'].includes(item.name))await check(path);
    }else if(/\.(mjs|js)$/.test(item.name)){
      const result=spawnSync(process.execPath,['--check',path],{encoding:'utf8'});
      if(result.status!==0){process.stderr.write(result.stderr);process.exit(1);}
    }
  }
}
for(const dir of ['public','data','tools','tests'])await check(join(root,dir));
for(const name of ['server.mjs','views.mjs','lib.mjs','notify.mjs']){
  const result=spawnSync(process.execPath,['--check',join(root,name)],{encoding:'utf8'});
  if(result.status!==0){process.stderr.write(result.stderr);process.exit(1);}
}
console.log('Syntaxe JavaScript vérifiée.');
