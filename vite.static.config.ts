import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

/**
 * Static preview of the public site for GitHub Pages (no PHP).
 * Built by scripts/build-static.sh, which snapshots page data from a running Laravel app.
 */
export default defineConfig({
    root: resolve(__dirname, 'static'),
    base: process.env.PAGES_BASE ?? '/DrMohamedSobeih/',
    publicDir: resolve(__dirname, 'static/public'),
    plugins: [react(), tailwindcss()],
    resolve: {
        alias: {
            '@inertiajs/react': resolve(__dirname, 'resources/js/static/inertia-shim.tsx'),
            '@': resolve(__dirname, 'resources/js'),
        },
    },
    build: {
        outDir: resolve(__dirname, 'dist-static'),
        emptyOutDir: true,
    },
});
