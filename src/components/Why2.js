// import React, { useEffect } from "react";
// import cateringImage from "../Images/chickenburger.jpg";

// const WhyChooseUs = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .why-choose-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         padding: 40px 20px;
//         max-width: 1200px;
//         margin: auto;
//         background-color:#eb3d00;
//       }

//       .why-choose-image {
//         flex: 1 1 300px;
//         max-width: 500px;
//         padding: 10px;
//       }

//       .why-choose-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//       }

//       .why-choose-content {
//         flex: 1 1 300px;
//         padding: 10px 20px;
//       }
// //  #ff6600
//       .why-choose-content h2 {
//         color:white;
//         font-size: 28px;
//         margin-bottom: 10px;
//       }

//       .why-choose-content p {
//         color: white;
//         margin-bottom: 20px;
//         line-height: 1.6;
//       }

//       .feature-item {
//         margin-bottom: 20px;
//         display: flex;
//         align-items: flex-start;
//       }

//       .feature-icon {
//         width: 40px;
//         height: 40px;
//         border-radius: 50%;
//         background-color: #ffe5cc;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         margin-right: 15px;
//         color: white;
//         font-size: 20px;
//       }

//       .feature-text h4 {
//         color: white;
//         margin: 0 0 5px;
//       }

//       .feature-text p {
//         margin: 0;
//         color: white;
//         line-height: 1.4;
//       }

//       @media (max-width: 768px) {
//         .why-choose-container {
//           flex-direction: column;
//           text-align: center;
//         }

//         .feature-item {
//           justify-content: center;
//           text-align: left;
//         }

//         .feature-icon {
//           margin-right: 10px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="why-choose-container">
//       <div className="why-choose-image">
//         <img src={cateringImage} alt="Best Catering" />
//       </div>
//       <div className="why-choose-content">
//         <h2>Why Choose Us?</h2>
//         <p>
//           We’ve been delivering quality food since 2003. Our team
//           of expert chefs and fresh, locally-sourced produce ensures the best
//           experience for every customer.
//         </p>

//         <div className="feature-item">
//           <div className="feature-icon">👨‍🍳</div>
//           <div className="feature-text">
//             <h4>Certified & Expert Chefs</h4>
//             <p>
//               Our chefs are industry certified with years of experience in creating
//               delicious menus.
//             </p>
//           </div>
//         </div>

//         <div className="feature-item">
//           <div className="feature-icon">👍</div>
//           <div className="feature-text">
//             <h4>Premium Quality</h4>
//             <p>
//               Only the freshest ingredients and the best quality products make it to your
//               plate.
//             </p>
//           </div>
//         </div>

//         <div className="feature-item">
//           <div className="feature-icon">🥗</div>
//           <div className="feature-text">
//             <h4>Locally Sourced Produce</h4>
//             <p>
//               We partner with local farmers to bring you organic and healthy food
//               options.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;


// import React, { useEffect } from "react";
// import cateringImage from "../Images/seafood/h5.jpg";

// const WhyChooseUs = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .why-choose-wrapper {
//         //  background: linear-gradient(45deg, #16c4c4, #d9b430fa);
//         background: linear-gradient(45deg, #16c4c4, #096262ff);
//         padding: 50px 20px;
//       }

//       .why-choose-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         max-width: 1200px;
//         margin: auto;
//         background-color: rgba(255,255,255,0.1);
//         padding: 20px;
//         border-radius: 15px;
//         backdrop-filter: blur(4px);
//       }

//       .why-choose-image {
//         flex: 1 1 300px;
//         max-width: 500px;
//         padding: 10px;
//       }

//       .why-choose-image img {
//         width: 100%;
//         height: 500px;
//         border-radius: 12px;
//         object-fit: cover;
//       }

//       .why-choose-content {
//         flex: 1 1 300px;
//         padding: 10px 20px;
//       }

//       .gradient-title {
//         font-size: 34px;
//         font-weight: 800;
//         background: linear-gradient(45deg, #110f08ff, #110f08ff);
//         -webkit-background-clip: text;
//         color: transparent;
//         margin-bottom: 10px;
//       }

//       .why-choose-content p {
//         color: white;
//         margin-bottom: 20px;
//         font-size: 16px;
//       }

//       .feature-item {
//         margin-bottom: 20px;
//         display: flex;
//         align-items: flex-start;
//       }

//       .feature-icon {
//         width: 45px;
//         height: 45px;
//         border-radius: 50%;
//         background: linear-gradient(45deg, #110f08ff, #110f08ff);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         margin-right: 15px;
//         font-size: 22px;
//       }

//       .feature-text h4 {
//         color: #110f08ff;
//         font-size: 20px;
//         margin: 0 0 5px;
//       }

