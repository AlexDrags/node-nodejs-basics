import { cp } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const copy = async () => {
  // Write your code here
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  const promise = await cp(`${__dirname}/files/`, `${__dirname}/files_copy/`, recursive=true);
};

await copy();
