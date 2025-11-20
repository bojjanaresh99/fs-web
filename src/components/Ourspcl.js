


// import React, { useState, useEffect } from "react";
// import chickenImg from "../Images/662862fdb9356.jpg";
// import pizzaImg from "../Images/spcl2.png";
// import burgerImg from "../Images/spcl3.png";
// import milkshakeImg from "../Images/spcl6.avif";
// import vegImg from "../Images/Chicken-Nuggets.jpg";
// import bgImage from "../Images/spcl background.jpg";

// const specialsData = [
//   {
//     title: "Chicken Fried",
//     heading: "Taste the Best Chicken Fried",
//     subtitle: "Crispy and golden, cooked to perfection with our special spices.",
//     description:
//       "Our chicken fried is freshly made with tender chicken pieces, dipped in a seasoned batter and fried till perfectly crispy and juicy inside.",
//     img: chickenImg,
//     color: "#eb3d00",
//   },
//   {
//     title: "Pizza",
//     heading: "Delicious Oven Baked Pizza",
//     subtitle: "Fresh toppings with loads of cheese and herbs.",
//     description:
//       "Enjoy our wood-fired pizzas topped with a variety of fresh vegetables, pepperoni, and gooey cheese for the ultimate taste experience.",
//     img: pizzaImg,
//     color: "#ff8800",
//   },
//   {
//     title: "Burger",
//     heading: "Juicy Grilled Burgers",
//     subtitle: "Served hot with lettuce, tomato and our house sauce.",
//     description:
//       "Our burgers are grilled to juicy perfection and served with fresh veggies and your choice of sauces.",
//     img: burgerImg,
//     color: "#ffa500",
//   },
//   {
//     title: "Milkshake",
//     heading: "Chilled Creamy Milkshakes",
//     subtitle: "Cool and sweet, made from real milk and ice cream.",
//     description:
//       "Our milkshakes are thick, creamy, and come in a range of flavors including chocolate, vanilla, and strawberry.",
//     img: milkshakeImg,
//     color: "#fa6775",
//   },
//   {
//     title: "Nuggets",
//     heading: "Healthy Sides",
//     subtitle: "Light, fresh and nutritious vegetable delights.",
//     description:
//       "Choose from a variety of freshly prepared vegetable sides, seasoned and cooked with care to complement your main meal.",
//     img: vegImg,
//     color: "#4caf50",
//   },
// ];

// const SpecialsSection = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [animateImage, setAnimateImage] = useState(false);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       @keyframes slideInRight {
//         0% { opacity: 0; transform: translateX(100px); }
//         100% { opacity: 1; transform: translateX(0); }
//       }

//       @media (max-width: 768px) {
//         .specials-content {
//           flex-direction: column;
//           align-items: center;
//           padding: 0 10px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: row;
//           overflow-x: auto;
//           overflow-y: hidden;
//           width: 100%;
//           padding-bottom: 10px;
//           margin-bottom: 20px;
//           gap: 10px;
//         }

//         .specials-sidebar::-webkit-scrollbar {
//           height: 5px;
//         }
//         .specials-sidebar::-webkit-scrollbar-thumb {
//           background-color: #eb3d00;
//           border-radius: 3px;
//         }

//         .tab-button {
//           flex: 0 0 auto;
//           font-size: 14px;
//           padding: 8px 12px;
//           border-radius: 8px;
//           background-color: transparent;
//           border: 1px solid #eb3d00;
//           color: #eb3d00;
//           white-space: nowrap;
//         }

//         .tab-button.active {
//           background-color: #eb3d00;
//           color: white;
//         }

//         .specials-text {
//           text-align: center;
//           width: 100%;
//           padding: 12px;
//         }

//         .specials-image {
//           width: 100%;
//           max-width: 300px;
//           margin: 0 auto;
//         }

//         .specials-image img {
//           width: 100%;
//           height: auto;
//           object-fit: contain;
//         }
//       }

//       @media (min-width: 769px) {
//         .specials-content {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           align-items: stretch;
//           gap: 20px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .tab-button {
//           box-shadow: 0 2px 5px rgba(0,0,0,0.1);
//         }

//         .specials-image img {
//           max-width: 100%;
//           height: auto;
//         }

