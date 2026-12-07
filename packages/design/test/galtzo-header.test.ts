import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brands } from '../dist/brands.js';
import { renderGaltzoHeader, renderGaltzoThemeBootstrap } from '../dist/galtzo-header.js';

const here = dirname(fileURLToPath(import.meta.url));
const pkgDir = join(here, '..');

test('galtzo brand is registered alongside urb and sm', () => {
	assert.equal(brands.galtzo.id, 'galtzo');
	assert.equal(brands.galtzo.name, 'Galtzo FLOSS');
	assert.equal(brands.galtzo.theme, 'galtzo');
	assert.equal(brands.urb.id, 'urb');
	assert.equal(brands.sm.id, 'sm');
});

test('renderGaltzoHeader outputs ordinary links, active state, theme controls, and board slot', () => {
	const html = renderGaltzoHeader({
		wordmark: 'Galtzo FLOSS',
		homeHref: 'https://galtzo.com',
		pathname: '/blog/post',
		nav: [
			{ label: 'Projects', href: '/' },
			{ label: 'Blog', href: '/blog' },
			{ label: 'Docs', href: '/docs' }
		],
		boardHtml: '<div id="board">Top 24</div>'
	});

	assert.match(html, /class="galtzo-header"/);
	assert.match(html, /href="\/blog" class="is-active" aria-current="page"/);
	assert.match(html, /data-galtzo-theme-choice="system"/);
	assert.match(html, /data-galtzo-theme-choice="light"/);
	assert.match(html, /data-galtzo-theme-choice="dark"/);
	assert.match(html, /class="galtzo-header-board-slot"/);
	assert.match(html, /<div id="board">Top 24<\/div>/);
});

test('renderGaltzoThemeBootstrap initializes data-theme before paint', () => {
	const script = renderGaltzoThemeBootstrap();
	assert.match(script, /localStorage\.getItem\("theme"\)/);
	assert.match(script, /setAttribute\("data-theme",t\)/);
});

test('standalone galtzo-header artifacts and MIT license are built', () => {
	const dir = join(pkgDir, 'dist', 'galtzo-header');
	for (const file of ['galtzo-header.css', 'galtzo-header.js', 'LICENSE-GALTZO-HEADER.md', 'manifest.json']) {
		assert.equal(existsSync(join(dir, file)), true, `missing ${file}`);
	}
	const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
	assert.equal(manifest.license, 'MIT');
});
