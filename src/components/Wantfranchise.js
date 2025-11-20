// import React, { useEffect } from "react";
// import franchiseImage from "../Images/wantfranchise.png";

// const FranchiseInquiry = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .franchise-section {
//         width: 100%;
//         // padding: 40px 20px;
//         box-sizing: border-box;
//         background-color: #f4f4f4;
//         display: flex;
//         justify-content: center;
//         height:600px;
//       }

//       .franchise-container {
//         max-width:100%;
//         width: 100%;
//         background-color:white;
//         // border-radius: 15px;
//         display: flex;
//         overflow: hidden;
//         flex-wrap: wrap;
//       }

//       .franchise-left,
//       .franchise-right {
//         flex: 1 1 50%;
//         padding: 20px;
//         box-sizing: border-box;
//         display: flex;
//         justify-content: center;
//         align-items: center;
//       }

//       .franchise-left img {
//         width: 650px;
//         height:600px;
//         height: auto;
//         margin-bottom:-100px;
//       }

//       .franchise-right-content {
//         color: eb3d00;
//       }

//       .franchise-right-content h2 {
//         font-size: 32px;
//         margin-bottom: 10px;
//       }

//       .franchise-right-content p {
//         font-size: 18px;
//         margin-bottom: 20px;
//         line-height: 1.6;
//       }

//       .franchise-form {
//         display: flex;
//         max-width: 400px;
//         background: white;
//         border-radius: 30px;
//         overflow: hidden;
//          border: 2px solid #eb3d00;
//       }

//       .franchise-form input {
//         flex: 1;
//         padding: 10px 15px;
//         border: none;
//         font-size: 16px;
//         outline: none;
       
//             // margin-left: 17px;
//       }

//       .franchise-form button {
//         background-color: #eb3d00;
//         color: white;
//         border: none;
//         padding: 10px 20px;
//         font-size: 16px;
//         cursor: pointer;
//         border-radius: 0 30px 30px 0;
//       }

//       @media (max-width: 768px) {
//         .franchise-container {
//           flex-direction: column;
//         }

//         .franchise-left,
//         .franchise-right {
//           flex: 1 1 100%;
//           text-align: center;
//         }

//         .franchise-right-content h2 {
//           font-size: 26px;
//         }

//         .franchise-form {
//           flex-direction: column;
//           border-radius: 15px;
//         }

//         .franchise-form input,
//         .franchise-form button {
//           width: 100%;
//           border-radius: 0;
//         }

//         .franchise-form button {
//           border-radius: 0 0 15px 15px;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => document.head.removeChild(style);
//   }, []);

//   return (
//     <section className="franchise-section">
//       <div className="franchise-container">
//         {/* Left Side Image */}
//         <div className="franchise-left">
//           <img src={franchiseImage} alt="Franchise Store" />
//         </div>

//         {/* Right Side Content */}
//         <div className="franchise-right">
//           <div className="franchise-right-content">
//             <h2>Interested About Franchise?</h2>
//             <p>
//               Drop your email here and get some feedback about HFC franchise policy, contact,
//               location availability and other contract details.
//             </p>
//             <form className="franchise-form">
//               <input type="email" placeholder="Your E-mail" required />
//               <button type="submit">Submit</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FranchiseInquiry;



import React, { useEffect } from "react";
import franchiseImage from "../Images/wantfranchise.png";

const FranchiseInquiry = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .franchise-section {
        width: 100%;
        padding: 40px 20px;
        box-sizing: border-box;
        background-color:white;
        display: flex;
        justify-content: center;
      }

      .franchise-container {
        max-width: 1200px;
        width: 100%;
        background-color: white;
        display: flex;
        overflow: hidden;
        flex-wrap: wrap;
        border-radius: 15px;
        // box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      }

      .franchise-left,
      .franchise-right {
        flex: 1 1 50%;
        padding: 20px;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        align-items: center;
      }

      .franchise-left img {
        width: 100%;
        max-width: 600px;
        height: auto;
      }

      .franchise-right-content {
        color: #eb3d00;
        text-align: left;
      }

      .franchise-right-content h2 {
        font-size: 32px;
        margin-bottom: 10px;
      }

      .franchise-right-content p {
        font-size: 18px;
        margin-bottom: 20px;
        line-height: 1.6;
        color: black;
        text-align:justify;
      }

      .franchise-form {
        display: flex;
        max-width: 400px;
        background: white;
        border-radius: 30px;
        overflow: hidden;
        border: 2px solid #eb3d00;
      }

      .franchise-form input {
        flex: 1;
        padding: 10px 15px;
        border: none;
        font-size: 16px;
        outline: none;
      }

      .franchise-form button {
        background-color: #eb3d00;
        color: white;
        border: none;
        padding: 10px 20px;
        font-size: 16px;
        cursor: pointer;
        border-radius: 0 30px 30px 0;
        transition: background-color 0.3s ease;
      }

      .franchise-form button:hover {
        background-color: #d43200;
      }

      @media (max-width: 992px) {
        .franchise-left,
        .franchise-right {
          flex: 1 1 100%;
          text-align: center;
        }

        .franchise-right-content {
          text-align: justify;
        }
      }

      @media (max-width: 768px) {
        .franchise-section {
          padding: 30px 15px;
        }

        .franchise-right-content h2 {
          font-size: 26px;
        }

        .franchise-form {
          flex-direction: column;
          border-radius: 15px;
        }

        .franchise-form input,
        .franchise-form button {
          width: 100%;
          border-radius: 0;
        }

        .franchise-form button {
          border-radius: 0 0 15px 15px;
        }
      }

      @media (max-width: 480px) {
        .franchise-right-content h2 {
          font-size: 22px;
        }

        .franchise-right-content p {
          font-size: 15px;
          text-align:justify;
        }

        .franchise-form input {
          font-size: 14px;
        }

        .franchise-form button {
          font-size: 14px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <section className="franchise-section">
      <div className="franchise-container">
        {/* Left Side Image */}
        <div className="franchise-left">
          <img src={franchiseImage} alt="Franchise Store" />
        </div>

        {/* Right Side Content */}
        <div className="franchise-right">
          <div className="franchise-right-content">
            <h2>Interested About Franchise?</h2>
            <p>
              Drop your email here and get some feedback about HFC franchise
              policy, contact, location availability and other contract details.
            </p>
            <form className="franchise-form">
              <input type="email" placeholder="Your E-mail" required />
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseInquiry;
