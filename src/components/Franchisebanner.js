// import React, { useEffect } from "react";

// const Banner = () => {
//   useEffect(() => {
   
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-wrapper {
//         width: 100%;
//         overflow: hidden;
//         background-color: white;
//         padding: 20px 0;
//         margin-top: 70px;
//       }

//       .banner-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         width: 100%;
//         padding: 20px 5%;
//         box-sizing: border-box;
//         gap: 30px;
//         margin-bottom: 20px;
//       }

//       .banner-text {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         opacity: 0;
//         transform: translateY(50px);
//         animation: slideUp 1.5s forwards;
//       }

//       .banner-text h1 {
//         font-size: 3rem;
//         color: #eb3d00;
//         margin-bottom: 20px;
//       }

//       .banner-text p {
//         font-size:18px;
//         color: black;
//         line-height: 1.6;
//       }

//       .banner-image {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         display: flex;
//         justify-content: center;
//       }

//       .banner-image img {
//         width: 100%;
//         height: auto;
//         max-height: 460px;
//         object-fit: cover;
//         border-radius: 20px;
//       }

//       @keyframes slideUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       @media (max-width: 768px) {
//         .banner-container {
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//         }

//         .banner-text h1 {
//           font-size: 2rem;
//         }

//         .banner-text p {
//           font-size: 1rem;
//         }

//         .banner-image img {
//           max-height: 300px;
//           margin-top: 10px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="banner-wrapper">
//       <div className="banner-container">
//         <div className="banner-text">
//           <h1>Welcome to HFC Franchise Family</h1>
//           <p>
//             Join hands with HFC and bring authentic, handcrafted recipes to your city.
//              From sizzling fried chicken to mouth-watering pizzas and refreshing beverages, our diverse menu is loved by foodies everywhere.
//           </p>
//         </div>
//         <div className="banner-image">
//           <img
//             src="/images/franchise-banner.webp"
//             alt="Delicious Dish"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;


// import React, { useEffect } from "react";

// const Banner = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-wrapper {
//         width: 100%;
//         overflow: hidden;
//         padding: 0px 0;
//         margin-top: 70px;
//  height:800px;
//  margin-bottom: -170px;
//       }

//       .banner-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         width: 100%;
//         padding: 20px 5%;
//         box-sizing: border-box;
//         gap: 30px;
//        height:630px;

        
//         background-image: url('/images/fbi3.jpg');
//         background-size: cover;
//         background-position: center;
//         background-repeat: no-repeat;
       
//       }

//       .banner-text {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         opacity: 0;
//         transform: translateY(50px);
//         animation: slideUp 1.5s forwards;
//         margin-bottom:-100px;
//       }

//       .banner-text h1 {
//         font-size: 32px;
//         color: #eb3d00;
//         margin-bottom: -10px;
//       }

//       .banner-text p {
//         font-size: 18px;
//         color: black;
//         line-height: 1.6;
//         margin-top:20px;
//       }

//       .banner-image {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         display: flex;
//         justify-content: center;
//         margin-right:-500px;
//       }

//       .banner-image img {
//         width: 100%;
//         height: auto;
//         max-height: 460px;
//         object-fit: cover;
//         border-radius: 20px;
//       }

//       @keyframes slideUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       @media (max-width: 768px) {
//         .banner-container {
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//         }

//         .banner-text h1 {
//           font-size: 2rem;
//         }

//         .banner-text p {
//           font-size: 1rem;
//         }

//         .banner-image img {
//           max-height: 300px;
//           margin-top: 10px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="banner-wrapper">
//       <div className="banner-container">
//         <div className="banner-text">
//           <h1>Welcome to HFC Franchise Family</h1>
//           <p>
//             Join hands with HFC and bring authentic, handcrafted recipes to your city.
//             From sizzling fried chicken to mouth-watering pizzas and refreshing beverages,
//             our diverse menu is loved by foodies everywhere.
//           </p>
//         </div>
//         <div className="banner-image">
//           <img
//             src="/images/franchise-banner.webp" 
//             alt="Delicious Dish"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;




// import React, { useEffect } from "react";

// const Banner = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-wrapper {
//         width: 100%;
//         overflow: hidden;
//         padding: 0;
//         margin-top: 70px;
//       }

//       .banner-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         width: 100%;
//         padding: 40px 5%;
//         box-sizing: border-box;
//         // gap: 30px;
//         min-height: 600px;

//         background-image: url('/images/fbi3.jpg');
//         background-size: cover;
//         background-position: center;
//         background-repeat: no-repeat;
//       }

//       .banner-text {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         opacity: 0;
//         transform: translateY(50px);
//         animation: slideUp 1.5s forwards;
//         padding-left:255px;
//         padding-top:189px;
//       }

//       .banner-text h1 {
//         font-size: 2.5rem;
//         color: #eb3d00;
//         margin-bottom: 10px;
//       }

//       .banner-text p {
//         font-size: 1.125rem;
//         color: #000;
//         line-height: 1.6;
//         margin-top: 20px;
//       }

//       .banner-image {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         display: flex;
//         justify-content: center;
//         margin-right:-150px;
//       }

//       .banner-image img {
//         width: 100%;
//         height: auto;
//         max-height: 460px;
//         object-fit: cover;
//         border-radius: 20px;
//       }

//       @keyframes slideUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       @media (max-width: 768px) {
//         .banner-container {
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//         }

//         .banner-text h1 {
//           font-size: 2rem;
//           text-align: center;
//         }

//         .banner-text p {
//           font-size: 1rem;
//           text-align: center;
//         }

//         .banner-image img {
//           max-height: 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="banner-wrapper">
//       <div className="banner-container">
//         <div className="banner-text">
//           <h1>Welcome to HFC Franchise Family</h1>
//           <p>
//             Join hands with HFC and bring authentic, handcrafted recipes to your city.
//             From sizzling fried chicken to mouth-watering pizzas and refreshing beverages,
//             our diverse menu is loved by foodies everywhere.
//           </p>
//         </div>
//         <div className="banner-image">
//           <img
//             src="/images/franchise-banner.webp"
//             alt="Delicious Dish"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;



// import React, { useEffect } from "react";

// const Banner = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-wrapper {
//         width: 100%;
//         overflow: hidden;
//         padding: 0;
//         margin-top: 70px;
//       }

//       .banner-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         width: 100%;
//         padding: 40px 5%;
//         box-sizing: border-box;
//         min-height: 600px;

//         background-image: url('/images/fbi3.jpg');
//         background-size: cover;
//         background-position: center;
//         background-repeat: no-repeat;
//       }

//       .banner-text {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         opacity: 0;
//         transform: translateY(50px);
//         animation: slideUp 1.5s forwards;
//         padding-left: 255px;
//         padding-top: 189px;
//       }

//       .banner-text h1 {
//         font-size: 2.5rem;
//         color: #eb3d00;
//         margin-bottom: 10px;
//       }

//       .banner-text p {
//         font-size: 1.125rem;
//         color: #000;
//         line-height: 1.6;
//         margin-top: 20px;
//       }

//       .banner-image {
//         flex: 1;
//         min-width: 300px;
//         max-width: 600px;
//         display: flex;
//         justify-content: center;
//         margin-right: -150px;
//       }

//       .banner-image img {
//         width: 100%;
//         height: auto;
//         max-height: 460px;
//         object-fit: cover;
//         border-radius: 20px;
//       }

//       @keyframes slideUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       /* ✅ Mobile Responsive Changes Only Below */
//       @media (max-width: 768px) {
//         .banner-container {
//           flex-direction: column;
//           gap: 20px;
//           padding: 20px;
//         }

//         .banner-text {
//           padding: 0;
//           text-align: center;
//         }

//         .banner-text h1 {
//           font-size: 2rem;
//         }

//         .banner-text p {
//           font-size: 1rem;
//         }

//         .banner-image {
//           margin: 0;
//         }

//         .banner-image img {
//           max-height: 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   return (
//     <div className="banner-wrapper">
//       <div className="banner-container">
//         <div className="banner-text">
//           <h1>Welcome to HFC Franchise Family</h1>
//           <p>
//             Join hands with HFC and bring authentic, handcrafted recipes to your city.
//             From sizzling fried chicken to mouth-watering pizzas and refreshing beverages,
//             our diverse menu is loved by foodies everywhere.
//           </p>
//         </div>
//         <div className="banner-image">
//           <img
//             src="/images/franchise-banner.webp"
//             alt="Delicious Dish"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Banner;



import React, { useEffect } from "react";

const Banner = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .banner-wrapper {
        width: 100%;
        overflow: hidden;
        padding: 0;
        margin-top: 70px;
      }

      .banner-container {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        width: 100%;
        padding: 40px 5%;
        box-sizing: border-box;
        min-height: 600px;

        background-image: url('/images/fbi3.jpg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      }

      .banner-text {
        flex: 1;
        min-width: 300px;
        max-width: 600px;
        opacity: 0;
        transform: translateY(50px);
        animation: slideUp 1.5s forwards;
        padding-left: 255px;
        padding-top: 189px;
      }

      .banner-text h1 {
        font-size: 2.5rem;
        color: #eb3d00;
        margin-bottom: 10px;
      }

      .banner-text p {
        font-size: 1.125rem;
        color: #000;
        line-height: 1.6;
        margin-top: 20px;
      }

      .banner-image {
        flex: 1;
        min-width: 300px;
        max-width: 600px;
        display: flex;
        justify-content: center;
        margin-right: -150px;
      }

      .banner-image img {
        width: 100%;
        height: auto;
        max-height: 460px;
        object-fit: cover;
        border-radius: 20px;
      }

      @keyframes slideUp {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* ✅ Mobile Responsive Changes */
      @media (max-width: 768px) {
        .banner-container {
          flex-direction: column;
          gap: 20px;
          padding: 20px;
        }

        .banner-text {
          padding: 0;
          text-align: center;
        }

        .banner-text h1 {
          font-size: 2rem;
        }

        .banner-text p {
          font-size: 1rem;
          text-align: justify; /* ✅ Justified text */
          line-height: 1.6;
        }

        .banner-image {
          margin: 0;
        }

        .banner-image img {
          max-height: 300px;
        }
      }

      /* ✅ Ultra-Small Screens (Below 320px) */
      @media (max-width: 320px) {
        .banner-container {
          padding: 10px;
        }

        .banner-text h1 {
          font-size: 1.5rem;
        }

        .banner-text p {
          font-size: 0.95rem;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="banner-wrapper">
      <div className="banner-container">
        <div className="banner-text">
          <h1>Welcome to HFC Franchise Family</h1>
          <p>
            Join hands with HFC and bring authentic, handcrafted recipes to your city.
            From sizzling fried chicken to mouth-watering pizzas and refreshing beverages,
            our diverse menu is loved by foodies everywhere.
          </p>
        </div>
        <div className="banner-image">
          <img
            src="/images/franchise-banner.webp"
            alt="Delicious Dish"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
