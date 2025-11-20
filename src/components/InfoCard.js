// import React, { useEffect } from "react";

// function InfoCards() {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .info-section {
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   padding: 40px 20px;
//   background-image: url(/images/background.jpg);
//   background-size: cover;
//   background-position: center;
//   background-repeat: no-repeat;
//   color: black;
//   border-radius: 12px;
//   box-shadow: 0 0 20px rgba(43, 27, 27, 0.3); /* glowing white */
// }


//       .info-heading {
//         width: 100%;
//         text-align: center;
//         font-size: 28px;
//         font-weight: bold;
//         margin-bottom: 40px;
//         color:hsl(0, 0.00%, 0.00%);
//       }

//       .info-card {
//         flex: 0 1 300px;
//         margin: 18px;
//         padding: 80px 70px;
//         border-radius: 12px;
//         text-align: center;
//         box-shadow: 0 4px 12px rgba(0,0,0,0.1);
//         transition: transform 0.3s ease;
//        height:480px;
//       }

//       .info-card:hover {
//         transform: translateY(-6px);
//       }

//       .info-icon {
//         width: 120px;
//         height: 110px;
//         margin-bottom: 30px;
//       }

//       .info-title {
//         font-size: 20px;
//         font-weight: bold;
//         color: #002244;
//         margin-bottom: 10px;
//       }

//       .info-text {
//         font-size: 15px;
//         color: #333;
//         line-height: 1.6;
//       }

//       @media (max-width: 768px) {
//         .info-card {
//           flex: 1 1 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="info-section">
//       <div className="info-heading">What We Offer</div>

//       <div className="info-card" style={{ background: "#e8f4fc" }}>
//         <img src="/images/scholar.png" alt="Scholarship" className="info-icon" />
//         <div className="info-title">SCHOLARSHIP FACILITY</div>
//         <div className="info-text">
//           We support students with scholarships to help grow real culinary talent and give everyone a fair chance.
//         </div>
//       </div>

//       <div className="info-card" style={{ background: "#e5fcef" }}>
//         <img src="/images/skill.png" alt="Lecturer" className="info-icon" />
//         <div className="info-title">SKILLED LECTURERS</div>
//         <div className="info-text">
//           Learn from certified and experienced chefs who guide you from theory to practical kitchen expertise.
//         </div>
//       </div>

//       <div className="info-card" style={{ background: "#ffeaea" }}>
//         <img src="/images/abroad.png" alt="Internship" className="info-icon" />
//         <div className="info-title">ABROAD INTERNSHIPS</div>
//         <div className="info-text">
//           Get placed in top hotels & restaurants worldwide — USA, UK, Australia, Dubai, and more.
//         </div>
//       </div>
//     </div>
//   );
// }

// export default InfoCards;




// import React, { useState, useRef, useEffect } from "react";
// import img1 from "./CHIKEN.jpg";
// import img2 from "./CHIKEN.jpg";
// import img3 from "./CHIKEN.jpg";

// const BusinessPromo = () => {
//   const [expandedIndex, setExpandedIndex] = useState(null);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const detailRef = useRef(null);

//   const pricingData = [
//     {
//       plan: "Basic",
//       price: "₹0",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: false },
//         { name: "Payments", status: false },
//         { name: "Promotions", status: false },
//         { name: "Reports", status: false },
//       ],
//       slides: [
//         { image: img1, content: "We offer full kitchen solutions to grow your business." },
//         { image: img2, content: "Includes staff training, digital menus, and support." },
//         { image: img3, content: "Scale up efficiently with our guidance." },
//       ]
//     },
//     {
//       plan: "Standard",
//       price: "₹30,000",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: true },
//         { name: "Payments", status: true },
//         { name: "Promotions", status: false },
//         { name: "Reports", status: false },
//       ],
//       slides: [
//         { image: img1, content: "End-to-end digital transformation support." },
//         { image: img2, content: "Inventory + Payments + Growth tracking." },
//         { image: img3, content: "Real-time dashboards and analytics." },
//       ]
//     },
//     {
//       plan: "Premium",
//       price: "₹50,000",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: true },
//         { name: "Payments", status: true },
//         { name: "Promotions", status: true },
//         { name: "Reports", status: true },
//       ],
//       slides: [
//         { image: img1, content: "Unlock promotions, marketing, and reports." },
//         { image: img2, content: "Full digital + growth + branding support." },
//         { image: img3, content: "Designed for scalable, repeatable success." },
//       ]
//     }
//   ];

