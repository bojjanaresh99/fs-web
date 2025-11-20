// // import React, { useState, useEffect, useRef } from "react";

// // const Ameerpetcomponentslider = ({ slides, autoPlay = true, interval = 3000 }) => {
// //   const [currentIndex, setCurrentIndex] = useState(0);
// //   const slideCount = slides.length;
// //   const slideRef = useRef();

// //   // Autoplay logic
// //   useEffect(() => {
// //     if (!autoPlay) return;

// //     const timer = setInterval(() => {
// //       goToNextSlide();
// //     }, interval);

// //     return () => clearInterval(timer);
// //   }, [currentIndex, autoPlay, interval]);

// //   const goToNextSlide = () => {
// //     setCurrentIndex((prevIndex) =>
// //       prevIndex === slideCount - 1 ? 0 : prevIndex + 1
// //     );
// //   };

// //   const goToPrevSlide = () => {
// //     setCurrentIndex((prevIndex) =>
// //       prevIndex === 0 ? slideCount - 1 : prevIndex - 1
// //     );
// //   };

// //   const goToSlide = (index) => {
// //     setCurrentIndex(index);
// //   };

// //   useEffect(() => {
// //     const style = document.createElement("style");
// //     style.innerHTML = `
// //       .slider-container {
// //         position: relative;
// //         overflow: hidden;
// //         width: 100%;
// //         max-width: 1400px;
// //         margin-top:50px;
// //         margin: 0 auto;
// //       }

// //       .slider-wrapper {
// //         display: flex;
// //         transition: transform 0.5s ease-in-out;
// //         width: 100%;
// //       }

// //       .slide {
// //         min-width: 100%;
// //         box-sizing: border-box;
// //       }

// //       .nav-buttons {
// //         position: absolute;
// //         top: 50%;
// //         width: 100%;
// //         display: flex;
// //         justify-content: space-between;
// //         transform: translateY(-50%);
// //         padding: 0 10px;
// //         pointer-events: none;
// //       }

// //       .nav-buttons button {
// //         pointer-events: all;
// //         background: rgba(0,0,0,0.5);
// //         color: white;
// //         border: none;
// //         padding: 10px 15px;
// //         cursor: pointer;
// //         font-size: 16px;
// //         border-radius: 4px;
// //       }

// //       .nav-buttons button:hover {
// //         background: rgba(0,0,0,0.8);
// //       }

// //       .dots {
// //         text-align: center;
// //         margin-top: 10px;
// //       }

// //       .dot {
// //         display: inline-block;
// //         height: 12px;
// //         width: 12px;
// //         margin: 0 5px;
// //         background-color: #bbb;
// //         border-radius: 50%;
// //         cursor: pointer;
// //       }

// //       .dot.active {
// //         background-color: #333;
// //       }

// //       @media (max-width: 768px) {
// //         .nav-buttons button {
// //           padding: 8px 12px;
// //           font-size: 14px;
// //         }
// //       }

// //       @media (max-width: 480px) {
// //         .nav-buttons button {
// //           padding: 6px 10px;
// //           font-size: 12px;
// //         }
// //       }
// //     `;
// //     document.head.appendChild(style);

// //     return () => {
// //       document.head.removeChild(style);
// //     };
// //   }, []);

// //   return (
// //     <div className="slider-container">
// //       <div
// //         className="slider-wrapper"
// //         ref={slideRef}
// //         style={{
// //           transform: `translateX(-${currentIndex * 100}%)`,
// //         }}
// //       >
// //         {slides.map((slideContent, index) => (
// //           <div className="slide" key={index}>
// //             {slideContent}
// //           </div>
// //         ))}
// //       </div>

// //       <div className="nav-buttons">
// //         <button onClick={goToPrevSlide}>Prev</button>
// //         <button onClick={goToNextSlide}>Next</button>
// //       </div>

// //       <div className="dots">
// //         {slides.map((_, index) => (
// //           <span
// //             key={index}
// //             className={`dot ${index === currentIndex ? "active" : ""}`}
// //             onClick={() => goToSlide(index)}
// //           ></span>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Ameerpetcomponentslider;



