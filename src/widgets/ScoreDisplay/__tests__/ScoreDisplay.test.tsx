import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ScoreDisplay } from '../ScoreDisplay'

const countFilledStars = (container: HTMLElement) =>
    container.querySelectorAll('svg.fill-primary').length

describe('ScoreDisplay', () => {
    it.each([0, 1, 3, 5])('fills %i of 5 stars', (score) => {
        const { container } = render(<ScoreDisplay score={score} />)

        expect(container.querySelectorAll('svg')).toHaveLength(5)
        expect(countFilledStars(container)).toBe(score)
    })

    it('shows the score as text', () => {
        render(<ScoreDisplay score={4} />)

        expect(screen.getByText('4/5')).toBeInTheDocument()
    })

    it('uses larger stars for the medium size', () => {
        const { container } = render(<ScoreDisplay score={2} size="md" />)

        expect(container.querySelector('svg')).toHaveClass('h-6', 'w-6')
    })
})
