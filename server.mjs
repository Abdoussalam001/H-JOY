import http from 'node:http';
import {readFileSync, readdirSync, statSync, createReadStream} from 'node:fs';
import {join, extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readContent, saveRequest} from './data/store.mjs';
import {render} from './views.mjs';
import {notifyRequest} from './notify.mjs';
import {esc, nav, polePath, memberPath, projectPath} from './lib.mjs';

const root=fileURLToPath(new URL('./public/',import.meta.url));
const types={'.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg','.mp4':'video/mp4','.webm':'video/webm','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};
function files(dir,prefix='') {
  const map=new Map();
  for(const item of readdirSync(dir,{withFileTypes:true})) {
    const path=join(dir,item.name), url=prefix+'/'+item.name;
    if(item.isDirectory()) for(const [k,v] of files(path,url)) map.set(k,v);
    else map.set(url,path);
  }
  return map;
}
const assets=files(root);
function send(res,status,type,body) {res.writeHead(status,{'Content-Type':type});res.end(body);}
async function contactRequest(req,res) {
  let body='';
  for await(const chunk of req) body+=chunk;
  const formEncoded=(req.headers['content-type']||'').startsWith('application/x-www-form-urlencoded');
  let r;
  try {r=formEncoded?Object.fromEntries(new URLSearchParams(body)):(JSON.parse(body)||{});} catch {return send(res,400,'application/json',JSON.stringify({error:'Demande illisible.'}));}
  const fields=['name','email','phone','pole','type','message'];
  r=Object.fromEntries(fields.map(k=>[k,String(r[k]||'').trim()]));
  if(!r.name||!r.email.includes('@')||!r.message||r.name.length>120||r.email.length>254||r.phone.length>40||r.message.length>5000)
    return send(res,400,'application/json',JSON.stringify({error:'Vérifiez les champs de votre demande.'}));
  const c=readContent();
  if(r.pole&&!c.poles.some(p=>p.active&&p.slug===r.pole))
    return send(res,400,'application/json',JSON.stringify({error:'Pôle inconnu.'}));
  saveRequest(r);
  notifyRequest(r,c.settings.email).catch(()=>console.error('Notification e-mail indisponible. La demande reste enregistrée.'));
  if(formEncoded){res.writeHead(303,{Location:'/contact?envoye=1'});return res.end();}
  send(res,201,'application/json',JSON.stringify({ok:true}));
}
export function createServer() {
  return http.createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost'), path=url.pathname;
      if(req.method==='POST'&&(path==='/api/contact'||path==='/contact')) return await contactRequest(req,res);
      if(req.method!=='GET'&&req.method!=='HEAD') return send(res,405,'text/plain','Méthode indisponible.');
      const file=assets.get(decodeURIComponent(path));
      if(file) {
        const size=statSync(file).size, type=types[extname(file).toLowerCase()]||'application/octet-stream';
        const range=req.headers.range;
        if(range && /^bytes=\d+-\d*$/.test(range)) {
          const [a,b]=range.slice(6).split('-'), start=Number(a), end=b?Math.min(Number(b),size-1):size-1;
          if(start>end||start>=size) {res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end();}
          res.writeHead(206,{'Content-Type':type,'Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1,'Accept-Ranges':'bytes'});
          if(req.method==='HEAD') return res.end();
          return createReadStream(file,{start,end}).pipe(res);
        }
        const cache=['.js','.css'].includes(extname(file).toLowerCase())?'no-cache':'public, max-age=3600';
        res.writeHead(200,{'Content-Type':type,'Content-Length':size,'Cache-Control':cache});
        return req.method==='HEAD'?res.end():createReadStream(file).pipe(res);
      }
      const c=readContent();
      if(path==='/robots.txt') return send(res,200,'text/plain','User-agent: *\nAllow: /\n'+(c.settings.siteUrl?'Sitemap: '+c.settings.siteUrl+'/sitemap.xml\n':''));
      if(path==='/sitemap.xml') {
        const paths=[...nav.map(n=>n[0]),...c.poles.map(polePath),...c.members.map(memberPath),...c.projects.map(projectPath)];
        const base=c.settings.siteUrl.replace(/\/$/,'');
        return send(res,200,'application/xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${base?paths.map(p=>`<url><loc>${esc(base+p)}</loc></url>`).join(''):''}</urlset>`);
      }
      const page=render(c,path,url.searchParams);
      send(res,page.status,'text/html; charset=utf-8',req.method==='HEAD'?'':page.html);
    } catch(err) {
      console.error(err.message);
      if(!res.headersSent) send(res,500,'text/plain; charset=utf-8','Une erreur est survenue.');
      else res.end();
    }
  });
}
if(process.argv[1] && fileURLToPath(import.meta.url)===process.argv[1]) {
  const port=Number(process.env.PORT||3000);
  createServer().listen(port,()=>console.log('Elgor Creative Hub : http://localhost:'+port));
}
