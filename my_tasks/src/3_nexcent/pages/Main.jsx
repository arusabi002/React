import React from "react";
import styles from '../styles/Main.module.scss';

function Main() {
    return (
        <main>

            {/* Section 1 */}
            <section className={styles.register}>
                <div className={styles["register-block"]}>
                    <div className={styles["register-textBlock"]}>
                        <h1 className={styles.bigTitle}>Lessons and insights <br /> <span>from 8 years</span></h1>
                        <p className={styles.subTitle}>Where to grow your business as a photographer: site or social media?</p>
                    </div>
                    <button className={styles.button}>Register</button>
                </div>
                <img src="3_n/Illustration.png" alt="Illustration" width="391" height="407" />
            </section>

            {/* Section 2 */}
            <section className={styles.clients}>
                <h3 className={styles.title}>Our Clients</h3>
                <p className={styles.subTitle}>We have been working with some Fortune 500+ clients</p>
                <img src="3_n/Clients Logos.png" alt="Clients Logos" width={1152} height={98} />
            </section>


            {/* Section 3 */}
            <section className={styles.system}>
                <h3 className={styles.title}>Manage your entire community in a single system</h3>
                <p className={styles.subTitle}>Who is Nextcent suitable for?</p>
                <div className={styles["system-block"]}>
                    <div className={styles["system-group"]}>
                        <img src="3_n/Icon.svg" alt="icon" />
                        <h3 className={styles.miniTitle}>Membership Organisations</h3>
                        <p className={styles.text}>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>
                    <div className={styles["system-group"]}>
                        <img src="3_n/Icon (1).svg" alt="icon" />
                        <h3 className={styles.miniTitle}>National Associations</h3>
                        <p className={styles.text}>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>
                    <div className={styles["system-group"]}>
                        <img src="3_n/Icon (2).svg" alt="icon" />
                        <h3 className={styles.miniTitle}>Clubs And Groups</h3>
                        <p className={styles.text}>Our membership management software provides full automation of membership renewals and payments</p>
                    </div>
                </div>
            </section>

            {/* Section 4 */}
            <section className={styles.unseen}>
                <img src="3_n/Frame 35.png" alt="humans" width={442} height={433} />
                <div className={styles["unseen-block"]}>
                    <h3 className={styles.title}>The unseen of spending three years at Pixelgrade</h3>
                    <p className={styles.text}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                    <button className={styles.button}>Learn More</button>
                </div>
            </section>

            {/* Section 5 */}
            <section className={styles.statistics}>
                <div className={styles["statistics-block"]}>
                    <h3 className={styles.title}>Helping a local <br /> <span>business reinvent itself</span></h3>
                    <p className={styles.subTitle}>We reached here with our hard work and dedication</p>
                </div>
                <div className={styles["statistics-grid"]}>
                    <div className={styles["statistics-grid__item"]}>
                        <img src="3_n/Icon (3).svg" alt="icon" width={48} height={48} />
                        <div>
                            <h3 className={styles.miniTitle}>2,245,341</h3>
                            <p className={styles.subTitle}>Members</p>
                        </div>
                    </div>
                    <div className={styles["statistics-grid__item"]}>
                        <img src="3_n/Icon (5).svg" alt="icon" width={48} height={48} />
                        <div>
                            <h3 className={styles.miniTitle}>46,328</h3>
                            <p className={styles.subTitle}>Clubs</p>
                        </div>
                    </div>
                    <div className={styles["statistics-grid__item"]}>
                        <img src="3_n/Icon (4).svg" alt="icon" width={48} height={48} />
                        <div>
                            <h3 className={styles.miniTitle}>828,867</h3>
                            <p className={styles.subTitle}>Event Bookings</p>
                        </div>
                    </div>
                    <div className={styles["statistics-grid__item"]}>
                        <img src="3_n/Icon (6).svg" alt="icon" width={48} height={48} />
                        <div>
                            <h3 className={styles.miniTitle}>1,926,436</h3>
                            <p className={styles.subTitle}>Payments</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 6 */}
            <section className={styles.unseen}>
                <img src="3_n/pana.png" alt="girl" width={442} height={433} />
                <div className={styles["unseen-block"]}>
                    <h3 className={styles.title}>How to design your site footer like we did</h3>
                    <p className={styles.text}>Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.</p>
                    <button className={styles.button}>Learn More</button>
                </div>
            </section>

            {/* Section 7 */}
            <section className={styles.customer}>
                <img src="3_n/image 9.png" alt="image" />
                <div className={styles["customer-block"]}>
                    <p className={styles.subTitle}>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>
                    <h4 className={styles.green}>Tim Smith</h4>
                    <p className={styles["customer-subTitle"]}>British Dragon Boat Racing Association</p>
                    <div>
                        <img src="3_n/Frame 10.png" alt="icons" width={493} height={48} />
                        <p className={styles.green}>Meet all customers <img src="3_n/Right.svg" alt="right" /></p>
                    </div>
                </div>
            </section>

            {/* Section 8 */}
            <section className={styles.articles}>
                <h3 className={styles.title}>Caring is the new marketing</h3>
                <p className={styles.subTitle}>The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more.​</p>
                <div className={styles["articles-block"]}>
                    <div className={styles["articles-item"]}>
                        <img src="3_n/image 18.png" alt="photo" width={368} height={286} />
                        <div className={styles.textBlock}>
                            <p className={styles.text}>Creating Streamlined Safeguarding Processes with OneRen</p>
                            <p className={styles.green}>Readmore <img src="3_n/Right.svg" alt="right" /></p>
                        </div>
                    </div>
                    <div className={styles["articles-item"]}>
                        <img src="3_n/image 19.png" alt="photo" width={368} height={286} />
                        <div className={styles.textBlock}>
                            <p className={styles.text}>What are your safeguarding responsibilities and how can you manage them?</p>
                            <p className={styles.green}>Readmore <img src="3_n/Right.svg" alt="right" /></p>
                        </div>
                    </div>
                    <div className={styles["articles-item"]}>
                        <img src="3_n/image 20.png" alt="photo" width={368} height={286} />
                        <div className={styles.textBlock}>
                            <p className={styles.text}>Revamping the Membership Model with Triathlon Australia</p>
                            <p className={styles.green}>Readmore <img src="3_n/Right.svg" alt="right" /></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 9 */}
            <section className={styles.end}>
                <h1 className={styles.bigTitle}>Pellentesque suscipit fringilla libero eu.</h1>
                <button className={styles.button}>Get a Demo   <img src="3_n/Down.svg" alt="right" /></button>
            </section>
        </main>
    )
}

export default Main;