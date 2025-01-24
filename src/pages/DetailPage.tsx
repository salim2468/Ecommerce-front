import React from "react";
import ProductAttributeComponent from "../components/SizeCompnent/ProductAttributeComponent";
import CustomButton from "../components/CustomButton/CustomButton";
import CommentSection from "../components/CommentSection/CommentSection";
import RatingSection from "../components/RatingSection/RatingSection";
import ImageSection from "../components/ImageSection/ImageSection";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { useProductDetail } from "../hooks/productDetail";
import { useParams } from "react-router";
import Loader from "../components/Loader/Loader";
import Product from "../interfaces/products";
import ProductAttribute from "../interfaces/productAttribute";


const DetailPage:React.FC = () => {
  console.log('DetailPage');
  
  const {id} = useParams();
  
  const { data, isLoading, isError, error } = useProductDetail(Number(id));
  const product:Product = data?.data || {};
  if (isLoading) return <Loader />;

  if (isError) return <p className="h-screen"> Error: {error.message}</p>;
  
  const handleAddToCart = () => {
    console.log("handleClick");
  };
  const handleAddToWishList = () => {
    console.log("handleAddToWishList");
  };

  const onSizeSelect = (value:ProductAttribute|null) => {
    console.log('selected size: ' + value?.size + ' color: ' + value?.color); 
  }

  return (
    <section className="grid sm:grid-cols md:grid-cols-2 bg-gray-300 text-black">
      {/* image section */}
      <ImageSection productImages={product.product_image} />
      {/* description section */}
      <div className="px-5">
        <div className="border-b border-black">
          <p className="text-lg font-bold">{product.name}</p>
          <p className="text-gray-600">{product.description}</p>
          <span className="border-b ">Rating</span>
        </div>
        <div className="border-b border-black">
          <div className="space-x-4 flex items-center">
            <p className="font-bold pb-2">Rs {product.price}</p>
            <p className="text-orange-500 font-bold text-sm pb-2">({product.discount_percentage}% OFF)</p>
          </div>
          <p className="text-xs font-bold text-green-700 pb-2">
            inclusive of all taxes
          </p>
          <p>Color</p>
          <ProductAttributeComponent productAttributes={product?.product_attributes} onClick={onSizeSelect}/>
          <div className="py-2 flex gap-2">
            <CustomButton
              title="ADD TO CART"
              icon={<MdOutlineShoppingCart/>}
              onClick={handleAddToCart}
            />
            <CustomButton
              title="Wishlist"
              icon={<FaRegHeart/>}
              onClick={handleAddToWishList}
              buttonType="secondary"
            />
          </div>
        </div>
        <RatingSection />
        <CommentSection />
      </div>
    </section>
  );
};

export default DetailPage;
