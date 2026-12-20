/**
 * Beispieldaten für das klickbare App-Fenster (AppWindow.astro): Projekte, Tabs, Dateien und Zeiten.
 * Namen und Farben wie in den Aufnahmen der Doku. Felder mit HTML gehen per set:html in die Seite;
 * dort nur die Klassen aus app-window.css (.d gedimmt, .b fett, .w Claude, .a neu, .r entfernt) verwenden.
 */
import type { Lang } from '@/i18n/ui';

export type Lamp = 'busy' | 'wait' | 'done' | 'idle' | 'off';
export type MarkKind = 'logo' | 'emoji' | 'initials';

export interface DemoTab {
  id: string;
  tool: 'claude' | 'shell';
  name: string;
  lamp: Lamp;
  tokens?: string;
  /** Absätze des Terminals (HTML). */
  out: string[];
  /** Offene Freigabe: Befehl und was nach „Yes“ erscheint. */
  ask?: { command: string; after: string };
  /** Zeile mit laufender Arbeit. */
  working?: string;
}
export interface DemoFile {
  path: string;
  lang: 'ts' | 'tsx' | 'java' | 'astro';
  kind: 'M' | 'U';
  code: string;
  /** Diff-Zeilen: erstes Zeichen „+“, „-“ oder Leerzeichen. */
  diff: string[];
}
export interface DemoProject {
  id: string;
  color: string;
  mark: MarkKind;
  logo?: string;
  emoji: string;
  initials: string;
  branch: string;
  run?: { name: string; port: number };
  dictation: string;
  tabs: DemoTab[];
  files: DemoFile[];
  ci: Array<{ ok: boolean | null; name: string; detail: string }>;
}
/** Arbeitsblock: Projekt, Tag (Mo = 0), Beginn und Dauer in Stunden. */
export interface DemoBlock {
  p: string;
  day: number;
  at: number;
  h: number;
  plan?: boolean;
  title: string;
}

/** Projektfarben der App (`PROJECT_COLORS` in src/shared/project.ts); Werte in app-window.css. */
export const PROJECT_COLORS = [
  'violet',
  'cyan',
  'magenta',
  'teal',
  'pink',
  'indigo',
  'sand',
  'silver',
  'lime',
  'azure',
  'fuchsia',
  'petrol',
  'bronze',
  'olive',
  'plum',
  'cream',
] as const;

const codeBar = (
  lang: Lang
) => `/** ${lang === 'de' ? 'Gespeicherte Reihenfolge, neue Symbole finden ihren Platz.' : 'Saved order; new icons find their place in it.'} */
export const orderKeys = (order: readonly string[], keys: readonly string[]): string[] =>
  order.length ? merged(order, keys).filter((k) => keys.includes(k)) : [...keys]

/** ${lang === 'de' ? 'Neue Reihenfolge nach dem Ziehen.' : 'New order after dragging.'} */
export function moveKey(
  order: readonly string[],
  keys: readonly string[],
  key: string,
  target: string,
  side: 'before' | 'after',
): string[] {
  const all = merged(order, keys)
  if (key === target || !all.includes(key)) return all
  const out = all.filter((k) => k !== key)
  out.splice(out.indexOf(target) + (side === 'after' ? 1 : 0), 0, key)
  return out
}`;

const CODE_BAR_VIEW = `export function ProjectBar({ group, live, open, onOpen }: Props) {
  const plugins = usePlugins()
  const bar = useProjectBar()
  const all = useProjectEntries(projectViews(plugins, group.id), live)
  const entries = orderKeys(bar.order, all.map((e) => e.key))
    .filter((k) => !bar.hidden.includes(k))
    .flatMap((k) => all.find((e) => e.key === k) ?? [])

  return (
    <div className={\`project-bar \${bar.layout}\`} role="group" aria-label={group.name}>
      {entries.map((e) => (
        <button key={e.key} aria-pressed={open === e.key} onClick={() => onOpen(e.key)}>
          {e.icon}
        </button>
      ))}
    </div>
  )
}`;

const CODE_CURSOR = `@Schema(description = "Cursor based result list")
public record CursorResult<T>(
        List<T> content,
        int pageSize,

        @Schema(description = "pass as ?cursor= to load the next page, null on the last one")
        @Nullable
        String nextCursor
) {

    @JsonIgnore
    public boolean hasNextPage() {
        return nextCursor != null;
    }

    public <U> CursorResult<U> map(Function<? super T, ? extends U> converter) {
        List<U> mapped = content.stream().<U>map(converter).toList();
        return new CursorResult<>(mapped, pageSize, nextCursor);
    }
}`;

