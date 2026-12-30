/**
 * Inline blocking script. Runs before paint, reads localStorage for the
 * colour theme, falls back to system/dark defaults, and sets `data-theme`
 * on <html>. Keeping this in a dedicated component so the layout stays
 * readable.
 */
const SCRIPT = `(() => {
  try {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", storedTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    }
  } catch (_) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();`;

export const ThemeBootstrap = () => (
  <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
);
