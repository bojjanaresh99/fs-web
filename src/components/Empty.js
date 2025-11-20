import React, { useEffect } from "react";
const Empty = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .manifesto-container {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        padding: 40px;
        font-family: Arial, sans-serif;
        gap: 40px;
        flex-wrap: wrap;
      }

      .manifesto-image {
        flex: 1 1 300px;
        max-width: 500px;
        text-align: center;
      }

      .manifesto-image img {
        width: 430px;
        height: 430px;
        border-radius: 10px;
        margin:-22px 70px 33px -32px;
      }

      .manifesto-text {
        flex: 1 1 300px;
        max-width: 600px;
      }

      .manifesto-text h2 {
        color: #e74c3c;
        font-family: 'Cursive', sans-serif;
        font-size: 36px;
        margin-bottom: 10px;
      }

      .manifesto-text h3 {
        color: #333;
        font-size: 22px;
        font-weight: bold;
        margin-bottom: 20px;
      }

      .manifesto-text p {
        font-size: 16px;
        line-height: 1.7;
        color: #555;
        margin-bottom: 15px;
      }

      @media (max-width: 768px) {
        .manifesto-container {
          flex-direction: column;
          padding: 20px;
        }

        .manifesto-text h2 {
          text-align: center;
        }

        .manifesto-text h3 {
          text-align: center;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="manifesto-container">
      <div className="manifesto-image">
        <img src="/images/cooking.png" alt="Happy person" />
      </div>
      <div className="manifesto-text">
        <h2>Manifesto</h2>
        <h3>AT WE CHEF, WE WANT MEALS THAT FOLLOW ONE ANOTHER AND ARE NOT THE SAME</h3>
        <p>We like a cuisine that titillates, meals where laughter covers the sound of forks and where French gastronomy plays the big roles. Above all, we like to enjoy fresh produce, where vitamins are part of the package, and when it's seasonal as well. In short, when health food gets stuck in the mix.</p>
        <p>That's why in our country beans go from top to bottom with pecorino, vegetable roasts crunch under the canines, and carrots disguise themselves as carbonara pasta.</p>
        <p>The key to getting these feasts under your teeth? The homemade, or in other words: time. And because our lives are also running at a hundred miles an hour, we know you don't have that much.</p>
        
      </div>
    </div>
  );
};

export default Empty;
