import ProductAttribute from "../../productAttribute";

export default interface ProductAttributeFormProps {
  productAttribute: ProductAttribute[];
  handleProductAttributeChange: (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  handleRemoveProductAttribute: (index: number) => void;
  handleAddProductAttribute: () => void;
  handleProductAttributeUpdate?: () => void;
  isEditMode?: boolean;
}