import InputProps from "../../interfaces/common/inputProps";

const CustomInput: React.FC<InputProps> = ({
  value,
  placeholder,
  name,
  type = "text",
  isDisabled = false,
  handleOnChange,
}) => {
  return (
    <input
      type={type}
      className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 mb-5 disabled:opacity-40"
      placeholder={placeholder}
      name={name}
      value={value}
      disabled={isDisabled}
      onChange={(e) => handleOnChange(e)}
    />
  );
};

export default CustomInput;
