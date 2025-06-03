import { MdAdd, MdSearch } from "react-icons/md";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomTable from "../../../common/CustomTable/CustomTable";
import Loader from "../../../common/Loader/Loader";
import { useDeleteProduct } from "../../../hooks/products";
import { useNavigate } from "react-router";
import Pagination from "../../../common/Pagination/Pagination";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useOrder } from "../../../hooks/orders";
import CustomDropdown from "../../../common/CustomDropdown/CustomDropdown";
import { ORDER_STATUS } from "../../../constants/constants";
import IconButton from "../../../common/IconButton/IconButton";
import CustomInput from "../../../common/CustomInput/CustomInput";
import LabelDropdown from "../../../components/LabelDropdown/LabelDropdown";

interface OrderParamsInterface {
  status: string;
  keyword: string;
  page: number;
}
const AdminOrderPage = () => {
  const [params, setParams] = useState<OrderParamsInterface>({
    status: "",
    keyword: "",
    page: 1,
  });
  const [keyword, setKeyword] = useState<string>("");
  const { isLoading, data } = useOrder(params);

  const [selectedCheckboxes, setSelectedCheckboxes] = useState<number[]>([]);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: deleteProductMutate } = useDeleteProduct(() => {
    queryClient.invalidateQueries({
      predicate: (query) => query.queryKey[0] === "products",
    });
  });
  const headers = [
    { key: "id", title: "Order Id" },
    { key: "created_at", title: "Date" },
    { key: "user_id", title: "User Id" },
    { key: "total_price", title: "Total Price" },
    { key: "status", title: "Status" },
    { key: "action", title: "Action" },
  ];
  const actions = [
    {
      key: "show",
      title: "Show",
      color: "bg-green-200",
    },
  ];

  const handleActionClick = (key: string, id: number) => {
    switch (key) {
      case "show":
        navigate(`/admin/product/${id}`);
        break;
      case "delete":
        deleteProductMutate(id);
        break;
    }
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
    console.log(e.target.value);
    setParams((prev) => ({ ...prev, status: e.target.value, page: 1 }));
  };

  if (isLoading) <Loader />;
  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Orders</h2>
      <div className="my-4 flex justify-between">
        <div
          className={`transition-all duration-300 ease-linear ${
            selectedCheckboxes.length ? "opacity-100" : "opacity-0"
          }`}
        >
          <CustomButton
            title="Delete"
            icon={<MdAdd />}
            onClick={handleAddProductClick}
          />
        </div>
        <CustomButton
          title="Add"
          icon={<MdAdd />}
          onClick={handleAddProductClick}
        />
      </div>
      <div className="flex justify-between center">
        <div className="w-48">
          <LabelDropdown
            label="Status"
            defalutOption="All"
            items={ORDER_STATUS}
            handleOnChange={onOrderStatusChange}
          />
        </div>
        <div className="flex items-center justify-end">
          <div className="w-48">
            <CustomInput
              placeholder="Enter to Search"
              value={keyword}
              handleOnChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div className="m-1 mb-5">
            <IconButton
              icon={<MdSearch size={23} color="white" />}
              handleClick={() => {
                setParams((prev) => ({ ...prev, keyword, page: 1 }));
              }}
            />
          </div>
        </div>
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
    </div>
  );
};

export default AdminOrderPage;
