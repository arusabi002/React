import React from "react";
import styles from '../styles/Header.module.scss';

function Header() {
    return (
        <header className={styles.header}>
                <a href="#">
                    <img src="3_n/Logo.svg" alt="Logo" width="155" height="24"/>
                </a>

                <ul>
                    <li>
                        <a href="#" className={styles.active}>Home</a>
                    </li>
                    <li>
                        <a href="#">Service</a>
                    </li>
                    <li>
                        <a href="#">Feature</a>
                    </li>
                    <li>
                        <a href="#">Product</a>
                    </li>
                    <li >
                        <a href="#">Testimonial</a>
                    </li>
                    <li >
                        <a href="#">FAQ</a>
                    </li>
                </ul>
                <div className={styles['btn-block']}>
                    <button className={styles['secondary-btn']}>Login</button>
                    <button className={styles['primary-btn']}>Signup</button>
                </div>

        </header>
    );
}

export default Header;