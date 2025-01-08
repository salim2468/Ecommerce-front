import ProductCard from "../components/ProductCard/ProductCard";
import Product from "../interfaces/products";
import Loader from "../components/Loader/Loader";
import { useProducts } from "../hooks/products";
import FilterComponent from "../components/FilterComponent/FilterComponent";
import { useState } from "react";
import FilterProps from "../interfaces/filterProps";

const ProductPage: React.FC<{}> = () => {
  const [props, setProps] = useState<FilterProps>({category: 'men', productCategory: []});
  const { data, isLoading, isError, error } = useProducts(props);
  const onFilterParamsChange = (value: FilterProps) => {
    console.log('value', value);
    setProps((prev) => ({
      ...prev,
      ...value,
    }));
  };

  if (isError) return <p className="h-screen"> Error: {error.message}</p>;

  return (
    <section className="bg-gray-200 w-full p-6">
      <div className="flex">
        <FilterComponent onFilterParamsChange={onFilterParamsChange} />
        <div className="flex-1">
          {isLoading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {data.data?.map((item: Product) => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
