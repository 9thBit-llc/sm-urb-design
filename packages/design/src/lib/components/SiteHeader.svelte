<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Wordmark from './Wordmark.svelte';
	import type { BrandId } from '../brands.js';

	export interface NavItem {
		href: string;
		label: string;
		active?: boolean;
	}

	type ThemeMode = 'system' | 'light' | 'dark';
	const THEME_KEY = 'theme';

	let {
		brand,
		nav,
		pathname,
		homeHref = '/',
		showThemeToggle = false,
		board
	}: {
		brand: BrandId;
		nav: NavItem[];
		pathname: string;
		homeHref?: string;
		showThemeToggle?: boolean;
		board?: Snippet;
	} = $props();

	let themeMode = $state<ThemeMode>('system');

	function isActive(item: NavItem) {
		if (typeof item.active === 'boolean') return item.active;
		if (item.href === '/') return pathname === '/';
		return pathname === item.href || pathname.startsWith(`${item.href}/`);
	}

	function applyTheme(mode: ThemeMode) {
		themeMode = mode;
		if (typeof document === 'undefined') return;
		if (mode === 'light' || mode === 'dark') {
			document.documentElement.setAttribute('data-theme', mode);
		} else {
			document.documentElement.removeAttribute('data-theme');
		}
		try {
			if (mode === 'light' || mode === 'dark') {
				window.localStorage.setItem(THEME_KEY, mode);
			} else {
				window.localStorage.removeItem(THEME_KEY);
			}
		} catch {
			// Ignore restricted storage
		}
	}

	onMount(() => {
		if (!showThemeToggle) return;
		try {
			const stored = window.localStorage.getItem(THEME_KEY);
			if (stored === 'light' || stored === 'dark') {
				themeMode = stored;
				document.documentElement.setAttribute('data-theme', stored);
			}
		} catch {
			// Ignore restricted storage
		}
	});
</script>

<header class="border-surface-200-800 bg-surface-50-950/80 sticky top-0 z-10 border-b backdrop-blur-md">
	<div class="mx-auto flex w-[calc(100%-2rem)] max-w-[1280px] flex-wrap items-center justify-between gap-4 py-3">
		<div class="flex flex-wrap items-center gap-4">
			<Wordmark {brand} href={homeHref} />
			<nav aria-label="Primary navigation" class="flex flex-wrap gap-1">
				{#each nav as item (item.href)}
					<a
						href={item.href}
						class="rounded-base px-3 py-2 text-sm font-semibold no-underline {isActive(item)
							? 'preset-tonal-primary'
							: 'opacity-75 hover:opacity-100'}"
						aria-current={isActive(item) ? 'page' : undefined}
					>
						{item.label}
					</a>
				{/each}
			</nav>
		</div>

		{#if showThemeToggle}
			<div
				class="border-surface-300-700 bg-surface-100-900 inline-flex items-center gap-0.5 rounded-base border p-0.5"
				role="group"
				aria-label="Color theme"
			>
				{#each (['system', 'light', 'dark'] as const) as choice (choice)}
					<button
						type="button"
						class="rounded-base px-2.5 py-1 text-xs font-semibold capitalize {themeMode === choice
							? 'preset-filled-primary-600'
							: 'opacity-75 hover:opacity-100'}"
						aria-pressed={themeMode === choice}
						onclick={() => applyTheme(choice)}
					>
						{choice}
					</button>
				{/each}
			</div>
		{/if}
	</div>

	{#if board}
		<div class="border-surface-200-800 border-t">
			<div class="mx-auto w-[calc(100%-2rem)] max-w-[1280px] py-2">
				{@render board()}
			</div>
		</div>
	{/if}
</header>
