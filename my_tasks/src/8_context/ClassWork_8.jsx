// Модуль 8: Стейт и контекст 
// 8.1 Общий стейт для компонентов (useState, недостаток: prop drilling)
// 8.2 Введение в Context API
// 8.3 Использование хука useContext для доступа к контексту

import './ClassWork_8.css';

import { ThemeProvider } from "./context/dark-mode";
import { Child } from "./components/Child";
import ThemeToggle from './components/toggle/toggle-theme';

function ClassWork_8() {
 return (
   <ThemeProvider>
     <ThemeToggle />
     <Child />
   </ThemeProvider>
 );


}

export default ClassWork_8;