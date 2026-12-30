import {db} from '../data/store.mjs';
const [id,...words]=process.argv.slice(2);
if(id) {
  const status=words.join(' ');
  if(!['Nouveau','Lu','En cours','Traité','Archivé'].includes(status)) {console.error('Statut inconnu.');process.exit(1);}
  db.prepare('UPDATE requests SET status=? WHERE id=?').run(status,Number(id));
  console.log('Statut mis à jour.');
} else console.table(db.prepare('SELECT * FROM requests ORDER BY id DESC').all());
