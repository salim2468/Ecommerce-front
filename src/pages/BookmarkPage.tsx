import React from "react";
import Loader from "../common/Loader/Loader";
import { useBookMarkProducts } from "../hooks/bookmarkProducts";
import ProductCard from "../components/ProductCard/ProductCard";

const BookmarkPage: React.FC = () => {
  const { data, isLoading } = useBookMarkProducts();

  console.log(isLoading);

  return (
    <section className="bg-gray-200 w-full p-6 text-black">
      <h3 className="my-8 font-bold text-lg">Bookmarks</h3>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-5">
          {data?.data?.map((item: any) => (
            <ProductCard
              item={item.product}
              bookmarkId={item.id}
              key={item.id}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default BookmarkPage;
