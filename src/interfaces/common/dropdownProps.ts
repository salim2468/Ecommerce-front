export default interface DropdownProps {
  items: {
    value: string;
    title: string;
  }[];
  isDisabled?: boolean;
  error?: string | null;
  handleOnChange: React.ChangeEventHandler<HTMLSelectElement>;
  handleBlur?: React.FocusEventHandler<HTMLSelectElement>;
}
