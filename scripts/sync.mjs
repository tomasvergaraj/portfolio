// Trae del portafolio 3D los datos que ambos sitios comparten: experiencia, stack,
// proyectos, capturas y CV. Se editan allá, en src/data/.
// Uso: npm run sync            (toma el sitio publicado)
//      npm run sync -- <url>   (otra dirección, por ejemplo un servidor local)
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const base = (process.argv[2] ?? 'https://portfolio-3d-six-topaz.vercel.app').replace(/\/$/, '');
const root = new URL('../', import.meta.url);

// Proyectos cuya dirección en este sitio ya era otra.
const SLUGS = { 'nexo-pos': 'minimarket-pos', fertomart: 'fertomart-landing' };
const FRONTEND = new Set(['fertomart', 'bugueno-hormigones', 'nexocotiza']);

async function get(path) {
  const res = await fetch(base + path);
  if (!res.ok) throw new Error(`${path}: error ${res.status}`);
  return res;
}
async function save(path, file) {
  await writeFile(new URL(file, root), Buffer.from(await (await get(path)).arrayBuffer()));
}

const { contact, profile, tools, projects } = await (await get('/contenido.json')).json();
const es = profile.es;

await mkdir(new URL('public/proyectos/', root), { recursive: true });
await Promise.all([
  save(contact.cv, 'public/CV.pdf'),
  ...projects.filter((p) => p.shot).map((p) => save(p.shot, `public${p.shot}`)),
]);

const perfil = {
  skills: tools.map((group, i) => ({ category: es.stack.groups[i], items: group.items })),
  experience: es.experience.items,
};
await writeFile(new URL('src/data/perfil.json', root), JSON.stringify(perfil, null, 2) + '\n');

// Los compartidos van primero y conservan lo que solo existe aquí (id, credenciales
// de demo, descripción larga). Los demás proyectos no se tocan.
const file = new URL('src/data/projects.json', root);
const current = JSON.parse(await readFile(file, 'utf8')).projects;
let nextId = Math.max(...current.map((p) => p.id)) + 1;
const shared = projects.map((p) => {
  const slug = SLUGS[p.slug] ?? p.slug;
  const old = current.find((c) => c.slug === slug);
  const image = p.shot ?? old?.image;
  return {
    ...old,
    id: old?.id ?? nextId++,
    title: p.name,
    slug,
    shortDescription: p.es.summary,
    fullDescription: old?.fullDescription ?? '',
    problem: p.es.problem,
    solution: p.es.solution,
    technologies: p.stack,
    features: p.es.features,
    status: p.es.status ?? [],
    image,
    gallery: [image],
    demoData: Boolean(p.demoData),
    demoUrl: p.live ?? '',
    repoUrl: p.repo ?? '',
    category: FRONTEND.has(p.slug) ? 'Frontend' : 'Full Stack',
  };
});
const own = current.filter((c) => !shared.some((s) => s.slug === c.slug));
await writeFile(file, JSON.stringify({ projects: [...shared, ...own] }, null, 2) + '\n');

console.log(`Listo: ${shared.length} proyectos compartidos y ${own.length} propios.`);
