// @ts-check
import { defineConfig, globalIgnores } from '@eslint/config-helpers'
import css from '@eslint/css'
import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import eslintReact from '@eslint-react/eslint-plugin'

import { importX } from 'eslint-plugin-import-x'
import jsxA11yX from 'eslint-plugin-jsx-a11y-x'
import unicornX from 'eslint-plugin-unicorn-x'
import prettier from 'eslint-plugin-prettier/recommended'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import e18e from '@e18e/eslint-plugin'

const bannedDependenciesPerCategory = Object.freeze({
  /** Use `@ark-ui/react` instead. */
  uiComponentModules: [
    '@radix-ui',
    'radix-ui',
    'react-aria-components',
    'tailwindcss-react-aria-components',
    'react-aria',
    'react-stately',
    '@react-aria',
    '@react-stately',
    '@react-types',
    '@base-ui-components',
    '@mui/base',
    '@headlessui',
    'ariakit',
    '@ariakit',
    'reakit',
    '@reach',
    'downshift',
  ],
  // To avoid confusion
  untitledModules: [
    // Use `@untitledui-pro/icons` instead.
    '@untitledui/icons'
  ],
})

const addons = Object.freeze({
  e18eDeps: defineConfig({
    name: '@app/e18e/deps',
		files: ["**/package.json"],
		language: "json/json",
    plugins: { json }
  }),
})

