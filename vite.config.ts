import { sentrySvelteKit } from "@sentry/sveltekit";
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => {
    return {
        plugins: [sentrySvelteKit({
            sourceMapsUploadOptions: {
                org: "sentry-sdks",
                project: "javascript-sveltekit"
            }
        }), sveltekit()],
    // This breaks client side Sentry imports
    resolve: {
        // Can be fixed with 'undefined' instead of []
        conditions: mode === 'test' ? ['browser'] : [],
    },
    };
});