// // import React, { useEffect } from "react";
// // import {
// //   FaFacebook,
// //   FaTwitter,
// //   FaInstagram
// // } from "react-icons/fa";

// // const Footer = () => {
// //   useEffect(() => {
// //     const style = document.createElement("style");
// //     style.innerHTML = `
// //       .footer {
// //         background: #e2ca99;
// //         padding: 60px 0 0;
// //         font-family: 'Arial', sans-serif;
// //         color: #333;
// //         width: 100%;
// //         animation: fadeIn 1s ease-in;
// //       }
// //       @keyframes fadeIn {
// //         from { opacity: 0; transform: translateY(30px); }
// //         to { opacity: 1; transform: translateY(0); }
// //       }
// //       .footer-container {
// //         display: flex;
// //         flex-wrap: wrap;
// //         justify-content: space-between;
// //         max-width: 1200px;
// //         margin: 0 auto;
// //         padding: 0 20px;
// //       }
// //       .footer-logo {
// //         flex: 1 1 300px;
// //         margin-bottom: 30px;
// //       }
// //       .footer-logo h2 {
// //         display: flex;
// //         align-items: center;
// //         gap: 10px;
// //         font-size: 24px;
// //         font-weight: bold;
// //       }
// //       .footer-logo p {
// //         font-size: 16px;
// //         color: black;
// //         margin-top: 13px;
// //       }
// //       .social {
// //         display: flex;
// //         gap: 15px;
// //         margin-top: 15px;
// //       }
// //       .social a {
// //         font-size: 18px;
// //         background: white;
// //         width: 40px;
// //         height: 40px;
// //         display: flex;
// //         justify-content: center;
// //         align-items: center;
// //         border-radius: 50%;
// //         box-shadow: 0 4px 8px rgba(0,0,0,0.1);
// //         color: #333;
// //         transition: transform 0.3s, background 0.3s;
// //       }
// //           social: {
// //     display: "flex",
// //     alignItems: "center",
// //     gap: "20px",
// //     backgroundColor: "white",
// //     fontSize: "25px",
// //     marginLeft: "20px",
// //   },
// //   socialLink: {
// //     textDecoration: "none",
// //     color: "black",
// //     fontSize: "20px",
// //     transition: "color 0.3s",
// //   },
// //       .social a:hover {
// //         transform: scale(1.1);
// //         background: tomato;
// //         color: white;
// //       }
// //       .footer-section {
// //         flex: 1 1 150px;
// //         margin-bottom: 20px;
// //         margin-top: 20px;
// //       }
// //       .footer-section h3 {
// //         font-size: 20px;
// //         font-weight: bold;
// //         margin-bottom: 15px;
// //       }
// //       .footer-section a {
// //         display: block;
// //         font-size: 16px;
// //         color: black;
// //         text-decoration: none;
// //         margin-bottom: 8px;
// //         transition: 0.3s;
// //       }
// //       .footer-section a:hover {
// //         color: tomato;
// //       }
// //       .footer-bottom {
// //         border-top: 1px solid #eaeaea;
// //         text-align: center;
// //         padding: 20px;
// //         font-size: 14px;
// //         color: #777;
// //         margin-top: 30px;
// //       }
// //       .footer-bottom a {
// //         color: #333;
// //         margin-left: 15px;
// //         text-decoration: none;
// //       }
// //       .footer-bottom a:hover {
// //         color: tomato;
// //       }

// //       @media (max-width: 768px) {
// //         .footer-container {
// //           flex-direction: column;
// //           align-items: flex-start;
// //         }
// //         .footer-section {
// //           width: 100%;
// //         }
// //       }
// //     `;
// //     document.head.appendChild(style);
// //     return () => document.head.removeChild(style);
// //   }, []);

// //   return (
// //     <footer className="footer">
// //       <div className="footer-container">
// //         <div className="footer-logo">
// //           <h2>
// //             <img
// //               src="/images/jk .png"
// //               alt="Logo"
// //               style={{ width: "80px", height: "80px" }}
// //             />
// //             MOM's Kitchen.
// //           </h2>
// //           <p>Open an account in minutes, get full financial</p>
// //           <p>control for much longer.</p>
// //           <div className="social">
// //             <a href="#"><FaFacebook /></a>
// //             <a href="#"><FaTwitter /></a>
// //             <a href="#"><FaInstagram /></a>
// //           </div>
// //         </div>

