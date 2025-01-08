import React, { useEffect, useState } from "react";
import ProductCategory from "../../interfaces/productCategory";

interface FilterComponentProps {
  onFilterParamsChange: (value: {
    category: string;
    productCategory: string[];
  }) => void;
}

const FilterComponent: React.FC<FilterComponentProps> = ({
  onFilterParamsChange,
}) => {
  console.log("filterComponent");

  const [category, setCategory] = useState<string>("men");
  const [categoryProduct] = useState<ProductCategory[]>([
    { key: "jeans", value: "Jeans" },
    { key: "t-shirt", value: "T-shirt" },
    { key: "shirt", value: "Shirt" },
    { key: "sweater", value: "Sweater" },
    { key: "trousers", value: "Trousers" },
    { key: "jacket", value: "Jacket" },
    { key: "belt", value: "Belt" },
  ]);
  const [selectedCategoryProduct, setSelectedCategoryProduct] = useState<
    string[]
  >([]);

  const [params, setParams] = useState<{
    category: string;
    productCategory: string[];
  }>({ category: "men", productCategory: [] });

  // const onCategoryValueChange = (
  //   event: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   setCategory(event.target.value);
  //   // onCategoryChange(event.target.value);
  // };

  // const onCategoryProductValueChange = (value: string) => {
  //   setSelectedCategoryProduct((previousValue) =>
  //     previousValue?.includes(value)
  //       ? previousValue?.filter((item) => item !== value)
  //       : [...previousValue, value]
  //   );
  // };

  // useEffect(() => {
  //   console.log('useEffect 1');

  //   setParams({category, productCategory: selectedCategoryProduct});
  // }, [category, selectedCategoryProduct]);

  // useEffect(() => {
  //   console.log('useEffect 2');

  //   () => onFilterParamsChange(params);
  // },[category, selectedCategoryProduct]);

  // const params = {
  //   category: '',
  //   productCategory: [],
  // }

  const onChange = (key: string, value: string) => {
    console.log("-------params =", params);

    if (key === "category") {
      params.category = value;
      setCategory(value);
    } else {
      setSelectedCategoryProduct((previousValue) =>
        previousValue?.includes(value)
          ? previousValue?.filter((item) => item !== value)
          : [...previousValue, value]
      );

      params.productCategory = selectedCategoryProduct?.includes(value)
      ? selectedCategoryProduct?.filter((item) => item !== value)
      : [...selectedCategoryProduct, value];
    }
    onFilterParamsChange(params);
  };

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
        {categoryProduct.map((item) => (
          <label
            className="inline-flex items-center cursor-pointer"
            key={item.key}
          >
            <input
              type="checkbox"
              name="categoryProduct"
              value={item.key}
              onChange={() => onChange("cp", item.key)}
              className="me-1 h-4 w-4 border-cyan-200 focus:ring-cyan-200"
            />
            <span>{item.value}</span>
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
