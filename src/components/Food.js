// import React from "react";

// const BurgerPacksSection = () => {
//   return (
//     <div style={styles.wrapper}>
//       <div style={styles.gridContainer}>
//         {/* Left Big Block */}
//         <div style={{ ...styles.card, ...styles.leftCard }}></div>

//         {/* Top Right Small Block */}
//         <div style={{ ...styles.card, ...styles.rightTopCard }}></div>

//         {/* Bottom Right Small Block */}
//         <div style={{ ...styles.card, ...styles.rightBottomCard }}></div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   wrapper: {
//     maxWidth: "1200px",
//     margin: "0 auto",
//     padding: "20px",
//     backgroundColor: "white",
//     paddingTop: "5px",
//   },

//   gridContainer: {
//     display: "grid",
//     gridTemplateColumns: "2fr 1fr", // Default: two columns
//     gridTemplateRows: "1fr 1fr",   // Default: two rows
//     gap: "10px",
//   },

//   card: {
//     borderRadius: "15px",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     padding: "20px",
//     color: "white",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "flex-end",
//     transition: "transform 0.3s, box-shadow 0.3s",
//     cursor: "pointer",
//     overflow: "hidden",
//   },

//   leftCard: {
//     gridRow: "1 / span 2", 
//     backgroundImage: "url('/images/04.webp')",
//     minHeight: "500px",
//     height: "auto", 
//     maxHeight: "400px",
//   },

//   rightTopCard: {
//     gridColumn: "2",
//     gridRow: "1",
//     backgroundImage: "url('/images/food2.jpg')",
//     minHeight: "190px",
//     height: "auto", 
//   },

//   rightBottomCard: {
//     gridColumn: "2",
//     gridRow: "2",
//     backgroundImage: "url('/images/food3.jpg')",
//     minHeight: "190px",
//     height: "auto", 
//   },

//   title: {
//     fontSize: "26px",
//     fontWeight: "bold",
//     color: "white",
//   },

//   titleSmall: {
//     fontSize: "16px",
//     fontWeight: "600",
//     color: "white",
//   },

//   link: {
//     color: "#eb3d00",
//     textDecoration: "none",
//     fontWeight: "bold",
//     marginTop: "8px",
//   },

//   // Optional: Hover Effect
//   hoverEffect: {
//     transform: "scale(1.03)",
//     // boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
//   },

//   // Media Queries for responsiveness
//   mediaQueries: {
//     "@media (max-width: 768px)": {
//       gridContainer: {
//         gridTemplateColumns: "1fr",
//         gridTemplateRows: "auto",  
//         gap: "15px", 
//       },

//       leftCard: {
//         gridRow: "1", 
//         minHeight: "300px", 
//         maxHeight: "350px", 
//       },

//       rightTopCard: {
//         gridRow: "2", 
//         minHeight: "150px", 
//         maxHeight: "180px", 
//       },

//       rightBottomCard: {
//         gridRow: "3", 
//         minHeight: "150px", 
//         maxHeight: "180px", 
//       },

//       title: {
//         fontSize: "20px",
//       },

//       titleSmall: {
//         fontSize: "14px", 
//       },

//       card: {
//         padding: "15px",
//       },
//     },
//   },
// };

// // Apply media queries dynamically
// const applyMediaQueries = () => {
//   const stylesWithMedia = { ...styles };
//   const mediaQuery = styles.mediaQueries["@media (max-width: 768px)"];

//   Object.keys(mediaQuery).forEach((key) => {
//     stylesWithMedia[key] = { ...stylesWithMedia[key], ...mediaQuery[key] };
//   });

//   return stylesWithMedia;
// };

// export default BurgerPacksSection;




// import React, { useEffect, useRef } from "react";

// const BurgerPacksSection = () => {
//   const leftRef = useRef(null);
//   const rightTopRef = useRef(null);
//   const rightBottomRef = useRef(null);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.2,
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate");
//         }
//       });
//     }, observerOptions);

//     if (leftRef.current) observer.observe(leftRef.current);
//     if (rightTopRef.current) observer.observe(rightTopRef.current);
//     if (rightBottomRef.current) observer.observe(rightBottomRef.current);

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div style={styles.wrapper}>
//       <div style={styles.gridContainer}>
//         {/* Left Big Block */}
//         <div ref={leftRef} style={{ ...styles.card, ...styles.leftCard }} className="left"></div>

