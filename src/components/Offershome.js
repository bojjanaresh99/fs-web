



// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import { FaShoppingCart } from "react-icons/fa";
// import dayImg from "../Images/deal2.avif";
// import weekImg from "../Images/burgerwhy.jpg";
// import monthImg from "../Images/deal4.jpg";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const DealsSlider = () => {
//   const deals = [
//     {
//       title: "Deal of the Day",
//       subtitle: "Veggie Delight Pizza",
//       description:
//         "Enjoy our delicious Veggie Delight Pizza loaded with fresh veggies and tasty sauces for today only!",
//       image: dayImg,
//       discount: "10% off",
//       durationDays: 1,
//     },
//     {
//       title: "Deal of the Week",
//       subtitle: "Spicy Chicken Wings",
//       description:
//         "Enjoy our crispy, spicy chicken wings marinated with the best flavors for the entire week!",
//       image: weekImg,
//       discount: "20% off",
//       durationDays: 7,
//     },
//     {
//       title: "Deal of the Month",
//       subtitle: "Cheese Burger",
//       description:
//         "A cheeseburger with melted cheese slices on top of the meat patty, added near the end of the cooking time.",
//       image: monthImg,
//       discount: "30% off",
//       durationDays: 30,
//     },
//   ];

//   const calculateTimeLeft = (deadline) => {
//     const now = new Date();
//     const difference = deadline - now;

//     if (difference > 0) {
//       return {
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       };
//     } else {
//       return { days: 0, hours: 0, minutes: 0, seconds: 0 };
//     }
//   };

//   const [timeLeftArray, setTimeLeftArray] = useState(
//     deals.map((deal) => {
//       const deadline = new Date();
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return calculateTimeLeft(deadline);
//     })
//   );

