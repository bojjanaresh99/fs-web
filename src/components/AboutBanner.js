// import React, { useEffect } from "react";

// const BannerVideo = () => {
//   useEffect(() => {
//     const style = document.createElement("style");
//     style.innerHTML = `
//       .banner-container {
//         position: relative;
//         width: 100%;
//         height: 90vh;
//         overflow: hidden;
//       }

//       .banner-video {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//       }

//       .overlay {
//         position: absolute;
//         top: 0;
//         left: 0;
//         height: 100%;
//         width: 100%;
//         background: rgba(37, 36, 36, 0.3); 
//         z-index: 1;
//       }

//       .banner-text {
//         position: absolute;
//         top: 50%;
//         left: 5%;
//         transform: translateY(-50%);
//         max-width: 40%;
//         font-size: 2.2rem;
//         font-weight: bold;
//         line-height: 1.4;
//         z-index: 2;
//       }

//       .banner-text p {
//         background: linear-gradient(to right, white,white);
//         -webkit-background-clip: text;
//         -webkit-text-fill-color: transparent;
//         opacity: 0;
//         transform: translateY(20px);
//         animation: fadeUp 1s ease forwards;
//         margin: 0;
//       }

//       .banner-text p:nth-child(1) {
//         animation-delay: 0.5s;
//       }

//       .banner-text p:nth-child(2) {
//         animation-delay: 1s;
//       }

//       @keyframes fadeUp {
//         to {
//           opacity: 1;
//           transform: translateY(0);
//         }
//       }

//       @media (max-width: 768px) {
//         .banner-text {
//           top: 60%;
//           max-width: 90%;
//           font-size: 1.2rem;
//           line-height: 1.3;
//         }

//         .banner-text p {
//           text-align: left;
//         }
//       }

//       @media (max-width: 480px) {
//         .banner-container {
//           // height: 70vh;
//         }

//         .banner-text {
//           font-size: 1rem;
//           top: 65%;
//         }
//       }
//     `;
//     document.head.appendChild(style);
//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);
      
//    useEffect(()=>{
//      window.scrollTo(0,0);
//    },[]);

//   return (
//     <div className="banner-container">
//       <video
//         className="banner-video"
//         src="\images\video.mp4"
        
//         autoPlay
//         loop
//         muted
//         playsInline
//       />
//       <div className="overlay"></div>
//       `<div
//   className="banner-text"
//   style={{
    
//     padding: "40px 60px",
//     borderRadius: "12px",
   
//     maxWidth: "900px",
//     margin: "40px auto",
//     textAlign: "justify",
//     lineHeight: "1.6",
//   }}
// >
//   <p
//     style={{
//       fontFamily: "SF Pro Display, Helvetica, Arial, sans-serif",
//       fontWeight: "700",
//       fontSize: "35px",
//       textAlign: "center",
//       color: "#002b5b",
//       marginBottom: "20px",
//       borderBottom: "2px solid #002b5b",
//       display: "inline-block",
//       paddingBottom: "10px",
//     }}
//   >
//     Sea Fishing
//   </p>
//   <p
//     style={{
//       fontFamily: "Georgia, 'Times New Roman', serif",
//       fontSize: "20px",
//       color: "#333",
//       marginTop: "20px",
//     }}
//   >
//     Sea fishing is one of the oldest and most rewarding forms of fishing,
//     offering adventure, relaxation, and a close connection with the ocean.
//     From the calm coastal waters to the deep blue sea, it provides
//     opportunities to catch a wide variety of fish species.
//   </p>
// </div>
// `
//     </div>
//   );
// };

// export default BannerVideo;



import React, { useEffect } from "react";

const BannerVideo = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .banner-container {
        position: relative;
        width: 100%;
        height: 90vh;
        overflow: hidden;
      }

      .banner-video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transform: scale(1.1);
        transition: transform 8s ease-in-out;
      }

      .banner-container:hover .banner-video {
        transform: scale(1);
      }

      .overlay {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 100%;
        background: linear-gradient(45deg, rgba(0,43,91,0.4) 0%, rgba(22,196,196,0.3) 100%);
        z-index: 1;
      }

      .banner-text-container {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 90%;
        max-width: 900px;
        z-index: 2;
        text-align: center;
      }

      .banner-title {
        font-family: 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif;
        font-weight: 800;
        font-size: 4rem;
        background: linear-gradient(135deg, #ffffff 0%, #16c4c4 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 1.5rem;
        opacity: 0;
        transform: translateY(30px);
        animation: titleReveal 1.2s ease 0.5s forwards;
        text-shadow: 0 4px 8px rgba(0,0,0,0.1);
      }

      .banner-subtitle {
        font-family: 'Georgia', 'Times New Roman', serif;
        font-size: 1.4rem;
        color: #ffffff;
        line-height: 1.6;
        opacity: 0;
        transform: translateY(20px);
        animation: subtitleReveal 1s ease 1s forwards;
        text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        background: rgba(0,43,91,0.1);
        padding: 1rem;
        border-radius: 20px;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255,255,255,0.1);
      }

      @keyframes titleReveal {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes subtitleReveal {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .floating-elements {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        z-index: 1;
      }

      .floating-element {
        position: absolute;
        background: rgba(255,255,255,0.1);
        border-radius: 50%;
        animation: float 6s ease-in-out infinite;
      }

      .floating-element:nth-child(1) {
        width: 80px;
        height: 80px;
        top: 20%;
        left: 10%;
        animation-delay: 0s;
      }

      .floating-element:nth-child(2) {
        width: 120px;
        height: 120px;
        top: 60%;
        right: 10%;
        animation-delay: 2s;
      }

      .floating-element:nth-child(3) {
        width: 60px;
        height: 60px;
        bottom: 20%;
        left: 20%;
        animation-delay: 4s;
      }

      @keyframes float {
        0%, 100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-20px) rotate(180deg);
        }
      }

      @media (max-width: 768px) {
        .banner-container {
          height: 70vh;
          margin-top:95px;
        }

        .banner-title {
          font-size: 2.5rem;
        }

        .banner-subtitle {
          font-size: 1.1rem;
          padding: 1.5rem;
        }
      }

      @media (max-width: 480px) {
        .banner-title {
          font-size: 2rem;
        }

        .banner-subtitle {
          font-size: 1rem;
          padding: 1rem;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="banner-container">
      <video
        className="banner-video"
        src="/images/video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="overlay"></div>
      <div className="floating-elements">
        <div className="floating-element"></div>
        <div className="floating-element"></div>
        <div className="floating-element"></div>
      </div>
      <div className="banner-text-container">
        <h1 className="banner-title">ARK & ASR SEA FOODS</h1>
        {/* <p className="banner-subtitle">
          Experience the freshest catch from the coastal waters of Machilipatnam. 
          We bring authentic Andhra seafood to your doorstep with quality and tradition.
        </p> */}
      </div>
    </div>
  );
};

export default BannerVideo;