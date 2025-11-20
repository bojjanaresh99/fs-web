// import React, { useEffect } from "react";

// const ChefIntroSection = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       @media (max-width: 768px) {
//         .chef-container {
//           flex-direction: column;
//           padding: 30px 20px;
          
//         }
//         .chef-left, .chef-right {
//           margin-left: 0 !important;
//           max-width: 100% !important;
//         }
//         .chef-img {
//           width: 200px !important;
//           height: auto !important;
//           padding-top:270px;
//         }
//         .chef-right {
//           padding: 10px !important;
//           text-align: center;
//         }
//         .chef-subheading {
//           font-size: 24px !important;
//         }
//         .chef-heading {
//           font-size: 20px !important;
//         }
//         .chef-text {
//           font-size: 16px !important;
//         }
//         .chef-button {
//           width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="chef-container" style={styles.container}>
//       <div className="chef-left" style={styles.left}>
//         <img src="/images/cook.png" alt="Chef" className="chef-img" style={styles.chefImg} />
//       </div>

//       <div className="chef-right" style={styles.right}>
//         <p className="chef-subheading" style={styles.subheading}>COOK WITH US</p>
//         <h2 className="chef-heading" style={styles.heading}>Cooking together with the expert.</h2>
//         <p className="chef-text" style={styles.text}>
//           Spend a rewarding forty five minutes with our chefs to learn simple yet fun recipes from healthy salads and granola bars to fun cookies and hearty soups and more.
//           Guests are requested to make reservations 48 hours in advance.
//         </p>
//         <p className="chef-text" style={styles.text}>
//           Unleash your inner chef and explore the art of cooking with us! Whether you're a beginner learning the basics or a food enthusiast eager to master global cuisines,
//           our kitchen is your classroom. Join hands-on sessions, discover secret techniques, and create mouthwatering dishes that bring people together.
//           Let’s make cooking fun, flavorful, and fulfilling — one recipe at a time!
//         </p>
//         <button className="chef-button" style={styles.button}>Learn More</button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     flexWrap: "wrap",
//     padding: "50px 30px",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor:"#e8f4fc",
//   },
//   left: {
//     position: "relative",
//     flex: "1 1 400px",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     minHeight: "400px",
//     marginBottom: "20px",
//   },
//   chefImg: {
//     width: "560px",
//     height: "600px",
//     zIndex: 1,
//     borderRadius: "10px",
//   },
//   right: {
//     flex: "1 1 400px",
//     padding: "20px",
//     maxWidth: "600px",
//     marginLeft: "90px",
//   },
//   subheading: {
//     color: "#e25c47",
//     letterSpacing: "4px",
//     fontWeight: "bold",
//     marginBottom: "10px",
//     fontSize: "32px",
//   },
//   heading: {
//     fontSize: "26px",
//     fontWeight: 500,
//     marginBottom: "20px",
//     color: "black",
//   },
//   text: {
//     color: "black",
//     fontSize: "16px",
//     lineHeight: "1.6",
//     marginBottom: "15px",
//   },
//   button: {
//     backgroundColor: "#e25c47",
//     color: "#fff",
//     border: "none",
//     padding: "12px 25px",
//     fontSize: "16px",
//     borderRadius: "30px",
//     cursor: "pointer",
//   },
// };

// export default ChefIntroSection;

import React, { useEffect, useState } from 'react';

const StatsSection = () => {
  const styles = {
    outerWrapper: {
      backgroundColor: '#eb3d00',
      padding: '40px 20px',
      display: 'flex',
      justifyContent: 'center',
    },
    container: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      maxWidth: '1200px',
      width: '100%',
      gap: '20px',
    },
    card: {
      flex: '1 1 calc(33.333% - 20px)',
      backgroundColor: '#fff',
      padding: '30px 20px',
      textAlign: 'center',
      borderRadius: '10px',
      // boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      border: '2px solid black',
      animation: 'slideDown 0.8s ease forwards',
      opacity: 0, 
    },
    number: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#111',
      marginBottom: '10px',
    },
    label: {
      fontSize: '18px',
      color: 'black',
    },
  };

  const stats = [
    { number: 147, suffix: '+', label: "Outlet's" },
    { number: 1000, suffix: '+', label: 'dishes' },
    { number: 100, suffix: '+', label: 'Crispies' },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const durations = stats.map(() => 1000);
    const steps = 50;

    stats.forEach((stat, i) => {
      let current = 0;
      const increment = stat.number / steps;

      const interval = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          current = stat.number;
          clearInterval(interval);
        }

        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[i] = Math.round(current);
          return newCounts;
        });
      }, durations[i] / steps);
    });
  }, []);

  return (
    <div style={styles.outerWrapper}>
      <style>{`
        @keyframes slideDown {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive for tablets and mobiles */
        @media (max-width: 768px) {
          .stat-card {
            flex: 1 1 100% !important;
          }
        }
      `}</style>

      <div style={styles.container}>
        {stats.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            style={{
              ...styles.card,
              animationDelay: `${index * 0.3}s`, 
            }}
          >
            <div style={styles.number}>
              {counts[index]}
              {stat.suffix}
            </div>
            <div style={styles.label}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
