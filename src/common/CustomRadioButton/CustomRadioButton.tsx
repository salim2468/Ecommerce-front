import React from "react";
import CustomLabel from "../CustomLabel/CustomLabel";
import CustomRadioButtonProps from "../../interfaces/common/radioButtonProps";

const CustomRadioButton: React.FC<CustomRadioButtonProps> = ({
  items,
  name,
  value,
  touched,
  isDisabled = false,
  error,
  style = "mb-4",
  handleOnChange,
  handleBlur,
}) => {
  return (
    <div
      className={`w-full h-min resize-none flex flex-col gap-y-2 items-start ${style}`}
    >
      <CustomLabel label="Visisbility" htmlFor="" />
      {items.map((item) => (
        <label
          htmlFor={item.label}
          className="flex items-center gap-x-2 cursor-pointer"
          key={item.label}
        >
          <input
            id={item.label}
            type="radio"
            name={name}
            value={item.value}
            checked={item.value === value}
            className="bg-white border border-gray-400 w-full h-min text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 disabled:opacity-40 cursor-pointer"
            disabled={isDisabled}
            onBlur={handleBlur}
            onChange={(e) => handleOnChange(e)}
          />
          <span className="text-sm">{item.label}</span>
        </label>
      ))}
      {touched && error && (
        <span className="text-xs text-red-500">{error}</span>
      )}
    </div>
  );
};
export default CustomRadioButton;
