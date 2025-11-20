// import React, { useState } from "react";
// import chefImage from "../banner-image.png";
// import recipeImage from "../pizaa.png";
// import Contactform from "./Contactform"; // Import your contact form

// const HomeBanner = () => {
  
//   const [showForm, setShowForm] = useState(false);

//   const toggleForm = () => {
//     setShowForm(!showForm);
//   };

//   return (
//     <div style={styles.container}>
//       {/* LEFT */}
//       <div style={styles.left}>
//         <h1 style={styles.heading}>Cook anything<br />with the experts</h1>
//         <p style={styles.subtext}>
//           Spend a rewarding forty five minutes with our chefs to learn simple
//           Spend a rewarding forty five minutes with our chefs to learn simple
//         </p>
//         <div style={styles.buttons}>
//           <button style={styles.primaryButton}>Lets cook</button>
//           <button style={styles.outlineButton} onClick={toggleForm}>
//             Explore now
//           </button>
//         </div>
//       </div>

//       {/* RIGHT */}
//       <div style={styles.right}>
//         <div style={styles.circle}></div>
//         <img src={chefImage} alt="Chef" style={styles.heroImage} />
//         <div style={styles.floatCard}>
//           <img src={recipeImage} alt="recipe" style={styles.recipeIcon} />
//           <div>
//             <strong>More than 500+ recipes.</strong>
//           </div>
//         </div>
//       </div>

//       {/* POPUP FORM */}
//       {showForm && (
//         <div style={styles.popupForm}>
//           <Contactform onClose={() => setShowForm(false)} />
//         </div>
//       )}
//     </div>
//   );
// };

// const styles = {
//   container: {
//     position: "relative",
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: "40px 60px",
//     height: "600px",
//     backgroundColor: "#f9f9f9",
//   },
//   left: {
//     flex: "1 1 45%",
//     minWidth: "300px",
//     paddingtop:"40px",
//   },
//   heading: {
//     fontSize: "48px",
//     fontWeight: "bold",
//     color: "#000",
//     marginBottom: "20px",
//     marginTop:"42px",
//   },
//   subtext: {
//     fontSize: "18px",
//     color: "black",
//     marginBottom: "30px",
//     maxWidth: "500px",
//   },
//   buttons: {
//     display: "flex",
//     gap: "20px",
//   },
//   primaryButton: {
//     backgroundColor: "#e25c47",
//     color: "#fff",
//     border: "none",
//     padding: "12px 30px",
//     fontSize: "16px",
//     borderRadius: "40px",
//     cursor: "pointer",
//   },
//   outlineButton: {
//     backgroundColor: "#fff",
//     color: "#e25c47",
//     border: "2px solid #e25c47",
//     padding: "12px 30px",
//     fontSize: "16px",
//     borderRadius: "40px",
//     cursor: "pointer",
//   },
//   right: {
//     flex: "1 1 45%",
//     minWidth: "300px",
//     position: "relative",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   circle: {
//     backgroundColor: "#e25c47",
//     width: "250px",
//     height: "250px",
//     borderRadius: "50%",
//     marginTop: "101px",
//     position: "absolute",
//     zIndex: 0,
//   },
//   heroImage: {
//     width: "100%",
//     maxWidth: "600px",
//     zIndex: 1,
//   },
//   floatCard: {
//     display: "flex",
//     alignItems: "center",
//     position: "absolute",
//     bottom: "20px",
//     left: "10px",
//     backgroundColor: "#5edea6",
//     padding: "10px 15px",
//     borderRadius: "30px",
//     boxShadow: "0 2px 8px hsla(154, 66.00%, 62.00%, 0.15)",
//     zIndex: 2,
//   },
//   recipeIcon: {
//     width: "40px",
//     height: "40px",
//     borderRadius: "10px",
//     marginRight: "10px",
//   },
//   popupForm: {
//     position: "fixed",
//     bottom: "20px",
//     right: "20px",
//     backgroundColor: "#ffffff",
//     boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
//     borderRadius: "10px",
//     padding: "20px",
//     width: "90%",
//     maxWidth: "320px",
//     zIndex: 999,
//     transition: "opacity 0.3s ease",
//   },
// };

// export default HomeBanner;





// import React, { useState, useEffect } from "react";

// import banner1 from "../Images/homebanner5.avif";
// import banner2 from "../Images/homebanner2.jpg";
// import banner3 from "../Images/home banner3.jpg";
// import banner4 from "../Images/home banner4.jpg";
// // import banner5 from "./CHIKEN.jpg";

