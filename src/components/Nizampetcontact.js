// import React, { useEffect } from "react";
// import {
//   FaEnvelope,
//   FaLocationDot,
//   FaInstagram,
//   FaXTwitter,
//   FaYoutube,
// } from "react-icons/fa6";

// const NizampetContact = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .contact-container {
//         display: flex;
//         gap: 30px;
//         padding: 20px;
//         background-color: white;
//         border-radius: 10px;
//         border: 2px solid #eb3d00;
//         font-family: sans-serif;
//         margin-top:20px;
//         height:530px;
//         width:1330px;
//       }

//       .contact-map {
//         flex: 1;
//         min-width: 300px;
//         height: 400px;
//         border-radius: 10px;
//         overflow: hidden;
//         padding-top:50px;
//       }

//       .contact-details {
//         flex: 1;
//         display: flex;
//         flex-direction: column;
//         justify-content: space-between;
//         padding-top:50px;
//       }

//       .contact-block {
//         display: flex;
//         align-items: flex-start;
//         margin-bottom: 25px;
//       }

//       .contact-icon {
//         width: 40px;
//         height: 40px;
//         background-color: white;
//         border: 2px solid #eb3d00;
//         border-radius: 50%;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         color: #eb3d00;
//         font-size: 20px;
//         flex-shrink: 0;
//         margin-right: 20px;
//       }

//       .contact-text {
//         flex: 1;
//       }

//       .contact-text h4 {
//         margin: 0;
//         font-weight: bold;
//         text-transform: uppercase;
//         font-size: 18px;
//         color: #eb3d00;
//       }

//       .contact-text p {
//         margin: 5px 0;
//         color: black;
//         font-size: 18px;
//       }

//       .contact-highlight {
//         color: #eb3d00;
//         font-weight: bold;
//       }

//       .social-row {
//         display: flex;
//         gap: 15px;
//         margin-top: 20px;
//         padding-left: 20px;
//         padding-bottom: 50px;
//       }

//       .social-row a {
//         font-size: 28px;
//         color: #eb3d00;
//         transition: 0.3s;
//       }

//       .social-row a:hover {
//         color: #333;
//       }

//       @media (max-width: 768px) {
//         .contact-container {
//           flex-direction: column;
//         }
//         .contact-map {
//           height: 250px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <div className="container mt-4">
//       <div className="contact-container">
//         {/* Left side: Map */}
//         <div className="contact-map">
//           <iframe
//             title="Nizampet Location"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.552176642547!2d78.39122397505674!3d17.437483083472504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f887e8a1df%3A0xf3c63f5d76c1849e!2sNizampet%2C%20Hyderabad%2C%20Telangana%20500090!5e0!3m2!1sen!2sin!4v1719407980881!5m2!1sen!2sin"
//             width="100%"
//             height="100%"
//             style={{ border: 0 }}
//             allowFullScreen=""
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//           ></iframe>
//         </div>

//         {/* Right side: Contact info */}
//         <div className="contact-details">
//           <div>
//             {/* Email block */}
//             <div className="contact-block">
//               <div className="contact-icon">
//                 <FaEnvelope />
//               </div>
//               <div className="contact-text">
//                 <h4>Chat to us</h4>
//                 <p>Our friendly team is here to help.</p>
//                 <p className="contact-highlight">HFC@ourcompany.com</p>
//               </div>
//             </div>

//             {/* Phone block with Bootstrap phone icon */}
//             <div className="contact-block">
//               <div className="contact-icon">
//                 <i className="bi bi-telephone-fill"></i>
//               </div>
//               <div className="contact-text">
//                 <h4>Phone</h4>
//                 <p className="contact-highlight">+91 98765432310</p>
//               </div>
//             </div>

//             {/* Address block with location icon */}
//             <div className="contact-block">
//               <div className="contact-icon">
//                 <FaLocationDot />
//               </div>
//               <div className="contact-text">
//                 <h4>Visit us</h4>
//                 <p>Nizampet, Hyderabad, Telangana 500090</p>
//               </div>
//             </div>
//           </div>

//           {/* Social icons row */}
//           {/* <div className="social-row">
//             <a href="https://instagram.com/YourBusinessInstagram" target="_blank" rel="noreferrer">
//               <FaInstagram />
//             </a>
//             <a href="https://twitter.com/YourBusinessTwitter" target="_blank" rel="noreferrer">
//               <FaXTwitter />
//             </a>
//             <a href="https://youtube.com/YourBusinessYouTube" target="_blank" rel="noreferrer">
//               <FaYoutube />
//             </a>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NizampetContact;




