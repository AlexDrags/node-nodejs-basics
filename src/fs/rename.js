import { rename as mv, readdir } from 'fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const rename = async () => {
  // Write your code here
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const files = await readdir(`${__dirname}/files/`);
  try {
    if (!files.includes('wrongFilename.txt')) {
      throw new Error('FS operation failed');
    }
    const promise = await mv(`${__dirname}/files/wrongFilename.txt`, `${__dirname}/files/properFilename.md`);
  } catch (err) {
    console.error(err);
  }

};

await rename();
