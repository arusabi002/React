import { createContext, useContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({children}) {

    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        document.body.classList.toggle('dark-theme', darkMode)
    }, [darkMode]);

    const toggleTheme = () => {
        setDarkMode((prev) => !prev);
    }
    return (
        <ThemeContext.Provider value={{darkMode, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
};