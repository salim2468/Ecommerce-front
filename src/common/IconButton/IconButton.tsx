import IconButtonProps from "../../interfaces/common/iconButtonProps";

const IconButton: React.FC<IconButtonProps> = ({ icon, handleClick }) => {
  return (
    <div
      className="h-full w-full p-2 rounded-full hover:cursor-pointer bg-gray-800 hover:bg-gray-700"
      onClick={handleClick}
    >
      {icon}
    </div>
  );
};

export default IconButton;