//         {/* Top Right Small Block */}
//         <div ref={rightTopRef} style={{ ...styles.card, ...styles.rightTopCard }} className="right"></div>

//         {/* Bottom Right Small Block */}
//         <div ref={rightBottomRef} style={{ ...styles.card, ...styles.rightBottomCard }} className="right"></div>
//       </div>

//       {/* Scroll Animation Styles */}
//       <style>
//         {`
//           .left, .right {
//             opacity: 0;
//             transform: translateX(0);
//             transition: all 0.8s ease-out;
//           }
//           .left {
//             transform: translateX(-150px);
//           }
//           .right {
//             transform: translateX(150px);
//           }
//           .animate {
//             opacity: 1 !important;
//             transform: translateX(0) !important;
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// const styles = {
//   wrapper: {
//     maxWidth: "1200px",
//     margin: "0 auto",
//     padding: "20px",
//     backgroundImage: "linear-gradient(to right, white, gold)",
//     paddingTop: "5px",
//   },

//   gridContainer: {
//     display: "grid",
//     gridTemplateColumns: "2fr 1fr",
//     gridTemplateRows: "1fr 1fr",
//     gap: "10px",
//   },

//   card: {
//     borderRadius: "15px",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     padding: "20px",
//     color: "black",
//     display: "flex",
//     flexDirection: "column",
//     justifyContent: "flex-end",
//     cursor: "pointer",
//     overflow: "hidden",
//   },

//   leftCard: {
//     gridRow: "1 / span 2",
//     backgroundImage: "url('/images/fishimages/f6.png')",
//     minHeight: "600px",
//     maxHeight: "400px",
//   },

//   rightTopCard: {
//     gridColumn: "2",
//     gridRow: "1",
//     backgroundImage: "url('/images/fishimages/p2.png')",
//     minHeight: "190px",
//   },

//   rightBottomCard: {
//     gridColumn: "2",
//     gridRow: "2",
//     backgroundImage: "url('/images/fishimages/c2.webp')",
//     minHeight: "190px",
//   },
// };

// export default BurgerPacksSection;



// import React, { useEffect, useRef } from "react";
// import bgImage from "./CHIKEN.jpg"; // ✅ Import your fixed background
// // Make sure this path matches your project folder

// const BurgerPacksSection = () => {
//   const leftRef = useRef(null);
//   const rightTopRef = useRef(null);
//   const rightBottomRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) entry.target.classList.add("animate");
//         });
//       },
//       { threshold: 0.2 }
//     );

//     [leftRef, rightTopRef, rightBottomRef].forEach((ref) => {
//       if (ref.current) observer.observe(ref.current);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div style={styles.outerWrapper}>
//       {/* Fixed Background */}
//       <div
//         style={{
//           ...styles.fixedBackground,
//           backgroundImage: `url(${bgImage})`,
//         }}
//       ></div>

//       {/* Foreground Content */}
//       <div style={styles.contentWrapper}>
//         <div style={styles.gridContainer} className="gridContainer">
//           {/* Large Left Card */}
//           <div
//             ref={leftRef}
//             style={{ ...styles.card, ...styles.leftCard }}
//             className="left"
//           ></div>

//           {/* Top Right Card */}
//           <div
//             ref={rightTopRef}
//             style={{ ...styles.card, ...styles.rightTopCard }}
//             className="right"
//           ></div>

//           {/* Bottom Right Card */}
//           <div
//             ref={rightBottomRef}
//             style={{ ...styles.card, ...styles.rightBottomCard }}
//             className="right"
//           ></div>
//         </div>
//       </div>

//       {/* Scroll Animation + Responsive CSS */}
//       <style>
//         {`
//           .left, .right {
//             opacity: 0;
//             transform: translateX(0);
//             transition: all 1s ease-out;
//           }
//           .left {
//             transform: translateX(-200px);
//           }
//           .right {
//             transform: translateX(200px);
//           }
//           .animate {
//             opacity: 1 !important;
//             transform: translateX(0) !important;
//           }