//       .feature-text p {
//         margin: 0;
//         color: #fff;
//         line-height: 1.4;
//       }

//       @media (max-width: 768px) {
//         .why-choose-container {
//           flex-direction: column;
//           text-align: center;
//         }

//         .feature-item {
//           justify-content: center;
//           text-align: left;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   return (
//     <div className="why-choose-wrapper">
//       <div className="why-choose-container">
        
//         <div className="why-choose-image">
//           <img src={cateringImage} alt="Best Catering" />
//         </div>

//         <div className="why-choose-content">
          
//           <h2 className="gradient-title">Why Choose Us?</h2>

//           <p>
//             Supplying premium quality seafood since 2006. Your trusted source for
//             wholesale, retail, and online deliveries.
//           </p>

//           <div className="feature-item">
//             <div className="feature-icon">🐟</div>
//             <div className="feature-text">
//               <h4>Fresh & Premium Fish</h4>
//               <p>
//                 Freshly sourced, cleaned, and delivered—ensuring the richest taste
//                 and highest quality.
//               </p>
//             </div>
//           </div>

//           <div className="feature-item">
//             <div className="feature-icon">🍤</div>
//             <div className="feature-text">
//               <h4>Top-Quality Prawns</h4>
//               <p>
//                 Hand-selected prawns known for size, purity, and freshness—perfect
//                 for any recipe.
//               </p>
//             </div>
//           </div>

//           <div className="feature-item">
//             <div className="feature-icon">🦀</div>
//             <div className="feature-text">
//               <h4>Trusted Fresh Crabs</h4>
//               <p>
//                 Live and fresh crabs with superior taste, trusted by thousands of
//                 customers since 2006.
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;



// import React, { useEffect, useRef } from "react";
// import cateringImage from "../Images/seafood/h5.jpg";

// const WhyChooseUs = () => {
//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .why-choose-wrapper {
//         background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
//         background-size: 400% 400%;
//         animation: gradientShift 8s ease infinite;
//         padding: 80px 20px;
//         // margin-top:30px;
//         position: relative;
//         overflow: hidden;
//       }

//       @keyframes gradientShift {
//         0% { background-position: 0% 50% }
//         50% { background-position: 100% 50% }
//         100% { background-position: 0% 50% }
//       }

//       .why-choose-wrapper::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: 0;
//         right: 0;
//         bottom: 0;
//         background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
//         animation: float 20s linear infinite;
//       }

//       @keyframes float {
//         from { transform: translateX(0) translateY(0); }
//         to { transform: translateX(-100px) translateY(-100px); }
//       }

//       .why-choose-container {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: center;
//         max-width: 1200px;
//         margin: auto;
//         background: rgba(255,255,255,0.1);
//         backdrop-filter: blur(15px);
//         padding: 40px;
//         border-radius: 25px;
//         border: 1px solid rgba(255,255,255,0.2);
//         box-shadow: 0 20px 40px rgba(0,0,0,0.1);
//         position: relative;
//         z-index: 2;
//         gap: 40px;
//       }

//       .why-choose-image {
//         flex: 1 1 400px;
//         max-width: 500px;
//         padding: 20px;
//         opacity: 0;
//         transform: translateX(-50px);
//         transition: all 0.8s ease;
//       }

//       .why-choose-image.animate {
//         opacity: 1;
//         transform: translateX(0);
//       }

//       .why-choose-image img {
//         width: 100%;
//         height: 500px;
//         border-radius: 20px;
//         object-fit: cover;
//         box-shadow: 0 15px 35px rgba(0,0,0,0.2);
//         transition: all 0.5s ease;
//         filter: grayscale(0.2);
//       }

//       .why-choose-image:hover img {
//         transform: scale(1.02) rotate(1deg);
//         filter: grayscale(0);
//         box-shadow: 0 20px 40px rgba(0,0,0,0.3);
//       }

//       .why-choose-content {
//         flex: 1 1 400px;
//         padding: 20px;
//         opacity: 0;
//         transform: translateX(50px);
//         transition: all 0.8s ease 0.2s;
//       }

//       .why-choose-content.animate {
//         opacity: 1;
//         transform: translateX(0);
//       }

//       .gradient-title {
//         font-size: clamp(2rem, 4vw, 3rem);
//         font-weight: 800;
//         background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//         margin-bottom: 20px;
//         position: relative;
//       }

//       .gradient-title::after {
//         content: '';
//         position: absolute;
//         bottom: -10px;
//         left: 0;
//         width: 80px;
//         height: 4px;
//         background: linear-gradient(90deg, #16c4c4, #e0f7fa);
//         border-radius: 2px;
//       }

//       .why-choose-content p {
//         color: #e0f7fa;
//         margin-bottom: 30px;
//         font-size: 1.1rem;
//         line-height: 1.7;
//         text-shadow: 0 1px 2px rgba(0,0,0,0.1);
//       }