//   useEffect(() => {
//     const timers = deals.map((deal, index) => {
//       const deadline = new Date();
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return setInterval(() => {
//         setTimeLeftArray((prev) => {
//           const updated = [...prev];
//           updated[index] = calculateTimeLeft(deadline);
//           return updated;
//         });
//       }, 1000);
//     });

//     return () => timers.forEach(clearInterval);
//   }, []);

//   const format = (n) => String(n).padStart(2, "0");

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     arrows: false,
//     pauseOnHover: false,
//   };

//   const container = {
//     // border: "3px solid #eb3d00",
//     borderRadius: "10px",
//     padding: "20px",
//     maxWidth: "1300px",
//     margin: "40px auto",
//     boxSizing: "border-box",
//     overflow: "hidden",
//     marginBottom:"90px",
//   };

//   const slideContent = {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     flexWrap: "wrap",
//     gap: "20px",
//   };

//   const badge = {
//     position: "absolute",
//     top: "10px",
//     left: "10px",
//     background: "#ff6600",
//     borderRadius: "50%",
//     width: "70px",
//     height: "70px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     color: "#fff",
//     fontWeight: "bold",
//     textAlign: "center",
//     fontSize: "12px",
//     padding: "6px",
//   };

//   const imageWrapper = {
//     position: "relative",
//     flex: "1 1 300px",
//     maxWidth: "500px",
//     width: "100%",
//   };

//   const image = {
//     width: "100%",
//     borderRadius: "10px",
//     objectFit: "cover",
//   };

//   const textBlock = {
//     flex: "1 1 300px",
//     minWidth: "300px",
//     maxWidth: "600px",
//     width: "100%",
//   };

//   const heading = {
//     fontSize: "24px",
//     fontWeight: "bold",
//     margin: "0 0 10px 0",
//     color: "#0b132a",
//   };

//   const orangeSpan = { color: "#eb3d00" };

//   const subtitle = {
//     fontSize: "20px",
//     fontWeight: "600",
//     margin: "10px 0",
//     color: "#0b132a",
//   };

//   const paragraph = {
//     fontSize: "16px",
//     color: "black",
//     margin: "10px 0",
//     lineHeight: "1.6",
//   };

//   const timerRow = {
//     display: "flex",
//     gap: "8px",
//     marginTop: "15px",
//     flexWrap: "wrap",
//   };

//   const timeBox = {
//     border: "2px solid #eb3d00",
//     padding: "8px 12px",
//     textAlign: "center",
//     minWidth: "50px",
//   };

//   const timeValue = {
//     color: "#eb3d00",
//     fontSize: "18px",
//     fontWeight: "bold",
//   };

//   const timeLabel = {
//     color: "#0b132a",
//     fontSize: "12px",
//     fontWeight: "500",
//     marginTop: "3px",
//   };

//   const button = {
//     background: "#eb3d00",
//     color: "#fff",
//     border: "none",
//     padding: "10px 20px",
//     borderRadius: "30px",
//     marginTop: "15px",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "6px",
//     transition: "all 0.3s",
//   };

//   const handleAddToCart = () => {
//     window.location.href = "https://maamaas.com";
//   };

//   return (
//     <div style={container}>
//       <Slider {...settings}>
//         {deals.map((deal, index) => (
//           <div key={index}>
//             <div style={slideContent}>
//               <div style={imageWrapper}>
//                 <div style={badge}>{deal.discount}</div>
//                 <img src={deal.image} alt={deal.title} style={image} />
//               </div>

//               <div style={textBlock}>
//                 <h2 style={heading}>
//                   <span style={orangeSpan}>{deal.title.split(" ")[0]}</span>{" "}
//                   {deal.title.split(" ").slice(1).join(" ")}
//                 </h2>
//                 <h3 style={subtitle}>{deal.subtitle}</h3>
//                 <p style={paragraph}>{deal.description}</p>

//                 <div style={timerRow}>
//                   <div style={timeBox}>
//                     <div style={timeValue}>{format(timeLeftArray[index].days)}</div>
//                     <div style={timeLabel}>Days</div>
//                   </div>
//                   <div style={timeBox}>
//                     <div style={timeValue}>{format(timeLeftArray[index].hours)}</div>
//                     <div style={timeLabel}>Hours</div>
//                   </div>
//                   <div style={timeBox}>
//                     <div style={timeValue}>{format(timeLeftArray[index].minutes)}</div>
//                     <div style={timeLabel}>Mins</div>
//                   </div>
//                   <div style={timeBox}>
//                     <div style={timeValue}>{format(timeLeftArray[index].seconds)}</div>
//                     <div style={timeLabel}>Secs</div>
//                   </div>
//                 </div>

//                 <button style={button} onClick={handleAddToCart}>
//                   <FaShoppingCart /> Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default DealsSlider;





// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import { FaShoppingCart } from "react-icons/fa";
// import dayImg from "../Images/deal2.avif";
// import weekImg from "../Images/dealweek.jpg";
// import monthImg from "../Images/deal4.jpg";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const DealsSlider = () => {
//   const deals = [
//     {
//       title: "Deal of the Day",
//       subtitle: "Veggie Delight Pizza",
//       description:
//         "Enjoy our delicious Veggie Delight Pizza loaded with fresh veggies and tasty sauces for today only!",
//       image: dayImg,
//       discount: "10% off",
//       durationDays: 1,
//       startDate: new Date(),
//     },
//     {
//       title: "Deal of the Week",
//       subtitle: "Spicy Chicken Wings",
//       description:
//         "Enjoy our crispy, spicy chicken wings marinated with the best flavors for the entire week!",
//       image: weekImg,
//       discount: "20% off",
//       durationDays: 7,
//       startDate: new Date(),
//     },
//     {
//       title: "Deal of the Month",
//       subtitle: "Mocktails",
//       description:
//         "A cheeseburger with melted cheese slices on top of the meat patty, added near the end of the cooking time.",
//       image: monthImg,
//       discount: "30% off",
//       durationDays: 30,
//       startDate: new Date(),
//     },
//   ];

//   const formatDate = (date) =>
//     date.toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });

//   const calculateTimeLeft = (deadline) => {
//     const now = new Date();
//     const difference = deadline - now;

//     if (difference > 0) {
//       return {
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       };
//     } else {
//       return { days: 0, hours: 0, minutes: 0, seconds: 0 };
//     }
//   };

//   const [timeLeftArray, setTimeLeftArray] = useState(
//     deals.map((deal) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return calculateTimeLeft(deadline);
//     })
//   );

//   useEffect(() => {
//     const timers = deals.map((deal, index) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return setInterval(() => {
//         setTimeLeftArray((prev) => {
//           const updated = [...prev];
//           updated[index] = calculateTimeLeft(deadline);
//           return updated;
//         });
//       }, 1000);
//     });

//     return () => timers.forEach(clearInterval);
//   }, []);

//   const format = (n) => String(n).padStart(2, "0");

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     arrows: false,
//     pauseOnHover: false,
//   };

//   const container = {
//     borderRadius: "10px",
//     padding: "20px",
//     maxWidth: "1300px",
//     margin: "40px auto",
//     boxSizing: "border-box",
//     overflow: "hidden",
//     marginBottom: "90px",
//   };

//   const slideContent = {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     flexWrap: "wrap",
//     gap: "20px",
//   };

//   const badge = {
//     position: "absolute",
//     top: "10px",
//     left: "10px",
//     background: "#ff6600",
//     borderRadius: "50%",
//     width: "70px",
//     height: "70px",
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "center",
//     color: "#fff",
//     fontWeight: "bold",
//     textAlign: "center",
//     fontSize: "12px",
//     padding: "6px",
//   };

//   const imageWrapper = {
//     position: "relative",
//     flex: "1 1 300px",
//     maxWidth: "500px",
//     width: "100%",
//   };

//   const image = {
//     width: "100%",
//     borderRadius: "10px",
//     objectFit: "cover",
//   };

//   const textBlock = {
//     flex: "1 1 300px",
//     minWidth: "300px",
//     maxWidth: "600px",
//     width: "100%",
//   };

//   const heading = {
//     fontSize: "24px",
//     fontWeight: "bold",
//     margin: "0 0 10px 0",
//     color: "#0b132a",
//   };

//   const orangeSpan = { color: "#eb3d00" };

//   const subtitle = {
//     fontSize: "20px",
//     fontWeight: "600",
//     margin: "10px 0",
//     color: "#0b132a",
//   };

//   const paragraph = {
//     fontSize: "16px",
//     color: "black",
//     margin: "10px 0",
//     lineHeight: "1.6",
//   };

//   const timerRow = {
//     display: "flex",
//     gap: "8px",
//     marginTop: "15px",
//     flexWrap: "wrap",
//   };

//   const timeBox = {
//     border: "2px solid #eb3d00",
//     padding: "8px 12px",
//     textAlign: "center",
//     minWidth: "50px",
//   };

//   const timeValue = {
//     color: "#eb3d00",
//     fontSize: "18px",
//     fontWeight: "bold",
//   };

//   const timeLabel = {
//     color: "#0b132a",
//     fontSize: "12px",
//     fontWeight: "500",
//     marginTop: "3px",
//   };

//   const button = {
//     background: "#eb3d00",
//     color: "#fff",
//     border: "none",
//     padding: "10px 20px",
//     borderRadius: "30px",
//     marginTop: "15px",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "6px",
//     transition: "all 0.3s",
//   };

//   const handleAddToCart = () => {
//     window.location.href = "https://maamaas.com";
//   };

//   return (
//     <div style={container}>
//       <Slider {...settings}>
//         {deals.map((deal, index) => {
//           const endDate = new Date(deal.startDate);
//           endDate.setDate(endDate.getDate() + deal.durationDays);
//           return (
//             <div key={index}>
//               <div style={slideContent}>
//                 <div style={imageWrapper}>
//                   <div style={badge}>{deal.discount}</div>
//                   <img src={deal.image} alt={deal.title} style={image} />
//                 </div>

//                 <div style={textBlock}>
//                   <h2 style={heading}>
//                     <span style={orangeSpan}>{deal.title.split(" ")[0]}</span>{" "}
//                     {deal.title.split(" ").slice(1).join(" ")}
//                   </h2>
//                   <h3 style={subtitle}>{deal.subtitle}</h3>
//                   <p style={paragraph}>{deal.description}</p>

//                   {/* Offer Validity */}
//                   <p style={{ ...paragraph, fontWeight: "600", color: "#eb3d00" }}>
//                     Offer Valid: {formatDate(new Date(deal.startDate))} to {formatDate(endDate)}
//                   </p>

//                   {/* Timer */}
//                   <div style={timerRow}>
//                     <div style={timeBox}>
//                       <div style={timeValue}>{format(timeLeftArray[index].days)}</div>
//                       <div style={timeLabel}>Days</div>
//                     </div>
//                     <div style={timeBox}>
//                       <div style={timeValue}>{format(timeLeftArray[index].hours)}</div>
//                       <div style={timeLabel}>Hours</div>
//                     </div>
//                     <div style={timeBox}>
//                       <div style={timeValue}>{format(timeLeftArray[index].minutes)}</div>
//                       <div style={timeLabel}>Mins</div>
//                     </div>
//                     <div style={timeBox}>
//                       <div style={timeValue}>{format(timeLeftArray[index].seconds)}</div>
//                       <div style={timeLabel}>Secs</div>
//                     </div>
//                   </div>

//                   <button style={button} onClick={handleAddToCart}>
//                     <FaShoppingCart /> Add to Cart
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </Slider>
//     </div>
//   );
// };

// export default DealsSlider;






// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import { FaShoppingCart } from "react-icons/fa";
// import dayImg from "../Images/seafood/f22.jpg";
// import weekImg from "../Images/seafood/p10.jpg";
// import monthImg from "../Images/seafood/c10.jpg";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const DealsSlider = () => {
//   const deals = [
//     {
//       title: "Deal of the Day",
//       subtitle: "Veggie Delight Pizza",
//       description:
//         "Enjoy our delicious Veggie Delight Pizza loaded with fresh veggies and tasty sauces for today only!",
//       image: dayImg,
//       discount: "10% OFF",
//       durationDays: 1,
//       startDate: new Date(),
//     },
//     {
//       title: "Deal of the Week",
//       subtitle: "Spicy Chicken Wings",
//       description:
//         "Enjoy our crispy, spicy chicken wings marinated with the best flavors for the entire week!",
//       image: weekImg,
//       discount: "20% OFF",
//       durationDays: 7,
//       startDate: new Date(),
//     },
//     {
//       title: "Deal of the Month",
//       subtitle: "Mocktails",
//       description:
//         "A cheeseburger with melted cheese slices on top of the meat patty, added near the end of the cooking time.",
//       image: monthImg,
//       discount: "30% OFF",
//       durationDays: 30,
//       startDate: new Date(),
//     },
//   ];

//   const formatDate = (date) =>
//     date.toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });

//   const calculateTimeLeft = (deadline) => {
//     const now = new Date();
//     const difference = deadline - now;

//     if (difference > 0) {
//       return {
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       };
//     } else {
//       return { days: 0, hours: 0, minutes: 0, seconds: 0 };
//     }
//   };

