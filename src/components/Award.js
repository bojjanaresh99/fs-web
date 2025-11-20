// import React, { useEffect } from "react";

// const OurAwards = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .awards-section {
//         text-align: center;
//         padding: 50px 20px;
//       }

//       .learn-more-btn {
//         background-color: red;
//         color: white;
//         padding: 8px 16px;
//         border: none;
//         font-weight: bold;
//         text-transform: uppercase;
//         margin-bottom: 15px;
//         cursor: pointer;
//         border-radius: 4px;
//       }

//       .awards-title {
//         font-size: 2.5rem;
//         font-weight: bold;
//         margin: 10px 0;
//         color:black;
//         margin-bottom:50px;
//       }

//       .awards-description {
//         font-size: 1rem;
//         color: #666;
//         max-width: 700px;
//         margin: 0 auto 30px;
//       }

//       .awards-logos {
//         display: flex;
//         justify-content: center;
//         flex-wrap: wrap;
//         gap: 30px;
//       }

//       .award-logo {
//         width: 140px;
//         opacity: 0.7;
//         transition: transform 0.3s ease, opacity 0.3s ease;
//       }

//       .award-logo:hover {
//         opacity: 1;
//         transform: scale(1.05);
//       }

//       @media (max-width: 768px) {
//         .awards-title {
//           font-size: 2rem;
//         }
//         .award-logo {
//           width: 100px;
//         }
//       }

//       @media (max-width: 480px) {
//         .award-logo {
//           width: 80px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="awards-section">
//       {/* <button className="learn-more-btn">Learn More</button> */}
//       <h2 className="awards-title">Our Awards</h2>
//       {/* <p className="awards-description">
//         Capitalise on low hanging fruit to identify a ballpark value added activity to beta test.
//       </p> */}
//       <div className="awards-logos">
//         <img src="/images/1logo.webp" alt="Award 1" className="award-logo" />
//         <img src="/images/2logo.png" alt="Award 2" className="award-logo" />
//         <img src="/images/3logo.png" alt="Award 3" className="award-logo" />
//         <img src="/images/4logo.webp" alt="Award 4" className="award-logo" />
//         <img src="/images/5logo.png" alt="Award 5" className="award-logo" />
//         <img src="/images/logo6.png" alt="Award 6" className="award-logo" />
//       </div>
//     </div>
//   );
// };

// export default OurAwards;



// import React, { useEffect, useRef, useState } from "react";

// const OurAwards = () => {
//   const logosRef = useRef(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setVisible(true);
//             observer.disconnect(); // Stop observing after visible
//           }
//         });
//       },
//       { threshold: 0.3 } // 30% visible triggers animation
//     );

//     if (logosRef.current) {
//       observer.observe(logosRef.current);
//     }

//     const style = document.createElement("style");
//     style.innerHTML = `
//       .awards-section {
//         text-align: center;
//         padding: 50px 20px;
//         // border-top:2px solid #eb3d00;
//       }

//       .awards-title {
//         font-size: 2.5rem;
//         font-weight: bold;
//         margin: 10px 0 50px;
//         color: black;
//       }

//       .awards-logos {
//         display: flex;
//         justify-content: center;
//         flex-wrap: wrap;
//         gap: 30px;
//         opacity: 0;
//         transform: translateY(50px);
//         transition: all 1s ease;
//       }

//       .awards-logos.visible {
//         opacity: 1;
//         transform: translateY(0);
//       }

//       .award-logo {
//         width: 140px;
//         opacity: 0.7;
//         transition: transform 0.3s ease, opacity 0.3s ease;
//       }

//       .award-logo:hover {
//         opacity: 1;
//         transform: scale(1.05);
//       }

//       @media (max-width: 768px) {
//         .awards-title {
//           font-size: 2rem;
//         }
//         .award-logo {
//           width: 100px;
//         }
//       }

