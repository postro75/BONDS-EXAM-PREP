// Jednorazowe generowanie efektów dźwiękowych przez ElevenLabs (Text to Sound Effects).
// Uruchomienie: ELEVENLABS_API_KEY=... node scripts/generate-sounds.mjs
// Klucz jest czytany tylko ze zmiennej środowiskowej i nigdy nie trafia do kodu strony.
// Wynikowe pliki zapisywane są jako public/sounds/<nazwa>-elevenlabs.mp3 (nie nadpisują nagrań CC0).
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API_URL = 'https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128';
const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/sounds');

const SOUNDS = [
  {
    name: 'applause',
    text: 'Short warm applause from a small audience, a few seconds of clapping that fades out quickly, no voices, no cheering',
    duration_seconds: 1.5,
  },
  {
    name: 'fanfare',
    text: 'Short triumphant brass fanfare, bright trumpets playing a victory flourish, celebratory game success jingle',
    duration_seconds: 2.5,
  },
];

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error('Brak zmiennej ELEVENLABS_API_KEY.');
  process.exit(1);
}

const only = process.argv.slice(2);
await mkdir(OUT_DIR, { recursive: true });

for (const sound of SOUNDS) {
  if (only.length > 0 && !only.includes(sound.name)) continue;
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: sound.text,
      duration_seconds: sound.duration_seconds,
      prompt_influence: 0.6,
    }),
  });
  if (!res.ok) {
    console.error(`${sound.name}: HTTP ${res.status} ${await res.text()}`);
    process.exit(1);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const file = path.join(OUT_DIR, `${sound.name}-elevenlabs.mp3`);
  await writeFile(file, buf);
  console.log(`${sound.name}: zapisano ${file} (${buf.length} B, koszt: ${res.headers.get('character-cost') ?? '?'})`);
}
