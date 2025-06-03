export default interface DropdownProps {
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
