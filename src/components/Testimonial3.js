


// import React, { useEffect, useState } from "react";

// const testimonials = [
//   {
//     name: "Abhi Rocks",
//     source: "LinkedIn",
//     review:
//       "I can't believe how quick and delicious the food is. It's become my go-to spot for a satisfying meal on the run. The flavors are amazing, and the service is unbeatable!",
//     avatar: "/images/1.jpg",
//     rating: 5,
//   },
//   {
//     name: "Priya L.",
//     source: "Google Reviews",
//     review:
//       "Absolutely loved the variety! The food was fresh and delivered on time. Highly recommended for burger lovers.",
//     avatar: "/images/4.webp",
//     rating: 4,
//   },
//   {
//     name: "Charan T.",
//     source: "Swiggy",
//     review:
//       "Tried it for the first time and I'm hooked! The staff was friendly, and the portions were great.",
//     avatar: "/images/2.jpg",
//     rating: 3,
//   },
//   {
//     name: "Navya R.",
//     source: "Zomato",
//     review:
//       "Best fast food in town. Great value for money and delicious taste every time.",
//     avatar: "/images/5.avif",
//     rating: 4,
//   },
//   {
//     name: "Ravi K.",
//     source: "Facebook",
//     review:
//       "A delightful experience! The burger packs were fresh, and the flavors burst in every bite.",
//     avatar: "/images/3.jpg",
//     rating: 5,
//   },
// ];

// const TestimonialSlider = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [fade, setFade] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setFade(false);
//       setTimeout(() => {
//         setCurrentIndex((prev) =>
//           prev === testimonials.length - 1 ? 0 : prev + 1
//         );
//         setFade(true);
//       }, 500);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   const { name, source, review, avatar, rating } = testimonials[currentIndex];

//   const renderStars = (count) => {
//     const filledStars = "★".repeat(count);
//     const emptyStars = "☆".repeat(5 - count);
//     return filledStars + emptyStars;
//   };

//   return (
//     <div style={styles.sectionWrapper}>
//       <h2 style={styles.sectionTitle}>What People Say</h2>

//       <div style={styles.container}>
//         {/* Left Image */}
//         <div style={styles.leftImageSection}>
//           <img
//             src="/images/fishimages/m5.jpg"
//             alt="Testimonial Person"
//             style={styles.leftImage}
//           />
//         </div>

//         {/* Right Testimonial */}
//         <div
//           style={{
//             ...styles.rightContentSection,
//             opacity: fade ? 1 : 0,
//             transition: "opacity 0.5s ease-in-out",
//           }}
//         >
//           {/* Card Wrapper */}
//           <div style={styles.cardWrapper}>
//             {/* Image + Name + Source */}
//             <div style={styles.userInfo}>
//               <img src={avatar} alt={name} style={styles.avatar} />
//               <div>
//                 <div style={styles.userName}>{name}</div>
//                 <div style={styles.source}>{source}</div>
//               </div>
//             </div>

//             {/* Review */}
//             <p style={styles.review}>{review}</p>

//             {/* Stars */}
//             <div style={styles.stars}>{renderStars(rating)}</div>
//           </div>

//           {/* Quote Icon */}
//           <div style={styles.quoteIcon}>❝❞</div>

//           {/* Dots */}
//           <div style={styles.dotsContainer}>
//             {testimonials.map((_, index) => (
//               <span
//                 key={index}
//                 style={{
//                   ...styles.dot,
//                   backgroundColor: index === currentIndex ? "#fff" : "#ccc",
//                 }}
//               ></span>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   sectionWrapper: {
//     marginTop: "-60px",
//     marginBottom: "0px",
//     textAlign: "center",
//     padding: "0px",
//     // backgroundColor: "rgb(13 84 85)",
//     //  background: "linear-gradient(45deg, #16c4c4, #d9b430fa)",
//       background:"linear-gradient(45deg, #16c4c4, #096262ff)",
//     width: "100%",
//   },

//   sectionTitle: {
//     fontSize: "32px",
//     fontWeight: "bold",
//     paddingTop: "70px",
//     color: "#fff",
//   },

