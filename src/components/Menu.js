




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./GroceriesMenu.css";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";

// // Burgers
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";

// // Drinks
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";

// // Pizza
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   // Handle category click → also reset filterType
//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all"); // Reset filter when category changes
//   };

//   // Filter Logic
//   let productsToShow = [];

//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//  const handleAddToCart = () => {
//   window.open("https://maamaas.com", "_blank");
// };


//   return (
//     <div className="groceries-menu">
//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           {/* Sidebar */}
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>

//             {/* Dropdown for small screens */}
//             <div className="d-block d-lg-none">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="col-lg-10 col-md-9 col-sm-12">
//             {/* Veg / Non-Veg Filters */}
//             <div className=" d-flex gap-2 mb-3 justify-content-center  menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* Products Grid */}
//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .sidebar {
//           padding: 14px;
//         }

//         .category {
//           height: 160px;
//           width: 194px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           margin-bottom: 14px;
//           cursor: pointer;
//           color: #fff;
//           background: #eb3d00;
//           border-radius: 10px;
//           transition: transform 0.2s ease;
//         }

//         .category.active,
//         .category:hover {
//           transform: scale(1.02);
//         }

//         .category img {
//           width: 114px;
//           height: 112px;
//           object-fit: cover;
//           border-radius: 50px;
//           margin-bottom: 8px;
//         }

//         .category-name {
//           font-weight: bold;
//           font-size: 18px;
//         }

//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1024px) {
//           .products {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .sidebar {
//             display: flex;
//             flex-wrap: wrap;
//             justify-content: center;
//           }

//           .category {
//             margin: 10px;
//           }

//           .menu-mobile-data {
//             margin-bottom: 30px !important;
//           }
//         }

//         @media (max-width: 480px) {
//           .products {
//             grid-template-columns: 1fr;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .sidebar {
//           padding: 14px;
//         }

//         .category {
//           height: 160px;
//           width: 194px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           margin-bottom: 14px;
//           cursor: pointer;
//           color: #fff;
//           background: #eb3d00;
//           border-radius: 10px;
//           transition: transform 0.2s ease;
//         }

//         .category.active,
//         .category:hover {
//           transform: scale(1.02);
//         }

//         .category img {
//           width: 114px;
//           height: 112px;
//           object-fit: cover;
//           border-radius: 50px;
//           margin-bottom: 8px;
//         }

//         .category-name {
//           font-weight: bold;
//           font-size: 18px;
//         }

//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }





//         @media (max-width: 1440px) {
//   .products {
//     grid-template-columns: repeat(4, 1fr);
//   }

//   .product-card {
//     padding: 8px;
//     width:260px;
//   }

//   .product-card img {
//     height: 180px;
//   }

//   .product-card h4 {
//     font-size: 18px;
//   }

//   .product-card p {
//     font-size: 16px;
//   }

//   .product-card button {
//     width: 110px;
//     font-size: 13px;
//   }
// }

// @media (max-width: 1024px) {
//   .products {
//     grid-template-columns: repeat(3, 1fr);
//   }

//   .product-card {
//     padding: 8px;
//     width: 240px; /* Reduced width for better fit */
//   }

//   .product-card img {
//     height: 160px;
//   }

//   .product-card h4 {
//     font-size: 17px;
//   }

//   .product-card p {
//     font-size: 15px;
//   }

//   .product-card button {
//     width: 105px;
//     font-size: 13px;
//   }

//   .sidebar {
//     padding: 5px;
//   }

//   .category {
//     width: 160px; /* reduced from 194px */
//     height: 140px;
//     margin-bottom: 10px;
//   }

//   .category img {
//     width: 90px; /* reduced image size */
//     height: 90px;
//   }

//   .category-name {
//     font-size: 16px;
//   }
// }

//   @media (max-width: 768px) {
//   .products {
//     grid-template-columns: repeat(2, 1fr);
//   }

//   .product-card {
//     padding: 6px;
//     width: 190px;
//     height: 330px; /* slightly reduced height */
//   }

//   .product-card img {
//     height: 120px; /* smaller image */
//   }

//   .product-card h4 {
//     font-size: 13px;
//     margin-top: 4px;
//     padding-top: -30px;
//     margin-bottom: 2px; 
//   }

//   .product-card p {
//     font-size: 12px;
//     margin-top: -63px;
//     padding-top: 2px;
//     margin-bottom: 2px; 
//   }

//   .product-card button {
//     padding: 4px 0;
//     width: 90px;
//     font-size: 11px;
//     margin-top: -70px; 
//   }

//   .sidebar {
//     display: flex;
//     flex-wrap: wrap;
//     justify-content: center;
//   }

//   .category {
//     margin: 8px;
//   }

//   .menu-mobile-data {
//     margin-bottom: 20px !important; 
//   }

//   .category-dropdown {
//     margin-bottom: 15px;
//   }
// }

//         @media (max-width: 480px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .product-card {
//           height:250px;
//           width:150px;
//           }
//         }

//         @media (max-width: 320px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//              .product-card {
//     padding: 8px;
//     width:120px;
//     height:200px;
//   }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none category-dropdown">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1200px) {
//           .products {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 992px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             display: flex;
//             flex-direction: column;
//             gap: 16px;
//           }

//           .product-card {
//             width: 100%;
//           }
//         }

//         @media (max-width: 480px) {
//           .product-card img {
//             height: 150px;
//           }

//           .product-card h4 {
//             font-size: 16px;
//           }

//           .product-card p {
//             font-size: 14px;
//           }

//           .product-card button {
//             width: 100px;
//             font-size: 12px;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none category-dropdown mb-3">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1rem",
//                       padding: "0.5rem 1rem",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ textAlign: "center" }}>No products found for this category/filter.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./GroceriesMenu.css";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";

// // Burgers
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";

// // Drinks
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";

// // Pizza
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   // Handle category click → also reset filterType
//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all"); // Reset filter when category changes
//   };

//   // Filter Logic
//   let productsToShow = [];

//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//  const handleAddToCart = () => {
//   window.open("https://maamaas.com", "_blank");
// };


//   return (
//     <div className="groceries-menu">
//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           {/* Sidebar */}
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>

//             {/* Dropdown for small screens */}
//             <div className="d-block d-lg-none">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="col-lg-10 col-md-9 col-sm-12">
//             {/* Veg / Non-Veg Filters */}
//             <div className=" d-flex gap-2 mb-3 justify-content-center  menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* Products Grid */}
//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;




// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .sidebar {
//           padding: 14px;
//         }

//         .category {
//           height: 160px;
//           width: 194px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           margin-bottom: 14px;
//           cursor: pointer;
//           color: #fff;
//           background: #eb3d00;
//           border-radius: 10px;
//           transition: transform 0.2s ease;
//         }

//         .category.active,
//         .category:hover {
//           transform: scale(1.02);
//         }

//         .category img {
//           width: 114px;
//           height: 112px;
//           object-fit: cover;
//           border-radius: 50px;
//           margin-bottom: 8px;
//         }

//         .category-name {
//           font-weight: bold;
//           font-size: 18px;
//         }

//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1024px) {
//           .products {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .sidebar {
//             display: flex;
//             flex-wrap: wrap;
//             justify-content: center;
//           }

//           .category {
//             margin: 10px;
//           }

//           .menu-mobile-data {
//             margin-bottom: 30px !important;
//           }
//         }

//         @media (max-width: 480px) {
//           .products {
//             grid-template-columns: 1fr;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .sidebar {
//           padding: 14px;
//         }

//         .category {
//           height: 160px;
//           width: 194px;
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           margin-bottom: 14px;
//           cursor: pointer;
//           color: #fff;
//           background: #eb3d00;
//           border-radius: 10px;
//           transition: transform 0.2s ease;
//         }

//         .category.active,
//         .category:hover {
//           transform: scale(1.02);
//         }

//         .category img {
//           width: 114px;
//           height: 112px;
//           object-fit: cover;
//           border-radius: 50px;
//           margin-bottom: 8px;
//         }

//         .category-name {
//           font-weight: bold;
//           font-size: 18px;
//         }

//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }





//         @media (max-width: 1440px) {
//   .products {
//     grid-template-columns: repeat(4, 1fr);
//   }

//   .product-card {
//     padding: 8px;
//     width:260px;
//   }

//   .product-card img {
//     height: 180px;
//   }

//   .product-card h4 {
//     font-size: 18px;
//   }

//   .product-card p {
//     font-size: 16px;
//   }

//   .product-card button {
//     width: 110px;
//     font-size: 13px;
//   }
// }

// @media (max-width: 1024px) {
//   .products {
//     grid-template-columns: repeat(3, 1fr);
//   }

//   .product-card {
//     padding: 8px;
//     width: 240px; /* Reduced width for better fit */
//   }

//   .product-card img {
//     height: 160px;
//   }

//   .product-card h4 {
//     font-size: 17px;
//   }

//   .product-card p {
//     font-size: 15px;
//   }

//   .product-card button {
//     width: 105px;
//     font-size: 13px;
//   }

//   .sidebar {
//     padding: 5px;
//   }

//   .category {
//     width: 160px; /* reduced from 194px */
//     height: 140px;
//     margin-bottom: 10px;
//   }

//   .category img {
//     width: 90px; /* reduced image size */
//     height: 90px;
//   }

//   .category-name {
//     font-size: 16px;
//   }
// }

//   @media (max-width: 768px) {
//   .products {
//     grid-template-columns: repeat(2, 1fr);
//   }

//   .product-card {
//     padding: 6px;
//     width: 190px;
//     height: 330px; /* slightly reduced height */
//   }

//   .product-card img {
//     height: 120px; /* smaller image */
//   }

//   .product-card h4 {
//     font-size: 13px;
//     margin-top: 4px;
//     padding-top: -30px;
//     margin-bottom: 2px; 
//   }

//   .product-card p {
//     font-size: 12px;
//     margin-top: -63px;
//     padding-top: 2px;
//     margin-bottom: 2px; 
//   }

