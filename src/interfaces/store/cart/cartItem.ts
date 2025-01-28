import ProductAttribute from "../../productAttribute";

export default interface CartItem  {
  category: string,
  description: string,
  discount_percentage: number,
  id: number,
  img: string,
  is_new: boolean,
  name: string,
  price: number,
  product_attributes: [],
  product_image: [],
  quantity: number,
  selectedProductAttribute: ProductAttribute | null
  total: number,
}