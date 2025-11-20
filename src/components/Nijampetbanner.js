





// import React, { useEffect, useState } from "react";
// import banner1 from "../Images/nizampetbannerimg.jpg";

// const BannerHero = () => {
//   const [textVisible, setTextVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setTextVisible(true), 500);
//     return () => clearTimeout(timer);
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

//   return (
//     <div
//       style={{
//         position: "relative",
//         width: "100%",
//         height: "530px",
//         backgroundImage: `url(${banner1})`,
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         marginTop: "20px",
//       }}
//     >
//       {/* Overlay */}
//       <div
//         style={{
//           position: "absolute",
//           top: 0,
//           left: 0,
//           width: "100%",
//           height: "100%",
//           backgroundColor: "rgba(0, 0, 0, 0.4)",
//           zIndex: 2,
//         }}
//       ></div>

//       {/* Text Content */}
//       <div
//         style={{
//           position: "absolute",
//           top: "50%",
//           left: "40px",
//           transform: "translateY(-50%)",
//           color: "#fff",
//           maxWidth: "600px",
//           zIndex: 3,
//           opacity: textVisible ? 1 : 0,
//           transition: "opacity 0.8s ease, transform 0.8s ease",
//           transform: textVisible ? "translateY(-50%)" : "translateY(-60%)",
//         }}
//       >
//         <h1 style={{ fontSize: "28px", fontWeight: "bold", margin: 0 }}>
//           Hunger Fried Chicken
//         </h1>
//         <p style={{ fontSize: "20px", margin: "5px 0" }}>Since 2003</p>
//         <p style={{ fontSize: "18px", lineHeight: 1.5 }}>
//           We bring to life the authentic flavors of tradition, passed down through generations with love, care, and culinary expertise.
//         </p>
//       </div>

//       {/* Social Icons */}
//       <div
//         style={{
//           position: "absolute",
//           bottom: "20px",
//           left: "50%",
//           transform: "translateX(-50%)",
//           display: "flex",
//           gap: "20px",
//           zIndex: 4,
//         }}
//       >
//         <a
//           href="https://wa.me/xxxxxxxxxx"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="social-icon-link"
//         >
//           <img
//             src="/images/Removal-64.png"
//             alt="WhatsApp"
//             style={iconImageStyle}
//           />
//         </a>
//         <a
//           href="https://www.youtube.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="social-icon-link"
//         >
//           <img
//             src="/images/Removal-405.png"
//             alt="YouTube"
//             style={iconImageStyle}
//           />
//         </a>
//         <a
//           href="https://www.instagram.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="social-icon-link"
//         >
//           <img
//             src="/images/insta.webp"
//             alt="Instagram"
//             style={iconImageStyle}
//           />
//         </a>
//         <a
//           href="https://www.facebook.com"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="social-icon-link"
//         >
//           <img
//             src="/images/facebook (2).png"
//             alt="Facebook"
//             style={iconImageStyle}
//           />
//         </a>
//       </div>
//     </div>
//   );
// };

// const iconImageStyle = {
//   width: "50px",
//   height: "50px",
//   objectFit: "contain",
//   display: "block",
//   backgroundColor: "#fff",
//   borderRadius: "8px",
//   padding: "5px",
//   boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
// };

// export default BannerHero;


import React, { useEffect, useState } from "react";
import banner1 from "../Images/nizampetbannerimg.jpg";

const BannerHero = () => {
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

      @media (max-width: 768px) {
        .banner-text {
          left: 20px !important;
          max-width: 90% !important;
        }
        .banner-text h1 {
          font-size: 24px !important;
        }
        .banner-text p {
          font-size: 16px !important;
        }
      }

      @media (max-width: 480px) {
        .banner-text h1 {
          font-size: 20px !important;
        }
        .banner-text p {
          font-size: 14px !important;
        }
      }

      @media (max-width: 360px) {
        .banner-text h1 {
          font-size: 18px !important;
        }
        .banner-text p {
          font-size: 13px !important;
        }
        .social-icon-link img {
          width: 40px !important;
          height: 40px !important;
        }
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
        width: "100%",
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
        className="banner-text"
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

export default BannerHero;
