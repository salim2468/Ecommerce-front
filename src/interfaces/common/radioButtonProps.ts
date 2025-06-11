export default interface CustomRadioButtonProps {
  items: { label: string; value: string }[];
  name: string;
  value: string;
  touched?: boolean;
  isDisabled?: boolean;
  error?: string;
  style?: string;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleBlur?: () => void;
}
