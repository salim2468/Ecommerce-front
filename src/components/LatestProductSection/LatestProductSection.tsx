import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import { useProducts } from "../../hooks/products";
import Loader from "../Loader/Loader";

const LatestProductSection: React.FC = () => {
  const { data, isLoading, isError, error } = useProducts({ count: 4 });

  if (isError) <p>{error.message}</p>;

  return (
    <section className="bg-gray-300 py-12 px-12 mx-auto text-black">
      <h3 className="text-center font-medium">Latest Product</h3>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-5">
          {data?.data?.map((item: any) => (
            <ProductCard item={item} key={item.id} />
          ))}
        </div>
      )}
    </section>
  );
};

export default LatestProductSection;
