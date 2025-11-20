import React, { useEffect, useState } from "react";

const StatsCounter = () => {
  const statsData = [
    { label: "Outlets", target: 147 },
    { label: "Dishes", target: 1000 },
    { label: "Crispies", target: 100 },
  ];

  const [counts, setCounts] = useState(statsData.map(() => 0));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 500);

    statsData.forEach((stat, index) => {
      let start = 0;
      const end = stat.target;
      const duration = 2000;
      const increment = Math.ceil(end / (duration / 30));

      const interval = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(interval);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = start;
          return updated;
        });
      }, 30);
    });

    return () => clearTimeout(showTimer);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: "20px",
        padding: "20px 10px",
        position: "absolute",
        bottom: "20px",
        left: 0,
        right: 0,
        zIndex: 5,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        opacity: visible ? 1 : 0,
        transition: "all 1s ease-out",
      }}
    >
      {statsData.map((stat, index) => (
        <div
          key={stat.label}
          style={{
            minWidth: "120px",
            flex: "1 1 150px",
            background: "rgba(255,255,255,0.9)",
            padding: "20px",
            borderRadius: "16px",
            textAlign: "center",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#E53935",
              marginBottom: "8px",
            }}
          >
            {counts[index]}+
          </div>
          <div style={{ fontSize: "1rem", color: "#333", fontWeight: 500 }}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;
