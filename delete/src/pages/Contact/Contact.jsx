import styles from "./Contact.module.css";
import Button from "../../components/Button/Button";

const Contact = () => {
  return (
    <section className={styles.contact}>
      <div className={styles.heading}>
        <p className="cap3">Contact us</p>
        <h1 className="h1">Let’s Start a Conversation</h1>
        <p className="body1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim.
        </p>
      </div>
      <div className={styles.info}>
        <div className={styles.hours}>
          <p className="body2">Working hours</p>
          <div className={styles.divider}></div>
          <h5 className="h5">Monday To Friday</h5>
          <h5 className="h5">9:00 AM to 8:00 PM </h5>
          <p className="body1">Our Support Team is available 24/7</p>
        </div>
        <div className={styles.reach}>
          <p className="body2">Contact Us</p>
          <div className={styles.divider}></div>
          <h5 className="h5">020 7993 2905</h5>
          <p className="body1">hello@finsweet.com</p>
        </div>
      </div>
      <div className={styles.form}>
        <input
          className={`${styles.input} body1`}
          name="name"
          autoComplete="name"
          type="text"
          placeholder="Full Name"
        />
        <input
          className={`${styles.input} body1`}
          name="email"
          autoComplete="name"
          type="email"
          placeholder="Full Email"
        />
        <div className={`${styles.select} body1`}>
          <span>Query Related</span>
          <span className={styles.selectArrow}></span>
        </div>
        <textarea
          className={`${styles.input} body1`}
          name="message"
          autoComplete="message"
          placeholder="Message"
        ></textarea>
        <Button>
          <span className="h4">Send Message</span>
        </Button>
      </div>
    </section>
  );
};

export default Contact;
