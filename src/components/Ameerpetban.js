// import React, { useState, useEffect } from "react";
// import Ameerpetmore from "./Ameerpetmore";
// import banner1 from "../Images/sliden3.webp";
// import banner2 from "../Images/slidek3.jpg";
// import banner3 from "../Images/slidea3.jpg";

// const images = [banner1, banner2, banner3];

// const BannerCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [textVisible, setTextVisible] = useState(false);
//   const [showOpenContent, setShowOpenContent] = useState(false);
//   const [showMoreContent, setShowMoreContent] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setTextVisible(true), 500);
//     return () => clearTimeout(timer);
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .social-icon-link img {
//         transition: transform 0.3s ease, box-shadow 0.3s ease;
//       }
//       .social-icon-link img:hover {
//         transform: translateY(-8px) scale(1.1);
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleOpenToggle = () => {
//     setShowOpenContent(!showOpenContent);
//   };

//   const handleShowMoreToggle = () => {
//     setShowMoreContent(!showMoreContent);
//   };

//   return (
//     <>
//       <div style={styles.outerContainer}>
//         <div style={styles.container}>
//           <div style={styles.sliderWrapper}>
//             <div style={styles.overlay}></div>

//             <div
//               style={{
//                 ...styles.slider,
//                 transform: `translateX(-${currentIndex * 100}%)`,
//               }}
//             >
//               {images.map((img, index) => (
//                 <img key={index} src={img} alt="banner" style={styles.image} />
//               ))}
//             </div>

//             <div
//               style={{
//                 ...styles.flexBox,
//                 flexDirection: window.innerWidth <= 768 ? "column" : "row",
//               }}
//             >
//               <div
//                 style={{
//                   ...styles.textOverlay,
//                   transform: textVisible ? "translateY(0)" : "translateY(-10%)",
//                   opacity: textVisible ? 1 : 0,
//                   transition: "all 0.8s ease-in-out",
//                 }}
//               >
//                 <h1 style={styles.title}>Hunger Fried Chicken</h1>
//                 <p style={styles.subtitle}>Since 2003</p>
//                 <p style={styles.description}>
//                   We bring to life the authentic flavors of tradition, passed down through generations with love, care, and culinary expertise.
//                 </p>
//               </div>
//             </div>

//             {/* Social Icons */}
//             <div style={styles.socialIcons}>
//               <a
//                 href="https://wa.me/xxxxxxxxxx"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="social-icon-link"
//                 style={styles.iconLink}
//               >
//                 <img
//                   src="/images/Removal-64.png"
//                   alt="WhatsApp"
//                   style={styles.iconImage}
//                 />
//               </a>
//               <a
//                 href="https://www.youtube.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="social-icon-link"
//                 style={styles.iconLink}
//               >
//                 <img
//                   src="/images/Removal-405.png"
//                   alt="YouTube"
//                   style={styles.iconImage}
//                 />
//               </a>
//               <a
//                 href="https://www.instagram.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="social-icon-link"
//                 style={styles.iconLink}
//               >
//                 <img
//                   src="/images/insta.webp"
//                   alt="Instagram"
//                   style={styles.iconImage}
//                 />
//               </a>
//               <a
//                 href="https://www.facebook.com"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="social-icon-link"
//                 style={styles.iconLink}
//               >
//                 <img
//                   src="/images/facebook (2).png"
//                   alt="Facebook"
//                   style={styles.iconImage}
//                 />
//               </a>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div style={styles.buttonContainer}>
//             <button style={styles.button} onClick={handleOpenToggle}>
//               {showOpenContent ? "Close" : "Open"}
//             </button>
//             <button style={styles.button} onClick={handleShowMoreToggle}>
//               {showMoreContent ? "Show Less" : "Show More"}
//             </button>
//           </div>

//           {/* Open Content */}
//           {showOpenContent && (
//             <div style={styles.contentSection}>
//               <h2>Open Section Content</h2>
//               <p>Content for Open section goes here.</p>
//             </div>
//           )}
//         </div>
//       </div>

     
//       {showMoreContent && (
//         <div style={styles.fullWidthWhite}>
//           <div style={styles.innerContent}>
//             <Ameerpetmore/>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// const styles = {
//   outerContainer: {
//     position: "relative",
//     width: "100%",
//     minHeight: "80vh",
//     overflow: "hidden",
//     marginTop: "75px",
//   },
//   container: {
//     width: "100%",
//   },
//   sliderWrapper: {
//     position: "relative",
//     width: "100%",
//     overflow: "hidden",
//     // boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
//   },
//   overlay: {
//     position: "absolute",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100%",
//     backgroundColor: "rgba(0, 0, 0, 0.4)",
//     zIndex: 2,
//   },
//   slider: {
//     display: "flex",
//     transition: "transform 0.8s ease-in-out",
//   },
//   image: {
//     flexShrink: 0,
//     width: "100%",
//     height: "500px",
//     objectFit: "cover",
//   },
//   flexBox: {
//     position: "absolute",
//     top: "50%",
//     left: "40px",
//     right: "40px",
//     transform: "translateY(-50%)",
//     zIndex: 5,
//     display: "flex",
//     gap: "20px",
//     flexWrap: "wrap",
//     alignItems: "center",
//     justifyContent: "space-between",
//   },
//   textOverlay: {
//     flex: 1,
//     minWidth: "280px",
//     color: "#fff",
//     textAlign: "left",
//     maxWidth: "600px",
//   },
//   title: {
//     fontSize: "22px",
//     fontWeight: "bold",
//     margin: 0,
//     letterSpacing: "1px",
//     // textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
//   },
//   subtitle: {
//     fontSize: "18px",
//     marginTop: "5px",
//     fontWeight: 300,
//     // textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
//   },
//   description: {
//     fontSize: "18px",
//     marginTop: "10px",
//     fontWeight: 400,
//     lineHeight: "1.5",
//     // textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
//   },
//   socialIcons: {
//     position: "absolute",
//     bottom: "20px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     display: "flex",
//     gap: "20px",
//     flexWrap: "wrap",
//     zIndex: 5,
//   },
//   iconLink: {
//     display: "inline-block",
//   },
//   iconImage: {
//     width: "50px",
//     height: "50px",
//     objectFit: "contain",
//     display: "block",
//     backgroundColor: "#fff",
//     borderRadius: "8px",
//     padding: "5px",
//     // boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
//   },
//   buttonContainer: {
//     marginTop: "30px",
//     display: "flex",
//     justifyContent: "center",
//     gap: "20px",
//   },
//   button: {
//     padding: "10px 20px",
//     backgroundColor: "#eb3d00",
//     color: "#fff",
//     border: "none",
//     borderRadius: "4px",
//     fontSize: "16px",
//     cursor: "pointer",
//     transition: "background-color 0.3s ease",
//   },
//   contentSection: {
//     margin: "30px auto",
//     maxWidth: "800px",
//     padding: "20px",
//     backgroundColor: "#f9f9f9",
//     color: "#333",
//     borderRadius: "6px",
//     // boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
//   },
//   fullWidthWhite: {
//     width: "100%",
//     backgroundColor: "#ffffff",
//     padding: "30px 20px",
//     boxSizing: "border-box",
//   },
//   innerContent: {
//     maxWidth: "1200px",
//     margin: "0 auto",
//   },
// };

// export default BannerCarousel;



import React, { useEffect, useState } from "react";
import banner1 from "../Images/Fried_Chicken.png";

const Ameerpetbanner = () => {
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .social-icon-link img {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }
      .social-icon-link img:hover {
        transform: translateY(-8px) scale(1.1);
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",  
    width: "100%",                
maxWidth: "1200px", 
        height: "530px",
        backgroundImage: `url(${banner1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        marginTop: "20px",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          zIndex: 2,
        }}
      ></div>

      {/* Text Content */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "40px",
          transform: "translateY(-50%)",
          color: "#fff",
          maxWidth: "600px",
          zIndex: 3,
          opacity: textVisible ? 1 : 0,
          transition: "opacity 0.8s ease, transform 0.8s ease",
          transform: textVisible ? "translateY(-50%)" : "translateY(-60%)",
        }}
      >
        <h1 style={{ fontSize: "28px", fontWeight: "bold", margin: 0 }}>
          Hunger Fried Chicken
        </h1>
        <p style={{ fontSize: "20px", margin: "5px 0" }}>Since 2003</p>
        <p style={{ fontSize: "18px", lineHeight: 1.5 }}>
          We bring to life the authentic flavors of tradition, passed down through generations with love, care, and culinary expertise.
        </p>
      </div>

      {/* Social Icons */}
      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "20px",
          zIndex: 4,
        }}
      >
        <a
          href="https://wa.me/xxxxxxxxxx"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
        >
          <img
            src="/images/Removal-64.png"
            alt="WhatsApp"
            style={iconImageStyle}
          />
        </a>
        <a
          href="https://www.youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
        >
          <img
            src="/images/Removal-405.png"
            alt="YouTube"
            style={iconImageStyle}
          />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
        >
          <img
            src="/images/insta.webp"
            alt="Instagram"
            style={iconImageStyle}
          />
        </a>
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="social-icon-link"
        >
          <img
            src="/images/facebook (2).png"
            alt="Facebook"
            style={iconImageStyle}
          />
        </a>
      </div>
    </div>
  );
};

const iconImageStyle = {
  width: "50px",
  height: "50px",
  objectFit: "contain",
  display: "block",
  backgroundColor: "#fff",
  borderRadius: "8px",
  padding: "5px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
};

export default Ameerpetbanner;
