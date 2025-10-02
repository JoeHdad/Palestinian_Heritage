import React from 'react'

const QuickAccessCards = ({ cardsData }) => {
  if (!cardsData || !Array.isArray(cardsData)) return null

  const getLinkForCard = (title) => {
    const titleMap = {
      'مدن فلسطين': '/cities',
      'الثقافة الفلسطينية': '/cultures',
      'بساتين الزيتون': '/olive-groves',
    }
    return titleMap[title] || '#'
  }

  return (
    <section id="explore-palestine" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Explore Palestine</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cardsData.map((card, index) => {
            const link = getLinkForCard(card.title)
            return (
              <a key={index} href={link} className="block">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
                  <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${card.image || 'https://picsum.photos/400/300?random=17'})` }}></div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                    <p className="text-gray-600 mb-4">{card.description}</p>
                    <span className="text-blue-600 font-semibold hover:text-blue-800 transition duration-300">
                      Learn More →
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default QuickAccessCards