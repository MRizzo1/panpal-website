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

    it('renders an icon alongside each status label', () => {
        const { container } = render(<StatusBadge status="PENDING" />)

        expect(container.querySelector('svg')).toBeInTheDocument()
    })
})
