




// import React, { useEffect } from "react";
// import burgerImg from "../Images/burgerwhy.jpg";
// import drinksImg from "../Images/drinkswhy.jpg";
// import sandwichImg from "../Images/sandwichwhy.webp";
// import wrapsImg from "../Images/wrapswhy.jpg";

// const KeyFeatures = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .keyfeatures-container {
//         background-color: #eb3d00;
//         min-width: 100vh;
//         padding: 20px;
//         height:650px;
//       }

//       .whychoose {
//         color: white;
//       }

//       .keyfeatures-container h5.fw-bold {
//         color: black;
//       }

//       .keyfeatures-container p {
//         color: white;
//       }

//       @keyframes slideInLeft {
//         from {
//           transform: translateX(-100px);
//           opacity: 0;
//         }
//         to {
//           transform: translateX(0);
//           opacity: 1;
//         }
//       }

//       @keyframes slideInRight {
//         from {
//           transform: translateX(100px);
//           opacity: 0;
//         }
//         to {
//           transform: translateX(0);
//           opacity: 1;
//         }
//       }

//       .animate-left {
//         animation: slideInLeft 1s ease forwards;
//       }

//       .animate-right {
//         animation: slideInRight 1s ease forwards;
//       }

//       /* Responsive adjustments */
//       @media (max-width: 768px) {
//         .keyfeatures-container .img-fluid {
//           margin-bottom: 10px;
//         }
//         .keyfeatures-container .row.g-3 > .col-6 {
//           padding: 5px;
//         }
//         .keyfeatures-container h2 {
//           font-size: 1.5rem;
//         }
//         .keyfeatures-container p {
//           font-size: 0.9rem;
//         }
//         .keyfeatures-container .d-flex {
//           flex-direction: column;
//           align-items: flex-start;
//         }
//         .keyfeatures-container i {
//           margin-bottom: 5px;
//         }
//       }

//       @media (max-width: 576px) {
//         .keyfeatures-container h5.fw-bold {
//           font-size: 1rem;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <div className="container-fluid py-5 keyfeatures-container">
//       <div className="container">
//         <div className="row align-items-center">
//           {/* Images Grid */}
//           <div className="col-lg-6 mb-4 mb-lg-0 animate-left">
//             <div className="row g-3">
//               <div className="col-6 col-sm-6 col-md-6 col-lg-6">
//                 <img
//                   src={burgerImg}
//                   alt="Burger"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6 col-sm-6 col-md-6 col-lg-6">
//                 <img
//                   src={drinksImg}
//                   alt="Drinks"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6 col-sm-6 col-md-6 col-lg-6">
//                 <img
//                   src={sandwichImg}
//                   alt="Sandwich"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6 col-sm-6 col-md-6 col-lg-6">
//                 <img
//                   src={wrapsImg}
//                   alt="Wraps"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Features List */}
//           <div className="col-lg-6 animate-right">
//             <h2 className="whychoose mb-4">Our Key Features</h2>
//             <div className="row gy-4">
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-emoji-smile fs-2 text-warning me-3"></i>
//                 <div>
//                   <h5 className="">Best Chef</h5>
//                   <p className="mb-0">
//                     Our expert fast food chefs know how to bring bold flavors to every bite.
//                   </p>
//                 </div>
//               </div>

//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-basket fs-2 text-success me-3"></i>
//                 <div>
//                   <h5 className="">Natural Ingredients</h5>
//                   <p className="mb-0">
//                     Only fresh, real ingredients go into your favorite meals.
//                   </p>
//                 </div>
//               </div>

//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-award fs-2 text-primary me-3"></i>
//                 <div>
//                   <h5 className="">Best Quality Products</h5>
//                   <p className="mb-0">
//                     From fries to burgers, we use top-notch products for unbeatable taste.
//                   </p>
//                 </div>
//               </div>

//               <div className="col-12 col-sm-6 d-flex">
//   <i className="bi bi-shield-check fs-2 text-info me-3"></i>
//   <div>
//     <h5 className="">Hygienic Kitchen</h5>
//     <p className="mb-0">
//       We strictly follow top hygiene and cleanliness standards to prepare your food safely.
//     </p>
//   </div>
// </div>


//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-egg-fried fs-2 text-warning me-3"></i>
//                 <div>
//                   <h5 className="">Fresh Vegetables & Meat</h5>
//                   <p className="mb-0">
//                     We prep our veggies fresh daily and use high-quality meats.
//                   </p>
//                 </div>
//               </div>

