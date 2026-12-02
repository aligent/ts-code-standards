# TS Code Standards

Aligent's shared code-quality standard for TypeScript projects, packaged so each project can adopt it through the toolchain of its choice.

## Language

**Standard**:
The single set of lint rules, formatting conventions and TypeScript compiler settings Aligent expects in a TypeScript project, independent of which tool enforces it.
_Avoid_: Ruleset, style guide

**Toolchain**:
The pair of tools a project uses to enforce the **Standard**: either the **ESLint+Prettier toolchain** or the **Vite+ toolchain**. A project uses exactly one.
_Avoid_: Stack, setup

**ESLint+Prettier toolchain**:
The **Toolchain** made of ESLint for linting and Prettier for formatting.

**Vite+ toolchain**:
The **Toolchain** made of Vite+'s linter and formatter (`vp lint`, `vp fmt`), usable whether or not the project builds with Vite.
_Avoid_: vite plus, vite-plus (that is the package name), vp (that is the CLI)

**Variant**:
A flavour of the **Standard** for a kind of project: `base` for any TypeScript project, `react` for React projects (which also includes everything in `base`).
_Avoid_: Preset, profile, core (deprecated alias of `base`)

**Gap**:
A part of the **Standard** that one **Toolchain** cannot enforce as written. Every Gap is documented, and closed with a **Substitution** where one exists.
_Avoid_: Missing rule, divergence

**Substitution**:
A different rule that a **Toolchain** uses to cover a **Gap** as closely as it can. It may be looser or stricter than the original; each Substitution is documented with exactly how its behaviour differs.
_Avoid_: Workaround, equivalent (a Substitution is by definition not exact)
