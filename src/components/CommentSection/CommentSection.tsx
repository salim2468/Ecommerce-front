import { useQueryClient } from "@tanstack/react-query";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useComments, useCreateComment } from "../../hooks/comments";
import Comment from "../../interfaces/comment";
import CommentSectionProps from "../../interfaces/components/commentSectionProps";
import { useState } from "react";

const CommentSection: React.FC<CommentSectionProps> = ({ productId }) => {
  const queryClient = useQueryClient();
  const { data } = useComments(productId);
  const [newComment, setNewComment] = useState({
    product_id: productId,
    comment: "",
    user_id: 1,
  });
  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["comments"] });
    console.log("Product added successfully");
    setNewComment({ ...newComment, comment: "" });
  };
  const onError = (error: unknown) => {
    console.error("Error adding product:", error);
  };
  const { mutate } = useCreateComment(onSuccess, onError);

  const handleFiledChange = (e: any) => {
    const comment = e.target.value;
    setNewComment({ ...newComment, comment: comment });
  };

  const handleAddComment = () => {
    mutate(newComment);
  };
  return (
    <div>
      <h3 className="font-bold text-m">Comment</h3>
      {data?.data.map((item: Comment) => (
        <div className="flex my-4 pb-2 border-b border-gray-400" key={item.id}>
          <div className="rounded-full w-8 h-8 bg-black mr-2"></div>
          <div className="w-full">
            <div className="flex justify-between">
              <p className="text-xs font-semibold">{item?.user?.name}</p>
              <p className="text-xs font-medium">({item.created_at})</p>
            </div>
            <p className="text-xs">{item.comment}</p>
          </div>
        </div>
      ))}
      <div className="flex flex-col bg-gray-400 py-4 px-2 my-4">
        <textarea
          rows={4}
          maxLength={200}
          value={newComment.comment}
          onChange={handleFiledChange}
          className="bg-gray-200 text-xs flex-1 focus:outline focus:outline-0 resize-none p-2	mb-2"
          placeholder="Enter your comment"
        />
        <div className="flex flex-row-reverse">
          <CustomButton
            title="Send"
            onClick={handleAddComment}
            buttonType="primarySmall"
          />
        </div>
      </div>
    </div>
  );
};

export default CommentSection;