const CODE_HERO = `---
import { Picture } from 'astro:assets';
import hero from '@/assets/hero.png';
---

<section class="hero">
  <Picture
    src={hero}
    formats={['avif', 'webp']}
    widths={[480, 960, 1440]}
    sizes="(min-width: 960px) 50vw, 100vw"
    loading="eager"
    fetchpriority="high"
    alt=""
  />
</section>`;

const CODE_COUPON = `export function CouponField({ subtotal, onApply }: Props) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function submit() {
    const result = await validateCoupon(code.trim(), subtotal)
    if (!result.ok) return setError(result.reason)
    onApply(result.discount)
  }

  return <Field value={code} onChange={setCode} onSubmit={submit} error={error} />
}`;

const added = (code: string) => code.split('\n').map((l) => `+${l}`);

export function demoProjects(lang: Lang): DemoProject[] {
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  return [
    {
      id: 'stellwerk',
      color: 'violet',
      mark: 'logo',
      logo: '/favicon.svg',
      emoji: '🚦',
      initials: 'ST',
      branch: 'feat/project-icons',
      run: { name: 'pnpm dev', port: 5173 },
      dictation: t(
        'Show the icons behind the name when the sidebar is narrow',
        'Zeig die Symbole hinter dem Namen, wenn die Seitenleiste schmal ist'
      ),
      tabs: [
        {
          id: 'icons',
          tool: 'claude',
          name: t('Project icons', 'Symbole am Projekt'),
          lamp: 'busy',
          tokens: '64k',
          out: [
            `<span class="d">&gt;</span> ${t('Let me arrange the icons on each project: own row, behind the name or only a menu.', 'Die Symbole am Projekt sollen sich anordnen lassen: eigene Zeile, hinter dem Namen oder nur als Menü.')}`,
            `● ${t('I’ll keep the layout in one shared module and let the sidebar read it from there.', 'Ich lege die Anordnung in ein gemeinsames Modul, die Seitenleiste liest sie von dort.')}`,
            `● <span class="b">Write</span>(src/shared/projectBar.ts)\n  <span class="d">⎿  Wrote 81 lines</span>`,
            `● <span class="b">Update</span>(src/renderer/src/project/ProjectBar.tsx)\n  <span class="d">⎿  61</span> <span class="r">-  const entries = all</span>\n     <span class="d">61</span> <span class="a">+  const entries = orderKeys(bar.order, keys)</span>\n     <span class="d">62</span> <span class="a">+    .filter((k) =&gt; !bar.hidden.includes(k))</span>`,
            `● <span class="b">Bash</span>(pnpm typecheck &amp;&amp; pnpm test projectBar)\n  <span class="d">⎿</span>  <span class="a">✓</span> <span class="d">test/projectBar.test.ts (9 tests) 12ms</span>`,
          ],
          working: t('Building the dialog…', 'Baue den Dialog…'),
        },
        {
          id: 'docs',
          tool: 'claude',
          name: t('Docs for the sidebar', 'Doku zur Seitenleiste'),
          lamp: 'wait',
          tokens: '38k',
          out: [
            `<span class="d">&gt;</span> ${t('Update the docs for the project icons', 'Doku zu den Symbolen am Projekt ergänzen')}`,
            `● <span class="b">Update</span>(docs/development.md)\n  <span class="d">⎿  Updated with 12 additions</span>`,
          ],
          ask: {
            command: 'git diff --stat docs/',
            after: `● <span class="b">Bash</span>(git diff --stat docs/)\n  <span class="d">⎿  docs/development.md | 12 ++++++++++++</span>`,
          },
          working: t('Checking the links…', 'Prüfe die Links…'),
        },
        {
          id: 'sh',
          tool: 'shell',
          name: 'stellwerk',
          lamp: 'off',
          out: [
            `<span class="d">stellwerk %</span> git status --short | head -3\n <span class="r">M</span> src/renderer/src/project/ProjectBar.tsx\n <span class="r">M</span> src/renderer/src/sidebar/TabList.tsx\n<span class="r">??</span> src/shared/projectBar.ts`,
          ],
        },
      ],
      files: [
        {
          path: 'src/shared/projectBar.ts',
          lang: 'ts',
          kind: 'U',
          code: codeBar(lang),
          diff: added(codeBar(lang)),
        },
        {
          path: 'src/renderer/src/project/ProjectBar.tsx',
          lang: 'tsx',
          kind: 'M',
          code: CODE_BAR_VIEW,
          diff: [
            '   const plugins = usePlugins()',
            '+  const bar = useProjectBar()',
            '   const all = useProjectEntries(projectViews(plugins, group.id), live)',
            '-  const entries = all',
            '+  const entries = orderKeys(bar.order, all.map((e) => e.key))',
            '+    .filter((k) => !bar.hidden.includes(k))',
            '+    .flatMap((k) => all.find((e) => e.key === k) ?? [])',
            ' ',
            '   return (',
            '-    <div className="project-bar" role="group">',
            '+    <div className={`project-bar ${bar.layout}`} role="group" aria-label={group.name}>',
          ],
        },
      ],
      ci: [
        { ok: null, name: 'Pull request', detail: 'feat/project-icons · 1 min' },
        { ok: true, name: 'Pull request', detail: 'feat/project-icons · 4 min' },
        { ok: true, name: 'Release', detail: 'develop · 11 min' },
      ],
    },
    {
      id: 'commons-rest',
      color: 'teal',
      mark: 'initials',
      emoji: '🧩',
      initials: 'CR',
      branch: 'feat/cursor-pagination',
      dictation: t(
        'Add an example with Spring Data to the docs',
        'Ergänze in der Doku ein Beispiel mit Spring Data'
      ),
      tabs: [
        {
          id: 'cursor',
          tool: 'claude',
          name: t('Cursor pagination', 'Cursor-Pagination'),
          lamp: 'busy',
          tokens: '48k',
          out: [
            `<span class="d">&gt;</span> ${t('Add cursor pagination next to PageableResult, with a typed TypeScript client.', 'Neben PageableResult auch Cursor-Pagination anbieten, mit typisiertem TypeScript-Client.')}`,
            `● ${t('I’ll add a small record next to PageableResult and teach the generator about it.', 'Ich ergänze einen kleinen Record neben PageableResult und bringe ihn dem Generator bei.')}`,
            `● <span class="b">Write</span>(commons-rest-api/…/dto/CursorResult.java)\n  <span class="d">⎿  Wrote 45 lines</span>`,
            `● <span class="b">Bash</span>(mvn -q -pl commons-rest-api test)\n  <span class="d">⎿</span>  <span class="a">BUILD SUCCESS</span>`,
          ],
          working: t('Extending the client generator…', 'Erweitere den Client-Generator…'),
        },
        {
          id: 'boot',
          tool: 'claude',
          name: t('Upgrade Spring Boot 4.2', 'Update auf Spring Boot 4.2'),
          lamp: 'done',
          tokens: '91k',
          out: [
            `<span class="d">&gt;</span> ${t('Upgrade to Spring Boot 4.2 and run all modules.', 'Auf Spring Boot 4.2 heben und alle Module prüfen.')}`,
            `● <span class="b">Update</span>(pom.xml)\n  <span class="d">⎿  14</span> <span class="r">-  &lt;version&gt;4.1.3&lt;/version&gt;</span>\n     <span class="d">14</span> <span class="a">+  &lt;version&gt;4.2.1&lt;/version&gt;</span>`,
            `● ${t('Done. All modules build and every test passes.', 'Fertig. Alle Module bauen, alle Tests sind grün.')}`,
          ],
        },
      ],
      files: [
        {
          path: 'commons-rest-api/…/dto/CursorResult.java',
          lang: 'java',
          kind: 'U',
          code: CODE_CURSOR,
          diff: added(CODE_CURSOR),
        },
      ],
      ci: [
        { ok: true, name: 'CI', detail: 'feat/cursor-pagination · 3 min' },
        { ok: false, name: 'CI', detail: 'feat/cursor-pagination · 2 min' },
        { ok: true, name: 'Docs', detail: 'master · 1 min' },
      ],
    },
    {
      id: 'rcktbs.astro',
      color: 'pink',
      mark: 'emoji',
      emoji: '🚀',
      initials: 'RA',
      branch: 'perf/web-vitals',
      dictation: t(
        'Measure the blog too, on a phone',
        'Miss auch den Blog, mit der Ansicht fürs Handy'
      ),
      tabs: [
        {
          id: 'vitals',
          tool: 'claude',
          name: 'Core Web Vitals',
          lamp: 'busy',
          tokens: '25k',
          out: [
            `<span class="d">&gt;</span> ${t('The hero image loads late on mobile. Find out why.', 'Das Hero-Bild lädt mobil spät. Finde heraus, warum.')}`,
            `● ${t('It is a 1440 px PNG for every screen. I’ll serve AVIF in three widths.', 'Jeder Bildschirm bekommt ein PNG mit 1440 px. Ich liefere AVIF in drei Breiten.')}`,
            `● <span class="b">Update</span>(src/components/Hero.astro)\n  <span class="d">⎿  Updated with 9 additions and 1 removal</span>`,
          ],
          working: t('Measuring again…', 'Messe noch einmal…'),
        },
      ],
      files: [
        {
          path: 'src/components/Hero.astro',
          lang: 'astro',
          kind: 'M',
          code: CODE_HERO,
          diff: [
            ' <section class="hero">',
            '-  <img src="/hero.png" alt="" />',
            '+  <Picture',
            '+    src={hero}',
            "+    formats={['avif', 'webp']}",
            '+    widths={[480, 960, 1440]}',
            '+    loading="eager"',
            '+    fetchpriority="high"',
            '+    alt=""',
            '+  />',
            ' </section>',
          ],
        },
      ],
      ci: [
        { ok: true, name: 'Deploy preview', detail: 'perf/web-vitals · 2 min' },
        { ok: true, name: 'Deploy', detail: 'main · 2 min' },
      ],
    },
    {
      id: 'webshop',
      color: 'sand',
      mark: 'emoji',
      emoji: '🛒',
      initials: 'WS',
      branch: 'feature/coupons',
      dictation: t('Write tests for expired codes', 'Schreib Tests für abgelaufene Codes'),
      tabs: [
        {
          id: 'coupons',
          tool: 'claude',
          name: t('Coupon codes', 'Gutscheincodes'),
          lamp: 'idle',
          tokens: '31k',
          out: [
            `<span class="d">&gt;</span> ${t('Coupon codes in checkout: field, check via /api/coupons, show the discount', 'Gutscheincodes im Checkout: Feld, Prüfung über /api/coupons, Rabatt anzeigen')}`,
            `● <span class="b">Update</span>(src/checkout/CouponField.tsx)\n  <span class="d">⎿  Updated with 9 additions and 2 removals</span>`,
            `● ${t('Done. The discount appears as soon as the code is valid.', 'Fertig. Der Rabatt erscheint, sobald der Code gültig ist.')}`,
          ],
        },
      ],
      files: [
        {
          path: 'src/checkout/CouponField.tsx',
          lang: 'tsx',
          kind: 'M',
          code: CODE_COUPON,
          diff: [
            '   async function submit() {',
            '-    const ok = code.length > 0',
            "-    if (!ok) return setError('empty')",
            '+    const result = await validateCoupon(code.trim(), subtotal)',
            '+    if (!result.ok) return setError(result.reason)',
            '+    onApply(result.discount)',
            '   }',
          ],
        },
      ],
      ci: [{ ok: true, name: 'Test', detail: 'feature/coupons · 1 min' }],
    },
  ];
}

