"use client";
import { useTheme } from "./ThemeProvider";
export default function ThemeToggle() 
{
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Switch theme"
      className="flex items-center justify-center w-11 h-11 rounded-full border border-[#C5A46D] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-white transition-all duration-300"
    >
      {theme === "light" ? (
        <span className="text-xl">☾</span>
      ) : (
        <span className="text-xl">☀</span>
      )}
    </button>
  );
}