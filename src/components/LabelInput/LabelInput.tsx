import CustomLabel from "../../common/CustomLabel/CustomLabel";
import LabelInputProps from "../../interfaces/labelInputProps";

const LabelInput: React.FC<LabelInputProps> = ({
  label,
  value,
  placeholder,
  name,
  type = "text",
  handleOnChange,
}) => {
  return (
    <div className="flex flex-col">
      <CustomLabel label={label} htmlFor={name}/>
      <input
        type={type}
        className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 mb-5"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={(e) => handleOnChange(e)}
      />
    </div>
  );
};

export default LabelInput;