//   const handleKnowMore = (index) => {
//     setExpandedIndex(prev => (prev === index ? null : index));
//     setCurrentSlide(0);
//     setTimeout(() => {
//       detailRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   useEffect(() => {
//     if (expandedIndex !== null) {
//       const interval = setInterval(() => {
//         setCurrentSlide((prev) => (prev + 1) % pricingData[expandedIndex].slides.length);
//       }, 4000);
//       return () => clearInterval(interval);
//     }
//   }, [expandedIndex]);

//   return (
//     <>
//       <style>{`
//         .promo-section {
//           padding: 0px 20px;
//           background: white;
//           font-family: sans-serif;
//         }

//         .section-title {
//           padding: 40px 0 20px;
//           color: #eb3d00;
//           text-align: center;
//           font-size: 32px;
//           font-weight: bold;
//         }

//         .pricing-cards {
//           max-width: 1200px;
//           margin: auto;
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           gap: 20px;
//         }

//         .card {
//           background: white;
//           color: #eb3d00;
//           border-radius: 12px;
//           width: 300px;
//           padding: 20px;
//           // box-shadow: 0 4px 12px rgba(0,0,0,0.15);
//           transition: transform 0.3s ease, box-shadow 0.3s ease;
//           cursor: pointer;
//           border: solid 3px #eb3d00;
//           margin-bottom:20px;
//         }

//         .card:hover {
//           transform: translateY(-10px) scale(1.03);
//           // box-shadow: 0 8px 20px rgba(0,0,0,0.2);
//         }

//         .card h3 {
//           text-align: center;
//           font-size: 22px;
//           margin-bottom: 10px;
//            font-weight: bold;
//         }

//         .features-list div {
//           font-size: 18px;
//           margin: 6px 0;
//         }

//         .know-more-btn {
//           background: #eb3d00;
//           color: white;
//           border: none;
//           border-radius: 6px;
//           padding: 10px;
//           font-weight: bold;
//           width: 100%;
//           cursor: pointer;
//           margin-top: 15px;
//         }

//         .slider-wrapper {
//   position: relative;
//   width: 100%;
//   height: 300px;
//   overflow: hidden;
//   border: 2px solid black;
//   border-radius: 10px;
//   background-color:white;
// }

// .slider-inner {
//   display: flex;
//   transition: transform 0.8s ease-in-out;
//   height: 100%;
//   width: 100%;
// }


//         .slide-content {
//   min-width: 100%;
//   display: flex;
//   flex-direction: row;
//   align-items: center;
//   padding: 20px;
//   box-sizing: border-box;
//   background:#eb3d00;
//   height:300px;
// }

 

//         .detail-section {
//           max-width: 1200px;
//           margin: 40px auto;
//         }

//         .detail-text {
//           flex: 1 1 60%;
//           padding: 10px;
//           font-size: 18px;
//           color:white;
//         }

//         .detail-image {
//           flex: 1 1 35%;
//           text-align: center;
//         }

//         .detail-image img {
//      width: 100%;
//      max-width: 300px;
//      height: auto;
//      border-radius: 8px;
//      object-fit: cover;
// }


//         .pay-now-btn {
//           display: block;
//           margin: 20px auto 0;
//           padding: 12px 24px;
//           background-color:rgb(255, 255, 255);
//           color: black;
//           border: none;
//           border-radius: 6px;
//           font-weight: bold;
//           font-size: 16px;
//           cursor: pointer;
//         }

//         @media (max-width: 768px) {
//           .slide-content {
//             flex-direction: column;
//             text-align: center;
//           }

//           .detail-image {
//             order: -1;
//             margin-bottom: 15px;
//           }

//           .detail-text {
//             padding: 0 10px;
//             font-size: 15px;
//           }

//           .detail-image img {
//             max-width: 90%;
//           }
//         }

