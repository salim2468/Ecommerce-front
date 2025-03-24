import InputProps from "../../interfaces/common/inputProps";

const CustomInput: React.FC<InputProps> = ({
  value,
  placeholder,
  name,
  type = "text",
  isDisabled = false,
  error,
  handleOnChange,
}) => {
  return (
    <div
    className="min-w-full min-h-100% resize-none mb-5 flex flex-col bg-green-300"
    >
      <input
        type={type}
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 disabled:opacity-40"
        placeholder={placeholder}
        name={name}
        value={value}
        disabled={isDisabled}
        onChange={(e) => handleOnChange(e)}
      />
      <span className="text-xs text-red-400">{error && error}</span>
    </div>
  );
};

export default CustomInput;
