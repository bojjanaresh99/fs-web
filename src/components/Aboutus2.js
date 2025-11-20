// import React, { useEffect } from "react";

// const AboutUsRestaurant = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: #ffffff;
//         display: flex;
//         justify-content: center;
//         padding: 40px 30px;
//         box-sizing: border-box;
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 40px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//       }

//       .about-content h2,
//       .about-content h4 {
//         font-size: 32px;
//         color: #eb3d00;
//         margin-bottom: 15px;
//       }

//       .about-content p {
//         font-size: 16px;
//         color:black;
//         margin-bottom: 30px;
//         line-height: 1.5;
//       }

//       .about-grid {
//         display: grid;
//         grid-template-columns: repeat(2, minmax(160px, 1fr));
//         gap: 20px;
//       }

//       .about-grid-item {
//         padding: 15px;
//         border-radius: 8px;
//         transition: transform 0.3s ease;
//         background: #f8f8f8;
//         border: 2px solid #eb3d00;
//       }

//       .about-grid-item:hover {
//         transform: translateY(-5px);
//       }

//       .about-grid-item span {
//         font-size: 28px;
//         color: #eb3d00;
//         font-weight: bold;
//         display: block;
//         margin-bottom: 8px;
//       }

//       .about-grid-item h3 {
//         font-size: 16px;
//         margin-bottom: 8px;
//         color:black;
//       }

//       .about-grid-item p {
//         font-size: 13px;
//         color:black;
//       }

//       .about-image {
//         flex: 1;
//         max-width: 500px;
//       }

//       .about-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         object-fit: cover;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 20px;
//         }

//         .about-content h2,
//         .about-content h4 {
//           font-size: 24px;
//         }

//         .about-content p {
//           font-size: 13px;
//         }

//         .about-grid {
//           grid-template-columns: 1fr;
//           gap: 15px;
//         }

//         .about-image {
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="about-container">
//         <div className="about-image">
//           <img
//             src="/images/banner-image.png"
//             alt="About SpiceHub Restaurant"
//           />
//         </div>
//         <div className="about-content">
//           <h4>About Us</h4>
//           <p>
//             HFC Hunger Fried Chicken was born out of a passion for delicious,hand-breaded
//             fried chicken.Our founder's secret recipe has been perfected over the years to
//             bring you the crispiest,juisiest chicken in town.
//           </p>
//           <div className="about-grid">
//             <div className="about-grid-item">
//               <span>1.</span>
//               <h3>Who We Are</h3>
//               <p>
//                 A team of passionate chefs and staff delivering delightful dishes crafted
//                 with love and tradition.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>2.</span>
//               <h3>What We Serve</h3>
//               <p>
//                 From spicy curries to sizzling grills, we serve an array of global and
//                 local favorites to satisfy every palate.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>3.</span>
//               <h3>Our Philosophy</h3>
//               <p>
//                 Fresh ingredients, authentic recipes, and exceptional service are at
//                 the heart of everything we do.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>4.</span>
//               <h3>Creating Memories</h3>
//               <p>
//                 We strive to make each dining experience memorable, perfect for
//                 celebrations, gatherings, or casual dining.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;




// import React, { useEffect } from "react";

// const AboutUsRestaurant = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: #ffffff;
//         display: flex;
//         justify-content: center;
//         padding: 40px 30px;
//         box-sizing: border-box;
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 40px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//       }

//       .about-content h2,
//       .about-content h4 {
//         font-size: 32px;
//         color: #eb3d00;
//         margin-bottom: 15px;
//       }

//       .about-content > p {
//         font-size: 18px;
//         color: black;
//         margin-bottom: 30px;
//         line-height: 1.5;
//         font-weight: bold;
//       }

//       .about-grid {
//         display: grid;
//         grid-template-columns: repeat(2, minmax(160px, 1fr));
//         gap: 20px;
//       }

//       .about-grid-item {
//         padding: 15px;
//         border-radius: 8px;
//         transition: transform 0.3s ease;
//         background: #f8f8f8;
//         border: 2px solid #eb3d00;
//       }

//       .about-grid-item:hover {
//         transform: translateY(-5px);
//       }

//       .about-grid-item span {
//         font-size: 28px;
//         color: #eb3d00;
//         font-weight: bold;
//         display: block;
//         margin-bottom: 8px;
//       }

//       .about-grid-item h3 {
//         font-size: 20px;
//         margin-bottom: 8px;
//         color: black;
//       }

//       .about-grid-item p {
//         font-size: 17px;
//         color: black;
//         font-weight: normal;
//       }

//       .about-image {
//         flex: 1;
//         max-width: 500px;
//       }

//       .about-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         object-fit: cover;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 20px;
//         }

//         .about-content h2,
//         .about-content h4 {
//           font-size: 18px;
//         }

//         .about-content > p {
//           font-size: 16px;
//         }

//         .about-grid {
//           grid-template-columns: 1fr;
//           gap: 15px;
//         }

//         .about-grid-item h3 {
//           font-size: 18px;
//         }

//         .about-grid-item p {
//           font-size: 15px;
//         }

//         .about-image {
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="about-container">
//         <div className="about-image">
//           <img
//             src="/images/banner-image.png"
//             alt="About SpiceHub Restaurant"
//           />
//         </div>
//         <div className="about-content">
//           <h4>About Us</h4>
//           <p>
//             HFC Hunger Fried Chicken was born out of a passion for delicious, hand-breaded
//             fried chicken. Our founder's secret recipe has been perfected over the years to
//             bring you the crispiest, juiciest chicken in town.
//           </p>
//           <div className="about-grid">
//             <div className="about-grid-item">
//               <span>1.</span>
//               <h3>Who We Are</h3>
//               <p>
//                 A team of passionate chefs and staff delivering delightful dishes crafted
//                 with love and tradition.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>2.</span>
//               <h3>What We Serve</h3>
//               <p>
//                 From spicy curries to sizzling grills, we serve an array of global and
//                 local favorites to satisfy every palate.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>3.</span>
//               <h3>Our Philosophy</h3>
//               <p>
//                 Fresh ingredients, authentic recipes, and exceptional service are at
//                 the heart of everything we do.
//               </p>
//             </div>
//             <div className="about-grid-item">
//               <span>4.</span>
//               <h3>Creating Memories</h3>
//               <p>
//                 We strive to make each dining experience memorable, perfect for
//                 celebrations, gatherings, or casual dining.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;




// import React, { useEffect, useRef } from "react";

// const AboutUsRestaurant = () => {
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.2,
//     };

//     const handleIntersection = (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate-slide-in");
//           observer.unobserve(entry.target);
//         }
//       });
//     };

//     const observer = new IntersectionObserver(handleIntersection, observerOptions);

//     if (imageRef.current) observer.observe(imageRef.current);
//     if (contentRef.current) observer.observe(contentRef.current);

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: #ffffff;
//         display: flex;
//         justify-content: center;
//         padding: 40px 30px;
//         box-sizing: border-box;
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 40px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//         text-align: justify;
//         opacity: 0;
//         transform: translateX(100px);
//         transition: all 0.8s ease;
//       }

//       .about-image {
//         flex: 1;
//         max-width: 500px;
//         opacity: 0;
//         transform: translateX(-100px);
//         transition: all 0.8s ease;
//       }

//       .about-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         object-fit: cover;
//       }

//       .animate-slide-in {
//         opacity: 1 !important;
//         transform: translateX(0px) !important;
//       }

//       .about-content h2,
//       .about-content h4 {
//         font-size: 32px;
//         color: #eb3d00;
//         margin-bottom: 15px;
//       }

//       .about-content p {
//         font-size: 18px;
//         color: black;
//         line-height: 1.7;
//         font-weight: normal;
//         margin-bottom: 20px;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 20px;
//         }

//         .about-content,
//         .about-image {
//           transform: none !important;
//           opacity: 1 !important;
//         }

//         .about-content h2,
//         .about-content h4 {
//           font-size: 24px;
//         }

//         .about-content p {
//           font-size: 16px;
//         }
//       }

//       @media (max-width: 600px) {
//         .about-section {
//           padding: 20px 15px;
//         }

//         .about-content h2,
//         .about-content h4 {
//           font-size: 20px;
//         }

//         .about-content p {
//           font-size: 15px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="about-container">
//         <div className="about-image" ref={imageRef}>
//           <img
//             src="/images/banner-image.png"
//             alt="About HFC Hunger Fried Chicken"
//           />
//         </div>
//         <div style={styles.textSection} className="about-section-text">
//         <p style={styles.title}>About Our Restaurant</p>

//         <h2 style={styles.heading}>
//           We Provide Good Food <br /> For Your Family!
//         </h2>

//         <p style={styles.paragraph}>
//           Welcome to HFC Hunger Fried Chicken, where flavor meets finger-lickin&#39; goodness!
//           Our secret recipe is a game-changer—crispy on the outside, juicy on the inside,
//           and packed with mouth-watering spices that leave you craving for more.
//         </p>

//         <p style={styles.paragraph}>
//           We are dedicated to providing high-quality services to make your daily life simpler.
//           Our platform is built on trust, commitment, and excellence. Every dish is prepared with love,
//           using the freshest ingredients and cooked to perfection.
//         </p>

//         {showMore && (
//           <>
//             <p style={styles.paragraph}>
//               At HFC, we believe that great food brings people together. Whether it's a family gathering,
//               a quick lunch, or a late-night snack, our menu offers something for everyone—ranging from
//               classic fried chicken, burgers, and pizzas to delicious milkshakes and veggie delights.
//             </p>
//             <p style={styles.paragraph}>
//               We are not just about food, we’re about creating moments of happiness and satisfaction.
//               Our friendly staff, cozy atmosphere, and affordable prices ensure you’ll leave with a smile.
//               Whether you dine in, take away, or order online, we promise fast service and unbeatable taste.
//             </p>
//             <p style={styles.paragraph}>
//               👉 Join us and experience the HFC difference today!<br />
//               👉 Because when you’re hungry, HFC is the answer!
//             </p>
//           </>
//         )}

//         <button
//           style={styles.button}
//           onClick={handleToggle}
//           onMouseOver={(e) => {
//             e.target.style.background = "#ff6600";
//             e.target.style.color = "#fff";
//           }}
//           onMouseOut={(e) => {
//             e.target.style.background = "transparent";
//             e.target.style.color = "white";
//           }}
//           className="about-section-button"
//         >
//           {showMore ? "View Less" : "Read More"}
//         </button>
//       </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;




// import React, { useEffect, useRef, useState } from "react";

// const AboutUsRestaurant = () => {
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);
//   const [showMore, setShowMore] = useState(false);

//   const handleToggle = () => setShowMore((prev) => !prev);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.2,
//     };

//     const handleIntersection = (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate-slide-in");
//           observer.unobserve(entry.target);
//         }
//       });
//     };

//     const observer = new IntersectionObserver(handleIntersection, observerOptions);

//     if (imageRef.current) observer.observe(imageRef.current);
//     if (contentRef.current) observer.observe(contentRef.current);

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: #ffffff;
//         display: flex;
//         justify-content: center;
//         padding: 40px 30px;
//         box-sizing: border-box;
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 40px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//         text-align: justify;
//         opacity: 0;
//         transform: translateX(100px);
//         transition: all 0.8s ease;
//       }

//       .about-image {
//         flex: 1;
//         max-width: 500px;
//         opacity: 0;
//         transform: translateX(-100px);
//         transition: all 0.8s ease;
//       }

//       .about-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         object-fit: cover;
//       }

//       .animate-slide-in {
//         opacity: 1 !important;
//         transform: translateX(0px) !important;
//       }

//       .about-section-text p:first-child {
//         font-size: 32px;
//         font-weight: bold;
//         color: #eb3d00;
//         margin-bottom: 10px;
//       }

//       .about-section-text h2 {
//         font-size: 32px;
//         color: #eb3d00;
//         margin-bottom: 15px;
//       }

//       .about-section-text p {
//         font-size: 18px;
//         color: black;
//         line-height: 1.7;
//         margin-bottom: 15px;
//       }

//       .about-section-button {
//         padding: 10px 20px;
//         border: 2px solid #eb3d00;
//         background: transparent;
//         color: #eb3d00;
//         cursor: pointer;
//         border-radius: 5px;
//         font-weight: 600;
//         transition: background 0.3s, color 0.3s;
//       }

//       .about-section-button:hover {
//         background: #eb3d00;
//         color: white;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 20px;
//         }

//         .about-content,
//         .about-image {
//           transform: none !important;
//           opacity: 1 !important;
//         }

//         .about-section-text h2 {
//           font-size: 24px;
//         }

//         .about-section-text p {
//           font-size: 16px;
//         }
//       }

//       @media (max-width: 600px) {
//         .about-section {
//           padding: 20px 15px;
//         }

//         .about-section-text h2 {
//           font-size: 20px;
//         }

//         .about-section-text p {
//           font-size: 15px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="about-container">
//         <div className="about-image" ref={imageRef}>
//           <img src="/images/banner-image.png" alt="About HFC Hunger Fried Chicken" />
//         </div>
//         <div className="about-content about-section-text" ref={contentRef}>
//           <p>About Us</p>
//           <h4>We Provide Good Food <br /> For Your Family!</h4>
//           <p>
//              At HFC, we believe that great food brings people together. Whether it's a family gathering,
//                 a quick lunch, or a late-night snack, our menu offers something for everyone—ranging from
//                 classic fried chicken, burgers, and pizzas to delicious milkshakes and veggie delights.
//           </p>
//           <p>
//             We are dedicated to providing high-quality services to make your daily life simpler.
//             Our platform is built on trust, commitment, and excellence. Every dish is prepared with love,
//             using the freshest ingredients and cooked to perfection.
//           </p>
//           {showMore && (
//             <>
//               {/* <p>
//                 At HFC, we believe that great food brings people together. Whether it's a family gathering,
//                 a quick lunch, or a late-night snack, our menu offers something for everyone—ranging from
//                 classic fried chicken, burgers, and pizzas to delicious milkshakes and veggie delights.
//               </p> */}
//               <p>
//                 We are not just about food, we’re about creating moments of happiness and satisfaction.
//                 Our friendly staff, cozy atmosphere, and affordable prices ensure you’ll leave with a smile.
//                 Whether you dine in, take away, or order online, we promise fast service and unbeatable taste.
//               </p>
//               {/* <p>
//                 👉 Join us and experience the HFC difference today!<br />
//                 👉 Because when you’re hungry, HFC is the answer!
//               </p> */}
//             </>
//           )}
//           <button className="about-section-button" onClick={handleToggle}>
//             {showMore ? "View Less" : "Read More"}
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;

// import { color } from "framer-motion";
// import React, { useEffect, useRef } from "react";

// const AboutUsRestaurant = () => {
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.2,
//     };

//     const handleIntersection = (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate-slide-in");
//           observer.unobserve(entry.target);
//         }
//       });
//     };

//     const observer = new IntersectionObserver(
//       handleIntersection,
//       observerOptions
//     );

//     if (imageRef.current) observer.observe(imageRef.current);
//     if (contentRef.current) observer.observe(contentRef.current);

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         // background: #16c4c4;
//          background: linear-gradient(45deg, #16c4c4, #096262ff);
//         display: flex;
//         justify-content: center;
//         padding: 40px 30px;
//         box-sizing: border-box;
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 40px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//         text-align: justify;
//         opacity: 0;
//         transform: translateY(-50px);
//         transition: all 0.8s ease;
//       }

//       .about-image {
//         flex: 1;
//         max-width: 500px;
//         opacity: 0;
//         transform: translateY(-50px);
//         transition: all 0.8s ease;
//       }

//       .about-image img {
//         width: 100%;
//         height: auto;
//         border-radius: 10px;
//         object-fit: cover;
//       }

//       .animate-slide-in {
//         opacity: 1 !important;
//         transform: translateY(0px) !important;
//       }

//       .about-section-text p:first-child {
//         font-size: 32px;
//         font-weight: bold;
//         color: white;
//         margin-bottom: 10px;
//       }
//         .about-section-text h1 {
//         font-size: 28px;
//         color: white;
//         margin-bottom: 15px;
//       }

//       .about-section-text h3 {
//         font-size: 28px;
//         color: white;
//         margin-bottom: 15px;
//       }

//       .about-section-text p {
//         font-size: 18px;
//         color: white;
//         line-height: 1.7;
//         margin-bottom: 15px;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 20px;
//         }

//         .about-content,
//         .about-image {
//           transform: none !important;
//           opacity: 1 !important;
//         }

//         .about-section-text h3{
//           font-size: 16px;
//         }
// .about-section-text h1 {
//           font-size: 28px;
//           color:white;
//         }

//         .about-section-text p {
//           font-size: 16px !important;
//         }
//       }

//       @media (max-width: 600px) {
//         .about-section {
//           padding: 20px 15px;
//         }

