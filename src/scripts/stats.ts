/**
 * Hinweis beim Darüberfahren auf der Seite Nutzungsstatistik: jedes Element mit `data-tip` zeigt seinen Text (erste
 * Zeile fett) neben dem Zeiger. In den Zeitdiagrammen wandert dazu eine Linie auf die Woche unter dem Zeiger.
 */
const root = document.querySelector<HTMLElement>('.stats');
const tip = root?.querySelector<HTMLElement>('.stats-tip');

if (root && tip) {
  let cross: SVGLineElement | null = null;

  const hide = (): void => {
    tip.hidden = true;
    cross?.classList.remove('on');
    cross = null;
  };

  root.addEventListener('pointermove', (e) => {
    const target = (e.target as Element | null)?.closest<HTMLElement | SVGElement>('[data-tip]');
    if (!target) return hide();
    const [head = '', ...lines] = (target.dataset.tip ?? '').split('\n');
    const title = document.createElement('b');
    title.textContent = head;
    tip.replaceChildren(
      title,
      ...lines.map((line) => {
        const row = document.createElement('div');
        row.textContent = line;
        return row;
      })
    );
    tip.hidden = false;
    const box = root.getBoundingClientRect();
    const left = Math.min(e.clientX - box.left + 14, box.width - tip.offsetWidth - 8);
    tip.style.left = `${Math.max(8, left)}px`;
    tip.style.top = `${e.clientY - box.top + 16}px`;

    const line = target.closest('svg')?.querySelector<SVGLineElement>('.stats-cross') ?? null;
    if (line !== cross) cross?.classList.remove('on');
    cross = line;
    if (line && target.dataset.x) {
      line.setAttribute('x1', target.dataset.x);
      line.setAttribute('x2', target.dataset.x);
      line.classList.add('on');
    }
  });
  root.addEventListener('pointerleave', hide);
}
