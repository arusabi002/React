import React from "react";

function Header() {
    return (
        <header style={{ margin: '0 105px' }}>
            <div className="header-block" style={{ display: 'flex', padding: '19px 50px', justifyContent: 'space-between' }}>
                <div className="header-block__nav" style={{display: 'flex', alignItems:'center', gap: '40px'}}>
                    <img src="assets/IMAGE.svg" alt="logo" width={106} height={37}  />
                    <nav style={{display: 'flex', gap: '25px'}}>
                        <a style={{textDecoration: 'none', color: '#33383F'}} href="#">Features</a>
                        <a style={{textDecoration: 'none', color: '#33383F'}} href="#">Pricing</a>
                        <a style={{textDecoration: 'none', color: '#33383F'}} href="#">Integrations</a>
                        <a style={{textDecoration: 'none', color: '#33383F'}} href="#">Learn</a>
                    </nav>
                </div>
                <div className="header-block__buttons" style={{display: 'flex', gap: '10px'}}>
                    <button style={{backgroundColor: '#fff', color: '#0070A0', border: 'none', padding: '0 20px', cursor: 'pointer'}}>Sign in</button>
                    <button style={{backgroundColor: '#0070A0', color: '#fff', border: 'none', padding: '0 20px', cursor: 'pointer'}}>Book a demo</button>
                </div>
            </div>
        </header>
    );
}

export default Header;



// было изначально
// function Header() {
//  return (
//    <header style={{ backgroundColor: '#4CAF50', padding: '10px', color: 'white', textAlign: 'center' }}>
//      <h1>My Simple React App</h1>
//      <nav>
//        <a href="#home" style={{ margin: '0 10px', color: 'white' }}>Home</a>
//        <a href="#about" style={{ margin: '0 10px', color: 'white' }}>About</a>
//        <a href="#contact" style={{ margin: '0 10px', color: 'white' }}>Contact</a>
//      </nav>
//      <button style={{ marginTop: '10px', padding: '5px 15px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px' }}>
//        Sign Up
//      </button>
//    </header>
//  );
// }
