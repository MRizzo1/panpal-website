import { fileURLToPath } from 'node:url'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
    plugins: [react()],
    resolve: {
        tsconfigPaths: true,
        alias: {
            'server-only': fileURLToPath(
                new URL('./src/test/mocks/empty-module.ts', import.meta.url)
            ),
        },
    },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/test/setup.ts'],
        include: ['src/**/__tests__/**/*.test.{ts,tsx}'],
        coverage: {
            include: ['src/**/*.{ts,tsx}'],
            exclude: ['src/test/**', 'src/**/__tests__/**', 'src/types/**'],
        },
    },
})
