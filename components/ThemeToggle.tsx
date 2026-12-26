"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const doc = document.documentElement;
    const next = doc.dataset.theme === "dark" ? "light" : "dark";
    doc.dataset.theme = next;
    try {
      localStorage.setItem("offline-theme", next);
    } catch {}
  };

  return (
    <button type="button" onClick={toggle} className="label link" aria-label="Switch between light and dark mode">
      <span className="only-light">Dark mode</span>
      <span className="only-dark">Light mode</span>
    </button>
  );
}
