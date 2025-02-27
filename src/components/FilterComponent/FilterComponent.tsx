import React, { useEffect, useState } from "react";
import ProductCategory from "../../interfaces/productCategory";
import { useProductCategories } from "../../hooks/productCategories";
import { useNavigate } from "react-router";
import SelectedProductCategory from "../../interfaces/selectedProductCategory";
import ShimmerLoader from "../../common/ShimmerLoader/ShimmerLoader";
import FilterComponentProps from "../../interfaces/components/filterComponentProps";
import FilterProps from "../../interfaces/components/filterProps";

const FilterComponent: React.FC<FilterComponentProps> = ({
  onFilterParamsChange,
  catParams,
}) => {
  const navigate = useNavigate();
  const [category, setCategory] = useState<string>(catParams);
  const { data, isLoading } = useProductCategories();
  const [selectedCategoryProduct, setSelectedCategoryProduct] = useState<
    SelectedProductCategory[]
  >([]);
  const [params, setParams] = useState<FilterProps>({
    category: "men",
    productCategory: [],
    keyword: "",
  });

  useEffect(() => {
    setCategory(catParams ?? "men");
    params.category = catParams ?? "men";
  }, [catParams]);

  const onChange = (
    key: string,
    value: string | { id: number; name: string }
  ) => {
    if (key === "category") {
      const finalValue = value.toString();
      params.category = finalValue;
      setCategory(finalValue);
      navigate(`/product/${finalValue}`, { replace: true });
    } else if (key === "cp" && typeof value !== "string") {
      setSelectedCategoryProduct((previousValue) =>
        previousValue?.some((item) => item.id === value.id)
          ? previousValue?.filter((item) => item.id !== value.id)
          : [...previousValue, value]
      );

      params.productCategory = selectedCategoryProduct?.some(
        (item) => item.id === value.id
      )
        ? params.productCategory?.filter((item) => item !== value.id)
        : [...params.productCategory, value.id];
    }
    onFilterParamsChange(params);
  };

  if (isLoading) return <ShimmerLoader />;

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
        {data?.map((item: ProductCategory) => (
          <label
            className="inline-flex items-center cursor-pointer"
            key={item.id}
          >
            <input
              type="checkbox"
              name="categoryProduct"
              value={item.id}
              onChange={() => onChange("cp", { id: item.id, name: item.name })}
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
            key={item.id}
          >
            {item.name}
          </label>
        ))}
      </div>
    </section>
  );
};

export default FilterComponent;
