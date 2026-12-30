import { defineConfig } from 'tsup'

export default defineConfig({
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    dts: true,
    sourcemap: true,
    clean: false,
    noExternal: ['embla-carousel-react', 'lucide-react', 'radix-ui'],
    external: ['react', 'react-dom', '@puckeditor/core'],
})