//         .specials-text {
//           text-align: left;
//           flex: 2 1 350px;
//         }

//         .specials-image {
//           flex: 1 1 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleFilterClick = (index) => {
//     if (index !== activeIndex) {
//       setAnimateImage(false);
//       setTimeout(() => {
//         setActiveIndex(index);
//         setAnimateImage(true);
//       }, 50);
//     }
//   };

//   const styles = {
//     container: {
//       backgroundImage: `url(${bgImage})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//       backgroundRepeat: "no-repeat",
//       width: "100vw",
//       padding: "30px 20px",
//       borderRadius: "16px",
//       boxSizing: "border-box",
//       maxWidth: "1200px",
//       margin: "40px auto 70px",
//       boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
//     },
//     title: {
//       color: "#eb3d00",
//       fontSize: "36px",
//       marginBottom: "40px",
//       textAlign: "center",
//       fontWeight: "bold",
//     },
//     content: {
//       display: "flex",
//       alignItems: "stretch",
//       justifyContent: "center",
//       flexWrap: "wrap",
//       gap: "10px",
//       width: "100%",
//     },
//     sidebar: {
//       flex: "1 1 160px",
//       display: "flex",
//       flexDirection: "column",
//       paddingRight: "10px",
//       gap: "6px",
//     },
//     tabButton: (index, isActive) => ({
//       background: isActive ? specialsData[index].color : "transparent",
//       color: isActive ? "white" : specialsData[index].color,
//       border: `1px solid ${specialsData[index].color}`,
//       padding: "8px 12px",
//       textAlign: "center",
//       fontSize: "16px",
//       cursor: "pointer",
//       borderRadius: "8px",
//       transition: "all 0.3s",
//     }),
//     textContent: {
//       flex: "2 1 300px",
//       padding: "5px 10px",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "center",
//       textAlign: "center",
//     },
//     heading: {
//       color: "#eb3d00",
//       fontSize: "22px",
//       marginBottom: "6px",
//       fontWeight: "600",
//     },
//     subtitle: {
//       fontStyle: "italic",
//       color: "black",
//       marginBottom: "6px",
//       fontWeight: "500",
//     },
//     paragraph: {
//       color: "black",
//       fontSize: "15px",
//       lineHeight: "1.4",
//     },
//     imageContainer: {
//       flex: "1 1 250px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       minHeight: "250px",
//       maxHeight: "250px",
//       width: "280px",
//       borderRadius: "10px",
//       overflow: "hidden",
//       backgroundColor: "white",
//       animation: animateImage ? "slideInRight 0.6s ease-out" : "none",
//     },
//     image: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "10px",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       <h2 style={styles.title}>Check Our Specials</h2>

//       <div className="specials-content" style={styles.content}>
//         <div className="specials-sidebar" style={styles.sidebar}>
//           {specialsData.map((item, index) => (
//             <button
//               key={index}
//               className="tab-button"
//               style={styles.tabButton(index, activeIndex === index)}
//               onClick={() => handleFilterClick(index)}
//             >
//               {item.title}
//             </button>
//           ))}
//         </div>

//         <div className="specials-text" style={styles.textContent}>
//           <h3 style={styles.heading}>{specialsData[activeIndex].heading}</h3>
//           <h4 style={styles.subtitle}>{specialsData[activeIndex].subtitle}</h4>
//           <p style={styles.paragraph}>{specialsData[activeIndex].description}</p>
//         </div>

//         <div className="specials-image" style={styles.imageContainer}>
//           <img
//             src={specialsData[activeIndex].img}
//             alt={specialsData[activeIndex].title}
//             style={styles.image}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SpecialsSection;





// import React, { useState, useEffect } from "react";
// import chickenImg from "../Images/662862fdb9356.jpg";
// import pizzaImg from "../Images/spcl2.png";
// import burgerImg from "../Images/spcl3.png";
// import milkshakeImg from "../Images/spcl6.avif";
// import vegImg from "../Images/Chicken-Nuggets.jpg";
// import bgImage from "../Images/spclbackground.jpg";

