import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rm, readdir } from 'node:fs/promises';

const remove = async () => {
  // Write your code here
  const fileUrl = fileURLToPath(import.meta.url);
  const dirFile = dirname(fileUrl);
  try {
    const files = await readdir(`${dirFile}/files/`);
    if (!files.includes('fileToRemove.txt')) {
      throw new Error('FS operation failed');
    }
    await rm(`${dirFile}/files/fileToRemove.txt`);
  } catch (err) {
    console.error(err);
  }
};

await remove();
