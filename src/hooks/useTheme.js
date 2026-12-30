import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: light)");

const getSystemTheme = () => (systemQuery.matches ? "light" : "dark");

const getSavedTheme = () => {
	const saved = localStorage.getItem(STORAGE_KEY);
	return saved === "light" || saved === "dark" ? saved : null;
};

/**
 * Thème clair / sombre. Sans choix enregistré, on suit le thème de la machine,
 * y compris s'il change pendant la visite.
 *
 * Le premier `data-theme` est posé par le script en ligne d'`index.html`, avant
 * le premier rendu, pour éviter un flash du mauvais thème.
 */
export const useTheme = () => {
	const [theme, setTheme] = useState(() => getSavedTheme() || getSystemTheme());

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	useEffect(() => {
		const handleSystemChange = () => {
			if (!getSavedTheme()) setTheme(getSystemTheme());
		};
		systemQuery.addEventListener("change", handleSystemChange);
		return () => systemQuery.removeEventListener("change", handleSystemChange);
	}, []);

	const toggleTheme = useCallback(() => {
		const next = theme === "dark" ? "light" : "dark";
		/* Revenir au thème de la machine efface le choix : on recommence à la suivre. */
		if (next === getSystemTheme()) localStorage.removeItem(STORAGE_KEY);
		else localStorage.setItem(STORAGE_KEY, next);
		setTheme(next);
	}, [theme]);

	return { theme, toggleTheme };
};