//   .product-card button {
//     padding: 4px 0;
//     width: 90px;
//     font-size: 11px;
//     margin-top: -70px; 
//   }

//   .sidebar {
//     display: flex;
//     flex-wrap: wrap;
//     justify-content: center;
//   }

//   .category {
//     margin: 8px;
//   }

//   .menu-mobile-data {
//     margin-bottom: 20px !important; 
//   }

//   .category-dropdown {
//     margin-bottom: 15px;
//   }
// }

//         @media (max-width: 480px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }

//           .product-card {
//           height:250px;
//           width:150px;
//           }
//         }

//         @media (max-width: 320px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//              .product-card {
//     padding: 8px;
//     width:120px;
//     height:200px;
//   }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none category-dropdown">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center menu-mobile-data">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1.2rem",
//                       padding: "0.75rem 1.5rem",
//                       minWidth: "100px",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ gridColumn: "1 / -1", textAlign: "center" }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images
// import placeholder from "../Images/Grocries/Popcorn-Chicken.jpg";
// import crispyfilter from "../Images/crispyfilter.png";
// import burgerfilter from "../Images/burgerfilter.png";
// import pizzafilter from "../Images/pizzafilter.png";
// import drinksfilter from "../Images/drinksfilter.png";
// import crispywings from "../Images/crispywings.jpg";
// import bonelessstrips from "../Images/bonelessstrips.jpg";
// import lollipop from "../Images/lollipop.jpg";
// import cheeseburger from "../Images/cheeseburger.jpg";
// import chickenburger from "../Images/chickenburger.jpg";
// import mushroomburger from "../Images/mushroomburger.jpg";
// import onionburger from "../Images/onionburger.jpg";
// import paneerburger from "../Images/paneerburger.jpg";
// import vegburger from "../Images/vegburger.jpg";
// import bluelagoon from "../Images/bluelagoon.webp";
// import chacomilkshake from "../Images/chacomilkshake.jpg";
// import cocacola from "../Images/coca-cola-1-1.jpg";
// import mintlemon from "../Images/mint lemon.jpeg";
// import orangejuice from "../Images/orangejuice.avif";
// import venilamilkshake from "../Images/venila milkshake.jpg";
// import strawberrymilk from "../Images/strawbwrrtmilk.jpg";
// import chickensausage from "../Images/chickensausage.webp";
// import pepperbar from "../Images/pepperbarbecue.jpg";
// import paneeronion from "../Images/paneeronion.jpg";
// import corn from "../Images/cornpizza.webp";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: placeholder },
//     { name: "Fried Chicken", image: crispyfilter },
//     { name: "Burgers", image: burgerfilter },
//     { name: "Pizza", image: pizzafilter },
//     { name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fried Chicken": [
//       { name: "Popcorn Chicken", price: 199, image: placeholder, type: "nonveg" },
//       { name: "Crispy Wings", price: 199, image: crispywings, type: "nonveg" },
//       { name: "Boneless Strips", price: 229, image: bonelessstrips, type: "nonveg" },
//       { name: "Chicken Lollipop", price: 399, image: lollipop, type: "nonveg" },
//     ],
//     Burgers: [
//       { name: "Cheese Burger", price: 15, image: cheeseburger, type: "veg" },
//       { name: "Chicken Burger", price: 21, image: chickenburger, type: "nonveg" },
//       { name: "Mushroom Burger", price: 14, image: mushroomburger, type: "veg" },
//       { name: "Onion Burger", price: 18, image: onionburger, type: "veg" },
//       { name: "Paneer Burger", price: 15, image: paneerburger, type: "veg" },
//       { name: "Veg Burger", price: 25, image: vegburger, type: "veg" },
//     ],
//     Pizza: [
//       { name: "Pepper Chicken", price: 50, image: pepperbar, type: "nonveg" },
//       { name: "Chicken Sausage", price: 53, image: chickensausage, type: "nonveg" },
//       { name: "Paneer Onion Pizza", price: 45, image: paneeronion, type: "veg" },
//       { name: "Golden Corn Pizza", price: 250, image: corn, type: "veg" },
//     ],
//     Drinks: [
//       { name: "Coca-Cola", price: 800, image: cocacola, type: "veg" },
//       { name: "Chaco Milkshake", price: 60, image: chacomilkshake, type: "veg" },
//       { name: "Vanilla Milkshake", price: 35, image: venilamilkshake, type: "veg" },
//       { name: "Strawberry Milkshake", price: 118, image: strawberrymilk, type: "veg" },
//       { name: "Orange Juice", price: 17, image: orangejuice, type: "veg" },
//       { name: "Blue Lagoon", price: 17, image: bluelagoon, type: "veg" },
//       { name: "Mint Lemonade", price: 17, image: mintlemon, type: "veg" },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: #eb3d00;
//           border-radius: 16px;
//           text-align: center;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 196px;
//           object-fit: cover;
//           border-radius: 15px;
//           background: #f7f7f7;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1200px) {
//           .products {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 992px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             display: flex;
//             flex-direction: column;
//             gap: 16px;
//           }

//           .product-card {
//             width: 100%;
//           }
//         }

//         @media (max-width: 480px) {
//           .product-card img {
//             height: 150px;
//           }

//           .product-card h4 {
//             font-size: 16px;
//           }

//           .product-card p {
//             font-size: 14px;
//           }

//           .product-card button {
//             width: 100px;
//             font-size: 12px;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none category-dropdown mb-3">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center">
//               {[
//                 { label: "All", key: "all" },
//                 { label: "Veg", key: "veg" },
//                 { label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1rem",
//                       padding: "0.5rem 1rem",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ textAlign: "center" }}>No products found for this category/filter.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;

// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images (keep your imports same here)
// import Redsnapper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.12 PM (1).jpeg";
// import Barracuda from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.12 PM.jpeg";
// import Kingfish from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.13 PM.jpeg";
// import Grouper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.14 PM (1).jpeg";
// import Spotedgrouper  from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.15 PM.jpeg";
// import Roundgrouper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.16 PM (1).jpeg";
// import Indianscad from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.17 PM (2).jpeg";
// import Ribbonfish from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.18 PM (1).jpeg";
// import Metalu from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.18 PM.jpeg";
// import Kukkasavidayalu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.00 PM.jpeg";
// import Anchovy from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.05 PM.jpeg";
// import Croaker from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.15 PM.jpeg";
// import Salmon from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.24 PM.jpeg";
// import Catla from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.19 PM (1).jpeg";
// import Rohu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.38 PM.jpeg";
// import Tuna from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.40 PM.jpeg";
// import Shark from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.55 PM.jpeg";
// import Localreeffish from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.59 PM.jpeg";
// import Pandugoppa from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM.jpeg";
// import Talakayacheppa from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM (1).jpeg";
// import Sanduva from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.30 PM.jpeg";
// import Shrimp from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.30 PM (1).jpeg";
// import Tigerprawns from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM (2).jpeg";
// import Lobstar from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.31 PM.jpeg";
// import Whitevennamei from "../Images//Grocries/Whitevannameiprawns.webp";
// import Crab from "../Images/Grocries/Crab1.jpeg";
// import Bluecrab from "../Images/Grocries/Bluecrab.webp";
// import Redcrab from "../Images/Grocries/Redcrab.jpg";
// import Threestar from "../Images/Grocries/Threestarcrab.jpg";
// import All from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.54.38 PM.jpeg"

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: All },
//     { name: "Fish", image: Spotedgrouper },
//     { name: "Prawns",image: Tigerprawns},
//     { name: "Crabs", image: Bluecrab },
//     //{ name: "Soft Drinks", image: drinksfilter },
//   ];

//   const allProducts = {
//     "Fish": [
//       { name: "Red Snapper",price:70  ,image: Redsnapper, type: "nonveg" },
//       { name: "Barracuda", price:80, image: Barracuda, type: "nonveg" },
//       { name: "King Fish / Seer Fish", price:90, image: Kingfish, type: "nonveg" },
//       { name: "Grouper / Reef Cod",price:50,image: Grouper, type: "nonveg" },
//       { name: "Spotted Grouper",price:50,  image: Spotedgrouper, type: "veg" },
//       { name: "Round Grouper", price:60, image: Roundgrouper, type: "nonveg" },
//       { name: "Indian Scad / Aila Fish",price:65,image: Indianscad, type: "veg" },
//       { name: "Ribbon Fish",price:55, image: Ribbonfish, type: "veg" },
//       { name: "Metalu", price:40, image: Metalu, type: "veg" },
//       { name: "KukkaSavidayalu",price:60,  image: Kukkasavidayalu, type: "veg" },
//       { name: "Anchovy", price:85,  image: Anchovy, type: "nonveg" },
//       { name: "Croaker", price:55 ,image: Croaker, type: "nonveg" },
//       { name: "Salmon", price:60, image: Salmon, type: "veg" },
//       { name: "Croaker / Jew Fish",price:65, image: Croaker, type: "veg" },
//       { name: "Salmon", price:105, image: Salmon, type: "veg" },
//       { name: "Catla",price:100,  image: Catla, type: "veg" },
//       { name: "Rohu", price:95, image: Rohu, type: "veg" },
//       { name: "Tuna",price:90, image: Tuna, type: "veg" },
//       { name: "Shark",price:85, image: Shark, type: "veg" },
//       { name: "Local Reef Fish",price:95,  image: Localreeffish, type: "veg" },
//       { name: "Pandugoppa",price:98,  image: Pandugoppa, type: "veg" },
//       { name: "Talakaya Cheppa",price:98,  image: Talakayacheppa, type: "veg" },
//       { name: "Sanduva",price:98,  image: Sanduva, type: "veg" },

//     ],
//     Prawns: [
//       { name: "Shrimp / Prawns",price:50,  image: Shrimp, type: "veg" },
//       { name: "Tiger Prawns", price:60, image: Tigerprawns, type: "nonveg" },
//       { name: "Lobster Tiger Prawn",price:65,image: Lobstar, type: "veg" },
//       { name: "White Vannamei Prawns",price:55, image: Whitevennamei, type: "veg" },

