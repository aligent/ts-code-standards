/**
 * Vite+ (`vp lint` / `vp fmt`) configurations for the Aligent TS code standard.
 *
 * Kept free of any ESLint or Prettier imports so a project on the Vite+ toolchain
 * does not need either installed. See README.md ("Vite+ toolchain") for the Gaps and
 * Substitutions this config has compared to `eslintConfigs` / `prettierConfig`, and
 * docs/adr/0001-vite-plus-toolchain-with-substitutions.md for why.
 */

/** @typedef {import('vite-plus/lint').OxlintConfig} OxlintConfig */
/** @typedef {import('vite-plus/lint').OxlintOverride} OxlintOverride */
/** @typedef {import('vite-plus/fmt').OxfmtConfig} OxfmtConfig */

// Oxlint equivalents of `@eslint/js` recommended and `typescript-eslint` recommended,
// generated with `@oxlint/migrate` from `eslintConfigs.base`.
/** @type {OxlintConfig['rules']} */
const recommendedRules = {
    'constructor-super': 'error',
    'for-direction': 'error',
    'getter-return': 'error',
    'no-async-promise-executor': 'error',
    'no-case-declarations': 'error',
    'no-class-assign': 'error',
    'no-compare-neg-zero': 'error',
    'no-cond-assign': 'error',
    'no-const-assign': 'error',
    'no-constant-binary-expression': 'error',
    'no-constant-condition': 'error',
    'no-control-regex': 'error',
    'no-debugger': 'error',
    'no-delete-var': 'error',
    'no-dupe-class-members': 'error',
    'no-dupe-else-if': 'error',
    'no-dupe-keys': 'error',
    'no-duplicate-case': 'error',
    'no-empty': 'error',
    'no-empty-character-class': 'error',
    'no-empty-pattern': 'error',
    'no-empty-static-block': 'error',
    'no-ex-assign': 'error',
    'no-extra-boolean-cast': 'error',
    'no-fallthrough': 'error',
    'no-func-assign': 'error',
    'no-global-assign': 'error',
    'no-import-assign': 'error',
    'no-invalid-regexp': 'error',
    'no-irregular-whitespace': 'error',
    'no-loss-of-precision': 'error',
    'no-misleading-character-class': 'error',
    'no-new-native-nonconstructor': 'error',
    'no-nonoctal-decimal-escape': 'error',
    'no-obj-calls': 'error',
    'no-prototype-builtins': 'error',
    'no-redeclare': 'error',
    'no-regex-spaces': 'error',
    'no-self-assign': 'error',
    'no-setter-return': 'error',
    'no-shadow-restricted-names': 'error',
    'no-sparse-arrays': 'error',
    'no-this-before-super': 'error',
    'no-unassigned-vars': 'error',
    'no-unreachable': 'error',
    'no-unsafe-finally': 'error',
    'no-unsafe-negation': 'error',
    'no-unsafe-optional-chaining': 'error',
    'no-unused-labels': 'error',
    'no-unused-private-class-members': 'error',
    'no-useless-backreference': 'error',
    'no-useless-catch': 'error',
    'no-useless-escape': 'error',
    'no-with': 'error',
    'preserve-caught-error': 'error',
    'require-yield': 'error',
    'use-isnan': 'error',
    'valid-typeof': 'error',
    'no-array-constructor': 'error',
    'no-unused-expressions': 'error',
    'typescript/no-duplicate-enum-values': 'error',
    'typescript/no-empty-object-type': 'error',
    'typescript/no-explicit-any': 'error',
    'typescript/no-extra-non-null-assertion': 'error',
    'typescript/no-misused-new': 'error',
    'typescript/no-namespace': 'error',
    'typescript/no-non-null-asserted-optional-chain': 'error',
    'typescript/no-require-imports': 'error',
    'typescript/no-this-alias': 'error',
    'typescript/no-unnecessary-type-constraint': 'error',
    'typescript/no-unsafe-declaration-merging': 'error',
    'typescript/no-unsafe-function-type': 'error',
    'typescript/no-wrapper-object-types': 'error',
    'typescript/prefer-as-const': 'error',
    'typescript/prefer-namespace-keyword': 'error',
    'typescript/triple-slash-reference': 'error',
};

// typescript-eslint's `eslint-recommended` overrides: turn off rules TypeScript already checks.
/** @type {OxlintOverride} */
const typeScriptFileOverride = {
    files: ['**/*.ts', '**/*.tsx', '**/*.mts', '**/*.cts'],
    rules: {
        'constructor-super': 'off',
        'getter-return': 'off',
        'no-class-assign': 'off',
        'no-const-assign': 'off',
        'no-dupe-class-members': 'off',
        'no-dupe-keys': 'off',
        'no-func-assign': 'off',
        'no-import-assign': 'off',
        'no-new-native-nonconstructor': 'off',
        'no-obj-calls': 'off',
        'no-redeclare': 'off',
        'no-setter-return': 'off',
        'no-this-before-super': 'off',
        'no-unreachable': 'off',
        'no-unsafe-negation': 'off',
        'no-var': 'error',
        'no-with': 'off',
        'prefer-const': 'error',
        'prefer-rest-params': 'error',
        'prefer-spread': 'error',
    },
};

