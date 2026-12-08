<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Wordmark from './Wordmark.svelte';
	import { Menu, X } from '../icons.js';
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

	// Below md, nav and theme controls collapse behind a menu button. Until the
	// component mounts (or without JavaScript) the menu stays visible and wraps.
	const menuId = $props.id();
	let menuReady = $state(false);
	let menuOpen = $state(false);
	let headerEl: HTMLElement | undefined = $state();
	let toggleEl: HTMLButtonElement | undefined = $state();

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
			toggleEl?.focus();
		}
	}

	function onDocumentClick(event: MouseEvent) {
		// composedPath, not contains(): the toggle swaps its icon on click, so the
		// original target may already be detached by the time this runs.
		if (menuOpen && headerEl && !event.composedPath().includes(headerEl)) menuOpen = false;
	}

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
		menuReady = true;
	});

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

<svelte:document onclick={onDocumentClick} onkeydown={onKeydown} />

<header
	bind:this={headerEl}
	class="border-surface-200-800 bg-surface-50-950/80 sticky top-0 z-10 border-b backdrop-blur-md"
>
	<div class="mx-auto flex w-[calc(100%-2rem)] max-w-[1280px] flex-wrap items-center gap-x-4 gap-y-2 py-3">
		<Wordmark {brand} href={homeHref} />

		{#if menuReady}
			<button
				bind:this={toggleEl}
				type="button"
				class="btn-icon preset-outlined-surface-500 ml-auto md:hidden"
				aria-expanded={menuOpen}
				aria-controls={menuId}
				aria-label={menuOpen ? 'Close menu' : 'Menu'}
				onclick={() => (menuOpen = !menuOpen)}
			>
				{#if menuOpen}<X size={20} />{:else}<Menu size={20} />{/if}
			</button>
		{/if}

		<div
			id={menuId}
			class="w-full gap-4 md:flex md:w-auto md:flex-1 md:flex-row md:flex-wrap md:items-center md:justify-between md:border-0 md:pt-0 {!menuReady
				? 'flex flex-wrap items-center justify-between'
				: menuOpen
					? 'border-surface-200-800 flex flex-col items-start border-t pt-2'
					: 'hidden'}"
		>
			<nav
				aria-label="Primary navigation"
				class="flex gap-1 md:flex-row md:flex-wrap {menuReady ? 'w-full flex-col md:w-auto' : 'flex-wrap'}"
			>
				{#each nav as item (item.href)}
					<a
						href={item.href}
						class="rounded-base px-3 py-2 text-sm font-semibold no-underline {isActive(item)
							? 'preset-tonal-primary'
							: 'opacity-75 hover:opacity-100'}"
						aria-current={isActive(item) ? 'page' : undefined}
						onclick={() => (menuOpen = false)}
					>
						{item.label}
					</a>
				{/each}
			</nav>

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
	</div>

	{#if board}
		<div class="border-surface-200-800 border-t">
			<div class="mx-auto w-[calc(100%-2rem)] max-w-[1280px] py-2">
				{@render board()}
			</div>
		</div>
	{/if}
</header>
