import ProductAttribute from "./productAttribute";

export default interface ProductAttributeComponentProps {
    productAttributes: ProductAttribute[],
    onClick: (value:ProductAttribute|null) => void,
}