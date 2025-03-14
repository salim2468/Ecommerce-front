export default interface OrderedProductGroupCardProps {
  order: any;
  handleReview: (productId: number) => void;
  onClick: () => void;
}