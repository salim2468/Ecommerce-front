import { useAppSelector } from "../hooks/redux";
import RatingModal from "../components/RatingModal/RatingModal";
import { useToogle } from "../hooks/useToogle";
import OrderedProductCard from "../components/OrderedProductCard/OrderedProductCard";
import { useState } from "react";

const OrdersPage: React.FC = () => {
  const cartItems = useAppSelector((state) => state.cart.cartItem);
  const [isShown, setIsShown] = useToogle(false);
  const [selectedProductIdForReview, setSelectedProductIdForReview] = useState<number>(0);

  const handleReview = (productId: number) => {
    console.log("product id: ", productId);
    setSelectedProductIdForReview(productId)
    setIsShown();
  };

  return (
    <section className="bg-gray-200 w-full p-6 text-black">
      <h3 className="my-8 font-bold text-lg">My Orders</h3>
      {cartItems.map((cartItem) => (
        <div>
          <OrderedProductCard
            cartItem={cartItem}
            handleReview={handleReview}
            key={cartItem.selectedProductAttribute?.id}
          />
        </div>
      ))}
      {isShown && <RatingModal productId={selectedProductIdForReview} onClosed={setIsShown} />}
    </section>
  );
};

export default OrdersPage;
