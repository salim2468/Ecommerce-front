import { MdAdd } from "react-icons/md";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomTable from "../../../common/CustomTable/CustomTable";
import Loader from "../../../common/Loader/Loader";
import { useNavigate } from "react-router";
import Pagination from "../../../common/Pagination/Pagination";
import React, { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useChangeOrderStatus, useOrder } from "../../../hooks/orders";
import { ORDER_STATUS } from "../../../constants/constants";
import LabelDropdown from "../../../components/LabelDropdown/LabelDropdown";
import SearchComponent from "../../../components/SearchComponent/SearchComponent";
import ConfirmDialog from "../../../common/ConfirmDialog/ConfirmDialog";
import Product from "../../../interfaces/products";
import User from "../../../interfaces/store/user/user";
import CustomDropdown from "../../../common/CustomDropdown/CustomDropdown";
import moment from "moment";
import OrderSummaryComponent from "../../../components/Admin/Order/OrderSummaryComponent/OrderSummaryComponent";

interface OrderParamsInterface {
  status: string;
  keyword: string;
  page: number;
}
interface OrderItemInterface {
  id: number;
  order_id: number;
  product_id: number;
  product_attribute_id: number;
  quantity: number;
  price: number;
  created_at: string;
  updated_at: string;
  product: Product;
}
interface SelectedOrderInterface {
  id: number;
  user_id: number;
  total_price: number;
  status: string;
  created_at: string;
  updated_at: string;
  items: OrderItemInterface[];
  user: User;
}
const AdminOrderPage = () => {
  const [params, setParams] = useState<OrderParamsInterface>({
    status: "",
    keyword: "",
    page: 1,
  });
  const [isShowDetailOrderDialog, setIsShowDetailOrderDialog] =
    useState<boolean>(false);
  const { isLoading, data } = useOrder(params);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<number[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<SelectedOrderInterface>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: changeOrderStatusMutate } = useChangeOrderStatus(() => {
    queryClient.invalidateQueries({ queryKey: ["orders"] });
  });
  const headers = [
    { key: "id", title: "Order Id" },
    { key: "created_at", title: "Date", type: "datetime", format: "datetime" },
    { key: "user.name", title: "Customer" },
    { key: "total_price", title: "Total Price" },
    {
      key: "status",
      title: "Status",
      style: {
        pending: "bg-orange-200 text-xs text-orange-700",
        cancelled: "bg-red-200 text-xs text-red-900",
        shipped: "bg-blue-300 text-xs text-blue-900",
        delivered: "bg-teal-400 text-xs text-teal-900",
      },
    },
    { key: "action", title: "Action" },
  ];
  const actions = [
    {
      key: "show",
      title: "Show",
      type: "button",
      style: "border border-gray-800 bg-transparent hover:bg-gray-200",
    },
    {
      key: "show",
      title: "Show",
      color: "bg-gray-400",
      type: "dropdown",
      defalutOption: "Change Status",
      options: ORDER_STATUS,
    },
  ];

  const handleActionClick = (key: string, id: number) => {
    console.log(key);
    console.log(id);

    switch (key) {
      case "show":
        setIsShowDetailOrderDialog(true);
        const selectedOrder = data.data.find((item: any) => item.id === id);
        setSelectedOrder(selectedOrder);
        break;
      case "pending":
      case "shipped":
      case "delivered":
      case "cancelled":
        changeOrderStatusMutate({ id: [id], status: key });
        break;
    }
  };
  const handleGroupActionClick = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedStatus = e.target.value;
    changeOrderStatusMutate({ id: selectedCheckboxes, status: selectedStatus });
  };

  const handleAddProductClick = () => {
    navigate("/admin/product/add");
  };

  const handleRowCheckbox = (value: number) => {
    setSelectedCheckboxes((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const handleAllCheckbox = (checked: boolean) => {
    setSelectedCheckboxes(
      checked ? data?.data.map((item: any) => item.id) : []
    );
  };

  const onPageChange = (page: number) => {
    setParams((prev) => ({ ...prev, page }));
  };

  const onOrderStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setParams((prev) => ({ ...prev, status: e.target.value, page: 1 }));
  };

  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    if (printRef.current) {
      const printContents = printRef.current.innerHTML;
      const win = window.open("", "", "height=700,width=900");
      if (win) {
        win.document.write(`
        <html>
          <head>
            <title>Order Detail Bill</title>
            <style>
              body { font-size: 12px; font-family: sans-serif; padding: 20px; }
              table { width: 100%; border-collapse: collapse; }
             #orderItemTable td {
                border: 1px solid #333;
                padding: 4px;
              }
              h2 { text-align: center; }
              #totalText {
              display: flex;
              justify-content: end;
              font-size: 16px;
              font-weight: bold;
              margin-top: 4px;
              }
              #orderItemTable tr:nth-child(4n) {
                border-bottom: 2px solid black;
              }
            </style>
          </head>
          <body>
            ${printContents}
          </body>
        </html>
      `);
        win.document.close();
        win.focus();
        win.print();
        win.close();
      }
    }
  };

  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Orders</h2>
      <OrderSummaryComponent />
      <div className="my-4 flex flex-col gap-y-1 justify-between sm:flex-row">
        <div
          className={`transition-all duration-300 ease-linear ${
            selectedCheckboxes.length ? "opacity-100" : "opacity-0"
          }`}
        >
          <CustomDropdown
            items={ORDER_STATUS}
            handleOnChange={handleGroupActionClick}
          />
        </div>
        <CustomButton
          title="Add Product"
          icon={<MdAdd />}
          onClick={handleAddProductClick}
        />
      </div>
      <div className="flex flex-col sm:gap-x-2 sm:flex-row gap-y-2 justify-between mb-2 ">
        <div className="w-full md:w-48">
          <LabelDropdown
            label="Status"
            defalutOption="All"
            items={ORDER_STATUS}
            handleOnChange={onOrderStatusChange}
          />
        </div>
        <SearchComponent
          handleClick={(value) => {
            setParams((prev) => ({ ...prev, keyword: value, page: 1 }));
          }}
        />
      </div>
      <CustomTable
        headers={headers}
        data={data?.data}
        actions={actions}
        showSn={true}
        showCheckbox={true}
        handleActionClick={handleActionClick}
        handleRowCheckbox={handleRowCheckbox}
        selectedCheckboxes={selectedCheckboxes}
        handleAllCheckbox={handleAllCheckbox}
      />
      <Pagination totalPage={data?.last_page} onPageChange={onPageChange} />
      <ConfirmDialog
        isOpen={isShowDetailOrderDialog}
        onClose={() => setIsShowDetailOrderDialog(false)}
        headerTitle="Order Detail"
        cancelBtnTitle="Done"
        actionBtnTitle="Print"
        onActionClicked={handlePrint}
      >
        <div ref={printRef}>
          <table className="text-xs w-full">
            <tbody>
              <tr>
                <td>Order id:</td>
                <td>{selectedOrder?.id}</td>
              </tr>
              <tr>
                <td>Status</td>
                <td>{selectedOrder?.status}</td>
              </tr>
              <tr>
                <td>Customer Id</td>
                <td>{selectedOrder?.user.id}</td>
              </tr>
              <tr>
                <td>Customer Name</td>
                <td>{selectedOrder?.user.name}</td>
              </tr>
              <tr>
                <td>Order at:</td>
                <td>
                  {moment(selectedOrder?.created_at).format(
                    "MMMM Do YYYY, H:mm:ss"
                  )}
                </td>
              </tr>
            </tbody>
          </table>
          <table
            id="orderItemTable"
            className="text-xs border border-gray-700 border-collapse w-full my-2"
          >
            <tbody>
              {selectedOrder?.items.map((productItem, index) => (
                <React.Fragment key={productItem?.id}>
                  <OrderItemRow item={productItem} index={index} />
                </React.Fragment>
              ))}
            </tbody>
          </table>
          <span className="text-xs font-bold flex justify-end" id="totalText">
            Total {selectedOrder?.total_price}
          </span>
        </div>
      </ConfirmDialog>
    </div>
  );
};

