import {readFileSync} from 'node:fs';
const text=readFileSync(new URL('../.env.local',import.meta.url),'utf8');const key=text.match(/^CHLOE_ADMIN_KEY=(.+)$/m)?.[1];console.log(key?`Chloe teacher access: ${key}\nOpen http://localhost:3000/admin/`:'Set CHLOE_ADMIN_KEY in .env.local first.');
