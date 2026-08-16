import { ThemeProvider } from "./Context/ThemeContext";
import ToDoList from "./toDoList/ToDoList";

import './_variables.scss'

export default function ToDoListWithTheme() {
    return (
        <ThemeProvider >
            <ToDoList />
        </ThemeProvider>
    )

}