//   const [timeLeftArray, setTimeLeftArray] = useState(
//     deals.map((deal) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return calculateTimeLeft(deadline);
//     })
//   );

//   useEffect(() => {
//     const timers = deals.map((deal, index) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return setInterval(() => {
//         setTimeLeftArray((prev) => {
//           const updated = [...prev];
//           updated[index] = calculateTimeLeft(deadline);
//           return updated;
//         });
//       }, 1000);
//     });

//     return () => timers.forEach(clearInterval);
//   }, []);

//   const format = (n) => String(n).padStart(2, "0");

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     arrows: false,
//     pauseOnHover: false,
//   };

//   const styles = {
//     container: {
//       borderRadius: "10px",
//       padding: "40px 20px",
//       maxWidth: "1300px",
//       margin: "40px auto",
//       // backgroundColor: "#16c4c4",
//       //  background: "linear-gradient(45deg, #16c4c4, #d9b430fa)",
//         background:"linear-gradient(45deg, #16c4c4, #096262ff)",
//       color: "#fff",
//       overflow: "hidden",
//       boxShadow: "0 0 20px rgba(255,255,255,0.05)",
//     },
//     slideContent: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexWrap: "wrap",
//       gap: "30px",
//     },
//     badge: {
//       position: "absolute",
//       top: "15px",
//       left: "15px",
//       background: "gold",
//       borderRadius: "50%",
//       width: "80px",
//       height: "80px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       color: "#000",
//       fontWeight: "bold",
//       textAlign: "center",
//       fontSize: "13px",
//       boxShadow: "0 0 8px rgba(255,215,0,0.6)",
//     },
//     imageWrapper: {
//       position: "relative",
//       flex: "1 1 350px",
//       width: "100%",
//       maxWidth: "500px",
//     },
//     image: {
//       width: "100%",
//       borderRadius: "10px",
//       objectFit: "cover",
//       boxShadow: "0 0 15px rgba(255,255,255,0.1)",
//     },
//     textBlock: {
//       flex: "1 1 350px",
//       minWidth: "280px",
//       maxWidth: "600px",
//       width: "100%",
//     },
//     heading: {
//       fontSize: "26px",
//       fontWeight: "800",
//       margin: "0 0 10px 0",
//       color: "gold",
//       textTransform: "uppercase",
//       letterSpacing: "1px",
//     },
//     subtitle: {
//       fontSize: "20px",
//       fontWeight: "700",
//       margin: "10px 0",
//       color: "#fff",
//     },
//     paragraph: {
//       fontSize: "15px",
//       color: "#ddd",
//       margin: "10px 0",
//       lineHeight: "1.6",
//     },
//     timerRow: {
//       display: "flex",
//       justifyContent: "left",
//       gap: "10px",
//       marginTop: "15px",
//       flexWrap: "wrap",
//     },
//     timeBox: {
//       border: "2px solid gold",
//       padding: "6px 10px",
//       textAlign: "center",
//       minWidth: "50px",
//       borderRadius: "5px",
//     },
//     timeValue: {
//       color: "gold",
//       fontSize: "18px",
//       fontWeight: "bold",
//     },
//     timeLabel: {
//       color: "#fff",
//       fontSize: "12px",
//       fontWeight: "500",
//       marginTop: "3px",
//     },
//     button: {
//       background: "gold",
//       color: "#000",
//       border: "none",
//       padding: "12px 20px",
//       borderRadius: "30px",
//       marginTop: "20px",
//       fontSize: "15px",
//       fontWeight: "700",
//       cursor: "pointer",
//       display: "inline-flex",
//       alignItems: "center",
//       gap: "8px",
//       transition: "all 0.3s",
//     },
//   };

