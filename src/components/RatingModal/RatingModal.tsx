import { MdOutlineClose } from "react-icons/md";
import { MdOutlineStar } from "react-icons/md";
import RatingModalProps from "../../interfaces/components/ratingModalProps";

const RatingModal: React.FC<RatingModalProps> = ({ onClosed }) => {
  const rate = [1, 2, 3, 4, 5];
  const handleOnClick = (rate: number) => {
    console.log(rate);
  };
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-gray-200 rounded-sm shadow-lg w-96 p-3 relative">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold">Rating</h3>
          <div className="cursor-pointer" onClick={onClosed}>
            <MdOutlineClose />
          </div>
        </div>
        <p className="text-sm">Please, Rate the product.</p>
        <div className="flex gap-x-2 cursor-pointer">
          {rate.map((item) => (
            <MdOutlineStar
              size={30}
              key={item}
              onClick={() => handleOnClick(item)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RatingModal;
