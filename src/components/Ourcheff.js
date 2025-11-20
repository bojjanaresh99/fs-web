

// import React, { useEffect } from "react";
// import chef1 from "../Images/ourche1.jpg";
// import chef2 from "../Images/ourche2.avif";
// import chef3 from "../Images/ourche3.webp";
// import chef4 from "../Images/our che4.jpg";
// import { FaXTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

// const OurChefs = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .our-chefs-container {
//         padding: 40px 20px;
//         text-align: center;
//         background-color:rgb(255, 255, 255);
//       }

//       .our-chefs-title {
//         color: #eb3d00;
//         font-size: 2.5rem;
//         font-weight: bold;
//         margin-bottom: 30px;
//       }

//       .chefs-row {
//         display: flex;
//         flex-wrap: wrap;
//         justify-content: center;
//         gap: 32px;
//       }

//       .chef-card {
//         width: 280px;
//         border-radius: 10px;
//         overflow: hidden;
//         position: relative;
//         cursor: pointer;
//       }

//       .chef-card img {
//         width: 100%;
//         height: 350px;
//         object-fit: cover;
//         display: block;
//       }

//       .chef-overlay {
//         position: absolute;
//         bottom: 0;
//         left: 0;
//         width: 100%;
//         height: 50%;
//         background: rgba(0, 0, 0, 0.7);
//         display: flex;
//         flex-direction: column;
//         justify-content: center;
//         align-items: center;
//         transform: translateY(100%);
//         opacity: 0;
//         transition: transform 0.5s ease, opacity 0.5s ease;
//       }

//       .chef-card:hover .chef-overlay {
//         transform: translateY(0);
//         opacity: 1;
//       }

//       .chef-name {
//         font-weight: bold;
//         font-size: 1.3rem;
//         margin-bottom: 5px;
//         color: white;
//       }

//       .chef-role {
//         font-size: 1rem;
//         margin-bottom: 8px;
//         color: white;
//       }

//       .social-icons {
//         display: flex;
//         gap: 12px;
//         margin-top: 5px;
//       }

//       .social-icons a {
//         color: white;
//         font-size: 1.2rem;
//         transition: color 0.3s ease;
//       }

//       .social-icons a:hover {
//         color: #eb3d00;
//       }

//       .from-left {
//         animation: slideInLeft 1s ease forwards;
//       }

//       .from-right {
//         animation: slideInRight 1s ease forwards;
//       }

//       @keyframes slideInLeft {
//         from { transform: translateX(-150px); opacity: 0; }
//         to { transform: translateX(0); opacity: 1; }
//       }

//       @keyframes slideInRight {
//         from { transform: translateX(150px); opacity: 0; }
//         to { transform: translateX(0); opacity: 1; }
//       }

//       @media (max-width: 768px) {
//         .chef-card {
//           width: 90%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   const chefs = [
//     {
//       name: "Syam",
//       role: "9701155444",
//       img: chef1,
//       animation: "from-left",
//       // socials: {
//       //   twitter: "https://twitter.com/johndoe",
//       //   facebook: "https://facebook.com/johndoe",
//       //   instagram: "https://instagram.com/johndoe",
//       //   linkedin: "https://linkedin.com/in/johndoe",
//       // },
//     },
//     {
//       name: "Vijay",
//       role: "9063905339",
//       img: chef4,
//       animation: "from-right",
//       socials: {
//         twitter: "https://twitter.com/johndoe",
//         facebook: "https://facebook.com/johndoe",
//         instagram: "https://instagram.com/johndoe",
//         linkedin: "https://linkedin.com/in/johndoe",
//       },
//     },
//     {
//       name: "Naveen",
//       role: "9603103943",
//       img: chef2,
//       animation: "from-right",
//       socials: {
//         twitter: "https://twitter.com/mariasmith",
//         facebook: "https://facebook.com/mariasmith",
//         instagram: "https://instagram.com/mariasmith",
//         linkedin: "https://linkedin.com/in/mariasmith",
//       },
//     },
//     {
//       name: "Naveen",
//       role: " 9603103943",
//       img: chef3,
//       animation: "from-left",
//       socials: {
//         twitter: "https://twitter.com/williamanderson",
//         facebook: "https://facebook.com/williamanderson",
//         instagram: "https://instagram.com/williamanderson",
//         linkedin: "https://linkedin.com/in/williamanderson",
//       },
//     },
//   ];

