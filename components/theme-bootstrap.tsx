/**
 * Inline blocking script. Runs before paint, reads localStorage for both the
 * colour theme and the typeface, falls back to system/dark defaults, and sets
 * `data-theme` + `data-font` on <html>. Keeping this in a dedicated component
 * so the layout stays readable.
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
  try {
    const storedFont = localStorage.getItem("font");
    document.documentElement.setAttribute(
      "data-font",
      storedFont === "menlo" ? "menlo" : "maple",
    );
  } catch (_) {
    document.documentElement.setAttribute("data-font", "maple");
  }
})();`;

export const ThemeBootstrap = () => (
  <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
);
