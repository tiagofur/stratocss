# Gemini Code Assistant Context: StratoCSS

This document provides context for the Gemini code assistant to understand the StratoCSS project structure, development workflows, and conventions.

## Project Overview

StratoCSS is a utility-first CSS framework built on top of UnoCSS. It aims to provide a professional and modern developer experience for building web applications.

The project is a monorepo managed with `pnpm` workspaces and `Turborepo`. The codebase is written in TypeScript.

### Key Directories and Packages

The monorepo is structured into several packages and applications:

-   `packages/`: Contains the core logic and integrations.
    -   `core`: The main StratoCSS engine.
    -   `preset-base`: A base preset with Tailwind-compatible utilities.
    -   `preset-advanced`: An advanced preset with additional features.
    -   `cli`: A command-line interface for StratoCSS.
    -   `postcss`, `vite`, `webpack`: Integrations for different build tools.
    -   `react`, `vue`, `svelte`, `solid`: Framework-specific integrations.
    -   `config`: Shared configurations for ESLint, Prettier, and TypeScript.
-   `apps/`: Contains applications that use the StratoCSS packages.
    -   `docs`: The official documentation website.
    -   `playground`: An interactive environment for testing and showcasing StratoCSS.
-   `tools/`: Contains scripts for development and maintenance tasks.

## Building and Running

The project uses `pnpm` as the package manager and `turbo` to manage monorepo scripts.

### Key Commands

-   **Install dependencies:**
    ```bash
    pnpm install
    ```

-   **Build all packages:**
    ```bash
    pnpm build
    ```

-   **Run in development mode:**
    This command starts the development servers for the applications (like `docs` and `playground`) and watches for changes in the packages.
    ```bash
    pnpm dev
    ```

-   **Run tests:**
    ```bash
    pnpm test
    ```

-   **Lint the codebase:**
    ```bash
    pnpm lint
    ```

-   **Format the code:**
    ```bash
    pnpm format
    ```

-   **Type-check the project:**
    ```bash
    pnpm typecheck
    ```

## Development Conventions

### Coding Style

-   The project uses **ESLint** for linting and **Prettier** for code formatting.
-   Shared configurations are located in the `@strato-css/config` package.
-   Run `pnpm lint` and `pnpm format` before committing changes.

### Testing

-   The project uses **Vitest** for unit and integration testing.
-   Test files are located in the `tests` directory within each package.
-   Run `pnpm test` to execute all tests.

### Versioning and Publishing

-   The project uses **Changesets** to manage versioning and releases.
-   When making a change that should be included in the changelog, run `pnpm changeset` and follow the prompts.

### Commits and Pull Requests

-   Follow the conventional commit format for commit messages: `type(scope): description`.
-   Open Pull Requests from a forked repository and a descriptive branch.
-   Ensure that all checks (build, test, lint) pass before requesting a review.
-   Update documentation and add tests when necessary.
