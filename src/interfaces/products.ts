export default interface Product {
  id: number,
  name: string,
  description: string,
  price: number,
  isNew: boolean,
  discount_percentage: number,
  img: string,
  product_image: [],
  product_attributes: [],
}