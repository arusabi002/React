import styles from "./AllBlogs.module.css";
import BlogCard from "../../../components/BlogCard/BlogCard";
import women from "../../../assets/blog/2-women.png";
import handshake from "../../../assets/blog/handshake.png";
import look from "../../../assets/blog/look.png";
import walk from "../../../assets/blog/2-walking.png";

const posts = [
  {
    image: women,
    alt: "Two women discussing design",
    category: "Startup",
    title: "Design tips for designers that cover everything you need",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    image: handshake,
    alt: "Two people shaking hands",
    category: "Business",
    title: "How to build rapport with your web design clients",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    image: look,
    alt: "Woman looking at a man",
    category: "Startup",
    title: "Logo design trends to avoid in 2022",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    image: walk,
    alt: "People walking in an office hallway",
    category: "Technology",
    title: "8 Figma design systems you can download for free today",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    image: women,
    alt: "Two women discussing design",
    category: "Economy",
    title: "Font sizes in UI design: The complete guide to follow",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  },
];

const AllBlogs = () => {
  return (
    <section className={styles.allBlogs}>
      <div className="container">
        <h1 className={`${styles.title} h1`}>All posts</h1>

        <div className={styles.divider}></div>

        <div className={styles.cards}>
          {posts.map((post) => (
            <BlogCard key={post.title} {...post} />
          ))}
        </div>

        <div className={styles.pagination}>
          <button type="button" className={`h4 ${styles.prev}`}>
            {"< Prev"}
          </button>
          <button type="button" className={`h3 ${styles.next}`}>
            {"Next >"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default AllBlogs;