// //         <div className="footer-section">
// //           <h3>Company</h3>
// //           <a href="#">About</a>
// //           <a href="#">Careers</a>
// //           <a href="#">Mobile</a>
// //           <a href="#">Blog</a>
// //           <a href="#">How we work?</a>
// //         </div>

// //         <div className="footer-section">
// //           <h3>Information</h3>
// //           <a href="#">Help/FAQ</a>
// //           <a href="#">Press</a>
// //           <a href="#">Affiliates</a>
// //           <a href="#">Partners</a>
// //         </div>

// //         <div className="footer-section">
// //           <h3>More</h3>
// //           <a href="/">Home</a>
// //           <a href="/about">About Us</a>
// //           <a href="/recipe">Recipe</a>
// //         </div>
// //       </div>

// //       <div className="footer-bottom">
// //         ©2025 - Mom's kitchen.
// //         <a href="#">Privacy policy</a>
// //         <a href="#">Terms & conditions</a>
// //       </div>
// //     </footer>
// //   );
// // };

// // export default Footer;




// import React from 'react';
// import bgImage from './CHIKEN.jpg';  // ✅ Backg.round image
// import logo from './hfclogo.jpg';          // ✅ Logo image

// const Footer = () => {
//   const styles = {
//     footerWrapper: {
//       backgroundImage: `url(${bgImage})`,
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       position: 'relative',
//       color: '#fff',
//       padding: '60px 20px 0',
//       fontFamily: 'Arial, sans-serif',
//     },
//     overlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'rgba(0, 0, 0, 0.7)',
//       zIndex: 1,
//     },
//     content: {
//       position: 'relative',
//       zIndex: 2,
//       maxWidth: '1200px',
//       margin: '0 auto',
//       textAlign: 'center',
//     },
//     logo: {
//       width: '120px',
//       height: 'auto',
//       marginBottom: '10px',
//     },
//     nav: {
//       display: 'flex',
//       justifyContent: 'center',
//       flexWrap: 'wrap',
//       gap: '20px',
//       marginBottom: '30px',
//     },
//     navLink: {
//       color: '#ccc',
//       fontSize: '15px',
//       textDecoration: 'none',
//     },
//     icons: {
//       display: 'flex',
//       justifyContent: 'center',
//       gap: '15px',
//       marginBottom: '30px',
//       flexWrap: 'wrap',
//     },
//     iconCircle: {
//       width: '40px',
//       height: '40px',
//       borderRadius: '50%',
//       backgroundColor: '#333',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '18px',
//       color: '#fff',
//       cursor: 'pointer',
//     },
//     contactTitle: {
//       fontSize: '20px',
//       fontWeight: 'bold',
//       margin: '10px 0',
//     },
//     separator: {
//       width: '30px',
//       height: '2px',
//       backgroundColor: '#fff',
//       margin: '10px auto',
//     },
//     address: {
//       color: '#ccc',
//       fontSize: '14px',
//       marginBottom: '20px',
//     },
//     contactDetails: {
//       fontSize: '14px',
//       lineHeight: '1.8',
//       color: '#ccc',
//     },
//     highlight: {
//       color: '#ff9900',
//     },
//     bottomBar: {
//       backgroundColor: 'rgba(0, 0, 0, 0.9)',
//       padding: '15px 10px',
//       fontSize: '13px',
//       color: '#aaa',
//       marginTop: '40px',
//     },
//   };

//   const icons = ['f', 'g+', 't', 'i', 'y', 'in'];

//   return (
//     <footer style={styles.footerWrapper}>
//       <div style={styles.overlay}></div>
//       <div style={styles.content}>
//         <img src={logo} alt="Logo" style={styles.logo} />
//         <nav style={styles.nav}>
//           <a href="#" style={styles.navLink}>Home</a>
//           <a href="#" style={styles.navLink}>About Us</a>
//           <a href="#" style={styles.navLink}>Services</a>
//           <a href="#" style={styles.navLink}>Blog</a>
//           <a href="#" style={styles.navLink}>Contact Us</a>
//         </nav>

//         <div style={styles.icons}>
//           {icons.map((icon, idx) => (
//             <div key={idx} style={styles.iconCircle}>{icon}</div>
//           ))}
//         </div>

//         <div style={styles.contactTitle}>CONTACT US</div>
//         <div style={styles.separator}></div>
//         <div style={styles.address}>
//           Street 238,52 tempor Donec ultricies mattis nulla, suscipit risus tristique ut.
//         </div>
//         <div style={styles.contactDetails}>
//           <div><strong>Phone:</strong> 1.800.555.6789</div>
//           <div>
//             <strong>E-mail:</strong>{' '}
//             <span style={styles.highlight}>support@sitename.com</span>
//           </div>
//           <div>
//             <strong>Website:</strong>{' '}
//             <span style={styles.highlight}>sktthemes.net</span>
//           </div>
//         </div>
//       </div>

//       <div style={styles.bottomBar}>
//         © Copyright 2018 Cafe. All Rights Reserved. Designed by SKT Themes
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// // import React, { useEffect } from "react";
// // import {
// //   FaFacebook,
// //   FaTwitter,
// //   FaInstagram
// // } from "react-icons/fa";

// // const Footer = () => {
// //   useEffect(() => {
// //     const style = document.createElement("style");
// //     style.innerHTML = `
// //       .footer {
// //         background: #e2ca99;
// //         padding: 60px 0 0;
// //         font-family: 'Arial', sans-serif;
// //         color: #333;
// //         width: 100%;
// //         animation: fadeIn 1s ease-in;
// //       }
// //       @keyframes fadeIn {
// //         from { opacity: 0; transform: translateY(30px); }
// //         to { opacity: 1; transform: translateY(0); }
// //       }
// //       .footer-container {
// //         display: flex;
// //         flex-wrap: wrap;
// //         justify-content: space-between;
// //         max-width: 1200px;
// //         margin: 0 auto;
// //         padding: 0 20px;
// //       }
// //       .footer-logo {
// //         flex: 1 1 300px;
// //         margin-bottom: 30px;
// //       }
// //       .footer-logo h2 {
// //         display: flex;
// //         align-items: center;
// //         gap: 10px;
// //         font-size: 24px;
// //         font-weight: bold;
// //       }
// //       .footer-logo p {
// //         font-size: 16px;
// //         color: black;
// //         margin-top: 13px;
// //       }
// //       .social {
// //         display: flex;
// //         gap: 15px;
// //         margin-top: 15px;
// //       }
// //       .social a {
// //         font-size: 18px;
// //         background: white;
// //         width: 40px;
// //         height: 40px;
// //         display: flex;
// //         justify-content: center;
// //         align-items: center;
// //         border-radius: 50%;
// //         box-shadow: 0 4px 8px rgba(0,0,0,0.1);
// //         color: #333;
// //         transition: transform 0.3s, background 0.3s;
// //       }
// //           social: {
// //     display: "flex",
// //     alignItems: "center",
// //     gap: "20px",
// //     backgroundColor: "white",
// //     fontSize: "25px",
// //     marginLeft: "20px",
// //   },
// //   socialLink: {
// //     textDecoration: "none",
// //     color: "black",
// //     fontSize: "20px",
// //     transition: "color 0.3s",
// //   },
// //       .social a:hover {
// //         transform: scale(1.1);
// //         background: tomato;
// //         color: white;
// //       }
// //       .footer-section {
// //         flex: 1 1 150px;
// //         margin-bottom: 20px;
// //         margin-top: 20px;
// //       }
// //       .footer-section h3 {
// //         font-size: 20px;
// //         font-weight: bold;
// //         margin-bottom: 15px;
// //       }
// //       .footer-section a {
// //         display: block;
// //         font-size: 16px;
// //         color: black;
// //         text-decoration: none;
// //         margin-bottom: 8px;
// //         transition: 0.3s;
// //       }
// //       .footer-section a:hover {
// //         color: tomato;
// //       }
// //       .footer-bottom {
// //         border-top: 1px solid #eaeaea;
// //         text-align: center;
// //         padding: 20px;
// //         font-size: 14px;
// //         color: #777;
// //         margin-top: 30px;
// //       }
// //       .footer-bottom a {
// //         color: #333;
// //         margin-left: 15px;
// //         text-decoration: none;
// //       }
// //       .footer-bottom a:hover {
// //         color: tomato;
// //       }

