import ProductAttribute from "./productAttribute";

export default interface SizeComponentProps {
    productAttributes: ProductAttribute[],
    onClick: (value:ProductAttribute|null) => void,
}