// const specialsData = [
//   {
//     title: "Chicken Fried",
//     heading: "Taste the Best Chicken Fried",
//     subtitle: "Crispy and golden, cooked to perfection with our special spices.",
//     description:
//       "Our chicken fried is freshly made with tender chicken pieces, dipped in a seasoned batter and fried till perfectly crispy and juicy inside.",
//     img: chickenImg,
//     color: "#eb3d00",
//   },
//   {
//     title: "Pizza",
//     heading: "Delicious Oven Baked Pizza",
//     subtitle: "Fresh toppings with loads of cheese and herbs.",
//     description:
//       "Enjoy our wood-fired pizzas topped with a variety of fresh vegetables, pepperoni, and gooey cheese for the ultimate taste experience.",
//     img: pizzaImg,
//     color: "#ff8800",
//   },
//   {
//     title: "Burger",
//     heading: "Juicy Grilled Burgers",
//     subtitle: "Served hot with lettuce, tomato and our house sauce.",
//     description:
//       "Our burgers are grilled to juicy perfection and served with fresh veggies and your choice of sauces.",
//     img: burgerImg,
//     color: "#ffa500",
//   },
//   {
//     title: "Milkshake",
//     heading: "Chilled Creamy Milkshakes",
//     subtitle: "Cool and sweet, made from real milk and ice cream.",
//     description:
//       "Our milkshakes are thick, creamy, and come in a range of flavors including chocolate, vanilla, and strawberry.",
//     img: milkshakeImg,
//     color: "#fa6775",
//   },
//   {
//     title: "Nuggets",
//     heading: "Healthy Sides",
//     subtitle: "Light, fresh and nutritious vegetable delights.",
//     description:
//       "Choose from a variety of freshly prepared vegetable sides, seasoned and cooked with care to complement your main meal.",
//     img: vegImg,
//     color: "#4caf50",
//   },
// ];

// const SpecialsSection = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [animateImage, setAnimateImage] = useState(false);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       @keyframes slideInRight {
//         0% { opacity: 0; transform: translateX(100px); }
//         100% { opacity: 1; transform: translateX(0); }
//       }

//       @media (max-width: 768px) {
//         .specials-content {
//           flex-direction: column;
//           align-items: center;
//           padding: 0 10px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: row;
//           overflow-x: auto;
//           overflow-y: hidden;
//           width: 100%;
//           padding-bottom: 10px;
//           margin-bottom: 20px;
//           gap: 10px;
//         }

//         .specials-sidebar::-webkit-scrollbar {
//           height: 5px;
//         }
//         .specials-sidebar::-webkit-scrollbar-thumb {
//           background-color: #eb3d00;
//           border-radius: 3px;
//         }

//         .tab-button {
//           flex: 0 0 auto;
//           font-size: 14px;
//           padding: 8px 12px;
//           border-radius: 8px;
//           background-color: transparent;
//           border: 1px solid #eb3d00;
//           color: #eb3d00;
//           white-space: nowrap;
//         }

//         .tab-button.active {
//           background-color: #eb3d00;
//           color: white;
//         }

//         .specials-text {
//           text-align: center;
//           width: 100%;
//           padding: 12px;
//         }

//         .specials-image {
//           width: 100%;
//           max-width: 300px;
//           margin: 0 auto;
//         }

//         .specials-image img {
//           width: 100%;
//           height: auto;
//           object-fit: contain;
//         }
//       }

//       @media (min-width: 769px) {
//         .specials-content {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           align-items: center;
//           gap: 20px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .tab-button {
//           box-shadow: 0 2px 5px rgba(0,0,0,0.1);
//         }

//         .specials-image img {
//           max-width: 100%;
//           height: auto;
//         }

//         .specials-text {
//           text-align: center;
//           flex: 2 1 350px;
//         }

//         .specials-image {
//           flex: 1 1 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleFilterClick = (index) => {
//     if (index !== activeIndex) {
//       setAnimateImage(false);
//       setTimeout(() => {
//         setActiveIndex(index);
//         setAnimateImage(true);
//       }, 50);
//     }
//   };

