import React, { useState } from "react";
interface FilterComponentProps {
  onCategoryChange: (value:string) => void,
}

const FilterComponent: React.FC<FilterComponentProps> = ({onCategoryChange}) => {

  const [category, setCategory] = useState<string>('men');
  const onCategoryValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCategory(event.target.value);
    onCategoryChange(event.target.value);
  }

  return (
    <section className="text-black w-40">
      Filter {category}
      <div className="flex flex-col items-start text-sm font-bold space-y-2 p-4 border-t border-e">
        <label className="inline-flex items-center cursor-pointer">
          <input
            type="radio"
            name="category"
            checked = {category === 'men'}
            value="men"
            onChange={onCategoryValueChange}
            className="me-1 h-4 w-4 border-cyan-700 focus:ring-cyan-700"
          />
          <span>Men</span>
        </label>
        <label className="inline-flex items-center">
          <input 
            type="radio" 
            name="category" 
            checked={category === 'women'}
            value="women"
            onChange={onCategoryValueChange}
            className="me-1 h-4 w-4" />
          <span>Women</span>
        </label>
      </div>
    </section>
  );
};

export default FilterComponent;
