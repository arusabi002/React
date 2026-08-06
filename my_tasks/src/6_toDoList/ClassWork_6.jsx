// Модуль 6: Условный рендеринг и списки
// 6.1 Условный рендеринг
// 6.2 Отображение списков

import { useState } from "react";
import Greeting from "./Greeting";

function ClassWork_6() {

    const [visible, setVisisble] = useState(true);
    const username = null;

    // Рендеринг списков объектов
    const users = [
        { id: 1, name: "Алиса" },
        { id: 2, name: "Дима" },
        { id: 3, name: "Сэм" }
    ];

    return (
        <>
            <Greeting isLoggedIn={true} />

            {/* Логическое && */}
            {/* Позволяет отобразить элемент только при выполнении условия */}
            <button onClick={() => setVisisble(!visible)}>Показать/Скрыть</button>
            {visible && <p>Ты можешь скрыть это сообщение</p>}

            {/* Оператор ?? */}
            {/* Позволяет задать значение по умолчанию, если переменная null или undefined. */}
            <h1>Привет, {username ?? "Гость"}!</h1>

            {/* Рендеринг списков объектов */}
            {/* Что такое key и зачем он нужен? */}
            {/* Ошибка "Each child in a list should have a unique 'key' prop" */}
            <ul style={{justifySelf: 'flex-start'}}>
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </>
    )
}

export default ClassWork_6;