//     ],
//     Crabs: [
//       { name: "Crab", price:85,  image: Crab, type: "nonveg" },
//       { name: "Blue Crab", price:55 ,image: Bluecrab, type: "nonveg" },
//       { name: "Red Crab", price:60, image: Redcrab, type: "veg" },
//       { name: "Three Star Crab",price:65, image: Threestar, type: "veg" },
//     ],
//     Drinks: [
//      /* { name: "Tuna Fish", price:105, image: cocacola, type: "veg" },
//       { name: "Pandu Goppa",price:100,  image: chacomilkshake, type: "veg" },
//       { name: "Lobster Tiger Prawns", price:95, image: venilamilkshake, type: "veg" },
//       { name: "Sanduva",price:90, image: strawberrymilk, type: "veg" },
//       { name: "Talakaya",price:85, image: orangejuice, type: "veg" },
//       { name: "Local Reef Fish",price:95,  image: bluelagoon, type: "veg" },
//       { name: "Catla",price:98,  image: mintlemon, type: "veg" },*/
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background:linear-gradient(45deg, #16c4c4, #ff6b35),
//           border-radius: 16px;
//           text-align: center;
//            border: none;
//           padding: 10px;
//           transition: transform 0.3s ease;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 200px;
//            border: none;
//           object-fit: cover;
//           border-radius: 15px;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//            border: none;
//           color: white;
//         }

//         .product-card p {
//           font-weight: bold;
//           font-size: 18px;
//            border: none;
//           color: white;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           font-weight: bold;
//           font-size: 14px;
//           width: 120px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1450px) {
//           .products {
//             grid-template-columns: repeat(4, 1fr);
//           }
//         }

//         @media (max-width: 1450px) {
//           .products {
//             grid-template-columns: repeat(3, 0.3fr);
//           }
//         }

//         @media (max-width: 1024px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             display: flex;
//             flex-direction: column;
//             gap: 16px;
//           }

//           .product-card {
//             width: 100%;
//           }
//         }

//         @media (max-width: 480px) {
//           .product-card img {
//             height: 150px;
//           }

//           .product-card h4 {
//             font-size: 16px;
//           }

//           .product-card p {
//             font-size: 14px;
//           }

//           .product-card button {
//             width: 100px;
//             font-size: 12px;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${selectedCategory === cat.name ? "active" : ""}`}
//                   onClick={() => handleCategorySelect(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="d-block d-lg-none category-dropdown mb-3">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => handleCategorySelect(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="d-flex gap-2 mb-3 justify-content-center">
//               {[
//               //{ label: "All", key: "all" },
//               //{ label: "Veg", key: "veg" },
//               //{ label: "Non-Veg", key: "nonveg" },
//               ].map(({ label, key }) => {
//                 const isActive = filterType === key;
//                 return (
//                   <button
//                     key={key}
//                     onClick={() => setFilterType(key)}
//                     style={{
//                       fontSize: "1rem",
//                       padding: "0.5rem 1rem",
//                       borderRadius: "8px",
//                       border: "2px solid #eb3d00",
//                       backgroundColor: isActive ? "#eb3d00" : "transparent",
//                       color: isActive ? "#ffffff" : "#eb3d00",
//                       cursor: "pointer",
//                     }}
//                   >
//                     {label}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{ textAlign: "center" }}>No products found for this category/filter.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images (keep your imports same here)
// import Redsnapper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.12 PM (1).jpeg";
// import Barracuda from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.12 PM.jpeg";
// import Kingfish from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.13 PM.jpeg";
// import Grouper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.14 PM (1).jpeg";
// import Spotedgrouper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.15 PM.jpeg";
// import Roundgrouper from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.16 PM (1).jpeg";
// import Indianscad from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.17 PM (2).jpeg";
// import Ribbonfish from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.18 PM (1).jpeg";
// import Metalu from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.18 PM.jpeg";
// import Kukkasavidayalu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.00 PM.jpeg";
// import Anchovy from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.05 PM.jpeg";
// import Croaker from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.15 PM.jpeg";
// import Salmon from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.24 PM.jpeg";
// import Catla from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.19 PM (1).jpeg";
// import Rohu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.38 PM.jpeg";
// import Tuna from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.40 PM.jpeg";
// import Shark from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.55 PM.jpeg";
// import Localreeffish from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.59.59 PM.jpeg";
// import Pandugoppa from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM.jpeg";
// import Talakayacheppa from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM (1).jpeg";
// import Sanduva from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.30 PM.jpeg";
// import Shrimp from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.30 PM (1).jpeg";
// import Tigerprawns from "../Images/Grocries/WhatsApp Image 2025-11-12 at 5.10.25 PM (2).jpeg";
// import Lobstar from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.31 PM.jpeg";
// import Whitevennamei from "../Images//Grocries/Whitevannameiprawns.webp";
// import Crab from "../Images/Grocries/Crab1.jpeg";
// import Bluecrab from "../Images/Grocries/Bluecrab.webp";
// import Redcrab from "../Images/Grocries/Redcrab.jpg";
// import Threestar from "../Images/Grocries/Threestarcrab.jpg";
// import All from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.54.38 PM.jpeg";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: All },
//     { name: "Fish", image: Spotedgrouper },
//     { name: "Prawns", image: Tigerprawns },
//     { name: "Crabs", image: Bluecrab },
//   ];

//   const allProducts = {
//     Fish: [
//       { name: "Red Snapper", price: 70, image: Redsnapper },
//       { name: "Barracuda", price: 80, image: Barracuda },
//       { name: "King Fish / Seer Fish", price: 90, image: Kingfish },
//       { name: "Grouper / Reef Cod", price: 50, image: Grouper },
//       { name: "Spotted Grouper", price: 50, image: Spotedgrouper },
//       { name: "Round Grouper", price: 60, image: Roundgrouper },
//       { name: "Indian Scad / Aila Fish", price: 65, image: Indianscad },
//       { name: "Ribbon Fish", price: 55, image: Ribbonfish },
//       { name: "Metalu", price: 40, image: Metalu },
//       { name: "KukkaSavidayalu", price: 60, image: Kukkasavidayalu },
//       { name: "Anchovy", price: 85, image: Anchovy },
//       { name: "Croaker", price: 55, image: Croaker },
//       { name: "Salmon", price: 60, image: Salmon },
//       { name: "Catla", price: 100, image: Catla },
//       { name: "Rohu", price: 95, image: Rohu },
//       { name: "Tuna", price: 90, image: Tuna },
//       { name: "Shark", price: 85, image: Shark },
//       { name: "Local Reef Fish", price: 95, image: Localreeffish },
//       { name: "Pandugoppa", price: 98, image: Pandugoppa },
//       { name: "Talakaya Cheppa", price: 98, image: Talakayacheppa },
//       { name: "Sanduva", price: 98, image: Sanduva },
//     ],

//     Prawns: [
//       { name: "Shrimp / Prawns", price: 50, image: Shrimp },
//       { name: "Tiger Prawns", price: 60, image: Tigerprawns },
//       { name: "Lobster Tiger Prawn", price: 65, image: Lobstar },
//       { name: "White Vannamei Prawns", price: 55, image: Whitevennamei },
//     ],

//     Crabs: [
//       { name: "Crab", price: 85, image: Crab },
//       { name: "Blue Crab", price: 55, image: Bluecrab },
//       { name: "Red Crab", price: 60, image: Redcrab },
//       { name: "Three Star Crab", price: 65, image: Threestar },
//     ],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const navigate = useNavigate();

//   // Filter Logic
//   let productsToShow =
//     selectedCategory === "All"
//       ? Object.values(allProducts).flat()
//       : allProducts[selectedCategory] ?? [];

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//         }

//         .product-card {
//           background: linear-gradient(45deg, #16c4c4, #1a7e7eff);
//           border-radius: 16px;
//           padding: 10px;
//           text-align: center;
//           transition: transform 0.3s ease;
//           border: none !important;
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//         }

//         .product-card img {
//           width: 100%;
//           height: 200px;
//           object-fit: cover;
//           border-radius: 15px;
//           border: none !important;   /* ✔ border fully removed */
//           outline: none !important;
//         }

//         .product-card h4 {
//           margin: 8px 0 4px;
//           font-size: 20px;
//           color: white;
//         }

//         .product-card p {
//           font-size: 18px;
//           color: white;
//           font-weight: bold;
//           margin: 0;
//         }

//         .product-card button {
//           background: white;
//           color: black;
//           border: none;
//           padding: 10px 0;
//           border-radius: 30px;
//           cursor: pointer;
//           width: 120px;
//           font-size: 14px;
//           margin-top: 8px;
//         }

//         @media (max-width: 1024px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             grid-template-columns: repeat(1, 1fr);
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "108px" }}>
//         <div className="row">
//           {/* Sidebar */}
//           <div className="col-lg-2 col-md-3 col-sm-12">
//             <div className="sidebar d-none d-lg-block">
//               {categories.map((cat) => (
//                 <div
//                   key={cat.name}
//                   className={`category ${
//                     selectedCategory === cat.name ? "active" : ""
//                   }`}
//                   onClick={() => setSelectedCategory(cat.name)}
//                 >
//                   <img src={cat.image} alt={cat.name} />
//                   <div className="category-name">{cat.name}</div>
//                 </div>
//               ))}
//             </div>

