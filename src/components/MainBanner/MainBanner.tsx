import { Link } from "react-router";
const MainBanner:React.FC = () => {
  return (
    <section
      className="relative bg-cover bg-center h-screen"
      style={{ backgroundImage: "url('./image.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col items-center justify-end h-full text-center text-white px-6 pb-48">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
          Your Personal Style
        </h1>
        <p className="text-lg mb-6">
          Shop the best products with amazing offers
        </p>
        <div className="flex">
          <Link
            to="/product/men"
            className="px-6 py-2 bg-gray-700 border border-gray-900 hover:bg-transparent hover:text-gray-900 rounded-sm text-l font-medium transistion duration-500"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default MainBanner;
