import { MdAdd } from "react-icons/md";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomTable from "../../../common/CustomTable/CustomTable";
import Loader from "../../../common/Loader/Loader";
import { useProducts } from "../../../hooks/products";
import { useNavigate } from "react-router";
import Pagination from "../../../common/Pagination/Pagination";
import { useState } from "react";

const AdminProductPage = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { isLoading, data } = useProducts({page: currentPage});
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const navigate = useNavigate();

  const headers = [
    { key: "name", title: "Product Name" },
    { key: "price", title: "Price" },
    { key: "discount_percentage", title: "Discount %" },
    { key: "is_new", title: "IsNew" },
    { key: "action", title: "Action" },
  ];
  const actions = [
    {
      key: "show",
      title: "Show",
      color: "bg-green-200",
    },
    {
      key: "delete",
      title: "Delete",
      color: "bg-red-200",
    },
  ];

  const handleActionClick = (key: string, id: number) => {
    console.log(key);
    console.log(id);
    switch(key) {
      case "show":
        navigate(`/admin/product/${id}`);
    }
  };

  const handleAddProductClick = () => {
    navigate("/admin/product/add");
  };

  const handleCheckbox = (index: number) => {
    console.log("index ", index);
    setCheckedItems((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  }

  if (isLoading) <Loader />;
  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Products</h2>
      <div className="my-4 flex justify-between">
        {checkedItems.length > 0 ?
          <CustomButton
          title="Delete"
          icon={<MdAdd />}
          onClick={handleAddProductClick}
          />: <span></span>
        }
        <CustomButton
          title="Add"
          icon={<MdAdd />}
          onClick={handleAddProductClick}
        />
      </div>
      <CustomTable
        headers={headers}
        data={data?.data}
        actions={actions}
        showSn={true}
        showCheckbox={true}
        handleActionClick={handleActionClick}
        handleCheckbox={handleCheckbox}
      />
      <Pagination totalPage={data?.last_page} onPageChange={onPageChange} />
    </div>
  );
};

export default AdminProductPage;
