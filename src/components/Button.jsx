// Button.jsx
import React from "react";

const Button = ({ text = "Button", handleClick = () => {}, disabled = false }) => {
  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`f6 link dim br2 ph3 pv2 mb2 dib ba pointer ${disabled ? "o-50" : ""}`}
      style={{ cursor: disabled ? "not-allowed" : "pointer" }}
    >
      {text}
    </button>
  );
};

export default Button;
