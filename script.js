(() => {
  const STORAGE_KEY = "color-scheme";
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  const heroImage = document.getElementById("hero-image");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const getSystemScheme = () => (darkQuery.matches ? "dark" : "light");

  const getStoredScheme = () => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  };

  const applyScheme = (scheme) => {
    if (meta) {
      meta.content = scheme ?? "light dark";
    }
  };

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const systemScheme = getSystemScheme();
      const renderedScheme = getStoredScheme() ?? systemScheme;
      const targetScheme = renderedScheme === "dark" ? "light" : "dark";

      try {
        if (targetScheme === systemScheme) {
          localStorage.removeItem(STORAGE_KEY);
          applyScheme(null);
        } else {
          localStorage.setItem(STORAGE_KEY, targetScheme);
          applyScheme(targetScheme);
        }
      } catch {
        applyScheme(targetScheme === systemScheme ? null : targetScheme);
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    const value = event.newValue;
    applyScheme(value === "light" || value === "dark" ? value : null);
  });

  if (heroImage) {
    const FALLBACK_URL =
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80";
    heroImage.addEventListener(
      "error",
      () => {
        if (heroImage.src !== FALLBACK_URL) {
          heroImage.src = FALLBACK_URL;
        }
      },
      { once: true }
    );
  }
})();