// const images = [banner1, banner2, banner3, banner4];

// const AnimatedNumber = ({ target }) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 2000; // 2 seconds
//     const increment = target / (duration / 30);

//     const interval = setInterval(() => {
//       start += increment;
//       if (start >= target) {
//         start = target;
//         clearInterval(interval);
//       }
//       setCount(Math.ceil(start));
//     }, 30);

//     return () => clearInterval(interval);
//   }, [target]);

//   return <h2 style={counterSectionStyles.number}>{count}+</h2>;
// };

// const BannerCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [textVisible, setTextVisible] = useState(false);
//   const [cardsVisible, setCardsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setTextVisible(true), 500);
//     const cardsTimer = setTimeout(() => setCardsVisible(true), 1500);
//     return () => {
//       clearTimeout(timer);
//       clearTimeout(cardsTimer);
//     };
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div style={styles.outerContainer}>
//       {/* Slider */}
//       <div style={styles.container}>
//         <div style={styles.sliderWrapper}>
//           <div style={styles.overlay}></div>

//           <div
//             style={{
//               ...styles.slider,
//               transform: `translateX(-${currentIndex * 100}%)`,
//             }}
//           >
//             {images.map((img, index) => (
//               <img key={index} src={img} alt="banner" style={styles.image} />
//             ))}
//           </div>

//           <div
//             style={{
//               ...styles.flexBox,
//               flexDirection: window.innerWidth <= 768 ? "column" : "row",
//             }}
//           >
//             <div
//               style={{
//                 ...styles.textOverlay,
//                 transform: textVisible ? "translateY(0)" : "translateY(-10%)",
//                 opacity: textVisible ? 1 : 0,
//                 transition: "all 0.8s ease-in-out",
//               }}
//             >
//               <h1 style={styles.title}>Hunger Fried Chicken</h1>
//               <p style={styles.subtitle}>Since 2003</p>
//               <p style={styles.description}>
//                 We bring to life the authentic flavors of tradition with love, care.
//               </p>
//             </div>
//           </div>

//           {/* Number Cards */}
//           <div
//             style={{
//               ...counterSectionStyles.container,
//               transform: cardsVisible ? "translateY(0)" : "translateY(50px)",
//               opacity: cardsVisible ? 1 : 0,
//               transition: "all 1s ease-in-out",
//             }}
//           >
//             <div style={counterSectionStyles.card}>
//               <AnimatedNumber target={30} />
//               <p style={counterSectionStyles.label}>Outlets</p>
//             </div>
//             <div style={counterSectionStyles.card}>
//               <AnimatedNumber target={300} />
//               <p style={counterSectionStyles.label}>Dishes</p>
//             </div>
//             <div style={counterSectionStyles.card}>
//               <AnimatedNumber target={1000} />
//               <p style={counterSectionStyles.label}>Happy Customers</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Styles
// const styles = {
//   outerContainer: {
//     position: "relative",
//     width: "100vw",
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
//     boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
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
//     height: "650px",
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
//     fontSize: "32px",
//     fontWeight: "bold",
//     margin: 0,
//     letterSpacing: "1px",
//     // textShadow: "2px 2px 6px rgba(0,0,0,0.7)",
//   },
//   subtitle: {
//     fontSize: "28px",
//     marginTop: "5px",
//     fontWeight: 300,
//     textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
//   },
//   description: {
//     fontSize: "22px",
//     marginTop: "10px",
//     fontWeight: 400,
//     lineHeight: "1.5",
//     textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
//   },
// };

// // Number Cards Section Styles
// const counterSectionStyles = {
//   container: {
//     position: "absolute",
//     bottom: "20px",
//     left: "62%",
//     transform: "translateX(-50%)",
//     display: "flex",
//     gap: "20px",
//     zIndex: 6,
//     flexWrap: "wrap",
//   },
//   card: {
//    backgroundColor: "rgba(255, 255, 255, 0.8)",
//     padding: "15px",
//     borderRadius: "10px",
//     minWidth: "110px",
//     height:"100px",
//     textAlign: "center",
//     // boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
//     border: "1px solid black",
//   },
//   number: {
//     fontSize: "2rem",
//     fontWeight: "bold",
//     margin: 0,
//   },
//   label: {
//     marginTop: "6px",
//     fontSize: "18px",
//     color: "black",
//   },
// };

// export default BannerCarousel;