//             {/* Dropdown for Mobile */}
//             <div className="d-block d-lg-none mb-3">
//               <select
//                 className="form-select"
//                 value={selectedCategory}
//                 onChange={(e) => setSelectedCategory(e.target.value)}
//               >
//                 {categories.map((cat) => (
//                   <option key={cat.name} value={cat.name}>
//                     {cat.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Products */}
//           <div className="col-lg-10 col-md-9 col-sm-12">
//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={index}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   <button onClick={handleAddToCart}>Add to Cart</button>
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p>No products available.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // Images - Make sure all these imports are correct
// import Anchovy from "../Images/Grocries/anchovy .jpg";
// import Redsnapper from "../Images/Grocries/k4.jpg";
// import Redsnappers from "../Images/Grocries/k27.jpg";
// import Barracuda from "../Images/Grocries/apollo.jpg";
// import Kingfish from "../Images/Grocries/k13.jpg";
// import Grouper from "../Images/Grocries/k3.jpg";
// import Spotedgrouper from "../Images/Grocries/k2.jpg"; // Added this import
// import Roundgrouper from "../Images/Grocries/k23.jpg";
// import Indianscad from "../Images/Grocries/k9.jpg";
// import Ribbonfish from "../Images/Grocries/k10.jpg";
// import Metalu from "../Images/Grocries/k5.jpg";
// import Kukkasavidayalu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.00 PM.jpeg";
// import Croaker from "../Images/Grocries/k33.jpg";
// import Salmon from "../Images/Grocries/k28.jpg";
// import Catla from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.19 PM (1).jpeg"; // Added this import
// import Rohu from "../Images/Grocries/k29.jpg";
// import Tuna from "../Images/Grocries/k30.jpg";
// import Shark from "../Images/Grocries/k17.jpg";
// import Localreeffish from "../Images/Grocries/k1.jpg";
// import Pandugoppa from "../Images/Grocries/k34.jpg";
// import Talakayacheppa from "../Images/Grocries/k8.jpg";
// import Sanduva from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.30 PM.jpeg";
// import Shrimp from "../Images/Grocries/pr1.jpg"; // Added this import
// import Tigerprawns from "../Images/Grocries/pr4.jpg"; // Added this import
// import Tigerprawns1 from "../Images/Grocries/pr5.jpg";
// import Lobstar from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.02.31 PM.jpeg";
// import Whitevennamei from "../Images/Grocries/pr2.jpg";
// import Crab from "../Images/Grocries/cr2.jpg"; // Added this import
// import Bluecrab from "../Images/Grocries/cr1.jpg"; // Added this import
// import Redcrab from "../Images/Grocries/cr3.jpg";
// import MudCrab from "../Images/Grocries/cr4.jpg";
// import Mud1crab from "../Images/Grocries/cr4.jpg";
// import Mud2crab from "../Images/Grocries/cr4.jpg";
// import GreenCrab from "../Images/Grocries/cr4.jpg";
// import GreyMullet from "../Images/Grocries/l1.jpg";
// import SilverBiddy from "../Images/Grocries/k6.jpg";
// import Gulivindalu from "../Images/Grocries/k11.jpg";
// import Threadfin from "../Images/Grocries/k12.jpg";
// import Silver from "../Images/Grocries/k14.jpg";
// import Mullet from "../Images/Grocries/k15.jpg";
// import Flathead from "../Images/Grocries/k16.jpg";
// import Tiger1 from "../Images/Grocries/pr3.jpg";
// import Katla from "../Images/Grocries/k20.jpg";
// import Seer from "../Images/Grocries/k31.jpg";
// import Pomfret from "../Images/Grocries/k24.jpg";
// import Black from "../Images/Grocries/k25.jpg";
// import Chinese from "../Images/Grocries/k32.jpg";
// import Threestar from "../Images/Grocries/Threestarcrab.jpg";
// import All from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.54.38 PM.jpeg";

// const GroceriesMenu = () => {
//   const categories = [
//     { name: "All", image: All },
//     { name: "Marine Fish", image: Spotedgrouper },
//     { name: "Marine Prawns", image: Tigerprawns },
//     { name: "Marine Crabs", image: Bluecrab },
//     { name: "Fresh Water Fish", image: Catla },
//     { name: "Fresh Water Prawns", image: Shrimp },
//     { name: "Fresh Water Crabs", image: Crab },
//   ];

//   const allProducts = {
//     "Marine Fish": [
//       { name: "Anchovy", price: "229 – 349", image: Anchovy, type: "nonveg" },
//       { name: "Apollo Fish / Mahi Mahi", price: "339 – 339", image: Barracuda, type: "nonveg" },
//       { name: "Pandugappa / Sea Boss / Betki / Sea Base", price: "539 – 699", image: Pandugoppa, type: "nonveg" },
//       { name: "Black Pomfret", price: "399 – 749", image: Black, type: "nonveg" },
//       { name: "Bombay Duck", price: "219 – 219", image: Spotedgrouper, type: "veg" },
//       { name: "Chinese Pomfret", price: "850 – 1589", image: Chinese, type: "nonveg" },
//       { name: "Croaker / Puli Panna", price: "329 – 379", image: Croaker, type: "veg" },
//       { name: "Grouper / Moori / Chukkala Bonthu", price: "499 – 499", image: Grouper, type: "veg" },
//       { name: "Grunter / White Snapper", price: "449 – 499", image: Redsnapper, type: "veg" },
//       { name: "Indian Salmon", price: "479 – 959", image: Salmon, type: "veg" },
//       { name: "Halibut / Athalava", price: "419 – 419", image: Metalu, type: "nonveg" },
//       { name: "Indian Flathead", price: "279", image: Flathead, type: "nonveg" },
//       { name: "Kanagarthalu / Mackerel / Bangda", price: "289 – 289", image: Indianscad, type: "veg" },
//       { name: "Malabar Trevally / Para", price: "389 – 479", image: Localreeffish, type: "veg" },
//       { name: "Pink Perch / Gulivindalu", price: "349 – 349", image:  Gulivindalu, type: "veg" },
//       { name: "Red Snapper", price: "459 – 459", image: Redsnappers, type: "veg" },
//       { name: "Sailfish", price: "389 – 389", image: Talakayacheppa, type: "veg" },
//       { name: "Shark", price: "399 – 499", image: Shark, type: "veg" },
//       { name: "Silver Belly", price: "429 – 429", image: Silver, type: "veg" },
//       { name: "Silver Biddy/horse Mackerel", price: "239 – 239", image: SilverBiddy, type: "veg" },
//       { name: "King Fish / Konam Fish", price: "669 – 979", image: Seer, type: "veg" },
//       { name: "Threadfin Bream", price: "259 – 259", image: Threadfin, type: "veg" },
//       { name: "Tuna (Boneless / Bone)", price: "339 – 479", image: Tuna, type: "veg" },
//       { name: "Vanjaram (Seer)", price: "669 – 859", image: Kingfish, type: "veg" },
//       { name: "White Pomfret", price: "929 – 1599", image: Pomfret, type: "veg" }
//     ],
//     "Marine Prawns": [
//       { name: "Lobsters (6–7 pcs)", price: 669, image: Shrimp, type: "veg" },
//       { name: "Lobsters (2–3 pcs)", price: 1139, image: Tigerprawns, type: "nonveg" },
//       { name: "Sea Prawns", price: 379, image: Lobstar, type: "veg" },
//       { name: "Sea Tiger Prawns (25–30 count)", price: 599, image: Tiger1, type: "veg" },
//       { name: "Sea Tiger Prawns (18–25 count)", price: 699, image: Tigerprawns, type: "nonveg" },
//       { name: "Sea Tiger Prawns (13–15 count)", price: 979, image: Lobstar, type: "veg" },
//       { name: "White Prawns (20–25 count)", price: 599, image: Whitevennamei, type: "veg" }
//     ],
//     "Marine Crabs": [
//       { name: "Blue Crabs", price: 579, image: Crab, type: "nonveg" },
//       { name: "Red Crabs", price: 379, image: Bluecrab, type: "nonveg" },
//       { name: "Three Star Crabs", price: 299, image: Redcrab, type: "veg" }
//     ],
//     "Fresh Water Fish": [
//       { name: "Basa", price: "309 – 339", image: Rohu, type: "veg" },
//       { name: "Dondlu", price: "469 – 499", image: Catla, type: "veg" },
//       { name: "Freshwater Pomfret", price: "239 – 269", image: Salmon, type: "veg" },
//       { name: "Grey Mullet", price: "339", image: GreyMullet, type: "veg" },
//       { name: "Hilsa / Ilish", price: "499", image: Shark, type: "veg" },
//       { name: "Jella / Tengra", price: "269", image: Localreeffish, type: "veg" },
//       { name: "Katla", price: "339 – 459", image: Katla, type: "veg" },
//       { name: "Murrel / River Sole", price: "1119 – 1599", image: Talakayacheppa, type: "veg" },
//       { name: "Pungus", price: "209", image: Sanduva, type: "veg" },
//       { name: "Rohu", price: "299 – 379", image: Rohu, type: "veg" },
//       { name: "White Mullet / Milk Fish ", price: "289 – 359", image: Mullet, type: "veg" }
//     ],
//     "Fresh Water Prawns": [
//       { name: "Vannamei (120–130 count)", price: 339, image: Tigerprawns1, type: "veg" },
//       { name: "Vannamei (100 count)", price: 399, image: Tigerprawns, type: "nonveg" },
//       { name: "Vannamei (80–90 count)", price: 419, image: Lobstar, type: "veg" },
//       { name: "Vannamei (70–60 count)", price: 449, image: Whitevennamei, type: "veg" }
//     ],
//     "Fresh Water Crabs": [
//       { name: "Mud Crab (Mix – per kg)", price: 469, image: MudCrab, type: "nonveg" },
//       { name: "Mud Crab (Big – 4–6 pcs)", price: 789, image: Mud1crab, type: "nonveg" },
//       { name: "Mud Crab (Big – 2–4 pcs)", price: 1329, image: Mud2crab, type: "veg" },
//       { name: "Green Crab (1kg)", price: 2429, image: GreenCrab, type: "veg" }
//     ],
//     Drinks: [],
//   };

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [filterType, setFilterType] = useState("all");
//   const [showMobileCategories, setShowMobileCategories] = useState(false);
//   const navigate = useNavigate();

//   const handleCategorySelect = (category) => {
//     setSelectedCategory(category);
//     setFilterType("all");
//   };

//   const toggleMobileCategories = () => {
//     setShowMobileCategories(!showMobileCategories);
//   };

  

