import React from "react";
import { useNavigate } from "react-router";
import ProductCardProps from "../../interfaces/components/productCardProps";

const ProductCard: React.FC<ProductCardProps> = ({item}) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/product/detail/${item.id}`);
  }
  return (
    <div className="cursor-pointer group hover:shadow" onClick={handleClick}>
      <div className="relative">
        {Boolean(item.is_new) && (
          <span className="bg-orange-300 px-4 py-1 text-xs text-gray-900 absolute right-0">
            New
          </span>
        )}
        <img src={item.img} alt="" className="w-full h-60 object-cover" />
        <div className="py-4 group-hover:bg-gray-400 group-hover:ps-4 tranistion duration-300">
          <h2 className="font-bold text-black">{item.name}</h2>
          <p className="text-sm font-semibold text-black">
            Rs. {item.price}
            <span className="ms-2 text-orange-500 text-xs">
              {item.discount_percentage > 0 && `(${item.discount_percentage}% OFF)`}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
