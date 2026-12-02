import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = join(root, 'dist');
// Clear cached output so an old ARD or Poppy file cannot leak into this condition.
rmSync(output, { recursive: true, force: true });
cpSync(join(root, 'public'), output, { recursive: true });
console.log('Built Cedar website with Zendesk-hosted Poppy discovery via Render redirect');
