# JS Tooling

This monorepo contains reusable, framework-agnostic utilities, shared configuration, and development tooling that I use across my projects. It centralizes common functionality to promote consistency, reduce duplication, and simplify maintenance.

---

## 📦 Packages

| Package                                                | Description                                        | Version                                                                                                                             |
| :----------------------------------------------------- | :------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| [`@letumfalx/eslint-config`](./packages/eslint-config) | Shared ESLint configurations and rulesets.         | [![npm version](https://img.shields.io/npm/v/@letumfalx/eslint-config.svg)](https://www.npmjs.com/package/@letumfalx/eslint-config) |
| [`@letumfalx/tsconfig`](./packages/tsconfig)           | Extensible base TypeScript configurations.         | [![npm version](https://img.shields.io/npm/v/@letumfalx/tsconfig.svg)](https://www.npmjs.com/package/@letumfalx/tsconfig)           |
| [`@letumfalx/js-utils`](./packages/js-utils)           | Framework-agnostic vanilla JS/TS helper functions. | [![npm version](https://img.shields.io/npm/v/@letumfalx/js-utils.svg)](https://www.npmjs.com/package/@letumfalx/js-utils)           |

---

## 🚀 Getting Started

This repository uses **[Bun](https://bun.com/)** workspaces to manage internal dependencies.

### Prerequisites

Ensure you have the correct runtime installed:

```bash
bun --version # Recommended >= 1.0.0
```

### Installation & Setup

Clone the repository and install all workspace dependencies:

```bash
git clone https://github.com/letumfalx/js-tooling.git
cd js-tooling
bun install
```