//         @media (max-width: 480px) {
//           .section-title {
//             font-size: 26px;
//           }
//           .card h3 {
//             font-size: 18px;
//           }
//           .detail-text {
//             font-size: 14px;
//           }
//         }

//         @media (max-width: 360px) {
//           .card {
//             width: 100%;
//           }
//         }
//       `}</style>

//       <div className="promo-section">
//         <h2 className="section-title">Subscription Plans</h2>
//         <div className="pricing-cards">
//           {pricingData.map((plan, i) => (
//             <div key={i} className="card">
//               <h3>{plan.plan}</h3>
//               <p style={{ textAlign: "center", fontWeight: "bold", fontSize: "18px" }}>{plan.price}</p>
//               <div className="features-list">
//                 {plan.features.map((f, idx) => (
//                   <div key={idx}>
//                     {f.status ? "✔️" : "❌"} {idx + 1}. {f.name}
//                   </div>
//                 ))}
//               </div>
//               <button className="know-more-btn" onClick={() => handleKnowMore(i)}>
//                 Know More
//               </button>
//             </div>
//           ))}
//         </div>

//         {expandedIndex !== null && (
//           <div ref={detailRef} className="detail-section">
//             <div className="slider-wrapper">
//               <div className="slider-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
//                 {pricingData[expandedIndex].slides.map((slide, idx) => (
//                   <div key={idx} className="slide-content">
//                     <div className="detail-image">
//                       <img src={slide.image} alt="Slide" />
//                     </div>
//                     <div className="detail-text">
//                       <h3>{pricingData[expandedIndex].plan} Plan Details</h3>
//                       <p>{slide.content}</p>
//                     </div>
//                      <button
//               className="pay-now-btn"
//               onClick={() => window.open("https://maamaas.com", "_blank")}
//             >
//               Subscribe Now
//             </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             {/* <button
//               className="pay-now-btn"
//               onClick={() => window.open("https://maamaas.com", "_blank")}
//             >
//               Subscribe Now
//             </button> */}
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default BusinessPromo;



// import React, { useState, useRef, useEffect } from "react";
// import img1 from "./CHIKEN.jpg";
// import img2 from "./CHIKEN.jpg";
// import img3 from "./CHIKEN.jpg";

// const BusinessPromo = () => {
//   const [expandedIndex, setExpandedIndex] = useState(null);
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const detailRef = useRef(null);

//   const pricingData = [
//     {
//       plan: "Basic",
//       price: "₹0",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: false },
//         { name: "Payments", status: false },
//         { name: "Promotions", status: false },
//         { name: "Reports", status: false },
//       ],
//       slides: [
//         { image: img1, content: "We offer full kitchen solutions to grow your business." },
//         { image: img2, content: "Includes staff training, digital menus, and support." },
//         { image: img3, content: "Scale up efficiently with our guidance." },
//       ]
//     },
//     {
//       plan: "Standard",
//       price: "₹30,000",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: true },
//         { name: "Payments", status: true },
//         { name: "Promotions", status: false },
//         { name: "Reports", status: false },
//       ],
//       slides: [
//         { image: img1, content: "End-to-end digital transformation support." },
//         { image: img2, content: "Inventory + Payments + Growth tracking." },
//         { image: img3, content: "Real-time dashboards and analytics." },
//       ]
//     },
//     {
//       plan: "Premium",
//       price: "₹50,000",
//       features: [
//         { name: "Company", status: true },
//         { name: "Orders", status: true },
//         { name: "Menu", status: true },
//         { name: "Inventory", status: true },
//         { name: "Payments", status: true },
//         { name: "Promotions", status: true },
//         { name: "Reports", status: true },
//       ],
//       slides: [
//         { image: img1, content: "Unlock promotions, marketing, and reports." },
//         { image: img2, content: "Full digital + growth + branding support." },
//         { image: img3, content: "Designed for scalable, repeatable success." },
//       ]
//     }
//   ];

