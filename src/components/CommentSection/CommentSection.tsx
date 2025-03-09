import { useComments } from "../../hooks/comments";
import Comment from "../../interfaces/comment";
import CommentSectionProps from "../../interfaces/components/commentSectionProps";

const CommentSection: React.FC<CommentSectionProps> = ({ productId }) => {
  const { data } = useComments(productId);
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
    </div>
  );
};

export default CommentSection;
