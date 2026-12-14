# Vite+ toolchain: native rules only, gaps closed by documented substitutions

We support Vite+ (`vp lint` / `vp fmt`) as an alternative to ESLint+Prettier for enforcing the same Standard; a project uses one or the other, never both. The Vite+ configs use only native Oxlint/Oxfmt rules. Where the Standard cannot be expressed natively, we use a Substitution (which may be looser or stricter than the original) and document exactly how it differs; where no Substitution exists, the Gap is documented and left open. As a result, the Vite+ toolchain deliberately does not catch some things ESLint does, most notably `declare enum` declarations, plain `enum` declarations outside `tsconfigs-extend` projects, and `export { x } from` re-exports.

`tsconfigs-extend` enables `erasableSyntaxOnly`, so in projects using it `tsc` rejects plain and `const` enums under either Toolchain. This changes the Standard for ESLint users of that tsconfig too: it also bans namespaces containing runtime code, constructor parameter properties, `import x = require()` and `<T>x` type assertions. `tsconfigs-base` and `tsconfigs-react` are unchanged.

## Considered Options

- **Load the original ESLint plugins and a custom enum rule through Oxlint `jsPlugins`.** This gives exact parity, but rejected: `jsPlugins` is alpha and not covered by semver, so a Vite+ minor release could break every consumer's lint.
- **Accept gaps without substitutions.** Rejected: partial coverage (e.g. `oxc/no-const-enum`, `oxc/no-barrel-file`) is better than none, as long as the differences are written down.

## Consequences

- Existing `tsconfigs-extend` projects get new `tsc` errors (TS1294) for any of the syntax above, whichever Toolchain they use, so this ships as a major release.
- Under Vite+, plain enums are reported by `tsc`, not `vp lint`: a `tsconfigs-extend` project that never type-checks will not catch them.
- Closing a Gap later (e.g. when Oxlint gains a native enum rule) will add new errors in consumer projects, so it should ship as a major release or be called out clearly.
- Moving a project from ESLint+Prettier to Vite+ can let `declare enum`, plain enums (outside `tsconfigs-extend`) and barrel re-exports through without anyone noticing.