// //       @media (max-width: 768px) {
// //         .footer-container {
// //           flex-direction: column;
// //           align-items: flex-start;
// //         }
// //         .footer-section {
// //           width: 100%;
// //         }
// //       }
// //     `;
// //     document.head.appendChild(style);
// //     return () => document.head.removeChild(style);
// //   }, []);

// //   return (
// //     <footer className="footer">
// //       <div className="footer-container">
// //         <div className="footer-logo">
// //           <h2>
// //             <img
// //               src="/images/jk .png"
// //               alt="Logo"
// //               style={{ width: "80px", height: "80px" }}
// //             />
// //             MOM's Kitchen.
// //           </h2>
// //           <p>Open an account in minutes, get full financial</p>
// //           <p>control for much longer.</p>
// //           <div className="social">
// //             <a href="#"><FaFacebook /></a>
// //             <a href="#"><FaTwitter /></a>
// //             <a href="#"><FaInstagram /></a>
// //           </div>
// //         </div>

// //         <div className="footer-section">
// //           <h3>Company</h3>
// //           <a href="#">About</a>
// //           <a href="#">Careers</a>
// //           <a href="#">Mobile</a>
// //           <a href="#">Blog</a>
// //           <a href="#">How we work?</a>
// //         </div>

// //         <div className="footer-section">
// //           <h3>Information</h3>
// //           <a href="#">Help/FAQ</a>
// //           <a href="#">Press</a>
// //           <a href="#">Affiliates</a>
// //           <a href="#">Partners</a>
// //         </div>

// //         <div className="footer-section">
// //           <h3>More</h3>
// //           <a href="/">Home</a>
// //           <a href="/about">About Us</a>
// //           <a href="/recipe">Recipe</a>
// //         </div>
// //       </div>

// //       <div className="footer-bottom">
// //         ©2025 - Mom's kitchen.
// //         <a href="#">Privacy policy</a>
// //         <a href="#">Terms & conditions</a>
// //       </div>
// //     </footer>
// //   );
// // };

// // export default Footer;

// import React from 'react';
// import bgImage from './CHIKEN.jpg';  // ✅ Backg.round image
// import logo from './hfclogo.jpg';          // ✅ Logo image

// const Footer = () => {
//   const styles = {
//     footerWrapper: {
//       backgroundImage: `url(${bgImage})`,
//       backgroundSize: 'cover',
//       backgroundPosition: 'center',
//       position: 'relative',
//       color: '#fff',
//       padding: '60px 20px 0',
//       fontFamily: 'Arial, sans-serif',
//     },
//     overlay: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: 'rgba(0, 0, 0, 0.7)',
//       zIndex: 1,
//     },
//     content: {
//       position: 'relative',
//       zIndex: 2,
//       maxWidth: '1200px',
//       margin: '0 auto',
//       textAlign: 'center',
//     },
//     logo: {
//       width: '120px',
//       height: 'auto',
//       marginBottom: '10px',
//     },
//     nav: {
//       display: 'flex',
//       justifyContent: 'center',
//       flexWrap: 'wrap',
//       gap: '20px',
//       marginBottom: '30px',
//     },
//     navLink: {
//       color: '#ccc',
//       fontSize: '15px',
//       textDecoration: 'none',
//     },
//     icons: {
//       display: 'flex',
//       justifyContent: 'center',
//       gap: '15px',
//       marginBottom: '30px',
//       flexWrap: 'wrap',
//     },
//     iconCircle: {
//       width: '40px',
//       height: '40px',
//       borderRadius: '50%',
//       backgroundColor: '#333',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       fontSize: '18px',
//       color: '#fff',
//       cursor: 'pointer',
//     },
//     contactTitle: {
//       fontSize: '20px',
//       fontWeight: 'bold',
//       margin: '10px 0',
//     },
//     separator: {
//       width: '30px',
//       height: '2px',
//       backgroundColor: '#fff',
//       margin: '10px auto',
//     },
//     address: {
//       color: '#ccc',
//       fontSize: '14px',
//       marginBottom: '20px',
//     },
//     contactDetails: {
//       fontSize: '14px',
//       lineHeight: '1.8',
//       color: '#ccc',
//     },
//     highlight: {
//       color: '#ff9900',
//     },
//     bottomBar: {
//       backgroundColor: 'rgba(0, 0, 0, 0.9)',
//       padding: '15px 10px',
//       fontSize: '13px',
//       color: '#aaa',
//       marginTop: '40px',
//     },
//   };

