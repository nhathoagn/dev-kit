// Starter ESLint flat config enforcing feature-based boundaries & cycle prevention
// Adapt feature names / globs to match your project's src/features/* layout.
// Inspired by bulletproof-react (zones) & grafana (flat config boundaries).
import js from '@eslint/js';
import importPlugin from 'eslint-plugin-import';
import tseslint from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      import: importPlugin,
    },
    rules: {
      // Prevent circular imports across modules and barrel files
      'import/no-cycle': ['error', { maxDepth: 4 }],

      // Enforce unidirectional data flow: app -> features -> shared
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // Shared UI/lib/hooks/utils must NEVER import from features or app
            {
              target: [
                './src/components',
                './src/hooks',
                './src/lib',
                './src/utils',
                './src/types',
              ],
              from: ['./src/features', './src/app'],
            },
            // Features must NEVER import from app shell
            {
              target: './src/features',
              from: './src/app',
            },
            // Example cross-feature isolation (repeat or generate per feature)
            {
              target: './src/features/auth',
              from: './src/features',
              except: ['./auth'],
            },
            // Layer boundary: UI components & pages must not import DB/repository layers directly
            {
              target: [
                './src/components',
                './src/pages',
                './src/features/*/components',
              ],
              from: ['./src/db', './src/repositories'],
            },
          ],
        },
      ],

      // Enforce shallow nesting, bounded complexity, and explicit error handling
      'max-depth': ['error', 2],
      'max-nested-callbacks': ['error', 2],
      complexity: ['warn', 10],
      'no-empty': ['error', { allowEmptyCatch: false }],

      // Enforce type-only imports & ban silencing diagnostics
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': true,
          'ts-expect-error': 'allow-with-description',
        },
      ],
    },
  },
  // Pragmatic DI / low coupling: leaf UI primitives take data and callbacks via props
  {
    files: ['src/components/ui/**/*.{ts,tsx}', 'src/shared/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message:
            'Leaf UI primitives must not fetch directly; pass data or callbacks via props.',
        },
        {
          name: 'localStorage',
          message:
            'Leaf UI primitives must not access localStorage directly; inject storage or values via props.',
        },
        {
          name: 'sessionStorage',
          message:
            'Leaf UI primitives must not access sessionStorage directly; inject storage or values via props.',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'axios',
              message:
                'Leaf UI primitives must not import HTTP clients; pass data or handlers via props.',
            },
          ],
          patterns: [
            {
              group: ['**/api/**', '**/services/**'],
              message:
                'Leaf UI primitives must not depend on API/service layers directly; use props/DI.',
            },
          ],
        },
      ],
    },
  },
];
