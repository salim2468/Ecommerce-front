import Spinner from "../../common/Spinner/Spinner";

interface CircularLoaderComponentProps {
  height?: string;
  width?: string;
  containerStyle?: string;
}
const CircularLoaderComponent: React.FC<CircularLoaderComponentProps> = ({
  height,
  width,
  containerStyle = "",
}) => {
  return (
    <div className={`flex justify-center items-center ${containerStyle}`}>
      <Spinner height={height} width={width} />
    </div>
  );
};

export default CircularLoaderComponent;
