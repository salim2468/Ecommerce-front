export default interface LabelInputProps {
  label: string;
  value: string | number;
  placeholder?: string;
  name?: string;
  type?: string;
  isDisabled?: boolean;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}