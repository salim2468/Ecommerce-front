import DropdownProps from "../../interfaces/common/dropdownProps";

const CustomDropdown: React.FC<DropdownProps> = ({
  items,
  isDisabled = false,
  error,
  defalutOption = 'Select Action',
  handleOnChange,
  handleBlur,
}) => {
  return (
    <div className="w-full h-min resize-none flex flex-col">
      <select
        name="group_action"
        id="group_action"
        className="bg-white border border-gray-400 w-full h-min text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 disabled:opacity-40 hover:cursor-pointer"
        disabled={isDisabled}
        onChange={handleOnChange}
        onBlur={handleBlur}
      >
        <option value="">{defalutOption}</option>
        {items.map((item) => (
          <option value={item.value} key={item.title}>
            {item.title}
          </option>
        ))}
      </select>
      <span className="text-xs text-red-500">{error && error}</span>
    </div>
  );
};

export default CustomDropdown;
