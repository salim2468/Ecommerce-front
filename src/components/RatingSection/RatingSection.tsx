import React from "react";
import { useToogle } from "../../hooks/useToogle";
import RatingModal from "../RatingModal/RatingModal";
import { MdOutlineStar } from "react-icons/md";
import CustomButton from "../../common/CustomButton/CustomButton";
import RatingSectionProps from "../../interfaces/components/ratingSectionProps";
import RenderStarProps from "../../interfaces/components/renderStarProps";

const RatingSection: React.FC<RatingSectionProps> = ({ rating }) => {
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
      <div className="flex justify-start">
        <div className="flex items-center my-3 pr-8 border-r">
          <span className="text-6xl mr-2 font-light">{ Number(rating?.average).toFixed(1) ?? 0}</span>
          <MdOutlineStar color="yellow" size={30} />
        </div>
        <div className="pl-8">
          <div className="flex items-center">
            <RenderStar total={5} />
            <span className="ms-2 font-bold text-sm">{rating?.rating['5'] ?? 0}</span>
          </div>
          <div className="flex">
            <RenderStar total={4} />
            <span className="ms-2 font-bold text-sm">{rating?.rating['4'] ?? 0}</span>
          </div>
          <div className="flex">
            <RenderStar total={3} />
            <span className="ms-2 font-bold text-sm">{rating?.rating['3'] ?? 0}</span>
          </div>
          <div className="flex">
            <RenderStar total={2} />
            <span className="ms-2 font-bold text-sm">{rating?.rating['2'] ?? 0}</span>
          </div>
          <div className="flex">
            <RenderStar total={1} />
            <span className="ms-2 font-bold text-sm">{rating?.rating['1'] ?? 0}</span>
          </div>
        </div>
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