//       .feature-item {
//         margin-bottom: 25px;
//         display: flex;
//         align-items: flex-start;
//         background: rgba(255,255,255,0.1);
//         backdrop-filter: blur(10px);
//         padding: 20px;
//         border-radius: 15px;
//         border: 1px solid rgba(255,255,255,0.2);
//         transition: all 0.3s ease;
//         cursor: pointer;
//       }

//       .feature-item:hover {
//         transform: translateX(10px);
//         background: rgba(255,255,255,0.15);
//         box-shadow: 0 10px 25px rgba(0,0,0,0.1);
//       }

//       .feature-icon {
//         width: 60px;
//         height: 60px;
//         border-radius: 50%;
//         background: linear-gradient(135deg, #16c4c4 0%, #0d8e8e 100%);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         margin-right: 20px;
//         font-size: 24px;
//         flex-shrink: 0;
//         transition: all 0.3s ease;
//         box-shadow: 0 5px 15px rgba(22,196,196,0.3);
//       }

//       .feature-item:hover .feature-icon {
//         transform: scale(1.1) rotate(10deg);
//         box-shadow: 0 8px 20px rgba(22,196,196,0.4);
//       }

//       .feature-text h4 {
//         color: #ffffff;
//         font-size: 1.3rem;
//         margin: 0 0 8px;
//         font-weight: 600;
//       }

//       .feature-text p {
//         margin: 0;
//         color: #e0f7fa;
//         line-height: 1.6;
//         font-size: 1rem;
//       }

//       @media (max-width: 768px) {
//         .why-choose-wrapper {
//           padding: 60px 15px;
//         }

//         .why-choose-container {
//           flex-direction: column;
//           text-align: center;
//           padding: 30px 20px;
//           gap: 30px;
//         }

//         .why-choose-image, .why-choose-content {
//           opacity: 1;
//           transform: none;
//         }

//         .feature-item {
//           justify-content: center;
//           text-align: left;
//           padding: 15px;
//         }

//         .gradient-title::after {
//           left: 50%;
//           transform: translateX(-50%);
//         }

//         .why-choose-image img {
//           height: 400px;
//         }
//       }

//       @media (max-width: 480px) {
//         .why-choose-wrapper {
//           padding: 40px 10px;
//         }

//         .why-choose-container {
//           padding: 20px 15px;
//         }

//         .feature-item {
//           flex-direction: column;
//           text-align: center;
//           align-items: center;
//         }

//         .feature-icon {
//           margin-right: 0;
//           margin-bottom: 15px;
//         }

//         .why-choose-image img {
//           height: 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     // Intersection Observer for animations
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           if (imageRef.current) imageRef.current.classList.add('animate');
//           if (contentRef.current) contentRef.current.classList.add('animate');
//         }
//       });
//     }, { threshold: 0.2 });

//     if (containerRef.current) observer.observe(containerRef.current);

//     return () => {
//       document.head.removeChild(style);
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="why-choose-wrapper" ref={containerRef}>
//       <div className="why-choose-container">
//         <div className="why-choose-image" ref={imageRef}>
//           <img src={cateringImage} alt="Best Catering" />
//         </div>

//         <div className="why-choose-content" ref={contentRef}>
//           <h2 className="gradient-title">Why Choose Us?</h2>

//           <p>
//             Supplying premium quality seafood since 2006. Your trusted source for
//             wholesale, retail, and online deliveries with unmatched freshness and taste.
//           </p>

//           <div className="feature-item">
//             <div className="feature-icon">🐟</div>
//             <div className="feature-text">
//               <h4>Fresh & Premium Fish</h4>
//               <p>
//                 Freshly sourced, cleaned, and delivered—ensuring the richest taste
//                 and highest quality from coastal waters.
//               </p>
//             </div>
//           </div>

//           <div className="feature-item">
//             <div className="feature-icon">🍤</div>
//             <div className="feature-text">
//               <h4>Top-Quality Prawns</h4>
//               <p>
//                 Hand-selected prawns known for size, purity, and freshness—perfect
//                 for any recipe and cooking style.
//               </p>
//             </div>
//           </div>

//           <div className="feature-item">
//             <div className="feature-icon">🦀</div>
//             <div className="feature-text">
//               <h4>Trusted Fresh Crabs</h4>
//               <p>
//                 Live and fresh crabs with superior taste, trusted by thousands of
//                 customers since 2006 across India.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;

// import React, { useEffect, useRef } from "react";
// import cateringImage from "../Images/seafood/h5.jpg";

// const WhyChooseUs = () => {
//   const containerRef = useRef(null);
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);
//   const listRefs = useRef([]);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .why-choose-container {
//         background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
//         background-size: 400% 400%;
//         animation: gradientShift 8s ease infinite;
//         padding: 100px 20px;
//         color: #fff;
//         position: relative;
//         overflow: hidden;
//       }

//       @keyframes gradientShift {
//         0% { background-position: 0% 50% }
//         50% { background-position: 100% 50% }
//         100% { background-position: 0% 50% }
//       }

//       .why-choose-container::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: 0;
//         right: 0;
//         bottom: 0;
//         background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E");
//         animation: float 20s linear infinite;
//       }

//       @keyframes float {
//         from { transform: translateX(0) translateY(0); }
//         to { transform: translateX(-100px) translateY(-100px); }
//       }

//       .floating-elements {
//         position: absolute;
//         width: 100%;
//         height: 100%;
//         top: 0;
//         left: 0;
//         pointer-events: none;
//       }

//       .floating-element {
//         position: absolute;
//         border-radius: 50%;
//         animation: floatElement 15s ease-in-out infinite;
//       }

//       .floating-element:nth-child(1) {
//         width: 120px;
//         height: 120px;
//         background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
//         top: 20%;
//         left: 10%;
//         animation-delay: 0s;
//       }

//       .floating-element:nth-child(2) {
//         width: 80px;
//         height: 80px;
//         background: radial-gradient(circle, rgba(22,196,196,0.2) 0%, transparent 70%);
//         top: 60%;
//         right: 15%;
//         animation-delay: 5s;
//       }

//       .floating-element:nth-child(3) {
//         width: 100px;
//         height: 100px;
//         background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
//         bottom: 20%;
//         left: 20%;
//         animation-delay: 10s;
//       }

//       @keyframes floatElement {
//         0%, 100% {
//           transform: translateY(0px) rotate(0deg) scale(1);
//         }
//         33% {
//           transform: translateY(-30px) rotate(120deg) scale(1.1);
//         }
//         66% {
//           transform: translateY(15px) rotate(240deg) scale(0.9);
//         }
//       }

//       .content-wrapper {
//         max-width: 1200px;
//         margin: 0 auto;
//         display: flex;
//         flex-direction: row;
//         align-items: center;
//         gap: 60px;
//         position: relative;
//         z-index: 2;
//       }

//       .image-container {
//   flex: 1;
//   /* REMOVE animation */
//   opacity: 1;
//   transform: none;
//   transition: none;
// }

// .image-container.animate {
//   /* REMOVE animation */
//   opacity: 1;
//   transform: none;
// }

// .feature-image {
//   width: 83%;
//   border-radius: 25px;
//   box-shadow: 
//     0 25px 50px rgba(0,0,0,0.3),
//     0 0 80px rgba(22,196,196,0.2);

//   /* REMOVE animation */
//   transition: none;
//   filter: brightness(1);
//   position: relative;
//   overflow: hidden;
// }

// .image-container:hover .feature-image {
//   /* REMOVE hover animations */
//   transform: none;
//   filter: brightness(1);
//   box-shadow: 
//     0 25px 50px rgba(0,0,0,0.3),
//     0 0 80px rgba(22,196,196,0.2);
// }

// .feature-image::before {
//   content: '';
//   position: absolute;
//   top: 0;
//   left: 0; /* fixed */
//   width: 100%;
//   height: 100%;

//   /* REMOVE shine effect */
//   background: none;
//   transition: none;
// }

// .image-container:hover .feature-image::before {
//   left: 0; /* no movement */
// }


//       .content-container {
//         flex: 1;
//         opacity: 0;
//         transform: translateX(50px);
//         transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
//       }

//       .content-container.animate {
//         opacity: 1;
//         transform: translateX(0);
//       }

//       .section-title {
//         font-size: clamp(2.5rem, 4vw, 3.5rem);
//         font-weight: 800;
//         margin-bottom: 20px;
//         background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//         position: relative;
//         display: inline-block;
//       }

//       .section-title::after {
//         content: '';
//         position: absolute;
//         bottom: -10px;
//         left: 0;
//         width: 80px;
//         height: 4px;
//         background: linear-gradient(90deg, #16c4c4, #e0f7fa);
//         border-radius: 2px;
//         animation: titleUnderline 3s ease-in-out infinite;
//       }

//       @keyframes titleUnderline {
//         0%, 100% { width: 80px; }
//         50% { width: 120px; }
//       }

//       .section-description {
//         font-size: 1.2rem;
//         line-height: 1.7;
//         color: #e0f7fa;
//         margin-bottom: 30px;
//         text-shadow: 0 1px 2px rgba(0,0,0,0.1);
//       }

//       .features-list {
//         margin-top: 30px;
//         list-style: none;
//         padding: 0;
//       }

