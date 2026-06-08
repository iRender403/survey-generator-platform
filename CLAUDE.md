# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev                 # Start dev server (Vite HMR)
pnpm build               # Type-check then build for production
pnpm lint                # ESLint
pnpm preview             # Preview production build
```

```bash
node server/server.js    # Start image upload backend (port 3001)
```

Path alias: `@/` → `src/` (configured in both vite.config.ts and tsconfig).

## Architecture

Survey Generator — a low-code survey/form builder with a visual drag-and-drop editor.

**Stack**: React 19 + TypeScript 6, Vite 8, Redux Toolkit, Ant Design 6, @dnd-kit, react-router-dom 7, SCSS

### Three views, one router

The app has three top-level routes served by react-router-dom:

| Route | View | Purpose |
|-------|------|---------|
| `/` | `App.tsx` | Dashboard — survey list table |
| `/editor` | `EditorView/` | Canvas editor — three-column layout |
| `/material` | `MaterialView/` | Component marketplace — preview individual component types |

`src/routers/index.tsx` defines all routes. The `/material` sub-routes use a `loader` (`capturePathLoader`) that reads the URL path and dispatches `setSelectStatus` to Redux — this is how the marketplace knows which component type is currently selected.

### Dual Redux Slice design

Two independent Redux slices with no cross-communication:

| Slice | File | Purpose |
|-------|------|---------|
| `schemaSlice` | `src/redux/schemaSlice.ts` | Marketplace preview state. Stores one instance of each component type (keyed by type string). `currentSelectStatus` tracks which type is active. |
| `editorSlice` | `src/redux/editorSlice.ts` | Canvas state. `comStatus` is an ordered array of component instances (users can add/remove/reorder). `currentIndex` tracks which component is selected for editing. |

**Important**: `schemaSlice` and `editorSlice` never directly communicate. The marketplace (`/material`) reads/writes `schemaSlice`. The editor (`/editor`) reads/writes `editorSlice`. They are different views of different data.

### Component registration system (the "12-file problem")

Adding a new component type currently touches these locations — this is a known pain point documented in `ARCHITECTURE-DECISIONS.md` and `TODO/DEVELOPMENT-ROADMAP.md`:

1. **Default status factory** — `src/config/dufaultStatues/<ComponentName>.ts` — defines the default `{ type, name, id, status }` shape
2. **`defaultStatusMap.ts`** — maps type string → default status factory function
3. **`componentMap.ts`** — two maps: `materialComponentMap` (rendering components) and `editorComponentMap` (editor widgets). Also exports `MaterialType` and `EditorType` unions
4. **`SurveyEditorConfig.tsx`** — groups component types for the "add component" UI in the editor left panel
5. **`schemaSlice.ts`** — `initialState.com` must list every type
6. **`routers/index.tsx`** — each type needs a route entry and import
7. **MaterialView group views** (e.g., `SelectGropView.tsx`) — navigation links
8. **Type definitions** — `src/types/schemaDiscript.ts` has a `ComponentStatus` union that must include every component's status type

The planned solution is a unified registry (`src/registry/materialRegistry.ts`) detailed in `TODO/DEVELOPMENT-ROADMAP.md` §2.1.

### Component types and configuration hierarchy

**Material components** (what the end-user sees): `src/components/SurveyCom/Materials/`
- `SingleSelect`, `MultiSelect`, `OptionSelect`, `SinglePicSelect`, `MultiPicSelect`, `Input`
- Each receives `status` (either via props or `useOutletContext`) and renders a survey question.

**Editor components** (property editors): `src/components/SurveyCom/Editor/`
- `TitleEditor`, `DescEditor`, `OptionEditor`, `PositionEditor`, `SizeEditor`, `WeightEditor`, `ItalicEditor`, `ColorEditor`, `OptionPicEditor`
- Each editor's `name` property (e.g., `'title-editor'`) maps to `editorComponentMap` for dynamic lookup.

**Config types** (`src/types/editPropsType.ts`):
- `BaseStatus` — 11 common properties (title, desc, position, titleSize/descSize, titleWeight/descWeight, titleItalic/descItalic, titleColor/descColor)
- `OptionsStatus extends BaseStatus` — adds `options` property for selection-type components
- `InputStatus extends BaseStatus` — adds `content` property for text input components
- Each property has `{ id, isShow, name }` plus either a `status` value (text) or `status` + `currentStatus` (options with index)

**Dynamic rendering**: `EditorPanel.tsx` iterates over a component's `status` object, filters by `isShow: true`, then looks up the corresponding editor component via `editorComponentMap[value.name]`. Same pattern in `CenterView.tsx` which looks up material components via `materialComponentMap[component.type]`.

### Marketplace data flow (two different contexts)

The `/material` view has two distinct rendering contexts:

1. **Preview pane** (center): Components render via `<Outlet context={...status} />`. The `Layout.tsx` component reads status from `schemaSlice` and passes it through `useOutletContext`. Components like `SingleSelect.tsx` read it via `useOutletContext()`.

2. **Editor pane** (right): `Layout.tsx` provides `UpdateStatusContext` which wraps `schemaSlice` dispatch calls. Editor components like `TitleEditor.tsx` use `useContext(UpdateStatusContext)` to dispatch updates — but they also accept an optional `onUpdate` prop, which takes priority. This dual-path pattern allows editors to work in both the marketplace and the canvas editor (`RightView.tsx` passes `onUpdate`).

### Known issues

- ~~`src/routers/index.tsx` L10: `import SinglePicSelect from ".../SingleSelect"`~~ ✅ Fixed 2026-06-07
- ~~`src/redux/actions.ts` — dead code~~ ✅ Removed
- Directory `dufaultStatues` is a typo (should be `defaultStatuses`)
- File `SigleSelect.tsx` is missing an 'n' (should be `SingleSelect`)
- `Outline.tsx` is an empty shell component
- `ContentEditor.tsx` is an empty shell component
- `schemaSlice.ts`: `setPicOptions` and `setOptions` have identical logic — TODO Phase 3 merge

### Key documentation files

- [README.md](./README.md) — project intro + quick start (for humans)
- `ARCHITECTURE-DECISIONS.md` — ADRs with alternatives, trade-offs, and migration triggers for all major decisions
- `TODO/DEVELOPMENT-ROADMAP.md` — phased development plan with exact file lists and code snippets for planned changes
- `summery/` — design notes and reflections (Chinese)
