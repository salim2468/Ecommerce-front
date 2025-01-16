import React from "react";
import ButtonProps from "../../interfaces/buttonProps";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = 1,
}) => {
  return (
    <button
      className={`bg-gray-800 text-white text-sm font-medium py-4 rounded flex justify-center items-center gap-x-2 min-w-52 ${
        buttonType === 2
          ? "bg-white !text-black border border-gray-50 bg-transparent hover:border-black"
          : "hover:bg-gray-700"
      }`}
      onClick={onClick}
    >
      {icon && <img src={icon} alt="" className="w-4" />}
      {title}
    </button>
  );
};

export default CustomButton;
