/**
 * Extracción offline de perfil y posts de LinkedIn vía Apify.
 *
 * Herramienta INTERNA (no forma parte del build ni del sitio público). Descarga
 * los datos de tu propio perfil usando actores de Apify y los guarda como JSON
 * en `content/linkedin/` para análisis (optimización de perfil, estudio de tu
 * voz para futuros textos). Uso personal y ocasional.
 *
 * Uso:
 *   1. Copia `.env.local.example` a `.env.local` y rellena APIFY_TOKEN y
 *      LINKEDIN_PROFILE_URL (tu propio perfil).
 *   2. `npm run linkedin:fetch`            → perfil + posts
 *      `npm run linkedin:fetch -- --profile`  → solo perfil
 *      `npm run linkedin:fetch -- --posts`    → solo posts
 *      `npm run linkedin:fetch -- --dry-run`  → muestra qué se enviaría, sin llamar
 *
 * Los actores de Apify tienen esquemas de input propios y a veces cambian. Si
 * cambias de actor, ajusta su ID (env) y el builder de input más abajo, o pásale
 * un input completo por env (LINKEDIN_PROFILE_INPUT / LINKEDIN_POSTS_INPUT en JSON).
 *
 * Sin dependencias externas: usa `fetch` nativo (Node 20+).
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'content', 'linkedin');

// ---------------------------------------------------------------------------
// Carga mínima de .env.local (el script corre fuera de Next, que sí lo autolee).
// ---------------------------------------------------------------------------
async function loadEnv() {
  const file = path.join(ROOT, '.env.local');
  if (!existsSync(file)) return;
  const text = await readFile(file, 'utf8');
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

// ---------------------------------------------------------------------------
// Config (todo sobreescribible por env para no tocar código al cambiar de actor).
// ---------------------------------------------------------------------------
const CFG = () => ({
  token: process.env.APIFY_TOKEN,
  profileUrl: process.env.LINKEDIN_PROFILE_URL,
  // apimaestro: no exige "full permission" sobre la cuenta (a diferencia de
  // dev_fusion~linkedin-profile-scraper) y ambos actores usan `username`.
  profileActor: process.env.LINKEDIN_PROFILE_ACTOR || 'apimaestro~linkedin-profile-detail',
  postsActor: process.env.LINKEDIN_POSTS_ACTOR || 'apimaestro~linkedin-profile-posts',
  postsLimit: Number(process.env.LINKEDIN_POSTS_LIMIT || 30),
});

/** Extrae el "username" (segmento tras /in/) de una URL de perfil. */
function usernameFromUrl(url) {
  const m = String(url).match(/\/in\/([^/?#]+)/i);
  return m ? decodeURIComponent(m[1]) : null;
}

/** Input por defecto para el actor de perfil. Sobreescribible con LINKEDIN_PROFILE_INPUT. */
function buildProfileInput(cfg) {
  if (process.env.LINKEDIN_PROFILE_INPUT) return JSON.parse(process.env.LINKEDIN_PROFILE_INPUT);
  return { username: usernameFromUrl(cfg.profileUrl) };
}

/** Input por defecto para el actor de posts. Sobreescribible con LINKEDIN_POSTS_INPUT. */
function buildPostsInput(cfg) {
  if (process.env.LINKEDIN_POSTS_INPUT) return JSON.parse(process.env.LINKEDIN_POSTS_INPUT);
  const username = usernameFromUrl(cfg.profileUrl);
  return { username, page_number: 1, limit: cfg.postsLimit };
}

// ---------------------------------------------------------------------------
// Apify: ejecuta un actor de forma síncrona y devuelve los items del dataset.
// ---------------------------------------------------------------------------
async function runActor(actorId, input, token) {
  const url = `https://api.apify.com/v2/acts/${encodeURIComponent(
    actorId
  )}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const body = await res.text();
  if (!res.ok) {
    throw new Error(
      `Apify actor ${actorId} devolvió ${res.status} ${res.statusText}\n${body.slice(0, 2000)}`
    );
  }
  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`Respuesta de ${actorId} no es JSON válido:\n${body.slice(0, 2000)}`);
  }
}

async function save(name, data) {
  await mkdir(OUT_DIR, { recursive: true });
  const stamp = new Date().toISOString().slice(0, 10);
  const latest = path.join(OUT_DIR, `${name}.json`);
  const raw = path.join(OUT_DIR, `${name}.${stamp}.json`);
  const json = JSON.stringify(data, null, 2);
  await writeFile(latest, json, 'utf8');
  await writeFile(raw, json, 'utf8'); // copia fechada, por si quieres histórico
  const count = Array.isArray(data) ? data.length : 1;
  console.log(`  ✓ ${path.relative(ROOT, latest)} (${count} item${count === 1 ? '' : 's'})`);
}

// ---------------------------------------------------------------------------
async function main() {
  await loadEnv();
  const cfg = CFG();

  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const only = args.includes('--profile') ? 'profile' : args.includes('--posts') ? 'posts' : 'both';

  if (!cfg.token) throw new Error('Falta APIFY_TOKEN (ponlo en .env.local).');
  if (!cfg.profileUrl) throw new Error('Falta LINKEDIN_PROFILE_URL (ponlo en .env.local).');

  const wantProfile = only === 'both' || only === 'profile';
  const wantPosts = only === 'both' || only === 'posts';

  const plan = [];
  if (wantProfile) plan.push(['perfil', cfg.profileActor, buildProfileInput(cfg), 'profile']);
  if (wantPosts) plan.push(['posts', cfg.postsActor, buildPostsInput(cfg), 'posts']);

  if (dryRun) {
    console.log('DRY RUN — no se llama a Apify. Se enviaría:\n');
    for (const [label, actor, input] of plan) {
      console.log(`• ${label}: actor "${actor}"\n  input ${JSON.stringify(input)}\n`);
    }
    return;
  }

  for (const [label, actor, input, name] of plan) {
    console.log(`→ Ejecutando actor de ${label} (${actor})…`);
    const data = await runActor(actor, input, cfg.token);
    await save(name, data);
  }

  console.log('\nListo. Datos en content/linkedin/. (No se suben a git.)');
}

main().catch((err) => {
  console.error('\nlinkedin-fetch falló:\n' + err.message);
  process.exit(1);
});
