import React, { useState } from 'react'
import ImageZoom from '../ImageZoom/ImageZoom';
import ProductImage from '../../interfaces/productImage';
import ImageSectionProps from '../../interfaces/components/imageSectionProps';

const ImageSection:React.FC<ImageSectionProps> = ({productImages}) => {
  const [selectedImgae, setSelectedImage] = useState(productImages[0]?.image_url);
  const handleClick = (imgUrl: string) => {
    setSelectedImage(imgUrl);
  };

  return (
    <section className="w-full bg-gray-200 ">
      <ImageZoom imgUrls={selectedImgae} />
      <div className="flex py-2 gap-x-2">
        {productImages.map((item:ProductImage) => (
          <img
            src={item?.image_url}
            key={item.id}
            className="w-20 h-20"
            alt=""
            onClick={() => handleClick(item?.image_url)}
          />
        ))}
      </div>
    </section>
  )
}

export default ImageSection