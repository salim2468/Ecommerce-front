export default interface InputProps {
  value: string | number;
  placeholder?: string;
  name?: string;
  type?: string;
  handleOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}