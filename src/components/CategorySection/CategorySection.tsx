import user from "../../assets/online-shopping.png";

function CategorySection() {
  return (
    <div className="flex items-center flex-col py-12">
        <h3 className="text-m border-b-1">Shop by Category</h3>
        <div className="my-2 space-x-5 flex justify-center flex-wrap text-white">
          <a href="#" className="py-5 px-3 my-2 min-w-32 flex flex-col items-center bg-gray-200 rounded-sm">
            <img src={user} alt="" className='h-6 w-6 mb-3'/>
            <span className='text-base text-center font-medium'>All</span>
          </a>
          <a href="#" className="py-5 px-3  my-2 min-w-32 flex flex-col items-center bg-gray-200 rounded-sm">
          <img src={user} alt="" className='h-6 w-6 mb-3'/>
          <span className='text-base text-center font-medium'>Men</span>
          </a>
          <a href="#" className="py-5 px-3  my-2 min-w-32 flex flex-col items-center bg-gray-200 rounded-sm">
          <img src={user} alt="" className='h-6 w-6 mb-3'/>
          <span className='text-base text-center font-medium'>Women</span>
          </a>
        </div>
      </div>
  )
}

export default CategorySection