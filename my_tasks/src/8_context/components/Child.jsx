import s from './Child.module.scss'

export function Child() {
    return (
        <div>
            <h1 className={s.title}>Child Component</h1>
            <p className={s.subTitle}>This is the child component.</p>
            <p className={s.text}>It does not receive any props.</p>
            <p className={s.text}>It is a simple functional component.</p>
            <p className={s.text}>It can be used to demonstrate how to create a child component in React.</p>
            <p className={s.subText}>It can also be used to demonstrate how to pass props to a child component in React.</p>
            <p className={s.subText}>It can also be used to demonstrate how to use state in a child component in React.</p>
            <button className={s.button}>Click me</button>
        </div >
    )
}