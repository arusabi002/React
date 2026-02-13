import React from "react";

function Main() {
  return (
    <main>

      {/* 1. Your everyday */}
      <section style={{ display: "flex", justifyContent: 'space-between', alignItems: "center", margin: '70px 155px 120px 155px' }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", width: '525px' }}>
          <h1 style={{ margin: 0, marginBottom: '24px', textAlign: "left", fontSize: '58px', fontWeight: '400', fontFamily: 'none', lineHeight: '64px', width: '485px' }}>Your everyday tasks, automated.</h1>
          <p style={{ margin: 0, marginBottom: '29px', textAlign: "left", width: '351px', fontSize: '20px' }}>Whirl lets you design and streamline your everyday tasks and workflows in just a few clicks.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <button style={{ backgroundColor: '#0070A0', color: '#FFFFFF', padding: '8px 32px', fontSize: '17px', lineHeight: '27px', border: 'none' }}>Book a demo</button>
            <button style={{ backgroundColor: '#FFFFFF', color: '#0070A0', padding: '11px 32px', fontSize: '17px', lineHeight: '27px', border: 'none', display: 'flex', gap: '5px' }}>Learn more <img src="/assets/IMAGE (16).svg" alt="arrow" /></button>
          </div>
        </div>
        <img src="/assets/IMAGE.png" alt="hand&stickers" width={452} height={422} />
      </section>

      {/* 2. Trusted */}
      <section style={{ margin: '0 155px 160px 155px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <p style={{ fontSize: '24px', color: '#1F1F1F', margin: 0 }}>Trusted by 50,000+ companies</p>
        <div style={{ display: 'flex', gap: '60px' }}>
          <img src="/assets/IMAGE (1).svg" alt="companyLogo" />
          <img src="/assets/IMAGE (2).svg" alt="companyLogo" />
          <img src="/assets/IMAGE (3).svg" alt="companyLogo" />
          <img src="/assets/IMAGE (4).svg" alt="companyLogo" />
        </div>
      </section>

      {/* 3. Stickers */}
      <section style={{ display: 'flex', justifyContent: 'center', gap: '32px', margin: '0 155px 120px 155px' }}>
        <div style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '355px', height: '250px', backgroundColor: '#FAEA73', padding: '32px 32px 40px 32px' }}>
          <img src="/assets/IMAGE (5).svg" alt="light" width={55} height={55} />
          <h4 style={{ margin: '8px 0 11px 0', fontSize: '25px' }}>Fast. Really fast.</h4>
          <p style={{ margin: 0, width: '287px', textAlign: 'left', fontSize: '15px' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
        <div style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '355px', height: '250px', backgroundColor: '#CCEFF6', padding: '32px 32px 40px 32px' }}>
          <img src="/assets/IMAGE (6).svg" alt="light" />
          <h4 style={{ margin: '8px 0 11px 0', fontSize: '25px' }}>More bang for buck.</h4>
          <p style={{ margin: 0, width: '287px', textAlign: 'left', fontSize: '15px' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
        <div style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '355px', height: '250px', backgroundColor: '#F7CEDC', padding: '32px 32px 40px 32px' }}>
          <img src="/assets/IMAGE (7).svg" alt="light" />
          <h4 style={{ margin: '8px 0 11px 0', fontSize: '25px' }}>Safe and secure.</h4>
          <p style={{ margin: 0, width: '287px', textAlign: 'left', fontSize: '15px' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
      </section>

      {/* 4. We will */}
      <section style={{ backgroundColor: '#F7F9FA', marginBottom: '120px', padding: '80px 155px' }}>
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ margin: 0, fontSize: '42px', fontWeight: 400, fontFamily: 'none', lineHeight: '50px' }}>We will take care of everything,</h2>
          <h3 style={{ margin: 0, fontSize: '39px', fontWeight: 400, fontFamily: 'none', lineHeight: '50px' }}>so you can get back to relaxing.</h3>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ width: '450px', height: '345px' }}>
            <hr />
            <div style={{ margin: '18px 16px 25px 12px', display: "flex", alignItems: 'flex-start', gap: '16px' }}>
              <img src="/assets/IMAGE (8).svg" alt="pin" />
              <div style={{ display: 'flex', flexDirection: "column", gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: "space-between", width: '373px' }}>
                  <h4 style={{ margin: 0, fontSize: '21px', fontFamily: 'none', color: '#1F1F1F', fontWeight: '400' }}>Anti-loss technology</h4>
                  <img src="/assets/IMAGE (17).svg" alt="arrow" />
                </div>
                <p style={{ margin: 0 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
              </div>
            </div>
            <hr />
            <div style={{ margin: '18px 16px 25px 12px', display: "flex", alignItems: 'flex-start', gap: '16px' }}>
              <img src="/assets/IMAGE (9).svg" alt="smile" />
              <div style={{ display: 'flex', justifyContent: "space-between", width: '373px' }}>
                <h4 style={{ margin: 0, fontSize: '20px', fontFamily: 'none', color: '#626A72', fontWeight: '400' }}>Exchange easily</h4>
                <img src="/assets/IMAGE (17).svg" alt="arrow" />
              </div>
            </div>
            <hr />
            <div style={{ margin: '18px 16px 25px 12px', display: "flex", alignItems: 'flex-start', gap: '16px' }}>
              <img src="/assets/IMAGE (10).svg" alt="letter" />
              <div style={{ display: 'flex', justifyContent: "space-between", width: '373px' }}>
                <h4 style={{ margin: 0, fontSize: '20px', fontFamily: 'none', color: '#626A72', fontWeight: '400' }}>Fully encrypted</h4>
                <img src="/assets/IMAGE (17).svg" alt="arrow" />
              </div>
            </div>
            <hr />
            <div style={{ margin: '18px 16px 25px 12px', display: "flex", alignItems: 'flex-start', gap: '16px' }}>
              <img src="/assets/IMAGE (11).svg" alt="lightening" />
              <div style={{ display: 'flex', justifyContent: "space-between", width: '373px' }}>
                <h4 style={{ margin: 0, fontSize: '20px', fontFamily: 'none', color: '#626A72', fontWeight: '400' }}>Plenty of options</h4>
                <img src="/assets/IMAGE (17).svg" alt="arrow" />
              </div>
            </div>
            <hr />
          </div>

          <img src="/assets/IMAGE (1).png" alt="desktop" width={481} height={479} />
        </div>
      </section>

      {/* 5. What's Whirl */}
      <section style={{ margin: '0 155px 119px 155px', display: 'flex', justifyContent: 'center', gap: '135px' }}>
        <div>
          <h4 style={{ margin: 0, fontFamily: 'none', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', color: '#1F1F1F' }}>What's Whirl</h4>
          <h4 style={{ margin: 0, fontFamily: 'none', fontSize: '41px', fontWeight: '400', lineHeight: '50.4px', color: '#1F1F1F' }}>all about?</h4>
        </div>
        <div style={{ display: "flex", gap: '32px', width: '732px' }}>
          <div>
            <div style={{ width: '55px', height: '55px', backgroundColor: "#fff" }}></div>
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>All on one place.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
          <div>
            <img src="/assets/IMAGE (12).svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Get daily alerts.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
          </div>
          <div>
            <img src="/assets/IMAGE (13).svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Safe and secure.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
          </div>
        </div>
      </section>

      {/* 6. Set, forget */}
      <section style={{ backgroundColor: '#0070A0', marginBottom: '120px', padding: '80px 155px', display: 'flex', justifyContent: 'center', gap: '187px' }}>
        <img src="/assets/IMAGE (2).png" alt="light" width={382} height={374} style={{ marginRight: '60px' }} />
        <div style={{ width: '501px' }}>
          <h4 style={{ margin: '0 98px 18px 0', fontFamily: 'none', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', color: '#FFFFFF' }}>Set, forget, and then track.</h4>
          <p style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '400', lineHeight: '27px', color: '#FFFFFF' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <div style={{ marginBottom: '11px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <img src="/assets/Vector.svg" alt="check" width={17} height={10} />
            <p style={{ margin: '0', fontSize: '16px', fontWeight: '400', lineHeight: '21.6px', color: '#FFFFFF' }}>Understand your options</p>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <img src="/assets/Vector.svg" alt="check" width={17} height={10} />
            <p style={{ margin: '0', fontSize: '16px', fontWeight: '400', lineHeight: '21.6px', color: '#FFFFFF' }}>No lock-ins</p>
          </div>
          <div style={{ marginBottom: '28px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <img src="/assets/Vector.svg" alt="check" width={17} height={10} />
            <p style={{ margin: '0', fontSize: '16px', fontWeight: '400', lineHeight: '21.6px', color: '#FFFFFF' }}>You own the shares</p>
          </div>
          <button style={{ backgroundColor: '#0070A0', border: 'none', color: '#FFFFFF', padding: '8px 32px', fontSize: '17px', fontWeight: '400', lineHeight: '27px' }}>Book a Demo</button>
        </div>

      </section>

      {/* 7. Your tasks */}
      <section style={{ margin: '0 105px 0 105px', boxSizing: 'border-box', padding: '50px' }}>
        <h4 style={{ margin: '0 0 18px 0', fontFamily: 'none', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', color: '#1F1F1F' }}>Your tasks, automated.</h4>
        <p style={{ margin: '0 0 68px 0', width: '643px', fontSize: '18px', fontWeight: '400', lineHeight: '27px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <div style={{ display: "flex", justifyContent: 'space-between', gap: '64px' }}>
          <div>
            <img src="/assets/Снимок экрана1.svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Learn your options.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
          </div>
          <div>
            <img src="/assets/IMAGE (14).svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Stay informed.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et doloretro.</p>
          </div>
          <div>
            <img src="/assets/Снимок экрана3.svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Automate it all.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ipsum.</p>
          </div>
          <div>
            <img src="/assets/Снимок экрана4.svg" alt="search" width={55} height={55} />
            <h5 style={{ margin: '8px 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Stay informed.</h5>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: '400', lineHeight: '24px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod incididunt ut labore et consectetur.</p>
          </div>
        </div>
      </section>

      {/* 8. Get smarter */}
      <section style={{ backgroundColor: '#F7F9FA', boxSizing: "border-box", padding: '120px 155px 80px 155px' }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: '50px' }}>
          <h4 style={{ margin: '0', fontFamily: 'none', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', color: '#1F1F1F' }}>Get smarter, with our blog.</h4>
          <button style={{ backgroundColor: '#F7F9FA', border: 'none', color: '#0070A0', padding: '8px 32px', fontSize: '17px', fontWeight: '400', lineHeight: '27px' }}>See All Posts</button>
        </div>
        <div style={{ display: 'flex', gap: '32px', justifyContent: "center" }}>
          <div style={{ width: '355px' }}>
            <img src="/assets/IMAGE (3).png" alt="card" width={355} height={238} />
            <div style={{ boxSizing: 'border-box', padding: '25px 24px 28px 24px' }}>
              <p style={{ margin: '0 0 8px 0', backgroundColor: '#E6F7FF', width: 'fit-content', fontSize: '12px', fontWeight: '400', lineHeight: '16px', color: '#2C90C9', padding: '2px 12px 4px 12px' }}>Improvements</p>
              <h5 style={{ margin: '0 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Automating Daily Tasks from Your Phone</h5>
              <p style={{ margin: '0 0 13px 0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
              <p style={{ margin: '0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>April 24, 2022</p>
            </div>
          </div>
          <div style={{ width: '355px' }}>
            <img src="/assets/IMAGE (4).png" alt="card" width={355} height={238} />
            <div style={{ boxSizing: 'border-box', padding: '25px 24px 28px 24px' }}>
              <p style={{ margin: '0 0 8px 0', backgroundColor: '#E6F7FF', width: 'fit-content', fontSize: '12px', fontWeight: '400', lineHeight: '16px', color: '#2C90C9', padding: '2px 12px 4px 12px' }}>Tips & Tricks</p>
              <h5 style={{ margin: '0 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Can You Automate Group Learning?</h5>
              <p style={{ margin: '0 0 13px 0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
              <p style={{ margin: '0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>April 24, 2022</p>
            </div>
          </div>
          <div style={{ width: '355px' }}>
            <img src="/assets/IMAGE (5).png" alt="card" width={355} height={238} />
            <div style={{ boxSizing: 'border-box', padding: '25px 24px 28px 24px' }}>
              <p style={{ margin: '0 0 8px 0', backgroundColor: '#E6F7FF', width: 'fit-content', fontSize: '12px', fontWeight: '400', lineHeight: '16px', color: '#2C90C9', padding: '2px 12px 4px 12px' }}>News</p>
              <h5 style={{ margin: '0 0 11px 0', fontFamily: 'none', fontSize: '25px', fontWeight: '400', lineHeight: '31.25px', color: '#1F1F1F' }}>Our $3,000,000 B Round Investors</h5>
              <p style={{ margin: '0 0 13px 0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>Dicta nihil ratione corrupti. Aut dolorem dolores omnis laboriosam ratione sequi. Provident ad sed velit. Est ea ab.</p>
              <p style={{ margin: '0', fontSize: '14px', fontWeight: '400', lineHeight: '19.6px', color: '#1F1F1F' }}>April 24, 2022</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Get started */}
      <section style={{ margin: '80px 155px', padding: '63px 563px 48px 64px', backgroundColor: '#E6F7FF' }}>
        <h4 style={{ margin: '0 0 11px 0', fontFamily: 'none', fontSize: '42px', fontWeight: '400', lineHeight: '50.4px', color: '#1F1F1F' }}>Get started with Whirl</h4>
        <p style={{ margin: '0 0 33px 0', fontSize: '18px', fontWeight: '400', lineHeight: '27px', color: '#1F1F1F' }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
        <button style={{ backgroundColor: '#0070A0', border: 'none', color: '#FFFFFF', padding: '8px 32px', fontSize: '17px', fontWeight: '400', lineHeight: '27px', marginBottom: '12px' }}>Book a demo</button>
        <div style={{ display: 'flex', gap: '32px'}}>
          <div style={{display: 'flex', gap: '3px', alignItems: 'center'}}>
            <img src="/assets/Vector (1).svg" alt="arrow" width={13} height={7}/>
            <p style={{ margin: '0', fontSize: '13px', fontWeight: '400', lineHeight: '21px', color: '#626A72' }}>Free 30-day trial</p>
          </div>
          <div style={{display: 'flex', gap: '3px', alignItems: 'center'}}>
            <img src="/assets/Vector (1).svg" alt="arrow" width={13} height={7} />
            <p style={{ margin: '0', fontSize: '13px', fontWeight: '400', lineHeight: '21px', color: '#626A72' }}>No credit-card required</p>
          </div>
        </div>
      </section>
    </main>
  );
}


export default Main;


// было изначально
// function Main() {
//  return (
//    <main style={{ padding: '20px', textAlign: 'center' }}>
//      <h2>Welcome!</h2>
//      <p>This is a basic example of a React page with a header, main content, and footer.</p>
//      <p>React makes it easy to build reusable components for your interface.</p>
//      <button style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', marginTop: '15px' }}>
//        Learn More
//      </button>
//    </main>
//  );
// }