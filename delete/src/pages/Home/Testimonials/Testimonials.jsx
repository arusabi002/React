import styles from "./Testimonials.module.css";
import pfPic from "../../../assets/home/profile_picture.svg";
import al from "../../../assets/home/arr-l.svg";
import ar from "../../../assets/home/arr-r.svg";

const Testimonials = () => {
  return (
    <section className={`${styles.testimonials} container`}>
      <div className={styles.wrapper}>
        <div className={styles.info}>
          <p className={`${styles.label} cap1`}>Testimonials</p>
          <h2 className={`${styles.title} h2`}>
            What people say about our blog
          </h2>
          <p className={`${styles.description} body1`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.
          </p>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.content}>
          <h4 className={`${styles.quote} h4`}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </h4>
          <div className={styles.footer}>
            <div className={styles.author}>
              <img
                className={styles.avatar}
                src={pfPic}
                alt="Jonathan Vallem"
              />
              <div className={styles.authorInfo}>
                <h4 className={`${styles.name} h4`}>Jonathan Vallem</h4>
                <p className={`${styles.location} body1`}>New York, USA</p>
              </div>
            </div>
            <div className={styles.navigation}>
              <button
                className={styles.arrow}
                aria-label="Previous testimonial"
              >
                <img src={al} alt="" />
              </button>
              <button
                className={`${styles.arrow} ${styles.activeArrow}`}
                aria-label="Next testimonial"
              >
                <img src={ar} alt="" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
