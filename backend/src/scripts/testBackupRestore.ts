// Script Node para testar backup/restore automatizado
import { execSync } from 'child_process';
import path from 'path';

const container = process.env.DB_CONTAINER || 'db';
const backupDir = path.resolve(__dirname, '../../../backups');

function run(cmd: string) {
  console.log('Executando:', cmd);
  execSync(cmd, { stdio: 'inherit' });
}

function testBackupRestore() {
  // 1. Backup
  run(`bash ../../backup.sh ${container} ${backupDir}`);
  // 2. Restaurar último backup
  const fs = require('fs');
  const files = fs.readdirSync(backupDir).filter((f: string) => f.endsWith('.sql'));
  if (!files.length) throw new Error('Nenhum backup encontrado');
  const lastBackup = files.sort().reverse()[0];
  run(`bash ../../restore.sh ${container} ${backupDir}/${lastBackup}`);
  console.log('Backup e restore testados com sucesso!');
}

testBackupRestore();