//   container: {
//     maxWidth: "1200px",
//     margin: "0 auto",
//     display: "flex",
//     flexWrap: "wrap",
//     alignItems: "center",
//   },

//   leftImageSection: {
//     flex: "1 1 40%",
//     textAlign: "center",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   leftImage: {
//     width: "100%",
//     maxWidth: "650px",
//     height: "auto",
//     marginTop: "-30px",
//   },

//   rightContentSection: {
//     flex: "1 1 60%",
//     padding: "20px",
//     textAlign: "left",
//     color: "white",
//     position: "relative",
//   },

//   cardWrapper: {
//     backgroundColor: "#fff",
//     borderRadius: "12px",
//     padding: "30px",
//     boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
//     color: "#333",
//   },

//   userInfo: {
//     display: "flex",
//     alignItems: "center",
//     gap: "20px",
//     marginBottom: "50px",
//   },

//   avatar: {
//     width: "90px",
//     height: "90px",
//     borderRadius: "50%",
//     objectFit: "cover",
//   },

//   userName: {
//     fontWeight: "bold",
//     fontSize: "22px",
//     color: "black",
//   },

//   source: {
//     fontSize: "16px",
//     color: "#eb3d00",
//   },

//   review: {
//     fontSize: "18px",
//     lineHeight: "1.6",
//     marginBottom: "10px",
//     color:"black",
//   },

//   stars: {
//     color: "#16c4c4",
//     fontSize: "22px",
//     marginTop: "8px",
//   },

//   quoteIcon: {
//     position: "absolute",
//     bottom: "-40px",
//     right: "20px",
//     fontSize: "60px",
//     color: "#fff",
//     opacity: "0.5",
//   },

//   dotsContainer: {
//     marginTop: "20px",
//   },

//   dot: {
//     display: "inline-block",
//     width: "10px",
//     height: "10px",
//     borderRadius: "50%",
//     marginRight: "6px",
//     cursor: "pointer",
//   },

//   "@media (maxWidth: 768px)": {
//     container: {
//       flexDirection: "column",
//     },
//     leftImageSection: {
//       flex: "1 1 100%",
//     },
//     rightContentSection: {
//       flex: "1 1 100%",
//     },
//     leftImage: {
//       maxWidth: "300px",
//       marginTop: "0px",
//     },
//   },
// };

// export default TestimonialSlider;




import React, { useEffect, useState, useRef } from "react";
import { FaStar, FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    name: "Abhi Rocks",
    source: "LinkedIn",
    review:
      "The seafood quality is exceptional! Fresh, flavorful, and delivered right to my doorstep. ARK & ASR has become my trusted source for premium seafood.",
    avatar: "/images/1.jpg",
    rating: 5,
  },
  {
    name: "Priya L.",
    source: "Google Reviews",
    review:
      "Absolutely love the variety and freshness! The prawns were perfectly cleaned and the fish was so fresh. Highly recommended for seafood lovers!",
    avatar: "/images/4.webp",
    rating: 4,
  },
  {
    name: "Charan T.",
    source: "Swiggy",
    review:
      "Tried their crab collection for the first time and I'm impressed! The quality is restaurant-level and delivery was super fast. Will order again!",
    avatar: "/images/2.jpg",
    rating: 5,
  },
  {
    name: "Navya R.",
    source: "Zomato",
    review:
      "Best seafood supplier in town. Great value for money and the freshness is unmatched. My go-to place for all seafood needs.",
    avatar: "/images/5.avif",
    rating: 4,
  },
  {
    name: "Ravi K.",
    source: "Facebook",
    review:
      "A delightful experience! The pomfret was so fresh and the cleaning was perfectly done. The flavors were amazing in every bite.",
    avatar: "/images/3.jpg",
    rating: 5,
  },
];

const TestimonialSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .testimonial-section-wrapper {
        margin-top: 0px;
        margin-bottom: -25px;
        text-align: center;
        padding: 30px 0px;
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
        width: 100%;
        position: relative;
        overflow: hidden;
      }

      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .testimonial-section-wrapper::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
        animation: float 20s linear infinite;
      }

      @keyframes float {
        from { transform: translateX(0) translateY(0); }
        to { transform: translateX(-100px) translateY(-100px); }
      }

      .section-title {
        font-size: clamp(2rem, 4vw, 3.5rem);
        font-weight: 800;
        padding-top: 20px;
        color: #fff;
        margin-bottom: 60px;
        position: relative;
        z-index: 2;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .section-title::after {
        content: '';
        position: absolute;
        bottom: -15px;
        left: 50%;
        transform: translateX(-50%);
        width: 120px;
        height: 4px;
        background: linear-gradient(90deg, #16c4c4, #e0f7fa);
        border-radius: 2px;
      }

      .testimonial-container {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 60px;
        position: relative;
        z-index: 2;
      }.left-image-section {
  flex: 1 1 400px;
  text-align: center;
  display: flex;
  justify-content: center;
  align-items: center;
  /* animation removed */
  opacity: 1;
  transform: none;
  transition: none;
}

.left-image-section.animate {
  /* removed animation effect */
  opacity: 1;
  transform: none;
}

.left-image {
  width: 100%;
  max-width: 600px;
  height: 500px;
  border-radius: 25px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
  /* no animation */
  transition: none;
  filter: brightness(1);
}

/* Remove hover animation */
.left-image-section:hover .left-image {
  transform: none;
  filter: brightness(1);
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
}


      .right-content-section {
        flex: 1 1 500px;
        padding: 20px;
        text-align: left;
        color: white;
        position: relative;
        opacity: 0;
        transform: translateX(50px);
        transition: all 0.8s ease 0.2s;
      }

      .right-content-section.animate {
        opacity: 1;
        transform: translateX(0);
      }

      .card-wrapper {
        background: rgba(255,255,255,0.1);
        backdrop-filter: blur(20px);
        border-radius: 25px;
        padding: 40px;
        box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        color: #333;
        border: 1px solid rgba(255,255,255,0.2);
        position: relative;
        transition: all 0.5s ease;
      }

      .card-wrapper:hover {
        transform: translateY(-10px);
        box-shadow: 0 30px 60px rgba(0,0,0,0.2);
        background: rgba(255,255,255,0.15);
      }

      .user-info {
        display: flex;
        align-items: center;
        gap: 25px;
        margin-bottom: 30px;
      }

      .avatar {
        width: 100px;
        height: 100px;
        border-radius: 50%;
        object-fit: cover;
        border: 4px solid #16c4c4;
        box-shadow: 0 10px 25px rgba(22,196,196,0.3);
        transition: all 0.3s ease;
      }

      .user-info:hover .avatar {
        transform: scale(1.1);
        border-color: #ffd700;
      }

      .user-details {
        flex: 1;
      }

      .user-name {
        font-weight: 700;
        font-size: 1.5rem;
        color: #002b5b;
        margin-bottom: 5px;
      }

      .source {
        font-size: 1rem;
        color: #16c4c4;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .review {
        font-size: 1.2rem;
        line-height: 1.7;
        margin-bottom: 25px;
        color: #333;
        font-style: italic;
        position: relative;
        padding: 0 20px;
      }

      .stars {
        display: flex;
        gap: 5px;
        margin-top: 20px;
      }

      .star {
        color: #ffd700;
        font-size: 1.3rem;
        filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
      }

      .quote-icon-left {
        position: absolute;
        top: -10px;
        left: -5px;
        font-size: 3rem;
        color: #16c4c4;
        opacity: 0.3;
      }

      .quote-icon-right {
        position: absolute;
        bottom: -20px;
        right: -5px;
        font-size: 3rem;
        color: #16c4c4;
        opacity: 0.3;
      }

      .dots-container {
        display: flex;
        justify-content: center;
        gap: 12px;
        margin-top: 40px;
        flex-wrap: wrap;
      }

      .dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 2px solid rgba(255,255,255,0.5);
      }

      .dot:hover {
        transform: scale(1.3);
        border-color: #ffd700;
      }

      .dot.active {
        background: #ffd700;
        border-color: #ffd700;
        transform: scale(1.2);
        box-shadow: 0 0 15px rgba(255,215,0,0.5);
      }

      .navigation-buttons {
        display: flex;
        justify-content: center;
        gap: 20px;
        margin-top: 30px;
      }

      .nav-button {
        background: rgba(255,255,255,0.1);
        border: 2px solid rgba(255,255,255,0.3);
        color: white;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
        backdrop-filter: blur(10px);
      }

      .nav-button:hover {
        background: rgba(255,255,255,0.2);
        border-color: #ffd700;
        transform: translateY(-2px);
      }

      @media (max-width: 1024px) {
        .testimonial-container {
          gap: 40px;
        }

        .left-image {
          max-width: 500px;
        }
      }

      @media (max-width: 768px) {
        .testimonial-section-wrapper {
          padding: 80px 15px;
        }

        .testimonial-container {
          flex-direction: column;
          gap: 40px;
        }

        .left-image-section,
        .right-content-section {
          opacity: 1;
          transform: none;
        }

        .left-image {
          max-width: 400px;
        }

        .card-wrapper {
          padding: 30px 25px;
        }

        .user-info {
          flex-direction: column;
          text-align: center;
          gap: 20px;
        }

        .review {
          text-align: center;
          padding: 0 10px;
        }
      }

      @media (max-width: 480px) {
        .testimonial-section-wrapper {
          padding: 60px 10px;
        }

        .card-wrapper {
          padding: 25px 20px;
        }

        .avatar {
          width: 80px;
          height: 80px;
        }

        .user-name {
          font-size: 1.3rem;
        }

        .review {
          font-size: 1.1rem;
        }

        .left-image {
          max-width: 300px;
        }
      }
    `;
    document.head.appendChild(style);

    // Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const leftImage = entry.target.querySelector('.left-image-section');
          const rightContent = entry.target.querySelector('.right-content-section');
          if (leftImage) leftImage.classList.add('animate');
          if (rightContent) rightContent.classList.add('animate');
        }
      });
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setFade(false);
        setTimeout(() => {
          setCurrentIndex((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
          );
          setFade(true);
        }, 500);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const { name, source, review, avatar, rating } = testimonials[currentIndex];

  const handleDotClick = (index) => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(index);
      setFade(true);
    }, 300);
  };

  const handlePrev = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        prev === 0 ? testimonials.length - 1 : prev - 1
      );
      setFade(true);
    }, 300);
  };

  const handleNext = () => {
    setFade(false);
    setTimeout(() => {
      setCurrentIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
      setFade(true);
    }, 300);
  };

  return (
    <div className="testimonial-section-wrapper" ref={containerRef}>
      <h2 className="section-title">What Our Customers Say</h2>

      <div className="testimonial-container">
        {/* Left Image */}
        <div className="left-image-section">
          <img
            src="/images/fishimages/h10.jpg"
            alt="Happy Customer"
            className="left-image"
          />
        </div>

        {/* Right Testimonial */}
        <div 
          className="right-content-section"
          ref={contentRef}
          style={{
            opacity: fade ? 1 : 0,
            transform: fade ? 'translateX(0)' : 'translateX(30px)',
            transition: 'all 0.5s ease-in-out',
          }}
        >
          {/* Card Wrapper */}
          <div className="card-wrapper">
            <FaQuoteLeft className="quote-icon-left" />
            
            {/* Image + Name + Source */}
            <div className="user-info">
              <img src={avatar} alt={name} className="avatar" />
              <div className="user-details">
                <div className="user-name">{name}</div>
                <div className="source">
                  <span>📝</span> {source}
                </div>
              </div>
            </div>

            {/* Review */}
            <p className="review">{review}</p>

            {/* Stars */}
            <div className="stars">
              {[...Array(5)].map((_, index) => (
                <FaStar
                  key={index}
                  className="star"
                  style={{
                    color: index < rating ? '#ffd700' : '#e0e0e0',
                  }}
                />
              ))}
            </div>

            <FaQuoteRight className="quote-icon-right" />
          </div>

          {/* Dots */}
          <div className="dots-container">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              ></div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="navigation-buttons">
            <button 
              className="nav-button" 
              onClick={handlePrev}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              ← Previous
            </button>
            <button 
              className="nav-button" 
              onClick={handleNext}
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;