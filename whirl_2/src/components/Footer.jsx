import React from "react";

function Footer() {
  return (
    <footer style={{ margin: '48px 105px 32px 105px' }}>
      <div className="footer-block" style={{ padding: '0 50px', display: 'flex', flexDirection: 'column' }}>
        <div className="footer-nav" style={{ display: 'grid', gridTemplateColumns: 'auto 216px 216px 216px', gridColumnGap: '16px', marginBottom: '64px' }}>
          <div className="footer-logo" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start' }}>
            <img src="/assets/IMAGE.svg" alt="logo" width={135} height={47} style={{ marginBottom: '20px' }} />
            <p style={{ margin: '0', fontSize: '14px', color: '#1F1F1F' }}>Built by <span style={{ color: '#0070A0' }}>Nikolai Bain</span></p>
            <p style={{ margin: '0', fontSize: '14px', color: '#1F1F1F' }}>Powered by <span style={{ color: '#0070A0' }}>Webflow</span></p>
          </div>
          <div className="footer-info" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start' }}>
            <p style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1F1F1F' }}>Info</p>
            <nav style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px'}}>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Features</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Pricing</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Blog</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Support</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Terms & Conditions</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Privacy Policy</a>
            </nav>
          </div>
          <div className="footer-admin" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start' }}>
            <p style={{ margin: '0 0 16px 0', fontSize: '16px', color: '#1F1F1F' }}>Admin</p>
            <nav style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px'}}>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Style Guide</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Licenses</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Instructions</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Changelog</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>Password</a>
              <a href="#" style={{textDecoration: 'none', color: '#626A72'}}>404</a>
            </nav>
          </div>
          <div className="footer-newsletter" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', alignItems: 'flex-start' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#1F1F1F' }}>Newsletter</p>
            <p style={{ margin: '0 0 16px 0', fontSize: '15px', color: '#1F1F1F', textAlign: 'left', width: '200px'}}>Sign up for the latest news, company insights, and Whirl updates.</p>
            <div className="searchBox" style={{display: 'flex', alignItems: 'center', gap: '10px', padding: '5px' , borderBottom: '1px solid #C2CDD8'}}>
              <input type="email" placeholder="Your email" style={{border: 'none'}}/>
              <img src="/assets/IMAGE (15).svg" alt="arrow" width={22} height={28}/>
            </div>
          </div>
        </div>
        <hr style={{ width: '100%', border: 'none', height: '1px', backgroundColor: '#DEE5EB', marginBottom: '36px'}} />
        <div className="footer-contacts" style={{display: 'flex', justifyContent: "space-between"}}>
          <p style={{margin: 0, fontSize: '13px', color: '#1F1F1F'}}>© 2022 Whirl. All Rights Reserved. Illustrations by <span style={{color: '#0070A0'}}>Streamline</span></p>
          <div className="footer-media" style={{display: 'flex', gap: '20px'}}>
            <img src="/assets/Frame.svg" alt="twitter" width={22} height={23}/>
            <img src="/assets/Frame (1).svg" alt="twitter" width={22} height={23}/>
            <img src="/assets/Frame (2).svg" alt="twitter" width={22} height={23}/>
          </div>
        </div>
      </div>
    </footer>
  );
}


export default Footer;


// было изначально
// function Footer() {
//  return (
//    <footer style={{ backgroundColor: '#333', padding: '10px', color: 'white', textAlign: 'center', marginTop: '20px' }}>
//      <p>© 2024 My Simple React App</p>
//      <p>Contact us: contact@example.com</p>
//    </footer>
//  );
// }