//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-heart-pulse fs-2 text-success me-3"></i>
//                 <div>
//                   <h5 className="">Calories rich & Low Fat</h5>
//                   <p className="mb-0">
//                     Flavor-packed yet smart options for low-fat, calorie-conscious diets.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default KeyFeatures;



// import React, { useEffect } from "react";
// import burgerImg from "../Images/burgerwhy.jpg";
// import drinksImg from "../Images/drinkswhy.jpg";
// import sandwichImg from "../Images/sandwichwhy.webp";
// import wrapsImg from "../Images/wrapswhy.jpg";

// const KeyFeatures = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .keyfeatures-container {
//         background-color: #eb3d00;
//         width: 100%;
//         padding: 40px 20px;
//       }

//       .whychoose {
//         color: #fff;
//         text-align: center;
//       }

//       .keyfeatures-container h5 {
//         color: white;
//       }

//       .keyfeatures-container p {
//         color: #fff;
//       }

//       @keyframes slideInLeft {
//         from {
//           transform: translateX(-100px);
//           opacity: 0;
//         }
//         to {
//           transform: translateX(0);
//           opacity: 1;
//         }
//       }

//       @keyframes slideInRight {
//         from {
//           transform: translateX(100px);
//           opacity: 0;
//         }
//         to {
//           transform: translateX(0);
//           opacity: 1;
//         }
//       }

//       .animate-left {
//         animation: slideInLeft 1s ease forwards;
//       }

//       .animate-right {
//         animation: slideInRight 1s ease forwards;
//       }

//       @media (max-width: 768px) {
//         .keyfeatures-container {
//           padding: 20px;
//         }
//         .whychoose {
//           font-size: 1.5rem;
//         }
//         .keyfeatures-container p {
//           font-size: 0.95rem;
//         }
//         .keyfeatures-container h5 {
//           font-size: 1.1rem;
//         }
//         .d-flex {
//           flex-direction: column;
//           align-items: flex-start;
//         }
//       }

//       @media (max-width: 576px) {
//         .keyfeatures-container h5 {
//           font-size: 1rem;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <div className="container-fluid keyfeatures-container">
//       <div className="container">
//         <div className="row align-items-center">
//           {/* Images Grid */}
//           <div className="col-lg-6 mb-4 mb-lg-0 animate-left">
//             <div className="row g-3">
//               <div className="col-6">
//                 <img
//                   src={burgerImg}
//                   alt="Burger"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6">
//                 <img
//                   src={drinksImg}
//                   alt="Drinks"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6">
//                 <img
//                   src={sandwichImg}
//                   alt="Sandwich"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//               <div className="col-6">
//                 <img
//                   src={wrapsImg}
//                   alt="Wraps"
//                   className="img-fluid rounded shadow-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Features List */}
//           <div className="col-lg-6 animate-right">
//             <h2 className="whychoose mb-4">Our Key Features</h2>
//             <div className="row gy-4">
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-people-fill fs-2 text-warning me-3"></i>
//                 <div>
//                   <h5>Best Chef</h5>
//                   <p>Our expert fast food chefs know how to bring bold flavors to every bite.</p>
//                 </div>
//               </div>
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-basket2-fill fs-2 text-success me-3"></i>
//                 <div>
//                   <h5>Natural Ingredients</h5>
//                   <p>Only fresh, real ingredients go into your favorite meals.</p>
//                 </div>
//               </div>
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-star-fill fs-2 text-primary me-3"></i>
//                 <div>
//                   <h5>Best Quality Products</h5>
//                   <p>From fries to burgers, we use top-notch products for unbeatable taste.</p>
//                 </div>
//               </div>
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-shield-lock-fill fs-2 text-info me-3"></i>
//                 <div>
//                   <h5>Hygienic Kitchen</h5>
//                   <p>We strictly follow top hygiene and cleanliness standards to prepare your food safely.</p>
//                 </div>
//               </div>
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-egg-fried fs-2 text-warning me-3"></i>
//                 <div>
//                   <h5>Fresh Vegetables & Meat</h5>
//                   <p>We prep our veggies fresh daily and use high-quality meats.</p>
//                 </div>
//               </div>
//               <div className="col-12 col-sm-6 d-flex">
//                 <i className="bi bi-heart-pulse-fill fs-2 text-success me-3"></i>
//                 <div>
//                   <h5>Calories Rich & Low Fat</h5>
//                   <p>Flavor-packed yet smart options for low-fat, calorie-conscious diets.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default KeyFeatures;



