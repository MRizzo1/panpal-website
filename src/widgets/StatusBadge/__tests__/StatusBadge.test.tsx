import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import type { ProcessingStatusType } from '@/types/Media/ProcessingStatus.type'

import { StatusBadge } from '../StatusBadge'

describe('StatusBadge', () => {
    it.each<[ProcessingStatusType, string]>([
        ['PENDING', 'Analyzing...'],
        ['COMPLETED', 'Complete'],
        ['FAILED', 'Failed'],
    ])('shows the %s label', (status, label) => {
        render(<StatusBadge status={status} />)

        expect(screen.getByText(label)).toBeInTheDocument()
    })

    it('marks the pending state as in progress with a pulsing icon', () => {
        const { container } = render(<StatusBadge status="PENDING" />)

        expect(container.querySelector('svg')).toHaveClass('animate-pulse')
    })

    it('highlights the failed state as destructive', () => {
        render(<StatusBadge status="FAILED" />)

        expect(screen.getByText('Failed')).toHaveClass('text-destructive')
    })

    it('uses the small size by default and supports medium', () => {
        const { rerender } = render(<StatusBadge status="COMPLETED" />)
        expect(screen.getByText('Complete')).toHaveClass('text-xs')

        rerender(<StatusBadge status="COMPLETED" size="md" />)
        expect(screen.getByText('Complete')).toHaveClass('text-sm')
    })
})
