import InputProps from "../../interfaces/common/inputProps";

const CustomInput: React.FC<InputProps> = ({
  value,
  placeholder,
  name,
  type = "text",
  isDisabled = false,
  error,
  style = "mb-4",
  handleOnChange,
  handleBlur,
}) => {
  return (
    <div className={`w-full h-min resize-none flex flex-col ${style}`}>
      <input
        type={type}
        className="bg-white border border-gray-400 w-full h-min text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 disabled:opacity-40"
        placeholder={placeholder}
        name={name}
        value={value}
        disabled={isDisabled}
        onBlur={handleBlur}
        onChange={(e) => handleOnChange(e)}
      />
      <span className="text-xs text-red-500">{error && error}</span>
    </div>
  );
};

export default CustomInput;
