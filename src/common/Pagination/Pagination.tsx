import React, { useState } from "react";
import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";

interface PaginationProps {
  totalPage: number;
  onPageChange: (currentPage: number) => void;
}
const Pagination: React.FC<PaginationProps> = ({ totalPage, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  return (
    <div className="flex justify-center item-center my-2">
      <div className="flex justify-center item-center border border-gray-600">
        <button className="bg-gray-300 p-2">
          <MdKeyboardDoubleArrowLeft />
        </button>
        <button className="bg-gray-300 p-2 border-x border-gray-600">
          <MdKeyboardArrowLeft />
        </button>
        <span className="text-bold text-sm p-2">
          {currentPage} of {totalPage}
        </span>
        <button className="bg-gray-300 p-2 border-x border-gray-600">
          <MdKeyboardArrowRight />
        </button>
        <button className="bg-gray-300 p-2">
          <MdKeyboardDoubleArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
