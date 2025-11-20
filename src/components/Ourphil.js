// import React, { useEffect, useState } from "react";

// const OurPhilosophySection = () => {
//   const [animate, setAnimate] = useState(false);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .our-philosophy-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         padding: 40px 0;
//         max-width: 1200px;
//         margin: 0 auto;
//       }

//       .philosophy-card {
//         background-color: #16c4c4;
//         border-radius: 12px;
//         padding: 25px;
//         flex: 1;
//         min-width: 320px;
//         color: white;
//         opacity: 0;
//         transform: translateX(-100px);
//         transition: all 1s ease;
//       }

//       .philosophy-card.animate {
//         opacity: 1;
//         transform: translateX(0);
//       }

//       .section-title {
//         font-size: 32px;
//         font-weight: bold;
//         margin-bottom: 20px;
//       }

//       .philosophy-point {
//         display: flex;
//         align-items: center;
//         margin-bottom: 15px;
//         font-size: 18px;
//       }

//       .philosophy-point i {
//         color: white;
//         margin-right: 12px;
//         font-size: 18px;
//       }

//       .right-content {
//         flex: 1;
//         min-width: 320px;
//         padding: 10px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .right-content img {
//         height: 350px;
//         width: auto;
//         border-radius: 50px;
//         max-width: 100%;
//       }

//       @media (max-width: 768px) {
//         .our-philosophy-container {
//           flex-direction: column;
//         }

//         .section-title {
//           font-size: 1.8rem;
//         }

//         .philosophy-point {
//           font-size: 0.95rem;
//         }

//         .right-content img {
//           height: auto;
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     // Trigger animation after component mounts
//     setTimeout(() => setAnimate(true), 200);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="our-philosophy-container">
//       {/* Left Content Card */}
//       <div className={`philosophy-card ${animate ? "animate" : ""}`}>
//         <h2 className="section-title">Our Philosophy</h2>
//         <div className="philosophy-point">
//           <i className="bi bi-heart-pulse"></i> Serving Freshness, Integrity, and Care
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-shield-check"></i> Honoring Coastal Traditions and People
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-basket"></i> Balancing Nature, Business, and Community
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-recycle"></i> Compostable Packing
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-geo-alt"></i> Seafood with Purpose and Passion
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-droplet"></i> Hygienic
//         </div>
//       </div>

//       {/* Right Content */}
//       <div className="right-content">
//         <img src="/images/fishimages/s9.jpg" alt="Our Philosophy" />
//       </div>
//     </div>
//   );
// };

// export default OurPhilosophySection;






// import React, { useEffect } from "react";

// const OurPhilosophySection = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .our-philosophy-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         padding: 40px 0;
//         max-width: 1200px;
//         margin: 0 auto;
//       }

//       .left-content {
//         flex: 1;
//         min-width: 300px;
//         padding: 10px;
//       }

//       .section-title {
//         font-size: 32px;
//         font-weight: bold;
//         color: #eb3d00;
//         margin-bottom: 20px;
//       }

//       .philosophy-point {
//         display: flex;
//         align-items: center;
//         margin-bottom: 12px;
//         font-size: 1rem;
//         color: black;
//       }

//       .philosophy-point i {
//         color: #eb3d00;
//         margin-right: 10px;
//         font-size: 18px;
//       }

//       .right-content {
//         flex: 1;
//         min-width: 300px;
//         padding: 10px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .right-content img {
//         height: 500px;
//         width: auto;
//         border-radius: 12px;
//         max-width: 100%;
//       }

//       @media (max-width: 768px) {
//         .our-philosophy-container {
//           flex-direction: column;
//         }

//         .section-title {
//           font-size: 1.8rem;
//         }

//         .philosophy-point {
//           font-size: 0.95rem;
//         }

//         .right-content img {
//           height: auto;
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="our-philosophy-container">
//       {/* Left Content */}
//       <div className="left-content">
//         <h2 className="section-title">Our Philosophy</h2>
//         <div className="philosophy-point">
//           <i className="bi bi-heart-pulse"></i> Fast Food Done Healthy
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-shield-check"></i> No Added Preservatives
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-basket"></i> Handmade Sausage
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-recycle"></i> Compostable Packing
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-geo-alt"></i> Locally Sourced Ingredients
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-droplet"></i> Hygienic
//         </div>
//       </div>

//       {/* Right Content */}
//       <div className="right-content">
//         <img src="/images/food_plate.png" alt="Our Philosophy" />
//       </div>
//     </div>
//   );
// };

// export default OurPhilosophySection;





import React, { useEffect, useState } from "react";

const OurPhilosophySection = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .our-philosophy-container {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        padding: 0px 0px;
        max-width: 1200px;
        margin: 0 auto;
        gap: 30px;
      
        
        border-radius: 20px;
        position: relative;
        overflow: hidden;
      }

      .our-philosophy-container::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        // background: conic-gradient(from 0deg, transparent, rgba(22,196,196,0.1), transparent, rgba(0,43,91,0.1), transparent);
        animation: rotate 10s linear infinite;
      }

      @keyframes rotate {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      .philosophy-card {
        // background: linear-gradient(135deg, #16c4c4 0%, #0d8e8e 100%);
        // border-radius: 25px;
        padding: 50px 40px;
        flex: 1;
        min-width: 320px;
        color: white;
        opacity: 0;
        transform: translateX(-100px) rotate(-5deg);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        z-index: 2;
        // box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        // border: 1px solid rgba(255,255,255,0.2);
      }

      .philosophy-card.animate {
        opacity: 1;
        transform: translateX(0) rotate(0deg);
      }

      .philosophy-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        border-radius: 25px;
      }

      .section-title {
        font-size: 2.5rem;
        font-weight: 800;
        margin-bottom: 30px;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-align: center;
        position: relative;
      }

      .section-title::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 80px;
        height: 3px;
        background: linear-gradient(90deg, #e0f7fa, #ffffff);
        border-radius: 2px;
      }

      .philosophy-point {
        display: flex;
        align-items: center;
        margin-bottom: 20px;
        font-size: 1.1rem;
        padding: 15px 20px;
        background: rgba(255,255,255,0.1);
        border-radius: 15px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
      }

      .philosophy-point::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: left 0.5s ease;
      }

      .philosophy-point:hover::before {
        left: 100%;
      }

      .philosophy-point:hover {
        transform: translateX(10px);
        background: rgba(255,255,255,0.15);
      }

      .philosophy-point i {
        color: #e0f7fa;
        margin-right: 15px;
        font-size: 1.3rem;
        min-width: 25px;
        text-align: center;
      }

      .right-content {
        flex: 1;
        min-width: 320px;
        padding: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        z-index: 2;
      }

      .right-content img {
        height: 400px;
        width: auto;
        border-radius: 25px;
        max-width: 100%;
        box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        transition: all 0.5s ease;
        filter: grayscale(0.2);
      }

      // .right-content:hover img {
      //   transform: scale(1.05) rotate(2deg);
      //   filter: grayscale(0);
      // }

      .right-content::before {
        content: '';
        position: absolute;
        top: -20px;
        left: -20px;
        right: 20px;
        bottom: 20px;
        // background: linear-gradient(135deg, #16c4c4, #002b5b);
        border-radius: 25px;
        z-index: -1;
        opacity: 0.1;
      }

      @media (max-width: 768px) {
        .our-philosophy-container {
          padding: 40px 20px;
          gap: 40px;
        }

        .section-title {
          font-size: 2rem;
        }

        .philosophy-point {
          font-size: 1rem;
          padding: 12px 15px;
        }

        .right-content img {
          height: 300px;
        }
      }

      @media (max-width: 480px) {
        .our-philosophy-container {
          padding: 30px 15px;
        }

        .philosophy-card {
          padding: 30px 20px;
        }

        .section-title {
          font-size: 1.8rem;
        }
      }
    `;
    document.head.appendChild(style);

    // Trigger animation after component mounts
    setTimeout(() => setAnimate(true), 200);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="our-philosophy-container">
      {/* Left Content Card */}
      <div className={`philosophy-card ${animate ? "animate" : ""}`}>
        <h2 className="section-title">Our Philosophy</h2>
        <div className="philosophy-point">
          <i className="bi bi-heart-pulse"></i> Serving Freshness, Integrity, and Care
        </div>
        <div className="philosophy-point">
          <i className="bi bi-shield-check"></i> Honoring Coastal Traditions and People
        </div>
        <div className="philosophy-point">
          <i className="bi bi-basket"></i> Balancing Nature, Business, and Community
        </div>
        <div className="philosophy-point">
          <i className="bi bi-recycle"></i> Compostable Packing
        </div>
        <div className="philosophy-point">
          <i className="bi bi-geo-alt"></i> Seafood with Purpose and Passion
        </div>
        <div className="philosophy-point">
          <i className="bi bi-droplet"></i> Hygienic
        </div>
      </div>

      {/* Right Content */}
      <div className="right-content">
        <img src="/images/fishimages/s9.jpg" alt="Our Philosophy" />
      </div>
    </div>
  );
};

export default OurPhilosophySection;



// import React, { useEffect } from "react";

// const OurPhilosophySection = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .our-philosophy-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         padding: 40px 0;
//         max-width: 1200px;
//         margin: 0 auto;
//       }

//       .left-content {
//         flex: 1;
//         min-width: 300px;
//         padding: 10px;
//       }

//       .section-title {
//         font-size: 32px;
//         font-weight: bold;
//         color: #eb3d00;
//         margin-bottom: 20px;
//       }

//       .philosophy-point {
//         display: flex;
//         align-items: center;
//         margin-bottom: 12px;
//         font-size: 1rem;
//         color: black;
//       }

//       .philosophy-point i {
//         color: #eb3d00;
//         margin-right: 10px;
//         font-size: 18px;
//       }

//       .right-content {
//         flex: 1;
//         min-width: 300px;
//         padding: 10px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//       }

//       .right-content img {
//         height: 500px;
//         width: auto;
//         border-radius: 12px;
//         max-width: 100%;
//       }

//       @media (max-width: 768px) {
//         .our-philosophy-container {
//           flex-direction: column;
//         }

//         .section-title {
//           font-size: 1.8rem;
//         }

//         .philosophy-point {
//           font-size: 0.95rem;
//         }

//         .right-content img {
//           height: auto;
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="our-philosophy-container">
//       {/* Left Content */}
//       <div className="left-content">
//         <h2 className="section-title">Our Philosophy</h2>
//         <div className="philosophy-point">
//           <i className="bi bi-heart-pulse"></i> Fast Food Done Healthy
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-shield-check"></i> No Added Preservatives
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-basket"></i> Handmade Sausage
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-recycle"></i> Compostable Packing
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-geo-alt"></i> Locally Sourced Ingredients
//         </div>
//         <div className="philosophy-point">
//           <i className="bi bi-droplet"></i> Hygienic
//         </div>
//       </div>

//       {/* Right Content */}
//       <div className="right-content">
//         <img src="/images/food_plate.png" alt="Our Philosophy" />
//       </div>
//     </div>
//   );
// };

// export default OurPhilosophySection;
