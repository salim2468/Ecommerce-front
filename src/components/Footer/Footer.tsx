import facebook from '../../assets/facebook.png';
import tiktok from '../../assets/tik-tok.png';
import instagram from '../../assets/instagram.png';
function Footer() {
  return (
    <footer>
      <div className='py-8 px-5 bg-gray-700 text-white'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>
          <div>
            <h3 className='font-medium'>Online Shopping</h3>
            <ul className='text-sm text-gray-300 space-y-2'>
              <li>Men</li>
              <li>Women</li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>Quick links</h3>
            <ul className='text-sm text-gray-300 space-y-2'>
              <li>About us</li>
              <li>Blogs</li>
              <li>Careers</li>
              <li>Contact us</li>
            </ul>
          </div>
          <div>
            <h3 className='font-medium'>Connect with us</h3>
            <ul className='text-sm text-gray-300 flex flex-row space-x-4 mt-3 cursor-pointer'>
              <li>
                <img src={facebook} alt="" className='h-9 p-1 bg-gray-200 rounded-full'/>
              </li>
              <li>
                <img src={instagram} alt="" className='h-9 p-1 bg-gray-200 rounded-full'/>
              </li>
              <li>
                <img src={tiktok} alt="" className='h-9 p-1 bg-gray-200 rounded-full'/>
              </li>
            </ul>
          </div>
        </div>
        <div className='text-center'>
        © {new Date().getFullYear()} Your Company. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer