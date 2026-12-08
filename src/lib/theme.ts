export const THEME_STORAGE_KEY = "portfolio-theme";

// Runs in <head> before first paint so the page never flashes the wrong theme.
// The site has one warm paper theme. The attribute is pinned to "light" so
// Tailwind `dark:` variants never apply, whatever the OS preference.
export const themeScript = `document.documentElement.dataset.theme="light";`;
