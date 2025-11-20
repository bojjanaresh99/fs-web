// import React, { useEffect } from "react";

// const PromoSection = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//      .promo-container {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 60px 30px;
//   font-family: 'Arial', sans-serif;
//   background-color: #fce9e5;
//   flex-wrap: wrap;
//   background-image: url('/images/b.jpg');
//   background-size: cover;
//   background-position: center;
//   background-repeat: no-repeat;
//   width: 100%;
//   height:600px;
// }


//       .promo-text {
//         flex: 1;
//         min-width: 300px;
//        padding-left:150px;
//         margin-right: 20px;
      
//       }

//       .promo-text h1 {
//         color: #e94f37;
//         font-size: 2.2rem;
//         font-weight: bold;
//         margin-left:150px;
//         margin-bottom: 10px;
//         font-family: 'sans-serif';
//       }

//       .promo-text p {
//         font-size: 16px;
//         color:black;
//         margin-left:150px;
//         margin-bottom: 25px;
//       }

//       .promo-text strong {
//         font-weight: bold;
//         color: black;
//       }

//       .install-btn {
//         background-color: #f15b40;
//         color: #fff;
//         margin-left:150px;
//         padding: 12px 24px;
//         font-size: 16px;
//         border: none;
//         border-radius: 25px;
//         cursor: pointer;
//         transition: background-color 0.3s ease;
//       }

//       .install-btn:hover {
//         background-color: #d7462c;
//       }

//       .promo-image {
//         flex: 1;
//         text-align: center;
//       }

//       .promo-image img {
//         width: 500px;
//         // max-width: 400px;
//         height: auto;
//         border-radius: 10px;
//         margin-bottom:-50px;
//       }

//       @media (max-width: 768px) {
//         .promo-container {
//           flex-direction: column;
//           padding: 30px 20px;
//         }

//         .promo-text {
//           margin: 0 0 20px 0;
//           padding: 0;
//         }

//         .promo-text h1 {
//           font-size: 1.5rem;
//         }

//         .promo-text p {
//           font-size: 15px;
//         }

//         .install-btn {
//           font-size: 14px;
//           padding: 10px 20px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="promo-container">
//       <div className="promo-text">
//         <h1>Get out of the routine</h1>
//         <p>
//           <strong>Mom's Kitchen</strong>, the social network that inspires your menus
//           and revolutionizes your shopping.
//         </p>
//         <button className="install-btn">Install the app</button>
//       </div>
//       {/* <div className="promo-image"> */}
//         {/* <img src="/images/recipeban.png" alt="Delicious Food" /> */}
//       {/* </div> */}
//     </div>
//   );
// };

// export default PromoSection;



import React, { useEffect } from "react";

const PromoSection = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .promo-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 60px 30px;
        font-family: 'Arial', sans-serif;
        background-image: url('/images/b.jpg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        width: 100%;
        height: 600px;
        flex-wrap: wrap;
      }

      .promo-text {
        flex: 1;
        min-width: 300px;
        animation: fadeIn 1.5s ease-in-out;
        color: #fff;
        padding: 0 20px;
        padding-left:270px;
      }

      .promo-text h1 {
        color: #f15b40;
        font-size: 2.5rem;
        font-weight: bold;
        margin-bottom: 10px;
      }

      .promo-text p {
        font-size: 18px;
        color:rgb(0, 0, 0);
        margin-bottom: 25px;
      }

      .promo-text strong {
        font-weight: bold;
        color:black;
      }

      .install-btn {
        background-color: #f15b40;
        color: #fff;
        padding: 12px 24px;
        font-size: 16px;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        transition: background-color 0.3s ease;
         s
      }

      .install-btn:hover {
        background-color: #d7462c;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @media (max-width: 768px) {
        .promo-container {
          flex-direction: column;
          align-items: flex-start;
          padding: 100px 20px;
          height: auto;
        }

        .promo-text {
          width: 100%;
          padding: 0;
        }

        .promo-text h1 {
          font-size: 1.8rem;
        }

        .promo-text p {
          font-size: 16px;
        }

        .install-btn {
          font-size: 14px;
          padding: 10px 20px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="promo-container">
      <div className="promo-text">
        <h1>Get out of the routine</h1>
        <p>
          <strong>Mom's Kitchen</strong>, the social network that inspires your menus
          and revolutionizes your shopping.
        </p>
        <button className="install-btn">Install the app</button>
      </div>
    </div>
  );
};

export default PromoSection;
