import React from "react";
import { useNavigate } from "react-router";
import ProductCardProps from "../../interfaces/components/productCardProps";
import { MdOutlineBookmarkRemove } from "react-icons/md";
import { useRemoveBookMarkProducts } from "../../hooks/bookmarkProducts";
import { useAppSelector } from "../../hooks/redux";
import { useQueryClient } from "@tanstack/react-query";

const ProductCard: React.FC<ProductCardProps> = ({
  item,
  bookmarkId = null,
}) => {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.user.user);
  const queryClient = useQueryClient();
  const handleClick = () => {
    navigate(`/product/detail/${item.id}`);
  };

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["bookmark"] });
  };
  const { mutate } = useRemoveBookMarkProducts(onSuccess);
  const removeFromBookmark = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    e.stopPropagation();
    if (user && bookmarkId) {
      mutate(bookmarkId);
    }
  };
  return (
    <div className="cursor-pointer group hover:shadow" onClick={handleClick}>
      <div className="relative">
        {Boolean(item.is_new) && (
          <span className="bg-orange-300 px-4 py-1 text-xs text-gray-900 absolute right-0">
            New
          </span>
        )}
        {bookmarkId && (
          <div
            className="bg-orange-300 rounded-full px-1 py-1 m-1 text-xs text-gray-900 absolute left-0 flex items-center hover:px-2 hover:bg-orange-400 transition-all duration-200"
            onClick={(e) => removeFromBookmark(e)}
          >
            <MdOutlineBookmarkRemove size={17} />
            <span className="w-0 overflow-hidden group-hover:w-auto group-hover:ms-1 transition-all duration-200">
              Remove
            </span>
          </div>
        )}
        {item.product_image?.image_full_url ? (
          <img
            src={`${item.product_image.image_full_url}`}
            alt="product img"
            className="w-full h-60 object-cover"
          />
        ) : (
          <img
            src={`https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg`}
            alt="product img"
            className="w-full h-60 object-cover"
          />
        )}
        <div className="py-4 group-hover:bg-gray-400 group-hover:ps-4 tranistion duration-300">
          <h2 className="font-bold text-black">{item.name}</h2>
          <p className="text-sm font-semibold text-black">
            Rs. {item.price}
            <span className="ms-2 text-orange-500 text-xs">
              {item.discount_percentage > 0 &&
                `(${item.discount_percentage}% OFF)`}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
