import { Link } from "react-router-dom";
import styles from "./CategoryCard.module.css";

const CategoryCard = ({ icon, title, content }) => {
  return (
    <Link to="/category" className={styles.card}>
      <img src={icon} alt={title} />
      <h3 className="h3">{title}</h3>
      <p className="body1">{content}</p>
    </Link>
  );
};

export default CategoryCard;
