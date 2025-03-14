import React from "react";
import ChipButtonListProps from "../../interfaces/common/chipButtonListProps";

const ChipButtonList: React.FC<ChipButtonListProps> = ({
  items,
  onChipClicked,
}) => {

  return (
    <div className="flex flex-wrap gap-x-2">
      {items.map((item) => (
        <span
          key={item}
          className="px-2 py-1 bg-gray-300 rounded text-sm shadow"
          onClick={() => onChipClicked(item)}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default ChipButtonList;
