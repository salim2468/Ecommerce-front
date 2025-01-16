
import { Link } from 'react-router';
import { SOCIAL_LINKS } from '../../constants/constants';
function Footer() {
  return (
    <footer>
      <div className='py-8 px-5 bg-gray-700 text-white'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>
          <div>
            <h3 className='font-medium'>Online Shopping</h3>
            <ul className='text-sm text-gray-300 space-y-2'>
              <li>
                <Link to={"/product/men"}>Men</Link>
              </li>
              <li>
                <Link to={"/product/women"}>Women</Link>
              </li>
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
              {SOCIAL_LINKS.map(item =>
                <li key={item.name}>
                  <Link to={item.url} target='_blank'>
                    <img src={item.icon} alt="" className='h-9 p-1 bg-gray-200 rounded-full'/>
                  </Link>
                </li>
              )}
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