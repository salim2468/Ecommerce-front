import CartItem from "./store/cart/cartItem";

export default interface PlaceOrderPayload {
  products: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}