//   const handleKnowMore = (index) => {
//     setExpandedIndex(prev => (prev === index ? null : index));
//     setCurrentSlide(0);
//     setTimeout(() => {
//       detailRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   useEffect(() => {
//     if (expandedIndex !== null) {
//       const interval = setInterval(() => {
//         setCurrentSlide((prev) => (prev + 1) % pricingData[expandedIndex].slides.length);
//       }, 4000);
//       return () => clearInterval(interval);
//     }
//   }, [expandedIndex]);

//   return (
//     <>
//       <style>{`
//         .promo-section {
//           padding: 0px 20px;
//           background: white;
//           font-family: sans-serif;
//         }

//         .section-title {
//           padding: 40px 0 20px;
//           color: #eb3d00;
//           text-align: center;
//           font-size: 32px;
//           font-weight: bold;
//         }

//         .pricing-cards {
//           max-width: 1200px;
//           margin: auto;
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           gap: 20px;
//         }

//         .card {
//           background: white;
//           color: #eb3d00;
//           border-radius: 12px;
//           width: 300px;
//           padding: 20px;
//           border: solid 3px #eb3d00;
//           margin-bottom: 20px;
//           transition: transform 0.3s ease;
//           cursor: pointer;
//         }

//         .card:hover {
//           transform: translateY(-10px) scale(1.03);
//         }

//         .card h3 {
//           text-align: center;
//           font-size: 22px;
//           margin-bottom: 10px;
//           font-weight: bold;
//         }

//         .features-list div {
//           font-size: 18px;
//           margin: 6px 0;
//         }

//         .know-more-btn {
//           background: #eb3d00;
//           color: white;
//           border: none;
//           border-radius: 6px;
//           padding: 10px;
//           font-weight: bold;
//           width: 100%;
//           cursor: pointer;
//           margin-top: 15px;
//         }

//         .slider-wrapper {
//           position: relative;
//           width: 100%;
//           height: 300px;
//           overflow: hidden;
//           border: 2px solid black;
//           border-radius: 10px;
//           background-color: white;
//         }

//         .slider-inner {
//           display: flex;
//           transition: transform 0.8s ease-in-out;
//           height: 100%;
//           width: 100%;
//         }

//         .slide-content {
//           min-width: 100%;
//           display: flex;
//           flex-direction: row;
//           align-items: center;
//           padding: 20px;
//           box-sizing: border-box;
//           background: #eb3d00;
//           height: 300px;
//         }

//         .detail-section {
//           max-width: 1200px;
//           margin: 40px auto;
//         }

//         .detail-text {
//           flex: 1 1 60%;
//           padding: 10px;
//           font-size: 18px;
//           color: white;
//         }

//         .detail-image {
//           flex: 1 1 35%;
//           text-align: center;
//         }

//         .detail-image img {
//           width: 100%;
//           max-width: 300px;
//           height: auto;
//           border-radius: 8px;
//           object-fit: cover;
//         }

//         .pay-now-btn {
//           display: block;
//           margin: 20px auto 0;
//           padding: 12px 24px;
//           background-color: white;
//           color: black;
//           border: none;
//           border-radius: 6px;
//           font-weight: bold;
//           font-size: 16px;
//           cursor: pointer;
//           border: 2px solid #000;
//           transition: background 0.3s ease, color 0.3s ease;
//         }

//         .pay-now-btn:hover {
//           background-color: #eb3d00;
//           color: white;
//         }

//         @media (max-width: 768px) {
//           .slide-content {
//             flex-direction: column;
//             text-align: center;
//             height: auto;
//           }

//           .detail-image {
//             order: -1;
//             margin-bottom: 15px;
//           }

//           .detail-text {
//             padding: 0 10px;
//             font-size: 15px;
//           }

//           .detail-image img {
//             max-width: 90%;
//           }

//           .pay-now-btn {
//             width: 90%;
//             font-size: 15px;
//           }
//         }

//         @media (max-width: 480px) {
//           .section-title {
//             font-size: 26px;
//           }

//           .card h3 {
//             font-size: 18px;
//           }

//           .detail-text {
//             font-size: 14px;
//           }

//           .pay-now-btn {
//             font-size: 14px;
//           }
//         }

//         @media (max-width: 360px) {
//           .card {
//             width: 100%;
//           }

//           .pay-now-btn {
//             width: 100%;
//           }
//         }
//       `}</style>

