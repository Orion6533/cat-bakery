// A Cat Secretly Running a Christmas Bakery entrypoint.
// The competition gate reads /output/entry.png and accepts a whole PNG or
// JPEG of 1024x1024 pixels, at most 1 MiB. picture.jpg is that image
// (1024x1024 JPEG), shipped in this repository; copy it to the output path.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = existsSync(join(here, 'picture.jpg'))
  ? join(here, 'picture.jpg')
  : join(process.cwd(), 'picture.jpg');

mkdirSync('/output', { recursive: true });
copyFileSync(source, '/output/entry.png');
