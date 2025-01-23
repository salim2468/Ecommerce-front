import CustomButton from "../CustomButton/CustomButton";


const CommentSection: React.FC = () => {
  const comments = [
    {
      id: 1,
      product_id: 1,
      user_id: 101,
      comment_text: "Excellent quality, worth the price!",
      rating: 5,
      created_at: "2025-01-10 09:00:00",
      updated_at: "2025-01-10 09:00:00",
    },
    {
      id: 2,
      product_id: 1,
      user_id: 102,
      comment_text: "Good product but delivery was delayed.",
      rating: 3,
      created_at: "2025-01-11 11:15:00",
      updated_at: "2025-01-11 11:15:00",
    },
    {
      id: 3,
      product_id: 2,
      user_id: 103,
      comment_text: "Material is not as described. Disappointed.",
      rating: 2,
      created_at: "2025-01-12 14:00:00",
      updated_at: "2025-01-12 14:00:00",
    },
    {
      id: 4,
      product_id: 2,
      user_id: 104,
      comment_text: "Great value for the price!",
      rating: 4,
      created_at: "2025-01-13 16:45:00",
      updated_at: "2025-01-13 16:45:00",
    },
    {
      id: 5,
      product_id: 3,
      user_id: 105,
      comment_text: "The product met all my expectations. Highly recommend!",
      rating: 5,
      created_at: "2025-01-14 08:30:00",
      updated_at: "2025-01-14 08:30:00",
    },
    {
      id: 6,
      product_id: 3,
      user_id: 106,
      comment_text: "Good quality but overpriced.",
      rating: 3,
      created_at: "2025-01-14 10:20:00",
      updated_at: "2025-01-14 10:20:00",
    },
    {
      id: 7,
      product_id: 4,
      user_id: 107,
      comment_text: "Fast delivery and excellent customer service.",
      rating: 5,
      created_at: "2025-01-15 13:50:00",
      updated_at: "2025-01-15 13:50:00",
    },
    {
      id: 8,
      product_id: 4,
      user_id: 108,
      comment_text: "Product arrived damaged. Not satisfied.",
      rating: 1,
      created_at: "2025-01-15 15:10:00",
      updated_at: "2025-01-15 15:10:00",
    },
    {
      id: 9,
      product_id: 5,
      user_id: 109,
      comment_text: "Decent product but could be improved.",
      rating: 3,
      created_at: "2025-01-15 17:30:00",
      updated_at: "2025-01-15 17:30:00",
    },
    {
      id: 10,
      product_id: 5,
      user_id: 110,
      comment_text: "Amazing product, will definitely buy again!",
      rating: 5,
      created_at: "2025-01-15 19:00:00",
      updated_at: "2025-01-15 19:00:00",
    },
  ];

  return (
    <div>
      <h3 className="font-bold text-m">Comment</h3>
      {comments.map((item) => (
        <div className="flex my-4 pb-2 border-b border-gray-400" key={item.id}>
          <div className="rounded-full w-8 h-8 bg-black mr-2"></div>
          <div className="w-full">
            <div className="flex justify-between">
            <p className="text-xs font-semibold">User</p>
            <p className="text-xs font-medium">({item.created_at})</p>
            </div>
            <p className="text-xs">{item.comment_text}</p>
          </div>
        </div>
      ))}
      <div className="flex flex-col bg-gray-400 py-4 px-2 my-4">
        <textarea
          rows={4}
          maxLength={200}
          className="bg-gray-200 text-xs flex-1 focus:outline focus:outline-0 resize-none p-2	mb-2"
          placeholder="Enter your comment"
        />
        <div className="flex flex-row-reverse">
          <CustomButton
            title="Send"
            onClick={() => {}}
            buttonType="primarySmall"
          />
        </div>
      </div>
    </div>
  );
};

export default CommentSection