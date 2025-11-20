// import React, { useEffect, useRef } from "react";
// import missionIcon from "../Images/mission3.png";
// import visionIcon from "../Images/vision.png";
// import valuesIcon from "../Images/values.png";

// const MissionVisionValues = () => {
//   const rowsRef = useRef([]);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .mvv-section {
//         width: 100%;
//         background-color: #eb3d00;
//         color: white;
//         padding: 50px 280px;
//         box-sizing: border-box;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//       }

//       .mvv-container {
//         max-width: 1200px;
//         width: 100%;
//         display: flex;
//         flex-direction: column;
//         gap: 70px;
//       }

//       .mvv-row {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         gap: 20px;
//         opacity: 0;
//         transform: translateY(50px);
//         transition: opacity 0.8s ease-out, transform 0.8s ease-out;
//       }

//       .mvv-row.visible {
//         opacity: 1;
//         transform: translateY(0);
//       }

//       .mvv-image {
//         flex: 1;
//         display: flex;
//         justify-content: center;
//       }

//       .mvv-image img {
//         width: 220px;
//         height: 220px;
//         object-fit: contain;
//       }

//       .mvv-content {
//         flex: 2;
//         text-align: left;
//       }

//       .mvv-content h3 {
//         font-size: 28px;
//         margin-bottom: 10px;
//         text-transform: uppercase;
//         color: white;
//       }

//       .mvv-divider {
//         width: 60px;
//         height: 4px;
//         background-color: white;
//         margin: 0 0 15px 0;
//       }

//       .mvv-content p {
//         font-size: 18px;
//         line-height: 1.7;
//         color: white;
//         margin: 0;
//         text-align: justify;
//       }

//       .mvv-row:nth-child(even) {
//         flex-direction: row-reverse;
//       }

//       @media (max-width: 768px) {
//         .mvv-row {
//           flex-direction: column !important;
//           text-align: center;
//         }
//         .mvv-content {
//           text-align: center;
//         }
//         .mvv-divider {
//           margin: 0 auto 15px auto;
//         }
//         .mvv-content p {
//           text-align: center;
//           padding: 0 10px;
//         }
//         .mvv-image img {
//           width: 180px;
//           height: 180px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     rowsRef.current.forEach((row) => {
//       if (row) observer.observe(row);
//     });

//     return () => {
//       document.head.removeChild(style);
//       rowsRef.current.forEach((row) => {
//         if (row) observer.unobserve(row);
//       });
//     };
//   }, []);

//   const rows = [
//     {
//       title: "Mission",
//       image: missionIcon,
//       text:
//         "Our mission at HFC is to deliver delicious, high-quality fried chicken that brings families and friends together. We strive to provide mouth-watering meals made from the freshest ingredients, ensuring every customer leaves with a smile and a full stomach.",
//     },
//     {
//       title: "Vision",
//       image: visionIcon,
//       text:
//         "Our vision is to become the most loved fried chicken brand across the nation, known for our authentic flavors, excellent service, and dedication to quality. We aim to create dining experiences that people cherish and share with others.",
//     },
//     {
//       title: "Values",
//       image: valuesIcon,
//       text:
//         "At HFC, we value integrity, customer satisfaction, quality ingredients, and community involvement. Every dish we serve reflects our passion for food and our commitment to delivering memorable experiences.",
//     },
//   ];

//   return (
//     <section className="mvv-section">
//       <div className="mvv-container">
//         {rows.map((item, index) => (
//           <div
//             key={index}
//             className="mvv-row"
//             ref={(el) => (rowsRef.current[index] = el)}
//           >
//             <div className="mvv-image">
//               <img src={item.image} alt={`${item.title} Icon`} />
//             </div>
//             <div className="mvv-content">
//               <h3>{item.title}</h3>
//               <div className="mvv-divider"></div>
//               <p>{item.text}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default MissionVisionValues;


// import React, { useEffect, useRef } from "react";
// import missionIcon from "../Images/mission3.png";
// import visionIcon from "../Images/vision.png";
// import valuesIcon from "../Images/values.png";

// const MissionVisionValues = () => {
//   const rowsRef = useRef([]);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .mvv-section {
//         width: 100%;
//         background-color: #16c4c4;
//         color: white;
//         padding: 50px 40px;
//         box-sizing: border-box;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//       }

//       .mvv-container {
//         max-width: 1200px;
//         width: 100%;
//         display: flex;
//         flex-direction: column;
//         gap: 70px;
//       }

//       .mvv-row {
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         gap: 30px;
//         opacity: 0;
//         transform: translateY(50px);
//         transition: opacity 0.8s ease-out, transform 0.8s ease-out;
//       }

//       .mvv-row.visible {
//         opacity: 1;
//         transform: translateY(0);
//       }

