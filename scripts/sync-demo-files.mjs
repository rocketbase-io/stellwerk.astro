/**
 * Holt eine Handvoll echter Dateien aus den öffentlichen Repositorys für den Editor im App-Fenster.
 * Ergebnis: src/components/visuals/demo-files.json (eingecheckt, der Build braucht so kein Netz).
 *
 * Aufruf: pnpm demo:sync
 */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCES = {
  stellwerk: {
    repo: 'rocketbase-io/stellwerk',
    branch: 'develop',
    files: [
      ['src/main/claude/sessions.ts', 'ts'],
      ['src/main/inspect/detectTool.ts', 'ts'],
      ['src/renderer/src/terminal/DictationOverlay.tsx', 'tsx'],
      ['src/shared/project.ts', 'ts'],
      ['package.json', 'json'],
      ['README.md', 'md'],
    ],
  },
  'commons-rest': {
    repo: 'rocketbase-io/commons-rest',
    branch: 'master',
    files: [
      ['commons-rest-api/src/main/java/io/rocketbase/commons/dto/PageableResult.java', 'java'],
      [
        'commons-rest-api/src/main/java/io/rocketbase/commons/converter/EntityReadWriteConverter.java',
        'java',
      ],
      [
        'commons-rest-server/src/main/java/io/rocketbase/commons/controller/exceptionhandler/NotFoundExceptionHandler.java',
        'java',
      ],
      ['sample/sample-api/src/main/java/io/rocketbase/sample/resource/CompanyApi.java', 'java'],
      ['README.md', 'md'],
    ],
  },
};

const get = async (url, as) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res[as]();
};

const entries = await Promise.all(
  Object.entries(SOURCES).map(async ([project, { repo, branch, files }]) => {
    // Alle Dateien vom selben Commit, auch wenn währenddessen jemand pusht
    const { sha } = await get(`https://api.github.com/repos/${repo}/commits/${branch}`, 'json');
    const list = await Promise.all(
      files.map(async ([path, lang]) => ({
        path,
        lang,
        code: (
          await get(`https://raw.githubusercontent.com/${repo}/${sha}/${path}`, 'text')
        ).trimEnd(),
      }))
    );
    return [project, { repo, branch, commit: sha.slice(0, 7), files: list }];
  })
);

const out = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../src/components/visuals/demo-files.json'
);
writeFileSync(out, `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`);
for (const [project, { branch, commit, files }] of entries)
  console.log(`${project}: ${files.length} Dateien aus ${branch} (${commit})`);
