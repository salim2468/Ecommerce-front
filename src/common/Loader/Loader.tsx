import React from "react";

const Loader:React.FC<{}> = () => {
  return (
    // <div className='bg-green animate-spin w-10 h-10 rounded-full border-8 border-black border-x-gray-900 border-y-gray-200'>
    // </div>
    <div className="flex justify-center items-center space-x-2 h-fit py-5">
      <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse"></div>
      <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse delay-200"></div>
      <div className="w-4 h-4 bg-blue-500 rounded-full animate-pulse delay-400"></div>
    </div>
  );
};

export default Loader;
