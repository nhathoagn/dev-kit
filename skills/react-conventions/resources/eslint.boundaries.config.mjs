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
          ],
        },
      ],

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
];
