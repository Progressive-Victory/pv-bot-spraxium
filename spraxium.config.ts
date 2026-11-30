import { defineConfig } from '@spraxium/core'
import type { SpraxiumDevConfig } from '@spraxium/core'

export default defineConfig((env) => ({
    debug: env.isNeutral,
    plugins: [],
    dev: developmentConfig,
}))



export const developmentConfig: SpraxiumDevConfig = {
    debounce: 500,
    entrypoint: 'src/main.ts',
    exclude: ['.spraxium/**'],
}