//       .feature-item {
//         display: flex;
//         align-items: center;
//         gap: 15px;
//         margin-bottom: 20px;
//         padding: 15px 20px;
//         background: rgba(255,255,255,0.1);
//         backdrop-filter: blur(10px);
//         border-radius: 15px;
//         border: 1px solid rgba(255,255,255,0.2);
//         transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//         opacity: 0;
//         transform: translateX(30px);
//         position: relative;
//         overflow: hidden;
//       }

//       .feature-item.animate {
//         opacity: 1;
//         transform: translateX(0);
//       }

//       .feature-item::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: -100%;
//         width: 100%;
//         height: 100%;
//         background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
//         transition: left 0.5s ease;
//       }

//       .feature-item:hover::before {
//         left: 100%;
//       }

//       .feature-item:hover {
//         transform: translateX(10px);
//         background: rgba(255,255,255,0.15);
//         border-color: rgba(255,255,255,0.3);
//         box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//       }

//       .feature-icon {
//         width: 50px;
//         height: 50px;
//         border-radius: 50%;
//         background: linear-gradient(135deg, #16c4c4, #0d8e8e);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         font-size: 1.3rem;
//         flex-shrink: 0;
//         transition: all 0.3s ease;
//         box-shadow: 0 5px 15px rgba(22,196,196,0.3);
//       }

//       .feature-item:hover .feature-icon {
//         transform: scale(1.1) rotate(10deg);
//         box-shadow: 0 8px 20px rgba(22,196,196,0.4);
//       }

//       .feature-text {
//         font-size: 1.1rem;
//         color: #ffffff;
//         font-weight: 500;
//         line-height: 1.4;
//       }

//       /* Stagger animation for list items */
//       .feature-item:nth-child(1) { transition-delay: 0.4s; }
//       .feature-item:nth-child(2) { transition-delay: 0.5s; }
//       .feature-item:nth-child(3) { transition-delay: 0.6s; }
//       .feature-item:nth-child(4) { transition-delay: 0.7s; }

//       /* Responsive Design */
//       @media (max-width: 1024px) {
//         .content-wrapper {
//           gap: 40px;
//         }
        
//         .feature-item {
//           padding: 12px 18px;
//         }
        
//         .feature-icon {
//           width: 45px;
//           height: 45px;
//           font-size: 1.2rem;
//         }
//       }

//       @media (max-width: 768px) {
//         .why-choose-container {
//           padding: 80px 15px;
//         }

//         .content-wrapper {
//           flex-direction: column;
//           gap: 40px;
//           text-align: center;
//         }

//         .image-container,
//         .content-container {
//           opacity: 1;
//           transform: none;
//         }

//         .section-title::after {
//           left: 50%;
//           transform: translateX(-50%);
//         }

//         .feature-item {
//           justify-content: center;
//           text-align: left;
//         }
//       }

//       @media (max-width: 480px) {
//         .why-choose-container {
//           padding: 60px 10px;
//         }

//         .section-title {
//           font-size: 2rem;
//         }

//         .section-description {
//           font-size: 1.1rem;
//         }

//         .feature-item {
//           padding: 10px 15px;
//           margin-bottom: 15px;
//         }

//         .feature-text {
//           font-size: 1rem;
//         }

//         .feature-icon {
//           width: 40px;
//           height: 40px;
//           font-size: 1.1rem;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     // Intersection Observer for animations
//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           if (imageRef.current) imageRef.current.classList.add('animate');
//           if (contentRef.current) contentRef.current.classList.add('animate');
          
//           // Animate list items with delay
//           listRefs.current.forEach((ref, index) => {
//             if (ref) {
//               setTimeout(() => {
//                 ref.classList.add('animate');
//               }, index * 100 + 800);
//             }
//           });
//         }
//       });
//     }, { threshold: 0.2 });

//     if (containerRef.current) observer.observe(containerRef.current);

//     return () => {
//       document.head.removeChild(style);
//       observer.disconnect();
//     };
//   }, []);

//   const features = [
//     {
//       icon: "⭐",
//       text: "Fresh & Premium Quality Seafood"
//     },
//     {
//       icon: "🧼",
//       text: "Hygienic Processing & Packaging"
//     },
//     {
//       icon: "🚚",
//       text: "Fast Delivery Services"
//     },
//     {
//       icon: "👥",
//       text: "Trusted by Thousands of Customers"
//     }
//   ];

//   return (
//     <div className="why-choose-container" ref={containerRef}>
//       {/* Floating Background Elements */}
//       <div className="floating-elements">
//         <div className="floating-element"></div>
//         <div className="floating-element"></div>
//         <div className="floating-element"></div>
//       </div>

//       <div className="content-wrapper">
//         {/* Left Image */}
//         <div className="image-container" ref={imageRef}>
//           <img
//             src={cateringImage}
//             alt="Why Choose Us"
//             className="feature-image"
//           />
//         </div>

//         {/* Right Content */}
//         <div className="content-container" ref={contentRef}>
//           <h2 className="section-title">
//             Why Choose Us?
//           </h2>
//           <p className="section-description">
//             We provide high-quality fresh seafood sourced directly from trusted
//             suppliers. Our team ensures proper hygiene, fast delivery, and the
//             best service to make your experience smooth and reliable.
//           </p>

//           <ul className="features-list">
//             {features.map((feature, index) => (
//               <li
//                 key={index}
//                 className="feature-item"
//                 ref={el => listRefs.current[index] = el}
//               >
//                 <div className="feature-icon">
//                   {feature.icon}
//                 </div>
//                 <span className="feature-text">{feature.text}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseUs;

import React, { useEffect, useRef } from "react";
import cateringImage from "../Images/seafood/a1.jpg";

const WhyChooseUs = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const listRefs = useRef([]);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .why-choose-container {
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
        background-size: 400% 400%;
        animation: gradientShift 8s ease infinite;
        padding: 30px 0px;
        color: #fff;
        position: relative;
        overflow: hidden;
      }

      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .why-choose-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E");
        animation: float 20s linear infinite;
      }

      @keyframes float {
        from { transform: translateX(0) translateY(0); }
        to { transform: translateX(-100px) translateY(-100px); }
      }

      /* Fish Swimming Animations - Only Merayin Fish */
      .fish-container {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        pointer-events: none;
        z-index: 1;
      }

      .fish {
        position: absolute;
        font-size: 3rem;
        opacity: 0.7;
        animation: swimRealistic 25s linear infinite;
        filter: drop-shadow(0 3px 8px rgba(0,0,0,0.4));
        text-shadow: 0 0 15px rgba(255,255,255,0.4);
        z-index: 1;
      }

      /* Realistic swimming animation with smooth curves */
      @keyframes swimRealistic {
        0% {
          transform: translateX(120vw) translateY(0px) scaleX(1) rotate(0deg);
        }
        10% {
          transform: translateX(95vw) translateY(-25px) scaleX(1) rotate(-5deg);
        }
        20% {
          transform: translateX(75vw) translateY(15px) scaleX(1) rotate(3deg);
        }
        30% {
          transform: translateX(60vw) translateY(-35px) scaleX(1) rotate(-3deg);
        }
        40% {
          transform: translateX(45vw) translateY(20px) scaleX(1) rotate(2deg);
        }
        50% {
          transform: translateX(30vw) translateY(-15px) scaleX(1) rotate(-2deg);
        }
        60% {
          transform: translateX(15vw) translateY(30px) scaleX(1) rotate(4deg);
        }
        70% {
          transform: translateX(0vw) translateY(-20px) scaleX(1) rotate(-4deg);
        }
        80% {
          transform: translateX(-15vw) translateY(25px) scaleX(1) rotate(3deg);
        }
        90% {
          transform: translateX(-30vw) translateY(-10px) scaleX(1) rotate(-3deg);
        }
        100% {
          transform: translateX(-45vw) translateY(0px) scaleX(1) rotate(0deg);
        }
      }

      /* Fish Tail Animation */
      @keyframes fishTail {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(-15deg); }
        50% { transform: rotate(0deg); }
        75% { transform: rotate(15deg); }
      }

      .fish::after {
        content: '';
        position: absolute;
        font-size: 1.5rem;
        animation: fishTail 0.8s ease-in-out infinite;
      }

      /* Merayin Fish - Silver with realistic appearance */
      .fish-merayin {
        color: #C0C0C0;
        filter: drop-shadow(0 3px 8px rgba(192,192,192,0.6));
        text-shadow: 0 0 20px rgba(255,255,255,0.6);
      }
      .fish-merayin::after {
        content: '𓆟';
        right: -25px;
        top: 5px;
        color: #A0A0A0;
      }

      /* Individual Fish Positioning and Timing */
      .fish-1 {
        top: 12%;
        animation-delay: 0s;
        animation-duration: 28s;
      }

      .fish-2 {
        top: 25%;
        animation-delay: 4s;
        animation-duration: 32s;
      }

      .fish-3 {
        top: 38%;
        animation-delay: 8s;
        animation-duration: 26s;
      }

      .fish-4 {
        top: 52%;
        animation-delay: 12s;
        animation-duration: 30s;
      }

      .fish-5 {
        top: 65%;
        animation-delay: 16s;
        animation-duration: 34s;
      }

      .fish-6 {
        top: 78%;
        animation-delay: 20s;
        animation-duration: 29s;
      }

      .fish-7 {
        top: 18%;
        animation-delay: 24s;
        animation-duration: 31s;
      }

      .fish-8 {
        top: 45%;
        animation-delay: 28s;
        animation-duration: 27s;
      }

      .fish-9 {
        top: 72%;
        animation-delay: 32s;
        animation-duration: 33s;
      }

      .fish-10 {
        top: 32%;
        animation-delay: 36s;
        animation-duration: 25s;
      }

      .floating-elements {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        pointer-events: none;
      }

      .floating-element {
        position: absolute;
        border-radius: 50%;
        animation: floatElement 15s ease-in-out infinite;
      }

      .floating-element:nth-child(1) {
        width: 120px;
        height: 120px;
        background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
        top: 20%;
        left: 10%;
        animation-delay: 0s;
      }

      .floating-element:nth-child(2) {
        width: 80px;
        height: 80px;
        background: radial-gradient(circle, rgba(22,196,196,0.2) 0%, transparent 70%);
        top: 60%;
        right: 15%;
        animation-delay: 5s;
      }

      .floating-element:nth-child(3) {
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
        bottom: 20%;
        left: 20%;
        animation-delay: 10s;
      }

      @keyframes floatElement {
        0%, 100% {
          transform: translateY(0px) rotate(0deg) scale(1);
        }
        33% {
          transform: translateY(-30px) rotate(120deg) scale(1.1);
        }
        66% {
          transform: translateY(15px) rotate(240deg) scale(0.9);
        }
      }

      .content-wrapper {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 60px;
        position: relative;
        z-index: 2;
      }

      .image-container {
        flex: 1;
        opacity: 1;
        transform: none;
        transition: none;
      }

      .image-container.animate {
        opacity: 1;
        transform: none;
      }

      .feature-image {
        width: 83%;
        border-radius: 25px;
        box-shadow: 
          0 25px 50px rgba(0,0,0,0.3),
          0 0 80px rgba(22,196,196,0.2);
        transition: none;
        filter: brightness(1);
        position: relative;
        overflow: hidden;
      }

      .image-container:hover .feature-image {
        transform: none;
        filter: brightness(1);
        box-shadow: 
          0 25px 50px rgba(0,0,0,0.3),
          0 0 80px rgba(22,196,196,0.2);
      }

      .feature-image::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: none;
        transition: none;
      }

      .image-container:hover .feature-image::before {
        left: 0;
      }

      .content-container {
        flex: 1;
        opacity: 0;
        transform: translateX(50px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s;
      }

      .content-container.animate {
        opacity: 1;
        transform: translateX(0);
      }

      .section-title {
        font-size: clamp(2.5rem, 4vw, 3.5rem);
        font-weight: 800;
        margin-bottom: 20px;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        position: relative;
        display: inline-block;
      }

      .section-title::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 0;
        width: 80px;
        height: 4px;
        background: linear-gradient(90deg, #16c4c4, #e0f7fa);
        border-radius: 2px;
        animation: titleUnderline 3s ease-in-out infinite;
      }

      @keyframes titleUnderline {
        0%, 100% { width: 80px; }
        50% { width: 120px; }
      }

      .section-description {
        font-size: 1.2rem;
        line-height: 1.7;
        color: #e0f7fa;
        margin-bottom: 30px;
        text-shadow: 0 1px 2px rgba(0,0,0,0.1);
      }

      .features-list {
        margin-top: 30px;
        list-style: none;
        padding: 0;
      }

      .feature-item {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 20px;
        padding: 15px 20px;
        // background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        border-radius: 15px;
        // border: 1px solid rgba(255,255,255,0.2);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        opacity: 0;
        transform: translateX(30px);
        position: relative;
        overflow: hidden;
      }

      .feature-item.animate {
        opacity: 1;
        transform: translateX(0);
      }

      .feature-item::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
        transition: left 0.5s ease;
      }

      .feature-item:hover::before {
        left: 100%;
      }

      .feature-item:hover {
        transform: translateX(10px);
        background: rgba(255,255,255,0.15);
        border-color: rgba(255,255,255,0.3);
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
      }

      .feature-icon {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #16c4c4, #0d8e8e);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.3rem;
        flex-shrink: 0;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(22,196,196,0.3);
      }

      .feature-item:hover .feature-icon {
        transform: scale(1.1) rotate(10deg);
        box-shadow: 0 8px 20px rgba(22,196,196,0.4);
      }

      .feature-text {
        font-size: 1.1rem;
        color: #ffffff;
        font-weight: 500;
        line-height: 1.4;
      }

      /* Stagger animation for list items */
      .feature-item:nth-child(1) { transition-delay: 0.4s; }
      .feature-item:nth-child(2) { transition-delay: 0.5s; }
      .feature-item:nth-child(3) { transition-delay: 0.6s; }
      .feature-item:nth-child(4) { transition-delay: 0.7s; }

      /* Bubbles Animation */
      .bubble {
        position: absolute;
        background: rgba(255,255,255,0.1);
        border-radius: 50%;
        animation: bubbleFloat 8s ease-in-out infinite;
        z-index: 0;
      }

      @keyframes bubbleFloat {
        0% {
          transform: translateY(100vh) scale(0);
          opacity: 0;
        }
        10% {
          opacity: 0.3;
        }
        50% {
          opacity: 0.6;
        }
        90% {
          opacity: 0.2;
        }
        100% {
          transform: translateY(-100px) scale(1.2);
          opacity: 0;
        }
      }

      /* Responsive Design */
      @media (max-width: 1024px) {
        .content-wrapper {
          gap: 40px;
        }
        
        .feature-item {
          padding: 12px 18px;
        }
        
        .feature-icon {
          width: 45px;
          height: 45px;
          font-size: 1.2rem;
        }

        .fish {
          font-size: 2.5rem;
        }
      }

      @media (max-width: 768px) {
        .why-choose-container {
          padding: 80px 15px;
        }

        .content-wrapper {
          flex-direction: column;
          gap: 40px;
          text-align: center;
        }

        .image-container,
        .content-container {
          opacity: 1;
          transform: none;
        }

        .section-title::after {
          left: 50%;
          transform: translateX(-50%);
        }

        .feature-item {
          // justify-content: center;
          text-align: left;
        }

        .fish {
          font-size: 2rem;
        }
      }

      @media (max-width: 480px) {
        .why-choose-container {
          padding: 60px 10px;
        }

        .section-title {
          font-size: 2rem;
        }

        .section-description {
          font-size: 1.1rem;
        }

        .feature-item {
          padding: 10px 15px;
          margin-bottom: 15px;
        }

        .feature-text {
          font-size: 1rem;
        }

        .feature-icon {
          width: 40px;
          height: 40px;
          font-size: 1.1rem;
        }

        .fish {
          font-size: 1.5rem;
        }
      }
    `;
    document.head.appendChild(style);

    // Create bubbles dynamically
    const createBubbles = () => {
      const bubbleContainer = document.querySelector('.floating-elements');
      if (bubbleContainer) {
        for (let i = 0; i < 15; i++) {
          const bubble = document.createElement('div');
          bubble.className = 'bubble';
          bubble.style.left = `${Math.random() * 100}%`;
          bubble.style.width = `${Math.random() * 20 + 5}px`;
          bubble.style.height = bubble.style.width;
          bubble.style.animationDelay = `${Math.random() * 8}s`;
          bubble.style.animationDuration = `${Math.random() * 6 + 4}s`;
          bubbleContainer.appendChild(bubble);
        }
      }
    };

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (imageRef.current) imageRef.current.classList.add('animate');
          if (contentRef.current) contentRef.current.classList.add('animate');
          
          // Animate list items with delay
          listRefs.current.forEach((ref, index) => {
            if (ref) {
              setTimeout(() => {
                ref.classList.add('animate');
              }, index * 100 + 800);
            }
          });

          // Create bubbles when section is visible
          createBubbles();
        }
      });
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  const features = [
    {
      icon: "⭐",
      text: "Fresh & Premium Quality Seafood"
    },
    {
      icon: "🧼",
      text: "Hygienic Processing & Packaging"
    },
    {
      icon: "🚚",
      text: "Fast Delivery Services"
    },
    {
      icon: "👥",
      text: "Trusted by Thousands of Customers"
    }
  ];

  return (
    <div className="why-choose-container" ref={containerRef}>
      {/* Realistic Fish Swimming Animation - Only Merayin Fish */}
      <div className="fish-container">
        {[...Array(10)].map((_, index) => (
          <div 
            key={index}
            className={`fish fish-${index + 1} fish-merayin`}
          >
            𓆟
          </div>
        ))}
      </div>

      {/* Floating Background Elements & Bubbles */}
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        {/* Bubbles will be created dynamically */}
      </div>

      <div className="content-wrapper">
        {/* Left Image */}
        <div className="image-container" ref={imageRef}>
          <img
            src={cateringImage}
            alt="Why Choose Us"
            className="feature-image"
          />
        </div>

        {/* Right Content */}
        <div className="content-container" ref={contentRef}>
          <h2 className="section-title">
            Why Choose Us?
          </h2>
          <p className="section-description">
            We provide high-quality fresh seafood sourced directly from trusted
            suppliers. Our team ensures proper hygiene, fast delivery, and the
            best service to make your experience smooth and reliable.
          </p>

          <ul className="features-list">
            {features.map((feature, index) => (
              <li
                key={index}
                className="feature-item"
                ref={el => listRefs.current[index] = el}
              >
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <span className="feature-text">{feature.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;