import { existsSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
if (!existsSync('.env')) {
  writeFileSync('.env', `PAYLOAD_SECRET=${randomBytes(48).toString('hex')}\nDATABASE_URI=file:./nexora.db\nNEXT_PUBLIC_SITE_URL=http://127.0.0.1:3000\n`, {flag:'wx'});
  console.log('Configuración local creada.');
} else console.log('.env ya existe; no se sobrescribió.');
