import styles from "./Header.module.scss";

export function Header() {
    
    return(
        <header className={styles.header}>
            <div className={styles.logo}>
                <img src="/4_c/logo.svg" alt="logo" />
            </div>
            <nav className={styles.nav}>
                <a href="#">Главная</a>
                <a href="#" className={styles.active}>Магазин</a>
                <a href="#">Коллекции</a>
            </nav>
            <div className={styles.block}>
                <a href="#" className={styles.favorites}>
                    <img src="/4_c/favorites.svg" alt="favorites" />
                </a>
                <a href="#" className={styles.avatar}>
                    <img src="4_c/avatar.png" alt="avatar" />
                </a>
            </div>
        </header>
    )
}