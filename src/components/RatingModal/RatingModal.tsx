import { MdOutlineClose, MdOutlineFeedback } from "react-icons/md";
import { MdOutlineStar } from "react-icons/md";
import RatingModalProps from "../../interfaces/components/ratingModalProps";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useState } from "react";
import { useCreateComment } from "../../hooks/comments";

const rateList = [1, 2, 3, 4, 5];
const RatingModal: React.FC<RatingModalProps> = ({ productId, onClosed }) => {
  const [review, setReview] = useState<{
    product_id: number;
    comment: string;
    user_id: number;
    rating: number;
  }>({
    product_id: productId,
    comment: "",
    user_id: 1,
    rating: 0,
  });
  const { mutate } = useCreateComment(
    () => {},
    () => {}
  );

  const handleRateClicked = (rating: number) => {
    setReview((prev) => ({ ...prev, rating }));
  };

  const handleFiledChange = (e: any) => {
    const comment = e.target.value;
    setReview((prev) => ({ ...prev, comment }));
  };

  const handleAddComment = () => {
    if (review.rating != 0 && review.comment !== "") {
      mutate(review);
    }
    alert("Select star and write comment");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-gray-200 rounded-sm shadow-lg w-96 p-3 relative">
        <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-300">
          <div className="flex items-center gap-2">
            <MdOutlineFeedback size={18} />
            <h3 className="font-bold">
              Review product (product id: {productId})
            </h3>
          </div>
          <div className="cursor-pointer" onClick={onClosed}>
            <MdOutlineClose />
          </div>
        </div>
        <p className="text-sm text-center">Please, Rate the product.</p>
        <div className="flex gap-x-2 justify-center cursor-pointer">
          {rateList.map((item) => (
            <MdOutlineStar
              size={30}
              key={item}
              color={review.rating === item ? "orange" : "gray"}
              onClick={() => handleRateClicked(item)}
            />
          ))}
        </div>
        <div className="flex flex-col bg-gray-400 py-4 px-2 my-4">
          <textarea
            rows={4}
            maxLength={200}
            value={review.comment}
            onChange={handleFiledChange}
            className="bg-gray-200 text-xs flex-1 focus:outline focus:outline-0 resize-none p-2	mb-2"
            placeholder="Enter your comment"
          />
          <div className="flex flex-row-reverse">
            <CustomButton
              title="Submit"
              onClick={handleAddComment}
              buttonType="primary"
              buttonSize="small"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingModal;