const configs = Object.freeze({
  a11y: defineConfig({
    name: '@app/jsx-a11y',
    extends: [jsxA11yX.configs.recommended],
    plugins: { 'jsx-a11y-x': jsxA11yX },
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
    settings: { react: { version: '19' } },
  }),
  base: defineConfig({
    name: '@app/base',
    files: ['**/*.{cjs,mjs,js,jsx,ts,tsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  }),
  css: defineConfig({
    name: '@app/css',
    extends: [css.configs.recommended],
    files: ['**/*.css'],
    language: 'css/css',
    plugins: { css },
    rules: {
      // `var(--font-inter)` is defined by Astro's font integration at build time.
      'css/no-invalid-properties': ['error', { allowUnknownVariables: true }],
      // The reset intentionally uses progressive enhancements such as
      // `interpolate-size` and `text-wrap: pretty`.
      'css/use-baseline': 'off',
    },
  }),
  tailwind: defineConfig({
    name: '@app/css/tailwind',
    files: ['src/styles/**/*.css'],
    rules: {
      // Tailwind v4 parses `@plugin`, `@theme`, `@utility`, etc. itself.
      'css/no-invalid-at-rules': 'off',
      'css/no-invalid-rule-placement': 'off',
    },
  }),
  e18e: defineConfig({
    name: '@app/e18e',
    extends: [
      e18e.configs.modernization,
      e18e.configs.moduleReplacements,
      e18e.configs.performanceImprovements,
      e18e.configs.recommended,
      addons.e18eDeps
    ],
    plugins: { e18e },
    rules: {
      'e18e/prefer-array-to-sorted': 'off',
      'e18e/prefer-array-to-reversed': 'off',
      'e18e/ban-dependencies': [
        'error',
        { modules: Object.values(bannedDependenciesPerCategory).flat() },
      ],
    }
  }),
  eslint: defineConfig({
    name: '@app/base/eslint-js',
    files: ['**/*.{cjs,mjs,js,jsx,ts,tsx}'],
    extends: [js.configs.recommended],
    rules: {
      'no-useless-rename': 'error',
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: 'directive', next: '*' },
      ],
      yoda: 'error',
    },
  }),
  ignores: defineConfig(
    globalIgnores([
      '.astro/**',
      'dist/**',
      'eslint.config.js',
      'prettier.config.js',
    ]),
  ),
  import: defineConfig({
    name: '@app/base/import',
    extends: [
      importX.flatConfigs.recommended,
      importX.flatConfigs.react,
      importX.flatConfigs.typescript,
    ],
    plugins: { 'import-x': importX },
    rules: {
      'import-x/no-default-export': 'off',
      'import-x/no-named-as-default-member': 'off',
      'import-x/no-unresolved': 'off',
      'import-x/prefer-default-export': 'off',
      'import-x/order': [
        'error',
        {
          alphabetize: { order: 'asc', caseInsensitive: false },
          distinctGroup: true,
          groups: [
            ['builtin', 'external'],
            'internal',
            ['parent', 'sibling'],
            'index',
            'unknown',
          ],
          pathGroups: [
            { pattern: 'react', group: 'external', position: 'before' },
            { pattern: 'react-dom', group: 'external', position: 'before' },
            { pattern: 'react-dom/**', group: 'external', position: 'before' },
            { pattern: '@app/**', group: 'internal', position: 'after' },
            { pattern: '@**/*', group: 'external', position: 'before' },
            { pattern: '$/**', group: 'internal', position: 'after' },
            { pattern: '#/**', group: 'internal', position: 'after' },
            { pattern: '~/**', group: 'internal', position: 'after' },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
        },
      ],
    },
  }),
  markdown: defineConfig({
    name: '@app/markdown',
    extends: [markdown.configs.recommended],
    files: ['**/*.md'],
    plugins: { markdown },
    rules: {
      // Docs contain deliberately malformed YAML and C# examples that Prettier
      // would "fix", so prose and code samples are formatted by hand.
      'prettier/prettier': 'off',
      // Starlight asides (`:::note[Title]`) and C# attributes in prose (`[ByRefEvent]`)
      // look like link reference labels to this rule.
      'markdown/no-missing-label-refs': 'off',
    },
  }),
  prettier: defineConfig({
    name: '@app/base/prettier',
    extends: [prettier],
    ignores: ["**/package.json"],
  }),
  react: defineConfig({
    name: '@app/react',
    files: ['**/*.{cjs,mjs,js,jsx,ts,tsx}'],
    extends: [eslintReact.configs['recommended-type-checked']],
  }),
  tseslint: defineConfig({
    name: '@app/base/tseslint',
    files: ['**/*.{cjs,mjs,js,jsx,ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        projectService: true,
      },
    },
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/array-type': 'off',
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/consistent-type-imports': [
        'warn',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/prefer-nullish-coalescing': 'off',
      '@typescript-eslint/require-await': 'off',
      '@typescript-eslint/no-misused-promises': [
        'error',
        { checksVoidReturn: { attributes: false } },
      ],
    },
  }),
  tests: defineConfig({
    name: '@app/base/tests',
    files: [
      '**/*.{spec,test}.{cjs,mjs,js,jsx,ts,tsx}',
      '**/.tests/**/*.{cjs,mjs,js,jsx,ts,tsx}'
    ],
    rules: {
      '@eslint-react/jsx-no-children-prop': 'off',
      '@eslint-react/no-forward-ref': 'off',
      'no-empty-pattern': 'off',
    },
  }),
  unicorn: defineConfig({
    name: '@app/base/unicorn',
    extends: [unicornX.configs.recommended],
    files: ['**/*.{cjs,mjs,js,jsx,ts,tsx}'],
    ignores: ['**/*.{test,spec}.{cjs,mjs,js,jsx,ts,tsx}'],
    languageOptions: { globals: globals.builtin },
    rules: {
      'unicorn-x/filename-case': 'off',
      'unicorn-x/no-abusive-eslint-disable': 'off',
      'unicorn-x/no-array-reverse': 'off',
      'unicorn-x/no-null': 'off',
      'unicorn-x/number-literal-case': ['error', { hexadecimalValue: 'lowercase' }],
      'unicorn-x/prevent-abbreviations': 'off',
    }
  }),
})

const standardESLintConfig = defineConfig(
  // Core configs
  configs.eslint,
  configs.prettier,
  configs.import,
  configs.tseslint,
  // High Priorities
  configs.tests,
  configs.unicorn,
  configs.e18e,
  configs.markdown,
  configs.css,
  configs.tailwind,
  configs.base,
)

const reactESLintConfig = defineConfig(
  configs.a11y,
  configs.react,
  standardESLintConfig,
)

const stackESLintConfig = defineConfig(
  configs.ignores,
  reactESLintConfig,
)

export default stackESLintConfig
