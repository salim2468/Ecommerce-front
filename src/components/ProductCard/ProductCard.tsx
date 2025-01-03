import bannerImg from "../../assets/car.png";

function ProductCard({productName ='Product 1', price = 200}) {
  return (
    <div className='cursor-pointer group hover:shadow'>
      <a href="">
      <img src={bannerImg} alt="" className='w-full h-60 object-cover'/>
      <div className='py-4 group-hover:bg-gray-400 group-hover:ps-4 tranistion duration-300'>
        <h2 className='font-bold text-black'>{productName}</h2>
        <p className='text-sm font-semibold text-black'>Rs. {price}</p>
      </div>
      </a>
    </div>
  )
}

export default ProductCard