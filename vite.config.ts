import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function resolveBase(): string {
  const repoFull = process.env.GITHUB_REPOSITORY;
  if (!repoFull) return '/';
  const repoName = repoFull.split('/')[1] || '';
  // User/org root site (<user>.github.io) serves from '/'
  if (!repoName || repoName.endsWith('.github.io')) return '/';
  return `/${repoName}/`;
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
});