// The Standard's own rules, mirroring the custom rules in `eslintConfigs.base`.
/** @type {OxlintConfig['rules']} */
const standardRules = {
    'no-unused-vars': [
        'error',
        {
            argsIgnorePattern: '^_',
            ignoreRestSiblings: true,
            reportUsedIgnorePattern: true,
        },
    ],
    'array-callback-return': [
        'error',
        {
            checkForEach: true,
        },
    ],
    'typescript/ban-ts-comment': [
        'error',
        {
            'ts-expect-error': 'allow-with-description',
        },
    ],
    'typescript/array-type': [
        'error',
        {
            default: 'array-simple',
        },
    ],
};

// Oxlint equivalents of eslint-plugin-react, jsx-a11y and react-hooks recommended,
// generated with `@oxlint/migrate` from `eslintConfigs.react`.
/** @type {OxlintConfig['rules']} */
const reactRecommendedRules = {
    'react/display-name': 'error',
    'react/jsx-key': 'error',
    'react/jsx-no-comment-textnodes': 'error',
    'react/jsx-no-duplicate-props': 'error',
    'react/jsx-no-target-blank': 'error',
    'react/jsx-no-undef': 'error',
    'react/no-children-prop': 'error',
    'react/no-danger-with-children': 'error',
    'react/no-direct-mutation-state': 'error',
    'react/no-find-dom-node': 'error',
    'react/no-is-mounted': 'error',
    'react/no-render-return-value': 'error',
    'react/no-string-refs': 'error',
    'react/no-unescaped-entities': 'error',
    'react/no-unknown-property': 'error',
    'jsx-a11y/alt-text': 'error',
    'jsx-a11y/anchor-has-content': 'error',
    'jsx-a11y/anchor-is-valid': 'error',
    'jsx-a11y/aria-activedescendant-has-tabindex': 'error',
    'jsx-a11y/aria-props': 'error',
    'jsx-a11y/aria-proptypes': 'error',
    'jsx-a11y/aria-role': 'error',
    'jsx-a11y/aria-unsupported-elements': 'error',
    'jsx-a11y/autocomplete-valid': 'error',
    'jsx-a11y/click-events-have-key-events': 'error',
    'jsx-a11y/heading-has-content': 'error',
    'jsx-a11y/html-has-lang': 'error',
    'jsx-a11y/iframe-has-title': 'error',
    'jsx-a11y/img-redundant-alt': 'error',
    'jsx-a11y/interactive-supports-focus': [
        'error',
        {
            tabbable: [
                'button',
                'checkbox',
                'link',
                'searchbox',
                'spinbutton',
                'switch',
                'textbox',
            ],
        },
    ],
    'jsx-a11y/label-has-associated-control': 'error',
    'jsx-a11y/media-has-caption': 'error',
    'jsx-a11y/mouse-events-have-key-events': 'error',
    'jsx-a11y/no-access-key': 'error',
    'jsx-a11y/no-autofocus': 'error',
    'jsx-a11y/no-distracting-elements': 'error',
    'jsx-a11y/no-interactive-element-to-noninteractive-role': [
        'error',
        {
            tr: ['none', 'presentation'],
            canvas: ['img'],
        },
    ],
    'jsx-a11y/no-noninteractive-element-interactions': [
        'error',
        {
            handlers: [
                'onClick',
                'onError',
                'onLoad',
                'onMouseDown',
                'onMouseUp',
                'onKeyPress',
                'onKeyDown',
                'onKeyUp',
            ],
            alert: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
            body: ['onError', 'onLoad'],
            dialog: ['onKeyUp', 'onKeyDown', 'onKeyPress'],
            iframe: ['onError', 'onLoad'],
            img: ['onError', 'onLoad'],
        },
    ],
    'jsx-a11y/no-noninteractive-element-to-interactive-role': [
        'error',
        {
            ul: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
            ol: ['listbox', 'menu', 'menubar', 'radiogroup', 'tablist', 'tree', 'treegrid'],
            li: [
                'menuitem',
                'menuitemradio',
                'menuitemcheckbox',
                'option',
                'row',
                'tab',
                'treeitem',
            ],
            table: ['grid'],
            td: ['gridcell'],
            fieldset: ['radiogroup', 'presentation'],
        },
    ],
    'jsx-a11y/no-noninteractive-tabindex': [
        'error',
        {
            tags: [],
            roles: ['tabpanel'],
            allowExpressionValues: true,
        },
    ],
    'jsx-a11y/no-redundant-roles': 'error',
    'jsx-a11y/no-static-element-interactions': [
        'error',
        {
            allowExpressionValues: true,
            handlers: ['onClick', 'onMouseDown', 'onMouseUp', 'onKeyPress', 'onKeyDown', 'onKeyUp'],
        },
    ],
    'jsx-a11y/role-has-required-aria-props': 'error',
    'jsx-a11y/role-supports-aria-props': 'error',
    'jsx-a11y/scope': 'error',
    'jsx-a11y/tabindex-no-positive': 'error',
    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'warn',
    'react/static-components': 'error',
    'react/use-memo': 'error',
    'react/preserve-manual-memoization': 'error',
    'react/incompatible-library': 'warn',
    'react/immutability': 'error',
    'react/globals': 'error',
    'react/refs': 'error',
    'react/set-state-in-effect': 'error',
    'react/error-boundaries': 'error',
    'react/purity': 'error',
    'react/set-state-in-render': 'error',
    'react/unsupported-syntax': 'warn',
};

