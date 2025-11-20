


import React, { useEffect, useState, useRef } from "react";
import faqLeftImage from "../Images/faq.png";

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const faqRefs = useRef([]);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      .faq-section {
        width: 100%;
        padding: 70px 20px;
        box-sizing: border-box;
        display: flex;
        justify-content: center;
        background-color: #eb3d00;
      }

      .faq-container {
        max-width: 1200px;
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 40px;
      }

      .faq-left, .faq-right {
        flex: 1 1 45%;
      }

      .faq-left h2 {
        font-size: 28px;
        margin-bottom: 15px;
        color: white;
      }

      .faq-left p {
        font-size: 18px;
        color: white;
        margin-bottom: 20px;
        text-align:justify;
      }

      .faq-left-image {
        width: 200px;
        height: 200px;
        margin-top: 10px;
        border-radius: 8px;
        object-fit: contain;
      }

      .accordion-item {
        background-color: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        margin-bottom: 10px;
        overflow: hidden;
        transition: all 0.3s ease;
      }

      .accordion-header {
        padding: 15px 20px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        background: linear-gradient(90deg, rgb(255, 249, 171), rgb(255, 249, 171));
        color: black;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .accordion-header.inactive {
        background: #f0f0f0;
        color: black;
      }

      .accordion-icon {
        font-size: 18px;
        margin-left: 10px;
      }

      .accordion-content {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.4s ease, padding 0.4s ease;
        padding: 0 20px;
        font-size: 15px;
        color: black;
        text-align:justify;
      }

      .accordion-content.active {
        padding: 15px 20px;
        max-height: 500px;
        align-items: justify;
      }

      @media (max-width: 992px) {
        .faq-container {
          gap: 30px;
        }
        .faq-left, .faq-right {
          flex: 1 1 100%;
        }
      }

      @media (max-width: 768px) {
        .faq-section {
          padding: 50px 15px;
        }

        .faq-left h2 {
          font-size: 24px;
        }

        .faq-left p {
          font-size: 16px;
          text-align:justify;
        }

        .faq-left-image {
          width: 150px;
          height: 150px;
        }

        .accordion-header {
          font-size: 15px;
        }

        .accordion-content {
          font-size: 14px;
          text-align:justify;
        }
      }

      @media (max-width: 480px) {
        .faq-left h2 {
          font-size: 22px;
        }

        .faq-left p {
          font-size: 15px;
          text-align:justify;
        }

        .accordion-header {
          font-size: 14px;
        }

        .accordion-content {
          font-size: 13px;
          text-align:justify;
        }
      }

      /* Scroll Animation */
      .fade-up {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.6s ease;
      }

      .fade-up-visible {
        opacity: 1;
        transform: translateY(0);
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.2 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-up-visible");
        }
      });
    }, observerOptions);

    faqRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const faqs = [
    {
      question: "What is HFC Franchise?",
      answer:
        "The HFC Franchise is an opportunity to partner with one of the fastest-growing fried chicken brands. It allows entrepreneurs to open and operate their own HFC outlet, serving our signature range of delicious fried chicken, burgers, and other fast-food items, while benefiting from our established brand reputation and support system.",
    },
    {
      question: "Who can become a Franchise Partner?",
      answer:
        "Anyone passionate about the food and hospitality industry, with the right investment capacity and dedication to maintaining quality standards, can become an HFC Franchise Partner. Whether you’re an experienced restaurateur or a first-time entrepreneur, our team will support you at every step.",
    },
    {
      question: "Will Training be provided?",
      answer:
        "Yes, comprehensive training will be provided to all franchise partners. This includes operational procedures, food preparation techniques, hygiene and safety standards, staff management, and customer service. We ensure you're fully prepared to run your outlet smoothly and successfully.",
    },
    {
      question: "What is the tenure of agreement?",
      answer:
        "The standard tenure for an HFC Franchise agreement is typically 5 years, with the option for renewal upon mutual consent. The agreement will clearly outline the terms, conditions, and renewal procedures to ensure transparency and long-term partnership.",
    },
    {
      question: "What infrastructure is needed to set up a store?",
      answer:
        "An ideal HFC outlet requires a minimum space of 300 to 800 square feet, along with essential kitchen equipment, storage facilities, and customer seating (if dine-in is planned). Our team will assist you with layout design, setup guidelines, and equipment specifications to meet HFC brand standards.",
    },
  ];

  return (
    <section className="faq-section">
      <div className="faq-container">
        {/* Left Side */}
        <div className="faq-left">
          <img
            src={faqLeftImage}
            alt="FAQ Left Side"
            className="faq-left-image"
          />
          <h2>Question About Us</h2>
          <p>
            Have queries? We’ve answered some of the most common questions about
            our products and services below.
          </p>
        </div>

        {/* Right Side - Accordion */}
        <div className="faq-right">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => (faqRefs.current[index] = el)}
              className="accordion-item fade-up"
            >
              <div
                className={`accordion-header ${
                  activeIndex === index ? "" : "inactive"
                }`}
                onClick={() => toggleAccordion(index)}
              >
                {faq.question}
                <span className="accordion-icon">
                  {activeIndex === index ? "▲" : "▼"}
                </span>
              </div>
              <div
                className={`accordion-content ${
                  activeIndex === index ? "active" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
