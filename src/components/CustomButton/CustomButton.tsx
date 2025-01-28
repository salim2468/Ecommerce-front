import React from "react";
import ButtonProps from "../../interfaces/buttonProps";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = "primary",
  isDisable = false,
  style,
}) => {
  const buttonVariants = {
    default: `font-medium rounded flex justify-center items-center gap-x-2 w-full bg-gray-800 text-white ${
      style && style
    }`,
    primarySmall: "text-xs py-0 px-2 w-min text-xs h-6 hover:bg-gray-700",
    primary: "text-sm py-2 text-white hover:bg-gray-700",
    primaryLarge: "text-sm py-4 hover:bg-gray-700",
    secondaryLarge:
      "bg-white !text-black border border-gray-50 bg-transparent hover:border-black py-3",
  };
  return (
    <button
      className={`${buttonVariants.default}
        ${
          buttonType === "primary"
            ? buttonVariants.primary
            : buttonType === "primarySmall"
            ? `${buttonVariants.primarySmall} ${buttonVariants.primary}`
            : buttonType === "primaryLarge"
            ? `${buttonVariants.primaryLarge}`
            : buttonVariants.secondaryLarge
        }
        ${isDisable && 'cursor-not-allowed'} 
      `}
      onClick={onClick}
      disabled={isDisable}
    >
      {icon && icon}
      {title}
    </button>
  );
};

export default CustomButton;
