export default interface LabelInputProps {
  label: string;
  value?: string | number;
  placeholder?: string;
  name?: string;
  type?: string;
  isDisabled?: boolean;
  error?: string | null;
  style?: string | null;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}