//       .mvv-image {
//         flex: 1;
//         display: flex;
//         justify-content: center;
//       }

//       .mvv-image img {
//         width: 220px;
//         height: 220px;
//         object-fit: contain;
//       }

//       .mvv-content {
//         flex: 2;
//         text-align: left;
//       }

//       .mvv-content h3 {
//         font-size: 28px;
//         margin-bottom: 10px;
//         text-transform: uppercase;
//         color: white;
//       }

//       .mvv-divider {
//         width: 60px;
//         height: 4px;
//         background-color: white;
//         margin: 0 0 15px 0;
//       }

//       .mvv-content p {
//         font-size: 18px;
//         line-height: 1.7;
//         color: white;
//         margin: 0;
//         text-align: justify;
//       }

//       .mvv-row:nth-child(even) {
//         flex-direction: row-reverse;
//       }

//       /* Responsive for tablets and smaller devices */
//       @media (max-width: 1024px) {
//         .mvv-section {
//           padding: 40px 20px;
//         }

//         .mvv-row {
//           gap: 20px;
//         }

//         .mvv-content h3 {
//           font-size: 24px;
//         }

//         .mvv-content p {
//           font-size: 16px;
//           text-align:justify;
//         }
//       }

//       /* Mobile Responsive */
//       @media (max-width: 768px) {
//         .mvv-section {
//           padding: 30px 15px;
//         }

//         .mvv-row {
//           flex-direction: column !important;
//           text-align: center;
//           gap: 30px;
//         }

//         .mvv-content {
//           text-align: center;
//           text-align:justify;
//         }

//         .mvv-divider {
//           margin: 0 auto 15px auto;
//         }

//         // .mvv-content p {
//         //   text-align: center;
//         //   padding: 0 10px;
//         // }

//         .mvv-image img {
//           width: 160px;
//           height: 160px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     rowsRef.current.forEach((row) => {
//       if (row) observer.observe(row);
//     });

//     return () => {
//       document.head.removeChild(style);
//       rowsRef.current.forEach((row) => {
//         if (row) observer.unobserve(row);
//       });
//     };
//   }, []);

//   const rows = [
//     {
//       title: "Our Commitments:",
//       image: missionIcon,
//       text: [
//         " Authentic regional naming for every seafood item",
//         " Freshness and quality assurance from shore to doorstep",
//         " Bilingual catalogs for easy customer understanding",
//         " Delivery expansion into new zones with verified logistics",
//         " Faith - driven service rooted in integrity and community care",
//       ]
//     },
//     {
//       title: "Vision",
//       image: visionIcon,
//       text:
//         "Our vision is to build a future where the richness of Andhra’s coastline reaches every household with trust and pride. We aim to become a leading name in the seafood industry by connecting traditional fishermen with modern markets through sustainable practices and transparent trade. By expanding our presence across South India and beyond, we aspire to celebrate coastal heritage while ensuring that every customer experiences seafood at its purest form. ",
//     },
//     {
//       title: "Values",
//       image: valuesIcon,
//       text:
//         "Our values are deeply rooted in honesty, sustainability, and community strength. We believe that true success comes from ethical sourcing and fair partnerships with local fishermen who form the backbone of our business. Every step we take reflects our commitment to quality, faith, and trust ensuring that customers receive not only the finest seafood but also the assurance of integrity behind every delivery. Through responsible practices and heartfelt service, we strive to uphold the standards that define ARK & ASR SEA FOODS. ",
//     },
//   ];

//   return (
//     <section className="mvv-section">
//       <div className="mvv-container">




//         {rows.map((item, index) => (
//           <div
//             key={index}
//             className="mvv-row"
//             ref={(el) => (rowsRef.current[index] = el)}
//           >
//             <div className="mvv-image">
//               <img src={item.image} alt={`${item.title} Icon`} />
//             </div>
//             <div className="mvv-content">
//               <h3>{item.title}</h3>
//               <div className="mvv-divider"></div>
//               <p>{item.text}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default MissionVisionValues;



import React, { useEffect, useRef } from "react";
import missionIcon from "../Images/mission3.png";
import visionIcon from "../Images/vision.png";
import valuesIcon from "../Images/values.png";

