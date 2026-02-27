import { deleteOldLogs } from '../utils/retention';


import fs from 'fs';
import path from 'path';

const backupDir = path.resolve(__dirname, '../../../backups');
const maxBackups = parseInt(process.env.MAX_BACKUPS || '7', 10); // padrão: 7 backups

async function runRetention() {
  // Retenção de logs (banco)
  const deleted = await deleteOldLogs();
  console.log(`Logs antigos removidos: ${deleted}`);

  // Retenção de backups locais
  if (fs.existsSync(backupDir)) {
    const files = fs.readdirSync(backupDir)
      .filter(f => f.startsWith('backup_') && f.endsWith('.sql'))
      .map(f => ({
        name: f,
        time: fs.statSync(path.join(backupDir, f)).mtime.getTime()
      }))
      .sort((a, b) => b.time - a.time);
    if (files.length > maxBackups) {
      const toDelete = files.slice(maxBackups);
      toDelete.forEach(f => {
        fs.unlinkSync(path.join(backupDir, f.name));
        console.log('Backup removido por retenção:', f.name);
      });
    }
  }
  process.exit(0);
}

runRetention();
