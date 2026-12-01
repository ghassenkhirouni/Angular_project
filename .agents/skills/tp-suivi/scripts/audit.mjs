// Audit des exigences du projet Angular. Usage : node audit.mjs <dossier-du-projet>
// Lecture seule. Recherche des fichiers et des motifs : « présent » ne veut pas dire « correct ».
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve(process.argv[2] ?? '.');
if (!existsSync(root)) {
  console.error(`Dossier introuvable : ${root}`);
  process.exit(2);
}

const SKIP = new Set(['node_modules', 'dist', '.angular', '.git', 'coverage']);
function files(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    if (SKIP.has(name)) return [];
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}
const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');
// Retire les commentaires pour qu'un simple « à faire » ne compte pas comme une implémentation.
const code = (path) => read(path).replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '$1');

const front = existsSync(join(root, 'frontend')) ? join(root, 'frontend') : root;
const back = join(root, 'backend');
const frontFiles = files(join(front, 'src'));
const specs = frontFiles.filter((f) => f.endsWith('.spec.ts'));
const app = frontFiles.filter((f) => /\.(ts|html)$/.test(f) && !f.endsWith('.spec.ts')).map(code).join('\n');
const api = files(back).filter((f) => /\.(js|ts|cs|java|ya?ml|json)$/.test(f) && !f.endsWith('package-lock.json')).map(code).join('\n');
const readme = read(join(root, 'README.md'));

let missing = 0;
function check(label, ok, bonus = false) {
  if (!ok && !bonus) missing++;
  console.log(`${ok ? '✅' : bonus ? '➖' : '❌'} ${label}`);
}
const title = (t) => console.log(`\n## ${t}`);
const has = (re, text = app) => re.test(text);

