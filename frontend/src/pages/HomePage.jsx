import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'
import HeroComponent from '../components/HeroComponent'
import QuickAccessCards from '../components/QuickAccessCards'

const HomePage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('home'))
  }, [dispatch])

  const homeBlocks = content.home || []
  const heroBlock = homeBlocks.find(block => block.block_type === 'hero')
  const sectionBlocks = homeBlocks.filter(block => block.block_type === 'section')

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  return (
    <div>
      <HeroComponent heroData={heroBlock} />
      <QuickAccessCards cardsData={sectionBlocks.map(block => ({
        title: block.title,
        description: block.content?.description || '',
        image: block.content?.image
      }))} />
    </div>
  )
}

export default HomePage