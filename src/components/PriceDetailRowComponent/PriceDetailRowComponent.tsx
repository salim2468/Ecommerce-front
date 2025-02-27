import React from 'react'
import PriceDetailRowComponentProps from '../../interfaces/components/priceDetailRowComponentProps';

const PriceDetailRowComponent:React.FC<PriceDetailRowComponentProps> = ({
  label,
  value,
  isLabelBold = false,
  isValueBold = false,
}) => {
  return (
    <div className="flex justify-between py-1">
      <p className={`text-sm ${isLabelBold && "font-bold"}`}>{label}</p>
      <p className={`text-sm ${isValueBold && "font-bold"}`}>{value}</p>
    </div>
  );
};


export default PriceDetailRowComponent