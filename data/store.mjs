import { DatabaseSync } from 'node:sqlite';
import { mkdirSync,readFileSync,readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { seed } from './seed.mjs';

const dir = process.env.HUB_DATA_DIR ? resolve(process.env.HUB_DATA_DIR) : fileURLToPath(new URL('./', import.meta.url));
mkdirSync(dir, { recursive: true });
export const db = new DatabaseSync(join(dir,'hub.sqlite'));
db.exec('CREATE TABLE IF NOT EXISTS migrations (name TEXT PRIMARY KEY)');
const migrations=new URL('./migrations/',import.meta.url);
for(const name of readdirSync(migrations).filter(n=>n.endsWith('.sql')).sort()) {
  if(db.prepare('SELECT name FROM migrations WHERE name=?').get(name))continue;
  db.exec('BEGIN');
  try {
    db.exec(readFileSync(new URL(name,migrations),'utf8'));
    db.prepare('INSERT INTO migrations (name) VALUES (?)').run(name);
    db.exec('COMMIT');
  } catch(err) {db.exec('ROLLBACK');throw err;}
}
const insert = db.prepare('INSERT OR IGNORE INTO content (name,value) VALUES (?,?)');
for (const [key,value] of Object.entries(seed)) insert.run(key,JSON.stringify(value));
export function readContent() {
  return Object.fromEntries(db.prepare('SELECT name,value FROM content').all().map(r => [r.name,JSON.parse(r.value)]));
}
export function writeContent(content) {
  const save = db.prepare('INSERT OR REPLACE INTO content (name,value) VALUES (?,?)');
  for (const [key,value] of Object.entries(content)) if (key in seed) save.run(key,JSON.stringify(value));
}
export function saveRequest(r) {
  return db.prepare('INSERT INTO requests (name,email,phone,pole,type,message,created,status) VALUES (?,?,?,?,?,?,?,?)')
    .run(r.name,r.email,r.phone,r.pole,r.type,r.message,new Date().toISOString(),'Nouveau').lastInsertRowid;
}
