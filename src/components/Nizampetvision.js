// import React, { useEffect } from "react";
// import bannerImg from "../Images/nizampetvision.png";

// const Nizampetvision = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-wrapperyy {
//         display: reverse;
//         align-items: center;
//         justify-content: space-between;
//         padding: 40px 20px;
//         flex-wrap: wrap;
//         background-color:white;
//        height:530px;
//       }

//       .about-left {
//         flex: 1;
//         min-width: 280px;
//         padding: 20px;
//       }

//       .about-heading {
//         font-size: 36px;
//         font-weight: 700;
//         color: #d23900;
//         margin-bottom: 20px;
//       }

//       .about-description {
//         font-size: 18px;
//         color: #444;
//         line-height: 1.7;
//       }

//       .about-right {
//         flex: 1;
//         min-width: 280px;
//         padding: 20px;
//         text-align: center;
//       }

//       .about-right img {
//         max-width: 100%;
//         height: auto;
//         border-radius: 10px;
//         box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
//       }

//       @media (max-width: 768px) {
//         .about-wrapperyy {
//           flex-direction: column-reverse;
//           text-align: center;
//         }

//         .about-heading {
//           font-size: 28px;
//         }

//         .about-description {
//           font-size: 16px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="about-wrapperyy">
//         <div className="about-right">
//         <img src={bannerImg} alt="About Banner" />
//       </div>
//       <div className="about-left">
//         <div className="about-heading">Our Vision</div>
//         <div className="about-description">
//           Our vision is to redefine fast food by delivering great taste, fresh
//           ingredients, and fast service—all while maintaining top quality and
//           affordability. We strive to become your go-to choice whenever hunger
//           strikes!
//         </div>
//       </div>
      
//     </div>
//   );
// };

// export default Nizampetvision;



// import React, { useEffect } from "react";
// import bannerImg from "../Images/nizampetvision.png";

// const Nizampetvision = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-wrapperyy {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         padding: 40px 20px;
//         flex-wrap: wrap;
//         background-color: white;
//         height: 530px;
//       }

//       .about-left {
//         flex: 1;
//         min-width: 280px;
//         padding: 20px;
//       }

//       .about-heading {
//         font-size: 36px;
//         font-weight: 700;
//         color: #d23900;
//         margin-bottom: 20px;
//       }

//       .about-description {
//         font-size: 18px;
//         color: #444;
//         line-height: 1.7;
//       }

//       .about-right {
//         flex: 1;
//         min-width: 280px;
//         padding: 20px;
//         text-align: center;
//       }

//       .about-right img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
//       }

//       @media (max-width: 768px) {
//         .about-wrapperyy {
//           flex-direction: column;
//           height: auto;
//           text-align: center;
//         }

//         .about-right {
//           order: 1;
//         }

//         .about-left {
//           order: 2;
//         }

//         .about-left, .about-right {
//           padding: 15px;
//         }

//         .about-heading {
//           font-size: 28px;
//         }

//         .about-description {
//           font-size: 16px;
//           text-align: justify;
//         }
//       }

//       @media (max-width: 480px) {
//         .about-heading {
//           font-size: 24px;
//         }

//         .about-description {
//           font-size: 15px;
//           text-align: justify;
//         }
//       }

//       @media (max-width: 360px) {
//         .about-heading {
//           font-size: 22px;
//         }

//         .about-description {
//           font-size: 14px;
//           text-align: justify;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="about-wrapperyy">
//       <div className="about-right">
//         <img src={bannerImg} alt="About Banner" />
//       </div>
//       <div className="about-left">
//         <div className="about-heading">Our Vision</div>
//         <div className="about-description">
//           Our vision is to redefine fast food by delivering great taste, fresh
//           ingredients, and fast service—all while maintaining top quality and
//           affordability. We strive to become your go-to choice whenever hunger
//           strikes!
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Nizampetvision;





import React, { useEffect } from "react";
import bannerImg from "../Images/cheff102.png";

const Nizampetvision= () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .about-wrapperyy {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 20px;
        flex-wrap: wrap;
        border: 2px solid #eb3d00;
        margin-top: 20px;
        height: 530px;
        overflow: hidden;
        width: 100%;
        max-width: 1200px;
        border-radius: 10px;
        background-color: #eb3d00;
      }

      .about-left {
        flex: 1;
        min-width: 280px;
        padding: 20px;
        color: white;
        overflow-y: auto;
        scrollbar-width: none;
      }

      .about-left::-webkit-scrollbar {
        display: none;
      }

      .about-heading {
        font-size: 32px;
        font-weight: 700;
        color: white;
        margin-bottom: 20px;
      }

      .about-description {
        font-size: 18px;
        color: white;
        line-height: 1.7;
        text-align:justify;
      }

      .about-right {
        flex: 1;
        min-width: 280px;
        padding: 20px;
        text-align: center;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .about-right img {
        max-width: 100%;
        height: auto;
        border-radius: 10px;
        max-height: 100%;
      }

      @media (max-width: 768px) {
        .about-wrapperyy {
          flex-direction: column-reverse;
          text-align: center;
          height: auto;
        }

        .about-heading {
          font-size: 26px;
        }

        .about-description {
          font-size: 16px;
          text-align:justify;
        }

        .about-right {
          height: auto;
        }

        .about-right img {
          max-height: 300px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="about-wrapperyy">
      <div className="about-left">
        <div className="about-heading">About Our Services</div>
        <div className="about-description">
          We are dedicated to providing high-quality services to make your daily life simpler.
          Our platform is built on trust, commitment, and excellence. Join us and experience the difference.

          At the heart of our mission is the goal to serve delicious and affordable food options that bring joy to every meal.
          Whether you’re craving a cheesy pizza, a juicy burger, crispy snacks, or refreshing soft drinks,
          we strive to deliver fast, fresh, and flavorful options right to your doorstep.

          We believe good food should be convenient and accessible without compromising on taste and quality.

          Let us make your food moments special—quick, satisfying, and always delightful.
        </div>
      </div>
      <div className="about-right">
        <img src={bannerImg} alt="About Banner" />
      </div>
    </div>
  );
};

export default Nizampetvision;
