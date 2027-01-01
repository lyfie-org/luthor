<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/web/public/luthor-logo-horizontal-dark.png" />
    <img src="apps/web/public/luthor-logo-horizontal-light.png" alt="Luthor" width="420" />
  </picture>
  <p><strong>TypeScript-first rich text editor ecosystem for React, built on Lexical.</strong></p>
  <p>:rocket: Production-ready presets + :jigsaw: headless extension runtime + :unlock: MIT license</p>
</div>

<div align="center">


[![NPM - @lyfie/luthor](https://img.shields.io/npm/v/@lyfie/luthor?style=for-the-badge&label=@lyfie/luthor)](https://www.npmjs.com/package/@lyfie/luthor)
[![NPM - @lyfie/luthor-headless](https://img.shields.io/npm/v/@lyfie/luthor-headless?style=for-the-badge&label=@lyfie/luthor-headless)](https://www.npmjs.com/package/@lyfie/luthor-headless)
[![Quality Gates](https://img.shields.io/github/actions/workflow/status/lyfie-org/luthor/quality-gates.yml?branch=main&label=QA&style=for-the-badge)](https://github.com/lyfie-org/luthor/actions/workflows/publish-packages.yml)
[![Discord](https://img.shields.io/badge/Discord-join%20us-5865F2?style=for-the-badge&logo=discord&logoColor=white)](https://discord.gg/KQNsjGAUUz)

</div>

<p align="center">
  <img src="public/assets/preview.png" alt="Luthor feature preview" width="960" />
</p>

## :sparkles: Why Luthor

Luthor is an open-source rich text editor ecosystem designed for teams that want modern DX without editor lock-in.

- :package: **Two-package model**: start fast with presets, go deep with headless composition
- :shield: **TypeScript-first APIs**: safe command/state integrations
- :zap: **Lexical-powered**: modern performance and extensibility
- :art: **UI freedom**: build custom editor experiences when product requirements evolve
- :framed_picture: **Media that behaves**: resize handles (mouse/touch/pen), in-frame toolbar, sized Obsidian-style markdown, upload placeholders with progress/cancel/retry
- :busts_in_silhouette: **Live collaboration**: opt-in Yjs binding with multi-cursor presence, per-user undo, and a DOM-free server session
- :package: **ESM-first distribution**: optimized for modern React bundling

## :package: Packages

| Package | Purpose | Best for | npm |
| --- | --- | --- | --- |
| `@lyfie/luthor` | Plug-and-play editor presets + polished UI | Shipping quickly with minimal setup | [npm](https://www.npmjs.com/package/@lyfie/luthor) |
| `@lyfie/luthor-headless` | Headless extension runtime and typed editor system | Full UI control and custom workflows | [npm](https://www.npmjs.com/package/@lyfie/luthor-headless) |

## :bookmark_tabs: Preset Metadata Policy

Luthor now applies a strict source-metadata policy:

- **Metadata-free presets**: `MarkDownEditor`, `HTMLEditor`, `LegacyRichEditor`
  - These presets run with `sourceMetadataMode="none"` and avoid metadata envelopes by default.
- **Markdown-native preset**: `PapyraEditor`
  - Runs with `sourceMetadataMode="none"`; markdown is the source of truth, with Obsidian-style embeds and a host adapter seam.
- **Metadata-friendly preset**: `ExtensiveEditor`
  - Preserves metadata only when an attribute is not natively representable in Markdown/HTML.

Examples of metadata that can still be emitted in metadata-friendly presets:

- Unsupported custom nodes
- Markdown-non-native rich attrs (advanced table attrs, link `target`/`rel`, runtime image attrs, advanced embed attrs)
- HTML-only non-native extras (for example frontmatter)

Migration note:

- Existing legacy metadata comments remain import-compatible.
- Exporters now emit fewer metadata comments for representable features.

## :rocket: Quick Start

```bash
pnpm add @lyfie/luthor
```

```tsx
import { ExtensiveEditor } from "@lyfie/luthor";
import "@lyfie/luthor/styles.css";

export function App() {
  return <ExtensiveEditor placeholder="Start writing..." />;
}
```

Syntax highlighting notes:

- `prismjs` is already installed transitively through `@lexical/code`.
- `@lyfie/luthor` presets use Lexical default language options and syntax tokens by default.
- Disable per preset with `isSyntaxHighlightingEnabled={false}`.
- Customize tokens with `syntaxHighlightColorMode="custom"` and `syntaxHighlightColors`.

Real-time collaboration (optional peers, separate entry — the main bundle never imports Yjs):

```bash
pnpm add yjs @lexical/yjs
```

```tsx
import { LexicalCollaboration } from "@lexical/react/LexicalCollaborationContext";
import { CollaborationExtension } from "@lyfie/luthor-headless/collab";

const collab = useMemo(() => new CollaborationExtension({ id: room, providerFactory }), [room]);

<LexicalCollaboration>
  <ExtensiveEditor key={room} extraExtensions={[collab]} />
</LexicalCollaboration>
```

See [Collaboration](https://www.luthor.fyi/docs/luthor-headless/features/collaboration/) and [Media and Embeds](https://www.luthor.fyi/docs/luthor-headless/features/media-and-embeds/).

Need full control?

```bash
pnpm add @lyfie/luthor-headless lexical@^0.40.0 @lexical/code@^0.40.0 @lexical/html@^0.40.0 @lexical/link@^0.40.0 @lexical/list@^0.40.0 @lexical/markdown@^0.40.0 @lexical/react@^0.40.0 @lexical/rich-text@^0.40.0 @lexical/selection@^0.40.0 @lexical/table@^0.40.0 @lexical/utils@^0.40.0 react react-dom
```

## :globe_with_meridians: Product Links

- Website: [luthor.fyi](https://www.luthor.fyi)
- Docs home: [luthor.fyi/docs/getting-started](https://www.luthor.fyi/docs/getting-started)
- Live demo: [luthor.fyi/demo](https://www.luthor.fyi/demo)
- GitHub: [lyfie-org/luthor](https://github.com/lyfie-org/luthor)
- Discord: [discord.gg/KQNsjGAUUz](https://discord.gg/KQNsjGAUUz) (help, ideas and release news in the luthor channels)
- Sponsor: [github.com/sponsors/lyfie-org](https://github.com/sponsors/lyfie-org)

## :computer: Monorepo Development

Requirements:

- Node `>=20`
- `pnpm@10.4.1`

Install + run:

```bash
pnpm install
pnpm dev
```

Quality gates:

```bash
pnpm build
pnpm lint
pnpm format
pnpm size:check
pnpm check:rule-contracts
```

Windows + WSL split workflow (Cloudflare/OpenNext operations):

```bash
pnpm run web:preview:wsl
pnpm run web:deploy:wsl
```

## :handshake: Contributing

1. Fork + clone the repo.
2. Create a feature branch.
3. Run checks locally (`pnpm lint`, `pnpm build`, `pnpm test` where applicable).
4. Open a PR with a clear scope and screenshots/GIFs for UI changes.

Issue tracker: [github.com/lyfie-org/luthor/issues](https://github.com/lyfie-org/luthor/issues)

Found a security problem? Please don't open a public issue. Report it privately through [GitHub security advisories](https://github.com/lyfie-org/luthor/security/advisories/new). See the [security policy](SECURITY.md).

Questions or ideas first? Ask in `#luthor-help` or `#luthor-ideas` on [Discord](https://discord.gg/KQNsjGAUUz).

## :chart_with_upwards_trend: Community

### Star History

[![Star History Chart](https://api.star-history.com/svg?repos=lyfie-org/luthor&type=Date&v=1)](https://star-history.com/#lyfie-org/luthor&Date)

### Contributors

[![Contributors](https://contrib.rocks/image?repo=lyfie-org/luthor)](https://github.com/lyfie-org/luthor/graphs/contributors)

## :page_facing_up: License

MIT (c) Luthor Team

Built with love by an engineer, with AI assistance. [How it's made](https://www.lyfie.org/manifesto/#how-its-made)
