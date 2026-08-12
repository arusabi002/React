import styles from "./AboutMission.module.css";
import { Link } from "react-router-dom";

const AboutMission = () => {
  return (
    <section className={`${styles.aboutMission} container`}>
      <div className={styles.accentBar}>
        <div className={styles.yellowAccent}></div>
        <div className={styles.purpleAccent}></div>
      </div>
      <div className={styles.content}>
        <div className={styles.about}>
          <p className={`${styles.label} cap1`}>About us</p>
          <h2 className={`${styles.title} h2`}>
            We are a community of content writers who share their learnings
          </h2>
          <p className={`${styles.description} body1`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <Link to="/about" className={styles.readMore}>
            Read More &gt;
          </Link>
        </div>
        <div className={styles.mission}>
          <p className={`${styles.label} cap1`}>Our mission</p>
          <h3 className={`${styles.title} h3`}>
            Creating valuable content for creatives all around the world
          </h3>
          <p className={`${styles.description} body1`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMission;
