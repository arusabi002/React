import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import logo from "../../assets/logo.svg";
import fb from "../../assets/social/fb-l.svg";
import tw from "../../assets/social/tw-l.svg";
import ig from "../../assets/social/ig-l.svg";
import ln from "../../assets/social/ln-l.svg";
import Button from "../Button/Button";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.top}>
          <div className={styles.content}>
            <Link to="/">
              <img src={logo} alt="Finsweet logo" />
            </Link>
            <nav>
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
                <li>
                  <Link className={`${styles.navLink} body1`} to="/privacy">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className={styles.newsletter}>
            <h2 className="h2">
              Subscribe to our news letter to get latest updates and news
            </h2>
            <div className={styles.form}>
              <input
                className={`body1 ${styles.input}`}
                type="email"
                placeholder="Enter Your Email"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <address className={styles.contact}>
            <p className="body1">Finstreet 118 2561 Fintown</p>
            <p className="body1">Hello@finsweet.com 020 7993 2905</p>
          </address>
          <div className={styles.social}>
            <ul className={styles.socialList}>
              <li>
                <a href="#">
                  <img src={fb} alt="facebook" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={tw} alt="twitter" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={ig} alt="instagram" />
                </a>
              </li>
              <li>
                <a href="#">
                  <img src={ln} alt="linkedin" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
