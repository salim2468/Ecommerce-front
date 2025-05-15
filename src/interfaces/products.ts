import Rating from "./ratings";

export default interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  is_new: boolean;
  discount_percentage: number;
  img: string;
  product_image: [];
  product_attributes: [];
  category: string;
  rating?: Rating;
  product_category_id? : number;
  isBookmarked? : boolean;
  img_url?: string;
}
