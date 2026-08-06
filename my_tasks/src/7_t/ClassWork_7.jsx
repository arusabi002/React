// 7. События и обработчики
// 7.1 Обработка событий в React
// 7.2 Передача параметров в обработчики событий
// 7.3 Работа с формами и управляемыми компонентами
// 7.4 Axios: библиотека для работы с запросами(Axiosss.jsx)

import { useEffect, useState, useRef } from "react";

function ClassWork_7() {
    // 7.1 Обработка событий в React
    const handleClick = (event) => {
        console.log("Button pressed:", event)
    }

    const handleMouseOver = () => {
        alert('Mouse over elemment')
    }

    const handleInputChange = (event) => {
        console.log('Key: ', event.target.value)
    }

    const handleLinkClick = (event) => {
        event.preventDefault();
        alert("Ссылка была нажата, но действие отменено.");
    };

    useEffect(() => {
        const handleResize = () => {
            console.log('Window size changed');
        }

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, [])

    // 7.2 Передача параметров в обработчики событий

    const handleClickId = (id) => {
        console.log("Нажат элемент с ID:", id);
    }

    const handleClickXY = (event, id) => {
        console.log("ID:", id, "Координаты клика:", event.clientX, event.clientY);
    };


    // 7.3 Работа с формами и управляемыми компонентами 
    // Управляемые компоненты

    const [formData, setFormData] = useState({ name: "", email: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Валидация данных
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.email.includes("@")) {
            alert("Введите корректный email!");
            return;
        }
        console.log("Данные корректны:", formData);
    };



    // Неуправляемые компоненты

    const inputRef = useRef(null);

    const handleSubmitRef = (e) => {
        e.preventDefault();
        alert(`Вы ввели: ${inputRef.current.value}`);
    };


    return (
        <>
            <h1>// 7.1 Обработка событий в React</h1>
            <button onClick={handleClick}>Click on me!</button>
            <p></p>
            <div onMouseOver={handleMouseOver}>Mouse over me please</div>
            <p></p>
            <input onChange={handleInputChange} />
            <p></p>
            <a href="https://example.com" onClick={handleLinkClick}>
                Нажмите на меня
            </a>
            <div>Try to change window size</div>

            <h1>// 7.2 Передача параметров в обработчики событий</h1>
            <p>// 1 способ Стрелрчеые функции (если важна простота и читаемость)</p>
            <button onClick={() => handleClickId(1)}>Нажми на кнопку</button>
            <p>// Способ 2. Метод bind (если нужно управлять контекстом вызова)</p>
            <button onClick={handleClick.bind(null, 1)}>Нажми на кнопку</button>
            <p></p>
            <button onClick={(e) => handleClickXY(e, 1)}>Кликни сюда</button>


            <h1>// 7.3 Работа с формами и управляемыми компонентами</h1>
            <p>Управляемые компоненты</p>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Имя"
                />
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                />
                <button type="submit">Отправить</button>
            </form>


            <p>Неуправляемые компоненты</p>
            <form onSubmit={handleSubmitRef}>
                <input type="text" ref={inputRef} />
                <button type="submit">Отправить</button>
            </form>

        </>
    )
}

export default ClassWork_7;