//   const styles = {
//     outerContainer: {
//       backgroundImage: `url(${bgImage})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//       backgroundRepeat: "no-repeat",
//       minHeight: "100vh",
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "20px",
//       boxSizing: "border-box",
//     },
//     container: {
//       backgroundColor: "rgba(255,255,255,0.9)",
//       padding: "30px 20px",
//       borderRadius: "16px",
//       boxSizing: "border-box",
//       maxWidth: "1200px",
//       width: "100%",
//       boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
//       paddingLeft:"10px",
//     },
//     title: {
//       color: "#eb3d00",
//       fontSize: "36px",
//       marginBottom: "40px",
//       textAlign: "center",
//       fontWeight: "bold",
//     },
//     content: {
//       display: "flex",
//       alignItems: "stretch",
//       justifyContent: "center",
//       flexWrap: "wrap",
//       gap: "10px",
//       width: "100%",
//     },
//     sidebar: {
//       flex: "1 1 160px",
//       display: "flex",
//       flexDirection: "column",
//       paddingRight: "10px",
//       gap: "6px",
//     },
//     tabButton: (index, isActive) => ({
//       background: isActive ? specialsData[index].color : "transparent",
//       color: isActive ? "white" : specialsData[index].color,
//       border: `1px solid ${specialsData[index].color}`,
//       padding: "8px 12px",
//       textAlign: "center",
//       fontSize: "16px",
//       cursor: "pointer",
//       borderRadius: "8px",
//       transition: "all 0.3s",
//     }),
//     textContent: {
//       flex: "2 1 300px",
//       padding: "5px 10px",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "center",
//       textAlign: "center",
//     },
//     heading: {
//       color: "#eb3d00",
//       fontSize: "22px",
//       marginBottom: "6px",
//       fontWeight: "600",
//     },
//     subtitle: {
//       fontStyle: "italic",
//       color: "black",
//       marginBottom: "6px",
//       fontWeight: "500",
//     },
//     paragraph: {
//       color: "black",
//       fontSize: "15px",
//       lineHeight: "1.4",
//     },
//     imageContainer: {
//       flex: "1 1 250px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       minHeight: "250px",
//       maxHeight: "250px",
//       width: "280px",
//       borderRadius: "10px",
//       overflow: "hidden",
//       backgroundColor: "white",
//       animation: animateImage ? "slideInRight 0.6s ease-out" : "none",
//     },
//     image: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "10px",
//     },
//   };

//   return (
//     <div style={styles.outerContainer}>
//       <div style={styles.container}>
//         <h2 style={styles.title}></h2>

//         <div className="specials-content" style={styles.content}>
//           <div className="specials-sidebar" style={styles.sidebar}>
//             {specialsData.map((item, index) => (
//               <button
//                 key={index}
//                 className="tab-button"
//                 style={styles.tabButton(index, activeIndex === index)}
//                 onClick={() => handleFilterClick(index)}
//               >
//                 {item.title}
//               </button>
//             ))}
//           </div>

//           <div className="specials-text" style={styles.textContent}>
//             <h3 style={styles.heading}>{specialsData[activeIndex].heading}</h3>
//             <h4 style={styles.subtitle}>{specialsData[activeIndex].subtitle}</h4>
//             <p style={styles.paragraph}>{specialsData[activeIndex].description}</p>
//           </div>

//           <div className="specials-image" style={styles.imageContainer}>
//             <img
//               src={specialsData[activeIndex].img}
//               alt={specialsData[activeIndex].title}
//               style={styles.image}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SpecialsSection;


// import React, { useState, useEffect } from "react";
// import chickenImg from "../Images/seafood/h9.jpg";
// import pizzaImg from "../Images/seafood/p2.webp";
// import burgerImg from "../Images/seafood/c1.jpg";
// import milkshakeImg from "../Images/spcl6.avif";
// import vegImg from "../Images/Chicken-Nuggets.jpg";
// import bgImage from "../Images/seafood/f25.jpg";

