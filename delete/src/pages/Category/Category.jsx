import styles from "./Category.module.css";
import building from "../../assets/categories/building.svg";
import cyborg from "../../assets/categories/cyborg.svg";
import graph from "../../assets/categories/graph.svg";
import rocket from "../../assets/categories/rocket.svg";
import women from "../../assets/category/2-women.png";
import BlogCard from "../../components/BlogCard/BlogCard";
import { Link } from "react-router-dom";

const Category = () => {
  return (
    <section className={styles.category}>
      <div className={styles.hero}>
        <h1 className="display">Business</h1>
        <p className="body1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore.
        </p>
        <p className="cap3">Blog &gt; Business</p>
      </div>

      <section className={`${styles.categoryContent} container`}>
        <div className={styles.articles}>
          <BlogCard
            image={women}
            alt="women"
            category="Business"
            title="Top 6 free website mockup tools 2022"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec."
          />
          <BlogCard
            image={women}
            alt="women"
            category="Business"
            title="Step-by-step guide to choosing great font pairs"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec."
          />
          <BlogCard
            image={women}
            alt="women"
            category="Business"
            title="Ten free foogle fonts that you should use"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec."
          />
          <BlogCard
            image={women}
            alt="women"
            category="Business"
            title="What did I learn from doing 50+ design sprints?"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec."
          />
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.categories}>
            <h2 className="h2">Categories</h2>
            <div className={styles.cards}>
              <Link to="/category">
                <div className={styles.card}>
                  <img src={rocket} alt="rocket" />
                  <h3 className="h3">Startup</h3>
                </div>
              </Link>
              <Link to="/category">
                <div className={styles.card}>
                  <img src={building} alt="building" />
                  <h3 className="h3">Business</h3>
                </div>
              </Link>
              <Link to="/category">
                <div className={styles.card}>
                  <img src={graph} alt="graph" />
                  <h3 className="h3">Economy</h3>
                </div>
              </Link>
              <Link to="/category">
                <div className={styles.card}>
                  <img src={cyborg} alt="cyborg" />
                  <h3 className="h3">Technology</h3>
                </div>
              </Link>
            </div>
          </div>

          <div className={styles.tags}>
            <h2 className="h2">All Tags</h2>
            <div className={styles.labels}>
              <button>Business</button>
              <button>Experience</button>
              <button>Screen</button>
              <button>Technology</button>
              <button>Marketing</button>
              <button>Life</button>
            </div>
          </div>
        </aside>
      </section>
    </section>
  );
};

export default Category;
