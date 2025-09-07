import React from "react";
import "./Input.css";

const Input = ({ label, ...props }) => {
  return (
    <input
      className="custom-input p-2 w-full"
      placeholder={label}
      {...props}
    />
  );
};

export default Input;
