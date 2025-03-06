export default interface Comment {
  id: number;
  user_id: number;
  product_id: number;
  comment: string;
  rating: string;
  created_at: string;
  user?: { name: string };
}
