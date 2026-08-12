import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/logo.svg";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.container}`}>
        <Link to="/">
          <img src={logo} alt="Finsweet logo" />
        </Link>

        <div className={styles.rightSide}>
          <nav className={styles.nav}>
            <ul className={styles.navList}>
              <li>
                <Link className={`${styles.navLink} body1`} to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className={`${styles.navLink} body1`} to="/blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link className={`${styles.navLink} body1`} to="/about">
                  About Us
                </Link>
              </li>
              <li>
                <Link className={`${styles.navLink} body1`} to="/contact">
                  Contact us
                </Link>
              </li>
            </ul>
          </nav>
          <button className={styles.button}>Subscribe</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
