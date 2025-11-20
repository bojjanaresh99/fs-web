import React, { useEffect, useState, useRef } from "react";

const Staff = () => {
  const facultyList = [
    {
      name: "Dr.(Chef) Zubin D'souza",
      title: "Dean - Culinary Studies",
      desc: "Former Executive Chef at Oberoi Hotels, with over two decades hospitality brands.",
      img: process.env.PUBLIC_URL + "/images/cheff02.jpg",
    },
    {
      name: "Chef Babu Nagarajan",
      title: "Director - Culinary Studies & Program",
      desc: "Extensive experience as blending education and culinary leadership across global brands.",
      img: process.env.PUBLIC_URL + "/images/cheff03.jpg",
    },
    {
      name: "Chef Neha Reddy",
      title: "Nutrition Specialist",
      desc: "Blending nutrition with gourmet cooking.",
      img: process.env.PUBLIC_URL + "/images/cheff01.jpg",
    },
  ];

  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % facultyList.length);
    }, 3000);

    return () => clearInterval(intervalRef.current);
  }, [facultyList.length]);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .faculty-carousel {
        position: relative;
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        overflow: hidden;
        padding: 30px 15px;
        text-align: center;
        min-height: 400px;
        border-top: 3px solid #eb3d00;
        box-sizing: border-box;
      }

      .faculty-carousel h2 {
        font-size: 32px;
        margin-bottom: 30px;
        color: black;
      }

      .carousel-wrapper {
        width: 100%;
        overflow: hidden;
      }

      .carousel-track {
        display: flex;
        transition: transform 0.6s ease-in-out;
        width: 100%;
      }

      .faculty-card {
        min-width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 10px;
      }

      .faculty-img {
        flex: 1;
        max-width: 180px;
        border-radius: 10px;
        overflow: hidden;
        margin-right: 20px;
      }

      .faculty-img img {
        width: 100%;
        height: auto;
        border-radius: 10px;
      }

      .faculty-info {
        flex: 2;
        text-align: left;
      }

      .faculty-info h3 {
        margin: 0;
        font-size: 22px;
        color: #eb3d00;
      }

      .faculty-info h4 {
        margin: 10px 0;
        font-size: 18px;
        color: black;
      }

      .faculty-info p {
        font-size: 18px;
        color: black;
        line-height: 1.6;
      }

      .name-underline {
        height: 2px;
        width: 100%;
        max-width: 700px;
        background-color: black;
        margin: 10px 0;
      }

      @media (max-width: 1024px) {
        .faculty-carousel {
          padding: 30px 10px;
        }
      }

      @media (max-width: 768px) {
        .faculty-card {
          flex-direction: column;
          text-align: center;
          padding: 10px;
        }

        .faculty-img {
          margin: 0 auto 15px;
          max-width: 160px;
        }

        .faculty-info {
          text-align: center;
        }

        .faculty-carousel h2 {
          font-size: 22px;
        }

        .faculty-info h3 {
          font-size: 18px;
        }

        .faculty-info h4 {
          font-size: 14px;
        }

        .faculty-info p {
          font-size: 14px;
        }

        .name-underline {
          max-width: 300px;
        }
      }

      @media (max-width: 480px) {
        .faculty-carousel {
          padding: 20px 10px;
        }

        .faculty-img {
          max-width: 120px;
        }

        .faculty-info h3 {
          font-size: 16px;
        }

        .faculty-info h4 {
          font-size: 13px;
        }

        .faculty-info p {
          font-size: 13px;
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="faculty-carousel">
      <h2>Meet Our Team</h2>
      <div className="carousel-wrapper">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {facultyList.map((faculty, i) => (
            <div key={i} className="faculty-card">
              <div className="faculty-img">
                <img src={faculty.img} alt={faculty.name} />
              </div>
              <div className="faculty-info">
                <h3>{faculty.name}</h3>
                <div className="name-underline"></div>
                <h4>{faculty.title}</h4>
                <p>{faculty.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Staff;