//   const handleAddToCart = () => {
//     window.location.href = "https://maamaas.com";
//   };

//   return (
//     <div style={styles.container}>
//       <Slider {...settings}>
//         {deals.map((deal, index) => {
//           const endDate = new Date(deal.startDate);
//           endDate.setDate(endDate.getDate() + deal.durationDays);
//           return (
//             <div key={index}>
//               <div style={styles.slideContent}>
//                 <div style={styles.imageWrapper}>
//                   <div style={styles.badge}>{deal.discount}</div>
//                   <img src={deal.image} alt={deal.title} style={styles.image} />
//                 </div>

//                 <div style={styles.textBlock}>
//                   <h2 style={styles.heading}>{deal.title}</h2>
//                   <h3 style={styles.subtitle}>{deal.subtitle}</h3>
//                   <p style={styles.paragraph}>{deal.description}</p>
//                   <p
//                     style={{
//                       ...styles.paragraph,
//                       fontWeight: "600",
//                       color: "gold",
//                     }}
//                   >
//                     Offer Valid: {formatDate(new Date(deal.startDate))} to{" "}
//                     {formatDate(endDate)}
//                   </p>

//                   <div style={styles.timerRow}>
//                     <div style={styles.timeBox}>
//                       <div style={styles.timeValue}>
//                         {format(timeLeftArray[index].days)}
//                       </div>
//                       <div style={styles.timeLabel}>Days</div>
//                     </div>
//                     <div style={styles.timeBox}>
//                       <div style={styles.timeValue}>
//                         {format(timeLeftArray[index].hours)}
//                       </div>
//                       <div style={styles.timeLabel}>Hours</div>
//                     </div>
//                     <div style={styles.timeBox}>
//                       <div style={styles.timeValue}>
//                         {format(timeLeftArray[index].minutes)}
//                       </div>
//                       <div style={styles.timeLabel}>Mins</div>
//                     </div>
//                     <div style={styles.timeBox}>
//                       <div style={styles.timeValue}>
//                         {format(timeLeftArray[index].seconds)}
//                       </div>
//                       <div style={styles.timeLabel}>Secs</div>
//                     </div>
//                   </div>