//   return (
//     <div className="our-chefs-container">
//       <h2 className="our-chefs-title">Meet Our Team</h2>
//       <div className="chefs-row">
//         {chefs.map((chef, index) => (
//           <div
//             key={index}
//             className={`chef-card ${chef.animation}`}
//             style={{ animationDelay: `${index * 0.3}s` }}
//           >
//             <img src={chef.img} alt={chef.name} />
//             <div className="chef-overlay">
//               <div className="chef-name">{chef.name}</div>
//               <div className="chef-role">{chef.role}</div>
//               <div className="social-icons">
//                 {/* <a href={chef.socials.twitter} target="_blank" rel="noopener noreferrer">
//                   <FaXTwitter/>
//                 </a>
//                 <a href={chef.socials.facebook} target="_blank" rel="noopener noreferrer">
//                   <FaFacebookF/>
//                 </a>
//                 <a href={chef.socials.instagram} target="_blank" rel="noopener noreferrer">
//                   <FaInstagram/>
//                 </a>
//                 <a href={chef.socials.linkedin} target="_blank" rel="noopener noreferrer">
//                   <FaLinkedinIn/>
//                 </a> */}
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default OurChefs;



import React, { useEffect } from "react";
import chef1 from "../Images/ourche1.jpg";
import chef2 from "../Images/ourche2.avif";
import chef3 from "../Images/ourche3.webp";
import chef4 from "../Images/our che4.jpg";

const OurChefs = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .our-chefs-container {
        padding: 30px 0px;
        text-align: center;
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        position: relative;
        overflow: hidden;
      }

      .our-chefs-container::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23002b5b' fill-opacity='0.03' fill-rule='evenodd'/%3E%3C/svg%3E");
        animation: float 20s linear infinite;
      }

      @keyframes float {
        from { transform: translateX(0) translateY(0); }
        to { transform: translateX(-100px) translateY(-100px); }
      }

      .our-chefs-title {
        color: #002b5b;
        font-size: 3rem;
        font-weight: 800;
        margin-bottom: 50px;
        position: relative;
        z-index: 2;
        background: linear-gradient(135deg, #002b5b 0%, #16c4c4 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .our-chefs-title::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 100px;
        height: 4px;
        background: linear-gradient(90deg, #002b5b, #16c4c4);
        border-radius: 2px;
      }

      .chefs-row {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 40px;
        position: relative;
        z-index: 2;
      }

      .chef-card {
        width: 280px;
        border-radius: 20px;
        overflow: hidden;
        position: relative;
        cursor: pointer;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        opacity: 0;
        transform: translateY(50px);
      }

      .chef-card.animate {
        opacity: 1;
        transform: translateY(0);
      }

      .chef-card:hover {
        transform: translateY(-15px) scale(1.03);
        box-shadow: 0 25px 50px rgba(0,0,0,0.2);
      }

      .chef-card img {
        width: 100%;
        height: 350px;
        object-fit: cover;
        display: block;
        transition: transform 0.5s ease;
      }

      .chef-card:hover img {
        transform: scale(1.1);
      }

      .chef-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 40%;
        background: linear-gradient(transparent 0%, rgba(0,43,91,0.9) 100%);
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        padding: 30px 20px;
        transform: translateY(100%);
        opacity: 0;
        transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .chef-card:hover .chef-overlay {
        transform: translateY(0);
        opacity: 1;
      }

      .chef-name {
        font-weight: 700;
        font-size: 1.4rem;
        margin-bottom: 5px;
        color: white;
        text-align: center;
      }

      .chef-role {
        font-size: 1rem;
        margin-bottom: 15px;
        color: #16c4c4;
        font-weight: 600;
        text-align: center;
      }

      .chef-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(45deg, rgba(22,196,196,0.2) 0%, transparent 50%);
        opacity: 0;
        transition: opacity 0.5s ease;
        z-index: 1;
      }

      .chef-card:hover::before {
        opacity: 1;
      }

      @media (max-width: 768px) {
        .our-chefs-container {
          padding: 60px 15px;
        }

        .our-chefs-title {
          font-size: 2.2rem;
        }

        .chef-card {
          width: 100%;
          max-width: 320px;
        }
      }

      @media (max-width: 480px) {
        .our-chefs-title {
          font-size: 1.8rem;
        }
      }
    `;
    document.head.appendChild(style);

    // Animate cards on load
    setTimeout(() => {
      const cards = document.querySelectorAll('.chef-card');
      cards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('animate');
        }, index * 200);
      });
    }, 500);

    return () => document.head.removeChild(style);
  }, []);

  const chefs = [
    {
      name: "Syam",
     
      img: chef1,
    },
    {
      name: "Vijay",
      
      img: chef4,
    },
    {
      name: "Naveen",
      
      img: chef2,
    },
    {
      name: "Naveen",
     
      img: chef3,
    },
  ];

  return (
    <div className="our-chefs-container">
      <h2 className="our-chefs-title">Meet Our Team</h2>
      <div className="chefs-row">
        {chefs.map((chef, index) => (
          <div
            key={index}
            className="chef-card"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <img src={chef.img} alt={chef.name} />
            <div className="chef-overlay">
              <div className="chef-name">{chef.name}</div>
              <div className="chef-role">{chef.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurChefs;

// import React, { useEffect } from "react";
// import chef1 from "../Images/ourcheff.jpg";
// import chef2 from "../Images/ourcheff.jpg";
// import chef3 from "../Images/ourcheff.jpg";
// import rightImage from "../Images/nizampetvision.png";
// import { FaXTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

// const OurChefs = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .our-chefs-wrapper {
//         display: flex;
//         flex-wrap: wrap;
//         justify-content: flex-start;
//         align-items: flex-start;
//         background-color: #eb3d00;
//         padding: 40px 20px;
//         height: 700px;
//       }

//       .our-chefs-title {
//         width: 100%;
//         color: white;
//         font-size: 2.5rem;
//         font-weight: bold;
//         margin-bottom: 20px;
//         text-align: center;
//         padding-left: 0;
//       }

//       .chefs-section {
//         flex: 1 1 50%;
//         display: flex;
//         flex-wrap: wrap;
//         gap: 20px;
//         padding-right: 10px;
//         justify-content: center;
//         padding-top: 20px;
//       }

//       .chef-card {
//         width: 250px;
//         border-radius: 10px;
//         overflow: hidden;
//         position: relative;
//         cursor: pointer;
//       }

//       .chef-card img {
//         width: 100%;
//         height: 350px;
//         object-fit: cover;
//         display: block;
//       }

//       .chef-overlay {
//         position: absolute;
//         bottom: 0;
//         left: 0;
//         width: 100%;
//         height: 50%;
//         background: rgba(0, 0, 0, 0.7);
//         display: flex;
//         flex-direction: column;
//         justify-content: center;
//         align-items: center;
//         transform: translateY(100%);
//         opacity: 0;
//         transition: transform 0.5s ease, opacity 0.5s ease;
//       }

//       .chef-card:hover .chef-overlay {
//         transform: translateY(0);
//         opacity: 1;
//       }

//       .chef-name {
//         font-weight: bold;
//         font-size: 1.3rem;
//         margin-bottom: 5px;
//         color: white;
//       }

//       .chef-role {
//         font-size: 1rem;
//         margin-bottom: 8px;
//         color: white;
//       }

//       .social-icons {
//         display: flex;
//         gap: 12px;
//         margin-top: 5px;
//       }

//       .social-icons a {
//         color: white;
//         font-size: 1.2rem;
//         transition: color 0.3s ease;
//       }

//       .social-icons a:hover {
//         color: #eb3d00;
//       }

//       /* Left and right animations */
//       .from-left {
//         animation: slideInLeft 1s ease forwards;
//       }

//       .from-right {
//         animation: slideInRight 1s ease forwards;
//       }

//       @keyframes slideInLeft {
//         from { transform: translateX(-150px); opacity: 0; }
//         to { transform: translateX(0); opacity: 1; }
//       }

//       @keyframes slideInRight {
//         from { transform: translateX(150px); opacity: 0; }
//         to { transform: translateX(0); opacity: 1; }
//       }

//       .right-image-section {
//         flex: 1 1 50%;
//         margin-top: 60px;
//         overflow: hidden;
//         padding: 10px;
//       }

//       .right-image-section img {
//         max-width: 100%;
//         height: auto;
//         display: block;
//         object-fit: contain;
//       }

//       /* Responsive for mobile */
//       @media (max-width: 992px) {
//         .our-chefs-wrapper {
//           flex-direction: column;
//           height: auto;
//         }

//         .chefs-section, .right-image-section {
//           flex: 1 1 100%;
//           justify-content: center;
//         }

//         .our-chefs-title {
//           text-align: center;
//           padding-left: 0;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   const chefs = [
//     {
//       name: "John Doe",
//       role: "Head Chef",
//       img: chef1,
//       animation: "from-left",
//       socials: {
//         twitter: "https://twitter.com/johndoe",
//         facebook: "https://facebook.com/johndoe",
//         instagram: "https://instagram.com/johndoe",
//         linkedin: "https://linkedin.com/in/johndoe",
//       },
//     },
//     {
//       name: "Maria Smith",
//       role: "Pastry Chef",
//       img: chef2,
//       animation: "from-right",
//       socials: {
//         twitter: "https://twitter.com/mariasmith",
//         facebook: "https://facebook.com/mariasmith",
//         instagram: "https://instagram.com/mariasmith",
//         linkedin: "https://linkedin.com/in/mariasmith",
//       },
//     },
//     {
//       name: "William Anderson",
//       role: "Cook",
//       img: chef3,
//       animation: "from-left",
//       socials: {
//         twitter: "https://twitter.com/williamanderson",
//         facebook: "https://facebook.com/williamanderson",
//         instagram: "https://instagram.com/williamanderson",
//         linkedin: "https://linkedin.com/in/williamanderson",
//       },
//     },
//   ];

//   return (
//     <div className="our-chefs-wrapper">
//       <div className="chefs-section">
//         <h2 className="our-chefs-title">Our Chef</h2>
//         {chefs.map((chef, index) => (
//           <div
//             key={index}
//             className={`chef-card ${chef.animation}`}
//             style={{ animationDelay: `${index * 0.3}s` }}
//           >
//             <img src={chef.img} alt={chef.name} />
//             <div className="chef-overlay">
//               <div className="chef-name">{chef.name}</div>
//               <div className="chef-role">{chef.role}</div>
//               <div className="social-icons">
//                 <a href={chef.socials.twitter} target="_blank" rel="noopener noreferrer">
//                   <FaXTwitter />
//                 </a>
//                 <a href={chef.socials.facebook} target="_blank" rel="noopener noreferrer">
//                   <FaFacebookF />
//                 </a>
//                 <a href={chef.socials.instagram} target="_blank" rel="noopener noreferrer">
//                   <FaInstagram />
//                 </a>
//                 <a href={chef.socials.linkedin} target="_blank" rel="noopener noreferrer">
//                   <FaLinkedinIn />
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="right-image-section">
//         <img src={rightImage} alt="Our Restaurant" />
//       </div>
//     </div>
//   );
// };

// export default OurChefs;
