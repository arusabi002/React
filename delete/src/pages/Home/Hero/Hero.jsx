import Button from "../../../components/Button/Button";
import styles from "./Hero.module.css";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}>
        <div className={`${styles.heroInfo} container`}>
          <p className={`${styles.label} cap1`}>
            Posted on{" "}
            <Link to="/category" className={styles.category}>
              startup
            </Link>
          </p>
          <h1 className={`${styles.title} display`}>
            Step-by-step guide to choosing great font pairs
          </h1>
          <p className={`${styles.meta} body1`}>
            By{" "}
            <Link to="/author" className={styles.author}>
              James West
            </Link>
            {"\u00a0\u00a0"}|{"\u00a0\u00a0"}May 23, 2022{" "}
          </p>
          <p className={`${styles.description} body1`}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident.
          </p>
          <Link to="/blog-post">
            <Button>Read More &gt;</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
