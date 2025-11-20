import React, { useEffect } from "react";
import bannerImage from "../Images/Grocries/outlet banner.jpg";

const OutletBanner = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .banner-wrapper {
        height: 100vh;
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 10px;
        box-sizing: border-box;
        background-color: #f5f5f5;
      }

      .banner {
        position: relative;
        width: 100%;
        max-width: 1300px;
        height: 100%;
        border-radius: 20px;
        overflow: hidden;
        // box-shadow: 0 0 20px rgba(0, 0, 0, 0.6);
      }

      .banner img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .banner-text {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        text-align: center;
        color: white;
        opacity: 0;
        animation: fadeIn 2s ease forwards;
      }

      .banner-text h1 {
        font-size: 3rem;
        margin: 0;
        font-weight: bold;
        // text-shadow: 2px 2px 4px rgba(0,0,0,0.6);
      }

      .banner-text p {
        font-size: 1.2rem;
        margin-top: 10px;
        // text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
      }

      @keyframes fadeIn {
        to {
          opacity: 1;
        }
      }

      @media (max-width: 768px) {
        .banner-text h1 {
          font-size: 2rem;
        }

        .banner-text p {
          font-size: 1rem;
        }
      }

      @media (max-width: 480px) {
        .banner-text h1 {
          font-size: 1.5rem;
        }

        .banner-text p {
          font-size: 0.9rem;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="banner-wrapper">
      <div className="banner">
        <img src={bannerImage} alt="Banner" />
        <div className="banner-text">
          <h1>Welcome to HFC</h1>
          <p>Experience the taste of tradition and innovation</p>
        </div>
      </div>
    </div>
  );
};

export default OutletBanner;
