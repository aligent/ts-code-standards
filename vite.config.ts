import { defineConfig } from 'vite-plus';

import { fmtConfig, lintConfigs } from './src/vite-plus.js';

export default defineConfig({
    lint: {
        extends: [lintConfigs.react],
        settings: { react: { version: '18' } },
        ignorePatterns: ['dist/**'],
    },
    fmt: fmtConfig,
});
