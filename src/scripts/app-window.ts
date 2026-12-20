/**
 * Verhalten des App-Fensters im Hero (AppWindow.astro). Wie in der App: ein Klick auf einen Tab zeigt sein
 * Terminal, ein Symbol am Projekt öffnet dessen Ansicht, × führt zurück. Das Diktat spielt einen
 * Beispielsatz ab; die Seite greift nie auf das Mikrofon zu und speichert nichts.
 */
type Place = 'times' | 'report' | 'ci' | 'settings';
type View = 'term' | 'editor' | 'git';

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

export function mountAppWindow(root: HTMLElement): void {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = root): T =>
    from.querySelector<T>(sel)!;
  const $$ = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = root): T[] => [
    ...from.querySelectorAll<T>(sel),
  ];
  const tx = JSON.parse(root.dataset.texts!);
  const data: Record<string, { branch: string; say: string }> = JSON.parse(
    $('[data-aw-data]').textContent!
  );
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const main = $('[data-main]');

  let tab = $('[data-tab][aria-current]');
  let view: View = 'term';
  /** Offene Ansicht eines Projekts; project = null sind alle Projekte. */
  let away: { place: Place; project: string | null } | null = null;
  let extra = 0;

  const groupOf = (el: HTMLElement) => el.closest<HTMLElement>('[data-project]')!;
  const projectOf = (el: HTMLElement) => groupOf(el).dataset.project!;
  const paneOf = (t: HTMLElement) => $(`[data-pane="term:${t.dataset.tab}"]`);
  const nameOf = (t: HTMLElement) => $('[data-name]', t).textContent!.trim();
  const lampOf = (t: HTMLElement) => t.dataset.lampState!;
  const press = (el: HTMLElement, on: boolean) => el.setAttribute('aria-pressed', String(on));
  const replay = (el: HTMLElement) => {
    el.classList.remove('go');
    void el.offsetWidth;
    el.classList.add('go');
  };

  function setLamp(t: HTMLElement, lamp: string): void {
    t.dataset.lampState = lamp;
    $('[data-lamp]', t).className = `aw-lamp ${lamp}`;
    const badge = $('[data-badge]', t);
    badge.className = `aw-badge ${lamp}`;
    badge.textContent = lamp === 'wait' ? tx.approval : lamp === 'done' ? tx.done : '';
  }

  function render(): void {
    const group = groupOf(tab);
    const project = group.dataset.project!;

    for (const g of $$('.aw-group')) {
      const tabs = $$('[data-tab]', g);
      const n = (lamp: string) => tabs.filter((t) => lampOf(t) === lamp).length;
      for (const lamp of ['wait', 'busy'])
        $(`[data-count="${lamp}"]`, g).textContent = n(lamp) ? `● ${n(lamp)}` : '';
      $('[data-count="all"]', g).textContent = String(tabs.length);
      $('[data-head]', g).classList.toggle('open', away?.project === g.dataset.project);
      for (const b of $$('[data-place]', g))
        press(b, away?.project === g.dataset.project && away?.place === b.dataset.place);
    }
    press($('[data-all]'), away?.project === null);
    $$('[data-tab]').forEach((t, i) => {
      $('kbd', t).textContent = i < 9 ? `⌘${i + 1}` : '';
      if (t === tab) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
      t.classList.toggle('dim', away !== null);
    });

    const pane = away
      ? away.place === 'times'
        ? 'times'
        : `${away.place}:${away.project}`
      : view === 'term'
        ? `term:${tab.dataset.tab}`
        : `${view}:${project}`;
    for (const p of $$('[data-pane]')) p.hidden = p.dataset.pane !== pane;
    for (const b of $$('[data-block]'))
      b.hidden = !!away?.project && b.dataset.project !== away.project;

    $('[data-views]').hidden = away !== null;
    $('[data-away]').hidden = away === null;
    if (away) {
      $('[data-away-main]').textContent = away.project ?? tx.time;
      $('[data-away-sub]').textContent = away.project ? tx.places[away.place] : tx.allProjects;
    }
    for (const b of $$('[data-view]')) press(b, b.dataset.view === view);

    const term = away === null && view === 'term';
    if (!term) $('[data-flash]').classList.remove('go');
    main.dataset.pc = group.dataset.pc;
    $('[data-track]').hidden = !term;
    $('[data-watermark]').hidden = !term;
    const mark = $('[data-mark]', group);
    for (const el of [$('[data-track-mark]'), $('[data-watermark]')]) {
      el.className = el.className.replace(/ ?(logo|emoji|initials)\b/g, '');
      el.classList.add(...[...mark.classList].filter((c) => c !== 'aw-mark'));
      el.innerHTML = mark.innerHTML;
    }
    $('[data-track-project]').textContent = project;
    $('[data-track-no]').textContent = `${tx.track} ${$$('[data-tab]', group).indexOf(tab) + 1}`;
    $('[data-track-tab]').textContent = nameOf(tab);
    $('[data-mic]').hidden = !$('[data-prompt]', paneOf(tab));

    $('[data-st-project]').textContent = project;
    $('[data-st-branch]').textContent = `⎇ ${data[project].branch}`;
    const busy = $$('[data-tab]').filter((t) => lampOf(t) === 'busy').length;
    $('[data-st-busy]').textContent = `${busy} ${tx.sessions}`;
    $('[data-st-ctx]').textContent = tab.dataset.tokens
      ? `${tx.context} ${tab.dataset.tokens}`
      : '';
    const lamp = lampOf(tab);
    $('[data-st-claude]').textContent =
      lamp === 'off'
        ? 'zsh'
        : lamp === 'busy'
          ? tx.working
          : lamp === 'wait'
            ? tx.waiting
            : tx.idle;
  }

  function selectTab(next: HTMLElement): void {
    stopDictation();
    const other = projectOf(next) !== projectOf(tab);
    tab = next;
    view = 'term';
    away = null;
    if (lampOf(tab) === 'done') setLamp(tab, 'idle');
    render();
    root.classList.add('show-main');
    replay($('[data-watermark]'));
    const flash = $('[data-flash]');
    if (other) {
      const mark = $('[data-mark]', groupOf(tab));
      flash.innerHTML = `<span class="${mark.className} big">${mark.innerHTML}</span>${esc(projectOf(tab))}`;
      replay(flash);
    }
  }

  function addTab(group: HTMLElement, name: string | null): void {
    const project = group.dataset.project!;
    const id = `new-${++extra}`;
    const t = document.createElement('button');
    t.type = 'button';
    t.className = 'aw-tab';
    t.dataset.tab = id;
    t.dataset.lampState = name ? 'idle' : 'off';
    t.innerHTML =
      `<span class="l1"><span class="aw-lamp ${name ? 'idle' : 'off'}" data-lamp></span>` +
      `<span class="aw-tool ${name ? 'claude' : 'shell'}" aria-hidden="true">${name ? '✳' : '›'}</span>` +
      `<span class="aw-ell" data-name>${esc(name ?? project)}</span><kbd></kbd></span>` +
      `<span class="l2"><span class="aw-badge" data-badge></span><span class="aw-ell">⎇ ${esc(data[project].branch)}</span></span>`;
    $('[data-tabs]', group).append(t);
    const pane = document.createElement('div');
    pane.className = 'aw-pane aw-term';
    pane.dataset.pane = `term:${id}`;
    pane.innerHTML = `<p><span class="d">${esc(project)} %</span> ${name ? `claude --resume 4f2a…\n<span class="d">${esc(tx.resumed)}</span>` : '<i class="cursor"></i>'}</p>`;
    $('.aw-stage').append(pane);
    setCollapsed(group, false);
    selectTab(t);
    t.scrollIntoView({ block: 'nearest' });
  }

  function setCollapsed(group: HTMLElement, on: boolean): void {
    group.classList.toggle('collapsed', on);
    $('[data-toggle]', group).setAttribute('aria-expanded', String(!on));
  }

  // ---------- Diktat ----------
  const box = $('[data-dictation]');
  const say = $('[data-say]');
  let timer = 0;
  let spoken = '';

  function startDictation(): void {
    spoken = data[projectOf(tab)].say;
    const words = spoken.split(' ');
    let n = 0;
    box.hidden = false;
    press($('[data-mic]'), true);
    say.textContent = tx.listening;
    say.classList.add('muted');
    const step = () => {
      n = calm.matches ? words.length : n + 1;
      say.classList.remove('muted');
      say.textContent = words.slice(0, n).join(' ');
      if (n < words.length) timer = window.setTimeout(step, 130 + words[n].length * 22);
    };
    timer = window.setTimeout(step, 700);
  }
  function stopDictation(): void {
    clearTimeout(timer);
    box.hidden = true;
    press($('[data-mic]'), false);
  }
  function insertDictation(): void {
    stopDictation();
    const pane = paneOf(tab);
    $('[data-input]', pane).textContent = spoken;
    const send = $('[data-send]', pane);
    send.hidden = false;
    pane.scrollTop = pane.scrollHeight;
    send.focus({ preventScroll: true });
  }

  /** Session arbeitet weiter; nach ein paar Sekunden ist sie fertig, wie in der App. */
  function work(t: HTMLElement, text?: string): void {
    const pane = paneOf(t);
    let line = pane.querySelector<HTMLElement>('[data-work]');
    if (!line) {
      line = document.createElement('p');
      line.className = 'work';
      line.dataset.work = '';
      line.innerHTML =
        '<span class="w">✻ <span data-work-text></span></span> <span class="d">(esc to interrupt)</span>';
      $('[data-prompt]', pane).before(line);
    }
    if (text) $('[data-work-text]', line).textContent = text;
    line.hidden = false;
    setLamp(t, 'busy');
    render();
    pane.scrollTop = pane.scrollHeight;
    const run = String(Date.now());
    t.dataset.work = run;
    setTimeout(() => {
      if (t.dataset.work !== run) return;
      line.hidden = true;
      setLamp(t, t === tab && !away && view === 'term' ? 'idle' : 'done');
      render();
    }, 9000);
  }

  /** Inhalt einer Datei aus dem Repository erst holen, wenn sie jemand öffnet; nach einem Fehler erneut. */
  async function loadDoc(doc: HTMLElement): Promise<void> {
    const src = doc.dataset.src;
    if (!src) return;
    delete doc.dataset.src;
    doc.querySelector('[data-error]')?.remove();
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(String(res.status));
      doc.insertAdjacentHTML('beforeend', await res.text());
    } catch {
      doc.dataset.src = src;
      const p = document.createElement('p');
      p.className = 'aw-path';
      p.dataset.error = '';
      p.textContent = tx.loadError;
      doc.append(p);
    }
  }

  // ---------- Klicks ----------
  root.addEventListener('click', (event) => {
    const el = (event.target as HTMLElement).closest<HTMLElement>('button');
    if (!el || !root.contains(el)) return;
    const d = el.dataset;

    if (d.tab) selectTab(el);
    else if ('toggle' in d) {
      const g = groupOf(el);
      setCollapsed(g, !g.classList.contains('collapsed'));
    } else if ('new' in d) addTab(groupOf(el), null);
    else if (d.place) {
      const project = 'all' in d ? null : projectOf(el);
      const same = away?.place === d.place && away?.project === project;
      stopDictation();
      away = same ? null : { place: d.place as Place, project };
      root.classList.add('show-main');
      render();
    } else if ('close' in d) {
      away = null;
      render();
    } else if ('back' in d) {
      stopDictation();
      root.classList.remove('show-main');
    } else if (d.view) {
      stopDictation();
      view = d.view as View;
      render();
    } else if (d.file) {
      const pane = el.closest<HTMLElement>('[data-pane]')!;
      for (const b of $$('[data-file]', pane)) press(b, b === el);
      for (const doc of $$('[data-doc]', pane)) {
        doc.hidden = doc.dataset.doc !== d.file;
        if (!doc.hidden) void loadDoc(doc);
      }
      $('.aw-docs', pane).scrollTop = 0;
    } else if (d.run) {
      const on = el.getAttribute('aria-pressed') !== 'true';
      press(el, on);
      el.title = on ? tx.stop : tx.run;
      $('[data-lamp]', el).className = `aw-lamp ${on ? 'busy' : 'off'}`;
      $('[data-port]', el).textContent = on ? `:${d.run}` : '';
    } else if ('resume' in d) {
      const list = $('.aw-old');
      list.hidden = !list.hidden;
      el.setAttribute('aria-expanded', String(!list.hidden));
    } else if (d.session) {
      const name = $('.aw-ell', el).textContent!;
      const group = $(`.aw-group[data-project="${d.session}"]`);
      el.remove();
      $('[data-old]').textContent = String($$('[data-session]').length);
      addTab(group, name);
    } else if (d.color && away?.project) {
      for (const x of $$(`[data-project="${away.project}"]`)) x.dataset.pc = d.color;
      for (const b of $$('[data-color]', el.parentElement!)) press(b, b === el);
      render();
    } else if (d.setMark && away?.project) {
      const mark = $('[data-mark]', $(`.aw-group[data-project="${away.project}"]`));
      mark.className = `aw-mark ${d.setMark}`;
      mark.innerHTML = $('.aw-mark', el).innerHTML;
      for (const b of $$('[data-set-mark]', el.parentElement!)) press(b, b === el);
      render();
    } else if ('yes' in d) {
      const ask = el.closest<HTMLElement>('[data-ask]')!;
      const p = document.createElement('p');
      p.innerHTML = ask.dataset.after!;
      ask.replaceWith(p);
      work(tab);
    } else if ('mic' in d) {
      if (box.hidden) startDictation();
      else insertDictation();
    } else if ('insert' in d) insertDictation();
    else if ('cancel' in d) {
      stopDictation();
      $('[data-mic]').focus({ preventScroll: true });
    } else if ('send' in d) {
      const pane = paneOf(tab);
      const input = $('[data-input]', pane);
      const p = document.createElement('p');
      p.innerHTML = `<span class="d">&gt;</span> ${esc(input.textContent!)}`;
      (pane.querySelector('[data-work]') ?? $('[data-prompt]', pane)).before(p);
      input.textContent = '';
      el.hidden = true;
      work(tab, tx.sent);
    }
  });

  root.addEventListener('keydown', (event) => {
    if (box.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      stopDictation();
      $('[data-mic]').focus({ preventScroll: true });
    } else if (event.key === 'Enter' && !(event.target as HTMLElement).closest('[data-cancel]')) {
      event.preventDefault();
      insertDictation();
    }
  });

  render();
}
