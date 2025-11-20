

import React, { useEffect, useState } from "react";
import leader1 from "../Images/seafood/ceo3.jpg";
import leader2 from "../Images/seafood/ceo5.jpg";


const teamMembers = [
  {
    name: "Rithvi Bommidi",
    role: "CEO",
    image: leader1,
    quote: "Leading with passion and commitment to bring the finest seafood to your table.",
  },
  {
    name: "Bommidi Satyanarayana",
    role: "FOUNDER",
    image: leader2,
    quote: "Building bridges between coastal traditions and modern culinary experiences.",
  },
];

const LeadershipSection = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    // Intersection Observer for card animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            setVisibleCards(prev => [...prev, parseInt(index)]);
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll('.leader-card').forEach(card => {
      observer.observe(card);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);



  const styles = {
    container: {
      background: "linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%)",
      backgroundSize: "400% 400%",
      animation: "gradientShift 8s ease infinite",
      padding: "60px 40px",
      width: "100%",
      height:"auto",
      margin: "0px auto",
      minHeight: "600px",
      boxSizing: "border-box",
      position: "relative",
      overflow: "hidden",
    },
    heading: {
      fontWeight: "800",
      color: "white",
      marginBottom: "40px",
      marginTop: "0",
      textAlign: "center",
      textShadow: "0 4px 8px rgba(0,0,0,0.3)",
      background: "linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    cardGrid: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "stretch",
      gap: "40px",
      width: "100%",
    },
    card: {
      background: "rgba(255, 255, 255, 0.1)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      borderRadius: "20px",
      padding: "30px 20px",
      transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
      color: "white",
      width: "calc(50% - 20px)",
      maxWidth: "380px",
      minHeight: "380px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box",
      position: "relative",
      overflow: "hidden",
    },
   imageWrapper: {
  width: "220px",
  height: "220px",
  borderRadius: "12%",
  overflow: "hidden",
  marginBottom: "25px",
  border: "5px solid rgba(255,255,255,0.5)",
  position: "relative",
  zIndex: "2",
},

    image: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },
    name: {
      fontWeight: "700",
      margin: "10px 0 5px",
      color: "white",
      textAlign: "center",
      fontSize: "1.3rem",
      textShadow: "0 2px 4px rgba(0,0,0,0.3)",
    },
    role: {
      color: "#e0f7fa",
      fontWeight: "600",
      margin: "5px 0 15px",
      textAlign: "center",
      fontSize: "1rem",
    },
    quote: {
      color: "#e0f7fa",
      marginTop: "1px",
      textAlign: "center",
      fontStyle: "italic",
      lineHeight: "1.5",
      fontSize: "0.95rem",
    },
  };

  const responsiveStyles = {
    container: {
      ...styles.container,
      padding: windowWidth < 768 ? "40px 20px" : "30px 0px",
      minHeight: windowWidth < 768 ? "auto" : "600px",
    },
    heading: {
      ...styles.heading,
      fontSize: windowWidth < 768 ? "2.2rem" : "3rem",
    },
    cardGrid: {
      ...styles.cardGrid,
      gap: windowWidth < 768 ? "30px" : "40px",
      flexDirection: windowWidth < 600 ? "column" : "row",
    },
    card: {
      ...styles.card,
      width: windowWidth < 600 ? "100%" : "calc(50% - 20px)",
      maxWidth: windowWidth < 600 ? "320px" : "280px",
      opacity: 0,
      transform: "translateY(50px) scale(0.9)",
    },
  };



  return (
    <>



      <div style={responsiveStyles.container}>
        <h2 style={responsiveStyles.heading}>LEADERSHIP</h2>
        <div style={responsiveStyles.cardGrid}>
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`leader-card ${visibleCards.includes(index) ? 'visible' : ''}`}
              style={{
                ...responsiveStyles.card,
                transitionDelay: `${index * 0.2}s`
              }}
              data-index={index}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
              }}
              onMouseLeave={(e) => {
                if (visibleCards.includes(index)) {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                }
              }}
            >
              <div className="image-wrapper" style={styles.imageWrapper}>
                <img src={member.image} alt={member.name} style={styles.image} />
              </div>
              <h3 style={styles.name}>{member.name}</h3>
              <p style={styles.role}>{member.role}</p>
              <p style={styles.quote}>"{member.quote}"</p>
            </div>
          ))}
        </div>
      </div>
      <style>
        {`
      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .leader-card.visible {
        opacity: 1 !important;
        transform: translateY(0) scale(1) !important;
      }

      .leader-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        transition: left 0.5s ease;
      }

      .leader-card:hover::before {
        left: 100%;
      }

      .leader-card:hover {
        transform: translateY(-10px) scale(1.02) !important;
        box-shadow: 0 20px 40px rgba(0,0,0,0.3);
      }

      .leader-card:hover .image-wrapper img {
        transform: scale(1.1);
      }

      .image-wrapper {
        position: relative;
      }

      .image-wrapper::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 50%;
        transform: translateX(-50%);
        width: 50px;
        height: 3px;
        background: linear-gradient(90deg, #16c4c4, #e0f7fa);
        border-radius: 2px;
        transition: width 0.3s ease;
      }

      .leader-card:hover .image-wrapper::after {
        width: 80px;
      }
    `}
      </style>
    </>
  );
};

export default LeadershipSection;