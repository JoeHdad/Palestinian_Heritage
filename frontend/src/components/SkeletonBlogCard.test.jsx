import { render, screen } from '@testing-library/react'
import SkeletonBlogCard from './SkeletonBlogCard'

describe('SkeletonBlogCard', () => {
  test('renders skeleton placeholders', () => {
    render(<SkeletonBlogCard />)

    // Check for animate-pulse class
    const skeletonElement = screen.getByRole('generic', { hidden: true })
    expect(skeletonElement).toHaveClass('animate-pulse')

    // Check for skeleton divs (gray backgrounds)
    const grayElements = screen.getAllByRole('generic', { hidden: true }).filter(
      el => el.className.includes('bg-gray-300')
    )
    expect(grayElements.length).toBeGreaterThan(0)
  })
})