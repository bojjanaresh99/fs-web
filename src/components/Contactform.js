// import React, { useEffect } from "react";

// const ContactForm = ({ onClose }) => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       * {
//         margin: 0;
//         padding: 0;
//         box-sizing: border-box;
//       }

//       .form-wrapper {
//         width: 100%;
//         height: 100%;
//         background-color:white;
//         border-radius: 10px;
//         font-family: 'Segoe UI', sans-serif;
//         position: relative;
//         padding: 20px;
//         display: flex;
//         flex-direction: column;
//         justify-content: center;
//         align-items: center;
//       }

//       .form-wrapper h2 {
//         font-size: 24px;
//         color: #222;
//         margin-bottom: 20px;
//       }

//       .form-wrapper .close-btn {
//         position: absolute;
//         top: 10px;
//         right: 15px;
//         font-size: 22px;
//         background: none;
//         border: none;
//         color: #000;
//         cursor: pointer;
//       }

//       .form-wrapper form {
//         width: 100%;
//         max-width: 300px;
//       }

//       .form-wrapper input {
//         width: 100%;
//         padding: 12px;
//         margin-bottom: 15px;
//         border: none;
//         border-radius: 8px;
//         font-size: 14px;
//         box-shadow: 0 2px 6px rgba(0,0,0,0.1);
//         outline: none;
//       }

//       .form-wrapper button.submit-btn {
//         width: 100%;
//         padding: 12px;
//         background-color: #007bff;
//         color: white;
//         font-size: 16px;
//         border: none;
//         border-radius: 8px;
//         cursor: pointer;
//       }

//       .form-wrapper button.submit-btn:hover {
//         background-color: #005fcc;
//       }

//       @media (max-width: 480px) {
//         .form-wrapper {
//           padding: 15px;
//         }

//         .form-wrapper h2 {
//           font-size: 20px;
//         }

//         .form-wrapper form {
//           max-width: 100%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const data = {
//       name: form.name.value,
//       phone: form.phone.value,
//       email: form.email.value,
//     };
//     console.log("Form Data:", data);
//     alert("Thank you for your interest!");
//     form.reset();
//     if (onClose) onClose();
//   };

//   return (
//     <div className="form-wrapper">
//       <button className="close-btn" onClick={onClose}>&times;</button>
//       <h2>Visit Our Campus</h2>
//       <form onSubmit={handleSubmit}>
//         <input type="text" name="name" placeholder="Your Name" required />
//         <input
//           type="tel"
//           name="phone"
//           placeholder="Phone Number"
//           pattern="[0-9]{10}"
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           required
//         />
//         <button className="submit-btn" type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default ContactForm;



import React, { useEffect } from "react";

const ContactCards = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      .contact-title {
        text-align: center;
        font-weight: bold;
        font-size: 20px;
        margin-bottom: 15px;
      }

      .contact-cards {
        // display: flex;
        flex-direction: column;
        padding: 0;
      }

      .contact-card {
        width: 100%;
        background: #fff;
        border: 2px solid #ff4500;
        border-radius: 0;
        // padding: 16px;
        // text-align: left;
        // display: flex;
        // flex-direction: column;
        // justify-content: center;
      }

      .top-row {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 8px;
      }

      .icon {
        font-size: 22px;
        color: #ff4500;
      }

      .title {
        color: #ff4500;
        font-size: 16px;
        font-weight: bold;
      }

      .content {
        font-size: 14px;
        color: #333;
      }

      .social-icons {
        display: flex;
        gap: 8px;
        font-size: 18px;
        margin-top: 5px;
      }

      
      @media (max-width: 480px) {
  .contact-cards {
    // display: flex;
    // flex-wrap: wrap;
    gap: 8px; 
    width: 100%;
  }

  .contact-card {
    // flex: 1 1 calc(50% - 8px); 
    padding: 8px;
    border: 1px solid #ccc;
   
   
    flex-direction: column;
    // justify-content: space-between;
    
    box-sizing: border-box;
  }

  .top-row {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 4px;
  }

  .icon {
    font-size: 18px;
  }

  .title {
    font-size: 14px;
    text-align: center;
  }

  .content {
    font-size: 12px;
    text-align: center;
  }

  .social-icons {
    display: flex;
    gap: 5px;
    margin-top: 3px;
    justify-content: center;
    font-size: 16px;
  }
}

    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div>
      <div className="contact-title">Contact For Any Query</div>
      <div className="contact-cards">
        <div className="contact-card">
          <div className="top-row">
            <div className="icon">📍</div>
            <div className="title">Address</div>
          </div>
          <div className="content">123 Street, Hyderabad</div>
        </div>

        <div className="contact-card">
          <div className="top-row">
            <div className="icon">📞</div>
            <div className="title">Call Us</div>
          </div>
          <div className="content">9876543210</div>
        </div>

        <div className="contact-card">
          <div className="top-row">
            <div className="icon">✉️</div>
            <div className="title">Email Us</div>
          </div>
          <div className="content">info@example.com</div>
        </div>

        <div className="contact-card">
          <div className="top-row">
            <div className="icon">🔗</div>
            <div className="title">Follow Us</div>
          </div>
          <div className="social-icons">
            <span>🐦</span>
            <span>📘</span>
            <span>📸</span>
            <span>▶️</span>
            <span>💼</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCards;
