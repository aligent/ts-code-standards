# TS Coding Standards

Standard code quality tooling for projects written in TypeScript.

## Usage

### Install this package:

```bash
  # NPM
  npm install -D @aligent/ts-code-standards
  # Yarn
  yarn add -D @aligent/ts-code-standards
  # PNPM
  pnpm add -D @aligent/ts-code-standards
```

### Copy the `.editorconfig` from this package into your own project:

```bash
  # Assuming your package is installed in `node_modules` folder
  cp node_modules/@aligent/ts-code-standards/.editorconfig ./.editorconfig
```

### Add the following to your `prettier.config.js`:

- For ES modules project:

  ```javascript
  import { prettierConfig } from '@aligent/ts-code-standards';

  export default prettierConfig;
  ```

- For CommonJS project:

  ```javascript
  const { prettierConfig } = require('@aligent/ts-code-standards');

  module.exports = prettierConfig;
  ```

### Add the following to your `eslint.config.js`:

#### General Projects

- For ES modules project:

  ```javascript
  import { eslintConfigs } from '@aligent/ts-code-standards';

  export default [...eslintConfigs.base];
  ```

- For CommonJS project:

  ```javascript
  const { eslintConfigs } = require('@aligent/ts-code-standards');

  module.exports = [...eslintConfigs.base];
  ```

#### React Projects

- For ES modules project:

  ```javascript
  import { eslintConfigs } from '@aligent/ts-code-standards';

  export default [...eslintConfigs.react];
  ```

- For CommonJS project:

  ```javascript
  const { eslintConfigs } = require('@aligent/ts-code-standards');

  module.exports = [...eslintConfigs.react];
  ```

### Add the following to your `tsconfig.json`:

- General project:

  ```json
  { "extends": "@aligent/ts-code-standards/tsconfigs-base" }
  ```

- Extend project (general project but requires TypeScript project references features):

  ```json
  { "extends": "@aligent/ts-code-standards/tsconfigs-extend" }
  ```

  This config enables [`erasableSyntaxOnly`](https://www.typescriptlang.org/tsconfig/#erasableSyntaxOnly), so `tsc` rejects syntax that generates runtime code: `enum` and `const enum`, namespaces containing runtime code, constructor parameter properties, `import x = require()`, and `<T>x` type assertions.

- React project:

  ```json
  { "extends": "@aligent/ts-code-standards/tsconfigs-react" }
  ```

## Vite+ toolchain

As an alternative to ESLint + Prettier, a project can lint and format with [Vite+](https://viteplus.dev) (`vp lint` / `vp fmt`). This works in any project, whether or not it builds with Vite. Use **one toolchain per project**, not both.

ESLint + Prettier enforces the complete standard. Vite+ enforces the same standard with the [gaps and substitutions listed below](#gaps-and-substitutions).

### Setup

1. Install Vite+ (requires Node.js `^22.18`, `^24.11` or `>=26`):

   ```bash
   npm install -D vite-plus
   ```

2. Copy the `.editorconfig` as described above. Oxfmt, like Prettier, takes the print width and indentation from it.

3. Add the following to your `vite.config.ts` (ES modules only):

   ```typescript
   import { fmtConfig, lintConfigs } from '@aligent/ts-code-standards/vite-plus';
   import { defineConfig } from 'vite-plus';

   export default defineConfig({
     lint: {
       // Use `lintConfigs.base` for non-React projects.
       extends: [lintConfigs.react],
       // React projects only: Oxlint cannot detect the React version, so set it here.
       settings: { react: { version: '19' } },
     },
     fmt: fmtConfig,
   });
   ```

4. Add scripts to your `package.json`:

   ```json
   {
     "scripts": {
       "lint": "vp lint && vp fmt --check",
       "lint:fix": "vp lint --fix --fix-suggestions && vp fmt"
     }
   }
   ```

   `--fix-suggestions` is what removes unused imports (plain `--fix` does not). It applies suggested fixes from _every_ rule, some of which can change behaviour, so review the diff. Removing and merging imports can need a second run to settle.

### Gaps and substitutions

Where Oxlint cannot run a rule from the standard as written, the Vite+ config uses a native rule that covers it as closely as possible (a _substitution_), or leaves it uncovered (a _gap_). See [ADR 0001](docs/adr/0001-vite-plus-toolchain-with-substitutions.md) for why.

| Standard rule (ESLint + Prettier)                                  | Vite+ equivalent                                                                                                         | Difference                                                                                                                                                                                |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `no-restricted-syntax`: no TypeScript enums                        | `oxc/no-const-enum`, plus `erasableSyntaxOnly` in `tsconfigs-extend` (reported by `tsc`, not `vp lint`)                  | **`declare enum` is never caught. Plain `enum` is caught only in projects extending `tsconfigs-extend`.** `const enum` and `declare const enum` are always caught.                        |
| `eslint-plugin-no-barrel-files`                                    | `oxc/no-barrel-file` (`threshold: 0`) and `no-restricted-exports` (default re-exports)                                   | Catches `export * from`, `export * as ns from` and `export { default } from`. **Named re-exports (`export { x } from`, `export type { T } from`) and import-then-export are not caught.** |
| `prettier-plugin-organize-imports`: sort imports                   | Oxfmt `sortImports`                                                                                                      | Different sort order: Oxfmt groups imports perfectionist-style rather than following the TypeScript language service.                                                                     |
| `prettier-plugin-organize-imports`: remove unused imports          | `no-unused-vars`, fixed by `vp lint --fix --fix-suggestions`                                                             | Unused imports are lint errors instead of being silently removed on format.                                                                                                               |
| `prettier-plugin-organize-imports`: merge duplicate imports        | `import/no-duplicates`, fixed by `vp lint --fix`                                                                         | Duplicate imports are lint errors instead of being silently merged on format.                                                                                                             |
| `react/no-deprecated`                                              | `react/no-unsafe` (`checkAliases`), plus `no-find-dom-node`, `no-render-return-value`, `no-string-refs`, `no-is-mounted` | Deprecated APIs outside these rules (e.g. `createFactory`) are not caught.                                                                                                                |
| `settings.react.version: 'detect'`                                 | None                                                                                                                     | Each project sets `settings.react.version` itself.                                                                                                                                        |
| `no-undef`, `no-useless-assignment`, `react/require-render-return` | None                                                                                                                     | Not enabled: Oxlint only has unstable (nursery) versions.                                                                                                                                 |

Not applicable under Vite+, so not gaps:

- `react/prop-types`: TypeScript checks props, and React 19 ignores PropTypes.
- `react/jsx-uses-react`, `react/jsx-uses-vars`: Oxlint's `no-unused-vars` already understands JSX.
- `react-hooks/config`, `react-hooks/gating`: they configure the React Compiler, whose options Oxlint fixes.
- `no-dupe-args`, `no-octal`: superseded by strict mode.

## Notes

- You'll need to add `include`, `exclude`, `paths` etc. to your `tsconfig` file. These settings will be project specific.
- Your project is considered as `ES modules` project if the `type` option in the nearest `package.json` is set to `module`. Otherwise, it's a CommonJS project. For more information on this, please check [CommonJS vs. ES modules in Node.js](https://blog.logrocket.com/commonjs-vs-es-modules-node-js/).
- For backward compatibility, we also export `./tsconfigs/base.json` and `./tsconfigs/react.json`. However, you should update to the new syntax when configuring your `tsconfig.json` when possible.
- The `tsconfigs-extend` is the configuration for general projects that require TypeScript project references features to enable incremental builds. This is particular useful for monorepo where we have to manage different packages.
