import React from 'react'
import NewsletterForm from './NewsletterForm'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Palestinian Heritage</h3>
            <p className="text-gray-400 text-sm">
              Preserving and sharing the rich cultural heritage of Palestine.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition duration-300">Home</a></li>
              <li><a href="/about-us" className="text-gray-400 hover:text-white transition duration-300">About</a></li>
              <li><a href="/gaza" className="text-gray-400 hover:text-white transition duration-300">Gaza</a></li>
              <li><a href="/cultures" className="text-gray-400 hover:text-white transition duration-300">Culture</a></li>
              <li><a href="/olive-groves" className="text-gray-400 hover:text-white transition duration-300">Olives</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 transform hover:scale-110">
                <i className="fab fa-facebook-f"></i> Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 transform hover:scale-110">
                <i className="fab fa-twitter"></i> Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300 transform hover:scale-110">
                <i className="fab fa-instagram"></i> Instagram
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <NewsletterForm />
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; 2024 Palestinian Heritage. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <button className="text-gray-400 hover:text-white transition duration-300 mr-4">
              EN
            </button>
            <button className="text-gray-400 hover:text-white transition duration-300">
              العربية
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer