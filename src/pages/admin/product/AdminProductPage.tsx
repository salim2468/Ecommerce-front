import { MdAdd } from "react-icons/md";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomTable from "../../../common/CustomTable/CustomTable";
import Loader from "../../../common/Loader/Loader";
import { useDeleteProduct, useProducts } from "../../../hooks/products";
import { useNavigate } from "react-router";
import Pagination from "../../../common/Pagination/Pagination";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import SearchComponent from "../../../components/SearchComponent/SearchComponent";

interface ProductParamsInterface {
  page: number;
  keyword: string;
}
const AdminProductPage = () => {
  const [productParams, setProductParams] = useState<ProductParamsInterface>({
    page: 1,
    keyword: "",
  });
  const { isLoading, data } = useProducts(productParams);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<number[]>([]);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: deleteProductMutate } = useDeleteProduct(() => {
    queryClient.invalidateQueries({
      predicate: (query) => query.queryKey[0] === "products",
    });
  });
  const headers = [
    { key: "name", title: "Product Name" },
    { key: "price", title: "Price" },
    { key: "discount_percentage", title: "Discount(%)" },
    {
      key: "is_new",
      title: "Is New",
      style: {
        1: "bg-green-300 text-gray-900 border border-green-900 text-xs",
        0: "border border-gray-400 text-xs text-gray-900",
      },
      displayText: { 1: "yes", 0: "no" },
    },
    { key: "action", title: "Action" },
  ];
  const actions = [
    {
      key: "show",
      title: "Show",
      style: "bg-green-200",
      type: "button",
    },
    {
      key: "delete",
      title: "Delete",
      style: "bg-red-200",
      type: "button",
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
    setProductParams((prev) => ({ ...prev, page }));
  };

  const onSearchClicked = (value: string) => {
    setProductParams((prev) => ({ ...prev, page: 1, keyword: value }));
  };

  if (isLoading) <Loader />;
  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Products</h2>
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
      <div className="my-2 flex justify-end">
        <SearchComponent handleClick={onSearchClicked} />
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

export default AdminProductPage;
