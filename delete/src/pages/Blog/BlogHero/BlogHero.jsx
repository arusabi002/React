import styles from "./BlogHero.module.css";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";
import man from "../../../assets/blog/man-yt-shirt.png";

const BlogHero = () => {
  return (
    <section className={styles.hero}>
      <div className={`${styles.wrapper} container`}>
        <div className={styles.content}>
          <p className={`${styles.label} cap3`}>Featured Post</p>

          <h2 className="h2">
            Step-by-step guide to choosing great font pairs
          </h2>
          <p className={`${styles.meta} label1`}>
            By{" "}
            <Link className={styles.author} to="/author">
              John Doe
            </Link>
            &nbsp;&nbsp;&nbsp;l&nbsp;&nbsp;&nbsp;May 23, 2022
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

        <img className={styles.image} src={man} alt="Featured blog post" />
      </div>
    </section>
  );
};

export default BlogHero;
