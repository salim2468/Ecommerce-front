import React from "react";
import { MdCancel, MdCheckCircle, MdLocalShipping, MdSchedule, MdShoppingBag } from "react-icons/md";
import IconCountCard from "../../../IconCountCard/IconCountCard";
import moment from "moment";
import { useGetOrderSummary } from "../../../../hooks/orders";
import CircularLoaderComponent from "../../../CircularLoaderComponent/CircularLoaderComponent";

const OrderSummaryComponent: React.FC = () => {
  const { data, isLoading } = useGetOrderSummary();
  const colorStyles = [
    {
      label: "ALL ORDERS",
      value: (data?.pending ?? 0) + (data?.shipped ?? 0) + (data?.delivered ?? 0) + (data?.cancelled ?? 0),
      icon: <MdShoppingBag />,
      style: { primary: "border-gray-700", secondary: "bg-gray-200" },
    },
    {
      label: "PENDING",
      value: data?.pending ?? 0,
      icon: <MdSchedule />,
      style: {
        primary: "border-orange-700",
        secondary: "bg-orange-200",
      },
    },
    {
      label: "SHIPPED",
      value: data?.shipped ?? 0,
      icon: <MdLocalShipping />,
      style: {
        primary: "border-blue-700",
        secondary: "bg-blue-200",
      },
    },
    {
      label: "DELIVERED",
      value: data?.delivered ?? 0,
      icon: <MdCheckCircle />,
      style: {
        primary: "border-green-700",
        secondary: "bg-green-200",
      },
    },
    {
      label: "CANCELLED",
      value: data?.cancelled ?? 0,
      icon: <MdCancel />,
      style: {
        primary: "border-pink-700",
        secondary: "bg-pink-200",
      },
    },
  ];
  return (
    <div className="flex flex-col h-40">
      <span className="my-2">Today, {moment().format("MMM Do YY")}</span>
      {isLoading ? (
        <CircularLoaderComponent height="h-8" width="h-8" containerStyle="h-full"/>
      ) : (
        <div className="flex gap-x-4 overflow-x-auto pb-2">
          {colorStyles.map((colorStyle) => (
            <IconCountCard
              key={colorStyle.label}
              style={colorStyle.style}
              label={colorStyle.label}
              value={colorStyle.value}
              icon={colorStyle.icon}
            />
          ))}
        </div>
      )}
    </div>
  );
};
export default OrderSummaryComponent;
