import React from "react";
import "./Button.css";

const Button = ({ children, ...props }) => {
  return (
    <button className="custom-button px-4 py-2" {...props}>
      {children}
    </button>
  );
};

export default Button;