import { copyFile } from 'node:fs/promises'

await copyFile(
  new URL('../src/library/FormModal.css', import.meta.url),
  new URL('../dist/library/index.css', import.meta.url),
)
