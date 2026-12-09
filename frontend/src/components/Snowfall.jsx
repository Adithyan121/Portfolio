
import React from "react";
import "./Snowfall.css";

const Snowfall = () => {
  const snowflakes = Array.from({ length: 45 });

  return (
    <div className="snowfall-container" aria-hidden="true">
      {snowflakes.map((_, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 10}s`,
            animationDelay: `${Math.random() * 10}s`,
            opacity: 0.4 + Math.random() * 0.6,
            fontSize: `${5 + Math.random() * 9}px`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
};

export default Snowfall;

