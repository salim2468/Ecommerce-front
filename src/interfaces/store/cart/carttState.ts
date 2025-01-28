import CartItem from "./cartItem";

export default interface CartState {
  cartItem: CartItem[],
  totalQuantity: number,
  totalPrice: number,
}