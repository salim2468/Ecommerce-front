import React from "react";
import Spinner from "../Spinner/Spinner";
import ButtonProps from "../../interfaces/common/buttonProps";

const CustomButton: React.FC<ButtonProps> = ({
  title,
  icon,
  onClick,
  buttonType = "primary",
  isDisable = false,
  isLoading = false,
  type = "button",
  style,
}) => {
  const buttonVariants = {
    default: `font-medium flex justify-center items-center gap-x-2 bg-gray-800 text-white px-4 ${
      style && style
    }`,
    primarySmall: "text-xs py-0 w-min text-xs h-6 hover:bg-gray-700",
    primary:
      "text-sm py-3 text-white hover:bg-gray-700 w-full sm:max-w-max sm:min-w-44",
    primaryLarge:
      "text-sm py-4 hover:bg-gray-700 w-full sm:max-w-max sm:min-w-44",
    secondaryLarge:
      "bg-white !text-black border border-gray-50 bg-transparent hover:border-black py-4 w-full sm:max-w-max sm:min-w-44",
  };
  return (
    <button
      type={type}
      className={`${buttonVariants.default}
        ${
          buttonType === "primary"
            ? buttonVariants.primary
            : buttonType === "primarySmall"
            ? `${buttonVariants.primarySmall}`
            : buttonType === "primaryLarge"
            ? `${buttonVariants.primaryLarge}`
            : buttonVariants.secondaryLarge
        }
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