// The Standard's own React rules, mirroring `eslintConfigs.react`.
// (`react/react-in-jsx-scope` is already off: it is not part of the rules above.)
/** @type {OxlintConfig['rules']} */
const standardReactRules = {
    'react/jsx-fragments': 'error',
};

// Substitutions: native rules covering Standard rules Oxlint cannot run as written.
// Each one's difference from the original is documented in README.md.
/** @type {OxlintConfig['rules']} */
const substitutionRules = {
    // For `no-restricted-syntax` banning TSEnumDeclaration: catches `const enum` only.
    'oxc/no-const-enum': 'error',
    // For `eslint-plugin-no-barrel-files`: catches `export *` and `export * as ns`.
    'oxc/no-barrel-file': ['error', { threshold: 0 }],
    // For `eslint-plugin-no-barrel-files`: catches re-exporting a default from another module.
    'no-restricted-exports': [
        'error',
        {
            restrictDefaultExports: {
                defaultFrom: true,
                namedFrom: true,
                namespaceFrom: true,
            },
        },
    ],
    // For `prettier-plugin-organize-imports` merging duplicate imports.
    'import/no-duplicates': 'error',
};

// Substitutions for `react/no-deprecated`. The rest of its coverage (`no-find-dom-node`,
// `no-render-return-value`, `no-string-refs`, `no-is-mounted`) is already in
// `reactRecommendedRules`.
/** @type {OxlintConfig['rules']} */
const reactSubstitutionRules = {
    'react/no-unsafe': ['error', { checkAliases: true }],
};

/** @type {OxlintConfig} */
const base = {
    plugins: ['typescript', 'oxc', 'import'],
    // Oxlint enables the `correctness` category by default; turn it off so only the
    // Standard's rules apply, as with `eslintConfigs.base`.
    categories: { correctness: 'off' },
    env: { builtin: true },
    rules: {
        ...recommendedRules,
        ...standardRules,
        ...substitutionRules,
    },
    overrides: [
        typeScriptFileOverride,
        {
            files: ['**/*.{ts,tsx,js,jsx,mjs,cjs}'],
            rules: {
                'typescript/consistent-type-imports': [
                    'error',
                    {
                        prefer: 'type-imports',
                        fixStyle: 'separate-type-imports',
                        disallowTypeAnnotations: true,
                    },
                ],
            },
        },
    ],
};

/**
 * `settings.react.version` is deliberately not set: Oxlint cannot detect it, so each
 * project sets it in its own `lint` block.
 * @type {OxlintConfig}
 */
const react = {
    ...base,
    plugins: [...(base.plugins ?? []), 'react', 'jsx-a11y'],
    rules: {
        ...base.rules,
        ...reactRecommendedRules,
        ...standardReactRules,
        ...reactSubstitutionRules,
    },
};

/**
 * Vite+ lint configurations, for `lint.extends` in `vite.config.ts`.
 * @property {object} base - For any TypeScript project.
 * @property {object} react - For React projects; includes everything in `base`.
 */
export const lintConfigs = {
    base,
    react,
};

/**
 * Vite+ format configuration, for `fmt` in `vite.config.ts`.
 * `printWidth` and indentation are deliberately unset: like Prettier, Oxfmt reads them
 * from the `.editorconfig` this package ships.
 * @type {OxfmtConfig}
 */
export const fmtConfig = {
    arrowParens: 'avoid',
    singleQuote: true,
    trailingComma: 'es5',
    sortImports: true,
    sortTailwindcss: true,
    // Oxfmt sorts package.json keys by default; Prettier does not.
    sortPackageJson: false,
};