import React, { useEffect } from "react";
import { FaUserTie, FaSeedling, FaCertificate, FaShieldVirus, FaCarrot, FaHeartbeat } from "react-icons/fa";
import burgerImg from "../Images/wmremove-transformed (1).jpeg";
import drinksImg from "../Images/drinkswhy.jpg";
import sandwichImg from "../Images/sandwichwhy.webp";
import wrapsImg from "../Images/wrapswhy.jpg";

const KeyFeatures = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .keyfeatures-container {
        background-color: #eb3d00;
        width: 100%;
        padding: 50px 20px;
      }

      .whychoose {
        color: #fff;
        text-align: center;
      }

      .keyfeatures-container h5,
      .keyfeatures-container p {
        color: #fff;
      }

      /* Floating Image Effect */
      .img-fluid {
        transition: transform 0.6s ease, box-shadow 0.6s ease;
      }
      .img-fluid:hover {
        transform: translateY(-10px) scale(1.05);
        box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2);
      }

      /* Slide Animations */
      @keyframes slideInLeft {
        from { transform: translateX(-100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideInRight {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }

      .animate-left {
        animation: slideInLeft 1.2s ease forwards;
      }
      .animate-right {
        animation: slideInRight 1.2s ease forwards;
      }

      /* Icons Styling */
      .feature-icon {
        color: #ffffff;
        font-size: 2.5rem;
        margin-right: 15px;
        flex-shrink: 0;
      }

      @media (max-width: 992px) {
        .whychoose {
          font-size: 1.8rem;
        }
      }

      @media (max-width: 768px) {
        .keyfeatures-container {
          padding: 30px 15px;
        }
        .d-flex {
          flex-direction: column;
          align-items: flex-start;
        }
        .feature-icon {
          margin-bottom: 10px;
        }
      }

      @media (max-width: 576px) {
        .keyfeatures-container h5 {
          font-size: 1rem;
        }
        .keyfeatures-container p {
          font-size: 0.9rem;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="container-fluid keyfeatures-container">
      <div className="container">
        <div className="row align-items-center">
          {/* Images */}
          <div className="col-lg-6 mb-4 mb-lg-0 animate-left">
            <div className="row g-3">
              <div className="col-6">
                <img src={burgerImg} alt="Burger" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-6">
                <img src={drinksImg} alt="Drinks" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-6">
                <img src={sandwichImg} alt="Sandwich" className="img-fluid rounded shadow-sm" />
              </div>
              <div className="col-6">
                <img src={wrapsImg} alt="Wraps" className="img-fluid rounded shadow-sm" />
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="col-lg-6 animate-right">
            <h2 className="whychoose mb-4">Our Key Features</h2>
            <div className="row gy-4">
              <div className="col-12 col-sm-6 d-flex">
                <FaUserTie className="feature-icon" />
                <div>
                  <h5>Best Chef</h5>
                  <p>Our expert fast food chefs know how to bring bold flavors to every bite.</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 d-flex">
                <FaSeedling className="feature-icon" />
                <div>
                  <h5>Natural Ingredients</h5>
                  <p>Only fresh, real ingredients go into your favorite meals.</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 d-flex">
                <FaCertificate className="feature-icon" />
                <div>
                  <h5>Best Quality Products</h5>
                  <p>From fries to burgers, we use top-notch products for unbeatable taste.</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 d-flex">
                <FaShieldVirus className="feature-icon" />
                <div>
                  <h5>Hygienic Kitchen</h5>
                  <p>We strictly follow top hygiene and cleanliness standards to prepare your food safely.</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 d-flex">
                <FaCarrot className="feature-icon" />
                <div>
                  <h5>Fresh Vegetables & Meat</h5>
                  <p>We prep our veggies fresh daily and use high-quality meats.</p>
                </div>
              </div>
              <div className="col-12 col-sm-6 d-flex">
                <FaHeartbeat className="feature-icon" />
                <div>
                  <h5>Calories Rich & Low Fat</h5>
                  <p>Flavor-packed yet smart options for low-fat, calorie-conscious diets.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyFeatures;
