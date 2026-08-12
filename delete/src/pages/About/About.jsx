import styles from "./About.module.css";
import AuthorCard from "../../components/AuthorCard/AuthorCard";
import JoinTeam from "../Home/JoinTeam/JoinTeam";
import hug from "../../assets/about/group-hug.png";
import hands from "../../assets/about/group-hands.png";
import group from "../../assets/about/group.png";
import floyd from "../../assets/authors/floyd.svg";
import dianne from "../../assets/authors/dianne.svg";
import jenny from "../../assets/authors/jenny.svg";
import leslie from "../../assets/authors/leslie.svg";
import guy from "../../assets/authors/guy.svg";
import eleanor from "../../assets/authors/eleanor.svg";
import robert from "../../assets/authors/robert.svg";
import jacob from "../../assets/authors/jacob.svg";

const About = () => {
  return (
    <div className="container">
      <div className={styles.layout}>
        <section className={styles.about}>
          <div className={styles.headline}>
            <p className="cap3">About us</p>
            <h1 className="h1">
              We are a team of content writers who share their learnings
            </h1>
          </div>
          <p className="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </section>

        <section className={styles.overview}>
          <img src={hug} alt="People hugging" />
          <div className={styles.stats}>
            <div className={styles.numbers}>
              <div className={styles.card}>
                <h2 className="display">12+</h2>
                <p className="body1">Blogs Published</p>
              </div>
              <div className={styles.card}>
                <h2 className="display">18K+</h2>
                <p className="body1">Views on Finsweet</p>
              </div>
              <div className={styles.card}>
                <h2 className="display">30K+</h2>
                <p className="body1">Total active Users</p>
              </div>
            </div>
            <div className={styles.pattern}>
              <div className={styles.purple}></div>
              <div className={styles.yellow}></div>
            </div>
          </div>
        </section>
      </div>

      <section className={styles.mivision}>
        <div className={styles.mission}>
          <p className="cap1">Our mission</p>
          <h3 className="h3">
            Creating valuable content for creatives all around the world
          </h3>
          <p className="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
            blandit massa enim nec. Scelerisque viverra mauris in aliquam sem.
            At risus viverra adipiscing at in tellus.
          </p>
        </div>

        <div className={styles.vision}>
          <p className="cap1">Our vision</p>
          <h3 className="h3">
            A platform that empowers individuals to improve
          </h3>
          <p className="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
            blandit massa enim nec. Scelerisque viverra mauris in aliquam sem.
            At risus viverra adipiscing at in tellus.
          </p>
        </div>
      </section>

      <section className={styles.team}>
        <div className={styles.content}>
          <h2 className="h2">Our team of creatives</h2>
          <h4 className="h4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt.
          </h4>
          <p className="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat.
          </p>
        </div>
        <img src={hands} alt="Group of hands" />
      </section>

      <section className={styles.start}>
        <img src={group} alt="Group of people" />
        <div className={styles.content}>
          <h2 className="h2">Why we started this Blog</h2>
          <h4 className="h4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt.
          </h4>
          <p className="body1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat.
          </p>
        </div>
      </section>

      <section className={styles.authors}>
        <h2 className="h2">List of Authors</h2>
        <div className={styles.cards}>
          <AuthorCard image={floyd} name={"Floyd Miles"} />
          <AuthorCard image={dianne} name={"Dianne Russell"} />
          <AuthorCard image={jenny} name={"Jenny Wilson"} />
          <AuthorCard image={leslie} name={"Leslie Alexander"} />
          <AuthorCard image={guy} name={"Guy Hawkins"} />
          <AuthorCard image={eleanor} name={"Eleanor Pena"} />
          <AuthorCard image={robert} name={"Robert Fox"} />
          <AuthorCard image={jacob} name={"Jacob Jones"} />
        </div>
      </section>

      <JoinTeam />
    </div>
  );
};

export default About;
