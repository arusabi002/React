import { useEffect, useState } from "react";

function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount((prev) => prev + 1)
    }

    const decrement = () => {
        setCount((prev) => prev - 1)
    }

    const reset = () => {
        setCount(initialValue)
    }
    return { count, increment, decrement, reset }
}

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    useEffect(() => {
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setData(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error);
                setLoading(false);
            });
    }, [url]);

    return { data, loading, error };
}

function ClassWork_5() {
    // Пользовательский хук
    const { count, increment, decrement, reset } = useCounter(0);

    // useEffect
    useEffect(() => {
        console.log("useEffect выполнился один раз [] (2 раза из-за Strict Mode)");
    }, []);

    useEffect(() => {
        console.log(`useEffect выполняется при каждом изменении счетчика: ${count}`);
    }, [count])

    // рендер с помощью useEffect
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then((data) => setUsers(data))
    }, [])

    // Рендер с помощью пользовательского хука
    const {data, loading, error} = useFetch('https://jsonplaceholder.typicode.com/users');

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>Ошибка: {error.message}</p>;


    return (
        <>
            {/* Пользовательский хук */}
            <h3>Пример пользовательского хука с useState внутри</h3>
            <h3>Counter: {count}</h3>
            <button onClick={() => increment()}>+</button>
            <button onClick={() => decrement()}>-</button>
            <button onClick={() => reset()}>Reset</button>

            {/* useEffect */}
            <h3>Пример хука useEffect</h3>

            {/* рендер с помощью useEffect */}
            <h3>Рендер с помощью useEffect</h3>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>

            {/* Рендер с помощью пользовательского хука */}
            <h3>Рендер с помощью пользовательского хука</h3>
            <ul>
                {
                    data.map((user) => (
                        <li key={user.id}>{user.name}</li>
                    ))
                }
            </ul>
        </>
    )
}

export default ClassWork_5;