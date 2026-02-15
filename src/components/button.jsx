import React from "react";

const Button = ({ text, link, isOutLine }) => {
  return (
    <a
      href={link}
      className={`px-2 py-2 rounded-lg font-semibold text-lg ${
        isOutLine ? "border border-blue-700 text-blue-700" : "bg-blue-700 text-white hover:bg-blue-800 "
      }`}
    >
      {text}
    </a>
  );
};

export default Button;