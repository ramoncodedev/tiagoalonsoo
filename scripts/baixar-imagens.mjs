// Baixa as imagens e o vídeo do site antigo (Wix) e gera os arquivos otimizados em public/.
// Uso:  npm install && npm run imagens
// - Originais ficam em _originais/ (fora do deploy)
// - public/img/<chave>-800.webp e -1600.webp  (+ logo.png)
// - public/video/hero.mp4 (720p, sem áudio, se o ffmpeg estiver instalado) e hero.jpg

import { mkdir, writeFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { IMAGES, MEDIA_BASE, HERO_VIDEO } from '../src/data/images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirOrig = path.join(root, '_originais');
const dirImg = path.join(root, 'public', 'img');
const dirVideo = path.join(root, 'public', 'video');
await Promise.all([dirOrig, dirImg, dirVideo].map((d) => mkdir(d, { recursive: true })));

let sharp;
try { sharp = (await import('sharp')).default; } catch { console.error('Instale o sharp: npm install'); process.exit(1); }

const exists = (p) => access(p).then(() => true, () => false);

async function baixar(url, dest) {
  if (await exists(dest)) return;
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

const falhas = [];
for (const [key, img] of Object.entries(IMAGES)) {
  const orig = path.join(dirOrig, `${key}${path.extname(img.file)}`);
  try {
    await baixar(MEDIA_BASE + img.file, orig);
    if (img.keepPng) {
      await sharp(orig).resize({ width: 320 }).png({ compressionLevel: 9 }).toFile(path.join(dirImg, `${key}.png`));
    } else {
      for (const w of [800, 1600]) {
        await sharp(orig).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(path.join(dirImg, `${key}-${w}.webp`));
      }
    }
    console.log('ok ', key);
  } catch (e) {
    falhas.push(key);
    console.error('ERRO', key, e.message);
  }
}

// Vídeo do hero
const videoOrig = path.join(dirOrig, 'hero-original.mp4');
try {
  await baixar(HERO_VIDEO, videoOrig);
  let ffmpegOk = true;
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); } catch { ffmpegOk = false; }
  if (ffmpegOk) {
    execFileSync('ffmpeg', ['-y', '-i', videoOrig, '-an', '-vf', 'scale=-2:720', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-movflags', '+faststart', path.join(dirVideo, 'hero.mp4')], { stdio: 'ignore' });
    console.log('ok  vídeo (720p otimizado)');
  } else {
    await writeFile(path.join(dirVideo, 'hero.mp4'), await (await import('node:fs/promises')).readFile(videoOrig));
    console.log('ok  vídeo (cópia; instale o ffmpeg para comprimir — ver README)');
  }
} catch (e) {
  console.error('ERRO vídeo', e.message);
}

console.log(falhas.length ? `\nFalharam: ${falhas.join(', ')}` : '\nTudo pronto. Rode: npm run build');
