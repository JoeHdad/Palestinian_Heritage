import React from 'react'

const HeroComponent = ({ heroData }) => {
  if (!heroData) return null

  const { title, content } = heroData

  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 text-white overflow-hidden">
      {/* Parallax background */}
      <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: 'url(https://via.placeholder.com/1920x1080?text=Palestinian+Heritage)' }}></div>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in-up">
          {title || 'Welcome to Palestinian Heritage'}
        </h1>
        <p className="text-xl md:text-2xl mb-8 animate-fade-in-up animation-delay-300">
          {content?.description || 'Explore the rich culture, history, and traditions of Palestine.'}
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300 animate-fade-in-up animation-delay-600">
          Discover More
        </button>
      </div>
    </section>
  )
}

export default HeroComponent