import { MdAdd, MdSearch } from "react-icons/md";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomTable from "../../../common/CustomTable/CustomTable";
import Loader from "../../../common/Loader/Loader";
import { useDeleteProduct } from "../../../hooks/products";
import { useNavigate } from "react-router";
import Pagination from "../../../common/Pagination/Pagination";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useUsers } from "../../../hooks/users";
import CustomDropdown from "../../../common/CustomDropdown/CustomDropdown";
import CustomInput from "../../../common/CustomInput/CustomInput";
import IconButton from "../../../common/IconButton/IconButton";

const AdminUserPage = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [keyword, setKeyword] = useState("");
  const [searhKeyword, setSearchKeyword] = useState("");
  const { isLoading, data } = useUsers({
    page: currentPage,
    keyword: searhKeyword,
  });
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: deleteProductMutate } = useDeleteProduct(() => {
    queryClient.invalidateQueries({
      predicate: (query) => query.queryKey[0] === "products",
    });
  });
  const headers = [
    { key: "name", title: "Full Name" },
    { key: "email", title: "Email" },
    { key: "mobile", title: "Mobile" },
    { key: "created_at", title: "Created At" },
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
      title: "Suspend",
      color: "bg-red-200",
    },
  ];
  const dropdownItems = [
    { title: "Suspend", value: "suspend" },
    { title: "Delete", value: "delete" },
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

  const handleCheckbox = (index: number) => {
    setCheckedItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const onPageChange = (page: number) => {
    setCurrentPage(page);
  };

  const onSelectChange = (selectedValue: string) => {
    switch (selectedValue) {
      case "suspend":
        break;
      case "delete":
        break;
      default:
        break;
    }
  };

  if (isLoading) <Loader />;
  return (
    <div className="text-black p-4">
      <h2 className="text-xl font-semibold mb-6">Users</h2>
      <div className="my-4 flex justify-between w-52">
        {checkedItems.length > 0 ? (
          <CustomDropdown
            items={dropdownItems}
            handleOnChange={(e) => {
              const selectedValue = e.target.value;
              console.log("Selected value:", selectedValue);
              onSelectChange(selectedValue);
            }}
          />
        ) : (
          <span></span>
        )}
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
              setCurrentPage(1);
              setSearchKeyword(keyword);
            }}
          />
        </div>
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

export default AdminUserPage;