export function demoBlocks(lang: Lang): DemoBlock[] {
  const t = (en: string, de: string) => (lang === 'de' ? de : en);
  const S = 'stellwerk';
  const C = 'commons-rest';
  const R = 'rcktbs.astro';
  return [
    { p: S, day: 0, at: 9, h: 0.75, plan: true, title: t('Plan the icons', 'Symbole planen') },
    { p: S, day: 0, at: 9.75, h: 2.1, title: t('Icons in the sidebar', 'Symbole einbauen') },
    { p: C, day: 0, at: 13.5, h: 2.4, title: t('Cursor and tests', 'Cursor und Tests') },
    { p: R, day: 1, at: 9.2, h: 1.6, title: t('Smaller images', 'Kleinere Bilder') },
    { p: S, day: 1, at: 11.2, h: 1.4, title: t('Drag to reorder', 'Per Ziehen ordnen') },
    { p: C, day: 1, at: 14, h: 2.2, title: 'Spring Boot 4.2' },
    { p: C, day: 2, at: 9, h: 0.8, plan: true, title: t('Plan generator', 'Generator planen') },
    { p: C, day: 2, at: 9.8, h: 2.4, title: t('TypeScript client', 'TypeScript-Client') },
    { p: S, day: 2, at: 14.2, h: 1.5, title: t('Sidebar docs', 'Doku Seitenleiste') },
    { p: 'webshop', day: 3, at: 9.5, h: 1.8, title: t('Coupon codes', 'Gutscheincodes') },
    { p: S, day: 3, at: 13, h: 2.6, title: t('Show what fits', 'Zeigen, was passt') },
    { p: R, day: 3, at: 16, h: 1.1, title: t('Load fonts later', 'Schriften später') },
    { p: C, day: 4, at: 9.1, h: 1.3, title: t('Migration guide', 'Migration') },
    { p: S, day: 4, at: 10.8, h: 2, title: t('Watermark', 'Wasserzeichen') },
    { p: R, day: 4, at: 14, h: 1.9, title: t('Measure the blog', 'Blog messen') },
  ];
}