//   // Define productsToShow here
//   let productsToShow = [];
//   if (selectedCategory === "All") {
//     productsToShow = Object.values(allProducts).flat();
//   } else {
//     const categoryKey = Object.keys(allProducts).find(
//       (key) => key.toLowerCase() === selectedCategory.toLowerCase()
//     );
//     productsToShow = categoryKey ? allProducts[categoryKey] : [];
//   }

//   if (filterType !== "all") {
//     productsToShow = productsToShow.filter(
//       (p) => p.type.toLowerCase() === filterType.toLowerCase()
//     );
//   }

//   const handleAddToCart = () => {
//     window.open("https://maamaas.com", "_blank");
//   };

//   return (
//     <div className="groceries-menu">
//       <style>{`
//         .groceries-menu {
//           background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
//           min-height: 100vh;
//         }
        
//         .products {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 20px;
//           padding: 20px;
//           height: auto;
//         }

//         .product-card {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(10px);
//           border-radius: 16px;
//           text-align: center;
//           padding: 15px;
//           transition: all 0.3s ease;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//         }

//         .product-card:hover {
//           transform: translateY(-5px);
//           background: rgba(255, 255, 255, 0.15);
//           box-shadow: 0 10px 25px rgba(0,0,0,0.2);
//         }

//         .product-card img {
//           width: 100%;
//           height: 200px;
//           object-fit: cover;
//           border-radius: 12px;
//         }

//         .product-card h4 {
//           margin: 12px 0 6px;
//           font-size: 18px;
//           color: white;
//           font-weight: 600;
//         }

//         .product-card p {
//           font-weight: bold;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           font-size: 16px;
//           color: #e0f7fa;
//           background: #014859;
//           width: 103px;
//           height: 32px;
//           margin: 0 auto;
//           border-radius: 6px;
//         }

//         .product-card button {
//           background: linear-gradient(135deg, #16c4c4, #0d8e8e);
//           color: white;
//           border: none;
//           padding: 10px 20px;
//           border-radius: 25px;
//           cursor: pointer;
//           font-weight: 600;
//           font-size: 14px;
//           margin-top: 10px;
//           transition: all 0.3s ease;
//           box-shadow: 0 5px 15px rgba(22,196,196,0.3);
//         }

//         .product-card button:hover {
//           transform: scale(1.05);
//           box-shadow: 0 8px 20px rgba(22,196,196,0.5);
//         }

//         /* Desktop Sidebar Styles */
//         .sidebar {
//           background: rgba(27, 119, 139, 0.9);
//           backdrop-filter: blur(10px);
//           border-radius: 10px;
//           padding: 20px;
//           margin-top: 20px;
//         }

//         .category {
//           display: flex;
//           align-items: center;
//           gap: 15px;
//           margin-bottom: 15px;
//           padding: 12px 15px;
//           background: rgba(255,255,255,0.1);
//           backdrop-filter: blur(10px);
//           border-radius: 12px;
//           border: 1px solid rgba(255,255,255,0.2);
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }

//         .category:hover {
//           transform: translateX(10px);
//           background: rgba(255,255,255,0.15);
//           border-color: rgba(255,255,255,0.3);
//         }

//         .category.active {
//           background: rgba(22,196,196,0.3);
//           border-color: rgba(255,255,255,0.4);
//           transform: translateX(10px);
//         }

//         .category img {
//           width: 40px;
//           height: 40px;
//           border-radius: 8px;
//           object-fit: cover;
//         }

//         .category-name {
//           color: #ffffff;
//           font-weight: 500;
//           font-size: 1rem;
//         }

//         /* Marine Section Styles */
//         .marine-section {
//           margin: 25px 0 15px 0;
//         }

//         .freshwater-section {
//           margin: 25px 0 15px 0;
//         }

//         .section-heading {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           padding: 10px 15px;
//           font-weight: 700;
//           font-size: 1.1rem;
//           border-bottom: 2px solid;
//           margin-bottom: 15px;
//         }

//         .marine-heading {
//           color: #16c4c4;
//           border-bottom-color: rgba(22, 196, 196, 0.3);
//         }

//         .freshwater-heading {
//           color: #4CAF50;
//           border-bottom-color: rgba(76, 175, 80, 0.3);
//         }

//         .heading-icon {
//           font-size: 1.3rem;
//         }

//         .marine-options, .freshwater-options {
//           display: flex;
//           flex-direction: column;
//           margin-left: 20px;
//           gap: 10px;
//         }

//         .marine-option, .freshwater-option {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           padding: 0px 20px;
//           width: 150px;
//           background: rgba(255,255,255,0.08);
//           border-radius: 10px;
//           border: 0.5px solid rgba(255,255,255,0.15);
//           color: white;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .marine-option:hover {
//           background: rgba(22,196,196,0.2);
//           transform: translateX(5px);
//         }

//         .freshwater-option:hover {
//           background: rgba(76,175,80,0.2);
//           transform: translateX(5px);
//         }

//         .marine-option.active {
//           background: rgba(22,196,196,0.3);
//           border-color: rgba(255,255,255,0.3);
//         }

//         .freshwater-option.active {
//           background: rgba(76,175,80,0.3);
//           border-color: rgba(255,255,255,0.3);
//         }

//         .option-icon {
//           font-size: 1.2rem;
//         }

//         .option-name {
//           font-weight: 500;
//           font-size: 0.95rem;
//         }

//         /* Mobile Sidebar Toggle Styles */
//         .mobile-sidebar-toggle {
//           background: rgba(27, 119, 139, 0.9);
//           backdrop-filter: blur(10px);
//          position:fixed;
//          z-index:10;
//          width:100%;
//          margin-left:-12px;
//           padding: 15px;
          
//         }

//         .mobile-toggle-header {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           cursor: pointer;
//           padding: 10px;
//         }

//         .mobile-toggle-title {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .mobile-toggle-title img {
//           width: 35px;
//           height: 35px;
//           border-radius: 6px;
//           object-fit: cover;
//         }

//         .mobile-toggle-name {
//           color: #ffffff;
//           font-weight: 500;
//           font-size: 1rem;
//         }

//         .mobile-toggle-arrow {
//           color: #ffffff;
//           font-size: 1.2rem;
//           transition: transform 0.3s ease;
//         }

//         .mobile-toggle-arrow.open {
//           transform: rotate(180deg);
//         }

//         .mobile-categories-content {
//           max-height: 0;
//           overflow: hidden;
//           transition: max-height 0.3s ease;
//         }

//         .mobile-categories-content.expanded {
//           max-height: 500px;
//         }

//         /* Mobile category styles */
//         .mobile-category {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-bottom: 12px;
//           padding: 10px 12px;
//           background: rgba(255,255,255,0.1);
//           backdrop-filter: blur(10px);
//           border-radius: 10px;
//           border: 1px solid rgba(255,255,255,0.2);
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }

//         .mobile-category:hover {
//           background: rgba(255,255,255,0.15);
//         }

//         .mobile-category.active {
//           background: rgba(22,196,196,0.3);
//           border-color: rgba(255,255,255,0.4);
//         }

//         .mobile-category img {
//           width: 35px;
//           height: 35px;
//           border-radius: 6px;
//           object-fit: cover;
//         }

//         .mobile-category-name {
//           color: #ffffff;
//           font-weight: 500;
//           font-size: 0.9rem;
//         }

//         .mobile-section-heading {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           padding: 8px 12px;
//           font-weight: 700;
//           font-size: 1rem;
//           border-bottom: 2px solid;
//           margin-bottom: 12px;
//         }

//         .mobile-marine-heading {
//           color: #16c4c4;
//           border-bottom-color: rgba(22, 196, 196, 0.3);
//         }

//         .mobile-freshwater-heading {
//           color: #4CAF50;
//           border-bottom-color: rgba(76, 175, 80, 0.3);
//         }

//         .mobile-heading-icon {
//           font-size: 1.1rem;
//         }

//         .mobile-marine-options, .mobile-freshwater-options {
//           display: flex;
//           flex-direction: column;
//           margin-left: 15px;
//           gap: 8px;
//         }

//         .mobile-marine-option, .mobile-freshwater-option {
//           display: flex;
//           align-items: center;
//           gap: 10px;
//           padding: 0px 15px;
//           width: 130px;
//           background: rgba(255,255,255,0.08);
//           border-radius: 8px;
//           border: 0.5px solid rgba(255,255,255,0.15);
//           color: white;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .mobile-marine-option:hover {
//           background: rgba(22,196,196,0.2);
//           transform: translateX(5px);
//         }

//         .mobile-freshwater-option:hover {
//           background: rgba(76,175,80,0.2);
//           transform: translateX(5px);
//         }

//         .mobile-marine-option.active {
//           background: rgba(22,196,196,0.3);
//           border-color: rgba(255,255,255,0.3);
//         }

//         .mobile-freshwater-option.active {
//           background: rgba(76,175,80,0.3);
//           border-color: rgba(255,255,255,0.3);
//         }

//         .mobile-option-icon {
//           font-size: 1rem;
//         }

//         .mobile-option-name {
//           font-weight: 500;
//           font-size: 0.85rem;
//         }

//         @media (max-width: 1450px) {
//           .products {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         @media (max-width: 1024px) {
//           .products {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         @media (max-width: 768px) {
//           .products {
//             display: flex;
//             flex-direction: column;
//             margin-top:76px;
//             gap: 16px;
//           }

//           .product-card {
//             width: 100%;
//           }
//         }

//         @media (max-width: 480px) {
//           .product-card img {
//             height: 150px;
//           }

//           .product-card h4 {
//             font-size: 16px;
//           }

//           .product-card p {
//             font-size: 14px;
//           }

//           .product-card button {
//             width: 100px;
//             font-size: 12px;
//           }
//         }
//       `}</style>

//       <div className="container-fluid" style={{ marginTop: "95px" }}>
//         <div className="row">
//           {/* Desktop Sidebar */}
//           <div className="col-lg-2 col-md-3 d-none d-lg-block">
//             <div className="sidebar">
//               {/* All Category */}
//               <div
//                 className={`category ${selectedCategory === "All" ? "active" : ""}`}
//                 onClick={() => handleCategorySelect("All")}
//               >
//                 <img src={All} alt="All" />
//                 <div className="category-name">All</div>
//               </div>

