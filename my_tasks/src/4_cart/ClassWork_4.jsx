import styles from './styles/MainContent.module.scss'

import { useState } from "react"

// Модуль 4: Пропсы и состояние с хуками
// 4.1 Передача данных через пропсы
// 4.2 Управление состоянием с помощью хука useState
// 4.3 Вложенность компонентов

function ClassWork_4({ name }) {

    const [count, setCount] = useState(0);
    const [text, setText] = useState('Привет, красавица😉');

    return (
        <>
            <h1>Hello, {name})</h1>

            <div className={styles.likeBlock}>
                <h2>🖤{count}</h2>
                <button onClick={() => setCount(count + 1)}>Like</button>
            </div>

            <div className={styles.inputBlock}>
                <input type="text" value={text} onChange={(e) => { setText(e.target.value) }} />
                <p>Вы ввели: {text}</p>
            </div>
        </>
    )
}

export default ClassWork_4;