// import React, { useState, useEffect } from "react";

// import banner1 from "../Images/seafood/s1.jpg";
// import banner2 from "../Images/seafood/s2.jpg";
// import banner3 from "../Images/seafood/s3.jpg";
// import banner4 from "../Images/seafood/s4.jpg";
// // import banner5 from "./CHIKEN.jpg";

// const images = [banner1, banner2, banner3, banner4];

// const AnimatedNumber = ({ target }) => {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     let start = 0;
//     const duration = 2000; // 2 seconds
//     const increment = target / (duration / 30);

//     const interval = setInterval(() => {
//       start += increment;
//       if (start >= target) {
//         start = target;
//         clearInterval(interval);
//       }
//       setCount(Math.ceil(start));
//     }, 30);

//     return () => clearInterval(interval);
//   }, [target]);

//   return <h2 style={counterSectionStyles.number}>{count}+</h2>;
// };

// const BannerCarousel = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [textVisible, setTextVisible] = useState(false);
//   const [cardsVisible, setCardsVisible] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setTextVisible(true), 500);
//     const cardsTimer = setTimeout(() => setCardsVisible(true), 1500);
//     return () => {
//       clearTimeout(timer);
//       clearTimeout(cardsTimer);
//     };
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, []);

//   const isMobile = window.innerWidth <= 768;

//   return (
//     <div style={styles.outerContainer}>
//       {/* Slider */}
//       <div style={styles.container}>
//         <div style={styles.sliderWrapper}>
//           <div style={styles.overlay}></div>

//           <div
//             style={{
//               ...styles.slider,
//               transform: `translateX(-${currentIndex * 100}%)`,
//             }}
//           >
//             {images.map((img, index) => (
//               <img key={index} src={img} alt="banner" style={styles.image} />
//             ))}
//           </div>

//           <div
//             style={{
//               ...styles.flexBox,
//               flexDirection: isMobile ? "column" : "row",
//             }}
//           >
//             <div
//               style={{
//                 ...styles.textOverlay,
//                 transform: textVisible ? "translateY(0)" : "translateY(-10%)",
//                 opacity: textVisible ? 1 : 0,
//                 transition: "all 0.8s ease-in-out",
//               }}
//             >
//               <h1 style={styles.title}>ARK & ASR SEA FOODS</h1>
//               <p style={styles.subtitle}>Since 2006</p>
//               <p style={styles.description}>
//                 We bring to life the authentic flavors of tradition with love, care.
//               </p>
//             </div>
//           </div>

//           {/* Number Cards */}
//           {!isMobile && (
//             <div
//               style={{
//                 ...counterSectionStyles.container,
//                 transform: cardsVisible ? "translateY(0)" : "translateY(50px)",
//                 opacity: cardsVisible ? 1 : 0,
//                 transition: "all 1s ease-in-out",
//               }}
//             >
//               <div style={counterSectionStyles.card}>
//                 <AnimatedNumber target={30} />
//                 <p style={counterSectionStyles.label}>Outlets</p>
//               </div>
//               <div style={counterSectionStyles.card}>
//                 <AnimatedNumber target={300} />
//                 <p style={counterSectionStyles.label}>Dishes</p>
//               </div>
//               <div style={counterSectionStyles.card}>
//                 <AnimatedNumber target={1000} />
//                 <p style={counterSectionStyles.label}>Happy Customers</p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Styles
// // Styles
// const styles = {
//   outerContainer: {
//     position: "relative",
//     width: "100%",
//     height: "100vh", // 👈 Full screen height
//     overflow: "hidden",
//     marginTop: "60px",
//   },
//   container: {
//     width: "100%",
//     height: "100%", // 👈 Match full height
//   },
//   sliderWrapper: {
//     position: "relative",
//     width: "100%",
//     height: "100%",
//     overflow: "hidden",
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
//     height: "100%",
//   },
//   image: {
//     flexShrink: 0,
//     width: "100%",
//     height: "100vh", // 👈 ensures full viewport coverage
//     objectFit: "cover", // 👈 makes it scale nicely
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
//     fontSize: "48px",
//     fontWeight: "800",
//     margin: 0,
//     letterSpacing: "1px",
//   },
//   subtitle: {
//     fontSize: "30px",
//     marginTop: "10px",
//     fontWeight: 400,
//     textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
//   },
//   description: {
//     fontSize: "20px",
//     marginTop: "15px",
//     fontWeight: 400,
//     lineHeight: "1.6",
//     textShadow: "1px 1px 4px rgba(0,0,0,0.5)",
//   },
// };


