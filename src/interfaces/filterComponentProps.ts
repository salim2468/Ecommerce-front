export default interface FilterComponentProps {
  onFilterParamsChange: (value: {
    category: string,
    productCategory: number[],
    keyword: string,
  }) => void,
  catParams: string,
}