import styles from "./JoinTeam.module.css";
import Button from "../../../components/Button/Button";
import { Link } from "react-router-dom";

const JoinTeam = () => {
  return (
    <section className={`${styles.joinTeam} container`}>
      <h2 className={`${styles.title} h2`}>
        Join our team to be a part of our story
      </h2>
      <p className={`${styles.description} body1`}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt.
      </p>
      <Link to="/contact">
        <Button>Join Now</Button>
      </Link>
    </section>
  );
};

export default JoinTeam;