//       <div className="promo-section">
//         <h2 className="section-title">Subscription Plans</h2>
//         <div className="pricing-cards">
//           {pricingData.map((plan, i) => (
//             <div key={i} className="card">
//               <h3>{plan.plan}</h3>
//               <p style={{ textAlign: "center", fontWeight: "bold", fontSize: "18px" }}>{plan.price}</p>
//               <div className="features-list">
//                 {plan.features.map((f, idx) => (
//                   <div key={idx}>
//                     {f.status ? "✔️" : "❌"} {idx + 1}. {f.name}
//                   </div>
//                 ))}
//               </div>
//               <button className="know-more-btn" onClick={() => handleKnowMore(i)}>
//                 Know More
//               </button>
//             </div>
//           ))}
//         </div>

//         {expandedIndex !== null && (
//           <div ref={detailRef} className="detail-section">
//             <div className="slider-wrapper">
//               <div className="slider-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
//                 {pricingData[expandedIndex].slides.map((slide, idx) => (
//                   <div key={idx} className="slide-content">
//                     <div className="detail-image">
//                       <img src={slide.image} alt="Slide" />
//                     </div>
//                     <div className="detail-text">
//                       <h3>{pricingData[expandedIndex].plan} Plan Details</h3>
//                       <p>{slide.content}</p>
//                     </div>
//                     <button
//                       className="pay-now-btn"
//                       onClick={() => window.open("https://maamaas.com", "_blank")}
//                     >
//                       Subscribe
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default BusinessPromo;



import React, { useState, useRef, useEffect } from "react";
import img1 from "./CHIKEN.jpg";
import img2 from "./CHIKEN.jpg";
import img3 from "./CHIKEN.jpg";

