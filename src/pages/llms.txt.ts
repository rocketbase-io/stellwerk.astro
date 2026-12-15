import type { APIRoute } from 'astro';
import siteConfig from '@/config/site.config';

/** /llms.txt: kurze Inhaltsübersicht für Sprachmodelle (llmstxt.org). */
export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || `${siteConfig.url}/`).replace(/\/$/, '');
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Stellwerk ist eine Desktop-App (Electron, React, xterm.js) für macOS mit Apple Silicon. Tabs stehen links untereinander und sind in Projektgruppen sortiert, eine pro Projektordner. Für jede Claude-Code-Session zeigt der Tab den Status (arbeitet, wartet auf Freigabe, fertig), Session-Name, Branch und Kontextgröße. Weitere Funktionen: Warnung, wenn zwei Sessions einer Gruppe dieselbe nicht committete Datei ändern; Nachrichten und Absprachen zwischen Sessions; 5h- und Wochenlimit als Balken; Benachrichtigungen; Fortsetzen der Sessions nach einem Neustart per \`claude --resume\`; Editor (Monaco) je Projekt; Zeiterfassung aus den Sessions. Erkennt außerdem Codex, Gemini CLI, Aider und opencode.

Stellwerk liest nur lokale Dateien von Claude Code (~/.claude.json, ~/.claude/sessions, ~/.claude/projects) und hat keinen eigenen Server. Linux und Windows sind vorbereitet, aber ungetestet.

Status: Open Source, früher Stand. Quellcode: ${siteConfig.repo.url}

## Seiten

- [Startseite](${base}/): Idee, Funktionen, Datenquellen, Mitmachen

## Rechtliches

- [Impressum](${base}/impressum/)
- [Datenschutz](${base}/datenschutz/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
