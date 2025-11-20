import React, { useEffect } from "react";
const TasteOptions = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .taste-section {
        text-align: center;
        padding: 40px 20px;
        font-family: 'Arial', sans-serif;
         background-color:#fceed3;
      }
      .taste-title {
        color: #e74c3c;
        font-size: 38px;
        margin-bottom: 10px;
      }
      .taste-subtitle {
        color: black;
        font-size: 16px;
        margin-bottom: 40px;
      }
      .meal-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 30px;
        justify-content: center;
        max-width: 1200px;
        margin: auto;
      //   box-shadow: 4px 2px 10px rgba(0,0,0,0.8);
      // }
      .meal-card {
        background-color:white;
        border-radius: 10px;
        padding: 20px;
         box-shadow: 4px 2px 10px rgba(0,0,0,0.8);
        transition: transform 0.3s ease;
      }
      .meal-card:hover {
        transform: scale(1.03);
      }
      .meal-image {
        width: 265px;
        height: 190px;
        border-radius: 10px;
        margin-bottom: 15px;
      }
      .meal-title {
        font-weight: bold;
        font-size: 18px;
        margin-top: 10px;
        color: #333;
      }

      @media (max-width: 500px) {
        .taste-title {
          font-size: 24px;
        }
        .taste-subtitle {
          font-size: 14px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const meals = [
    { title: "BALANCED",image: "/images/balenced.png"},
    { title: "VEGETARIAN",image: "/images/veg.png" },
    { title: "DIABETIC",image: "/images/diabetic.png"},
    { title: "GLUTEN FREE" ,image: "/images/gluten.png"},
  ];

  return (
    <div className="taste-section">
      <h2 className="taste-title">For every taste</h2>
      <p className="taste-subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris vel
        ullamcorper purus. Fusce vitae ante id elit condimentum tempor.
      </p>
      <div className="meal-grid">
        {meals.map((meal, index) => (
          <div className="meal-card" key={index}>
            <img src={meal.image} alt={meal.title} className="meal-image" />
            <div className="meal-title">{meal.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TasteOptions;
