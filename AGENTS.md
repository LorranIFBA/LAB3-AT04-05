# AGENTS.md

This is an Expo/React Native mobile application (`LAB3 - AT04/05`). Prioritize mobile-first patterns, performance, and cross-platform compatibility on Android and iOS via Expo Go.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt and follow its links to the specific page you need.

## Commands

```bash
npx expo install <package>  # ALWAYS use instead of npm add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run typecheck before declaring any task done.

## Architecture & Navigation

- Preserves the `src/` layout:
  - `src/Home/` — Catalog screen (registration form, search, category filters, product list)
  - `src/ProductDetails/` — Product details screen with delete action
  - `src/components/<Name>/` — Reusable UI components (`index.tsx` + `styles.ts`)
  - `src/storage/` — `AsyncStorage` persistence and local image file storage
  - `src/types/` — Domain and navigation types
- Uses **React Navigation** (`@react-navigation/native` + `@react-navigation/native-stack`). See `docs/adr/0001-react-navigation-over-expo-router.md`.
- Entry point: `index.ts` registers `App.tsx`, which wraps the stack navigator in `NavigationContainer`.

## Conventions

- **UI copy:** Portuguese
- **Code, file, and type names:** English
- **Persistence:** Local-only via `AsyncStorage` (`@lab3-at04-05:products`). Product images are copied into persistent app document storage and cleaned up on deletion. See `docs/adr/0002-persistent-local-image-storage.md`.

## Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at the repo root). See `docs/agents/domain.md`.