//   const icons = ['f', 'g+', 't', 'i', 'y', 'in'];

//   return (
//     <footer style={styles.footerWrapper}>
//       <div style={styles.overlay}></div>
//       <div style={styles.content}>
//         <img src={logo} alt="Logo" style={styles.logo} />
//         <nav style={styles.nav}>
//           <a href="#" style={styles.navLink}>Home</a>
//           <a href="#" style={styles.navLink}>About Us</a>
//           <a href="#" style={styles.navLink}>Services</a>
//           <a href="#" style={styles.navLink}>Blog</a>
//           <a href="#" style={styles.navLink}>Contact Us</a>
//         </nav>

//         <div style={styles.icons}>
//           {icons.map((icon, idx) => (
//             <div key={idx} style={styles.iconCircle}>{icon}</div>
//           ))}
//         </div>

//         <div style={styles.contactTitle}>CONTACT US</div>
//         <div style={styles.separator}></div>
//         <div style={styles.address}>
//           Street 238,52 tempor Donec ultricies mattis nulla, suscipit risus tristique ut.
//         </div>
//         <div style={styles.contactDetails}>
//           <div><strong>Phone:</strong> 1.800.555.6789</div>
//           <div>
//             <strong>E-mail:</strong>{' '}
//             <span style={styles.highlight}>support@sitename.com</span>
//           </div>
//           <div>
//             <strong>Website:</strong>{' '}
//             <span style={styles.highlight}>sktthemes.net</span>
//           </div>
//         </div>
//       </div>

//       <div style={styles.bottomBar}>
//         © Copyright 2018 Cafe. All Rights Reserved. Designed by SKT Themes C:\Users\sudheer.g\Desktop\HFC\my-react-app\src\Images\seafood\arklogo.png
//       </div>
//     </footer>
//   );
// };

// export default Footer;

import React from "react";
import bgImage from "../Images/footer2.jpg";
import logo from "../Images/seafood/logo.png";

