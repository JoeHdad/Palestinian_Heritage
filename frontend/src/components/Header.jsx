import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectIsAuthenticated, selectUser, logout } from '../store/slices/authSlice'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    setIsUserMenuOpen(false)
    navigate('/')
  }

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenus = () => {
    setIsMenuOpen(false)
    setIsUserMenuOpen(false)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-800" onClick={closeMenus}>
            Palestinian Heritage
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <ul className="flex space-x-6">
              <li><Link to="/" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Home</Link></li>
              <li><Link to="/cities" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Cities</Link></li>
              <li><Link to="/blogs" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Blogs</Link></li>
              <li><Link to="/gaza" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Gaza</Link></li>
              <li><Link to="/cultures" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Cultures</Link></li>
              <li><Link to="/olive-groves" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>Olive Groves</Link></li>
              <li><Link to="/about-us" className="text-gray-600 hover:text-gray-800 transition-colors" onClick={closeMenus}>About Us</Link></li>
            </ul>

            {/* Auth Section */}
            <div className="flex items-center space-x-4 ml-6">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 focus:outline-none"
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                      {user?.first_name?.[0] || user?.username?.[0] || 'U'}
                    </div>
                    <span className="text-sm font-medium">{user?.first_name || user?.username}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border">
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex space-x-3">
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    onClick={closeMenus}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                    onClick={closeMenus}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <ul className="flex flex-col space-y-2 pt-4">
              <li><Link to="/" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Home</Link></li>
              <li><Link to="/cities" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Cities</Link></li>
              <li><Link to="/blogs" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Blogs</Link></li>
              <li><Link to="/gaza" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Gaza</Link></li>
              <li><Link to="/cultures" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Cultures</Link></li>
              <li><Link to="/olive-groves" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>Olive Groves</Link></li>
              <li><Link to="/about-us" className="block text-gray-600 hover:text-gray-800 py-2" onClick={closeMenus}>About Us</Link></li>
            </ul>

            {/* Mobile Auth Section */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              {isAuthenticated ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 px-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                      {user?.first_name?.[0] || user?.username?.[0] || 'U'}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{user?.first_name || user?.username}</span>
                  </div>
                  <Link
                    to="/profile"
                    className="block w-full text-left px-2 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-md"
                    onClick={closeMenus}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-2 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-md"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    className="block w-full text-center px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-md"
                    onClick={closeMenus}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="block w-full text-center px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md"
                    onClick={closeMenus}
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40 md:hidden"
          onClick={closeMenus}
        ></div>
      )}
    </header>
  )
}

export default Header