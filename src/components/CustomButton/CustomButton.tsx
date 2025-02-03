import React from "react";
import ButtonProps from "../../interfaces/buttonProps";
import Spinner from "../Spinner/Spinner";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = "primary",
  isDisable = false,
  isLoading = false,
  style,
}) => {
  const buttonVariants = {
    default: `font-medium flex justify-center items-center gap-x-2 w-full bg-gray-800 text-white min-w-44 ${
      style && style
    }`,
    primarySmall: "text-xs py-0 px-2 w-min text-xs h-6 hover:bg-gray-700",
    primary: "text-sm py-3 text-white hover:bg-gray-700",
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
        ${(isDisable||isLoading) && "cursor-not-allowed"} 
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
