import React from "react";

const Button = ({ type = "submit", onClick, className = "", children }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-black btn rounded-sm font-medium border transition-all duration-200 ${className}`}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
