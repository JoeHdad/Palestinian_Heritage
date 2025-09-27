import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPageContent } from '../store/slices/pageContentSlice'

const TimelineComponent = ({ events }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Our Journey</h2>
    <div className="space-y-4">
      {events.map((event, index) => (
        <div key={index} className="flex items-center space-x-4">
          <div className="flex-shrink-0 w-16 text-center">
            <span className="text-lg font-semibold text-blue-600">{event.year}</span>
          </div>
          <div className="flex-1 border-l-2 border-blue-200 pl-4">
            <p className="text-gray-700">{event.event}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const TeamSection = ({ team }) => (
  <div className="mb-12">
    <h2 className="text-2xl font-bold mb-6">Our Team</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {team.map((member, index) => (
        <div key={index} className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
          <p className="text-blue-600 mb-2">{member.role}</p>
          <p className="text-gray-600">{member.bio}</p>
        </div>
      ))}
    </div>
  </div>
)

const MissionVision = ({ mission, vision }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
    <div className="bg-blue-50 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-blue-800">Our Mission</h2>
      <p className="text-gray-700">{mission}</p>
    </div>
    <div className="bg-green-50 p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-green-800">Our Vision</h2>
      <p className="text-gray-700">{vision}</p>
    </div>
  </div>
)

const AboutUsPage = () => {
  const dispatch = useDispatch()
  const { content, loading, error } = useSelector((state) => state.pageContent)

  useEffect(() => {
    dispatch(fetchPageContent('about'))
  }, [dispatch])

  const aboutBlocks = content.about || []

  if (loading) return <div className="text-center py-8">Loading...</div>
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>

  const missionBlock = aboutBlocks.find(block => block.title === 'Our Mission')
  const visionBlock = aboutBlocks.find(block => block.title === 'Our Vision')
  const teamBlock = aboutBlocks.find(block => block.title === 'Our Team')
  const timelineBlock = aboutBlocks.find(block => block.title === 'Timeline')

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>

      <MissionVision
        mission={missionBlock?.content?.description}
        vision={visionBlock?.content?.description}
      />

      <TeamSection team={teamBlock?.content?.team || []} />

      <TimelineComponent events={timelineBlock?.content?.events || []} />
    </div>
  )
}

export default AboutUsPage