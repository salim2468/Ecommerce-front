import React from "react";
import { useToogle } from "../../hooks/useToogle";
import CustomButton from "../CustomButton/CustomButton";
import RatingModal from "../RatingModal/RatingModal";
import { MdOutlineStar } from "react-icons/md";
import RenderStarProps from "../../interfaces/renderStarProps";

const RatingSection: React.FC = () => {
  const [isShown, setIsShown] = useToogle(false);
  const onClose = () => {
    setIsShown();
  };
  return (
    <div className="bg-gray-400 p-2 my-2">
      <div className="flex justify-between">
        <h3 className="font-bold text-m">Rating</h3>
        <CustomButton
          title="Rate"
          onClick={setIsShown}
          buttonType="primarySmall"
        />
      </div>

      <div className="flex items-center">
        <RenderStar total={5} />
        <span className="ms-2 font-bold text-sm">4</span>
      </div>
      <div className="flex">
        <RenderStar total={4} />
        <span className="ms-2 font-bold text-sm">4</span>
      </div>
      <div className="flex">
        <RenderStar total={3} />
        <span className="ms-2 font-bold text-sm">4</span>
      </div>
      <div className="flex">
        <RenderStar total={2} />
        <span className="ms-2 font-bold text-sm">4</span>
      </div>
      <div className="flex">
        <RenderStar total={1} />
        <span className="ms-2 font-bold text-sm">4</span>
      </div>
      {isShown && <RatingModal onClosed={onClose} />}
    </div>
  );
};


const RenderStar: React.FC<RenderStarProps> = ({ total }) => {
  const stars = [];
  for (let i = 0; i < total; i++) {
    stars.push(<MdOutlineStar color="yellow" key={i} />);
  }
  return stars;
};

export default RatingSection;
