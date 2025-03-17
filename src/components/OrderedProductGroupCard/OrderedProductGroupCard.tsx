import OrderedProductGroupCardProps from "../../interfaces/components/orderedProductGroupCardProps";
import { getProductStatusCss } from "../../utils/helper";
import OrderedProductCard from "../OrderedProductCard/OrderedProductCard";

const OrderedProductGroupCard: React.FC<OrderedProductGroupCardProps> = ({
  order,
  handleReview,
  onClick,
}) => {
  return (
    <div className="bg-gray-300 my-4 p-4">
      <div className="border-b border-gray-500">
        <div className="flex justify-between text-sm mb-1">
          <p>
            Order Id: <span className="font-bold">{order.id}</span>
          </p>
          <p className="">
            Status:{" "}
            <span className={`font-bold ${getProductStatusCss(order.status)}`}>
              {order.status}
            </span>
          </p>
        </div>
        <div className="flex justify-between text-sm mb-2">
          <p className="">
            Order on: <span className="font-bold">{order.created_at}</span>
          </p>
          <span>Total: {order.total_price}</span>
        </div>
      </div>
      {order.items.map((item: any) => (
        <OrderedProductCard
          cartItem={item}
          handleReview={handleReview}
          onClick={onClick}
          key={item.selectedProductAttribute?.id}
        />
      ))}
    </div>
  );
};

export default OrderedProductGroupCard;