//                   <button style={styles.button} onClick={handleAddToCart}>
//                     <FaShoppingCart /> Add to Cart
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </Slider>
//     </div>
//   );
// };

// export default DealsSlider;


// import React, { useEffect, useState } from "react";
// import Slider from "react-slick";
// import { FaShoppingCart, FaClock, FaCalendarAlt } from "react-icons/fa";
// import dayImg from "../Images/seafood/f22.jpg";
// import weekImg from "../Images/seafood/p10.jpg";
// import monthImg from "../Images/seafood/c10.jpg";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const DealsSlider = () => {
//   const deals = [
//     {
//       title: "Deal of the Day",
//       subtitle: "Fresh Pomfret Special",
//       description:
//         "Enjoy our premium Pomfret fish, freshly caught and cleaned, with special discounts for today only! Perfect for grilling or traditional cooking.",
//       image: dayImg,
//       discount: "15% OFF",
//       durationDays: 1,
//       startDate: new Date(),
//       badgeColor: "#ff6b6b",
//     },
//     {
//       title: "Deal of the Week",
//       subtitle: "Jumbo Prawns Pack",
//       description:
//         "Get our finest jumbo prawns at amazing prices for the entire week! Perfect for biryani, curry, or grilled dishes with authentic coastal flavor.",
//       image: weekImg,
//       discount: "25% OFF",
//       durationDays: 7,
//       startDate: new Date(),
//       badgeColor: "#4ecdc4",
//     },
//     {
//       title: "Deal of the Month",
//       subtitle: "Premium Crab Collection",
//       description:
//         "Our exclusive crab collection featuring Blue, Red, and Three Star crabs at unbeatable prices. Fresh, cleaned, and ready to cook!",
//       image: monthImg,
//       discount: "30% OFF",
//       durationDays: 30,
//       startDate: new Date(),
//       badgeColor: "#45b7d1",
//     },
//   ];

//   const formatDate = (date) =>
//     date.toLocaleDateString("en-GB", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });

//   const calculateTimeLeft = (deadline) => {
//     const now = new Date();
//     const difference = deadline - now;

//     if (difference > 0) {
//       return {
//         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
//         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
//         minutes: Math.floor((difference / (1000 * 60)) % 60),
//         seconds: Math.floor((difference / 1000) % 60),
//       };
//     } else {
//       return { days: 0, hours: 0, minutes: 0, seconds: 0 };
//     }
//   };

//   const [timeLeftArray, setTimeLeftArray] = useState(
//     deals.map((deal) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return calculateTimeLeft(deadline);
//     })
//   );

//   useEffect(() => {
//     const timers = deals.map((deal, index) => {
//       const deadline = new Date(deal.startDate);
//       deadline.setDate(deadline.getDate() + deal.durationDays);
//       return setInterval(() => {
//         setTimeLeftArray((prev) => {
//           const updated = [...prev];
//           updated[index] = calculateTimeLeft(deadline);
//           return updated;
//         });
//       }, 1000);
//     });

//     return () => timers.forEach(clearInterval);
//   }, []);

