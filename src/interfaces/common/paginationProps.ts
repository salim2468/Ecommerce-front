export default interface PaginationProps {
  totalPage: number;
  onPageChange: (currentPage: number) => void;
}