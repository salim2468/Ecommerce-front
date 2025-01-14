export default interface FilterComponentProps {
  onFilterParamsChange: (value: {
    category: string;
    productCategory: number[];
  }) => void;
  catParams: string;
}