// import React, { useEffect } from "react";
// import contactBg from "../Images/contactbackimg.jpg"; 
// import {
//   FaEnvelope,
//   FaLocationDot,
//   FaInstagram,
//   FaXTwitter,
//   FaYoutube,
// } from "react-icons/fa6";

// const Kphbcontact = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .contact-container {
//         display: flex;
//         gap: 30px;
//         padding: 20px;
//         border-radius: 10px;
//         border: 2px solid #eb3d00;
//         font-family: sans-serif;
//         margin-top: 20px;
//         height: 530px;
//         width:100%;
//         max-width: 1200px;
//         background-image: url(${contactBg});
//         background-size: cover;
//         background-position: center;
//         background-repeat: no-repeat;
//         position: relative;
//         // margin-left:-40px;
//         overflow:hidden;
//       }

//       .contact-container::before {
//         content: "";
//         position: absolute;
//         top: 0;
//         left: 0;
//         height: 100%;
//         width: 100%;
       
//         border-radius: 10px;
//       }

//       .contact-container > * {
//         position: relative;
//         z-index: 1;
//       }

//       .contact-map {
//         flex: 1;
//         min-width: 520px;
//         height: 350px;
//         border-radius: 10px;
//         overflow: hidden;
//         padding-top: 20px;
//       }

//       .contact-map iframe {
//         width: 100%;
//         height: 100%;
//         border-radius: 10px;
//         border: 0;
//       }

//       .contact-details {
//         flex: 1;
//         display: flex;
//         flex-direction: column;
//         justify-content: space-between;
//         padding-top: 50px;
//       }

//       .contact-block {
//         display: flex;
//         align-items: flex-start;
//         margin-bottom: 25px;
//       }

//       .contact-icon {
//         width: 40px;
//         height: 40px;
//         background-color: white;
//         border: 2px solid #eb3d00;
//         border-radius: 50%;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         color: #eb3d00;
//         font-size: 20px;
//         flex-shrink: 0;
//         margin-right: 20px;
//       }

//       .contact-text {
//         flex: 1;
//       }

//       .contact-text h4 {
//         margin: 0;
//         font-weight: bold;
//         text-transform: uppercase;
//         font-size: 18px;
//         color: #eb3d00;
//       }

//       .contact-text p {
//         margin: 5px 0;
//         color: black;
//         font-size: 18px;
//       }

//       .contact-highlight {
//         color: #eb3d00;
//         font-weight: bold;
//       }

//       .social-row {
//         display: flex;
//         gap: 15px;
//         margin-top: 20px;
//         padding-left: 20px;
//         padding-bottom: 50px;
//       }

//       .social-row a {
//         font-size: 28px;
//         color: #eb3d00;
//         transition: 0.3s;
//       }

//       .social-row a:hover {
//         color: #333;
//       }

//       @media (max-width: 768px) {
//         .contact-container {
//           flex-direction: column;
//           height: auto;
//         }
//         .contact-map {
//           height: 250px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <div className="container mt-4">
//       <div className="contact-container">
//         {/* Left side: Map */}
//         <div className="contact-map">
//           <iframe
//             title="KPHB Location"
//             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.552176642547!2d78.39122397505674!3d17.437483083472504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f887e8a1df%3A0xf3c63f5d76c1849e!2sNizampet%2C%20Hyderabad%2C%20Telangana%20500090!5e0!3m2!1sen!2sin!4v1719407980881!5m2!1sen!2sin"
//             allowFullScreen=""
//             loading="lazy"
//             referrerPolicy="no-referrer-when-downgrade"
//           ></iframe>
//         </div>

//         {/* Right side: Contact info */}
//         <div className="contact-details">
//           <div>
//             <div className="contact-block">
//               <div className="contact-icon">
//                 <FaEnvelope />
//               </div>
//               <div className="contact-text">
//                 <h4>Chat to us</h4>
//                 <p>Our friendly team is here to help.</p>
//                 <p className="contact-highlight">HFC@ourcompany.com</p>
//               </div>
//             </div>

//             <div className="contact-block">
//               <div className="contact-icon">
//                 <i className="bi bi-telephone-fill"></i>
//               </div>
//               <div className="contact-text">
//                 <h4>Phone</h4>
//                 <p className="contact-highlight">+91 98765432310</p>
//               </div>
//             </div>

//             <div className="contact-block">
//               <div className="contact-icon">
//                 <FaLocationDot />
//               </div>
//               <div className="contact-text">
//                 <h4>Visit us</h4>
//                 <p>KPHB, Hyderabad, Telangana 500072</p>
//               </div>
//             </div>
//           </div>

