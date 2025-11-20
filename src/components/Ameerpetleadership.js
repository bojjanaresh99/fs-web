


// import React, { useEffect, useState } from "react";
// import leader1 from "../Images/sir-img.png";
// import leader2 from "../Images/sir-img.png";
// import leader3 from "../Images/sir-img.png";

// const teamMembers = [
//   {
//     name: "CSS REDDY",
//     role: "CEO",
//     image: leader1,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
//   {
//     name: "CSS REDDY",
//     role: "FOUNDER",
//     image: leader2,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
//   {
//     name: "CCS REDDY",
//     role: "MANAGER",
//     image: leader3,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
// ];

// const LeadershipSection = () => {
//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     const handleResize = () => setWindowWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const responsiveStyles = {
//     heading: {
//       ...styles.heading,
//       fontSize: windowWidth < 768 ? "1.8rem" : "2rem",
//     },
//     name: {
//       ...styles.name,
//       fontSize: windowWidth < 768 ? "18px" : "22px",
//     },
//     role: {
//       ...styles.role,
//       fontSize: windowWidth < 768 ? "16px" : "18px",
//     },
//     quote: {
//       ...styles.quote,
//       fontSize: windowWidth < 768 ? "16px" : "18px",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       <h2 style={responsiveStyles.heading}>LEADERSHIP</h2>
//       <div style={styles.cardGrid}>
//         {teamMembers.map((member, index) => (
//           <div
//             key={index}
//             style={styles.card}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-10px)";
//               e.currentTarget.style.boxShadow = "0 12px 20px rgba(0,0,0,0.2)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
//             }}
//           >
//             <div style={styles.imageWrapper}>
//               <img src={member.image} alt={member.name} style={styles.image} />
//             </div>
//             <h3 style={responsiveStyles.name}>{member.name}</h3>
//             <p style={responsiveStyles.role}>{member.role}</p>
//             <p style={responsiveStyles.quote}>"{member.quote}"</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const styles = {
//   // container: {
//   //   backgroundColor: "#95adb1",
//   //   textAlign: "center",
//   //   border: "2px solid #eb3d00",
//   //   borderRadius: "10px",
//   //   padding: "20px",
//   //   width: "100%",
//   //   maxWidth: "1200px",
//   //   margin: "25px auto",
//   //   height:"530px",
//   // },
//   container: {
//   backgroundImage: `url('/images/leader2.avif')`,
//   backgroundSize: "cover",
//   backgroundPosition: "center",
//   backgroundRepeat: "no-repeat",
//   textAlign: "center",
//   border: "2px solid #eb3d00",
//   borderRadius: "10px",
//   padding: "20px",
//   width: "100%",
//   maxWidth: "1200px",
//   margin: "25px auto",
//   height: "530px",
// },

//   heading: {
//     fontWeight: "bold",
//     color: "white",
//     marginBottom: "30px",
//   },
//   cardGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
//     gap: "20px",
//     maxWidth: "1200px",
//     margin: "0 auto",
//   },
//   card: {
//     backgroundColor: "#EB3D00",
//     border: "2px solid #EB3D00",
//     borderRadius: "12px",
//     padding: "20px",
//     transition: "all 0.3s ease",
//     color: "white",
//     width: "100%",
//     height: "360px", 
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "space-between", 
//     boxSizing: "border-box",
//   },
//   imageWrapper: {
//     width: "120px",
//     height: "120px",
//     borderRadius: "50%",
//     overflow: "hidden",
//     marginBottom: "15px",
//     border: "2px solid #EB3D00",
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     objectFit: "cover",
//     backgroundColor: "white",
//   },
//   name: {
//     fontWeight: "bold",
//     margin: "5px 0",
//     color: "white",
//     textAlign: "center",
//   },
//   role: {
//     color: "black",
//     fontWeight: "600",
//     margin: "5px 0",
//     textAlign: "center",
//   },
//   quote: {
//     color: "white",
//     marginTop: "10px",
//     textAlign: "center",
//   },
// };

// export default LeadershipSection;





// import React, { useEffect, useState } from "react";
// import leader1 from "../Images/sir-img.png";
// import leader2 from "../Images/sir-img.png";
// import leader3 from "../Images/sir-img.png";

// const teamMembers = [
//   {
//     name: "CSS REDDY",
//     role: "CEO",
//     image: leader1,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
//   {
//     name: "CSS REDDY",
//     role: "FOUNDER",
//     image: leader2,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
//   {
//     name: "CCS REDDY",
//     role: "MANAGER",
//     image: leader3,
//     quote: "Leading the future of food, one kitchen at a time.",
//   },
// ];

// const LeadershipSection = () => {
//   const [windowWidth, setWindowWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     const handleResize = () => setWindowWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const responsiveStyles = {
//     heading: {
//       ...styles.heading,
//       fontSize: windowWidth < 768 ? "1.8rem" : "2rem",
//     },
//     name: {
//       ...styles.name,
//       fontSize: windowWidth < 768 ? "16px" : "20px",
//     },
//     role: {
//       ...styles.role,
//       fontSize: windowWidth < 768 ? "14px" : "16px",
//     },
//     quote: {
//       ...styles.quote,
//       fontSize: windowWidth < 768 ? "14px" : "16px",
//     },
//     container: {
//       ...styles.container,
//       padding: windowWidth < 768 ? "15px 20px" : "20px 40px 20px 20px",
//       height: windowWidth < 768 ? "auto" : "530px",
//     },
//     cardGrid: {
//       ...styles.cardGrid,
//       flexDirection: windowWidth < 600 ? "column" : "row",
//       alignItems: windowWidth < 600 ? "center" : "flex-start",
//       gap: windowWidth < 600 ? "20px" : "15px",
//     },
//     card: {
//       ...styles.card,
//       width: windowWidth < 600 ? "100%" : "100%",
//       maxWidth: windowWidth < 600 ? "320px" : "250px",
//     },
//   };

//   return (
//     <div style={responsiveStyles.container}>
//       <h2 style={responsiveStyles.heading}>LEADERSHIP</h2>
//       <div style={responsiveStyles.cardGrid}>
//         {teamMembers.map((member, index) => (
//           <div
//             key={index}
//             style={responsiveStyles.card}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "translateY(-10px)";
//               e.currentTarget.style.boxShadow = "0 12px 20px rgba(0,0,0,0.2)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "translateY(0)";
//               e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
//             }}
//           >
//             <div style={styles.imageWrapper}>
//               <img src={member.image} alt={member.name} style={styles.image} />
//             </div>
//             <h3 style={responsiveStyles.name}>{member.name}</h3>
//             <p style={responsiveStyles.role}>{member.role}</p>
//             <p style={responsiveStyles.quote}>"{member.quote}"</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     backgroundImage: `url('/images/leader2.avif')`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//     backgroundRepeat: "no-repeat",
//     borderRadius: "10px",
//     padding: "20px 40px 20px 20px",
//     width: "100%",
//     maxWidth: "1200px",
//     margin: "25px auto",
//     height: "530px",
//     boxSizing: "border-box",
//   },
//   heading: {
//     fontWeight: "bold",
//     color: "white",
//     marginBottom: "30px",
//     textAlign: "center",
//   },
//   cardGrid: {
//     display: "flex",
//     flexWrap: "wrap",
//     justifyContent: "flex-start",
//     gap: "15px",
//   },
//   card: {
//     backgroundColor: "#EB3D00",
//     border: "2px solid #EB3D00",
//     borderRadius: "12px",
//     padding: "15px",
//     transition: "all 0.3s ease",
//     color: "white",
//     width: "100%",
//     maxWidth: "250px",
//     height: "300px",
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     justifyContent: "space-between",
//     boxSizing: "border-box",
//   },
//   imageWrapper: {
//     width: "100px",
//     height: "100px",
//     borderRadius: "50%",
//     overflow: "hidden",
//     marginBottom: "10px",
//   },
//   image: {
//     width: "100%",
//     height: "100%",
//     objectFit: "cover",
//     backgroundColor: "white",
//   },
//   name: {
//     fontWeight: "bold",
//     margin: "5px 0",
//     color: "white",
//     textAlign: "center",
//   },
//   role: {
//     color: "black",
//     fontWeight: "600",
//     margin: "5px 0",
//     textAlign: "center",
//   },
//   quote: {
//     color: "white",
//     marginTop: "10px",
//     textAlign: "center",
//   },
// };

