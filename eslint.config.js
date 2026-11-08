import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**', 'content/**'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'MemberExpression[property.name="innerHTML"]',
          message: 'Penggunaan innerHTML dilarang di luar ContentHtml (NF-12).',
        },
        {
          selector: 'JSXAttribute[name.name="dangerouslySetInnerHTML"]',
          message: 'Penggunaan dangerouslySetInnerHTML dilarang di luar ContentHtml (NF-12).',
        },
      ],
    },
  },
  {
    files: ['src/ui/ContentHtml.tsx'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
  {
    files: ['src/schema/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/engine/**',
                '@/data/**',
                '@/content-loader/**',
                '@/features/**',
                '@/ui/**',
                '@/app/**',
              ],
              message: 'Lapisan schema tidak boleh mengimpor lapisan lain (ARCH §4.3).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/engine/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/data/**', '@/content-loader/**', '@/features/**', '@/ui/**', '@/app/**'],
              message: 'Engine tidak boleh mengimpor data, UI, atau fitur (ARCH §4.3).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/engine/**',
                '@/data/**',
                '@/content-loader/**',
                '@/features/**',
                '@/app/**',
              ],
              message:
                'UI berdiri sendiri; tidak boleh mengimpor engine, data, atau fitur (ARCH §4.3).',
            },
          ],
        },
      ],
    },
  }
);
