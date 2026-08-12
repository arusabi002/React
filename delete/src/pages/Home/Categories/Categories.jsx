import styles from "./Categories.module.css";
import CategoryCard from "../../../components/CategoryCard/CategoryCard";
import building from "../../../assets/categories/building.svg";
import cyborg from "../../../assets/categories/cyborg.svg";
import graph from "../../../assets/categories/graph.svg";
import rocket from "../../../assets/categories/rocket.svg";

const Categories = ({ title = "Choose A Category", align }) => {
  return (
    <section className={`${styles.categories} container`}>
      <h2 className={`h2 ${align === "left" ? styles.left : ""}`}>{title}</h2>
      <div className={styles.cards}>
        <CategoryCard
          icon={building}
          title="Business"
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <CategoryCard
          icon={rocket}
          title="Startup"
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <CategoryCard
          icon={graph}
          title="Economy"
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <CategoryCard
          icon={cyborg}
          title="Technology"
          content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
      </div>
    </section>
  );
};

export default Categories;
