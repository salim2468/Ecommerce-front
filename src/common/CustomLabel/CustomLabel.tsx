import CustomLabelProps from "../../interfaces/common/labelProps";

const CustomLabel: React.FC<CustomLabelProps> = ({label, htmlFor}) => {
  return (
    <label htmlFor={htmlFor} className="text-sm">{label}</label>
  );
};

export default CustomLabel