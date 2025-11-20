import React, { useEffect } from "react";

const RecipeSections = () => {
  const sections = [
    {
      title: "South Indian Recipes",
      desc: "South Indian recipes are renowned for their rich flavors, vibrant colors, and diverse ingredients. Rooted in the culinary traditions of states like Tamil Nadu, Kerala, Andhra Pradesh, Telangana, and Karnataka, these dishes often feature rice, lentils, coconut, and a variety of spices. Breakfast staples such as idli, dosa, and upma are beloved for their simplicity and nutritional value, while meals like sambar, rasam, and avial offer hearty, tangy flavors. Coconut chutneys, spicy pickles, and crispy papadams often accompany the dishes, adding depth and variety. South Indian cuisine is not only delicious but also celebrates a balance of taste, health, and tradition.",
      img: "/images/south.png",
    },
    {
      title: "North Indian Recipes",
      desc: "North Indian recipes are known for their rich, hearty flavors and generous use of spices, dairy, and ghee. This cuisine showcases a variety of dishes such as butter chicken, palak paneer, chole, rajma, and an array of breads like naan, paratha, and roti. Influenced by Mughal culinary traditions, many North Indian dishes feature creamy gravies, aromatic spice blends like garam masala, and slow-cooked techniques that enhance depth and flavor. Yogurt, cream, and nuts are commonly used to enrich textures, while tandoori cooking imparts a distinct smoky aroma. Whether vegetarian or non-vegetarian, North Indian food offers a satisfying and indulgent culinary experience.",
      img: "/images/north.png",
    },
    {
      title: "Bakery Items",
      desc: "Bakery items bring the joy of freshly baked treats to your table—from soft and fluffy breads to decadent cakes, cookies, muffins, and pastries. Whether sweet or savory, baked goods are crafted with precision and care, offering a perfect blend of texture, taste, and aroma. Ideal for breakfast, snacks, or celebrations, bakery items delight people of all ages.",
      img: "/images/cake (2).png",
    },
  ];

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .recipe-container {
        width: 100%;
        padding: 40px 20px;
        background-color:#f3fbd4;
      }

      .recipe-row {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 60px;
        flex-wrap: wrap;
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
      }

      .recipe-row.show {
        opacity: 1;
        transform: translateY(0);
      }

      .recipe-img {
        flex: 1 1 300px;
        max-width: 400px;
        padding: 10px;
        text-align: center;
      }

      .recipe-img img {
        width: 100%;
        border-radius: 12px;
      }

      .recipe-text {
        flex: 1 1 300px;
        max-width: 500px;
        padding: 10px 20px;
      }

      .recipe-text h3 {
        font-size: 26px;
        margin-bottom: 10px;
        color: #b87333;
      }

      .recipe-text p {
        font-size: 16px;
        color: black;
        line-height: 1.6;
        text-align: justify;
      }

      @media (max-width: 768px) {
        .recipe-row {
          flex-direction: column !important;
          text-align: center;
        }

        .recipe-text {
          padding: 10px;
        }

        .recipe-text p {
          text-align: center;
        }
      }
    `;
    document.head.appendChild(style);

    const rows = document.querySelectorAll(".recipe-row");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );

    rows.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="recipe-container">
      {sections.map((item, index) => (
        <div
          className="recipe-row"
          key={index}
          style={{
            flexDirection: index % 2 === 0 ? "row" : "row-reverse",
          }}
        >
          <div className="recipe-img">
            <img src={item.img} alt={item.title} />
          </div>
          <div className="recipe-text">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeSections;
