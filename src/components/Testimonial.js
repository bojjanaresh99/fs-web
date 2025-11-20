import React from "react";

const FoodReviews = () => {
  const reviews = [
    {
      name: "Ram",
      image: "/images/testimonial.avif",
      text: "Absolutely loved the crispy chicken! Fresh and flavorful.",
    },
    {
      name: "Paul Scavo",
      image: "/images/testimonial.avif",
      text: "Great taste and quick service. Would definitely order again.",
    },
    {
      name: "Nick Cave",
      image: "/images/testimonial.avif",
      text: "The biryani was perfectly spiced and portioned. 5 stars!",
    },
    {
      name: "Maya Singh",
      image: "/images/testimonial.avif",
      text: "Delicious food and very hygienic packaging.",
    },
    {
      name: "Ravi Kumar",
      image: "/images/testimonial.avif",
      text: "Paneer wrap was a treat! Soft and tasty.",
    },
    {
      name: "Anita Joseph",
      image: "/images/testimonial.avif",
      text: "Tried the thali — excellent value and taste.",
    },
  ];

  return (
    <div style={styles.wrapper}>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .review-card:hover {
          transform: scale(1.05);
          border-color: #00ffc8;
          // box-shadow: 0 12px 24px rgba(0, 0, 0, 0.4);
        }
        @media (max-width: 768px) {
          .review-card {
            width: 80vw !important;
          }
        }
      `}</style>
      <h2 style={styles.heading}>What People Say</h2>
      <p style={styles.subText}>
        {/* See what our customers think about our food! */}
      </p>
      <div style={styles.slider}>
        <div style={styles.track}>
          {[...reviews, ...reviews].map((rev, index) => (
            <div className="review-card" key={index} style={styles.card}>
              <div style={styles.quote}>&ldquo;</div>
              <p style={styles.text}>{rev.text}</p>
              <img src={rev.image} alt={rev.name} style={styles.image} />
              <h4 style={styles.name}>{rev.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    padding: "40px 10px",
    backgroundColor: "white",
    textAlign: "center",
    fontFamily: "sans-serif",
    overflow: "hidden",
    maxwidth:"1200px",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#eb3d00",
  },
  subText: {
    fontSize: "22px",
    color: "#eb3d00",
    marginBottom: "30px",
  },
  slider: {
    overflow: "hidden",
    width: "100%",
  },
  track: {
    display: "flex",
    animation: "scroll 30s linear infinite",                          
    width: "max-content",
    paddingTop:'20px',
    height:'400px',
  },
  card: {
    width: "300px",
    minWidth: "300px",      
    margin: "0 10px", 
    background: "white",
    border: "2px solid black",
    borderRadius: "20px",
    padding: "20px",
    // boxShadow: "0 8px 16px rgba(0, 0, 0, 0.3)",
    textAlign: "center",
    boxSizing: "border-box",
    transition: "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
    height: "300px",
  },
  quote: {
    fontSize: "50px",
    color: "#eb3d00",
    marginBottom: "-30px",
  },
  text: {
    fontSize: "18px",
    color: "#eb3d00",
    marginBottom: "20px",
    minHeight: "60px",
  },
  image: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  },
  name: {
    fontWeight: "bold",
    fontSize: "18px",
    margin: "0",
    color: "#eb3d00",
  },
};

export default FoodReviews;
