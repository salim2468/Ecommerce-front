import RatingModal from "../components/RatingModal/RatingModal";
import { useToogle } from "../hooks/useToogle";
import { useState } from "react";
import { useOrderedProduct } from "../hooks/orders";
import Loader from "../common/Loader/Loader";
import OrderedProductGroupCard from "../components/OrderedProductGroupCard/OrderedProductGroupCard";
import { STATUS } from "../utils/helper";
import Modal from "../common/Modal/Modal";
import ConfirmDialog from "../common/ConfirmDialog/ConfirmDialog";

const OrdersPage: React.FC = () => {
  const [isShown, setIsShown] = useToogle(false);
  const [selectedProductIdForReview, setSelectedProductIdForReview] =
    useState<number>(0);

  const handleReview = (productId: number) => {
    console.log("product id: ", productId);
    setSelectedProductIdForReview(productId);
    setIsShown();
  };

  const [orderDetail, setOrderDetail] = useState<boolean>(false);
  const onProductItemClicked = () => {
    console.log("product item clicked");

    setOrderDetail(!orderDetail);
  };

  const { data, isLoading } = useOrderedProduct();

  if (isLoading) <Loader />;

  return (
    <section className="bg-gray-200 w-full p-6 text-black">
      <ConfirmDialog actionBtnTitle="Ok" cancelBtnTitle="Cancel"/>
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
          <>
            <span className="text-sm">Filter by:</span>
            <ChipButtonList />
          </>
        </div>
      </div>
      {orderDetail && <OrderItemsDetailModal/>}
      {isShown && (
        <RatingModal
          productId={selectedProductIdForReview}
          onClosed={setIsShown}
        />
      )}
    </section>
  );
};

const OrderItemsDetailModal = ({}: any) => {
  return (
    <Modal>
      <h3>Orders Detail</h3>
      <div className="text-black">Detail infomation of my order</div>
    </Modal>
  );
};
const ChipButtonList = () => {
  const status = [
    STATUS.PENDING,
    STATUS.SHIPPED,
    STATUS.DELIVERED,
    STATUS.CANCELED,
  ];
  return (
    <div className="flex flex-wrap gap-x-2">
      {status.map((item) => (
        <span
          key={item}
          className="px-2 py-1 bg-gray-300 rounded text-sm shadow"
        >
          {item}
        </span>
      ))}
    </div>
  );
};
export default OrdersPage;