// export default LeadershipSection;




import React, { useEffect, useState } from "react";


const teamMembers = [
  {
    name: "CSS REDDY",
    role: "CEO",
    // image: leader1,
    quote: "Leading the future of food, one kitchen at a time.",
  },
  {
    name: "CSS REDDY",
    role: "FOUNDER",
    // image: leader2,
    quote: "Leading the future of food, one kitchen at a time.",
  },
  {
    name: "CCS REDDY",
    role: "MANAGER",
    // image: leader3,
    quote: "Leading the future of food, one kitchen at a time.",
  },
];

const LeadershipSection = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const responsiveStyles = {
    heading: {
      ...styles.heading,
      fontSize: windowWidth < 768 ? "1.8rem" : "2rem",
    },
    name: {
      ...styles.name,
      fontSize: windowWidth < 768 ? "16px" : "20px",
    },
    role: {
      ...styles.role,
      fontSize: windowWidth < 768 ? "14px" : "16px",
    },
    quote: {
      ...styles.quote,
      fontSize: windowWidth < 768 ? "14px" : "16px",
    },
    container: {
      ...styles.container,
      padding: windowWidth < 768 ? "15px 20px" : "20px 40px 20px 20px",
      height: windowWidth < 768 ? "auto" : "530px",
    },
    cardGrid: {
      ...styles.cardGrid,
      flexDirection: windowWidth < 600 ? "column" : "row",
      alignItems: windowWidth < 600 ? "center" : "flex-start",
      gap: windowWidth < 600 ? "20px" : "15px",
      paddingLeft: windowWidth < 600 ? "0px" : "60px",
    },
    card: {
      ...styles.card,
      width: windowWidth < 600 ? "100%" : "100%",
      maxWidth: windowWidth < 600 ? "320px" : "250px",
    },
  };

  return (
    <div style={responsiveStyles.container}>
      <h2 style={responsiveStyles.heading}>LEADERSHIP</h2>
      <div style={responsiveStyles.cardGrid}>
        {teamMembers.map((member, index) => (
          <div
            key={index}
            style={responsiveStyles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 12px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }}
          >
            <div style={styles.imageWrapper}>
              <img src={member.image} alt={member.name} style={styles.image} />
            </div>
            <h3 style={responsiveStyles.name}>{member.name}</h3>
            <p style={responsiveStyles.role}>{member.role}</p>
            <p style={responsiveStyles.quote}>"{member.quote}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundImage: `url('/images/leader1.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "10px",
    padding: "20px 40px 20px 20px",
    width: "100%",
    maxWidth: "1200px",
    margin: "25px auto",
    height: "530px",
    boxSizing: "border-box",
  },
  heading: {
    fontWeight: "bold",
    color: "white",
    marginBottom: "60px",
    marginTop: "10px",
    textAlign: "center",
  },
  cardGrid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: "15px",
    paddingLeft: "60px",
  },
  card: {
    backgroundColor: "#EB3D00",
    border: "2px solid #EB3D00",
    borderRadius: "12px",
    padding: "15px",
    transition: "all 0.3s ease",
    color: "white",
    width: "100%",
    maxWidth: "250px",
    height: "300px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
  },
  imageWrapper: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    overflow: "hidden",
    marginBottom: "10px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    backgroundColor: "white",
  },
  name: {
    fontWeight: "bold",
    margin: "5px 0",
    color: "white",
    textAlign: "center",
  },
  role: {
    color: "black",
    fontWeight: "600",
    margin: "5px 0",
    textAlign: "center",
  },
  quote: {
    color: "white",
    marginTop: "10px",
    textAlign: "center",
  },
};

export default LeadershipSection;