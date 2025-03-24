interface ErrorTextProps {
  text?: string;
}
const ErrorText: React.FC<ErrorTextProps> = ({ text }) => {
  return <span className="text-red-400 text-xs">{text}</span>;
};

export default ErrorText;
