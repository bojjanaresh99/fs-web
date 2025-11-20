// import React, { useEffect } from "react";
// import bannerImage from "./contactus.avif";

// const OutletBanner = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-wrapper {
//         height: 70vh;
//         width: 100%;
//         display: flex;
//         justify-content: center;
//         align-items: center;
//         margin-top:70px;
//         box-sizing: border-box;
//         background-color: #f5f5f5;
//       }

//       .banner {
//         position: relative;
//         width: 100%;
//         height: 100%;
//         overflow: hidden;
//         box-shadow: 0 0 20px rgba(0, 0, 0, 0.4);
//       }

//       .banner img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//         display: block;
//       }

//       @media (max-width: 768px) {
//         .banner-wrapper {
//           height: 40vh; /* Smaller height for mobiles */
//         }
//       }

//       @media (max-width: 480px) {
//         .banner-wrapper {
//           height: 30vh;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);
   
// useEffect(()=>{
//   window.scrollTo(0,0);
// },[]);


//   return (
//     <div className="banner-wrapper">
//       <div className="banner">
//         <img src={bannerImage} alt="Banner" />
//       </div>
//     </div>
//   );
// };

// export default OutletBanner;



import React, { useEffect } from "react";
import bannerImage from "./contactus.avif";

const OutletBanner = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .banner-wrapper {
        height: 70vh;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 70px;
        box-sizing: border-box;
        background-color: #f5f5f5;
        position: relative;
        overflow: hidden;
      }

      .banner {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        box-shadow: 0 0 20px rgba(0,0,0,0.4);
      }

      .banner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      /* CONTACT US TEXT */
      .banner-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, 30%); /* Initially down */
        opacity: 0;
        color: white;
        font-weight: 900;
        letter-spacing: 2px;
        font-size: 4rem;
        text-align: center;
        animation: slideUp 1.3s ease-out forwards;
        text-shadow: 0px 4px 10px rgba(0,0,0,0.6);
      }

      /* Animation - slide up */
      @keyframes slideUp {
        from {
          transform: translate(-50%, 60%);
          opacity: 0;
        }
        to {
          transform: translate(-50%, -50%);
          opacity: 1;
        }
      }

      /* Tablet */
      @media (max-width: 768px) {
        .banner-wrapper {
          height: 40vh;
        }
        .banner-text {
          font-size: 2.5rem;
        }
      }

      /* Mobile */
      @media (max-width: 480px) {
        .banner-wrapper {
          height: 30vh;
        }
        .banner-text {
          font-size: 1.8rem;
          letter-spacing: 1px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="banner-wrapper">
      <div className="banner">
        <img src={bannerImage} alt="Banner" />
        <div className="banner-text">CONTACT US</div>
      </div>
    </div>
  );
};

export default OutletBanner;
