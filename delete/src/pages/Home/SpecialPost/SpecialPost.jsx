import styles from "./SpecialPost.module.css";
import hug from "../../../assets/home/group-hug.png";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";

const SpecialPost = () => {
  return (
    <section className={styles.specialPost}>
      <div className={`${styles.wrapper} container`}>
        <img className={styles.image} src={hug} alt="Group of people hugging" />
        <div className={styles.content}>
          <p className={`${styles.label} cap1`}>Why we started</p>
          <h1 className={`${styles.title} h1`}>
            It started out as a simple idea and evolved into our passion
          </h1>
          <p className={`${styles.description} body1`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip.
          </p>
          <Link to="/about">
            <Button>Discover our story &gt;</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SpecialPost;