interface OrderItemRowProps {
  item: OrderItemInterface;
  index: number;
}
const OrderItemRow: React.FC<OrderItemRowProps> = ({ item, index }) => {
  const { id, quantity, price, product } = item || {};
  const { name, id: productId, discount_percentage, category } = product || {};

  const applyBorderBottom = (index + 1) % 4 === 0;

  return (
    <>
      <tr>
        <td className="px-1" colSpan={4}>
          {name}
        </td>
      </tr>
      <tr>
        <td className="px-1" colSpan={2}>
          Product id: {productId}
        </td>
        <td colSpan={2}>Order item id: {id}</td>
      </tr>
      <tr>
        <td className="border border-gray-500 text-center">Quantity</td>
        <td className="border border-gray-500 text-center">Price</td>
        <td className="border border-gray-500 text-center">Discount(%)</td>
        <td className="border border-gray-500 text-center">Category</td>
      </tr>
      <tr className={applyBorderBottom ? "border-b-2 border-gray-900" : ""}>
        <td className="border border-gray-500 text-center">{quantity}</td>
        <td className="border border-gray-500 text-center">{price}</td>
        <td className="border border-gray-500 text-center">
          {discount_percentage}
        </td>
        <td className="border border-gray-500 text-center">{category}</td>
      </tr>
    </>
  );
};

export default AdminOrderPage;
