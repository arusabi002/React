import { useTheme } from "../../context/dark-mode"

const ThemeToggle = () => {
    const { darkMode, toggleTheme } = useTheme()

    return (
        <button onClick={toggleTheme}>
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
    )
}

export default ThemeToggle;
