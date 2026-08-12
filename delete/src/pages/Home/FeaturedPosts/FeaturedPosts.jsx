import styles from "./FeaturedPosts.module.css";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";
import whiteBuilding from "../../../assets/home/white-building.png";

const FeaturedPosts = () => {
  return (
    <section className={styles.section}>
      <div className={`${styles.featuredPosts} container`}>
        <div className={styles.featuredPost}>
          <h2 className="h2">Featured Post</h2>
          <div className={styles.postWrapper}>
            <img
              className={styles.postImage}
              src={whiteBuilding}
              alt="white-building"
            />
            <p className={`${styles.meta} label`}>
              By{" "}
              <Link to="/author" className={styles.author}>
                John Doe
              </Link>
              {"\u00a0\u00a0\u00a0"}l{"\u00a0\u00a0\u00a0"}May 23, 2022
            </p>
            <h3 className={`${styles.featuredTitle} h3`}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </h3>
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
        <div className={styles.allPosts}>
          <div className={styles.postsHeader}>
            <h2 className="h2">All Posts</h2>
            <Link to="/blog" className={styles.viewAll}>
              View All
            </Link>
          </div>
          <div className={styles.post}>
            <p className={`${styles.meta} label`}>
              By{" "}
              <Link to="/author" className={styles.author}>
                John Doe
              </Link>
              {"\u00a0\u00a0\u00a0"}l{"\u00a0\u00a0\u00a0"}Aug 23, 2021
            </p>
            <Link to="/blog-post" className={`${styles.postTitle} h4`}>
              8 Figma design systems that you can download for free today.
            </Link>
          </div>
          <div className={styles.post}>
            <p className={`${styles.meta} label`}>
              By{" "}
              <Link to="/author" className={styles.author}>
                John Doe
              </Link>
              {"\u00a0\u00a0\u00a0"}l{"\u00a0\u00a0\u00a0"}Aug 23, 2021
            </p>
            <Link to="/blog-post" className={`${styles.postTitle} h4`}>
              8 Figma design systems that you can download for free today.
            </Link>
          </div>
          <div className={styles.post}>
            <p className={`${styles.meta} label`}>
              By{" "}
              <Link to="/author" className={styles.author}>
                John Doe
              </Link>
              {"\u00a0\u00a0\u00a0"}l{"\u00a0\u00a0\u00a0"}Aug 23, 2021
            </p>
            <Link to="/blog-post" className={`${styles.postTitle} h4`}>
              8 Figma design systems that you can download for free today.
            </Link>
          </div>
          <div className={styles.post}>
            <p className={`${styles.meta} label`}>
              By{" "}
              <Link to="/author" className={styles.author}>
                John Doe
              </Link>
              {"\u00a0\u00a0\u00a0"}l{"\u00a0\u00a0\u00a0"}Aug 23, 2021
            </p>
            <Link to="/blog-post" className={`${styles.postTitle} h4`}>
              8 Figma design systems that you can download for free today.
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;
