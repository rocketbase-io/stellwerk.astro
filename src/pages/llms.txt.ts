import type { APIRoute } from 'astro';
import siteConfig from '@/config/site.config';
import { docHref, docParts, docsFor } from '@/lib/docs';

/** /llms.txt: kurze Inhaltsübersicht für Sprachmodelle (llmstxt.org). */
export const GET: APIRoute = async ({ site }) => {
  const base = (site?.toString() || `${siteConfig.url}/`).replace(/\/$/, '');
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

Stellwerk is a desktop app (Electron, React, xterm.js) for macOS on Apple Silicon and for Linux (x64, arm64). Tabs sit vertically on the left, sorted into project groups, one per project folder. For every Claude Code session, the tab shows its status (working, waiting for approval, done), session name, branch and context size. More features: a warning when two sessions in a group change the same uncommitted file; messages and agreements between sessions; the 5-hour and weekly limit as bars; notifications; resuming sessions after a restart via \`claude --resume\`; an editor (Monaco) per project with language servers for about 30 languages (Java with Spring Boot, Kotlin, TypeScript, Vue, Python, Rust, Go, PHP, C/C++, Swift and more), test runs, a panel for builders (npm, Maven, Gradle, Make, Cargo …) and a Java debugger; Git view with blame, file history and local history; dictation into Claude's prompt; run profiles that start a project's dev server and show the page with DevTools; a built-in browser per tab; plugins for views, themes and language servers, with GitHub Actions, database (PostgreSQL, MySQL, MariaDB, SQLite) and REST (Bruno format) included; time tracking from the sessions; projects on another machine over SSH, in containers, dev containers or WSL (beta, preview build), where terminals and Claude sessions keep running on the host when the connection drops. It also recognises Codex, Gemini CLI, Aider and opencode.

Stellwerk reads only local Claude Code files (~/.claude.json, ~/.claude/sessions, ~/.claude/projects) and needs no account. Two opt-in features use a service: end-to-end encrypted sync between your own Macs (self-hostable, beta) and anonymous usage data. The editor downloads open-source language servers on first use (fixed versions, checksums), and the app checks GitHub for updates (can be turned off). Windows is prepared but untested.

Status: open source (MIT), early stage. Source code: ${siteConfig.repo.url}
Download for Mac (preview build, signed and notarized, updates itself): ${siteConfig.download.preview}
Download for Linux (AppImage updates itself, .deb does not): ${siteConfig.download.linux.x64.appImage}, ${siteConfig.download.linux.arm64.appImage}, ${siteConfig.download.linux.x64.deb}, ${siteConfig.download.linux.arm64.deb}
All releases: ${siteConfig.download.releases}

## Pages

- [Home (English)](${base}/): idea, features, data sources, contributing
- [Startseite (Deutsch)](${base}/de/): the same page in German
- [Usage statistics](${base}/stats/): anonymous, opt-in usage numbers per week: platforms, operating systems, countries, features

## Documentation

${(await docsFor('en')).map((e) => `- [${e.data.title}](${base}${docHref('en', docParts(e).page)}): ${e.data.description}`).join('\n')}

German documentation lives under ${base}/de/docs/.

## Legal (German only)

- [Impressum](${base}/impressum/)
- [Datenschutz](${base}/datenschutz/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
