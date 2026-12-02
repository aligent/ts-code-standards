const OUT_DIR = 'dist';

export default [
    {
        input: 'src/index.js',
        output: [
            {
                file: `${OUT_DIR}/index.cjs`,
                format: 'cjs',
            },
            {
                file: `${OUT_DIR}/index.mjs`,
                format: 'es',
            },
        ],
    },
    {
        // ESM only: `vite.config.*` is always loaded as an ES module.
        input: 'src/vite-plus.js',
        output: {
            file: `${OUT_DIR}/vite-plus.mjs`,
            format: 'es',
        },
    },
];
