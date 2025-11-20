



import React, { useEffect } from "react";

const chefs = [
  {
    name: "John",
    role: "Junior Chef",
    image: "/images/cheff1.jpg",
  },
  {
    name: "Warner",
    role: "Senior Chef",
    image: "/images/cheff2.jpg",
  },
  {
    name: "Selena",
    role: "Junior Chef",
    image: "/images/cheff3.jpeg",
  },
  {
    name: "Markram",
    role: "Junior Chef",
    image: "/images/cheff4.webp",
  },
];

const Experts = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .expert-chefs-container {
        padding: 40px 20px;
        background-color: #fce9e5;
        text-align: center;
      }

      .title-section h3 {
        color: #f88c8c;
        letter-spacing: 4px;
        font-size: 12px;
        margin: 0;
      }

      .title-section h1 {
        font-size: 28px;
        margin: 10px 0 30px;
        font-weight: bold;
        color: #111;
      }

      .chefs-grid {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 30px;
      }

      .chef-card {
        background: white;
        border-radius: 20px;
        width: 240px;
        padding: 25px;
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        position: relative;
        transition: transform 0.3s ease;
      }

      .chef-card:hover {
        transform: scale(1.05);
      }

      .chef-card img {
        width: 100%;
        height: 180px;
        object-fit: cover;
        border-radius: 50%;
        background-color: #eee;
      }

      .linkedin-icon {
        position:absolute;
        bottom: 20px;
        right: 20px;
        background: white;
        border-radius: 50%;
        padding: 8px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
      }

      .linkedin-icon img {
        width: 20px;
        height: 20px;
      }

      @media (max-width: 600px) {
        .chef-card {
          width: 150px;
          padding: 15px;
        }

        .chef-card img {
          height: 140px;
        }
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div className="expert-chefs-container">
      <div className="title-section">
        <h3>EXPERT CHEFS</h3>
        <h1>Let's meet the expert.</h1>
      </div>
      <div className="chefs-grid">
        {chefs.map((chef, index) => (
          <div className="chef-card" key={index}>
            <img src={chef.image} alt={chef.name} />
            
            <h3>{chef.name}</h3>
            <p>{chef.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experts;
