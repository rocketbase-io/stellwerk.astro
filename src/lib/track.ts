/**
 * Plausible-Ereignisse. Die Namen müssen im Plausible-Dashboard als Goal (Custom Event)
 * angelegt sein, sonst zählt Plausible sie zwar, zeigt sie aber nicht als Ziel.
 */
export type TrackEvent = 'GitHub' | 'Download' | '404';

export function track(event: TrackEvent, props: Record<string, string> = {}): void {
  window.plausible?.(event, { props });
}
