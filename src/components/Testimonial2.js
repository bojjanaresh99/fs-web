import React, { useState, useEffect } from "react";

const FoodReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Alice Brown",
      location: "New York",
      photo:
        "https://randomuser.me/api/portraits/women/68.jpg",
      stars: 5,
      review:
        "This dish was absolutely delicious! Fresh ingredients and bursting with flavor. Highly recommend trying it.",
    },
    {
      id: 2,
      name: "Carlos Rivera",
      location: "Los Angeles",
      photo:
        "https://randomuser.me/api/portraits/men/32.jpg",
      stars: 4,
      review:
        "Loved the spice level and the presentation. Could be a bit hotter, but overall a great experience.",
    },
    {
      id: 3,
      name: "Emily Watson",
      location: "Chicago",
      photo:
        "https://randomuser.me/api/portraits/women/45.jpg",
      stars: 5,
      review:
        "Absolutely the best food I’ve tried recently. The taste was incredible, and the service was top-notch.",
    },
    {
      id: 4,
      name: "James Lee",
      location: "Houston",
      photo:
        "https://randomuser.me/api/portraits/men/54.jpg",
      stars: 3,
      review:
        "Food was good, but the portion size was a bit small for the price. Will try other dishes next time.",
    },
  ];

  // Group reviews into slides of 2 items each
  const slides = [];
  for (let i = 0; i < reviews.length; i += 2) {
    slides.push(reviews.slice(i, i + 2));
  }

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const styles = {
    section: {
      backgroundColor: "#fff5eb",
      padding: "60px 20px",
      textAlign: "center",
      overflow: "hidden",
    },
    headingSmall: {
      color: "#eb3d00",
      letterSpacing: "2px",
      fontWeight: "bold",
      textTransform: "uppercase",
      fontSize: "14px",
      marginBottom: "10px",
    },
    headingMain: {
      fontSize: "36px",
      fontWeight: "bold",
      fontStyle: "italic",
      marginBottom: "40px",
      color: "#000",
    },
    sliderWrapper: {
      display: "flex",
      transition: "transform 0.8s ease-in-out",
      width: `${slides.length * 100}%`,
      transform: `translateX(-${currentSlide * (100 / slides.length)}%)`,
    },
    slide: {
      flex: `0 0 ${100 / slides.length}%`,
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      flexWrap: "wrap",
      boxSizing: "border-box",
    },
    card: {
      backgroundColor: "#fff",
      padding: "30px",
      borderRadius: "8px",
      width: "450px",
      maxWidth: "90%",
      boxSizing: "border-box",
    //   boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      textAlign: "left",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
    },
    cardHover: {
      transform: "translateY(-5px)",
    //   boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
    },
    userRow: {
      display: "flex",
      alignItems: "center",
      marginBottom: "20px",
    },
    avatar: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      objectFit: "cover",
      marginRight: "15px",
    },
    name: {
      fontWeight: "bold",
      fontSize: "16px",
      margin: 0,
    },
    location: {
      fontSize: "14px",
      color: "#555",
      margin: 0,
    },
    stars: {
      color: "#f5b50a",
      marginBottom: "15px",
    },
    review: {
      fontStyle: "italic",
      color: "#333",
      fontSize: "15px",
      lineHeight: "1.6",
    },
  };

  return (
    <section style={styles.section}>
      <div style={styles.headingMain}>What People Say</div>
      <div style={styles.headingSmall}>
       
      </div>

      <div
        style={{
          overflow: "hidden",
          width: "100%",
        }}
      >
        <div style={styles.sliderWrapper}>
          {slides.map((slide, i) => (
            <div key={i} style={styles.slide}>
              {slide.map((item) => (
                <div
                  key={item.id}
                  style={styles.card}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = styles.cardHover.transform;
                    e.currentTarget.style.boxShadow = styles.cardHover.boxShadow;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <div style={styles.userRow}>
                    <img
                      src={item.photo}
                      alt={item.name}
                      style={styles.avatar}
                    />
                    <div>
                      <p style={styles.name}>{item.name}</p>
                      <p style={styles.location}>{item.location}</p>
                    </div>
                  </div>
                  <div style={styles.stars}>
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                    {item.stars < 5 &&
                      Array.from({ length: 5 - item.stars }).map((_, i) => (
                        <span key={i}>☆</span>
                      ))}
                  </div>
                  <p style={styles.review}>{item.review}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodReviews;