const Footer = () => {
  const linkStyle = {
    display: "block",
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    transition: "all 0.3s ease",
    position: "relative",
  };

  const textStyle = {
    fontSize: "15px",
    color: "#ddd",
    lineHeight: "1.6",
    margin: 0,
  };

  return (
    <footer
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        color: "#fff",
        padding: "30px 20px 0",   // REDUCED HEIGHT
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          //  background: "linear-gradient(45deg, #2a8686ff, #065757ff)",
          background: "linear-gradient(45deg,rgb(19, 162, 195),rgb(36, 97, 110))",
          zIndex: 1,
        }}
      ></div>

      {/* Content */}
      <div
        className="footer-container"
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          maxWidth: "1300px",
          margin: "0 auto",
          paddingBottom: "20px",   // REDUCED HEIGHT
        }}
      >
        {/* Left */}
        <div style={{ flex: "1 1 300px", marginBottom: "20px", paddingRight: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
            <img
              src={logo}
              alt="Logo"
              style={{
                width: "70px",         // Slightly smaller
                marginRight: "15px",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}
            />
            <div>
              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  margin: "0 0 5px 0",
                  background: "linear-gradient(45deg, #ff9900, #ffcc66)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                ARK & ASR SEA FOODS
              </h2>
              <p style={{ fontSize: "13px", color: "#ccc", margin: 0 }}>Since 2006</p>
            </div>
          </div>

          <p style={{ fontSize: "14px", color: "#ddd", lineHeight: "1.6", marginBottom: "15px" }}>
            Supplying Premium Quality Seafood. <br />
            Wholesale | Retail | Bulk Orders | Online Delivery
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "10px", color: "black" }}>
            {[
              { icon: "bi-facebook", link: "https://www.facebook.com/profile.php?id=61583358616792", color: "#3b5998" },
              { icon: "bi-instagram", link: "https://www.instagram.com/nexseaonwheels/", color: "#e4405f" },
              { icon: "bi-youtube", link: "https://youtube.com/@ark_asrseafoods?si=Jul8nmpUfS5_5UBc", color: "#cd201f" },
              // { icon: "bi-twitter", link: "https://twitter.com", color: "#1da1f2" },
              { icon: "bi-whatsapp", link: "https://wa.me/9989825768", color: "#25d366" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  backgroundColor: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector("i").style.color = item.color; // icon color
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector("i").style.color = "black"; // back to black
                }}
              >
                <i className={`bi ${item.icon}`} style={{ color: "black", fontSize: "18px" }}></i>
              </a>
            ))}
          </div>

        </div>

        {/* Quick Links */}
        <div style={{ flex: "1 1 200px", marginBottom: "20px", padding: "0 20px" }}>
          <h3 style={{ fontSize: "18px", marginBottom: "12px", color: "#ff9900" }}>
            Quick Links
          </h3>

          {[
            { name: "Home", path: "/" },
            { name: "Who We Are", path: "about" },
            { name: "Our Products", path: "menu" },
            { name: "Contact Us", path: "contact" },
          ].map((link, i) => (
            <a
              key={i}
              href={link.path}
              style={{
                ...linkStyle,
                padding: "6px 0",
              }}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Address */}
        <div style={{ flex: "1 1 250px", marginBottom: "20px", padding: "0 20px" }}>
          <h3 style={{ fontSize: "18px", marginBottom: "12px", color: "#ff9900" }}>
            Our Locations
          </h3>

          <p style={{ ...textStyle, fontWeight: "bold", color: "#ffcc66" }}>Branch Office:</p>
          <p style={textStyle}>Kukatpally, KPHB Colony,<br />Hyderabad - 500072</p>

          <br />

          <p style={{ ...textStyle, fontWeight: "bold", color: "#ffcc66" }}>Head Office:</p>
          <p style={textStyle}>
            D.No: 10-81, Giripuram, Tallapalem Panchayati Machilipatnam  Mandal,<br />
            Krishna District - 521001
          </p>
        </div>

        {/* Contact */}
        <div style={{ flex: "1 1 300px", marginBottom: "20px", paddingLeft: "20px" }}>
          <h3 style={{ fontSize: "18px", marginBottom: "12px", color: "#ff9900" }}>
            Contact Us
          </h3>

          <p style={{ ...textStyle, fontWeight: "bold", color: "#ffcc66" }}>
            Hyderabad Contacts:
          </p>
          <p style={textStyle}>📞 63031 82629</p>
          <p style={textStyle}>📞 97011 55444</p>
          <p style={textStyle}>📞 96031 03943</p>
          <p style={textStyle}>📞 63050 37220</p>


          <br />

          <p style={{ ...textStyle, fontWeight: "bold", color: "#ffcc66" }}>Proprietors:</p>
          <p style={textStyle}>Bommidi Satyanarayana 📞 91827 14798</p>
          <p style={textStyle}>Bommidi Rithvik 📞 99898 25768, 93477 25768</p>

          <br />

          <p style={textStyle}>
            {/* <strong>Phone:</strong> 9182714798, 9989825768 */}
          </p>
          <p style={textStyle}>
            <strong>Email:</strong> arkasrseafoods@gmail.com
          </p>
          <p style={textStyle}>
            <strong>Website:</strong> www.arkandasrseafoods.com
          </p>
        </div>
      </div>

      {/* Bottom Small Bar */}
      {/* <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "rgba(0,0,0,0.95)",
          textAlign: "center",
          color: "#aaa",
          padding: "10px 10px",   // LOWER HEIGHT
          fontSize: "13px",
        }}
      >
        © 2025 ARK & ASR SEA FOODS. All Rights Reserved.
      </div> */}
    </footer>
  );
};

export default Footer;
