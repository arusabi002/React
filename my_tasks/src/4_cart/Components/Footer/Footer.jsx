import styles from './Footer.module.scss'

export function Footer() {
    return(
        <footer>
            <div className={styles.images}>
                <img src="./4_c/share.svg" alt="share" />
                <img src="./4_c/planet.svg" alt="planet" />
                <img src="./4_c/letter.svg" alt="letter" />
            </div>
            <nav>
                <a href="#">TERMS</a>
                <a href="#">PRIVACY</a>
                <a href="#">SHIPPING</a>
            </nav>
            <p>© 2024 Lumi & Lace. Crafted with love.</p>
        </footer>
    )
}