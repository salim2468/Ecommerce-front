import React from "react";
import ImageInput from "../ImageInput/ImageInput";
import CustomButton from "../../common/CustomButton/CustomButton";
import { useRemoveProductImage } from "../../hooks/productImage";
import ProductImageInterface from "../../interfaces/productImage";

interface ProductImageProps {
  images?: ProductImageInterface[];
  onImageAdd: (selectedImage: string) => void;
  showImageTable?: boolean;
}

const ProductImage: React.FC<ProductImageProps> = ({
  images,
  onImageAdd,
  showImageTable = true,
}) => {
  const { mutate: removeProductImageMutate } = useRemoveProductImage();

  const handleRemoveClick = (productImageId: number) => {
    removeProductImageMutate(productImageId);
  };
  return (
    <div>
      <ImageInput onClick={onImageAdd} />
      {showImageTable && (
        <table className="table-auto w-full border">
          <thead>
            <tr>
              <th className="py-4">Sn</th>
              <th className="py-4">Images</th>
              <th className="py-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {images && images?.length > 0 ? (
              images.map((image: any, index: number) => (
                <tr key={image.id} className="even:bg-tableColor-row border">
                  <td className="text-center">{index + 1}</td>
                  <td>
                    <div className="flex justify-center">
                      <img
                        src={image.image_full_url}
                        alt="product image"
                        className="w-32 h-32 my-4"
                      />
                    </div>
                  </td>
                  <td>
                    <div className="flex justify-center">
                      <CustomButton
                        title="Remove"
                        onClick={() => handleRemoveClick(image.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="border">
                <td className="py-4 text-center" colSpan={4}>
                  No images found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ProductImage;
