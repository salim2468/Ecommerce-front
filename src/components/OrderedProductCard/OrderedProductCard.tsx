import CustomButton from "../../common/CustomButton/CustomButton";

const OrderedProductCard = ({ cartItem, handleReview, onClick }: any) => {
  return (
    <div className="flex my-2 text-black text-sm border-b" onClick={onClick}>
      <img
        src="https://plus.unsplash.com/premium_photo-1681426472026-60d4bf7b69a1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FydG9vbnxlbnwwfHwwfHx8MA%3D%3D"
        alt=""
        className="w-20 h-20"
      />
      <div className="flex flex-col ps-2 w-full">
        <div className="flex justify-between items-center">
          <span className="font-bold">{cartItem.product.name}</span>
          <CustomButton
          title="Review"
          onClick={() => handleReview(cartItem.id)}
          buttonSize="small"
        />
        </div>
        <p>
          <span className="mr-1">Size: </span>
          <span className="font-bold">
            {cartItem?.product_attribute?.size}
          </span>
          <span className="mr-1 ms-1 border-s-2 border-gray-400"> Color: </span>
          <span className="font-bold">
            {cartItem?.product_attribute?.color}
          </span>
        </p>
        <p>
          <span className="mr-1">Price</span>
          <span className="font-bold">{cartItem.price}</span>
        </p>
        <div className="flex justify-between">
          <div className="flex items-center">
            <span className="font-bold mr-2">Qty: {cartItem.quantity}</span>
          </div>
          <p>
            <span>Total </span>
            <span className="font-bold">{cartItem.quantity * cartItem.price}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderedProductCard;
