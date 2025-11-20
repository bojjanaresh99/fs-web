import React, { useEffect, useState } from "react";
import hyderabadImg from "../Images/hyderabad.jpg";
import vijayawadaImg from "../Images/vijayawada.jpg";
import gunturImg from "../Images/guntur.jpg";
import vizagImg from "../Images/vizag.jpg";

const outlets = [
  {
    name: "Hyderabad",
    image: hyderabadImg,
    banner: hyderabadImg,
    description: "Welcome to our Hyderabad outlet. Enjoy authentic taste in the city of pearls.",
  },
  {
    name: "Vijayawada",
    image: vijayawadaImg,
    banner: vijayawadaImg,
    description: "Serving fresh flavors in the heart of Vijayawada. Visit us today!",
  },
  {
    name: "Guntur",
    image: gunturImg,
    banner: gunturImg,
    description: "Hot and spicy dishes await you in our Guntur outlet.",
  },
  {
    name: "Vizag",
    image: vizagImg,
    banner: vizagImg,
    description: "Beach vibes and great food – welcome to Vizag outlet!",
  },
];

const OutletComponent = () => {
  const [selected, setSelected] = useState(outlets[0]);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .outlet-wrapper {
        display: flex;
        flex-wrap: wrap;
        max-width: 1200px;
        margin: auto;
        padding: 20px;
        gap: 20px;
      }

      .outlet-sidebar {
        flex: 1 1 250px;
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .outlet-sidebar-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px;
        border-radius: 10px;
        background-color: #f5f5f5;
        cursor: pointer;
        transition: 0.3s;
        border: 2px solid transparent;
      }

      .outlet-sidebar-item:hover,
      .outlet-sidebar-item.active {
        border-color: #eb3d00;
        background-color: #ffece6;
      }

      .outlet-sidebar-item img {
        width: 50px;
        height: 50px;
        object-fit: cover;
        border-radius: 8px;
      }

      .outlet-content {
        flex: 1 1 60%;
        background-color: #fff;
        border-radius: 10px;
        overflow: hidden;
        box-shadow: 0 0 15px rgba(0,0,0,0.1);
      }

      .outlet-banner {
        width: 100%;
        height: 300px;
        object-fit: cover;
      }

      .outlet-description {
        padding: 20px;
        font-size: 16px;
        color: #333;
      }

      @media (max-width: 768px) {
        .outlet-wrapper {
          flex-direction: column;
        }

        .outlet-sidebar {
          flex-direction: row;
          overflow-x: auto;
        }

        .outlet-sidebar-item {
          flex: 0 0 auto;
        }

        .outlet-content {
          width: 100%;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="outlet-wrapper">
      {/* Left: Filter list */}
      <div className="outlet-sidebar">
        {outlets.map((outlet) => (
          <div
            key={outlet.name}
            className={`outlet-sidebar-item ${
              selected.name === outlet.name ? "active" : ""
            }`}
            onClick={() => setSelected(outlet)}
          >
            <img src={outlet.image} alt={outlet.name} />
            <span>{outlet.name}</span>
          </div>
        ))}
      </div>

      {/* Right: Content area */}
      <div className="outlet-content">
        <img
          src={selected.banner}
          alt={selected.name}
          className="outlet-banner"
        />
        <div className="outlet-description">{selected.description}</div>
      </div>
    </div>
  );
};

export default OutletComponent;
