import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { selectIsAuthenticated, selectUser, logout } from '../store/slices/authSlice'
import { Button, ThemeToggle } from './ui'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const dropdownRef = useRef(null)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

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
    setActiveDropdown(null)
  }

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown)
  }

  return (
    <header className="bg-white dark:bg-neutral-900 shadow-md sticky top-0 z-50 transition-colors duration-200">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-neutral-800 dark:text-neutral-100" onClick={closeMenus} aria-label="Palestinian Heritage Home">
            Palestinian Heritage
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6" ref={dropdownRef}>
            <ul className="flex space-x-6">
               <li><Link to="/" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" onClick={closeMenus}>Home</Link></li>

               {/* Cities Dropdown */}
               <li className="relative">
                 <button
                   onClick={() => handleDropdownToggle('cities')}
                   className="flex items-center text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors"
                   aria-haspopup="menu"
                   aria-expanded={activeDropdown === 'cities'}
                 >
                   Cities
                   <motion.svg
                     className="w-4 h-4 ml-1"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                     animate={{ rotate: activeDropdown === 'cities' ? 180 : 0 }}
                     transition={{ duration: 0.2 }}
                   >
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                   </motion.svg>
                 </button>
                <AnimatePresence>
                  {activeDropdown === 'cities' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-lg py-2 z-50 border border-neutral-200 dark:border-neutral-700"
                      role="menu"
                    >
                      <Link to="/cities" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">All Cities</Link>
                      <Link to="/cities?featured=true" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">Featured Cities</Link>
                      <Link to="/cities?region=north" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">Northern Cities</Link>
                      <Link to="/cities?region=south" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">Southern Cities</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {/* Blogs Dropdown */}
              <li className="relative">
                <button
                  onClick={() => handleDropdownToggle('blogs')}
                  className="flex items-center text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors"
                  aria-haspopup="menu"
                  aria-expanded={activeDropdown === 'blogs'}
                >
                  Blogs
                  <motion.svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ rotate: activeDropdown === 'blogs' ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {activeDropdown === 'blogs' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-lg py-2 z-50 border border-neutral-200 dark:border-neutral-700"
                      role="menu"
                    >
                      <Link to="/blogs" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">All Blogs</Link>
                      <Link to="/blogs?category=history" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">History</Link>
                      <Link to="/blogs?category=culture" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">Culture</Link>
                      <Link to="/blogs?category=travel" className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700" onClick={closeMenus} role="menuitem">Travel</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li><Link to="/gaza" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" onClick={closeMenus}>Gaza</Link></li>
              <li><Link to="/cultures" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" onClick={closeMenus}>Cultures</Link></li>
              <li><Link to="/olive-groves" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" onClick={closeMenus}>Olive Groves</Link></li>
              <li><Link to="/about-us" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 transition-colors" onClick={closeMenus}>About Us</Link></li>
            </ul>

            {/* CTA, Theme Toggle and Auth Section */}
            <div className="flex items-center space-x-4 ml-6">
              <ThemeToggle />
              <Button variant="accent" size="sm" onClick={() => navigate('/contact')}>
                Contact Us
              </Button>

              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 text-neutral-700 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-neutral-100 focus:outline-none"
                    aria-haspopup="menu"
                    aria-expanded={isUserMenuOpen}
                    aria-label="User menu"
                  >
                    <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                      {user?.first_name?.[0] || user?.username?.[0] || 'U'}
                    </div>
                    <span className="text-sm font-medium">{user?.first_name || user?.username}</span>
                    <motion.svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ rotate: isUserMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-lg py-2 z-50 border border-neutral-200 dark:border-neutral-700"
                        role="menu"
                      >
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700"
                          onClick={() => setIsUserMenuOpen(false)}
                          role="menuitem"
                        >
                          Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700"
                          role="menuitem"
                        >
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex space-x-3">
                  <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                    Sign In
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <motion.button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </motion.svg>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700"
            >
              <div className="px-4 py-4">
                <ul className="flex flex-col space-y-2">
                  <li><Link to="/" className="block text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors" onClick={closeMenus}>Home</Link></li>

                  {/* Mobile Cities */}
                  <li>
                    <button
                      onClick={() => handleDropdownToggle('mobile-cities')}
                      className="flex items-center justify-between w-full text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors"
                      aria-expanded={activeDropdown === 'mobile-cities'}
                    >
                      Cities
                      <motion.svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        animate={{ rotate: activeDropdown === 'mobile-cities' ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>
                    <AnimatePresence>
                      {activeDropdown === 'mobile-cities' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="ml-4 mt-2 space-y-1"
                        >
                          <Link to="/cities" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>All Cities</Link>
                          <Link to="/cities?featured=true" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>Featured Cities</Link>
                          <Link to="/cities?region=north" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>Northern Cities</Link>
                          <Link to="/cities?region=south" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>Southern Cities</Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>

                  {/* Mobile Blogs */}
                  <li>
                    <button
                      onClick={() => handleDropdownToggle('mobile-blogs')}
                      className="flex items-center justify-between w-full text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors"
                      aria-expanded={activeDropdown === 'mobile-blogs'}
                    >
                      Blogs
                      <motion.svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        animate={{ rotate: activeDropdown === 'mobile-blogs' ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>
                    <AnimatePresence>
                      {activeDropdown === 'mobile-blogs' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="ml-4 mt-2 space-y-1"
                        >
                          <Link to="/blogs" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>All Blogs</Link>
                          <Link to="/blogs?category=history" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>History</Link>
                          <Link to="/blogs?category=culture" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>Culture</Link>
                          <Link to="/blogs?category=travel" className="block text-sm text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 py-1" onClick={closeMenus}>Travel</Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>

                  <li><Link to="/gaza" className="block text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors" onClick={closeMenus}>Gaza</Link></li>
                  <li><Link to="/cultures" className="block text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors" onClick={closeMenus}>Cultures</Link></li>
                  <li><Link to="/olive-groves" className="block text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors" onClick={closeMenus}>Olive Groves</Link></li>
                  <li><Link to="/about-us" className="block text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 py-2 transition-colors" onClick={closeMenus}>About Us</Link></li>
                </ul>

                {/* Mobile Auth Section */}
                <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="flex justify-center mb-4">
                    <Button variant="accent" size="sm" onClick={() => navigate('/contact')}>
                      Contact Us
                    </Button>
                  </div>
                  {isAuthenticated ? (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 px-2">
                        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium">
                          {user?.first_name?.[0] || user?.username?.[0] || 'U'}
                        </div>
                        <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{user?.first_name || user?.username}</span>
                      </div>
                      <Link
                        to="/profile"
                        className="block w-full text-left px-2 py-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-md transition-colors"
                        onClick={closeMenus}
                      >
                        Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-2 py-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-800 dark:hover:text-neutral-100 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-md transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Button variant="ghost" size="sm" className="w-full" onClick={() => navigate('/login')}>
                        Sign In
                      </Button>
                      <Button variant="primary" size="sm" className="w-full" onClick={() => navigate('/register')}>
                        Sign Up
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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