//   const format = (n) => String(n).padStart(2, "0");

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 800,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 5000,
//     arrows: true,
//     pauseOnHover: true,
//     fade: true,
//     cssEase: 'cubic-bezier(0.4, 0, 0.2, 1)',
//     appendDots: dots => (
//       <div style={{ bottom: '20px' }}>
//         <ul style={{ margin: "0px" }}> {dots} </ul>
//       </div>
//     ),
//     customPaging: i => (
//       <div
//         style={{
//           width: "12px",
//           height: "12px",
//           borderRadius: "50%",
//           background: "rgba(255,255,255,0.5)",
//           cursor: "pointer",
//           transition: "all 0.3s ease"
//         }}
//       />
//     )
//   };

//   const styles = {
//     container: {
//       // borderRadius: "30px",
//       padding: "30px 0px",
//       Width: "100%",
//       // margin: "60px auto",
//       background: "linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%)",
//       backgroundSize: "400% 400%",
//       animation: "gradientShift 8s ease infinite",
//       color: "#fff",
//       overflow: "hidden",
//       boxShadow: "0 25px 50px rgba(0,0,0,0.2)",
//       position: "relative",
//       border: "1px solid rgba(255,255,255,0.1)",
//     },
//     slideContent: {
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       flexWrap: "wrap",
//       gap: "50px",
//       minHeight: "500px",
//     },
//     badge: {
//       position: "absolute",
//       top: "25px",
//       left: "25px",
//       background: "linear-gradient(135deg, #ffd700, #ff6b00)",
//       borderRadius: "50%",
//       width: "100px",
//       height: "100px",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       color: "#000",
//       fontWeight: "bold",
//       textAlign: "center",
//       fontSize: "14px",
//       boxShadow: "0 10px 25px rgba(255,215,0,0.4)",
//       zIndex: 3,
//       transform: "rotate(-15deg)",
//       animation: "pulse 2s infinite",
//     },
//     imageWrapper: {
//       position: "relative",
//       flex: "1 1 400px",
//       width: "100%",
//       maxWidth: "550px",
//       perspective: "1000px",
//     },
//     image: {
//       width: "100%",
//       borderRadius: "20px",
//       objectFit: "cover",
//       boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
//       transition: "all 0.5s ease",
//       transform: "rotateY(5deg)",
//     },
//     textBlock: {
//       flex: "1 1 400px",
//       minWidth: "300px",
//       maxWidth: "600px",
//       width: "100%",
//       padding: "20px",
//     },
//     heading: {
//       fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
//       fontWeight: "800",
//       margin: "0 0 15px 0",
//       background: "linear-gradient(135deg, #ffffff 0%, #e0f7fa 100%)",
//       WebkitBackgroundClip: "text",
//       WebkitTextFillColor: "transparent",
//       backgroundClip: "text",
//       textTransform: "uppercase",
//       letterSpacing: "1px",
//       lineHeight: "1.2",
//     },
//     subtitle: {
//       fontSize: "clamp(1.3rem, 2vw, 1.8rem)",
//       fontWeight: "700",
//       margin: "15px 0",
//       color: "#fff",
//       position: "relative",
//       display: "inline-block",
//     },
//     subtitleUnderline: {
//       position: "absolute",
//       bottom: "-5px",
//       left: "0",
//       width: "60%",
//       height: "3px",
//       background: "linear-gradient(90deg, #16c4c4, transparent)",
//       borderRadius: "2px",
//     },
//     paragraph: {
//       fontSize: "1.1rem",
//       color: "#e0f7fa",
//       margin: "20px 0",
//       lineHeight: "1.7",
//       textShadow: "0 1px 2px rgba(0,0,0,0.1)",
//     },
//     dateInfo: {
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       margin: "15px 0",
//       color: "#e0f7fa",
//       fontSize: "1rem",
//     },
//     timerRow: {
//       display: "flex",
//       justifyContent: "flex-start",
//       gap: "12px",
//       marginTop: "25px",
//       flexWrap: "wrap",
//     },
//     timeBox: {
//       background: "rgba(255,255,255,0.1)",
//       backdropFilter: "blur(10px)",
//       border: "2px solid rgba(255,255,255,0.3)",
//       padding: "12px 15px",
//       textAlign: "center",
//       minWidth: "70px",
//       borderRadius: "15px",
//       transition: "all 0.3s ease",
//     },
//     timeBoxHover: {
//       transform: "translateY(-5px)",
//       background: "rgba(255,255,255,0.2)",
//       borderColor: "#16c4c4",
//       boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
//     },
//     timeValue: {
//       color: "#ffffff",
//       fontSize: "1.5rem",
//       fontWeight: "bold",
//       fontFamily: "'Courier New', monospace",
//     },
//     timeLabel: {
//       color: "#e0f7fa",
//       fontSize: "0.8rem",
//       fontWeight: "500",
//       marginTop: "5px",
//       textTransform: "uppercase",
//       letterSpacing: "1px",
//     },
//     button: {
//       background: "linear-gradient(135deg, #ffd700 0%, #ff6b00 100%)",
//       color: "#000",
//       border: "none",
//       padding: "16px 32px",
//       borderRadius: "30px",
//       marginTop: "30px",
//       fontSize: "1.1rem",
//       fontWeight: "700",
//       cursor: "pointer",
//       display: "inline-flex",
//       alignItems: "center",
//       gap: "12px",
//       transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
//       boxShadow: "0 8px 25px rgba(255,215,0,0.3)",
//       textTransform: "uppercase",
//       letterSpacing: "1px",
//     },
//     buttonHover: {
//       transform: "translateY(-3px) scale(1.05)",
//       boxShadow: "0 15px 35px rgba(255,215,0,0.4)",
//     },
//   };

