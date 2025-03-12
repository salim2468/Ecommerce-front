import RatingModal from "../components/RatingModal/RatingModal";
import { useToogle } from "../hooks/useToogle";
import { useState } from "react";
import { useOrderedProduct } from "../hooks/orders";
import Loader from "../common/Loader/Loader";
import OrderedProductGroupCard from "../components/OrderedProductGroupCard/OrderedProductGroupCard";

const OrdersPage: React.FC = () => {
  const [isShown, setIsShown] = useToogle(false);
  const [selectedProductIdForReview, setSelectedProductIdForReview] =
    useState<number>(0);

  const handleReview = (productId: number) => {
    console.log("product id: ", productId);
    setSelectedProductIdForReview(productId);
    setIsShown();
  };

  const { data, isLoading } = useOrderedProduct();

  if (isLoading) <Loader />;

  return (
    <section className="bg-gray-200 w-full p-6 text-black">
      <h3 className="my-8 font-bold text-lg">My Orders</h3>
      {data?.data.map((order: any) => (
        <OrderedProductGroupCard order={order} handleReview={handleReview}/>
      ))}
      {isShown && (
        <RatingModal
          productId={selectedProductIdForReview}
          onClosed={setIsShown}
        />
      )}
    </section>
  );
};

export default OrdersPage;
