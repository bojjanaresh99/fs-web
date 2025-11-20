// import React, { useEffect } from "react";
// import bannerImg from "../Images/chef100-removebg-preview.png"; 

// const Kphbabout = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-wrapperyy {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         padding: 40px 20px;
//         flex-wrap: wrap;
//         border: 2px solid #eb3d00;
//        margin-top:20px;
//        height:530px;
//          overflow: "hidden",  
//     width: "100%",                
// maxWidth: "1200px", 
//       background-color: #eb3d00;
//       }

//       .about-left {
//         flex: 1;
//         min-width: 280px;
//         padding: 20px;
//       }

//       .about-heading {
//         font-size: 28px;
//         font-weight: 700;
//         color: white;
//         margin-bottom: 20px;
//       }

//       .about-description {
//         font-size: 18px;
//         color: white;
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
//         height: 500px;
//         border-radius: 10px;
//         // box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
//         padding-bottom:40px;
//         padding-top:10px;
//       }

//       @media (max-width: 768px) {
//         .about-wrapper {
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
//       <div className="about-left">
//         <div className="about-heading">About Our Services</div>
//         <div className="about-description">
//           We are dedicated to providing high-quality services to make your daily life simpler. Our platform is built on trust, commitment, and excellence. Join us and experience the difference.

// At the heart of our mission is the goal to serve delicious and affordable food options that bring joy to every meal. Whether you’re craving a cheesy pizza, a juicy burger, crispy snacks, or refreshing soft drinks, we strive to deliver fast, fresh, and flavorful options right to your doorstep. We believe good food should be convenient and accessible without compromising on taste and quality.

// Let us make your food moments special—quick, satisfying, and always delightful.


//         </div>
//       </div>
//       <div className="about-right">
//         <img src={bannerImg} alt="About Banner" />
//       </div>
//     </div>
//   );
// };

// export default Kphbabout;



import React, { useEffect } from "react";
import bannerImg from "../Images/chef100-removebg-preview.png";

const Kphbabout = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .about-wrapperyy {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 40px 20px;
        flex-wrap: wrap;
        border: 2px solid #eb3d00;
        margin-top: 20px;
        height: 530px;
        overflow: hidden;
        width: 100%;
        max-width: 1200px;
        background-color: #eb3d00;
      }

      .about-left {
        flex: 1;
        min-width: 280px;
        padding: 20px;
      }

      .about-heading {
        font-size: 28px;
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
      }

      .about-right img {
        max-width: 100%;
        height: 500px;
        border-radius: 10px;
        padding-bottom: 40px;
        padding-top: 10px;
      }

      @media (max-width: 768px) {
        .about-wrapperyy {
          flex-direction: column-reverse;
          text-align: center;
          height: auto;
        }

        .about-heading {
          font-size: 28px;
        }

        .about-description {
          font-size: 16px;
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
          We are dedicated to providing high-quality services to make your daily life simpler. Our platform is built on trust, commitment, and excellence. Join us and experience the difference.

          At the heart of our mission is the goal to serve delicious and affordable food options that bring joy to every meal. Whether you’re craving a cheesy pizza, a juicy burger, crispy snacks, or refreshing soft drinks, we strive to deliver fast, fresh, and flavorful options right to your doorstep. We believe good food should be convenient and accessible without compromising on taste and quality.

          Let us make your food moments special—quick, satisfying, and always delightful.
        </div>
      </div>
      <div className="about-right">
        <img src={bannerImg} alt="About Banner" />
      </div>
    </div>
  );
};

export default Kphbabout;
