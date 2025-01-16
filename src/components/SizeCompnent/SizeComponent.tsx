import React, { useState } from "react";
import SizeComponentProps from "../../interfaces/SizeComponentProps";

const SizeComponent:React.FC<SizeComponentProps> = ({ type = "text" }) => {
  const sizes =
    type === "text"
      ? [
          { id: 1, name: "S" },
          { id: 2, name: "M" },
          { id: 3, name: "L" },
          { id: 4, name: "XL" },
        ]
      : [
          { id: 11, name: "28" },
          { id: 12, name: "29" },
          { id: 13, name: "30" },
          { id: 14, name: "31" },
          { id: 15, name: "32" },
          { id: 16, name: "33" },
        ];

  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const handleClick = (value: { id: number; name: string }) => {
    setSelectedSize(value);
  };
  return (
    <div className="py-2">
      <p className="text-xs font-bold pb-2">SELECT SIZE</p>
      <div className="flex space-x-3">
        {sizes.map((size) => (
          <span
            key={size.id}
            className={`rounded-full w-8 h-8 p-5 flex items-center justify-center hover:cursor-pointer border-2 border-gray-500 ${
              selectedSize.name === size.name
                ? "border-gray-800 bg-gray-400 text-gray-900"
                : ""
            }`}
            onClick={() => handleClick(size)}
          >
            {size.name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SizeComponent;
