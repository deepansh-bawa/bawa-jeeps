import React from "react";
import jeepLogo from "../images/bawa-jeep-logo.jpg";
import "./AnimatedLogo.css";

const AnimatedLogo = () => {
  return (
    <div className="jeep-animation-wrapper">
      <img src={jeepLogo} alt="Bawa Jeeps" className="animated-jeep" />
    </div>
  );
};

export default AnimatedLogo;