const MissionVisionValues = () => {
  const rowsRef = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .mvv-section {
        width: 100%;
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
        color: white;
        padding: 40px 10px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
        overflow: hidden;
       
      }

      .mvv-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        animation: slide 20s linear infinite;
      }

      @keyframes slide {
        from { transform: translateX(0); }
        to { transform: translateX(-60px); }
      }

      .mvv-container {
        max-width: 1200px;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 30px;
        position: relative;
        z-index: 2;
      }

      .mvv-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 50px;
        opacity: 0;
        transform: translateY(60px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .mvv-row.visible {
        opacity: 1;
        transform: translateY(0);
      }

      .mvv-image {
        flex: 1;
        display: flex;
        justify-content: center;
        position: relative;
      }

      .mvv-image::before {
        content: '';
        position: absolute;
        width: 120%;
        height: 120%;
        background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
        border-radius: 50%;
        animation: pulse 3s ease-in-out infinite;
      }

      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 0.5; }
        50% { transform: scale(1.1); opacity: 0.8; }
      }

      .mvv-image img {
        width: 200px;
        height: 200px;
        object-fit: contain;
        filter: drop-shadow(0 10px 20px rgba(0,0,0,0.3));
        transition: transform 0.5s ease;
        position: relative;
        z-index: 2;
      }

      .mvv-row:hover .mvv-image img {
        transform: scale(1.1) rotate(5deg);
      }

      .mvv-content {
        flex: 2;
        text-align: left;
        background: rgba(255,255,255,0.1);
        padding: 40px;
        border-radius: 20px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.2);
        transition: transform 0.3s ease;
      }

      .mvv-row:hover .mvv-content {
        transform: translateY(-5px);
      }

      .mvv-content h3 {
        font-size: 2.2rem;
        margin-bottom: 15px;
        text-transform: uppercase;
        color: #e0f7fa;
        font-weight: 700;
        background: linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .mvv-divider {
        width: 80px;
        height: 4px;
        background: linear-gradient(90deg, #16c4c4, #e0f7fa);
        margin: 0 0 25px 0;
        border-radius: 2px;
        position: relative;
        overflow: hidden;
      }

      .mvv-divider::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
        animation: shimmer 2s infinite;
      }

      @keyframes shimmer {
        0% { left: -100%; }
        100% { left: 100%; }
      }

      .mvv-content p, .mvv-content li {
        font-size: 1.1rem;
        line-height: 1.8;
        color: #e0f7fa;
        margin: 0;
        text-align: justify;
      }

      .mvv-content ul {
        margin: 15px 0;
        padding-left: 20px;
      }

      .mvv-content li {
        margin-bottom: 8px;
        position: relative;
        padding-left: 25px;
      }

      .mvv-content li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #16c4c4;
        font-weight: bold;
      }

      .mvv-row:nth-child(even) {
        flex-direction: row-reverse;
      }

      @media (max-width: 1024px) {
        .mvv-section {
          padding: 60px 20px;
        }

        .mvv-row {
          gap: 30px;
        }

        .mvv-content h3 {
          font-size: 1.8rem;
        }

        .mvv-content p {
          font-size: 1rem;
        }
      }

      @media (max-width: 768px) {
        .mvv-section {
          padding: 40px 15px;
        }

        .mvv-row {
          flex-direction: column !important;
          text-align: center;
          gap: 30px;
        }

        .mvv-content {
          text-align: justify;
          padding: 30px 20px;
        }

        .mvv-divider {
          margin: 0 auto 25px auto;
        }

        .mvv-image img {
          width: 150px;
          height: 150px;
        }
      }
    `;
    document.head.appendChild(style);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    rowsRef.current.forEach((row) => {
      if (row) observer.observe(row);
    });

    return () => {
      document.head.removeChild(style);
      rowsRef.current.forEach((row) => {
        if (row) observer.unobserve(row);
      });
    };
  }, []);

  const rows = [
    {
      title: "Our Commitments",
      image: missionIcon,
      text: [
        "Authentic regional naming for every seafood item",
        "Freshness and quality assurance from shore to doorstep",
        "Bilingual catalogs for easy customer understanding",
        "Delivery expansion into new zones with verified logistics",
        "Faith-driven service rooted in integrity and community care",
      ]
    },
    {
      title: "Vision",
      image: visionIcon,
      text: "Our vision is to build a future where the richness of Andhra's coastline reaches every household with trust and pride. We aim to become a leading name in the seafood industry by connecting traditional fishermen with modern markets through sustainable practices and transparent trade.",
    },
    {
      title: "Values",
      image: valuesIcon,
      text: "Our values are deeply rooted in honesty, sustainability, and community strength. We believe that true success comes from ethical sourcing and fair partnerships with local fishermen who form the backbone of our business.",
    },
  ];

  return (
    <section className="mvv-section" ref={containerRef}>
      <div className="mvv-container">
        {rows.map((item, index) => (
          <div
            key={index}
            className="mvv-row"
            ref={(el) => (rowsRef.current[index] = el)}
          >
            <div className="mvv-image">
              <img src={item.image} alt={`${item.title} Icon`} />
            </div>
            <div className="mvv-content">
              <h3>{item.title}</h3>
              <div className="mvv-divider"></div>
              {Array.isArray(item.text) ? (
                <ul>
                  {item.text.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p>{item.text}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MissionVisionValues;