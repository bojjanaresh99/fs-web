import React from "react";

const FeaturesSection = () => {
  const features = [
    {
      img: "/images/images.png",
      title: "Menu variations",
      desc: "All of our menu items are inspired ",
    },
    {
      img: "/download.png",
      title: "Cooking warm",
      desc: "For pre-heating plates and keeping food warm",
    },
    {
      img: "/images/images.jpg",
      title: "Best chef",
      desc: "Chefs are professionals responsible for preparing and food",
    },
    {
      img: "/images/burger.jpg",
      title: "Fast food",
      desc: "Fast food is a strong priority placed on speed of service.",
    },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.heading}>
        <p style={styles.subHeading}>FEATURES</p>
       
      </div>

      {/* Flex Row */}
      <div style={styles.row}>
        {features.map((feature, index) => (
          <div key={index} style={styles.card}>
            <img src={feature.img} alt={feature.title} style={styles.icon} />
            <h3 style={styles.title}>{feature.title}</h3>
            <p style={styles.desc}>{feature.desc}</p>
            <a href="#" style={styles.link}>Learn More &rarr;</a>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
 container: {
  width: "100vw",
  height: "550px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center", 
  alignItems: "center",   
  padding: "20px",
  backgroundColor: "white",
  boxSizing: "border-box",
  overflow: "hidden",
  position: "relative",
},

  heading: {
    marginBottom: "-70px",
    paddingLeft:"40px",
  },
  subHeading: {
    color: "#e25c47",
     fontSize: "36px",
    letterSpacing: "4px",
    fontWeight: "700",
    marginBottom: "0px",
    marginTop:"10px",
  },
  mainHeading: {
    fontSize: "25px",
    fontWeight: "500",
    color: "#000",
    margin: 0,
    marginBottom:"-50Px",
  },
  row: {
    display: "flex",
    justifyContent: "center",
     alignItems: "center",
    gap: "30px",
    flexWrap: "wrap", // Keep cards in one row
    // overflowX: "auto",   // Enable scroll on small screens
    padding: "20px ",
     flexGrow: 1,
  },
  card: {
  minWidth: "250px",
  maxWidth: "280px",
  backgroundColor: "#e25c47",
  padding: "20px",
  borderRadius: "20px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "250px", // Add this to equalize card height
  boxSizing: "border-box",
},
  icon: {
    width: "95px",
    height: "97px",
    objectFit:"cover",
    marginBottom: "30px",
    borderRadius: "50%",
    // backgroundColor: "#f5f5f5",
    // padding: "10px",
    marginTop:"-57px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    margin: "10px 0 5px",
    color: "black",
  },
 desc: {
  color: "white",
  fontSize: "18px",
  marginBottom: "15px",
  minHeight: "60px", // Optional: Helps force uniformity
  textAlign: "center",
},
  link: {
    color: "white",
    fontWeight: "600",
    fontSize: "14px",
    textDecoration: "none",
  },
};

export default FeaturesSection;
