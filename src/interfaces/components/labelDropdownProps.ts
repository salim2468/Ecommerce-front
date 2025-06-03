export default interface LabelDropdownProps {
  label: string;
  name?: string;
  items: {
    value: string;
    title: string;
  }[];
  isDisabled?: boolean;
  error?: string | null;
  defalutOption?: string;
  handleOnChange: React.ChangeEventHandler<HTMLSelectElement>;
  handleBlur?: React.FocusEventHandler<HTMLSelectElement>;
}
