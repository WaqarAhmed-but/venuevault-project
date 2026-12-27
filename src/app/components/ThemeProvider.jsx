"use client";
import { createContext, useContext, useEffect, useState } from "react";
const ThemeContext = createContext();
export function ThemeProvider({ children }) 
{
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);
  useEffect(() => 
    {
    const savedTheme = localStorage.getItem("venuevault-theme") || "light";
    setTheme(savedTheme);
    setMounted(true);
    }, []);
  useEffect(() => 
    {
        if (!mounted) return;

        document.documentElement.classList.toggle("dark", theme === "dark");
        localStorage.setItem("venuevault-theme", theme);
    }, [theme, mounted]);
  const toggleTheme = () => 
    {
        setTheme((current) => (current === "light" ? "dark" : "light"));
    };
    return (<ThemeContext.Provider value={{ theme, toggleTheme }} > {children} </ThemeContext.Provider>);
}
export function useTheme() 
{
  return useContext(ThemeContext);
}