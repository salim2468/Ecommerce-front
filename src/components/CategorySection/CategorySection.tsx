import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { fetchCategories } from "../../api/categories";
import Category from "../../interfaces/category";
import { CATEGORY_ICON } from "../../constants/constants";
import Loader from "../../common/Loader/Loader";

const CategorySection:React.FC<{}> = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["category"],
    queryFn: fetchCategories,
  });

  if (isLoading) return <Loader />;

  if (isError) return <p className="h-screen"> Error: {error.message}</p>;

  return (
    <div className="flex items-center flex-col py-12">
      <h3 className="text-m border-b-1">Shop by Category</h3>
      <div className="my-2 space-x-5 flex justify-center flex-wrap text-white">
        {data?.data?.map((item: Category) => (
          <Link
          to={`/product/${item.name.toLowerCase()}`}
            key={item.name}
            className="py-5 px-3 my-2 min-w-32 flex flex-col items-center bg-gray-500 shadow-inner hover:opacity-65 rounded-sm cursor-pointer"
          >
            <img src={CATEGORY_ICON[item.name as keyof typeof CATEGORY_ICON]} alt="" className="h-9 w-9 mb-3" />
            <span className="text-base text-center font-bold">
              {item.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;
