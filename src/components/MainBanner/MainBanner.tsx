import { Link } from 'react-router'

function MainBanner() {
  return (
    <section className="relative bg-cover bg-center h-screen" style={{ backgroundImage: "url('./assets/images/tour.jpg')" }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          <span className='text-gray-500'>Search </span> 
          Your
          <span className='text-gray-500'> Personal </span> 
            Style
        </h1>
        <p className="text-lg mb-6">Shop the best products with amazing offers</p>
        <div className="flex">
          
          <Link to="/product" className="px-6 py-2 bg-gray-700 border border-gray-900 hover:bg-transparent hover:text-gray-900 rounded-sm text-l font-medium transistion duration-500">
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MainBanner