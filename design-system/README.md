# @pranavmanchanda/design-system

A React component library built from Forma 36 (Contentful's design system) Figma tokens. 13 production-ready components with TypeScript, Tailwind CSS, Storybook, and Rollup.

## Install

```bash
pnpm add @pranavmanchanda/design-system
```

Import the CSS tokens in your app root:

```ts
import "@pranavmanchanda/design-system/tokens/tokens.css";
```

## Components

| Component | Props |
|-----------|-------|
| Button | `variant` (primary/secondary/positive/negative/transparent), `size` (small/medium), `loading` |
| Badge | `variant` (primary/primaryFilled/positive/negative/warning/secondary/featured), `size` |
| Pill | `onClose`, `draggable`, `deleted` |
| Note | `variant` (neutral/primary/positive/warning/negative/highlight), `title` |
| Avatar | `src`, `initials`, `size` (tiny/small/medium/large), `color`, `muted` |
| Spinner | `size` (small/medium/large), `label` |
| Tabs | `defaultTab`, `divider` (none/horizontal/vertical) + TabList, Tab, TabPanel |
| Tooltip | `content`, `placement` (top/bottom/left/right) |
| TextLink | `variant` (primary/secondary/positive/negative/white/muted/highlight) |
| TextInput | `label`, `helpText`, `errorText`, `size`, `invalid` |
| Select | `options`, `label`, `helpText`, `errorText`, `size`, `invalid` |
| Checkbox | `label`, `helpText`, `indeterminate` |
| Radio | `label`, `helpText` |

## Design tokens

All tokens are available as CSS custom properties (see `src/tokens/tokens.css`) and as TypeScript constants (see `src/tokens/tokens.ts`).

```ts
import { colors, typography, shadows } from "@pranavmanchanda/design-system";
```

## Development

```bash
pnpm install
pnpm dev        # Storybook at localhost:6006
pnpm test       # Jest
pnpm build      # Rollup → dist/
```

## Design source

Figma: [Forma 36 Components (Community)](https://www.figma.com/community/file/de11aMo4ns4ugWQfq2S2tp)
