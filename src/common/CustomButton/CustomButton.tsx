import React from "react";
import Spinner from "../Spinner/Spinner";
import ButtonProps from "../../interfaces/common/buttonProps";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = "primary",
  buttonSize = "default",
  isDisable = false,
  isLoading = false,
  type = "button",
  style,
}) => {
  const buttonVariants: Record<"primary" | "secondary" | "default", string> = {
    default: `font-medium flex justify-center items-center gap-x-2  ${
      style && style
    }`,
    primary: "text-white bg-gray-800 hover:bg-gray-700",
    secondary:
      "bg-white !text-black border border-gray-50 bg-transparent hover:border-black",
  };
  const size: Record<"small" | "default" | "large", string> = {
    small: "px-4 py-1 w-min text-xs h-6",
    default: "px-8 py-3 text-sm w-full sm:max-w-max sm:min-w-44",
    large: "text-sm py-4 w-full sm:max-w-max sm:min-w-44",
  };
  return (
    <button
      type={type}
      className={`
        ${size[buttonSize]}
        ${buttonVariants["default"]} 
        ${buttonVariants[buttonType]}
        ${(isDisable || isLoading) && "cursor-not-allowed"} 
      `}
      onClick={onClick}
      disabled={isDisable}
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          {icon && icon} {title}
        </>
      )}
    </button>
  );
};

export default CustomButton;
