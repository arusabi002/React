import styles from "./BlogPost.module.css";
import author from "../../assets/authors/john!andre.svg";
import categoryIcon from "../../assets/categories/rocket1.svg";
import woman from "../../assets/blog-post/woman.png";
import women from "../../assets/blog-post/2-women.png";
import handshake from "../../assets/blog-post/handshake.png";
import look from "../../assets/blog-post/look.png";
import JoinTeam from "../Home/JoinTeam/JoinTeam";
import { Link } from "react-router-dom";

const BlogPost = () => {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.content}>
            <div className={styles.author}>
              <Link to="/author">
                <img src={author} alt="Andrew Jonson" />
              </Link>

              <div className={styles.authorInfo}>
                <Link to="/author">
                  <h3 className="h3">Andrew Jonson</h3>
                </Link>

                <p className="body1">Posted on 27th January 2022</p>
              </div>
            </div>

            <h1 className={`h1 ${styles.title}`}>
              Step-by-step guide to choosing great font pairs
            </h1>

            <Link to="/category" className={styles.category}>
              <img src={categoryIcon} alt="" />
              <span className="h4">Startup</span>
            </Link>
          </div>

          <img src={woman} alt="Woman wearing glasses" />
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container ${styles.bodyContent}`}>
          <div className={styles.intro}>
            <h2 className="h2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod.
            </h2>
            <p className="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
              blandit massa enim nec. Scelerisque viverra mauris in aliquam sem.
              At risus viverra adipiscing at in tellus. Sociis natoque penatibus
              et magnis dis parturient montes. Ridiculus mus mauris vitae
              ultricies leo. Neque egestas congue quisque egestas diam. Risus in
              hendrerit gravida rutrum quisque non.
            </p>
          </div>
          <div className={styles.mainContent}>
            <div>
              <h2 className="h2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod.
              </h2>
            </div>
            <div>
              <p className="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
                blandit massa enim nec. Scelerisque viverra mauris in aliquam
                sem. At risus viverra adipiscing at in tellus. Sociis natoque
                penatibus et magnis dis parturient montes. Ridiculus mus mauris
                vitae ultricies leo. Neque egestas congue quisque egestas diam.
                Risus in hendrerit gravida rutrum quisque non.
              </p>
              <p className="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
                blandit massa enim nec. Scelerisque viverra mauris in aliquam
                sem. At risus viverra adipiscing at in tellus. Sociis natoque
                penatibus et magnis dis parturient montes. Ridiculus mus mauris
                vitae ultricies leo. Neque egestas congue quisque egestas diam.
                Risus in hendrerit gravida rutrum quisque non.
              </p>
              <ul>
                <li className="h4">Lorem ipsum dolor sit amet</li>
                <li className="h4">Non blandit massa enim nec scelerisque</li>
                <li className="h4">Neque egestas congue quisque egestas</li>
              </ul>
              <p className="body1">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
                blandit massa enim nec. Scelerisque viverra mauris in aliquam
                sem. At risus viverra adipiscing at in tellus. Sociis natoque
                penatibus et magnis dis parturient montes. Ridiculus mus mauris
                vitae ultricies leo. Neque egestas congue quisque egestas diam.
                Risus in hendrerit gravida rutrum quisque non.
              </p>
            </div>
          </div>
          <div className={styles.conclusion}>
            <h2 className="h2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod.
            </h2>
            <p className="body1">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Non
              blandit massa enim nec. Scelerisque viverra mauris in aliquam sem.
              At risus viverra adipiscing at in tellus. Sociis natoque penatibus
              et magnis dis parturient montes. Ridiculus mus mauris vitae
              ultricies leo. Neque egestas congue quisque egestas diam. Risus in
              hendrerit gravida rutrum quisque non.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.readNext}>
        <div className="container">
          <h2 className="h2">What to read next</h2>

          <div className={styles.cards}>
            <article className={styles.card}>
              <img src={women} alt="Two women discussing design" />

              <p className="label">
                By <Link to="/author">John Doe</Link>
                &nbsp;&nbsp;&nbsp;l&nbsp;&nbsp;&nbsp;Aug 23, 2021
              </p>

              <h3 className="h3">
                A UX Case Study Creating a Studious Environment for Students:
              </h3>

              <p className="body1">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </article>

            <article className={styles.card}>
              <img src={handshake} alt="Two people shaking hands" />

              <p className="label">
                By <Link to="/author">John Doe</Link>
                &nbsp;&nbsp;&nbsp;l&nbsp;&nbsp;&nbsp;Aug 23, 2021
              </p>

              <h3 className="h3">
                A UX Case Study Creating a Studious Environment for Students:
              </h3>

              <p className="body1">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </article>

            <article className={styles.card}>
              <img src={look} alt="Woman looking at a man" />

              <p className="label">
                By <Link to="/author">John Doe</Link>
                &nbsp;&nbsp;&nbsp;l&nbsp;&nbsp;&nbsp;Aug 23, 2021
              </p>

              <h3 className="h3">
                A UX Case Study Creating a Studious Environment for Students:
              </h3>

              <p className="body1">
                Duis aute irure dolor in reprehenderit in voluptate velit esse
                cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                cupidatat non proident.
              </p>
            </article>
          </div>

          <div className={styles.divider}></div>
        </div>
      </section>

      <JoinTeam />
    </>
  );
};

export default BlogPost;
