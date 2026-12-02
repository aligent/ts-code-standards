# Vite+ toolchain: native rules only, gaps closed by documented substitutions

We support Vite+ (`vp lint` / `vp fmt`) as an alternative to ESLint+Prettier for enforcing the same Standard; a project uses one or the other, never both. The Vite+ configs use only native Oxlint/Oxfmt rules. Where the Standard cannot be expressed natively, we use a Substitution (which may be looser or stricter than the original) and document exactly how it differs; where no Substitution exists, the Gap is documented and left open. As a result, the Vite+ toolchain deliberately does not catch some things ESLint does, most notably plain `enum` declarations and `export { x } from` re-exports.

## Considered Options

- **Load the original ESLint plugins and a custom enum rule through Oxlint `jsPlugins`.** This gives exact parity, but rejected: `jsPlugins` is alpha and not covered by semver, so a Vite+ minor release could break every consumer's lint.
- **Enable `erasableSyntaxOnly` in the shipped tsconfigs to ban enums.** Rejected: the tsconfigs are shared by both toolchains, so this would also change the Standard for ESLint users (it bans namespaces and parameter properties too). It also only reports under type-checking, which the Vite+ configs don't turn on.
- **Accept gaps without substitutions.** Rejected: partial coverage (e.g. `oxc/no-const-enum`, `oxc/no-barrel-file`) is better than none, as long as the differences are written down.

## Consequences

- Closing a Gap later (e.g. when Oxlint gains a native enum rule) will add new errors in consumer projects, so it should ship as a major release or be called out clearly.
- Moving a project from ESLint+Prettier to Vite+ can let new enums and barrel re-exports through without anyone noticing.
