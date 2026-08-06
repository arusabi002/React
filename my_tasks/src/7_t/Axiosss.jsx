import { useState, useEffect } from "react";
import axios from "axios";
import api from "./constants/api";

function Axiosss() {
    // Базовый GET-запрос

    const [users, setUsers] = useState([]);

    useEffect(() => {
        api.get("/users")
            .then(response => {
                setUsers(response.data);
            })
            .catch(error => {
                console.error("Ошибка при загрузке пользователей:", error);
            });
    }, []);

    // Отправка данных (POST-запрос)


    const [name, setName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/users", {
                name
            });
            console.log("Пользователь создан:", response.data);
            alert('Ready!')
        } catch (error) {
            console.error("Ошибка при создании пользователя:", error);
        }
    };

    // Удаление данных (DELETE-запрос)

    function deleteUser(userId) {
        axios.delete(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then(() => console.log("Пользователь удалён"))
            .catch(error => console.error("Ошибка при удалении пользователя:", error));
    }



    return (

        <>
            <h1>// Базовый GET-запрос</h1>
            <h1>Удаление данных (DELETE-запрос)</h1>
            <ul>
                {users.map(user => (
                    <div key={user.id}>
                        <li >{user.name}</li>
                        <button onClick={() => deleteUser(user.id)}>Delete</button>
                    </div>

                ))}
            </ul>

            <h1>Отправка данных (POST-запрос)</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Введите имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button type="submit">Создать</button>
            </form>


        </>
    );

}

export default Axiosss;