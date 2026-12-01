import { cpSync } from 'node:fs';

cpSync('assets/images', 'dist/assets/images', { recursive: true });
cpSync('assets/favicon.svg', 'dist/assets/favicon.svg');
