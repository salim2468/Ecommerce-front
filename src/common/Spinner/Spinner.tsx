interface SpinnerProps {
  height?: string;
  width?: string;
}
const Spinner:React.FC<SpinnerProps> = ({height='h-5', width='w-5'}) => {
  return (<svg
    className={`animate-spin border-4 border-t-gray-400 border-r-gray-400 border-gray-800 rounded-full ${height} ${width}`}
    viewBox="0 0 24 24"
  ></svg>
  );
}

export default Spinner;
