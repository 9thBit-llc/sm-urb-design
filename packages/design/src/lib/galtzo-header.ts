// Build-time HTML renderer for the shared Galtzo header.
// Ships ordinary <a> links, system colors, a visible System / Light / Dark control,
// and an optional compact board slot for Bridgetown (galtzo.com, peterboling.com)
// and YARD (yard-galtzo) consumers without requiring a Svelte runtime.

export interface GaltzoNavItem {
	label: string;
	href: string;
	active?: boolean;
}

export interface GaltzoHeaderOptions {
	wordmark?: string;
	mark?: string;
	homeHref?: string;
	nav: GaltzoNavItem[];
	pathname?: string;
	boardHtml?: string;
	themeStorageKey?: string;
}

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

function isNavActive(item: GaltzoNavItem, pathname: string): boolean {
	if (typeof item.active === 'boolean') return item.active;
	if (!pathname) return false;
	if (item.href === '/') return pathname === '/';
	return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function renderGaltzoThemeBootstrap(storageKey = 'theme'): string {
	const key = JSON.stringify(storageKey);
	return `<script>(function(){try{var t=localStorage.getItem(${key});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();</script>`;
}

export function renderGaltzoHeader(options: GaltzoHeaderOptions): string {
	const wordmark = options.wordmark ?? 'Galtzo FLOSS';
	const mark = options.mark ?? 'GF';
	const homeHref = options.homeHref ?? 'https://galtzo.com';
	const pathname = options.pathname ?? '';

	const navLinks = options.nav
		.map((item) => {
			const active = isNavActive(item, pathname);
			const activeAttr = active ? ' class="is-active" aria-current="page"' : '';
			return `<a href="${escapeHtml(item.href)}"${activeAttr}>${escapeHtml(item.label)}</a>`;
		})
		.join('');

	const boardSlot = options.boardHtml
		? `<div class="galtzo-header-board-slot"><div class="galtzo-header-inner">${options.boardHtml}</div></div>`
		: '';

	return [
		'<header class="galtzo-header" role="banner">',
		'<div class="galtzo-header-inner galtzo-header-bar">',
		'<div class="galtzo-header-brand-group">',
		`<a class="galtzo-header-wordmark" href="${escapeHtml(homeHref)}" aria-label="${escapeHtml(wordmark)} home">`,
		`<span class="galtzo-header-mark" aria-hidden="true">${escapeHtml(mark)}</span>`,
		`<span class="galtzo-header-title">${escapeHtml(wordmark)}</span>`,
		'</a>',
		`<nav class="galtzo-header-nav" aria-label="Primary navigation">${navLinks}</nav>`,
		'</div>',
		'<div class="galtzo-header-theme-switch" role="group" aria-label="Color theme">',
		'<button type="button" class="galtzo-header-theme-btn is-active" data-galtzo-theme-choice="system" aria-pressed="true">System</button>',
		'<button type="button" class="galtzo-header-theme-btn" data-galtzo-theme-choice="light" aria-pressed="false">Light</button>',
		'<button type="button" class="galtzo-header-theme-btn" data-galtzo-theme-choice="dark" aria-pressed="false">Dark</button>',
		'</div>',
		'</div>',
		boardSlot,
		'</header>'
	].join('');
}
