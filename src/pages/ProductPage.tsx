import ProductCard from "../components/ProductCard/ProductCard";
import Product from "../interfaces/products";
import Loader from "../components/Loader/Loader";
import { useProducts } from "../hooks/products";
import FilterComponent from "../components/FilterComponent/FilterComponent";
import React, { useEffect, useState } from "react";
import FilterProps from "../interfaces/filterProps";
import { useParams } from "react-router";
import useDebounce from "../hooks/useDebounce";
import { MdSearch } from "react-icons/md";
import MessageComponent from "../components/MessageComponent/MessageComponent";
import { useProductsInfinteQuery } from "../hooks/useProductsInfiniteQuery";
import CustomButton from "../components/CustomButton/CustomButton";

const ProductPage: React.FC<{}> = () => {
  let { categoryParams } = useParams<{ categoryParams: string }>();
  const [props, setProps] = useState<FilterProps>({
    category: categoryParams ?? "men",
    productCategory: [],
    keyword: "",
  });
  const {
    data,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isFetching,
  } = useProductsInfinteQuery(props);
  const [keyword, setKeyword] = useState<string>("");
  const onFilterParamsChange = (value: FilterProps) => {
    setProps((prev) => ({
      ...prev,
      ...value,
    }));
  };

  useEffect(() => {
    setProps((prevProps) => ({
      ...prevProps,
      category: categoryParams ?? "men",
    }));
  }, [categoryParams]);

  const debouncedValue = useDebounce(keyword, 700);

  useEffect(() => {
    setProps((prevProps) => ({
      ...prevProps,
      keyword: debouncedValue,
    }));
  }, [debouncedValue]);

  if (isError) <MessageComponent text={error.message} />;

  return (
    <section className="bg-gray-200 w-full p-6">
      <div className="flex justify-end mb-3">
        <div className="flex justify-center items-center bg-gray-400 mb-4">
          <MdSearch size={22} className="m-2" />
          <input
            type="text"
            className="bg-gray-400 min-w-62 min-h-100% text-black text-sm focus:outline focus:outline-0 resize-none p-2 placeholder:text-gray-700"
            placeholder="Search here"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
      </div>
      <div className="flex">
        <FilterComponent
          onFilterParamsChange={onFilterParamsChange}
          catParams={categoryParams ?? ""}
        />
        <div className="flex-1">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              {data?.pages.map((group, i) => (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
                  key={i}
                >
                  {group.data.map((item: Product) => (
                    <ProductCard key={item.id} item={item} />
                  ))}
                </div>
              ))}
              <div>
                
                <button
                  onClick={() => fetchNextPage()}
                  disabled={!hasNextPage || isFetchingNextPage}
                >
                  {isFetchingNextPage
                    ? "Loading more..."
                    : hasNextPage
                    ? "Load More"
                    : "Nothing more to load"}
                </button>
              </div>
              <div>
                {isFetching && !isFetchingNextPage ? "Fetching..." : null}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
