import React from "react";
import ButtonProps from "../../interfaces/buttonProps";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = 'primary',
}) => {

  const buttonVariants = {
    default: "text-sm font-medium py-4 rounded flex justify-center items-center gap-x-2 min-w-52",
    primary: "bg-gray-800 text-white hover:bg-gray-700",
    secondary: "bg-white !text-black border border-gray-50 bg-transparent hover:border-black",
    primarySmall: "py-0 px-2 min-w-min text-xs h-6"

  }
  return (
    <button
      className={`${
        buttonVariants.default}
        ${
        buttonType === 'primary'
          ? buttonVariants.primary
          : buttonType === 'primarySmall'
          ? `${buttonVariants.primarySmall} ${buttonVariants.primary}`
          : buttonVariants.secondary
      }`}
      onClick={onClick}
    >
      {icon && <img src={icon} alt="" className="w-4" />}
      {title}
    </button>
  );
};

export default CustomButton;
