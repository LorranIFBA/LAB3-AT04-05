# Use React Navigation Native Stack instead of Expo Router

This repository was forked from an existing single-screen Expo project (`Atividades LAB3`) that organizes code under `src/<Screen>/`, `src/components/`, `src/storage/`, and `src/types/`. Rather than migrating to Expo Router's `src/app/` file-based routing, we chose `@react-navigation/native` with `@react-navigation/native-stack` so the directory layout remains identical to the source project while supporting typed stack navigation between `Home` and `ProductDetails`.

## Considered Options

- **Expo Router (`src/app/`)**: Rejected because it requires reshaping the folder structure into route files, which contradicts the refactor goal of preserving the existing layout.
- **React Navigation Native Stack**: Selected because it keeps `src/<Screen>/` intact, integrates cleanly with TypeScript param lists, and gives explicit control over stack transitions.