title('Principes Angular obligatoires');
check('Communication entrée : input() ou @Input', has(/\binput(\.required)?\s*[<(]|@Input\(/));
check('Communication sortie : output() ou @Output', has(/\boutput\s*[<(]|@Output\(/));
check('@if / @for (ou *ngIf / *ngFor)', has(/@for\s*\(|@if\s*\(|\*ngFor|\*ngIf/));
check('Pipe personnalisé (@Pipe)', has(/@Pipe\s*\(/));
check('Services injectables', has(/@Injectable\s*\(|@Service\s*\(/));
check('Route avec paramètre', has(/path:\s*['"`][^'"`]*\/:\w+/));
check('Formulaire réactif', has(/ReactiveFormsModule/));
check('Validateur personnalisé (ValidatorFn)', has(/ValidatorFn|AsyncValidatorFn/));
check('HttpClient fourni (provideHttpClient)', has(/provideHttpClient\s*\(/));
for (const [verb, re] of [
  ['GET', /http\w*\s*\.get\b/i],
  ['POST', /http\w*\s*\.post\b/i],
  ['PUT/PATCH', /http\w*\s*\.(put|patch)\b/i],
  ['DELETE', /http\w*\s*\.delete\b/i],
]) check(`HttpClient ${verb}`, has(/\bHttpClient\b/) && has(re));
check('Signals', has(/\bsignal\s*[<(]/));
check('Test de service (*service*.spec.ts)', specs.some((f) => /service/i.test(f) || /HttpTestingController/.test(read(f))));
check('Test de composant (TestBed.createComponent)', specs.some((f) => /createComponent\s*\(/.test(read(f))));

title('Bonus');
check('Guard (CanActivateFn / CanMatchFn)', has(/CanActivateFn|CanMatchFn|CanActivate\b/), true);
check('Interceptor (HttpInterceptorFn)', has(/HttpInterceptor(Fn)?\b/), true);

title('API et Swagger');
check('Dossier backend/', existsSync(back));
check('Swagger / OpenAPI configuré', has(/swagger|openapi/i, api));
check('UI sur /swagger ou /api-docs', has(/['"`]\/(swagger|api-docs)\b|UseSwaggerUI|springdoc/i, api));
// Convention Express de ce projet : un fichier de routes par entité, dans backend/src/routes/.
const routeFiles = files(join(back, 'src', 'routes')).filter((f) => /\.(js|ts)$/.test(f) && !/\.(spec|test)\./.test(f));
const verbs = [/\.get\s*\(/, /\.post\s*\(/, /\.(put|patch)\s*\(/, /\.delete\s*\(/];
const complete = routeFiles.filter((f) => verbs.every((re) => re.test(code(f))));
check(`CRUD complet pour 2 entités au moins (${complete.length} fichier(s) de routes complet(s))`, complete.length >= 2);
const count = (text, re) => text.match(re)?.length ?? 0;
// Comparaison fichier par fichier et verbe par verbe, pour que deux écarts ne se compensent pas.
let declared = 0;
let documented = 0;
let mismatches = 0;
for (const f of routeFiles) {
  for (const verb of ['get', 'post', 'put', 'patch', 'delete']) {
    const calls = count(code(f), new RegExp(`\\b\\w*router\\.${verb}\\s*\\(`, 'gi'));
    const blocks = count(read(f), new RegExp(`^[ \\t]*\\*[ \\t]+${verb}:[ \\t\\r]*$`, 'gm'));
    declared += calls;
    documented += blocks;
    if (calls !== blocks) mismatches++;
  }
}
check(`Chaque route a son bloc @openapi (${documented} bloc(s) pour ${declared} route(s), ${mismatches} écart(s))`, declared > 0 && mismatches === 0);
check('Capture Swagger insérée dans le README', /!\[[^\]]*\]\([^)]*swagger[^)]*\)|<img[^>]+swagger/i.test(readme));

title('Docker');
for (const f of ['docker-compose.yml', '.env.example', 'frontend/Dockerfile', 'backend/Dockerfile']) check(f, existsSync(join(root, f)));
check('.dockerignore (frontend et backend)', ['frontend', 'backend'].every((d) => existsSync(join(root, d, '.dockerignore'))));
const dockerfile = read(join(root, 'frontend', 'Dockerfile'));
check('Dockerfile frontend multi-étapes Node → Nginx', (dockerfile.match(/^FROM\s/gim)?.length ?? 0) >= 2 && /FROM\s+\S*node/i.test(dockerfile) && /FROM\s+\S*nginx/i.test(dockerfile));

title('Structure et README');
for (const f of ['README.md', 'frontend', 'backend', 'docs', 'rapport', 'presentation']) check(`Structure : ${f}`, existsSync(join(root, f)));
// Un dossier qui ne contient qu'un README d'attente n'est pas un livrable.
check('frontend/ contient une application Angular', existsSync(join(root, 'frontend', 'angular.json')));
check('docs/ contient des documents', files(join(root, 'docs')).some((f) => !/[\\/]docs[\\/]README\.md$/i.test(f)));
check('README : docker compose up --build', /docker compose up --build/.test(readme));
check('README : prérequis', /pr[ée]requis/i.test(readme));
check('README : URL de l’application et de Swagger', /localhost:4200/.test(readme) && /localhost:\d+\/(swagger|api-docs)/.test(readme));
check('README : sources citées', /sources|cr[ée]dits/i.test(readme));
check('Rapport PDF dans rapport/', files(join(root, 'rapport')).some((f) => f.toLowerCase().endsWith('.pdf')));
check('Support dans presentation/', files(join(root, 'presentation')).some((f) => /\.(pptx?|pdf|odp)$/i.test(f)));

title('Git');
const git = (...args) => {
  try {
    return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
};
const top = git('rev-parse', '--show-toplevel');
if (!top || resolve(top).toLowerCase() !== root.toLowerCase()) {
  check('Le dossier est la racine de son propre dépôt Git', false);
} else {
  const dates = git('log', '--all', '--format=%as').split('\n').filter(Boolean);
  const branches = git('branch', '-a', '--format=%(refname:short)').split('\n');
  check('Aucun .env suivi par Git', !git('ls-files').split('\n').some((f) => /(^|\/)\.env(\.(?!example$)[\w.]+)?$/.test(f)));
  check('Branches feature/ visibles', branches.some((b) => /(^|\/)feature\//.test(b)));
  console.log(`ℹ️  ${dates.length} commit(s) sur ${new Set(dates).size} jour(s) différent(s)`);
  console.log(`ℹ️  Nom du dossier : ${root.split(/[\\/]/).pop()} (le dépôt doit suivre nom-prenom-projet-angular)`);
}

console.log('\nÀ vérifier à la main : Kanban, Issues, Pull Requests, collaborateur, contenu de la documentation Swagger, CRUD réel,');
console.log('npm test, et docker compose up --build depuis un clone neuf.');
console.log(`\n${missing} point(s) obligatoire(s) détecté(s) comme manquant(s).`);
process.exit(missing ? 1 : 0);
