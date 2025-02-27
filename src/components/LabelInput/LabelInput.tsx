import CustomInput from "../../common/CustomInput/CustomInput";
import CustomLabel from "../../common/CustomLabel/CustomLabel";
import LabelInputProps from "../../interfaces/components/labelInputProps";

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
      <CustomInput
         type={type}
         placeholder={placeholder}
         name={name}
         value={value}
         handleOnChange={(e) => handleOnChange(e)}
      />
    </div>
  );
};

export default LabelInput;
