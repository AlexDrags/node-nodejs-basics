const { dirname } = await import('node:path');
const { fileURLToPath } = await import('node:url');
const { readdir } = await import('node:fs/promises');

const list = async () => {
  // Write your code here
  const fileUrl = fileURLToPath(import.meta.url);
  const dirFile = dirname(fileUrl);

  try {
    const files = await readdir(`${dirFile}/files/`);
    if (files.length === 0) {
      throw new Error('FS operation failed');
    }
    files.forEach(file => console.log(file));
  } catch (err) {
    console.error(err);
  }
};

await list();
