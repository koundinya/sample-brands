import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');
rmSync(output, {recursive:true, force:true});
cpSync(join(root, 'public'), output, {recursive:true});
console.log('Built Alder website with Poppy discovery and no OSD catalog');