//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       @keyframes gradientShift {
//         0% { background-position: 0% 50% }
//         50% { background-position: 100% 50% }
//         100% { background-position: 0% 50% }
//       }

//       @keyframes pulse {
//         0%, 100% { transform: rotate(-15deg) scale(1); }
//         50% { transform: rotate(-15deg) scale(1.1); }
//       }

//       .slick-prev, .slick-next {
//         width: 50px;
//         height: 50px;
//         z-index: 10;
//       }

//       .slick-prev:before, .slick-next:before {
//         font-size: 24px;
//         color: #fff;
//         opacity: 0.8;
//         transition: all 0.3s ease;
//       }

//       .slick-prev:hover:before, .slick-next:hover:before {
//         opacity: 1;
//         color: #ffd700;
//       }

//       .slick-prev {
//         left: 20px;
//       }

//       .slick-next {
//         right: 20px;
//       }

//       .slick-dots li.slick-active div {
//         background: #ffd700 !important;
//         transform: scale(1.2);
//       }

//       .deal-slide {
//         transition: all 0.8s ease;
//       }

//       @media (max-width: 768px) {
//         .slick-prev, .slick-next {
//           width: 40px;
//           height: 40px;
//         }

//         .slick-prev:before, .slick-next:before {
//           font-size: 20px;
//         }

//         .slick-prev {
//           left: 10px;
//         }

//         .slick-next {
//           right: 10px;
//         }
//       }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleAddToCart = () => {
//     window.location.href = "https://maamaas.com";
//   };

//   const [hoveredTimeBox, setHoveredTimeBox] = useState(null);
//   const [buttonHover, setButtonHover] = useState(false);

//   return (
//     <div style={styles.container}>
//       <Slider {...settings}>
//         {deals.map((deal, index) => {
//           const endDate = new Date(deal.startDate);
//           endDate.setDate(endDate.getDate() + deal.durationDays);
//           return (
//             <div key={index} className="deal-slide">
//               <div style={styles.slideContent}>
//                 <div style={styles.imageWrapper}>
//                   <div style={{...styles.badge, background: deal.badgeColor}}>
//                     {deal.discount}
//                   </div>
//                   <img 
//                     src={deal.image} 
//                     alt={deal.title} 
//                     style={styles.image}
//                     onMouseEnter={(e) => {
//                       e.target.style.transform = "rotateY(0deg) scale(1.05)";
//                     }}
//                     onMouseLeave={(e) => {
//                       e.target.style.transform = "rotateY(5deg) scale(1)";
//                     }}
//                   />
//                 </div>

//                 <div style={styles.textBlock}>
//                   <h2 style={styles.heading}>{deal.title}</h2>
//                   <h3 style={styles.subtitle}>
//                     {deal.subtitle}
//                     <span style={styles.subtitleUnderline}></span>
//                   </h3>
//                   <p style={styles.paragraph}>{deal.description}</p>
                  
//                   <div style={styles.dateInfo}>
//                     <FaCalendarAlt style={{color: "#ffd700"}} />
//                     <span>
//                       Offer Valid: {formatDate(new Date(deal.startDate))} to{" "}
//                       {formatDate(endDate)}
//                     </span>
//                   </div>

//                   <div style={styles.timerRow}>
//                     {['days', 'hours', 'minutes', 'seconds'].map((unit, i) => (
//                       <div
//                         key={unit}
//                         style={{
//                           ...styles.timeBox,
//                           ...(hoveredTimeBox === `${index}-${i}` ? styles.timeBoxHover : {})
//                         }}
//                         onMouseEnter={() => setHoveredTimeBox(`${index}-${i}`)}
//                         onMouseLeave={() => setHoveredTimeBox(null)}
//                       >
//                         <div style={styles.timeValue}>
//                           {format(timeLeftArray[index][unit])}
//                         </div>
//                         <div style={styles.timeLabel}>{unit}</div>
//                       </div>
//                     ))}
//                   </div>