// // Number Cards Section Styles
// const counterSectionStyles = {
//   container: {
//     position: "absolute",
//     bottom: "20px",
//     left: "50%",
//     transform: "translateX(-50%)",
//     display: "flex",
//     gap: "20px",
//     zIndex: 6,
//     flexWrap: "wrap",
//   },
//   card: {
//     backgroundColor: "rgba(255, 255, 255, 0.8)",
//     padding: "15px",
//     borderRadius: "10px",
//     width: "140px",
//     height: "110px",
//     textAlign: "center",
//     border: "1px solid black",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "center",
//   },
//   number: {
//     fontSize: "2rem",
//     fontWeight: "bold",
//     margin: 0,
//   },
//   label: {
//     marginTop: "6px",
//     fontSize: "18px",
//     color: "black",
//   },
// };

// export default BannerCarousel;
import React, { useState, useEffect } from "react";
import banner1 from "../Images/seafood/s1.jpg";
import banner2 from "../Images/seafood/s2.jpg";
import banner3 from "../Images/seafood/s3.jpg";
import banner4 from "../Images/seafood/h10.jpg";

const images = [banner1, banner2, banner3, banner4];

const AnimatedNumber = ({ target, delay }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 30);

    const interval = setInterval(() => {
      start += increment;
      if (start >= target) {
        start = target;
        clearInterval(interval);
      }
      setCount(Math.ceil(start));
    }, 30);

    return () => clearInterval(interval);
  }, [target, isVisible]);

  return <h2 style={counterSectionStyles.number}>{count}+</h2>;
};

const BannerCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [textVisible, setTextVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    
    const timer = setTimeout(() => setTextVisible(true), 500);
    const cardsTimer = setTimeout(() => setCardsVisible(true), 1500);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(cardsTimer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.outerContainer}>
      {/* Slider */}
      <div style={styles.container}>
        <div style={styles.sliderWrapper}>
          <div style={styles.overlay}></div>

          <div
            style={{
              ...styles.slider,
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt="banner" 
                style={styles.image}
                className="banner-image"
              />
            ))}
          </div>

          <div
            style={{
              ...styles.flexBox,
              flexDirection: isMobile ? "column" : "row",
              padding: isMobile ? "20px" : "0",
            }}
          >
            <div
              style={{
                ...styles.textOverlay,
                transform: textVisible ? "translateY(0)" : "translateY(-20px)",
                opacity: textVisible ? 1 : 0,
                transition: "all 0.8s ease-out",
                textAlign: isMobile ? "center" : "left",
                padding: isMobile ? "0 15px" : "0",
              }}
              className="banner-content"
            >
              {/* Elegant Title */}
              <div className="title-wrapper">
                <h1 className="main-title">
                  ARK & ASR SEA FOODS
                </h1>
                <div className="title-accent"></div>
              </div>

              {/* Simple Subtitle */}
              <p className="subtitle">
                Since 2006
              </p>

              {/* Clean Description */}
              <p className="description">
                We bring to life the authentic flavors of tradition with love, care, 
                and the freshest coastal seafood experience.
              </p>

              {/* Minimal CTA Buttons */}
              <div className="cta-wrapper">
                <button className="cta-primary">
                  Order Now
                </button>
                <button className="cta-secondary">
                  View Products
                </button>
              </div>
            </div>
          </div>

          {/* Number Cards - Hidden on mobile */}
          {!isMobile && (
            <div
              style={{
                ...counterSectionStyles.container,
                transform: cardsVisible ? "translateY(0)" : "translateY(30px)",
                opacity: cardsVisible ? 1 : 0,
                transition: "all 0.8s ease-out",
              }}
              className="stats-container"
            >
              {/* <div style={counterSectionStyles.card} className="stat-card">
                <AnimatedNumber target={30} delay={800} />
                <p style={counterSectionStyles.label}>Outlets</p>
              </div>
              <div style={counterSectionStyles.card} className="stat-card">
                <AnimatedNumber target={300} delay={1000} />
                <p style={counterSectionStyles.label}>Dishes</p>
              </div>
              <div style={counterSectionStyles.card} className="stat-card">
                <AnimatedNumber target={1000} delay={1200} />
                <p style={counterSectionStyles.label}>Happy Customers</p>
              </div> */}
            </div>
          )}
        </div>
      </div>

      {/* Clean CSS Styles */}
      <style jsx>{`
        .banner-content {
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        /* Title Styling */
        .title-wrapper {
          margin-bottom: 15px;
          position: relative;
        }

        .main-title {
          font-size: clamp(2.2rem, 5vw, 4.2rem);
          font-weight: 700;
          margin: 0;
          line-height: 1.1;
          color: #ffffff;
          letter-spacing: -0.5px;
          font-family: 'Arial', sans-serif;
        }

        .title-accent {
          width: 80px;
          height: 3px;
          background: #16c4c4;
          margin-top: 10px;
          border-radius: 2px;
        }

        /* Subtitle Styling */
        .subtitle {
          font-size: clamp(1.1rem, 2.5vw, 1.6rem);
          color: #e0f7fa;
          margin: 10px 0 20px 0;
          font-weight: 400;
          letter-spacing: 1px;
        }

        /* Description Styling */
        .description {
          font-size: clamp(0.95rem, 2vw, 1.3rem);
          line-height: 1.5;
          color: #ffffff;
          margin: 0 0 25px 0;
          max-width: 500px;
          font-weight: 300;
        }

        /* CTA Buttons */
        .cta-wrapper {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .cta-primary {
          background: #16c4c4;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 6px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 120px;
        }

        .cta-primary:hover {
          background: #0d8e8e;
          transform: translateY(-2px);
        }

        .cta-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
          padding: 10px 22px;
          border-radius: 6px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 120px;
        }

        .cta-secondary:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-2px);
        }

        /* Stats Cards */
        .stat-card {
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        /* Mobile Optimizations */
        @media (max-width: 768px) {
          .main-title {
            text-align: center;
            font-size: clamp(2rem, 8vw, 2.8rem);
            margin-bottom: 8px;
          }

          .title-accent {
            margin: 8px auto 0;
            width: 60px;
          }

          .subtitle {
            text-align: center;
            font-size: clamp(1rem, 4vw, 1.3rem);
            margin: 8px 0 15px 0;
          }

          .description {
            text-align: center;
            margin-left: auto;
            margin-right: auto;
            font-size: clamp(0.9rem, 3.5vw, 1.1rem);
            line-height: 1.4;
            margin-bottom: 20px;
          }

          .cta-wrapper {
            justify-content: center;
            gap: 10px;
          }

          .cta-primary, .cta-secondary {
            padding: 10px 20px;
            font-size: 0.9rem;
            min-width: 110px;
            flex: 1;
            max-width: 140px;
          }
        }

        @media (max-width: 480px) {
          .main-title {
            font-size: clamp(1.8rem, 9vw, 2.4rem);
          }

          .subtitle {
            font-size: clamp(0.95rem, 4vw, 1.2rem);
          }

          .description {
            font-size: clamp(0.85rem, 3.5vw, 1rem);
            line-height: 1.4;
          }

          .cta-wrapper {
            flex-direction: column;
            align-items: center;
            width: 100%;
          }

          .cta-primary, .cta-secondary {
            width: 100%;
            max-width: 200px;
            padding: 12px 20px;
          }
        }
      `}</style>
    </div>
  );
};

// Clean Styles
const styles = {
  outerContainer: {
    position: "relative",
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    marginTop: "95px",
  },
  container: {
    width: "100%",
    height: "100%",
  },
  sliderWrapper: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.4)",
    zIndex: 2,
  },
  slider: {
    display: "flex",
    transition: "transform 1s ease-in-out",
    height: "100%",
  },
  image: {
    flexShrink: 0,
    width: "100%",
    height: "100vh",
    objectFit: "cover",
  },
  flexBox: {
    position: "absolute",
    top: "50%",
    left: "0",
    right: "0",
    transform: "translateY(-50%)",
    zIndex: 5,
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  textOverlay: {
    flex: 1,
    minWidth: "280px",
    color: "#fff",
    maxWidth: "600px",
    width: "100%",
  },
};

// Number Cards Styles
const counterSectionStyles = {
  container: {
    position: "absolute",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "20px",
    zIndex: 6,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    background: "rgba(255, 255, 255, 0.9)",
    padding: "20px",
    borderRadius: "10px",
    width: "140px",
    height: "110px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  number: {
    fontSize: "2.2rem",
    fontWeight: "bold",
    margin: 0,
    color: "#002b5b",
  },
  label: {
    marginTop: "8px",
    fontSize: "0.9rem",
    color: "#666",
    fontWeight: "500",
  },
};

export default BannerCarousel;