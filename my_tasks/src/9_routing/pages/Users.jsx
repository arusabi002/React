import { Link } from "react-router-dom"

export default function Users() {
    return (
        <>
            <h1>Пользователи</h1>;
            <Link to="/users/1">Пользователь 1</Link>
        </>
    )
}