import { defineConfig } from 'vite';

// Relative base so the build works at any GitHub Pages path; routing is hash-based.
export default defineConfig({ base: './' });