//               {/* Marine Section */}
//               <div className="marine-section">
//                 <div className="section-heading marine-heading">
//                   <span className="heading-icon">🌊</span>
//                   <span>Marine</span>
//                 </div>

//                 <div className="marine-options">
//                   <div
//                     className={`marine-option ${selectedCategory === "Marine Fish" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Marine Fish")}
//                   >
//                     <span className="option-icon">🐟</span>
//                     <span className="option-name">Fish</span>
//                   </div>
//                   <div
//                     className={`marine-option ${selectedCategory === "Marine Prawns" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Marine Prawns")}
//                   >
//                     <span className="option-icon">🦐</span>
//                     <span className="option-name">Prawns</span>
//                   </div>
//                   <div
//                     className={`marine-option ${selectedCategory === "Marine Crabs" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Marine Crabs")}
//                   >
//                     <span className="option-icon">🦀</span>
//                     <span className="option-name">Crabs</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Fresh Water Section */}
//               <div className="freshwater-section">
//                 <div className="section-heading freshwater-heading">
//                   <span className="heading-icon">💧</span>
//                   <span>Fresh Water</span>
//                 </div>

//                 <div className="freshwater-options">
//                   <div
//                     className={`freshwater-option ${selectedCategory === "Fresh Water Fish" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Fresh Water Fish")}
//                   >
//                     <span className="option-icon">🐟</span>
//                     <span className="option-name">Fish</span>
//                   </div>
//                   <div
//                     className={`freshwater-option ${selectedCategory === "Fresh Water Prawns" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Fresh Water Prawns")}
//                   >
//                     <span className="option-icon">🦐</span>
//                     <span className="option-name">Prawns</span>
//                   </div>
//                   <div
//                     className={`freshwater-option ${selectedCategory === "Fresh Water Crabs" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("Fresh Water Crabs")}
//                   >
//                     <span className="option-icon">🦀</span>
//                     <span className="option-name">Crabs</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Products Section */}
//           <div className="col-lg-10 col-md-9 col-12">
//             {/* Mobile Sidebar - Toggle Version */}
//             <div className="d-block d-lg-none">
//               <div className="mobile-sidebar-toggle">
//                 <div 
//                   className="mobile-toggle-header"
//                   onClick={toggleMobileCategories}
//                 >
//                   <div className="mobile-toggle-title">
//                     <img src={All} alt="All" />
//                     <div className="mobile-toggle-name">All Categories</div>
//                   </div>
//                   <div className={`mobile-toggle-arrow ${showMobileCategories ? 'open' : ''}`}>
//                     ▼
//                   </div>
//                 </div>
                
//                 <div className={`mobile-categories-content ${showMobileCategories ? 'expanded' : ''}`}>
//                   {/* All Category */}
//                   <div
//                     className={`mobile-category ${selectedCategory === "All" ? "active" : ""}`}
//                     onClick={() => handleCategorySelect("All")}
//                   >
//                     <img src={All} alt="All" />
//                     <div className="mobile-category-name">All</div>
//                   </div>

//                   {/* Marine Section */}
//                   <div className="marine-section">
//                     <div className="mobile-section-heading mobile-marine-heading">
//                       <span className="mobile-heading-icon">🌊</span>
//                       <span>Marine</span>
//                     </div>

//                     <div className="mobile-marine-options">
//                       <div
//                         className={`mobile-marine-option ${selectedCategory === "Marine Fish" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Marine Fish")}
//                       >
//                         <span className="mobile-option-icon">🐟</span>
//                         <span className="mobile-option-name">Fish</span>
//                       </div>
//                       <div
//                         className={`mobile-marine-option ${selectedCategory === "Marine Prawns" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Marine Prawns")}
//                       >
//                         <span className="mobile-option-icon">🦐</span>
//                         <span className="mobile-option-name">Prawns</span>
//                       </div>
//                       <div
//                         className={`mobile-marine-option ${selectedCategory === "Marine Crabs" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Marine Crabs")}
//                       >
//                         <span className="mobile-option-icon">🦀</span>
//                         <span className="mobile-option-name">Crabs</span>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Fresh Water Section */}
//                   <div className="freshwater-section">
//                     <div className="mobile-section-heading mobile-freshwater-heading">
//                       <span className="mobile-heading-icon">💧</span>
//                       <span>Fresh Water</span>
//                     </div>

//                     <div className="mobile-freshwater-options">
//                       <div
//                         className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Fish" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Fresh Water Fish")}
//                       >
//                         <span className="mobile-option-icon">🐟</span>
//                         <span className="mobile-option-name">Fish</span>
//                       </div>
//                       <div
//                         className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Prawns" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Fresh Water Prawns")}
//                       >
//                         <span className="mobile-option-icon">🦐</span>
//                         <span className="mobile-option-name">Prawns</span>
//                       </div>
//                       <div
//                         className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Crabs" ? "active" : ""}`}
//                         onClick={() => handleCategorySelect("Fresh Water Crabs")}
//                       >
//                         <span className="mobile-option-icon">🦀</span>
//                         <span className="mobile-option-name">Crabs</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="d-flex gap-2 mb-3 justify-content-center">
//               {/* Filter buttons can be added here if needed */}
//             </div>

//             <div className="products">
//               {productsToShow.map((prod, index) => (
//                 <div className="product-card" key={`${prod.name}-${index}`}>
//                   <img src={prod.image} alt={prod.name} />
//                   <h4>{prod.name}</h4>
//                   <p>₹{prod.price}</p>
//                   {/* <button onClick={handleAddToCart}>Add to Cart</button> */}
//                 </div>
//               ))}

//               {productsToShow.length === 0 && (
//                 <p style={{
//                   textAlign: "center",
//                   color: "#e0f7fa",
//                   gridColumn: "1 / -1",
//                   fontSize: "1.2rem"
//                 }}>
//                   No products found for this category/filter.
//                 </p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GroceriesMenu;




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Images - Make sure all these imports are correct
import Anchovy from "../Images/Grocries/anchovy .jpg";
import Redsnapper from "../Images/Grocries/k4.jpg";
import Redsnappers from "../Images/Grocries/k27.jpg";
import Barracuda from "../Images/Grocries/apollo.jpg";
import Kingfish from "../Images/Grocries/k13.jpg";
import Grouper from "../Images/Grocries/k3.jpg";
import Spotedgrouper from "../Images/Grocries/k2.jpg"; // Added this import
import Roundgrouper from "../Images/Grocries/k23.jpg";
import Indianscad from "../Images/Grocries/k9.jpg";
import Ribbonfish from "../Images/Grocries/k10.jpg";
import Metalu from "../Images/Grocries/k5.jpg";
import Kukkasavidayalu from "../Images/Grocries/WhatsApp Image 2025-11-13 at 5.00.00 PM.jpeg";
import Croaker from "../Images/Grocries/k33.jpg";
import Salmon from "../Images/Grocries/k28.jpg";
import Catla from "../Images/Grocries/k42.jpg"; // Added this import
import Rohu from "../Images/Grocries/k35.jpg";
import Rohus from "../Images/Grocries/k37.jpg";
import Tuna from "../Images/Grocries/k30.jpg";
import Shark from "../Images/Grocries/k17.jpg";
import Localreeffish from "../Images/Grocries/k1.jpg";
import Pandugoppa from "../Images/Grocries/k34.jpg";
import Talakayacheppa from "../Images/Grocries/k8.jpg";
import Sanduva from "../Images/Grocries/k36.jpg";
import Shrimp from "../Images/Grocries/pr1.jpg"; // Added this import
import Tigerprawns from "../Images/Grocries/pr4.jpg"; // Added this import
import Tigerprawns1 from "../Images/Grocries/pr5.jpg";
import Tigerprawns6 from "../Images/Grocries/pr8.jpg";
import Lobstar from "../Images/Grocries/pr9.jpg";
import Whitevennamei from "../Images/Grocries/pr2.jpg";
import Crab from "../Images/Grocries/cr2.jpg"; // Added this import
import Bluecrab from "../Images/Grocries/cr1.jpg"; // Added this import
import Redcrab from "../Images/Grocries/cr3.jpg";
import MudCrab from "../Images/Grocries/cr4.jpg";
import Mud1crab from "../Images/Grocries/cr4.jpg";
import Mud2crab from "../Images/Grocries/cr6.jpg";
import GreenCrab from "../Images/Grocries/cr5.jpg";
import GreyMullet from "../Images/Grocries/l1.jpg";
import SilverBiddy from "../Images/Grocries/k6.jpg";
import Gulivindalu from "../Images/Grocries/k11.jpg";
import Threadfin from "../Images/Grocries/k12.jpg";
import Silver from "../Images/Grocries/k14.jpg";
import Mullet from "../Images/Grocries/k15.jpg";
import Flathead from "../Images/Grocries/k16.jpg";
import Tiger1 from "../Images/Grocries/pr13.jpg";
import Tiger2 from "../Images/Grocries/pr3.jpg";
import Tiger3 from "../Images/Grocries/pr10.jpg";
import Tiger4 from "../Images/Grocries/pr14.jpg";
import Tigerprawns2 from "../Images/Grocries/pr6.jpg";
import Tigerprawns3 from "../Images/Grocries/pr7.jpg";
import Katla from "../Images/Grocries/k38.jpg";
import Seer from "../Images/Grocries/k31.jpg";
import Pomfret from "../Images/Grocries/k24.jpg";
import Black from "../Images/Grocries/k25.jpg";
import Chinese from "../Images/Grocries/k32.jpg";
import Murrel from "../Images/Grocries/k39.jpg";
import Hilsa from "../Images/Grocries/k40.jpg";
import Jella from "../Images/Grocries/k43.jpg";
import Freshwater from "../Images/Grocries/k41.jpg";
import Threestar from "../Images/Grocries/Threestarcrab.jpg";
import All from "../Images/Grocries/WhatsApp Image 2025-11-13 at 4.54.38 PM.jpeg";

