export default interface InputProps {
  value: string | number;
  placeholder?: string;
  name?: string;
  type?: string;
  isDisabled?: boolean;
  error?: string;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}