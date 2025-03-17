import RatingModal from "../components/RatingModal/RatingModal";
import { useToogle } from "../hooks/useToogle";
import React, { useState } from "react";
import { useOrderedProduct } from "../hooks/orders";
import Loader from "../common/Loader/Loader";
import OrderedProductGroupCard from "../components/OrderedProductGroupCard/OrderedProductGroupCard";
import { STATUS } from "../utils/helper";
import ChipButtonList from "../common/ChipButtonList/ChipButtonList";

const OrdersPage: React.FC = () => {
  const [isShown, setIsShown] = useToogle(false);
  const [selectedProductIdForReview, setSelectedProductIdForReview] =
    useState<number>(0);

  const items = [
    STATUS.PENDING,
    STATUS.SHIPPED,
    STATUS.DELIVERED,
    STATUS.CANCELED,
  ];

  const handleReview = (productId: number) => {
    console.log("product id: ", productId);
    setSelectedProductIdForReview(productId);
    setIsShown();
  };

  const onProductItemClicked = () => {
    console.log("product item clicked");
  };

  const { data, isLoading } = useOrderedProduct();

  if (isLoading) <Loader />;

  return (
    <section className="bg-gray-200 w-full p-6 text-black">
      <h3 className="my-8 font-bold text-lg">My Orders</h3>
      <div className="flex gap-x-1">
        <div className="w-1/2">
          {data?.data.map((order: any, index: number) => (
            <OrderedProductGroupCard
              key={index}
              order={order}
              handleReview={handleReview}
              onClick={onProductItemClicked}
            />
          ))}
        </div>
        <div className="w-1/2 my-4 p-2 bg-green-400">
            <span className="text-sm">Filter by:</span>
            <ChipButtonList items={items} onChipClicked={() => {}} />
        </div>
      </div>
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
