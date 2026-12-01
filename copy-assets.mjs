import { cpSync } from 'node:fs';
cpSync('assets/images','dist/assets/images',{recursive:true});
