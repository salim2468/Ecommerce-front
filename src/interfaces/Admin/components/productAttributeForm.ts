import ProductAttribute from "../../productAttribute";

export default interface ProductAttributeFormProps {
  productAttribute?: ProductAttribute[];
  handleAddProductAttribute: (value:any) => void;
  isEditMode?: boolean;
}