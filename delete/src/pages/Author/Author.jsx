import styles from "./Author.module.css";
import BlogCard from "../../components/BlogCard/BlogCard";
import building from "../../assets/author/glass-building.png";
import team from "../../assets/author/team.png";
import andrew from "../../assets/authors/andrew-jonhson.png";
import fb from "../../assets/social/fb-d.svg";
import ig from "../../assets/social/ig-d.svg";
import ln from "../../assets/social/ln-d.svg";
import tw from "../../assets/social/tw-d.svg";
import { Link } from "react-router-dom";

const Author = () => {
  return (
    <section className={styles.author}>
      <div className={styles.wrapper}>
        <div className={styles.container}>
          <div className={styles.header}>
            <img src={andrew} alt="andrew" />
            <div className={styles.content}>
              <h1 className="h1">
                Hey there, I’m Andrew Jonhson and welcome to my Blog
              </h1>
              <p className="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
                blandit massa enim nec. Scelerisque viverra mauris in aliquam
                sem. At risus viverra adipiscing at in tellus.
              </p>
              <div className={styles.social}>
                <Link to="#">
                  <img src={fb} alt="fb" />
                </Link>
                <Link to="#">
                  <img src={ig} alt="ig" />
                </Link>
                <Link to="#">
                  <img src={ln} alt="ln" />
                </Link>
                <Link to="#">
                  <img src={tw} alt="tw" />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.pattern}>
            <div className={styles.yellow}></div>
            <div className={styles.purple}></div>
          </div>
        </div>
      </div>
      <div className={`${styles.blog} ${styles.container}`}>
        <h1 className="h1">My Posts</h1>
        <div className={styles.cards}>
          <BlogCard
            image={building}
            alt="building"
            category="Business"
            title="Font sizes in UI design: The complete guide to follow"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
          <BlogCard
            image={team}
            alt="team"
            category="Economy"
            title="How to build rapport with your web design clients"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
          />
        </div>
      </div>
    </section>
  );
};

export default Author;