//           /* Add soft hover effect */
//           .left:hover, .right:hover {
//             transform: scale(1.03);
//             transition: transform 0.6s ease;
//           }

//           /* Responsive Grid */
//           @media (max-width: 1024px) {
//             .gridContainer {
//               grid-template-columns: 1fr;
//               grid-template-rows: auto;
//             }
//           }

//           @media (max-width: 768px) {
//             .left, .right {
//               transform: translateY(100px);
//             }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// const styles = {
//   outerWrapper: {
//     position: "relative",
//     width: "100%",
//     minHeight: "100vh",
//     overflow: "hidden",
//     // backgroundColor: "#16c4c4",
//     //  background: "linear-gradient(45deg, #16c4c4, #d9b430fa)",
//       background:"linear-gradient(45deg, #16c4c4, #096262ff)",
//   },

//   fixedBackground: {
//     position: "fixed",
//     top: 0,
//     left: 0,
//     width: "100%",
//     height: "100vh",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     filter: "brightness(0.65)", // makes content pop
//     zIndex: -1,
//   },

//   contentWrapper: {
//     position: "relative",
//     zIndex: 1,
//     padding: "100px 20px",
//   },

//   gridContainer: {
//     display: "grid",
//     gridTemplateColumns: "2fr 1fr",
//     gridTemplateRows: "1fr 1fr",
//     gap: "25px",
//     maxWidth: "1200px",
//     margin: "0 auto",
//   },

//   card: {
//     borderRadius: "18px",
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     color: "#fff",
//     padding: "20px",
//     cursor: "pointer",
//     transition: "transform 0.8s ease, box-shadow 0.8s ease",
//     boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
//   },

//   leftCard: {
//     gridRow: "1 / span 2",
//     backgroundImage: "url('/images/fishimages/s6.jpg')",
//     minHeight: "550px",
//   },

//   rightTopCard: {
//     gridColumn: "2",
//     gridRow: "1",
//     backgroundImage: "url('/images/fishimages/p3.jpg')",
//     minHeight: "250px",
//   },

//   rightBottomCard: {
//     gridColumn: "2",
//     gridRow: "2",
//     backgroundImage: "url('/images/fishimages/c2.webp')",
//     minHeight: "250px",
//   },
// };

// export default BurgerPacksSection;



import React, { useEffect, useRef } from "react";
import bgImage from "./CHIKEN.jpg";