// const specialsData = [
//   {
//     title: "Fish",
//     heading: "Fresh Coastal Fish",
//     subtitle: "Tender, flavorful, and rich in natural taste.",
//     description:
//       "Our fish are freshly caught from local shores, cleaned, and packed with care  offering premium varieties like Pomfret, Seer Fish, Barracuda, and Red Snapper for an authentic coastal experience.",
//     img: chickenImg,
//     color: "black",
//   },
//   {
//     title: "Prawns",
//     heading: "Delicious Butter Garlic Prawns",
//     subtitle: "Freshly caught prawns sautéed in rich butter and aromatic garlic.",
//     description:
//       "Enjoy our coastal-style prawns cooked to perfection — juicy, flavorful, and bursting with authentic seaside taste.",
//     img: pizzaImg,
//     color: "black",
//   },
//   {
//     title: "Crabs",
//     heading: "Fresh Premium Crabs",
//     subtitle: "Naturally sourced from the coastal waters of Andhra Pradesh.",
//     description:
//       "Enjoy our high-quality Blue, Red, and Three Star Crabs, freshly caught, cleaned, and packed to deliver unmatched taste and freshness from sea to your kitchen.",
//     img: burgerImg,
//     color: "black",
//   },
//   // {
//   //   title: "Milkshake",
//   //   heading: "Chilled Creamy Milkshakes",
//   //   subtitle: "Cool and sweet, made from real milk and ice cream.",
//   //   description:
//   //     "Our milkshakes are thick, creamy, and come in a range of flavors including chocolate, vanilla, and strawberry.",
//   //   img: milkshakeImg,
//   //   color: "#fa6775",
//   // },
//   // {
//   //   title: "Nuggets",
//   //   heading: "Healthy Sides",
//   //   subtitle: "Light, fresh and nutritious vegetable delights.",
//   //   description:
//   //     "Choose from a variety of freshly prepared vegetable sides, seasoned and cooked with care to complement your main meal.",
//   //   img: vegImg,
//   //   color: "#4caf50",
//   // },
// ];

