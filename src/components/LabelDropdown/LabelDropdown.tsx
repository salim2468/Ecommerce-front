import CustomDropdown from "../../common/CustomDropdown/CustomDropdown";
import CustomLabel from "../../common/CustomLabel/CustomLabel";
import LabelDropdownProps from "../../interfaces/components/labelDropdownProps";

const LabelDropdown: React.FC<LabelDropdownProps> = ({
  label,
  name,
  items,
  isDisabled = false,
  error,
  defalutOption,
  handleOnChange,
  handleBlur,
}) => {
  return (
    <div className="flex flex-col">
      <CustomLabel label={label} htmlFor={name} />
      <CustomDropdown
        items={items}
        isDisabled={isDisabled}
        handleOnChange={handleOnChange}
        handleBlur={handleBlur}
        error={error}
        defalutOption={defalutOption}
      />
    </div>
  );
};

export default LabelDropdown;
