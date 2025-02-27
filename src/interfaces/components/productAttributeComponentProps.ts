import ProductAttribute from "../productAttribute";
import Product from "../products";

export default interface ProductAttributeComponentProps {
    productAttributes: ProductAttribute[],
    product: Product,
    onClick: (value:ProductAttribute|null) => void,
}