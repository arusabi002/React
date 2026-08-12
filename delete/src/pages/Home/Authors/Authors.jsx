import styles from "./Authors.module.css";
import AuthorCard from "../../../components/AuthorCard/AuthorCard";
import floyd from "../../../assets/authors/floyd.svg";
import dianne from "../../../assets/authors/dianne.svg";
import jenny from "../../../assets/authors/jenny.svg";
import leslie from "../../../assets/authors/leslie.svg";

const Authors = () => {
  return (
    <section className={`${styles.authors} container`}>
      <h2 className="h2">List of Authors</h2>

      <div className={styles.cards}>
        <AuthorCard image={floyd} name="Floyd Miles" />
        <AuthorCard image={dianne} name="Dianne Russell" />
        <AuthorCard image={jenny} name="Jenny Wilson" />
        <AuthorCard image={leslie} name="Leslie Alexander" />
      </div>
    </section>
  );
};

export default Authors;