const BusinessPromo = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const detailRef = useRef(null);

  const pricingData = [
    {
      plan: "Basic",
      price: "₹0",
      features: [
        { name: "Company", status: true },
        { name: "Orders", status: true },
        { name: "Menu", status: true },
        { name: "Inventory", status: false },
        { name: "Payments", status: false },
        { name: "Promotions", status: false },
        { name: "Reports", status: false },
      ],
      slides: [
        { image: img1, content: "We offer full kitchen solutions to grow your business." },
        { image: img2, content: "Includes staff training, digital menus, and support." },
        { image: img3, content: "Scale up efficiently with our guidance." },
      ]
    },
    {
      plan: "Standard",
      price: "₹30,000",
      features: [
        { name: "Company", status: true },
        { name: "Orders", status: true },
        { name: "Menu", status: true },
        { name: "Inventory", status: true },
        { name: "Payments", status: true },
        { name: "Promotions", status: false },
        { name: "Reports", status: false },
      ],
      slides: [
        { image: img1, content: "End-to-end digital transformation support." },
        { image: img2, content: "Inventory + Payments + Growth tracking." },
        { image: img3, content: "Real-time dashboards and analytics." },
      ]
    },
    {
      plan: "Premium",
      price: "₹50,000",
      features: [
        { name: "Company", status: true },
        { name: "Orders", status: true },
        { name: "Menu", status: true },
        { name: "Inventory", status: true },
        { name: "Payments", status: true },
        { name: "Promotions", status: true },
        { name: "Reports", status: true },
      ],
      slides: [
        { image: img1, content: "Unlock promotions, marketing, and reports." },
        { image: img2, content: "Full digital + growth + branding support." },
        { image: img3, content: "Designed for scalable, repeatable success." },
      ]
    }
  ];

  const handleKnowMore = (index) => {
    setExpandedIndex(prev => (prev === index ? null : index));
    setCurrentSlide(0);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  useEffect(() => {
    if (expandedIndex !== null) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % pricingData[expandedIndex].slides.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [expandedIndex]);

  return (
    <>
      <style>{`
        .promo-section {
          padding: 0px 20px;
          background: white;
          font-family: sans-serif;
        }

        .section-title {
          padding: 40px 0 20px;
          color: #eb3d00;
          text-align: center;
          font-size: 32px;
          font-weight: bold;
        }

        .pricing-cards {
          max-width: 1200px;
          margin: auto;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 20px;
        }

        .card {
          background: white;
          color: #eb3d00;
          border-radius: 12px;
          width: 300px;
          padding: 20px;
          border: solid 3px #eb3d00;
          margin-bottom: 20px;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .card:hover {
          transform: translateY(-10px) scale(1.03);
        }

        .card h3 {
          text-align: center;
          font-size: 22px;
          margin-bottom: 10px;
          font-weight: bold;
        }

        .features-list div {
          font-size: 18px;
          margin: 6px 0;
        }

        .know-more-btn {
          background: #eb3d00;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 10px;
          font-weight: bold;
          width: 100%;
          cursor: pointer;
          margin-top: 15px;
        }

        .slider-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
          border: 2px solid black;
          border-radius: 10px;
          background-color: white;
        }

        .slider-inner {
          display: flex;
          transition: transform 0.8s ease-in-out;
          width: 100%;
        }

        .slide-content {
          min-width: 100%;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 20px;
          box-sizing: border-box;
          background: #eb3d00;
        }

        .detail-section {
          max-width: 1200px;
          margin: 40px auto;
        }

        .detail-text {
          flex: 1 1 60%;
          padding: 10px;
          font-size: 18px;
          color: white;
        }

        .detail-image {
          flex: 1 1 35%;
          text-align: center;
        }

        .detail-image img {
          width: 100%;
          max-width: 300px;
          height: auto;
          border-radius: 8px;
          object-fit: cover;
        }

        .pay-now-btn {
          display: block;
          margin: 20px auto 0;
          padding: 12px 24px;
          background-color: white;
          color: black;
          border: none;
          border-radius: 6px;
          font-weight: bold;
          font-size: 16px;
          cursor: pointer;
          border: 2px solid #000;
          transition: background 0.3s ease, color 0.3s ease;
        }

        .pay-now-btn:hover {
          background-color: #eb3d00;
          color: white;
        }

        @media (max-width: 768px) {
          .slider-wrapper {
            height: auto;
          }

          .slide-content {
            flex-direction: column;
            text-align: center;
            padding: 15px;
          }

          .detail-image {
            order: -1;
            margin-bottom: 10px;
          }

          .detail-text {
            padding: 0 10px;
            font-size: 15px;
          }

          .detail-image img {
            max-width: 90%;
          }

          .pay-now-btn {
            width: 90%;
            font-size: 15px;
            margin-top: 15px;
          }
        }

        @media (max-width: 480px) {
          .section-title {
            font-size: 26px;
          }

          .card h3 {
            font-size: 18px;
          }

          .detail-text {
            font-size: 14px;
          }

          .pay-now-btn {
            font-size: 14px;
          }
        }

        @media (max-width: 360px) {
          .card {
            width: 100%;
          }

          .pay-now-btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="promo-section">
        <h2 className="section-title">Subscription Plans</h2>
        <div className="pricing-cards">
          {pricingData.map((plan, i) => (
            <div key={i} className="card">
              <h3>{plan.plan}</h3>
              <p style={{ textAlign: "center", fontWeight: "bold", fontSize: "18px" }}>{plan.price}</p>
              <div className="features-list">
                {plan.features.map((f, idx) => (
                  <div key={idx}>
                    {f.status ? "✔️" : "❌"} {idx + 1}. {f.name}
                  </div>
                ))}
              </div>
              <button className="know-more-btn" onClick={() => handleKnowMore(i)}>
                Know More
              </button>
            </div>
          ))}
        </div>

        {expandedIndex !== null && (
          <div ref={detailRef} className="detail-section">
            <div className="slider-wrapper">
              <div className="slider-inner" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {pricingData[expandedIndex].slides.map((slide, idx) => (
                  <div key={idx} className="slide-content">
                    <div className="detail-image">
                      <img src={slide.image} alt="Slide" />
                    </div>
                    <div className="detail-text">
                      <h3>{pricingData[expandedIndex].plan} Plan Details</h3>
                      <p>{slide.content}</p>
                      <button
                        className="pay-now-btn"
                        onClick={() => window.open("https://maamaas.com", "_blank")}
                      >
                        Subscribe
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default BusinessPromo;