//         .about-section-text h3 {
//           font-size: 16px;
//         }
// .about-section-text h1 {
//           font-size: 28px;
//           color:white;
//         }
//         .about-section-text p {
//           font-size: 16px;
//         }
//       }
//         .lists{
//         color:white;
//         }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section">
//       <div className="about-container">
//         <div className="about-image" ref={imageRef}>
//           <img
//             src="/images/fishimages/s2.jpg"
//             alt="About HFC Hunger Fried Chicken"
//           />
//         </div>
//         <div className="about-content about-section-text" ref={contentRef}>
//           <h1>About Us</h1>
//           <h3>
//             ARK & ASR SEA FOODS
//           </h3>
//           <h3>Supplying Quality Since 2006</h3>
//           <h3>Wholesale | Retail | Bulk Orders | Online Delivery</h3>
//           <p>
//             ARK & ASR SEA FOODS is a trusted name in coastal seafood,
//             proudly rooted in Machilipatnam and serving fresh, regionally authentic
//             catch across Krishna District, Hyderabad, Vijayawada, and beyond.
//             We specialize in delivering high-quality fish, prawns, and crabs,
//             carefully sourced from local fishermen and verified for freshness, taste,
//             and market relevance
//           </p>
//           <p>
//             Our catalog reflects the true identity of Andhra Pradesh’s coastal
//             bounty, featuring well-known varieties like:
//           </p>
//           <ul className="lists">
//             <li>Sanduva (Pomfrets)</li>
//             <li>Tiger Royalu (Prawns)</li>
//             <li>Bommidala (Barracuda)</li>
//             <li>Metalu, Pandugoppa</li>
//             <li>Premium crabs: Blue Crab, Three Star Crab, Red Crab</li>
//           </ul>
//           <p>
//             Every product is listed with bilingual Telugu-English names to ensure
//             clarity and trust for both local and urban customers.
//           </p>
//           <h3>Our Journey</h3>
//           <p>Before launching our online business, ARK & ASR SEA FOODS
//             proudly supplied fresh seafood to markets across India—including: </p>
//           <p>Ongole, Vijayawada, Guntur, Hyderabad, Kerala, Pune, Chennai,Bangalore, Howrah, Delhi, and Mumbai </p>
//           <p>To make our products more accessible and affordable, we’ve now
//             started direct online sales bringing quality seafood to your doorstep
//             at reasonable prices. </p>


//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;



// import React, { useEffect, useRef } from "react";

