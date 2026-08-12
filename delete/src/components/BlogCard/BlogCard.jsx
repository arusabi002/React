import styles from "./BlogCard.module.css";
import { Link } from "react-router-dom";

const BlogCard = ({ image, alt, category, title, description }) => {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={alt} />

      <div className={styles.content}>
        <Link to="/category" className={`cap1 ${styles.category}`}>
          {category}
        </Link>

        <Link to="/blog-post" className={styles.titleLink}>
          <h2 className={`h2 ${styles.headline}`}>{title}</h2>
        </Link>

        <p className={`body1 ${styles.description}`}>{description}</p>
      </div>
    </article>
  );
};

export default BlogCard;
