import React, { useEffect } from "react";
import ProductAttributeComponent from "../components/ProductAttributeComponent/ProductAttributeComponent";
import CommentSection from "../components/CommentSection/CommentSection";
import RatingSection from "../components/RatingSection/RatingSection";
import ImageSection from "../components/ImageSection/ImageSection";
import { useProductDetail } from "../hooks/productDetail";
import { useParams } from "react-router";
import Loader from "../components/Loader/Loader";
import Product from "../interfaces/products";
import ProductAttribute from "../interfaces/productAttribute";
import { MdStar } from "react-icons/md";

const DetailPage: React.FC = () => {
  const { id } = useParams();
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top
  }, []);

  const { data, isLoading, isError, error } = useProductDetail(Number(id));
  const product: Product = data?.data || {};
  if (isLoading) return <Loader />;

  if (isError) return <p className="h-screen"> Error: {error.message}</p>;

  const onSizeSelect = (value: ProductAttribute | null) => {
    console.log("selected size: " + value?.size + " color: " + value?.color);
  };

  return (
    <section className="grid sm:grid-cols md:grid-cols-2 bg-gray-300 text-black p-5">
      {/* image section */}
      <ImageSection productImages={product.product_image} />
      {/* description section */}
      <div className="px-5">
        <div className="border-b border-black">
          <p className="text-lg font-bold">{product.name}</p>
          <p className="text-gray-600">{product.description}</p>
        </div>
        <div className="border border-gray-500 flex w-fit my-4 p-2">
           <span className="pr-2">Rating</span>
           <span className="flex items-center border-l border-gray-500 pl-2"> <MdStar/>{product?.rating ? Number(product?.rating?.average).toFixed(1) : '-'}</span>
        </div> 
        <div className="border-b border-black">
          <div className="space-x-4 flex items-center">
            <p className="font-bold pb-2">Rs {product.price}</p>
            <p className="text-orange-500 font-bold text-sm pb-2">
              ({product.discount_percentage}% OFF)
            </p>
          </div>
          <p className="text-xs font-bold text-green-700 pb-2">
            inclusive of all taxes
          </p>
          <ProductAttributeComponent
            productAttributes={product?.product_attributes}
            product={product}
            onClick={onSizeSelect}
          />
        </div>
        <RatingSection rating={product?.rating}/>
        <CommentSection productId={Number(id)}/>
      </div>
    </section>
  );
};

export default DetailPage;