//           {/* Social icons (optional) */}
//           {/* <div className="social-row">
//             <a href="#"><FaInstagram /></a>
//             <a href="#"><FaXTwitter /></a>
//             <a href="#"><FaYoutube /></a>
//           </div> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Kphbcontact;



import React, { useEffect } from "react";
// import contactBg from "../Images/contactbackimg.jpg";
import {
  FaEnvelope,
  FaLocationDot,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Kphbcontact = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .contact-container {
        display: flex;
        gap: 30px;
        padding: 20px;
        border-radius: 10px;
        border: 2px solid #eb3d00;
        font-family: sans-serif;
        margin-top: 20px;
        height: 530px;
        width: 100%;
        max-width: 1200px;
       
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        position: relative;
        overflow: hidden;
      }

      .contact-container::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        border-radius: 10px;
      }

      .contact-container > * {
        position: relative;
        z-index: 1;
      }

      .contact-map {
        flex: 1;
        min-width: 520px;
        height: 350px;
        border-radius: 10px;
        overflow: hidden;
        padding-top: 20px;
      }

      .contact-map iframe {
        width: 100%;
        height: 100%;
        border-radius: 10px;
        border: 0;
      }

      .contact-details {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-top: 50px;
      }

      .contact-block {
        display: flex;
        align-items: flex-start;
        margin-bottom: 25px;
      }

      .contact-icon {
        width: 40px;
        height: 40px;
        background-color: white;
        border: 2px solid #eb3d00;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #eb3d00;
        font-size: 20px;
        flex-shrink: 0;
        margin-right: 20px;
      }

      .contact-text {
        flex: 1;
      }

      .contact-text h4 {
        margin: 0;
        font-weight: bold;
        text-transform: uppercase;
        font-size: 18px;
        color: #eb3d00;
      }

      .contact-text p {
        margin: 5px 0;
        color: black;
        font-size: 18px;
      }

      .contact-highlight {
        color: #eb3d00;
        font-weight: bold;
      }

      .social-row {
        display: flex;
        gap: 15px;
        margin-top: 20px;
        padding-left: 20px;
        padding-bottom: 50px;
      }

      .social-row a {
        font-size: 28px;
        color: #eb3d00;
        transition: 0.3s;
      }

      .social-row a:hover {
        color: #333;
      }

      @media (max-width: 768px) {
        .contact-container {
          flex-direction: column;
          height: auto;
        }
        .contact-map {
          height: 250px;
          min-width: 100%;
        }
      }

      @media (max-width: 480px) {
        .contact-container {
          padding: 10px;
          gap: 20px;
        }
        .contact-details {
          padding-top: 30px;
        }
        .contact-map {
          height: 200px;
        }
        .contact-text p, .contact-text h4 {
          font-size: 16px;
        }
      }

      @media (max-width: 320px) {
        .contact-map {
          height: 180px;
        }
        .contact-text p, .contact-text h4 {
          font-size: 14px;
        }
        .contact-icon {
          width: 35px;
          height: 35px;
          font-size: 16px;
          margin-right: 15px;
        }
        .social-row a {
          font-size: 22px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="container mt-4">
      <div className="contact-container">
        {/* Left side: Map */}
        <div className="contact-map">
          <iframe
            title="KPHB Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.552176642547!2d78.39122397505674!3d17.437483083472504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91f887e8a1df%3A0xf3c63f5d76c1849e!2sNizampet%2C%20Hyderabad%2C%20Telangana%20500090!5e0!3m2!1sen!2sin!4v1719407980881!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Right side: Contact info */}
        <div className="contact-details">
          <div>
            <div className="contact-block">
              <div className="contact-icon">
                <FaEnvelope />
              </div>
              <div className="contact-text">
                <h4>Chat to us</h4>
                <p>Our friendly team is here to help.</p>
                <p className="contact-highlight">HFC@ourcompany.com</p>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-icon">
                <i className="bi bi-telephone-fill"></i>
              </div>
              <div className="contact-text">
                <h4>Phone</h4>
                <p className="contact-highlight">+91 98765432310</p>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-icon">
                <FaLocationDot />
              </div>
              <div className="contact-text">
                <h4>Visit us</h4>
                <p>KPHB, Hyderabad, Telangana 500072</p>
              </div>
            </div>
          </div>

          {/* Optional Social Icons */}
          {/* <div className="social-row">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaYoutube /></a>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default Kphbcontact;