// const AboutUsRestaurant = () => {
//   const imageRef = useRef(null);
//   const contentRef = useRef(null);
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const handleIntersection = (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("animate-in");
//           observer.unobserve(entry.target);
//         }
//       });
//     };

//     const observer = new IntersectionObserver(
//       handleIntersection,
//       observerOptions
//     );

//     if (imageRef.current) observer.observe(imageRef.current);
//     if (contentRef.current) observer.observe(contentRef.current);
//     if (containerRef.current) observer.observe(containerRef.current);

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: linear-gradient(135deg, #16c4c4 0%, #0d8e8e 50%, #002b5b 100%);
//         display: flex;
//         justify-content: center;
//         padding: 30px 0px;
//         box-sizing: border-box;
//         position: relative;
//         overflow: hidden;
//       }

//       .about-section::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: 0;
//         right: 0;
//         bottom: 0;
//         background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
//         animation: floatBackground 20s linear infinite;
//       }

//       @keyframes floatBackground {
//         from { transform: translateX(0) translateY(0); }
//         to { transform: translateX(-100px) translateY(-100px); }
//       }

//       .about-container {
//         display: flex;
//         max-width: 1200px;
//         width: 100%;
//         gap: 60px;
//         align-items: center;
//         justify-content: space-between;
//         flex-direction: row;
//         position: relative;
//         z-index: 2;
//       }

//       .about-content {
//         flex: 1;
//         box-sizing: border-box;
//         text-align: justify;
//         opacity: 0;
//         transform: translateX(-50px);
//         transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
//       }
// .about-image {
//   flex: 1;
//   max-width: 500px;

//   /* REMOVE animation */
//   opacity: 1;
//   transform: none;
//   transition: none;

//   position: relative;
// }

// .about-image::before {
//   content: '';
//   position: absolute;
//   top: -20px;
//   left: -20px;
//   right: 20px;
//   bottom: 20px;
//   background: linear-gradient(135deg, #16c4c4, #002b5b);
//   border-radius: 15px;
//   z-index: -1;
//   opacity: 0.3;
// }

// .about-image img {
//   width: 100%;
//   height: auto;
//   border-radius: 15px;
//   object-fit: cover;
//   box-shadow: 0 20px 40px rgba(0,0,0,0.2);

//   /* REMOVE animation */
//   transition: none;
// }

// .about-image:hover img {
//   /* REMOVE hover animation */
//   transform: none;
// }


//       .animate-in {
//         opacity: 1 !important;
//         transform: translateX(0) !important;
//       }

//       .about-section-text h1 {
//         font-size: 3rem;
//         font-weight: 800;
//         color: white;
//         margin-bottom: 20px;
//         background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//       }

//       .about-section-text h3 {
//         font-size: 1.5rem;
//         color: #e0f7fa;
//         margin-bottom: 15px;
//         font-weight: 600;
//       }

//       .about-section-text p {
//         font-size: 1.1rem;
//         color: white;
//         line-height: 1.8;
//         margin-bottom: 20px;
//         text-shadow: 0 1px 2px rgba(0,0,0,0.1);
//       }

//       .lists {
//         color: #e0f7fa;
//         margin: 20px 0;
//         padding-left: 20px;
//       }

//       .lists li {
//         margin-bottom: 8px;
//         position: relative;
//         padding-left: 25px;
//         font-size: 1.1rem;
//       }

//       .lists li::before {
//         content: '🐟';
//         position: absolute;
//         left: 0;
//         top: 0;
//       }

//       @media (max-width: 900px) {
//         .about-container {
//           flex-direction: column;
//           gap: 40px;
//         }

//         .about-content,
//         .about-image {
//           transform: none !important;
//           opacity: 1 !important;
//         }

//         .about-section-text h1 {
//           font-size: 2.5rem;
//         }

//         .about-section-text h3 {
//           font-size: 1.3rem;
//         }

//         .about-section-text p {
//           font-size: 1rem;
//         }
//       }

//       @media (max-width: 600px) {
//         .about-section {
//           padding: 40px 15px;
//         }

//         .about-section-text h1 {
//           font-size: 2rem;
//         }

//         .about-section-text h3 {
//           font-size: 1.1rem;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="about-section" ref={containerRef}>
//       <div className="about-container">
//         <div className="about-image" ref={imageRef}>
//           <img
//             src="/images/fishimages/s2.jpg"
//             alt="About ARK & ASR SEA FOODS"
//           />
//         </div>
//         <div className="about-content about-section-text" ref={contentRef}>
//           <h1>About Us</h1>
//           <h3>ARK & ASR SEA FOODS</h3>
//           <h3>Supplying Quality Since 2006</h3>
//           <h3>Wholesale | Retail | Bulk Orders | Online Delivery</h3>
//           <p>
//             ARK & ASR SEA FOODS is a trusted name in coastal seafood,
//             proudly rooted in Machilipatnam and serving fresh, regionally authentic
//             catch across Krishna District, Hyderabad, Vijayawada, and beyond.
//           </p>
//           <p>
//             Our catalog reflects the true identity of Andhra Pradesh's coastal
//             bounty, featuring well-known varieties like:
//           </p>
//           <ul className="lists">
//             <li>Sanduva (Pomfrets)</li>
//             <li>Tiger Royalu (Prawns)</li>
//             <li>Bommidala (Barracuda)</li>
//             <li>Metalu, Pandugoppa</li>
//             <li>Premium crabs: Blue Crab, Three Star Crab, Red Crab</li>
//           </ul>
//           <h3>Our Journey</h3>
//           <p>Before launching our online business, ARK & ASR SEA FOODS
//             proudly supplied fresh seafood to markets across India.</p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;


import React, { useEffect, useRef } from "react";

const AboutUsRestaurant = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .about-section {
        width: 100%;
        background: linear-gradient(45deg, rgb(19, 162, 195), rgb(36, 97, 110));
        background-size: 400% 400%;
        animation: gradientShift 15s ease infinite;
        display: flex;
        justify-content: center;
        padding: 100px 0;
        box-sizing: border-box;
        position: relative;
        overflow: hidden;
        min-height: 100vh;
      }

      @keyframes gradientShift {
        0% { background-position: 0% 50% }
        50% { background-position: 100% 50% }
        100% { background-position: 0% 50% }
      }

      .about-section::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: 
          radial-gradient(circle at 15% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 85% 30%, rgba(255, 119, 198, 0.2) 0%, transparent 50%),
          radial-gradient(circle at 50% 80%, rgba(120, 219, 255, 0.2) 0%, transparent 50%);
        animation: float 20s ease-in-out infinite;
      }

      @keyframes float {
        0%, 100% { transform: translate(0, 0) scale(1); }
        33% { transform: translate(30px, -30px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
      }

      .about-container {
        max-width: 1200px;
        width: 100%;
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 60px;
        align-items: stretch;
        position: relative;
        z-index: 2;
        padding: 0 20px;
      }

      /* Content Side */
      .content-side {
        display: flex;
        flex-direction: column;
        gap: 40px;
        height: 107%;
      }

      .glass-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        border-radius: 24px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 40px;
        box-shadow: 
          0 8px 32px rgba(0, 0, 0, 0.1),
          inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        flex: 1;
      }

      .glass-card:hover {
        transform: translateY(-8px);
        box-shadow: 
          0 20px 40px rgba(0, 0, 0, 0.2),
          inset 0 1px 0 rgba(255, 255, 255, 0.3);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .header-card {
        position: relative;
        overflow: hidden;
      }

      .header-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        transition: left 0.6s ease;
      }

      .header-card:hover::before {
        left: 100%;
      }

      .years-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: linear-gradient(135deg, #f9cf37, #e79d0f);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 700;
        margin-bottom: 20px;
        text-transform: uppercase;
        letter-spacing: 1px;
        box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
      }

      .main-heading {
        font-size: 3.5rem;
        font-weight: 800;
        color: white;
        line-height: 1.1;
        margin-bottom: 15px;
        background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .brand-highlight {
        color: #ffd93d;
        display: block;
        background: linear-gradient(135deg, #ffd93d, #ff9d00);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .tagline {
        font-size: 1.3rem;
        color: rgba(255, 255, 255, 0.9);
        font-weight: 500;
        margin-bottom: 25px;
        line-height: 1.5;
      }

      .service-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin: 25px 0;
      }

      .service-chip {
        background: rgba(255, 255, 255, 0.15);
        color: white;
        padding: 10px 20px;
        border-radius: 25px;
        font-size: 0.85rem;
        font-weight: 600;
        border: 1px solid rgba(255, 255, 255, 0.3);
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
        cursor: pointer;
      }

      .service-chip:hover {
        background: rgba(255, 255, 255, 0.25);
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
      }

      .description {
        font-size: 1.1rem;
        color: rgba(255, 255, 255, 0.9);
        line-height: 1.7;
        margin-bottom: 20px;
      }

      /* Seafood Section */
      .seafood-section {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        margin: 30px 0;
      }

      .seafood-category {
        border-radius: 16px;
        line-height: 2;
        padding: 10px;
        transition: all 0.3s ease;
      }

      .seafood-category:hover {
        background: rgba(255, 255, 255, 0.12);
        transform: translateY(-5px);
      }

      .category-title {
        color: #ffd93d;
        font-size: 1.1rem;
        font-weight: 700;
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .seafood-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .seafood-item-container {
        margin-bottom: -12px;
        padding: 8px;
        border-radius: 8px;
        transition: all 0.3s ease;
      }

      .seafood-item-container:hover {
        background: rgba(255, 255, 255, 0.05);
      }

      .seafood-name {
        font-weight: 700;
        font-size: 16px;
        color: white;
        margin-bottom: 4px;
      }

      .seafood-name-bold {
        font-weight: 800;
        color: #ffd93d;
        font-size: 16px;
      }

      .seafood-description {
        font-size: 13px;
        color: rgba(255, 255, 255, 0.9);
        font-style: italic;
        margin-left: 8px;
      }

      /* Stats Section */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
        margin: 30px 0;
      }

      .stat-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(15px);
        border-radius: 16px;
        padding: 25px 15px;
        text-align: center;
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: all 0.3s ease;
      }

      .stat-card:hover {
        background: rgba(255, 255, 255, 0.15);
        transform: translateY(-5px) scale(1.05);
      }

      .stat-number {
        font-size: 2.2rem;
        font-weight: 800;
        color: #ffd93d;
        line-height: 1;
        margin-bottom: 8px;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      }

      .stat-label {
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.8);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      /* Image Side - Updated for equal height */
      .image-side {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 40px;
        height: 100%;
      }

      .image-gallery {
        display: flex;
        flex-direction: column;
        gap: 40px;
        height: 100%;
      }

      .image-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(20px);
        border-radius: 24px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        padding: 0;
        overflow: hidden;
        box-shadow: 
          0 8px 32px rgba(0, 0, 0, 0.1),
          inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .image-card:hover {
        transform: translateY(-8px);
        box-shadow: 
          0 20px 40px rgba(0, 0, 0, 0.2),
          0 0 80px rgba(255, 217, 61, 0.1);
        border-color: rgba(255, 255, 255, 0.3);
      }

      .image-container {
        position: relative;
        width: 100%;
        height: 250px;
        overflow: hidden;
        flex: 1;
      }

      .styled-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: all 0.4s ease;
        filter: brightness(0.9) contrast(1.1);
      }

      .image-card:hover .styled-image {
        transform: scale(1.1);
        filter: brightness(1) contrast(1.2);
      }

      .image-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
        padding: 25px;
        color: white;
      }

      .overlay-content {
        text-align: center;
      }

      .overlay-title {
        font-size: 1.1rem;
        font-weight: 700;
        color: #ffd93d;
        margin-bottom: 5px;
      }

      .overlay-subtitle {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.9);
        font-weight: 500;
      }

      .image-caption {
        padding: 20px;
        background: rgba(255, 255, 255, 0.05);
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }

      .caption-text {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.8);
        text-align: center;
        font-style: italic;
      }

      /* Floating Elements */
      .floating-element {
        position: absolute;
        width: 100px;
        height: 100px;
        background: radial-gradient(circle, rgba(255, 217, 61, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        animation: floatElement 8s ease-in-out infinite;
        z-index: 1;
      }

      .float-1 { top: 10%; left: 5%; animation-delay: 0s; }
      .float-2 { top: 60%; right: 10%; animation-delay: 2s; }
      .float-3 { bottom: 20%; left: 15%; animation-delay: 4s; }

      @keyframes floatElement {
        0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
        33% { transform: translateY(-20px) rotate(120deg) scale(1.1); }
        66% { transform: translateY(10px) rotate(240deg) scale(0.9); }
      }

      /* Animations */
      .content-side > * {
        opacity: 0;
        transform: translateY(30px);
        animation: fadeInUp 0.8s ease forwards;
      }

      .content-side > *:nth-child(1) { animation-delay: 0.1s; }
      .content-side > *:nth-child(2) { animation-delay: 0.3s; }
      .content-side > *:nth-child(3) { animation-delay: 0.5s; }

      .image-side > * {
        opacity: 0;
        transform: translateX(50px);
        animation: fadeInRight 1s ease forwards;
      }

      .image-side > *:nth-child(1) { animation-delay: 0.7s; }
      .image-side > *:nth-child(2) { animation-delay: 0.9s; }
      .image-side > *:nth-child(3) { animation-delay: 1.1s; }

      @keyframes fadeInUp {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes fadeInRight {
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @media (max-width: 1024px) {
        .about-container {
          grid-template-columns: 1fr;
          gap: 50px;
        }

        .main-heading {
          font-size: 3rem;
        }

        .seafood-section {
          grid-template-columns: 1fr;
        }

        .image-gallery {
          flex-direction: row;
          flex-wrap: wrap;
        }

        .image-card {
          flex: 1;
          min-width: calc(50% - 20px);
        }
      }

      @media (max-width: 768px) {
        .about-section {
          padding: 60px 20px;
        }

        .main-heading {
          font-size: 2.5rem;
        }

        .stats-grid {
          grid-template-columns: repeat(2, 1fr);
        }

        .glass-card {
          padding: 10px;
        }

        .image-gallery {
          flex-direction: column;
        }

        .image-card {
          min-width: 100%;
        }

        .image-container {
          height: 200px;
        }
      }

      @media (max-width: 480px) {
        .about-section {
          padding: 40px 15px;
        }

        .main-heading {
          font-size: 2rem;
        }

        .stats-grid {
          grid-template-columns: 1fr;
        }

        .service-chips {
          justify-content: center;
        }

        .image-container {
          height: 180px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  const stats = [
    { number: "18+", label: "Years Experience" },
    { number: "50+", label: "Seafood Varieties" },
    { number: "4+", label: "Cities Served" }
  ];

  const seafoodCategories = [
    {
      title: "Premium Fish",
      items: [
        { name: "Chinese Pomfret", description: "Delicate, tender, mild" },
        { name: "White Pomfret", description: "Buttery, clean, soft" },
        { name: "Vanjaram / Seer Fish", description: "Rich, firm, bold" },
        { name: "King Fish", description: "Dense, meaty, savory" },
        { name: "Indian Salmon", description: "Oily, nutritious, versatile" },
        { name: "Hilsa / Ilish", description: "Luxurious, rich, soft" }
      ]
    },
    {
      title: "Prawns & Lobsters",
      items: [
        { name: "Sea Tiger Prawns", description: "Sweet, firm, succulent", isBold: true },
        { name: "White Prawns", description: "Mild, sweet, popular" },
        { name: "Vannamei Prawns", description: "Light, clean, versatile" },
        { name: "Lobsters", description: "Buttery, tender, premium" }
      ]
    },
    {
      title: "Classic Fresh Crabs",
      items: [
        { name: "Blue Crabs", description: "Sweet, delicate, classic" },
        { name: "Mud Crab", description: "Bold, rich, firm" },
        { name: "Green Crab", description: "Rare, briny, premium" },
        { name: "Three Star Crabs", description: "Fresh, mild, affordable" }
      ]
    }
  ];

  const images = [
    {
      src: "/images/fishimages/s2.jpg",
      alt: "Fresh Fish Selection",
      title: "Premium Fresh Fish",
      subtitle: "Daily Catch from Machilipatnam",
      caption: "Hand-selected for quality and freshness"
    },
    {
      src: "/images/fishimages/pr3.jpg",
      alt: "Prawns & Lobsters",
      title: "Exotic Prawns & Lobsters",
      subtitle: "Sweet & Succulent",
      caption: "Perfect for gourmet seafood dishes"
    },
    {
      src: "/images/fishimages/cr2.jpg",
      alt: "Fresh Crabs",
      title: "Live Fresh Crabs",
      subtitle: "Direct from Coastal Waters",
      caption: "Crabs that capture coastal essence"
    }
  ];

  return (
    <section className="about-section" ref={containerRef}>
      {/* Floating Background Elements */}
      <div className="floating-element float-1"></div>
      <div className="floating-element float-2"></div>
      <div className="floating-element float-3"></div>

      <div className="about-container">
        {/* Content Side */}
        <div className="content-side">
          <div className="glass-card header-card">
            <div className="years-badge">
              <span>⭐</span>
              Since 2006
            </div>
            <h1 className="main-heading">
              ARK & ASR 
              <span className="brand-highlight">SEA FOODS</span>
            </h1>
            <p className="tagline">
              Premium Quality Seafood Delivered Fresh to Your Doorstep
            </p>
            
            <div className="service-chips">
              <span className="service-chip">Wholesale</span>
              <span className="service-chip">Retail</span>
              <span className="service-chip">Bulk Orders</span>
              <span className="service-chip">Online Delivery</span>
            </div>

            <p className="description">
              ARK & ASR SEA FOODS is a trusted name in coastal seafood, proudly rooted 
              in Machilipatnam. For over 18 years, we've been serving fresh, regionally 
              authentic catch across Krishna District, Hyderabad, Vijayawada, and beyond.
            </p>
          </div>

          <div className="glass-card">
            <h3 style={{color: '#ffd93d', fontSize: '1.4rem', marginBottom: '20px'}}>
              Our Premium Selection
            </h3>
            <div className="seafood-section">
              {seafoodCategories.map((category, index) => (
                <div key={index} className="seafood-category">
                  <div className="category-title">{category.title}</div>
                  <div className="seafood-list">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="seafood-item-container">
                        <div className={item.isBold ? "seafood-name-bold" : "seafood-name"}>
                          {item.name}
                        </div>
                        <div className="seafood-description">
                          {item.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            <p className="description" style={{marginTop: '20px', textAlign: 'center'}}>
              Trusted by thousands of customers across Andhra Pradesh for our 
              commitment to quality and freshness since 2006.
            </p>
          </div>
        </div>

        {/* Image Side - Updated with stylish equal-height images */}
        <div className="image-side">
          <div className="image-gallery">
            {images.map((image, index) => (
              <div key={index} className="image-card">
                <div className="image-container">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="styled-image"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMTk0MTVGIi8+CjxwYXRoIGQ9Ik0zMDAgMjAwTDM1MCAyNTBMMzAwIDMwMEwyNTAgMjUwTDMwMCAyMDBaIiBmaWxsPSIjRkZEOUZGIi8+Cjx0ZXh0IHg9IjMwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIj5BUksgJiBBU1IgU0VBIEZPT0RTPC90ZXh0Pgo8L3N2Zz4K';
                    }}
                  />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <div className="overlay-title">{image.title}</div>
                      <div className="overlay-subtitle">{image.subtitle}</div>
                    </div>
                  </div>
                </div>
                <div className="image-caption">
                  <div className="caption-text">{image.caption}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsRestaurant;



















// import React, { useEffect, useRef } from "react";

// const AboutUsRestaurant = () => {
//   const containerRef = useRef(null);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: linear-gradient(45deg, rgb(19, 162, 195), rgb(36, 97, 110));
//         background-size: 400% 400%;
//         animation: gradientShift 15s ease infinite;
//         display: flex;
//         justify-content: center;
//         padding: 100px 0;
//         box-sizing: border-box;
//         position: relative;
//         overflow: hidden;
//         min-height: 100vh;
//       }

//       @keyframes gradientShift {
//         0% { background-position: 0% 50% }
//         50% { background-position: 100% 50% }
//         100% { background-position: 0% 50% }
//       }

//       .about-section::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: 0;
//         width: 100%;
//         height: 100%;
//         background: 
//           radial-gradient(circle at 15% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
//           radial-gradient(circle at 85% 30%, rgba(255, 119, 198, 0.2) 0%, transparent 50%),
//           radial-gradient(circle at 50% 80%, rgba(120, 219, 255, 0.2) 0%, transparent 50%);
//         animation: float 20s ease-in-out infinite;
//       }

//       @keyframes float {
//         0%, 100% { transform: translate(0, 0) scale(1); }
//         33% { transform: translate(30px, -30px) scale(1.1); }
//         66% { transform: translate(-20px, 20px) scale(0.9); }
//       }

//       .about-container {
//         max-width: 1200px;
//         width: 100%;
//         display: grid;
//         grid-template-columns: 1.2fr 1fr;
//         gap: 60px;
//         align-items: center;
//         position: relative;
//         z-index: 2;
//         padding: 0 20px;
//       }

//       /* Content Side */
//       .content-side {
//         display: flex;
//         flex-direction: column;
//         gap: 40px;
//       }

//       .glass-card {
//         background: rgba(255, 255, 255, 0.1);
//         backdrop-filter: blur(20px);
//         border-radius: 24px;
//         border: 1px solid rgba(255, 255, 255, 0.2);
//         padding: 40px;
//         box-shadow: 
//           0 8px 32px rgba(0, 0, 0, 0.1),
//           inset 0 1px 0 rgba(255, 255, 255, 0.2);
//         transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//       }

//       .glass-card:hover {
//         transform: translateY(-8px);
//         box-shadow: 
//           0 20px 40px rgba(0, 0, 0, 0.2),
//           inset 0 1px 0 rgba(255, 255, 255, 0.3);
//         border-color: rgba(255, 255, 255, 0.3);
//       }

//       .header-card {
//         position: relative;
//         overflow: hidden;
//       }

//       .header-card::before {
//         content: '';
//         position: absolute;
//         top: 0;
//         left: -100%;
//         width: 100%;
//         height: 100%;
//         background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
//         transition: left 0.6s ease;
//       }

//       .header-card:hover::before {
//         left: 100%;
//       }

//       .years-badge {
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         background: linear-gradient(135deg, #ff6b6b, #ff8e53);
//         color: white;
//         padding: 12px 24px;
//         border-radius: 50px;
//         font-size: 0.9rem;
//         font-weight: 700;
//         margin-bottom: 20px;
//         text-transform: uppercase;
//         letter-spacing: 1px;
//         box-shadow: 0 4px 15px rgba(255, 107, 107, 0.4);
//       }

//       .main-heading {
//         font-size: 3.5rem;
//         font-weight: 800;
//         color: white;
//         line-height: 1.1;
//         margin-bottom: 15px;
//         background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//         text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
//       }

//       .brand-highlight {
//         color: #ffd93d;
//         display: block;
//         background: linear-gradient(135deg, #ffd93d, #ff9d00);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         background-clip: text;
//       }

//       .tagline {
//         font-size: 1.3rem;
//         color: rgba(255, 255, 255, 0.9);
//         font-weight: 500;
//         margin-bottom: 25px;
//         line-height: 1.5;
//       }

//       .service-chips {
//         display: flex;
//         flex-wrap: wrap;
//         gap: 10px;
//         margin: 25px 0;
//       }

//       .service-chip {
//         background: rgba(255, 255, 255, 0.15);
//         color: white;
//         padding: 10px 20px;
//         border-radius: 25px;
//         font-size: 0.85rem;
//         font-weight: 600;
//         border: 1px solid rgba(255, 255, 255, 0.3);
//         backdrop-filter: blur(10px);
//         transition: all 0.3s ease;
//         cursor: pointer;
//       }

//       .service-chip:hover {
//         background: rgba(255, 255, 255, 0.25);
//         transform: translateY(-2px) scale(1.05);
//         box-shadow: 0 5px 15px rgba(255, 255, 255, 0.2);
//       }

//       .description {
//         font-size: 1.1rem;
//         color: rgba(255, 255, 255, 0.9);
//         line-height: 1.7;
//         margin-bottom: 20px;
//       }

//       /* Seafood Section */
//       .seafood-section {
//         display: grid;
//         grid-template-columns: repeat(2, 1fr);
//         gap: 20px;
//         margin: 30px 0;
//       }

//       .seafood-category {
//         background: rgba(255, 255, 255, 0.08);
//         backdrop-filter: blur(15px);
//         border-radius: 16px;
//         padding: 25px;
//         border: 1px solid rgba(255, 255, 255, 0.15);
//         transition: all 0.3s ease;
//       }

//       .seafood-category:hover {
//         background: rgba(255, 255, 255, 0.12);
//         transform: translateY(-5px);
//       }

//       .category-title {
//         color: #ffd93d;
//         font-size: 1.1rem;
//         font-weight: 700;
//         margin-bottom: 15px;
//         display: flex;
//         align-items: center;
//         gap: 8px;
//       }

//       .seafood-list {
//         display: flex;
//         flex-direction: column;
//         gap: 8px;
//       }

//       .seafood-item {
//         color: rgba(255, 255, 255, 0.9);
//         font-size: 0.9rem;
//         padding: 6px 0;
//         display: flex;
//         align-items: center;
//         gap: 8px;
//         transition: all 0.3s ease;
//       }

//       .seafood-item:hover {
//         color: white;
//         transform: translateX(5px);
//       }

//       .seafood-item::before {
//         content: '✨';
//         font-size: 0.8rem;
//       }

//       /* Custom styles for seafood items */
//       .seafood-item-container {
//         margin-bottom: 12px;
//         padding: 8px;
//         border-radius: 8px;
//         transition: all 0.3s ease;
//       }

//       .seafood-item-container:hover {
//         background: rgba(255, 255, 255, 0.05);
//       }

//       .seafood-name {
//         font-weight: 700;
//         font-size: 16px;
//         color: white;
//         margin-bottom: 4px;
//       }

//       .seafood-price {
//         font-size: 15px;
//         color: #ffd93d;
//         font-weight: 600;
//         margin-bottom: 4px;
//       }

//       .seafood-note {
//         font-size: 13px;
//         color: rgba(255, 255, 255, 0.9);
//         font-style: italic;
//       }

//       /* Stats Section */
//       .stats-grid {
//         display: grid;
//         grid-template-columns: repeat(3, 1fr);
//         gap: 15px;
//         margin: 30px 0;
//       }

//       .stat-card {
//         background: rgba(255, 255, 255, 0.1);
//         backdrop-filter: blur(15px);
//         border-radius: 16px;
//         padding: 25px 15px;
//         text-align: center;
//         border: 1px solid rgba(255, 255, 255, 0.2);
//         transition: all 0.3s ease;
//       }

//       .stat-card:hover {
//         background: rgba(255, 255, 255, 0.15);
//         transform: translateY(-5px) scale(1.05);
//       }

//       .stat-number {
//         font-size: 2.2rem;
//         font-weight: 800;
//         color: #ffd93d;
//         line-height: 1;
//         margin-bottom: 8px;
//         text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
//       }

//       .stat-label {
//         font-size: 0.8rem;
//         color: rgba(255, 255, 255, 0.8);
//         font-weight: 600;
//         text-transform: uppercase;
//         letter-spacing: 0.5px;
//       }

//       /* Image Side */
//       .image-side {
//         position: relative;
//       }

//       .hero-image {
//         position: relative;
//         border-radius: 24px;
//         overflow: hidden;
//         box-shadow: 
//           0 25px 50px rgba(0, 0, 0, 0.3),
//           0 0 100px rgba(255, 217, 61, 0.1);
//         transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
//       }

//       .hero-image:hover {
//         transform: translateY(-10px) scale(1.02);
//         box-shadow: 
//           0 35px 70px rgba(0, 0, 0, 0.4),
//           0 0 150px rgba(255, 217, 61, 0.2);
//       }

//       .main-image {
//         width: 100%;
//         height: 600px;
//         object-fit: cover;
//         transition: transform 0.4s ease;
//       }

//       .hero-image:hover .main-image {
//         transform: scale(1.1);
//       }

//       .image-overlay {
//         position: absolute;
//         bottom: 0;
//         left: 0;
//         right: 0;
//         background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
//         padding: 40px;
//         color: white;
//       }

//       .overlay-content {
//         text-align: center;
//       }

//       .overlay-title {
//         font-size: 1.3rem;
//         font-weight: 700;
//         color: #ffd93d;
//         margin-bottom: 8px;
//       }

//       .overlay-subtitle {
//         font-size: 1rem;
//         color: rgba(255, 255, 255, 0.9);
//         font-weight: 500;
//       }

//       /* Floating Elements */
//       .floating-element {
//         position: absolute;
//         width: 100px;
//         height: 100px;
//         background: radial-gradient(circle, rgba(255, 217, 61, 0.3) 0%, transparent 70%);
//         border-radius: 50%;
//         animation: floatElement 8s ease-in-out infinite;
//         z-index: 1;
//       }

//       .float-1 { top: 10%; left: 5%; animation-delay: 0s; }
//       .float-2 { top: 60%; right: 10%; animation-delay: 2s; }
//       .float-3 { bottom: 20%; left: 15%; animation-delay: 4s; }

//       @keyframes floatElement {
//         0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); }
//         33% { transform: translateY(-20px) rotate(120deg) scale(1.1); }
//         66% { transform: translateY(10px) rotate(240deg) scale(0.9); }
//       }

//       /* Animations */
//       .content-side > * {
//         opacity: 0;
//         transform: translateY(30px);
//         animation: fadeInUp 0.8s ease forwards;
//       }

//       .content-side > *:nth-child(1) { animation-delay: 0.1s; }
//       .content-side > *:nth-child(2) { animation-delay: 0.3s; }
//       .content-side > *:nth-child(3) { animation-delay: 0.5s; }

//       .image-side {
//         opacity: 0;
//         transform: translateX(50px);
//         animation: fadeInRight 1s ease 0.7s forwards;
//       }

//       @keyframes fadeInUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       @keyframes fadeInRight {
//         to {
//           opacity: 1;
//           transform: translateX(0);
//         }
//       }

//       @media (max-width: 1024px) {
//         .about-container {
//           grid-template-columns: 1fr;
//           gap: 50px;
//         }

//         .main-heading {
//           font-size: 3rem;
//         }

//         .seafood-section {
//           grid-template-columns: 1fr;
//         }
//       }

//       @media (max-width: 768px) {
//         .about-section {
//           padding: 60px 20px;
//         }

//         .main-heading {
//           font-size: 2.5rem;
//         }

//         .stats-grid {
//           grid-template-columns: repeat(2, 1fr);
//         }

//         .main-image {
//           height: 400px;
//         }

//         .glass-card {
//           padding: 30px;
//         }
//       }

//       @media (max-width: 480px) {
//         .about-section {
//           padding: 40px 15px;
//         }

//         .main-heading {
//           font-size: 2rem;
//         }

//         .stats-grid {
//           grid-template-columns: 1fr;
//         }

//         .main-image {
//           height: 300px;
//         }

//         .service-chips {
//           justify-content: center;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       if (document.head.contains(style)) {
//         document.head.removeChild(style);
//       }
//     };
//   }, []);

//   const stats = [
//     { number: "18+", label: "Years Experience" },
//     { number: "50+", label: "Seafood Varieties" },
//     { number: "4+", label: "Cities Served" }
//   ];

//   const seafoodCategories = [
//     {
//       title: "🐟 Premium Marine Fish",
//       items: [
//         { name: "Chinese Pomfret", price: "₹820–₹1589", note: "depending on size" },
//         { name: "White Pomfret", price: "₹889–₹1599", note: "premium sizes" },
//         { name: "Vanjaram / Seer Fish", price: "₹639–₹859", note: "classic South Indian favorite" },
//         { name: "King Fish / Konnam", price: "₹639–₹979", note: "rich taste, firm texture" },
//         { name: "Indian Salmon", price: "₹449–₹959", note: "nutrient-rich, versatile" },
//         { name: "Hilsa / Ilish", price: "₹1089–₹1599", note: "luxury freshwater delicacy" }
//       ]
//     },
//     {
//       title: "🍤 Quality Prawns & Lobsters",
//       items: [
//         { name: "Sea Tiger Prawns (13–15 count)", price: "₹949–₹979", note: "jumbo size, premium flavor" },
//         { name: "White Prawns (20–25 count)", price: "₹569–₹599", note: "sweet taste, popular choice" },
//         { name: "Vannamei Prawns (70–60 count)", price: "₹419–₹449", note: "freshwater premium" },
//         { name: "Lobsters (2–3 pcs)", price: "₹1099–₹1139", note: "luxury shellfish, perfect for feasts" }
//       ]
//     },
//     {
//       title: "🦀 Fresh Crabs",
//       items: [
//         { name: "Blue Crabs", price: "₹549–₹579", note: "classic marine crab" },
//         { name: "Mud Crab (Big – 2–4 pcs)", price: "₹1299–₹1329", note: "premium large size" },
//         { name: "Green Crab (1kg)", price: "₹2399–₹2429", note: "rare, high-end delicacy" },
//         { name: "Three Star Crabs", price: "₹269–₹299", note: "affordable yet fresh" }
//       ]
//     }
//   ];

//   return (
//     <section className="about-section" ref={containerRef}>
//       {/* Floating Background Elements */}
//       <div className="floating-element float-1"></div>
//       <div className="floating-element float-2"></div>
//       <div className="floating-element float-3"></div>

//       <div className="about-container">
//         {/* Content Side */}
//         <div className="content-side">
//           <div className="glass-card header-card">
//             <div className="years-badge">
//               <span>⭐</span>
//               Since 2006
//             </div>
//             <h1 className="main-heading">
//               ARK & ASR 
//               <span className="brand-highlight">SEA FOODS</span>
//             </h1>
//             <p className="tagline">
//               Premium Quality Seafood Delivered Fresh to Your Doorstep
//             </p>
            
//             <div className="service-chips">
//               <span className="service-chip">Wholesale</span>
//               <span className="service-chip">Retail</span>
//               <span className="service-chip">Bulk Orders</span>
//               <span className="service-chip">Online Delivery</span>
//             </div>

//             <p className="description">
//               ARK & ASR SEA FOODS is a trusted name in coastal seafood, proudly rooted 
//               in Machilipatnam. For over 18 years, we've been serving fresh, regionally 
//               authentic catch across Krishna District, Hyderabad, Vijayawada, and beyond.
//             </p>
//           </div>

//           <div className="glass-card">
//             <h3 style={{color: '#ffd93d', fontSize: '1.4rem', marginBottom: '20px'}}>
//               Our Premium Selection
//             </h3>
//             <div className="seafood-section">
//               {seafoodCategories.map((category, index) => (
//                 <div key={index} className="seafood-category">
//                   <div className="category-title">{category.title}</div>
//                   <div className="seafood-list">
//                     {category.items.map((item, itemIndex) => (
//                       <div key={itemIndex} className="seafood-item-container">
//                         <div className="seafood-name">{item.name}</div>
//                         <div className="seafood-price">{item.price}</div>
//                         {item.note && (
//                           <div className="seafood-note">{item.note}</div>
//                         )}
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="glass-card">
//             <div className="stats-grid">
//               {stats.map((stat, index) => (
//                 <div key={index} className="stat-card">
//                   <div className="stat-number">{stat.number}</div>
//                   <div className="stat-label">{stat.label}</div>
//                 </div>
//               ))}
//             </div>
//             <p className="description" style={{marginTop: '20px', textAlign: 'center'}}>
//               Trusted by thousands of customers across Andhra Pradesh for our 
//               commitment to quality and freshness since 2006.
//             </p>
//           </div>
//         </div>

//         {/* Image Side */}
//         <div className="image-side">
//           <div className="hero-image">
//             <img
//               src="/images/fishimages/s2.jpg"
//               alt="ARK & ASR SEA FOODS - Premium Seafood Selection"
//               className="main-image"
//               onError={(e) => {
//                 e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMTk0MTVGIi8+CjxwYXRoIGQ9Ik0zMDAgMjAwTDM1MCAyNTBMMzAwIDMwMEwyNTAgMjUwTDMwMCAyMDBaIiBmaWxsPSIjRkZEOUZGIi8+Cjx0ZXh0IHg9IjMwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIj5BUksgJiBBU1IgU0VBIEZPT0RTPC90ZXh0Pgo8L3N2Zz4K';
//               }}
//             />
//              <img
//               src="/images/fishimages/s2.jpg"
//               alt="ARK & ASR SEA FOODS - Premium Seafood Selection"
//               className="main-image"
//               onError={(e) => {
//                 e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMTk0MTVGIi8+CjxwYXRoIGQ9Ik0zMDAgMjAwTDM1MCAyNTBMMzAwIDMwMEwyNTAgMjUwTDMwMCAyMDBaIiBmaWxsPSIjRkZEOUZGIi8+Cjx0ZXh0IHg9IjMwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIj5BUksgJiBBU1IgU0VBIEZPT0RTPC90ZXh0Pgo8L3N2Zz4K';
//               }}
//             />
//              <img
//               src="/images/fishimages/s2.jpg"
//               alt="ARK & ASR SEA FOODS - Premium Seafood Selection"
//               className="main-image"
//               onError={(e) => {
//                 e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDYwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjMTk0MTVGIi8+CjxwYXRoIGQ9Ik0zMDAgMjAwTDM1MCAyNTBMMzAwIDMwMEwyNTAgMjUwTDMwMCAyMDBaIiBmaWxsPSIjRkZEOUZGIi8+Cjx0ZXh0IHg9IjMwMCIgeT0iMzUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIyNCIgZm9udC1mYW1pbHk9IkFyaWFsIj5BUksgJiBBU1IgU0VBIEZPT0RTPC90ZXh0Pgo8L3N2Zz4K';
//               }}
//             />
//             <div className="image-overlay">
//               <div className="overlay-content">
//                 <div className="overlay-title">Fresh from Machilipatnam Coast</div>
//                 <div className="overlay-subtitle">Direct to Your Table</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;
// import React, { useEffect, useRef } from "react";

// const AboutUsRestaurant = () => {
//   const containerRef = useRef(null);
//   const contentRef = useRef(null);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .about-section {
//         width: 100%;
//         background: 
//           radial-gradient(ellipse at 20% 50%, rgba(22, 196, 196, 0.15) 0%, transparent 50%),
//           radial-gradient(ellipse at 80% 20%, rgba(13, 142, 142, 0.1) 0%, transparent 50%),
//           radial-gradient(ellipse at 40% 80%, rgba(2, 43, 91, 0.1) 0%, transparent 50%),
//           linear-gradient(135deg, #001a33 0%, #003366 100%);
//         padding: 60px 20px;
//         position: relative;
//         overflow: hidden;
//         font-family: 'Arial', sans-serif;
//       }

//       .about-container {
//         max-width: 1000px;
//         margin: 0 auto;
//         position: relative;
//         z-index: 2;
//       }

//       /* Simple Header */
//       .simple-header {
//         text-align: center;
//         margin-bottom: 50px;
//       }

//       .main-title {
//         font-size: 3rem;
//         font-weight: 300;
//         color: #ffffff;
//         margin-bottom: 10px;
//         letter-spacing: 2px;
//       }

//       .company-name {
//         font-size: 1.8rem;
//         color: #16c4c4;
//         font-weight: 400;
//         margin-bottom: 15px;
//         letter-spacing: 1px;
//       }

//       .year-tag {
//         display: inline-block;
//         color: #e0f7fa;
//         font-size: 1.1rem;
//         padding: 8px 20px;
//         border: 1px solid rgba(22, 196, 196, 0.3);
//         border-radius: 20px;
//         background: rgba(255, 255, 255, 0.05);
//       }

//       /* Minimal Content Layout */
//       .content-block {
//         background: rgba(255, 255, 255, 0.05);
//         backdrop-filter: blur(10px);
//         border: 1px solid rgba(255, 255, 255, 0.1);
//         border-radius: 15px;
//         padding: 40px;
//         margin-bottom: 30px;
//         transition: all 0.3s ease;
//       }

//       .content-block:hover {
//         background: rgba(255, 255, 255, 0.08);
//         border-color: rgba(22, 196, 196, 0.3);
//       }

//       .block-title {
//         color: #16c4c4;
//         font-size: 1.4rem;
//         font-weight: 500;
//         margin-bottom: 20px;
//         display: flex;
//         align-items: center;
//         gap: 10px;
//       }

//       .description {
//         color: #e0f7fa;
//         font-size: 1.1rem;
//         line-height: 1.7;
//         margin-bottom: 0;
//       }

//       /* Services in a row */
//       .services-row {
//         display: flex;
//         justify-content: center;
//         gap: 15px;
//         margin: 30px 0;
//         flex-wrap: wrap;
//       }

//       .service-pill {
//         background: rgba(22, 196, 196, 0.1);
//         color: #e0f7fa;
//         padding: 8px 20px;
//         border-radius: 20px;
//         border: 1px solid rgba(22, 196, 196, 0.3);
//         font-size: 0.9rem;
//         transition: all 0.3s ease;
//       }

//       .service-pill:hover {
//         background: rgba(22, 196, 196, 0.2);
//         transform: translateY(-2px);
//       }

//       /* Seafood List - Minimal */
//       .seafood-list {
//         display: flex;
//         flex-direction: column;
//         gap: 12px;
//       }

//       .seafood-item {
//         display: flex;
//         align-items: center;
//         gap: 15px;
//         padding: 15px;
//         background: rgba(255, 255, 255, 0.03);
//         border-radius: 10px;
//         border-left: 3px solid transparent;
//         transition: all 0.3s ease;
//       }

//       .seafood-item:hover {
//         background: rgba(255, 255, 255, 0.08);
//         border-left-color: #16c4c4;
//         transform: translateX(5px);
//       }

//       .fish-icon {
//         font-size: 1.5rem;
//         width: 30px;
//         text-align: center;
//       }

//       .fish-name {
//         color: #ffffff;
//         font-weight: 400;
//         flex: 1;
//       }

//       .fish-local {
//         color: #16c4c4;
//         font-size: 0.9rem;
//         font-style: italic;
//       }

//       /* Two Column Layout for larger content */
//       .two-column {
//         display: grid;
//         grid-template-columns: 1fr 1fr;
//         gap: 30px;
//       }

//       /* Simple divider */
//       .divider {
//         height: 1px;
//         background: linear-gradient(90deg, transparent, rgba(22, 196, 196, 0.3), transparent);
//         margin: 40px 0;
//       }

//       /* Journey Section */
//       .journey-block {
//         text-align: center;
//         padding: 40px;
//         background: rgba(22, 196, 196, 0.05);
//         border-radius: 15px;
//         border: 1px solid rgba(22, 196, 196, 0.2);
//       }

//       .journey-title {
//         color: #16c4c4;
//         font-size: 1.3rem;
//         margin-bottom: 15px;
//         font-weight: 500;
//       }

//       .journey-text {
//         color: #e0f7fa;
//         font-size: 1.1rem;
//         line-height: 1.6;
//         margin: 0;
//       }

//       /* Simple animations */
//       .fade-in {
//         opacity: 0;
//         transform: translateY(20px);
//         transition: all 0.6s ease;
//       }

//       .fade-in.visible {
//         opacity: 1;
//         transform: translateY(0);
//       }

//       /* Very subtle floating elements */
//       .floating-dot {
//         position: absolute;
//         width: 6px;
//         height: 6px;
//         background: rgba(22, 196, 196, 0.3);
//         border-radius: 50%;
//         animation: float 15s ease-in-out infinite;
//       }

//       @keyframes float {
//         0%, 100% {
//           transform: translateY(0px) translateX(0px);
//         }
//         50% {
//           transform: translateY(-20px) translateX(10px);
//         }
//       }

//       /* Responsive */
//       @media (max-width: 768px) {
//         .about-section {
//           padding: 40px 15px;
//         }

//         .main-title {
//           font-size: 2.2rem;
//         }

//         .company-name {
//           font-size: 1.4rem;
//         }

//         .two-column {
//           grid-template-columns: 1fr;
//           gap: 20px;
//         }

//         .content-block {
//           padding: 30px 25px;
//         }

//         .services-row {
//           gap: 10px;
//         }

//         .service-pill {
//           padding: 6px 15px;
//           font-size: 0.8rem;
//         }
//       }

//       @media (max-width: 480px) {
//         .main-title {
//           font-size: 1.8rem;
//         }

//         .content-block {
//           padding: 25px 20px;
//         }

//         .block-title {
//           font-size: 1.2rem;
//         }

//         .description {
//           font-size: 1rem;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   useEffect(() => {
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: '0px 0px -50px 0px'
//     };

//     const handleIntersection = (entries, observer) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("visible");
//         }
//       });
//     };

//     const observer = new IntersectionObserver(handleIntersection, observerOptions);

//     const elements = document.querySelectorAll('.fade-in');
//     elements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   const services = ["Wholesale", "Retail", "Bulk Orders", "Online Delivery"];

//   const seafoodItems = [
//     { icon: "🐟", name: "Sanduva", local: "Pomfrets" },
//     { icon: "🦐", name: "Tiger Royalu", local: "Prawns" },
//     { icon: "🐠", name: "Bommidala", local: "Barracuda" },
//     { icon: "🐡", name: "Metalu, Pandugoppa", local: "" },
//     { icon: "🦀", name: "Premium Crabs", local: "Blue, Three Star, Red" }
//   ];

//   // Create floating dots
//   useEffect(() => {
//     const container = containerRef.current;
//     if (!container) return;

//     for (let i = 0; i < 8; i++) {
//       const dot = document.createElement('div');
//       dot.className = 'floating-dot';
//       dot.style.left = `${Math.random() * 100}%`;
//       dot.style.top = `${Math.random() * 100}%`;
//       dot.style.animationDelay = `${Math.random() * 15}s`;
//       container.appendChild(dot);
//     }
//   }, []);

//   return (
//     <section className="about-section" ref={containerRef}>
//       <div className="about-container">
//         {/* Simple Header */}
//         <div className="simple-header fade-in">
//           <h1 className="main-title">About Us</h1>
//           <div className="company-name">ARK & ASR SEA FOODS</div>
//           <div className="year-tag">Supplying Quality Since 2006</div>
//         </div>

//         {/* Services */}
//         <div className="services-row fade-in">
//           {services.map((service, index) => (
//             <div key={index} className="service-pill">
//               {service}
//             </div>
//           ))}
//         </div>

//         {/* Main Description */}
//         <div className="content-block fade-in">
//           <div className="block-title">📍 Our Story</div>
//           <p className="description">
//             ARK & ASR SEA FOODS is a trusted name in coastal seafood, proudly rooted in 
//             Machilipatnam and serving fresh, regionally authentic catch across Krishna District, 
//             Hyderabad, Vijayawada, and beyond.
//           </p>
//         </div>

//         <div className="two-column">
//           {/* Seafood Varieties */}
//           <div className="content-block fade-in">
//             <div className="block-title">🐠 Our Specialties</div>
//             <div className="seafood-list">
//               {seafoodItems.map((item, index) => (
//                 <div key={index} className="seafood-item">
//                   <span className="fish-icon">{item.icon}</span>
//                   <div className="fish-name">
//                     {item.name} 
//                     {item.local && <span className="fish-local"> ({item.local})</span>}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Additional Info */}
//           <div className="content-block fade-in">
//             <div className="block-title">🌊 Coastal Bounty</div>
//             <p className="description">
//               Our catalog reflects the true identity of Andhra Pradesh's coastal bounty, 
//               featuring well-known varieties that capture the essence of our rich maritime heritage.
//             </p>
//           </div>
//         </div>

//         <div className="divider"></div>

//         {/* Journey */}
//         <div className="journey-block fade-in">
//           <div className="journey-title">Our Journey</div>
//           <p className="journey-text">
//             Before launching our online business, ARK & ASR SEA FOODS proudly supplied 
//             fresh seafood to markets across India, building a legacy of trust and quality.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutUsRestaurant;