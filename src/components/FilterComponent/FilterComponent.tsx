import React, {useState } from "react";
import ProductCategory from "../../interfaces/productCategory";
import FilterProps from "../../interfaces/filterProps";
import { useProductCategories } from "../../hooks/productCategories";
import Loader from "../Loader/Loader";

interface FilterComponentProps {
  onFilterParamsChange: (value: {
    category: string;
    productCategory: number[];
  }) => void;
}

const FilterComponent: React.FC<FilterComponentProps> = ({
  onFilterParamsChange,
}) => {

  const [category, setCategory] = useState<string>("men");

  const {data, isLoading} = useProductCategories();
  const [selectedCategoryProduct, setSelectedCategoryProduct] = useState<
    number[]
  >([]);

  const [params, setParams] = useState<FilterProps>({ category: "men", productCategory: [] });

  const onChange = (key: string, value: string|number) => {
    if (key === "category") {
      const finalValue = value.toString();
      params.category = finalValue;
      setCategory(finalValue);
    } else {
      const finalValue = Number(value);
      setSelectedCategoryProduct((previousValue) =>
        previousValue?.includes(finalValue)
          ? previousValue?.filter((item) => item !== finalValue)
          : [...previousValue, finalValue]
      );

      params.productCategory = selectedCategoryProduct?.includes(finalValue)
      ? selectedCategoryProduct?.filter((item) => item !== finalValue)
      : [...selectedCategoryProduct, finalValue];
    }
    onFilterParamsChange(params);
  };

  if (isLoading) return <Loader/>

  return (
    <section className="text-black w-40 min-h-screen">
      <span className="text-sm font-bold">Filter</span>
      <div className="flex flex-col items-start text-sm font-bold space-y-2 p-2 border-t border-e">
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="radio"
            name="category"
            checked={category === "men"}
            value="men"
            onChange={() => onChange("category", "men")}
            className="me-1 h-4 w-4 border-cyan-700 focus:ring-cyan-700"
          />
          <span>Men</span>
        </label>
        <label className="inline-flex items-center">
          <input
            type="radio"
            name="category"
            checked={category === "women"}
            value="women"
            onChange={() => onChange("category", "women")}
            className="me-1 h-4 w-4"
          />
          <span>Women</span>
        </label>
      </div>
      <span className="text-sm font-bold">Category</span>
      <div className="flex flex-col items-start text-sm font-bold space-y-2 p-2 border-t border-e">
        {data?.map((item:ProductCategory) => (
          <label
            className="inline-flex items-center cursor-pointer"
            key={item.id}
          >
            <input
              type="checkbox"
              name="categoryProduct"
              value={item.id}
              onChange={() => onChange("cp", item.id)}
              className="me-1 h-4 w-4 border-cyan-200 focus:ring-cyan-200"
            />
            <span>{item.name}</span>
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-1 border-t">
        {selectedCategoryProduct.map((item) => (
          <label
            className=" cursor-pointer border border-black rounded p-1 text-xs h-fit"
            key={item}
          >
            {item}
          </label>
        ))}
      </div>
    </section>
  );
};

export default FilterComponent;