//       @media (max-width: 480px) {
//         .award-logo {
//           width: 80px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="awards-section">
//       <h2 className="awards-title">Awards</h2>
//       <div
//         ref={logosRef}
//         className={`awards-logos ${visible ? "visible" : ""}`}
//       >
//         <img src="/images/1logo.webp" alt="Award 1" className="award-logo" />
//         <img src="/images/2logo.png" alt="Award 2" className="award-logo" />
//         <img src="/images/3logo.png" alt="Award 3" className="award-logo" />
//         <img src="/images/4logo.webp" alt="Award 4" className="award-logo" />
//         <img src="/images/5logo.png" alt="Award 5" className="award-logo" />
//         <img src="/images/logo6.png" alt="Award 6" className="award-logo" />
//       </div>
//     </div>
//   );
// };

// export default OurAwards;




import React, { useEffect, useRef, useState } from "react";

const OurAwards = () => {
  const logosRef = useRef(null);
  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const style = document.createElement("style");
    style.innerHTML = `
      .awards-section {
        text-align: center;
        padding: 30px 0px;
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
        position: relative;
        overflow: hidden;
      }

      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .awards-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: 
          radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(255,255,255,0.08) 0%, transparent 50%);
        animation: float 6s ease-in-out infinite;
      }

      @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-20px) rotate(180deg); }
      }

      .awards-title {
        font-size: 3.5rem;
        font-weight: 800;
        margin: 0 0 80px 0;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        position: relative;
        z-index: 2;
        text-shadow: 0 4px 8px rgba(0,0,0,0.1);
      }

      .awards-title::after {
        content: '';
        position: absolute;
        bottom: -20px;
        left: 50%;
        transform: translateX(-50%);
        width: 150px;
        height: 4px;
        background: linear-gradient(90deg, transparent, #16c4c4, #e0f7fa, transparent);
        border-radius: 2px;
        animation: shimmer 3s infinite;
      }

      @keyframes shimmer {
        0% { background-position: -200px 0; }
        100% { background-position: 200px 0; }
      }

      .awards-logos {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        justify-content: center;
        align-items: center;
        gap: 40px;
        max-width: 1200px;
        margin: 0 auto;
        opacity: 0;
        transform: translateY(60px) scale(0.9);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        z-index: 2;
      }

      .awards-logos.visible {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      .award-item {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .award-logo {
        width: 160px;
        height: 160px;
        object-fit: contain;
        background: rgba(255,255,255,0.1);
        padding: 25px;
        border-radius: 25px;
        backdrop-filter: blur(15px);
        border: 1px solid rgba(255,255,255,0.2);
        transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        filter: grayscale(0.3);
        box-shadow: 
          0 8px 32px rgba(0,0,0,0.1),
          inset 0 1px 0 rgba(255,255,255,0.2),
          inset 0 -1px 0 rgba(0,0,0,0.1);
      }

      .award-logo::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          90deg,
          transparent,
          rgba(255,255,255,0.4),
          transparent
        );
        transition: left 0.6s ease;
      }

      .award-item:hover .award-logo::before {
        left: 100%;
      }

      .award-item:hover .award-logo {
        transform: scale(1.15) rotate(5deg) translateY(-10px);
        filter: grayscale(0) brightness(1.1);
        box-shadow: 
          0 20px 40px rgba(0,0,0,0.3),
          0 0 80px rgba(22,196,196,0.4),
          inset 0 1px 0 rgba(255,255,255,0.3);
        border: 1px solid rgba(255,255,255,0.4);
      }

      .award-glow {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 180px;
        height: 180px;
        background: radial-gradient(circle, rgba(22,196,196,0.4) 0%, transparent 70%);
        border-radius: 50%;
        opacity: 0;
        transition: all 0.6s ease;
        z-index: -1;
      }

      .award-item:hover .award-glow {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.2);
      }

      .award-pulse {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border: 2px solid transparent;
        border-radius: 25px;
        animation: pulse 2s infinite;
        opacity: 0;
      }

      .award-item:hover .award-pulse {
        opacity: 1;
      }

      @keyframes pulse {
        0% {
          transform: scale(1);
          opacity: 1;
          border-color: rgba(22,196,196,0.8);
        }
        50% {
          transform: scale(1.05);
          opacity: 0.5;
          border-color: rgba(255,255,255,0.8);
        }
        100% {
          transform: scale(1.1);
          opacity: 0;
          border-color: rgba(22,196,196,0.8);
        }
      }

      .floating-shapes {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        pointer-events: none;
      }

      .shape {
        position: absolute;
        background: rgba(255,255,255,0.1);
        border-radius: 50%;
        animation: floatShape 8s ease-in-out infinite;
      }

      .shape:nth-child(1) {
        width: 60px;
        height: 60px;
        top: 10%;
        left: 10%;
        animation-delay: 0s;
      }

      .shape:nth-child(2) {
        width: 100px;
        height: 100px;
        top: 20%;
        right: 15%;
        animation-delay: 2s;
      }

      .shape:nth-child(3) {
        width: 40px;
        height: 40px;
        bottom: 15%;
        left: 20%;
        animation-delay: 4s;
      }

      .shape:nth-child(4) {
        width: 80px;
        height: 80px;
        bottom: 25%;
        right: 10%;
        animation-delay: 6s;
      }

      @keyframes floatShape {
        0%, 100% {
          transform: translateY(0px) rotate(0deg);
        }
        33% {
          transform: translateY(-30px) rotate(120deg);
        }
        66% {
          transform: translateY(15px) rotate(240deg);
        }
      }

      /* Stagger animation for logos */
      .award-item:nth-child(1) { transition-delay: 0.1s; }
      .award-item:nth-child(2) { transition-delay: 0.2s; }
      .award-item:nth-child(3) { transition-delay: 0.3s; }
      .award-item:nth-child(4) { transition-delay: 0.4s; }
      .award-item:nth-child(5) { transition-delay: 0.5s; }
      .award-item:nth-child(6) { transition-delay: 0.6s; }

      @media (max-width: 1024px) {
        .awards-logos {
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        
        .award-logo {
          width: 140px;
          height: 140px;
          padding: 20px;
        }
      }

      @media (max-width: 768px) {
        .awards-section {
          padding: 80px 20px;
        }

        .awards-title {
          font-size: 2.5rem;
          margin-bottom: 60px;
        }

        .awards-logos {
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
        }

        .award-logo {
          width: 120px;
          height: 120px;
          padding: 15px;
        }

        .award-glow {
          width: 140px;
          height: 140px;
        }
      }

      @media (max-width: 480px) {
        .awards-section {
          padding: 60px 15px;
        }

        .awards-title {
          font-size: 2rem;
          margin-bottom: 40px;
        }

        .awards-logos {
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .award-logo {
          width: 100px;
          height: 100px;
          padding: 12px;
        }

        .award-glow {
          width: 120px;
          height: 120px;
        }

        .shape:nth-child(1),
        .shape:nth-child(2),
        .shape:nth-child(3),
        .shape:nth-child(4) {
          display: none;
        }
      }

      @media (max-width: 360px) {
        .awards-logos {
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .award-logo {
          width: 120px;
          height: 120px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  const awards = [
    { src: "/images/1logo.webp", alt: "Award 1" },
    { src: "/images/2logo.png", alt: "Award 2" },
    { src: "/images/3logo.png", alt: "Award 3" },
    { src: "/images/4logo.webp", alt: "Award 4" },
    { src: "/images/5logo.png", alt: "Award 5" },
    { src: "/images/logo6.png", alt: "Award 6" },
  ];

  return (
    <div className="awards-section" ref={containerRef}>
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      
      <h2 className="awards-title">Awards & Recognition</h2>
      
      <div
        ref={logosRef}
        className={`awards-logos ${visible ? "visible" : ""}`}
      >
        {awards.map((award, index) => (
          <div key={index} className="award-item">
            <div className="award-glow"></div>
            <div className="award-pulse"></div>
            <img 
              src={award.src} 
              alt={award.alt} 
              className="award-logo" 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurAwards;