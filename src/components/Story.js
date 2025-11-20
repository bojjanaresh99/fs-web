// import React from "react";
// import foodImage from "../Images/food_plate.png";

// const OurStorySection = () => {
//   return (
//     <div style={styles.section}>
//       <div style={styles.contentWrapper}>
//         <div style={styles.textSection}>
//           <h2 style={styles.heading}>Our Story</h2>
//           <p style={styles.paragraph}>
//             Welcome to <strong>HFC - Hunger Fried Chicken</strong>, where crispy cravings meet culinary passion! Founded with a mission to serve the juiciest, most flavorful fried chicken, HFC blends secret spices with traditional techniques to create a memorable dining experience.
//           </p>
//           <p style={styles.paragraph}>
//             From humble beginnings, we’ve grown into a favorite spot for chicken lovers. Whether it's our signature crispy chicken, tender wings, or hearty burgers, we make every meal a celebration of taste and quality.
//           </p>
        
//         </div>
//         <div style={styles.imageSection}>
//           <img src={foodImage} alt="Delicious Food" style={styles.image} />
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   section: {
//     padding: "20px 20px",
//     backgroundColor: "#fff",
//   },
//   contentWrapper: {
//     display: "flex",
//     flexWrap: "wrap",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   textSection: {
//     flex: "1 1 400px",
//     maxWidth: "600px",
//     padding: "20px",
//     paddingLeft:"30px",
//   },
//   heading: {
//     fontSize: "32px",
//     marginBottom: "20px",
//     fontWeight: "bold",
//     color: "#EB3D00",
//   },
//   paragraph: {
//     fontSize: "18px",
//     lineHeight: "1.6",
//     marginBottom: "15px",
//     color: "black",
//   },
//   stats: {
//     display: "flex",
//     flexWrap: "wrap",
//     gap: "20px",
//     marginTop: "20px",
//   },
//   statBox: {
//     backgroundColor: "#f8f8f8",
//     padding: "15px 20px",
//     borderRadius: "10px",
//     textAlign: "center",
//     flex: "1 1 100px",
//   },
//   statNumber: {
//     fontSize: "24px",
//     fontWeight: "bold",
//     color: "#d35400",
//   },
//   statLabel: {
//     fontSize: "14px",
//     color: "#777",
//   },
//   imageSection: {
//     flex: "1 1 400px",
//     padding: "20px",
//     textAlign: "center",
//   },
//   image: {
//     maxWidth: "100%",
//     borderRadius: "15px",
//     height:"500px",
//   },
// };

// export default OurStorySection;





import React from "react";
import foodImage from "../Images/food_plate.png";

const OurStorySection = () => {
  return (
    <div style={styles.section}>
      <div style={styles.contentWrapper}>
        <div style={styles.textSection}>
          <h2 style={styles.heading}>Our Story</h2>
          <p style={styles.paragraph}>
            Welcome to <strong>HFC - Hunger Fried Chicken</strong>, where crispy cravings meet culinary passion! Founded with a mission to serve the juiciest, most flavorful fried chicken, HFC blends secret spices with traditional techniques to create a memorable dining experience.
          </p>
          <p style={styles.paragraph}>
            From humble beginnings, we’ve grown into a favorite spot for chicken lovers. Whether it's our signature crispy chicken, tender wings, or hearty burgers, we make every meal a celebration of taste and quality.
          </p>
        </div>
        <div style={styles.imageSection}>
          <img src={foodImage} alt="Delicious Food" style={styles.image} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  section: {
    padding: "40px 20px",
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "center",
  },
  contentWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
    flexWrap: "wrap",
    maxWidth: "1000px",
  },
  textSection: {
    flex: "1 1 400px",
    minWidth: "250px",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#EB3D00",
  },
  paragraph: {
    fontSize: "18px",
    lineHeight: "1.6",
    marginBottom: "15px",
    color: "black",
  },
  imageSection: {
    flex: "0 1 auto",
  },
  image: {
    width: "300px",
    borderRadius: "15px",
  },
};

export default OurStorySection;
