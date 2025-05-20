import { useState } from "react";
import LabelInput from "../LabelInput/LabelInput";
import CustomButton from "../../common/CustomButton/CustomButton";

const ImageInput: React.FC<any> = ({onClick}) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);

      // Create a preview URL for the image
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleOnClick = () => {
    onClick(selectedImage)
  }

  return (
    <div className="flex mb-5">
      <LabelInput
        label="Image"
        type="file"
        name="img"
        handleOnChange={handleImageChange}
        // handleBlur={handleBlur}
        // error={error}
      />
      {imagePreview && (
        <div className="flex flex-col items-center">
          <img src={imagePreview} className="w-52 h-52 mx-10 my-4" />{" "}
          <CustomButton title="Update" buttonSize="small" onClick={handleOnClick}/>
        </div>
      )}
    </div>
  );
};

export default ImageInput;
