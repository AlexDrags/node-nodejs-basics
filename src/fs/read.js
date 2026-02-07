import { readFile, readdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const read = async () => {
  // Write your code here
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  try {
    const files = await readdir(`${__dirname}/files/`);
    if (!files.includes('fileToRead.txt')) {
      throw new Error('FS operation failed');
    }
    const data = await readFile(`${__dirname}/files/fileToRead.txt`, 'utf-8');
    console.log(data);
  } catch (err) {
    console.error(err);
  }
};

await read();
