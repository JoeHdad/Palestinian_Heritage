import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Palestinian Heritage
          </Link>
          <ul className="flex space-x-6">
            <li><Link to="/" className="text-gray-600 hover:text-gray-800">Home</Link></li>
            <li><Link to="/cities" className="text-gray-600 hover:text-gray-800">Cities</Link></li>
            <li><Link to="/blogs" className="text-gray-600 hover:text-gray-800">Blogs</Link></li>
            <li><Link to="/gaza" className="text-gray-600 hover:text-gray-800">Gaza</Link></li>
            <li><Link to="/cultures" className="text-gray-600 hover:text-gray-800">Cultures</Link></li>
            <li><Link to="/olive-groves" className="text-gray-600 hover:text-gray-800">Olive Groves</Link></li>
            <li><Link to="/about-us" className="text-gray-600 hover:text-gray-800">About Us</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export default Header