//                   <button 
//                     style={{
//                       ...styles.button,
//                       ...(buttonHover === index ? styles.buttonHover : {})
//                     }}
//                     onClick={handleAddToCart}
//                     onMouseEnter={() => setButtonHover(index)}
//                     onMouseLeave={() => setButtonHover(null)}
//                   >
//                     <FaShoppingCart /> Order Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </Slider>
//     </div>
//   );
// };

// export default DealsSlider;




import React, { useEffect, useState } from "react";
import { FaShoppingCart, FaCalendarAlt } from "react-icons/fa";
import dayImg from "../Images/seafood/f22.jpg";

const SingleDeal = () => {
  const deal = {
    title: "ARK & ASR SEA FOODS Launch Offer – Just ₹949/-",
    image: dayImg,
    discount: "₹949 Only",
    durationDays: 7,
    startDate: new Date(),
    tagline: "NEXSEA ON WHEELS — Freshness Delivered Daily",
  };

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const calculateTimeLeft = (deadline) => {
    const now = new Date();
    const difference = deadline - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const deadline = new Date(deal.startDate);
  deadline.setDate(deadline.getDate() + deal.durationDays);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(deadline));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(deadline));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n) => String(n).padStart(2, "0");

  const handleOrder = () => {
    window.location.href = "https://maamaas.com";
  };

  return (
    <div
      style={{
        width: "100%",
        padding: "40px 20px",
        background:
          "linear-gradient(135deg, #002b5b 0%, #16c4c4 50%, #0d8e8e 100%)",
        color: "#fff",
        // borderRadius: "20px",
        boxShadow: "0px 15px 40px rgba(0,0,0,0.3)",
      }}
    >
      {/* Tagline */}
      <h3
        style={{
          textAlign: "center",
          fontSize: "clamp(1rem, 2vw, 1.4rem)",
          marginBottom: "25px",
          opacity: 0.9,
        }}
      >
        ⭐ NEXSEA ON WHEELS — Your Trusted Ocean Delivery Partner ⭐
      </h3>

      {/* Main Wrapper */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "30px",
          alignItems: "center",
          justifyContent: "center",
          maxWidth: "1200px",
          margin: "0 auto",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            flex: "1 1 450px",
            maxWidth: "500px",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          }}
        >
          <img
            src={deal.image}
            alt={deal.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div
          style={{
            flex: "1 1 400px",
            minWidth: "300px",
            textAlign: "left",
          }}
        >
          <h2 style={{
            fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
            fontWeight: "800",
            marginBottom: "10px",
            textShadow: "0 2px 8px rgba(0,0,0,0.5)"
          }}>
            <span style={{ color: "rgb(255, 215, 0)" }}>ARK & ASR SEA FOODS</span>
            <span style={{ color: "rgb(255, 255, 255)" }}> Launch Offer – </span>
            <span style={{ color: "rgb(255, 215, 0)" }}>Just ₹949/-</span>
          </h2>

          {/* FORMATTED DESCRIPTION LINES */}
          <div
            style={{
              fontSize: "1.15rem",
              color: "#ffffff",
              marginBottom: "22px",
              lineHeight: 1.8,
              fontWeight: "500",
            }}
          >
            <div><h2>Anchovy • Sea Prawns •  Three-Star Crabs</h2></div>
            <div> Fresh Catch • Premium Taste • Limited-Time Deal</div>
            <div>📞 Order Today, Enjoy Tomorrow!</div>
          </div>

          {/* Dates */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <FaCalendarAlt color="#ffd700" />
            <span>
              Offer Valid: {formatDate(deal.startDate)} - {formatDate(deadline)}
            </span>
          </div>

          {/* Price */}
          <div
            style={{
              background: "#ffd700",
              padding: "12px 22px",
              borderRadius: "30px",
              display: "inline-block",
              color: "#000",
              fontWeight: "700",
              fontSize: "1.3rem",
              marginBottom: "20px",
            }}
          >
            {deal.discount}
          </div>

          {/* Timer */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginBottom: "25px",
            }}
          >
            {["days", "hours", "minutes", "seconds"].map((unit) => (
              <div
                key={unit}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  padding: "12px 18px",
                  borderRadius: "15px",
                  minWidth: "75px",
                  border: "1px solid rgba(255,255,255,0.25)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: "700",
                  }}
                >
                  {format(timeLeft[unit])}
                </div>
                <div style={{ fontSize: "0.8rem", opacity: 0.8 }}>{unit}</div>
              </div>
            ))}
          </div>

          {/* Order Button */}
          <button
            onClick={handleOrder}
            style={{
              background: "linear-gradient(135deg, #ffd700, #ff6b00)",
              color: "#000",
              padding: "15px 40px",
              borderRadius: "30px",
              fontSize: "1.1rem",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 25px rgba(255,215,0,0.4)",
              display: "flex",
              gap: "10px",
              alignItems: "center",
            }}
          >
            <FaShoppingCart /> Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleDeal;