// const SpecialsSection = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [animateImage, setAnimateImage] = useState(false);

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       @keyframes slideInRight {
//         0% { opacity: 0; transform: translateX(100px); }
//         100% { opacity: 1; transform: translateX(0); }
//       }

//       @media (max-width: 768px) {
//         .specials-content {
//           flex-direction: column;
//           align-items: center;
//           padding: 0 10px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: column;
//           overflow-y: auto;
//           overflow-x: hidden;
//           max-height: 40vh;
//           width: 100%;
//           padding: 10px 0;
//           margin-bottom: 20px;
//           gap: 10px;
//           border: 1px solid #ddd;
//           border-radius: 8px;
//         }

//         .specials-sidebar::-webkit-scrollbar {
//           width: 6px;
//         }

//         .specials-sidebar::-webkit-scrollbar-thumb {
//           background-color: #7d9090ff;
//           border-radius: 4px;
//         }

//         .tab-button {
//           flex: 0 0 auto;
//           font-size: 14px;
//           padding: 8px 12px;
//           border-radius: 8px;
//           background-color: transparent;
//           border: 1px solid rgba(235, 61, 0, 1);
//           color: rgba(235, 61, 0, 1);
//           white-space: nowrap;
//         }

//         .tab-button.active {
//           background-color: rgba(19, 16, 15, 1);
//           color: white;
//         }

//         .specials-text {
//           text-align: center;
//           width: 100%;
//           padding: 12px;
//         }

//         .specials-image {
//           width: 100%;
//           max-width: 300px;
//           margin: 0 auto;
//         }

//         .specials-image img {
//           width: 100%;
//           height: auto;
//           object-fit: contain;
//         }
//       }

//       @media (min-width: 769px) {
//         .specials-content {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           align-items: center;
//           gap: 20px;
//         }

//         .specials-sidebar {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .tab-button {
//           box-shadow: 0 2px 5px rgba(0,0,0,0.1);
//         }

//         .specials-image img {
//           max-width: 100%;
//           height: auto;
//         }

//         .specials-text {
//           text-align: center;
//           flex: 2 1 350px;
//         }

//         .specials-image {
//           flex: 1 1 300px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleFilterClick = (index) => {
//     if (index !== activeIndex) {
//       setAnimateImage(false);
//       setTimeout(() => {
//         setActiveIndex(index);
//         setAnimateImage(true);
//       }, 50);
//     }
//   };

//   const styles = {
//     outerContainer: {
//       backgroundImage: `url(${bgImage})`,
//       backgroundSize: "cover",
//       backgroundPosition: "center",
//       backgroundRepeat: "no-repeat",
//       minHeight: "100vh",
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "20px",
//       boxSizing: "border-box",
//     },
//     container: {
//       // backgroundColor: "#16c4c4",
//       //  background:"linear-gradient(45deg, #16c4c4, #d9b430fa)",
//         background:"linear-gradient(45deg, #16c4c4, #096262ff)",
//       padding: "30px 20px",
//       borderRadius: "16px",
//       boxSizing: "border-box",
//       maxWidth: "1200px",
//       width: "100%",
//       boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
//       paddingLeft: "10px",
//     },
//     title: {
//     // backgroundImage: "linear-gradient(to right, white, gold)",
//       fontSize: "36px",
//       marginBottom: "40px",
//       textAlign: "center",
//       fontWeight: "bold",
//     },
//     content: {
//       display: "flex",
//       alignItems: "stretch",
//       justifyContent: "center",
//       flexWrap: "wrap",
//       gap: "10px",
//       width: "100%",
//     },
//     sidebar: {
//       flex: "1 1 160px",
//       display: "flex",
//       flexDirection: "column",
//       paddingRight: "10px",
//       gap: "6px",
//     },
//     tabButton: (index, isActive) => ({
//       background: isActive ? specialsData[index].color : "transparent",
//       color: isActive ? "white" : specialsData[index].color,
//       border: `1px solid ${specialsData[index].color}`,
//       padding: "8px 12px",
//       textAlign: "center",
//       fontSize: "16px",
//       cursor: "pointer",
//       borderRadius: "8px",
//       transition: "all 0.3s",
//     }),
//     textContent: {
//       flex: "2 1 300px",
//       padding: "5px 10px",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "center",
//       textAlign: "center",
//     },
//     heading: {
//     //  backgroundImage: "linear-gradient(to right, white, gold)",
//       fontSize: "22px",
//       marginBottom: "6px",
//       fontWeight: "600",
//     },
//     subtitle: {
//       fontStyle: "normal",
//       color: "white",
//       marginBottom: "6px",
//       fontWeight: "500",
//     },
//     paragraph: {
//       color: "white",
//       fontSize: "15px",
//       lineHeight: "1.4",
//     },
//     imageContainer: {
//       flex: "1 1 250px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       minHeight: "250px",
//       maxHeight: "250px",
//       width: "280px",
//       borderRadius: "10px",
//       overflow: "hidden",
//       backgroundColor: "white",
//       animation: animateImage ? "slideInRight 0.6s ease-out" : "none",
//     },
//     image: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "10px",
//     },
//   };

//   return (
//     <div style={styles.outerContainer}>
//       <div style={styles.container}>
//         <h2 style={styles.title}>Check Our Specials</h2>

//         <div className="specials-content" style={styles.content}>
//           <div className="specials-sidebar" style={styles.sidebar}>
//             {specialsData.map((item, index) => (
//               <button
//                 key={index}
//                 className="tab-button"
//                 style={styles.tabButton(index, activeIndex === index)}
//                 onClick={() => handleFilterClick(index)}
//               >
//                 {item.title}
//               </button>
//             ))}
//           </div>

//           <div className="specials-text" style={styles.textContent}>
//             <h3 style={styles.heading}>{specialsData[activeIndex].heading}</h3>
//             <h4 style={styles.subtitle}>{specialsData[activeIndex].subtitle}</h4>
//             <p style={styles.paragraph}>{specialsData[activeIndex].description}</p>
//           </div>

//           <div className="specials-image" style={styles.imageContainer}>
//             <img
//               src={specialsData[activeIndex].img}
//               alt={specialsData[activeIndex].title}
//               style={styles.image}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SpecialsSection;



import React, { useState, useEffect, useRef } from "react";
import chickenImg from "../Images/seafood/a3.jpg";
import pizzaImg from "../Images/seafood/p2.webp";
import burgerImg from "../Images/seafood/c1.jpg";
import bgImage from "../Images/seafood/f25.jpg";

const specialsData = [
  {
    title: "Fish",
    heading: "Fresh Coastal Fish",
    subtitle: "Tender, flavorful, and rich in natural taste.",
    description:
      "Our fish are freshly caught from local shores, cleaned, and packed with care offering premium varieties like Pomfret, Seer Fish, Barracuda, and Red Snapper for an authentic coastal experience.",
    img: chickenImg,
    color: "#16c4c4",
  },
  {
    title: "Prawns",
    heading: "Delicious Butter Garlic Prawns",
    subtitle: "Freshly caught prawns sautéed in rich butter and aromatic garlic.",
    description:
      "Enjoy our coastal-style prawns cooked to perfection — juicy, flavorful, and bursting with authentic seaside taste. Perfect for grilling, frying, or traditional curries.",
    img: pizzaImg,
    color: "#0d8e8e",
  },
  {
    title: "Crabs",
    heading: "Fresh Premium Crabs",
    subtitle: "Naturally sourced from the coastal waters of Andhra Pradesh.",
    description:
      "Enjoy our high-quality Blue, Red, and Three Star Crabs, freshly caught, cleaned, and packed to deliver unmatched taste and freshness from sea to your kitchen.",
    img: burgerImg,
    color: "#002b5b",
  },
];

const SpecialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animateImage, setAnimateImage] = useState(false);
  const containerRef = useRef(null);
  const tabRefs = useRef([]);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes slideInRight {
        0% { opacity: 0; transform: translateX(100px) scale(0.9); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }

      @keyframes slideInLeft {
        0% { opacity: 0; transform: translateX(-100px) scale(0.9); }
        100% { opacity: 1; transform: translateX(0) scale(1); }
      }

      @keyframes fadeInUp {
        0% { opacity: 0; transform: translateY(30px); }
        100% { opacity: 1; transform: translateY(0); }
      }

      .specials-outer-container {
        
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
        min-height: 100vh;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        // padding: 0px 20px;
        position: relative;
        overflow: hidden;
      }

      .specials-outer-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        // margin-top:30px;
        background: #16c4c4;
        backdrop-filter: blur(5px);
      }

      .specials-container {
        padding: 50px 40px;
        border-radius: 30px;
        box-sizing: border-box;
        max-width: 1300px;
        width: 100%;
        
        border:2px solid red;
      }

      .specials-title {
        font-size: clamp(2rem, 4vw, 3.5rem);
        margin-bottom: 50px;
        text-align: center;
        font-weight: 800;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        position: relative;
      }

      .specials-title::after {
        content: '';
        position: absolute;
        bottom: -15px;
        left: 50%;
        transform: translateX(-50%);
        width: 100px;
        height: 4px;
        background: linear-gradient(90deg, #16c4c4, #e0f7fa);
        border-radius: 2px;
      }

      .specials-content {
        display: flex;
        align-items: stretch;
        justify-content: center;
        flex-wrap: wrap;
        gap: 40px;
        width: 100%;
      }

      .specials-sidebar {
        flex: 1 1 200px;
        display: flex;
        flex-direction: column;
        justify-content:center;
        gap: 15px;
      }

      .tab-button {
        background: rgba(39, 199, 210, 1);
        backdrop-filter: blur(10px);
        color: #e0f7fa;
        border: 2px solid rgba(255,255,255,0.3);
        padding: 18px 20px;
        text-align: center;
        font-size: 1.1rem;
        cursor: pointer;
        border-radius: 15px;
        // transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        font-weight: 600;
        position: relative;
        overflow: hidden;
      }

      .tab-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        // transition: left 0.5s ease;
      }

      .tab-button:hover::before {
        left: 100%;
      }

     

      .tab-button.active {
        background: rgba(255, 252, 252, 1);
        border-color: currentColor;
        color: #ffffff;
        // transform: translateX(10px);
        // box-shadow: 0 10px 25px rgba(0,0,0,0.3);
      }

      .specials-main-content {
        flex: 2 1 600px;
        display: flex;
        flex-wrap: wrap;
        gap: 30px;
        align-items: center;
      }

      .specials-text {
        flex: 1 1 300px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        text-align: left;
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
      }

      .specials-text.animate {
        opacity: 1;
        transform: translateY(0);
      }

      .specials-heading {
        font-size: clamp(1.5rem, 3vw, 2.2rem);
        margin-bottom: 15px;
        font-weight: 700;
        background: linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .specials-subtitle {
        font-style: normal;
        color: #e0f7fa;
        margin-bottom: 15px;
        font-weight: 600;
        font-size: 1.2rem;
      }

      .specials-paragraph {
        color: #e0f7fa;
        font-size: 1.1rem;
        line-height: 1.7;
        text-shadow: 0 1px 2px rgba(0,0,0,0.1);
      }

      .specials-image-container {
        flex: 1 1 300px;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 350px;
        max-height: 400px;
        // border-radius: 20px;
        overflow: hidden;
        // background: rgba(255,255,255,0.1);
        backdrop-filter: blur(10px);
        // border: 1px solid rgba(255,255,255,0.2);
        padding: 20px;
        // opacity: 0;
        // transform: scale(0.9);
        // transition: all 0.6s ease 0.2s;
      }

      .specials-image-container.animate {
        opacity: 1;
        transform: scale(1);
      }

      .specials-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 15px;
        transition: all 0.5s ease;
        filter: brightness(0.9);
      }

      .specials-image-container:hover .specials-image {
        transform: scale(1.05);
        filter: brightness(1);
      }

      @media (max-width: 1024px) {
        .specials-content {
          gap: 30px;
        }

        .specials-main-content {
          flex-direction: column;
        }

        .specials-text {
          text-align: center;
        }
      }

      @media (max-width: 768px) {
        .specials-outer-container {
          padding: 60px 15px;
          background-attachment: scroll;
        }

        .specials-container {
          padding: 40px 25px;
        }

        .specials-sidebar {
          flex-direction: row;
          overflow-x: auto;
          padding: 10px 0;
          gap: 10px;
        }

        .tab-button {
          flex: 0 0 auto;
          font-size: 1rem;
          padding: 15px 20px;
          white-space: nowrap;
        }

        .specials-image-container {
          min-height: 300px;
        }
      }

      @media (max-width: 480px) {
        .specials-outer-container {
          padding: 40px 10px;
        }

        .specials-container {
          padding: 30px 20px;
        }

        .specials-sidebar {
          flex-direction: column;
        }

        .tab-button {
          width: 100%;
        }

        .specials-image-container {
          min-height: 250px;
        }
      }
    `;
    document.head.appendChild(style);

    // Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (contentRef.current) contentRef.current.classList.add('animate');
          if (imageRef.current) imageRef.current.classList.add('animate');
        }
      });
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      document.head.removeChild(style);
      observer.disconnect();
    };
  }, []);

  const handleFilterClick = (index) => {
    if (index !== activeIndex) {
      setAnimateImage(false);
      if (contentRef.current) contentRef.current.classList.remove('animate');
      if (imageRef.current) imageRef.current.classList.remove('animate');
      
      setTimeout(() => {
        setActiveIndex(index);
        setAnimateImage(true);
        
        setTimeout(() => {
          if (contentRef.current) contentRef.current.classList.add('animate');
          if (imageRef.current) imageRef.current.classList.add('animate');
        }, 50);
      }, 300);
    }
  };

  return (
    <div className="specials-outer-container" ref={containerRef}>
      <div className="specials-container">
        <h2 className="specials-title">Check Our Specials</h2>

        <div className="specials-content">
          <div className="specials-sidebar">
            {specialsData.map((item, index) => (
              <button
                key={index}
                ref={el => tabRefs.current[index] = el}
                className={`tab-button ${activeIndex === index ? 'active' : ''}`}
                style={{ 
                  color: activeIndex === index ? item.color : '#000000ff',
                  borderColor: activeIndex === index ? item.color : 'rgba(255,255,255,0.3)'
                }}
                onClick={() => handleFilterClick(index)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="specials-main-content">
            <div className="specials-text" ref={contentRef}>
              <h3 className="specials-heading">{specialsData[activeIndex].heading}</h3>
              <h4 className="specials-subtitle">{specialsData[activeIndex].subtitle}</h4>
              <p className="specials-paragraph">{specialsData[activeIndex].description}</p>
            </div>

            <div className="specials-image-container" ref={imageRef}>
              <img
                src={specialsData[activeIndex].img}
                alt={specialsData[activeIndex].title}
                className="specials-image"
                style={{ animation: animateImage ? 'slideInRight 0.6s ease-out' : 'none' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialsSection;