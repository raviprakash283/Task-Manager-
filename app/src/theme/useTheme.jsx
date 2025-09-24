import { useEffect, useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


export default function useTheme() {
const [theme, setTheme] = useLocalStorage("theme", "light");


useEffect(() => {
const root = document.documentElement;
if (theme === "dark") root.classList.add("dark");
else root.classList.remove("dark");
}, [theme]);


const toggle = useCallback(() => setTheme(prev => prev === "dark" ? "light" : "dark"), [setTheme]);


return [theme, toggle];
}