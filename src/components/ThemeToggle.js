import React, { useCallback, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const ThemeToggle = React.memo(() => {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }, [setTheme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
});

export default ThemeToggle;
