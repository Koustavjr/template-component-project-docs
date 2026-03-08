// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import liveCode from 'astro-live-code';
import react from '@astrojs/react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';


const __dirname = dirname(fileURLToPath(import.meta.url));

console.log(__dirname);

// https://astro.build/config
export default defineConfig({
	integrations: [
		react(),
		liveCode({

		}),
		starlight({
			title: 'TempRegistry',

			components: {
				Footer: resolve(__dirname, 'src/components/Footer.astro'),
			},

			sidebar: [
				{
					label: 'Backend',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Nodejs Backend', slug: 'backend/nodejs' },
						{ label: 'Nodejs Auth', slug: 'backend/auth' },
						{ label: 'FastAPI Backend', slug: 'backend/fastapi' },
					],
				},
				{
					label: 'Frontend',
					items: [
						{ label: 'Glass Login', slug: 'frontend/glass-login' },
						{ label: 'Navbar User', slug: 'frontend/navbar-user' },
						{ label: 'Hero Section', slug: 'frontend/hero-section' },
					]
				},
				{
					label: "AI Generated Component",
					items: [
						{ label: "Create AI templates", slug: "ai/prompt" },
					]
				}
			],
		})],
});