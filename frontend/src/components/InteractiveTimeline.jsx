import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const InteractiveTimeline = ({ events = [], title = "Interactive Timeline" }) => {
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const timelineRef = useRef(null)
  const [timelineWidth, setTimelineWidth] = useState(0)

  useEffect(() => {
    const updateWidth = () => {
      if (timelineRef.current) {
        setTimelineWidth(timelineRef.current.offsetWidth)
      }
    }
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  const handleEventClick = (event) => {
    setSelectedEvent(selectedEvent?.id === event.id ? null : event)
  }

  const handleKeyDown = (e) => {
    if (!selectedEvent) return

    const currentIndex = events.findIndex(event => event.id === selectedEvent.id)
    if (e.key === 'ArrowRight' && currentIndex < events.length - 1) {
      setSelectedEvent(events[currentIndex + 1])
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
      setSelectedEvent(events[currentIndex - 1])
    } else if (e.key === 'Escape') {
      setSelectedEvent(null)
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedEvent])

  if (!events || events.length === 0) return null

  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold mb-8 text-center">{title}</h2>

      {/* Timeline */}
      <div className="relative mb-8" ref={timelineRef}>
        {/* Timeline line */}
        <div className="absolute top-8 left-0 right-0 h-0.5 bg-neutral-300 dark:bg-neutral-600"></div>

        {/* Events */}
        <div className="relative flex justify-between">
          {events.map((event, index) => {
            const isSelected = selectedEvent?.id === event.id
            const position = timelineWidth > 0 ? (index / (events.length - 1)) * (timelineWidth - 32) : 0

            return (
              <motion.div
                key={event.id || index}
                className="flex flex-col items-center cursor-pointer"
                style={{ marginLeft: index === 0 ? 0 : 'auto', marginRight: index === events.length - 1 ? 0 : 'auto' }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleEventClick(event)}
              >
                {/* Event dot */}
                <motion.div
                  className={`w-4 h-4 rounded-full border-4 ${
                    isSelected
                      ? 'bg-primary-500 border-primary-200'
                      : 'bg-white border-neutral-400 hover:border-primary-400'
                  } shadow-md`}
                  animate={{ scale: isSelected ? 1.2 : 1 }}
                  transition={{ duration: 0.2 }}
                />

                {/* Event year */}
                <motion.div
                  className={`mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                    isSelected
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                  }`}
                  animate={{ y: isSelected ? -2 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {event.year}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Selected event details */}
      <AnimatePresence mode="wait">
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6 border border-neutral-200 dark:border-neutral-700"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {selectedEvent.year}
                </h3>
                <h4 className="text-xl font-semibold mb-2">{selectedEvent.title}</h4>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors"
                aria-label="Close event details"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="text-neutral-700 dark:text-neutral-300 mb-4 leading-relaxed">
              {selectedEvent.description}
            </p>

            {selectedEvent.image && (
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-64 object-cover rounded-lg mb-4"
              />
            )}

            {/* Navigation hints */}
            <div className="flex justify-between items-center text-sm text-neutral-500 dark:text-neutral-400">
              <span>Use ← → arrow keys to navigate</span>
              <span>Press ESC to close</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Event list for mobile/small screens */}
      <div className="md:hidden space-y-4">
        {events.map((event, index) => (
          <motion.div
            key={event.id || index}
            className="bg-white dark:bg-neutral-800 rounded-lg shadow-md p-4 border border-neutral-200 dark:border-neutral-700 cursor-pointer"
            onClick={() => handleEventClick(event)}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                {event.year}
              </h3>
              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                {event.title}
              </span>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 text-sm line-clamp-2">
              {event.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default InteractiveTimeline