import React, { useState } from "react";
import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";
import PaginationProps from "../../interfaces/common/paginationProps";

const Pagination: React.FC<PaginationProps> = ({ totalPage, onPageChange }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const handleNextPage = (key: string) => {
    setCurrentPage((prevPage) => {
      let newPage = prevPage;
      switch (key) {
        case "first":
          newPage = 1;
          break;
        case "last":
          newPage = totalPage;
          break;
        case "plus":
          if (prevPage < totalPage) newPage = prevPage + 1;
          break;
        case "minus":
          if (currentPage > 1) newPage = prevPage - 1;
          break;
      }
      onPageChange(newPage);
      return newPage;
    });
  };
  return (
    <div className="flex justify-center item-center my-2">
      <div className="flex justify-center item-center border border-gray-600">
        <button
          className={`bg-gray-300 p-2 ${currentPage === 1 && 'opacity-40'}`}
          disabled = {currentPage === 1}
          onClick={() => handleNextPage("first")}
        >
          <MdKeyboardDoubleArrowLeft />
        </button>
        <button
          className={`bg-gray-300 p-2 border-x border-gray-600 ${currentPage === 1 && 'opacity-40'}`}
          
          disabled = {currentPage === 1}
          onClick={() => handleNextPage("minus")}
        >
          <MdKeyboardArrowLeft />
        </button>
        <span className="text-bold text-sm p-2">
          {currentPage} of {totalPage}
        </span>
        <button
          className={`bg-gray-300 p-2 border-x border-gray-600 ${currentPage === totalPage && 'opacity-40'}`}
          disabled = {currentPage === totalPage}
          onClick={() => handleNextPage("plus")}
        >
          <MdKeyboardArrowRight />
        </button>
        <button
          className={`bg-gray-300 p-2 ${currentPage === totalPage && 'opacity-40'}`}
          
          disabled = {currentPage === totalPage}
          onClick={() => handleNextPage("last")}
        >
          <MdKeyboardDoubleArrowRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
