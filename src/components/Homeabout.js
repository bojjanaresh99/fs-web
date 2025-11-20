// import React, { useState } from "react";
// import foodImg from "./chefhome.jpg";

// const AboutSection = () => {
//   const [showMore, setShowMore] = useState(false);

//   const handleToggle = () => {
//     setShowMore(!showMore);
//   };

//   return (
//     <div style={styles.container} className="about-section-container">
//       <img
//         src={foodImg}
//         alt="Good Food"
//         style={styles.image}
//         className="about-section-image"
//       />

//       <div style={styles.textSection} className="about-section-text">
//         <p style={styles.title}>About Our Restaurant</p>

//         <h2 style={styles.heading}>
//           We Provide Good Food <br /> For Your Family!
//         </h2>

//         <p style={styles.paragraph}>
//           Welcome to HFC Hunger Fried Chicken, where flavor meets finger-lickin&#39; goodness!
//           Our secret recipe is a game-changer—crispy on the outside, juicy on the inside,
//           and packed with mouth-watering spices that leave you craving for more.
//         </p>

//         <p style={styles.paragraph}>
//           We are dedicated to providing high-quality services to make your daily life simpler.
//           Our platform is built on trust, commitment, and excellence.
//           Every dish is prepared with love, using the freshest ingredients and cooked to perfection.
//         </p>

//         {showMore && (
//           <>
//             <p style={styles.paragraph}>
//               At HFC, we believe that great food brings people together. Whether it's a family gathering,
//               a quick lunch, or a late-night snack, our menu offers something for everyone—ranging from
//               classic fried chicken, burgers, and pizzas to delicious milkshakes and veggie delights.
//             </p>
//             <p style={styles.paragraph}>
//               We are not just about food, we’re about creating moments of happiness and satisfaction.
//               Our friendly staff, cozy atmosphere, and affordable prices ensure you’ll leave with a smile.
//               Whether you dine in, take away, or order online, we promise fast service and unbeatable taste.
//             </p>
//             <p style={styles.paragraph}>
//               👉 Join us and experience the HFC difference today!<br />
//               👉 Because when you’re hungry, HFC is the answer!
//             </p>
//           </>
//         )}

//         <button
//           style={styles.button}
//           onClick={handleToggle}
//           onMouseOver={(e) => {
//             e.target.style.background = "#ff6600";
//             e.target.style.color = "#fff";
//           }}
//           onMouseOut={(e) => {
//             e.target.style.background = "transparent";
//             e.target.style.color = "white";
//           }}
//           className="about-section-button"
//         >
//           {showMore ? "View Less" : "Read More"}
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     gap: "50px",
//     padding: "40px 20px",
//     width: "100%",
//     minHeight: "600px",
//     backgroundColor: "#eb3d00",
//     flexWrap: "wrap",
//     boxSizing: "border-box",
//   },
//   image: {
//     width: "450px",
//     maxWidth: "100%",
//     borderRadius: "8px",
//     objectFit: "cover",
//     height: "500px",
//   },
//   textSection: {
//     flex: 1,
//     minWidth: "300px",
//   },
//   title: {
//     color: "white",
//     fontSize: "32px",
//     marginBottom: "10px",
//     fontWeight: 500,
//   },
//   heading: {
//     fontSize: "24px",
//     fontWeight: "bold",
//     margin: "10px 0",
//     color: "black",
//     lineHeight: "1.4",
//   },
//   paragraph: {
//     fontSize: "16px",
//     color: "white",
//     lineHeight: "1.8",
//     margin: "10px 0",
//   },
//   button: {
//     padding: "12px 30px",
//     border: "1px solid white",
//     background: "transparent",
//     color: "white",
//     borderRadius: "4px",
//     cursor: "pointer",
//     fontSize: "16px",
//     transition: "all 0.3s ease",
//   },
// };

// // Media query styles for mobile responsiveness
// const responsiveStyle = `
//   @media (max-width: 768px) {
//     .about-section-container {
//       flex-direction: column;
//       padding: 20px;
//       text-align: center;
//       min-height: auto;
//     }
//     .about-section-image {
//       width: 100% !important;
//       max-width: 300px !important;
//       height: auto !important;
//       margin-bottom: 20px;
//     }
//     .about-section-text h2 {
//       font-size: 20px !important;
//     }
//     .about-section-text p {
//       font-size: 14px !important;
//     }
//     .about-section-button {
//       font-size: 14px !important;
//       padding: 10px 20px !important;
//     }
//   }
// `;

// if (typeof window !== "undefined") {
//   const styleSheet = document.createElement("style");
//   styleSheet.type = "text/css";
//   styleSheet.innerText = responsiveStyle;
//   document.head.appendChild(styleSheet);
// }

// export default AboutSection;




import React, { useState } from "react";
import foodImg from "./chefhome.jpg";

const AboutSection = () => {
  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    setShowMore(!showMore);
  };

  return (
    <div style={styles.container} className="about-section-container">
      <img
        src={foodImg}
        alt="Good Food"
        style={styles.image}
        className="about-section-image"
      />

      <div style={styles.textSection} className="about-section-text">
        <p style={styles.title}>About Our Restaurant</p>

        <h2 style={styles.heading}>
          We Provide Good Food <br /> For Your Family!
        </h2>

        <p style={styles.paragraph}>
          Welcome to HFC Hunger Fried Chicken, where flavor meets finger-lickin&#39; goodness!
          Our secret recipe is a game-changer—crispy on the outside, juicy on the inside,
          and packed with mouth-watering spices that leave you craving for more.
        </p>

        <p style={styles.paragraph}>
          We are dedicated to providing high-quality services to make your daily life simpler.
          Our platform is built on trust, commitment, and excellence. Every dish is prepared with love,
          using the freshest ingredients and cooked to perfection.
        </p>

        {showMore && (
          <>
            <p style={styles.paragraph}>
              At HFC, we believe that great food brings people together. Whether it's a family gathering,
              a quick lunch, or a late-night snack, our menu offers something for everyone—ranging from
              classic fried chicken, burgers, and pizzas to delicious milkshakes and veggie delights.
            </p>
            <p style={styles.paragraph}>
              We are not just about food, we’re about creating moments of happiness and satisfaction.
              Our friendly staff, cozy atmosphere, and affordable prices ensure you’ll leave with a smile.
              Whether you dine in, take away, or order online, we promise fast service and unbeatable taste.
            </p>
            <p style={styles.paragraph}>
              👉 Join us and experience the HFC difference today!<br />
              👉 Because when you’re hungry, HFC is the answer!
            </p>
          </>
        )}

        <button
          style={styles.button}
          onClick={handleToggle}
          onMouseOver={(e) => {
            e.target.style.background = "#ff6600";
            e.target.style.color = "#fff";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "white";
          }}
          className="about-section-button"
        >
          {showMore ? "View Less" : "Read More"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "50px",
    padding: "40px 20px",
    width: "100%",
     width: "100vw",
    minHeight: "600px",
    backgroundColor: "#eb3d00",
    flexWrap: "wrap",
    boxSizing: "border-box",
  },
  image: {
    width: "450px",
    maxWidth: "100%",
    borderRadius: "8px",
    objectFit: "cover",
    height: "500px",
  },
  textSection: {
    flex: 1,
    minWidth: "300px",
    maxWidth: "600px",
    textAlign: "center", // Centers heading and button
  },
  title: {
    color: "white",
    fontSize: "32px",
    marginBottom: "10px",
    fontWeight: 500,
  },
  heading: {
    fontSize: "22px",
    fontWeight: "bold",
    margin: "10px 0",
    color: "black",
    lineHeight: "1.4",
  },
  paragraph: {
    fontSize: "18px",
    color: "white",
    lineHeight: "1.8",
    margin: "10px 0",
    textAlign: "justify", // ✅ Justify paragraph text
  },
  button: {
    padding: "12px 30px",
    border: "1px solid white",
    background: "transparent",
    color: "white",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "18px",
    transition: "all 0.3s ease",
  },
};

// Media query styles for full mobile responsiveness
const responsiveStyle = `
  @media (max-width: 768px) {
    .about-section-container {
      flex-direction: column;
      padding: 20px;
      text-align: center;
      min-height: auto;
    }
    .about-section-image {
      width: 100% !important;
      max-width: 300px !important;
      height: auto !important;
      margin-bottom: 20px;
    }
    .about-section-text h2 {
      font-size: 20px !important;
    }
    .about-section-text p {
      font-size: 14px !important;
      text-align: justify !important; /* Keep justified even on mobile */
    }
    .about-section-button {
      font-size: 14px !important;
      padding: 10px 20px !important;
    }
  }
`;

if (typeof window !== "undefined") {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = responsiveStyle;
  document.head.appendChild(styleSheet);
}

export default AboutSection;
