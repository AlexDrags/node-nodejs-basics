import { writeFile, readdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const create = async () => {
  // Write your code here
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);
  const files = await readdir(`${__dirname}/files/`);

  try {
    if (files.includes('fresh.txt')) {
      throw new Error('FS operation failed');
    }
    const promise = await writeFile(`${__dirname}/files/fresh.txt`, 'I am fresh and young')
  } catch (err) {
    console.error(err);
  }
};

await create();
