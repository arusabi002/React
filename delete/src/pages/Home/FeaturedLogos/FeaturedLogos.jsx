import styles from "./FeaturedLogos.module.css";
import logo1 from "../../../assets/home/logo1.svg";
import logo2 from "../../../assets/home/logo2.svg";
import logo3 from "../../../assets/home/logo3.svg";
import logo4 from "../../../assets/home/logo4.svg";
import logo5 from "../../../assets/home/logo5.svg";

const FeaturedLogos = () => {
  return (
    <section className={`${styles.featuredIn} container`}>
      <div className={styles.heading}>
        <p className="body2">We are</p>
        <h4 className="h4">Featured in</h4>
      </div>

      <div className={styles.logos}>
        <img src={logo1} alt="Company logo" />
        <img src={logo2} alt="Company logo" />
        <img src={logo3} alt="Company logo" />
        <img src={logo4} alt="Company logo" />
        <img src={logo5} alt="Company logo" />
      </div>
    </section>
  );
};

export default FeaturedLogos;
