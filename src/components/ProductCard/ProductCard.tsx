import React from "react";
import bannerImg from "../../assets/car.png";
import Product from "../../interfaces/products";

interface ProductCardProps {
  item: Product
}

const ProductCard: React.FC<ProductCardProps> = ({item}) => {
  return (
    <div className="cursor-pointer group hover:shadow">
      <a href="" className="relative">
        {item.isNew && (
          <span className="bg-orange-300 px-4 py-1 text-xs text-gray-900 absolute right-0">
            New
          </span>
        )}
        <img src={bannerImg} alt="" className="w-full h-60 object-cover" />
        <div className="py-4 group-hover:bg-gray-400 group-hover:ps-4 tranistion duration-300">
          <h2 className="font-bold text-black">{item.name}</h2>
          <p className="text-sm font-semibold text-black">
            Rs. {item.price}
            <span className="ms-2 text-orange-500 text-xs">
              {item.discountPercent > 0 && `(${item.discountPercent}% OFF)`}
            </span>
          </p>
        </div>
      </a>
    </div>
  );
};

export default ProductCard;
