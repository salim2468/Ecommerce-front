import { useQuery } from "@tanstack/react-query";
import men from "../../assets/man.png";
import women from "../../assets/human.png";
import all from "../../assets/couple.png";
import { Link } from "react-router";
import Loader from "../Loader/Loader";
import { fetchCategories } from "../../api/categories";
import Category from "../../interfaces/category";

function CategorySection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["category"],
    queryFn: fetchCategories,
  });

  const icon = { Men: men, Women: women, All: all };

  if (isLoading) return <Loader />;

  if (isError) return <p className="h-screen"> Error: {error.message}</p>;

  return (
    <div className="flex items-center flex-col py-12">
      <h3 className="text-m border-b-1">Shop by Category</h3>
      <div className="my-2 space-x-5 flex justify-center flex-wrap text-white">
        {data?.data?.map((item: Category) => (
          <Link
            to="#"
            key={item.name}
            className="py-5 px-3 my-2 min-w-32 flex flex-col items-center bg-gray-500 shadow-inner hover:opacity-65 rounded-sm cursor-pointer"
          >
            <img src={icon[item.name as keyof typeof icon]} alt="" className="h-9 w-9 mb-3" />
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
