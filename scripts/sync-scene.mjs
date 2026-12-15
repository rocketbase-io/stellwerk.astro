/**
 * Holt Szene und Icons aus brand/ (versionierte Quelle der CI) in die Website.
 *
 * - brand/scene/stellwerk.svg → src/assets/scene/stellwerk.svg
 * - brand/scene/sprites/      → public/scene/sprites/
 * - brand/scene/stellwerk.css → src/styles/scene.css, angepasst:
 *   die Szene füllt ihren Rahmen statt des Fensters, .scene-paused hält sie an.
 * - brand/logo/stellwerk-icon-reduziert-alle-farben.svg → src/assets/branding/logomark.svg
 *   und public/logo.svg (Bildmarke in Navigation und Footer, Vorlage für PWA-Icons und OG-Bilder)
 * - brand/logo/favicon*.svg, favicon.ico, apple-touch-icon.png → public/
 *   (favicon-green|yellow|red.svg sind das Favicon als Status)
 * - brand/logo/stellwerk-logo-3-gleise.svg → public/logo-tracks.svg (Ladeanzeige der Szene)
 *
 * Aufruf: pnpm scene:sync
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scene = resolve(root, 'brand/scene');
const logo = resolve(root, 'brand/logo');
const icon = resolve(logo, 'stellwerk-icon-reduziert-alle-farben.svg');
const favicons = [
  'favicon.svg',
  'favicon.ico',
  'favicon-green.svg',
  'favicon-yellow.svg',
  'favicon-red.svg',
  'apple-touch-icon.png',
];

for (const f of [
  resolve(scene, 'stellwerk.svg'),
  resolve(scene, 'stellwerk.css'),
  icon,
  ...favicons.map((f) => resolve(logo, f)),
]) {
  if (!existsSync(f)) {
    console.error(`Fehlt: ${f}`);
    process.exit(1);
  }
}

mkdirSync(resolve(root, 'src/assets/scene'), { recursive: true });
cpSync(resolve(scene, 'stellwerk.svg'), resolve(root, 'src/assets/scene/stellwerk.svg'));

const sprites = resolve(root, 'public/scene/sprites');
rmSync(sprites, { recursive: true, force: true });
cpSync(resolve(scene, 'sprites'), sprites, { recursive: true });

let css = readFileSync(resolve(scene, 'stellwerk.css'), 'utf8');
const fixed = /#stellwerk\s*\{[^}]*position:\s*fixed[^}]*\}/;
if (!fixed.test(css)) {
  console.error(
    'Regel "#stellwerk { position: fixed … }" nicht gefunden; scene.css von Hand prüfen.'
  );
  process.exit(1);
}
css = css.replace(fixed, '#stellwerk { display: block; width: 100%; height: 100%; }');
writeFileSync(
  resolve(root, 'src/styles/scene.css'),
  `/* Erzeugt von scripts/sync-scene.mjs aus brand/scene/stellwerk.css.
   Nicht von Hand ändern, sondern dort und dann \`pnpm scene:sync\`. */
${css}
/* Website: anhalten, solange die Szene nicht zu sehen ist (Scene.astro). */
.scene-paused #stellwerk,
.scene-paused #stellwerk * {
  animation-play-state: paused !important;
}
`
);

cpSync(icon, resolve(root, 'src/assets/branding/logomark.svg'));
cpSync(icon, resolve(root, 'public/logo.svg'));
// Großes Logo mit Gleisen, für die Ladeanzeige der Szene
cpSync(resolve(logo, 'stellwerk-logo-3-gleise.svg'), resolve(root, 'public/logo-tracks.svg'));
for (const f of favicons) cpSync(resolve(logo, f), resolve(root, 'public', f));

console.warn('Szene und Icon übernommen.');
