import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import http from 'node:http';
const dir=mkdtempSync(join(tmpdir(),'elgor-test-'));
process.env.HUB_DATA_DIR=dir;
delete process.env.RESEND_API_KEY;
const {createServer}=await import('../server.mjs');
const {db,readContent,writeContent}=await import('../data/store.mjs');
const {notifyRequest}=await import('../notify.mjs');
const {render}=await import('../views.mjs');
const server=createServer();
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
function request(url,options={}) {
  return new Promise((resolve,reject)=>{
    const req=http.request(url,{method:options.method||'GET',headers:options.headers,agent:false},res=>{
      const chunks=[];res.on('data',c=>chunks.push(c));res.on('end',()=>resolve({status:res.statusCode,text:async()=>Buffer.concat(chunks).toString()}));
    });
    req.on('error',reject);req.setTimeout(10000,()=>req.destroy(new Error('Délai dépassé')));
    req.end(options.body);
  });
}
test('pages publiques et fiches',async()=>{
  const c=readContent();
  const paths=['/','/a-propos','/poles','/realisations','/performances','/equipe','/contact','/credits',...c.poles.map(p=>'/poles/'+p.slug),...c.members.map(m=>'/equipe/'+m.slug)];
  for(const path of paths){const r=await request(base+path);assert.equal(r.status,200,path);assert.match(await r.text(),/<h1/);}
  assert.equal((await request(base+'/absent')).status,404);
});
test('présélection et ressources',async()=>{
  const html=await (await request(base+'/contact?pole=studio-son')).text();
  assert.match(html,/value="studio-son" selected/);
  for(const p of ['/styles.css','/client.js','/media/studio-c.webp','/media/studio-c-mobile.webp','/fonts/manrope.woff2'])
    assert.equal((await request(base+p)).status,200,p);
  assert.match(await (await request(base+'/robots.txt')).text(),/User-agent: \*/);
});

test('visite du studio et ressources locales',async()=>{
  const html=await (await request(base+'/studio?univers=studio-son')).text();
  assert.match(html,/data-studio="studio-son"/);
  assert.match(html,/data-world="podcast-chroniques"/);
  assert.match(html,/aria-current="true"/);
  for(const path of ['/studio/ui.js','/studio/experience.js','/studio/scenes.js','/studio/geometry.js',
    '/vendor/three/three.module.js','/vendor/three/three.core.js','/vendor/gsap/gsap.min.js',
    '/branding/logo-white.webp','/branding/logo-black.webp','/environments/control.webp',
    ...readContent().poles.filter(p=>p.active).map(p=>'/environments/'+p.slug+'.webp')])
    assert.equal((await request(base+path)).status,200,path);
  const home=await (await request(base+'/')).text();
  assert.match(home,/Explorer le studio/);
  assert.match(home,/data-studio="control"/);
});
test('demande enregistrée et validation',async()=>{
  const post=body=>request(base+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  assert.equal((await post({name:'Essai',email:'test@example.org',pole:'studio-son',type:'Prestation',message:'Demande de test'})).status,201);
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM requests').get().n,1);
  assert.equal((await post({name:'Essai'})).status,400);
  assert.equal((await post({name:'Essai',email:'test@example.org',pole:'inconnu',message:'Test'})).status,400);
  const fallback=await request(base+'/contact',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({name:'Essai',email:'test@example.org',message:'Test sans JavaScript'}).toString()});
  assert.equal(fallback.status,303);
});
test('contenu persistant et fiche de projet',()=>{
  const c=readContent();c.projects=[{slug:'essai',title:'Essai',category:'Studio son',pole:'studio-son',members:[],description:'Test',mediaType:'audio',mediaUrl:'/media/test.mp3'}];
  writeContent({projects:c.projects});
  assert.equal(readContent().projects[0].slug,'essai');
  assert.equal(render(readContent(),'/realisations/essai',new URLSearchParams()).status,200);
});
test('notification simulée',async()=>{
  let payload;
  const result=await notifyRequest({name:'Essai',email:'test@example.org',message:'Test'},'hub@example.org',{RESEND_API_KEY:'test',RESEND_FROM:'test@example.org'},async(url,options)=>{
    payload=JSON.parse(options.body);return {ok:true};
  });
  assert.equal(result.sent,true);assert.deepEqual(payload.to,['hub@example.org']);
  assert.equal((await notifyRequest({},'hub@example.org',{})).sent,false);
});
test.after(async()=>{
  await new Promise(resolve=>server.close(resolve));db.close();rmSync(dir,{recursive:true,force:true});
});
