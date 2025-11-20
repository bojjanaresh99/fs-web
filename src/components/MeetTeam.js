import React, { useEffect } from "react";

const MeetTeam = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .meet-team-container {
        width: 100vw;
        min-height: 76vh;
        display: flex;
        flex-direction: column;
        gap: 60px;
        padding: 40px 20px;
        box-sizing: border-box;
        font-family: Arial, sans-serif;
        background: #fff;
      }

      .team-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 60px;
        flex-wrap: wrap;
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
      }

      .image-section, .text-section {
        flex: 1 1 500px;
        max-width: 600px;
      }

      .image-section img {
        width: 100%;
        height: 430px;
        object-fit: cover;
        border-radius: 16px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
      }

      .text-section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        font-size: 18px;
      }

      .text-highlight {
        background: #eb3d00;
        font-weight: bold;
        display: inline-block;
        padding: 10px 16px;
        margin: 10px 0;
        font-size: 22px;
        border-radius: 6px;
        color: white;
        align-self: flex-start;
      }

      .description {
        color: #333;
        font-size: 17px;
        line-height: 1.8;
        margin-top: 10px;
      }

      @media (max-width: 768px) {
        .team-row {
          flex-direction: column;
          text-align: center;
        }

        .image-section, .text-section {
          max-width: 100%;
        }

        .image-section img {
          height: auto;
          max-height: 320px;
          width: 100%;
          object-fit: cover;
        }

        .text-highlight {
          font-size: 18px;
          padding: 8px 12px;
          align-self: center;
        }

        .description {
          font-size: 15px;
          text-align: justify;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="meet-team-container">
      <div className="team-row">
        <div className="image-section">
          <img src="/images/c.jpg" alt="Chef working" />
        </div>
        <div className="text-section">
          <h3 style={{ marginBottom: "10px" }}>About Us</h3>
          <div className="text-highlight">Meet our amazing team!</div>
          <p className="description">
            Our delicious, healthy and affordable home-cooked meals are hand prepared
            by Tony Lyons, our very own Village Chef. Tony has prepared meals for Meals
            on Wheels for over 20 years in our restaurant-quality commercial kitchen
            in Turramurra.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MeetTeam;