const BurgerPacksSection = () => {
  const leftRef = useRef(null);
  const rightTopRef = useRef(null);
  const rightBottomRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
            if (entry.target === containerRef.current) {
              document.body.style.background = "linear-gradient(135deg, #002b5b 0%, #16c4c4 100%)";
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    [leftRef, rightTopRef, rightBottomRef, containerRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    const style = document.createElement("style");
    style.innerHTML = `
      .food-outer-wrapper {
        position: relative;
        width: 100%;
        min-height: 100vh;
        // margin-top:30px;
        overflow: hidden;
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
      }

      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .food-fixed-background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100vh;
        background-size: cover;
        background-position: center;
        filter: brightness(0.4) saturate(1.2);
        z-index: 1;
        opacity: 0.3;
      }

      .food-content-wrapper {
        position: relative;
        z-index: 2;
        padding: 40px 0px;
      }

      .food-grid-container {
        display: grid;
        grid-template-columns: 2fr 1fr;
        grid-template-rows: 1fr 1fr;
        gap: 30px;
        max-width: 1200px;
        margin: 0 auto;
        perspective: 1000px;
      }

      .food-card {
        border-radius: 25px;
        background-size: cover;
        background-position: center;
        color: #fff;
        padding: 30px;
        cursor: pointer;
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 15px 35px rgba(0,0,0,0.3);
        position: relative;
        overflow: hidden;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
        opacity: 0;
      }

      .food-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
         background: none;
        border-radius: 25px;
        z-index: 1;
      }

      .food-card::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: left 0.6s ease;
      }

      .food-card:hover::after {
        left: 100%;
      }

      .food-card > * {
        position: relative;
        z-index: 2;
      }

      .food-left-card {
        grid-row: 1 / span 2;
        background-image: url('/images/fishimages/s6.jpg');
        min-height: 600px;
        transform: translateX(-100px) rotate(-5deg);
      }

      .food-right-top-card {
        grid-column: 2;
        gridRow: 1;
        background-image: url('/images/fishimages/p3.jpg');
        min-height: 285px;
        transform: translateX(100px) rotate(5deg);
      }

      .food-right-bottom-card {
        grid-column: 2;
        gridRow: 2;
        background-image: url('/images/fishimages/c2.webp');
        min-height: 285px;
        transform: translateX(100px) rotate(3deg);
      }

      .food-card.animate {
        opacity: 1;
        transform: translateX(0) rotate(0deg) !important;
      }

      .food-card:hover {
        transform: translateY(-15px) scale(1.02) !important;
        box-shadow: 
          0 25px 50px rgba(0,0,0,0.4),
          0 0 80px rgba(22,196,196,0.3);
        border: 1px solid rgba(255,255,255,0.3);
      }

      .card-content {
        position: absolute;
        bottom: 30px;
        left: 30px;
        right: 30px;
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.4s ease;
      }

      .food-card:hover .card-content {
        opacity: 1;
        transform: translateY(0);
      }

      .card-title {
        font-size: 1.8rem;
        font-weight: 700;
        margin-bottom: 10px;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .card-description {
        font-size: 1rem;
        color: #e0f7fa;
        line-height: 1.5;
        text-shadow: 0 1px 2px rgba(0,0,0,0.5);
      }

      .card-badge {
        position: absolute;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #16c4c4, #0d8e8e);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: 600;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      }

      @media (max-width: 1024px) {
        .food-grid-container {
          grid-template-columns: 1fr;
          grid-template-rows: auto;
          gap: 20px;
        }

        .food-left-card,
        .food-right-top-card,
        .food-right-bottom-card {
          grid-column: 1;
          grid-row: auto;
          min-height: 300px;
        }

        .food-left-card {
          transform: translateY(100px);
        }

        .food-right-top-card,
        .food-right-bottom-card {
          transform: translateY(100px);
        }
      }

      @media (max-width: 768px) {
        .food-content-wrapper {
          padding: 80px 15px;
        }

        .food-grid-container {
          gap: 15px;
        }

        .food-card {
          padding: 20px;
        }

        .card-content {
          bottom: 20px;
          left: 20px;
          right: 20px;
        }

        .card-title {
          font-size: 1.5rem;
        }
      }

      @media (max-width: 480px) {
        .food-content-wrapper {
          padding: 60px 10px;
        }

        .food-card {
          padding: 15px;
          border-radius: 20px;
        }

        .card-title {
          font-size: 1.3rem;
        }

        .card-description {
          font-size: 0.9rem;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="food-outer-wrapper" ref={containerRef}>
      {/* Fixed Background */}
      {/* <div
        className="food-fixed-background"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div> */}

      {/* Foreground Content */}
      <div className="food-content-wrapper">
        <div className="food-grid-container">
          {/* Large Left Card */}
          <div
            ref={leftRef}
            className="food-card food-left-card"
          >
            <div className="card-badge">Most Popular</div>
            <div className="card-content">
              <h3 className="card-title">Fresh Fish Collection</h3>
              <p className="card-description">
                Premium quality fish sourced directly from coastal waters, 
                ensuring freshness and authentic taste in every bite.
              </p>
            </div>
          </div>

          {/* Top Right Card */}
          <div
            ref={rightTopRef}
            className="food-card food-right-top-card"
          >
            <div className="card-badge">Best Seller</div>
            <div className="card-content">
              <h3 className="card-title">Juicy Prawns</h3>
              <p className="card-description">
                Hand-selected prawns with perfect texture and flavor for 
                all your culinary creations.
              </p>
            </div>
          </div>

          {/* Bottom Right Card */}
          <div
            ref={rightBottomRef}
            className="food-card food-right-bottom-card"
          >
            <div className="card-badge">Seasonal</div>
            <div className="card-content">
              <h3 className="card-title">Premium Crabs</h3>
              <p className="card-description">
                Fresh crabs with rich, succulent meat perfect for 
                traditional and modern seafood dishes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BurgerPacksSection;