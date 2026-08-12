import styles from "./AuthorCard.module.css";
import fb from "../../assets/social/fb-d.svg";
import tw from "../../assets/social/tw-d.svg";
import ig from "../../assets/social/ig-d.svg";
import ln from "../../assets/social/ln-d.svg";
import { Link } from "react-router-dom";

const AuthorCard = ({ image, name }) => {
  return (
    <article className={styles.card}>
      <Link to="/author">
        <img className={styles.image} src={image} alt={name} />
      </Link>
      <Link to="/author">
        <h3 className={`${styles.name} h3`}>{name}</h3>
      </Link>
      <p className={`${styles.role} body2`}>Content Writer @Company</p>
      <ul className={styles.social}>
        <li>
          <a href="#" aria-label="Facebook">
            <img src={fb} alt="facebook" />
          </a>
        </li>
        <li>
          <a href="#" aria-label="Twitter">
            <img src={tw} alt="twitter" />
          </a>
        </li>
        <li>
          <a href="#" aria-label="Instagram">
            <img src={ig} alt="instagram" />
          </a>
        </li>
        <li>
          <a href="#" aria-label="LinkedIn">
            <img src={ln} alt="linkedin" />
          </a>
        </li>
      </ul>
    </article>
  );
};

export default AuthorCard;
