import React from "react";
import styles from '../styles/Footer.module.scss';

function Footer() {
    return (
        <footer className={styles.footer}>

            <div className={styles['footer-column__first']}>
                <img src="3_n/Logo2.svg" alt="Logo" width="191" height="30" />
                <div className={styles['paragraph-block']}>
                    <p>Copyright © 2020 Nexcent ltd.</p>
                    <p>All rights reserved</p>
                </div>

                <img src="3_n/Social Links.svg" alt="Social Links" width="176" height="32" />
            </div>

            <div className={styles['footer-block']}>
                <div className={styles['footer-column']}>
                    <h6 className={styles['footer-column__title']}>Company</h6>
                    <nav>
                        <ul className={styles['footer-list']}>
                            <li>
                                <a href="#">About Us</a>
                            </li>
                            <li>
                                <a href="#">Blog</a>
                            </li>
                            <li>
                                <a href="#">Contact Us</a>
                            </li>
                            <li>
                                <a href="#">Pricing</a>
                            </li>
                            <li>
                                <a href="#">Testimonials</a>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className={styles['footer-column']}>
                    <h6 className={styles['footer-column__title']}>Support</h6>
                    <nav>
                        <ul className={styles['footer-list']}>
                            <li>
                                <a href="#">Help Center</a>
                            </li>
                            <li >
                                <a href="#">Terms of service</a>
                            </li>
                            <li>
                                <a href="#">Legal</a>
                            </li>
                            <li>
                                <a href="#">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#">Status</a>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className={styles['footer-column']}>
                    <h6 className={styles['footer-column__title']}>Stay up to date</h6>
                    <div className={styles['search-box']}>
                        <input type="search" placeholder="Your email address" />
                        <img src="3_n/send.svg" alt="send" width="18" height="18" />
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;