// import React, { useState, useEffect, useRef } from "react";

// const Ameerpetcomponentslider = ({ slides, autoPlay = true, interval = 3000 }) => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const slideCount = slides.length;
//   const slideRef = useRef();

//   // Autoplay logic
//   useEffect(() => {
//     if (!autoPlay) return;

//     const timer = setInterval(() => {
//       goToNextSlide();
//     }, interval);

//     return () => clearInterval(timer);
//   }, [currentIndex, autoPlay, interval]);

//   const goToNextSlide = () => {
//     setCurrentIndex((prevIndex) =>
//       prevIndex === slideCount - 1 ? 0 : prevIndex + 1
//     );
//   };

//   const goToSlide = (index) => {
//     setCurrentIndex(index);
//   };

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .slider-container {
//         position: relative;
//         overflow: hidden;
//         width: 100%;
//         max-width: 1400px;
//         margin-top: 50px;
//         margin: 0 auto;
//       }

//       .slider-wrapper {
//         display: flex;
//         transition: transform 0.5s ease-in-out;
//         width: 100%;
//       }

//       .slide {
//         min-width: 100%;
//         box-sizing: border-box;
//       }

//       .dots {
//         text-align: center;
//         margin-top: 10px;
//       }

//       .dot {
//         display: inline-block;
//         height: 12px;
//         width: 12px;
//         margin: 0 5px;
//         background-color: #bbb;
//         border-radius: 50%;
//         cursor: pointer;
//         transition: background-color 0.3s ease;
//       }

//       .dot.active {
//         background-color: #333;
//       }

//       @media (max-width: 768px) {
//         .dot {
//           height: 10px;
//           width: 10px;
//         }
//       }

//       @media (max-width: 480px) {
//         .dot {
//           height: 8px;
//           width: 8px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="slider-container">
//       <div
//         className="slider-wrapper"
//         ref={slideRef}
//         style={{
//           transform: `translateX(-${currentIndex * 100}%)`,
//         }}
//       >
//         {slides.map((slideContent, index) => (
//           <div className="slide" key={index}>
//             {slideContent}
//           </div>
//         ))}
//       </div>

//       {/* Dots Navigation */}
//       <div className="dots">
//         {slides.map((_, index) => (
//           <span
//             key={index}
//             className={`dot ${index === currentIndex ? "active" : ""}`}
//             onClick={() => goToSlide(index)}
//           ></span>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Ameerpetcomponentslider;




import React, { useState, useEffect, useRef } from "react";

const Ameerpetcomponentslider = ({ slides, autoPlay = true, interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const slideCount = slides.length;
  const slideRef = useRef();

  // Autoplay logic with pause on hover
  useEffect(() => {
    if (!autoPlay || isHovered) return;

    const timer = setInterval(() => {
      goToNextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, autoPlay, interval, isHovered]);

  const goToNextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slideCount - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .slider-container {
        position: sticky;
        overflow: hidden;
        width: 100%;
        max-width: 1400px;
        margin-top: 50px;
        margin: 0 auto;
      }

      .slider-wrapper {
        display: flex;
        transition: transform 0.5s ease-in-out;
        width: 100%;
      }

      .slide {
        min-width: 100%;
        box-sizing: border-box;
      }

      .dots {
        text-align: center;
               margin-top: -15px;
      }

      .dot {
        display: inline-block;
        height: 12px;
        width: 12px;
        margin: 0 5px;
        background-color: #bbb;
        border-radius: 50%;
        cursor: pointer;
        transition: background-color 0.3s ease;
      }

      .dot.active {
        background-color: #333;
      }

      @media (max-width: 768px) {
        .dot {
          height: 10px;
          width: 10px;
        }
      }

      @media (max-width: 480px) {
        .dot {
          height: 8px;
          width: 8px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div
      className="slider-container"
      // onMouseEnter={() => setIsHovered(true)}
      // onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="slider-wrapper"
        ref={slideRef}
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {slides.map((slideContent, index) => (
          <div className="slide" key={index}>
            {slideContent}
          </div>
        ))}
      </div>

      {/* Dots Navigation */}
      <div className="dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Ameerpetcomponentslider;