const GroceriesMenu = () => {
  const categories = [
    { name: "All", image: All },
    { name: "Marine Fish", image: Spotedgrouper },
    { name: "Marine Prawns", image: Tigerprawns },
    { name: "Marine Crabs", image: Bluecrab },
    { name: "Fresh Water Fish", image: Catla },
    { name: "Fresh Water Prawns", image: Shrimp },
    { name: "Fresh Water Crabs", image: Crab },
  ];

  const allProducts = {
    "Marine Fish": [
      { name: "Anchovy", price: "229 – 349", image: Anchovy, type: "nonveg" },
      { name: "Apollo Fish / Mahi Mahi", price: "339 – 339", image: Barracuda, type: "nonveg" },
      { name: "Pandugappa / Sea Boss / Betki / Sea Base", price: "539 – 699", image: Pandugoppa, type: "nonveg" },
      { name: "Black Pomfret", price: "399 – 749", image: Black, type: "nonveg" },
      { name: "Bombay Duck", price: "219 – 219", image: Spotedgrouper, type: "veg" },
      { name: "Chinese Pomfret", price: "850 – 1589", image: Chinese, type: "nonveg" },
      { name: "Croaker / Puli Panna", price: "329 – 379", image: Croaker, type: "veg" },
      { name: "Grouper / Moori / Chukkala Bonthu", price: "499 – 499", image: Grouper, type: "veg" },
      { name: "Grunter / White Snapper", price: "449 – 499", image: Redsnapper, type: "veg" },
      { name: "Indian Salmon", price: "479 – 959", image: Salmon, type: "veg" },
      { name: "Halibut / Athalava", price: "419 – 419", image: Metalu, type: "nonveg" },
      { name: "Indian Flathead", price: "279", image: Flathead, type: "nonveg" },
      { name: "Kanagarthalu / Mackerel / Bangda", price: "289 – 289", image: Indianscad, type: "veg" },
      { name: "Malabar Trevally / Para", price: "389 – 479", image: Localreeffish, type: "veg" },
      { name: "Pink Perch / Gulivindalu", price: "349 – 349", image:  Gulivindalu, type: "veg" },
      { name: "Red Snapper", price: "459 – 459", image: Redsnappers, type: "veg" },
      { name: "Sailfish", price: "389 – 389", image: Talakayacheppa, type: "veg" },
      { name: "Shark", price: "399 – 499", image: Shark, type: "veg" },
      { name: "Silver Belly", price: "429 – 429", image: Silver, type: "veg" },
      { name: "Silver Biddy/horse Mackerel", price: "239 – 239", image: SilverBiddy, type: "veg" },
      { name: "King Fish / Konam Fish", price: "669 – 979", image: Seer, type: "veg" },
      { name: "Threadfin Bream", price: "259 – 259", image: Threadfin, type: "veg" },
      { name: "Tuna (Boneless / Bone)", price: "339 – 479", image: Tuna, type: "veg" },
      { name: "Vanjaram (Seer)", price: "669 – 859", image: Kingfish, type: "veg" },
      { name: "White Pomfret", price: "929 – 1599", image: Pomfret, type: "veg" }
    ],
    "Marine Prawns": [
      { name: "Lobsters (6–7 pcs)", price: 669, image: Shrimp, type: "veg" },
      { name: "Lobsters (2–3 pcs)", price: 1139, image: Tigerprawns6, type: "nonveg" },
      { name: "Sea Prawns", price: 379, image: Lobstar, type: "veg" },
      { name: "Sea Tiger Prawns (25–30 count)", price: 599, image: Tiger1, type: "veg" },
      { name: "Sea Tiger Prawns (18–25 count)", price: 699, image: Tiger2, type: "nonveg" },
      { name: "Sea Tiger Prawns (13–15 count)", price: 979, image: Tiger3, type: "veg" },
      { name: "White Prawns (20–25 count)", price: 599, image: Tiger4, type: "veg" }
    ],
    "Marine Crabs": [
      { name: "Blue Crabs", price: 579, image: Crab, type: "nonveg" },
      { name: "Red Crabs", price: 379, image: Bluecrab, type: "nonveg" },
      { name: "Three Star Crabs", price: 299, image: Redcrab, type: "veg" }
    ],
    "Fresh Water Fish": [
      { name: "Basa", price: "309 – 339", image: Rohu, type: "veg" },
      { name: "Dondlu", price: "469 – 499", image: Catla, type: "veg" },
      { name: "Freshwater Pomfret", price: "239 – 269", image: Freshwater, type: "veg" },
      { name: "Grey Mullet", price: "339", image: GreyMullet, type: "veg" },
      { name: "Hilsa / Ilish", price: "499", image: Hilsa, type: "veg" },
      { name: "Jella / Tengra", price: "269", image: Jella, type: "veg" },
      { name: "Katla", price: "339 – 459", image: Katla, type: "veg" },
      { name: "Murrel / River Sole", price: "1119 – 1599", image: Murrel, type: "veg" },
      { name: "Pungus", price: "209", image: Sanduva, type: "veg" },
      { name: "Rohu", price: "299 – 379", image: Rohus, type: "veg" },
      { name: "White Mullet / Milk Fish ", price: "289 – 359", image: Mullet, type: "veg" }
    ],
    "Fresh Water Prawns": [
      { name: "Vannamei (120–130 count)", price: 339, image: Tigerprawns1, type: "veg" },
      { name: "Vannamei (100 count)", price: 399, image: Tigerprawns, type: "nonveg" },
      { name: "Vannamei (80–90 count)", price: 419, image: Tigerprawns2, type: "veg" },
      { name: "Vannamei (70–60 count)", price: 449, image: Tigerprawns3, type: "veg" }
    ],
    "Fresh Water Crabs": [
      { name: "Mud Crab (Mix – per kg)", price: 469, image: MudCrab, type: "nonveg" },
      { name: "Mud Crab (Big – 4–6 pcs)", price: 789, image: Mud1crab, type: "nonveg" },
      { name: "Mud Crab (Big – 2–4 pcs)", price: 1329, image: Mud2crab, type: "veg" },
      { name: "Green Crab (1kg)", price: 2429, image: GreenCrab, type: "veg" }
    ],
    Drinks: [],
  };

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filterType, setFilterType] = useState("all");
  const [showMobileCategories, setShowMobileCategories] = useState(false);
  const navigate = useNavigate();

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setFilterType("all");
    // Auto close mobile categories when a category is selected
    setShowMobileCategories(false);
  };

  const toggleMobileCategories = () => {
    setShowMobileCategories(!showMobileCategories);
  };

  // Define productsToShow here
  let productsToShow = [];
  if (selectedCategory === "All") {
    productsToShow = Object.values(allProducts).flat();
  } else {
    const categoryKey = Object.keys(allProducts).find(
      (key) => key.toLowerCase() === selectedCategory.toLowerCase()
    );
    productsToShow = categoryKey ? allProducts[categoryKey] : [];
  }

  if (filterType !== "all") {
    productsToShow = productsToShow.filter(
      (p) => p.type.toLowerCase() === filterType.toLowerCase()
    );
  }

  const handleAddToCart = () => {
    window.open("https://maamaas.com", "_blank");
  };

  return (
    <div className="groceries-menu">
      <style>{`
        .groceries-menu {
          background: linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%);
          min-height: 100vh;
        }
        
        .products {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 20px;
          height: auto;
        }

        .product-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          text-align: center;
          padding: 15px;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .product-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }

        .product-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 12px;
        }

        .product-card h4 {
          margin: 12px 0 6px;
          font-size: 18px;
          color: white;
          font-weight: 600;
        }

        .product-card p {
          font-weight: bold;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 16px;
          color: #e0f7fa;
          background: #014859;
          width: 103px;
          height: 32px;
          margin: 0 auto;
          border-radius: 6px;
        }

        .product-card button {
          background: linear-gradient(135deg, #16c4c4, #0d8e8e);
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
          margin-top: 10px;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(22,196,196,0.3);
        }

        .product-card button:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 20px rgba(22,196,196,0.5);
        }

        /* Desktop Sidebar Styles */
        .sidebar {
          background: rgba(27, 119, 139, 0.9);
          backdrop-filter: blur(10px);
          border-radius: 10px;
          padding: 20px;
          margin-top: 20px;
        }

        .category {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 15px;
          padding: 12px 15px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.2);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .category:hover {
          transform: translateX(10px);
          background: rgba(255,255,255,0.15);
          border-color: rgba(255,255,255,0.3);
        }

        .category.active {
          background: rgba(22,196,196,0.3);
          border-color: rgba(255,255,255,0.4);
          transform: translateX(10px);
        }

        .category img {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          object-fit: cover;
        }

        .category-name {
          color: #ffffff;
          font-weight: 500;
          font-size: 1rem;
        }

        /* Marine Section Styles */
        .marine-section {
          margin: 25px 0 15px 0;
        }

        .freshwater-section {
          margin: 25px 0 15px 0;
        }

        .section-heading {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 15px;
          font-weight: 700;
          font-size: 1.1rem;
          border-bottom: 2px solid;
          margin-bottom: 15px;
        }

        .marine-heading {
          color: #16c4c4;
          border-bottom-color: rgba(22, 196, 196, 0.3);
        }

        .freshwater-heading {
          color: #4CAF50;
          border-bottom-color: rgba(76, 175, 80, 0.3);
        }

        .heading-icon {
          font-size: 1.3rem;
        }

        .marine-options, .freshwater-options {
          display: flex;
          flex-direction: column;
          margin-left: 20px;
          gap: 10px;
        }

        .marine-option, .freshwater-option {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0px 20px;
          width: 150px;
          background: rgba(255,255,255,0.08);
          border-radius: 10px;
          border: 0.5px solid rgba(255,255,255,0.15);
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .marine-option:hover {
          background: rgba(22,196,196,0.2);
          transform: translateX(5px);
        }

        .freshwater-option:hover {
          background: rgba(76,175,80,0.2);
          transform: translateX(5px);
        }

        .marine-option.active {
          background: rgba(22,196,196,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        .freshwater-option.active {
          background: rgba(76,175,80,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        .option-icon {
          font-size: 1.2rem;
        }

        .option-name {
          font-weight: 500;
          font-size: 0.95rem;
        }

        /* Mobile Sidebar Toggle Styles */
        .mobile-sidebar-toggle {
          background: rgba(27, 119, 139, 0.9);
          backdrop-filter: blur(10px);
          position: fixed;
          z-index: 10;
          width: 100%;
          margin-left: -12px;
          padding: 15px;
          top: 95px;
        }

        .mobile-toggle-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          padding: 10px;
        }

        .mobile-toggle-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .mobile-toggle-title img {
          width: 35px;
          height: 35px;
          border-radius: 6px;
          object-fit: cover;
        }

        .mobile-toggle-name {
          color: #ffffff;
          font-weight: 500;
          font-size: 1rem;
        }

        .mobile-toggle-arrow {
          color: #ffffff;
          font-size: 1.2rem;
          transition: transform 0.3s ease;
        }

        .mobile-toggle-arrow.open {
          transform: rotate(180deg);
        }

        .mobile-categories-content {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease;
        }

        .mobile-categories-content.expanded {
          max-height: 500px;
        }

        /* Mobile category styles */
        .mobile-category {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          padding: 10px 12px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.2);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .mobile-category:hover {
          background: rgba(255,255,255,0.15);
        }

        .mobile-category.active {
          background: rgba(22,196,196,0.3);
          border-color: rgba(255,255,255,0.4);
        }

        .mobile-category img {
          width: 35px;
          height: 35px;
          border-radius: 6px;
          object-fit: cover;
        }

        .mobile-category-name {
          color: #ffffff;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .mobile-section-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          font-weight: 700;
          font-size: 1rem;
          border-bottom: 2px solid;
          margin-bottom: 12px;
        }

        .mobile-marine-heading {
          color: #16c4c4;
          border-bottom-color: rgba(22, 196, 196, 0.3);
        }

        .mobile-freshwater-heading {
          color: #4CAF50;
          border-bottom-color: rgba(76, 175, 80, 0.3);
        }

        .mobile-heading-icon {
          font-size: 1.1rem;
        }

        .mobile-marine-options, .mobile-freshwater-options {
          display: flex;
          flex-direction: column;
          margin-left: 15px;
          gap: 8px;
        }

        .mobile-marine-option, .mobile-freshwater-option {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0px 15px;
          width: 130px;
          background: rgba(255,255,255,0.08);
          border-radius: 8px;
          border: 0.5px solid rgba(255,255,255,0.15);
          color: white;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .mobile-marine-option:hover {
          background: rgba(22,196,196,0.2);
          transform: translateX(5px);
        }

        .mobile-freshwater-option:hover {
          background: rgba(76,175,80,0.2);
          transform: translateX(5px);
        }

        .mobile-marine-option.active {
          background: rgba(22,196,196,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        .mobile-freshwater-option.active {
          background: rgba(76,175,80,0.3);
          border-color: rgba(255,255,255,0.3);
        }

        .mobile-option-icon {
          font-size: 1rem;
        }

        .mobile-option-name {
          font-weight: 500;
          font-size: 0.85rem;
        }

        @media (max-width: 1450px) {
          .products {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 1024px) {
          .products {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products {
            display: flex;
            flex-direction: column;
            margin-top: 76px;
            gap: 16px;
          }

          .product-card {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .product-card img {
            height: 150px;
          }

          .product-card h4 {
            font-size: 16px;
          }

          .product-card p {
            font-size: 14px;
          }

          .product-card button {
            width: 100px;
            font-size: 12px;
          }
        }
      `}</style>

      <div className="container-fluid" style={{ marginTop: "95px" }}>
        <div className="row">
          {/* Desktop Sidebar */}
          <div className="col-lg-2 col-md-3 d-none d-lg-block">
            <div className="sidebar">
              {/* All Category */}
              <div
                className={`category ${selectedCategory === "All" ? "active" : ""}`}
                onClick={() => handleCategorySelect("All")}
              >
                <img src={All} alt="All" />
                <div className="category-name">All</div>
              </div>

              {/* Marine Section */}
              <div className="marine-section">
                <div className="section-heading marine-heading">
                  <span className="heading-icon">🌊</span>
                  <span>Marine</span>
                </div>

                <div className="marine-options">
                  <div
                    className={`marine-option ${selectedCategory === "Marine Fish" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Marine Fish")}
                  >
                    <span className="option-icon">🐟</span>
                    <span className="option-name">Fish</span>
                  </div>
                  <div
                    className={`marine-option ${selectedCategory === "Marine Prawns" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Marine Prawns")}
                  >
                    <span className="option-icon">🦐</span>
                    <span className="option-name">Prawns</span>
                  </div>
                  <div
                    className={`marine-option ${selectedCategory === "Marine Crabs" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Marine Crabs")}
                  >
                    <span className="option-icon">🦀</span>
                    <span className="option-name">Crabs</span>
                  </div>
                </div>
              </div>

              {/* Fresh Water Section */}
              <div className="freshwater-section">
                <div className="section-heading freshwater-heading">
                  <span className="heading-icon">💧</span>
                  <span>Fresh Water</span>
                </div>

                <div className="freshwater-options">
                  <div
                    className={`freshwater-option ${selectedCategory === "Fresh Water Fish" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Fresh Water Fish")}
                  >
                    <span className="option-icon">🐟</span>
                    <span className="option-name">Fish</span>
                  </div>
                  <div
                    className={`freshwater-option ${selectedCategory === "Fresh Water Prawns" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Fresh Water Prawns")}
                  >
                    <span className="option-icon">🦐</span>
                    <span className="option-name">Prawns</span>
                  </div>
                  <div
                    className={`freshwater-option ${selectedCategory === "Fresh Water Crabs" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("Fresh Water Crabs")}
                  >
                    <span className="option-icon">🦀</span>
                    <span className="option-name">Crabs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="col-lg-10 col-md-9 col-12">
            {/* Mobile Sidebar - Toggle Version */}
            <div className="d-block d-lg-none">
              <div className="mobile-sidebar-toggle">
                <div 
                  className="mobile-toggle-header"
                  onClick={toggleMobileCategories}
                >
                  <div className="mobile-toggle-title">
                    <img src={All} alt="All" />
                    <div className="mobile-toggle-name">
                      {selectedCategory === "All" ? "All Categories" : selectedCategory}
                    </div>
                  </div>
                  <div className={`mobile-toggle-arrow ${showMobileCategories ? 'open' : ''}`}>
                    ▼
                  </div>
                </div>
                
                <div className={`mobile-categories-content ${showMobileCategories ? 'expanded' : ''}`}>
                  {/* All Category */}
                  <div
                    className={`mobile-category ${selectedCategory === "All" ? "active" : ""}`}
                    onClick={() => handleCategorySelect("All")}
                  >
                    <img src={All} alt="All" />
                    <div className="mobile-category-name">All</div>
                  </div>

                  {/* Marine Section */}
                  <div className="marine-section">
                    <div className="mobile-section-heading mobile-marine-heading">
                      <span className="mobile-heading-icon">🌊</span>
                      <span>Marine</span>
                    </div>

                    <div className="mobile-marine-options">
                      <div
                        className={`mobile-marine-option ${selectedCategory === "Marine Fish" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Marine Fish")}
                      >
                        <span className="mobile-option-icon">🐟</span>
                        <span className="mobile-option-name">Fish</span>
                      </div>
                      <div
                        className={`mobile-marine-option ${selectedCategory === "Marine Prawns" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Marine Prawns")}
                      >
                        <span className="mobile-option-icon">🦐</span>
                        <span className="mobile-option-name">Prawns</span>
                      </div>
                      <div
                        className={`mobile-marine-option ${selectedCategory === "Marine Crabs" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Marine Crabs")}
                      >
                        <span className="mobile-option-icon">🦀</span>
                        <span className="mobile-option-name">Crabs</span>
                      </div>
                    </div>
                  </div>

                  {/* Fresh Water Section */}
                  <div className="freshwater-section">
                    <div className="mobile-section-heading mobile-freshwater-heading">
                      <span className="mobile-heading-icon">💧</span>
                      <span>Fresh Water</span>
                    </div>

                    <div className="mobile-freshwater-options">
                      <div
                        className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Fish" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Fresh Water Fish")}
                      >
                        <span className="mobile-option-icon">🐟</span>
                        <span className="mobile-option-name">Fish</span>
                      </div>
                      <div
                        className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Prawns" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Fresh Water Prawns")}
                      >
                        <span className="mobile-option-icon">🦐</span>
                        <span className="mobile-option-name">Prawns</span>
                      </div>
                      <div
                        className={`mobile-freshwater-option ${selectedCategory === "Fresh Water Crabs" ? "active" : ""}`}
                        onClick={() => handleCategorySelect("Fresh Water Crabs")}
                      >
                        <span className="mobile-option-icon">🦀</span>
                        <span className="mobile-option-name">Crabs</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex gap-2 mb-3 justify-content-center">
              {/* Filter buttons can be added here if needed */}
            </div>

            <div className="products">
              {productsToShow.map((prod, index) => (
                <div className="product-card" key={`${prod.name}-${index}`}>
                  <img src={prod.image} alt={prod.name} />
                  <h4>{prod.name}</h4>
                  <p>₹{prod.price}</p>
                  {/* <button onClick={handleAddToCart}>Add to Cart</button> */}
                </div>
              ))}

              {productsToShow.length === 0 && (
                <p style={{
                  textAlign: "center",
                  color: "#e0f7fa",
                  gridColumn: "1 / -1",
                  fontSize: "1.2rem"
                }}>
                  No products found for this category/filter.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroceriesMenu;