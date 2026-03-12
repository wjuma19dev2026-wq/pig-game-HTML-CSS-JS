import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    files: ['**/*.js'],
    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'warn',
      'no-unassigned-vars': 'warn',
      semi: ['error', 'never'],
      quotes: ['error', 'single'],
    },
    ignores: ['**/*.config.js', 'node_modules/', ''],
  },
])
