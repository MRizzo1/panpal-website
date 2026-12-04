import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
    ConfirmationModal,
    type ConfirmationModalProps,
} from '../ConfirmationModal'

const renderModal = (props: Partial<ConfirmationModalProps> = {}) => {
    const onOpenChange = vi.fn()
    const onConfirm = vi.fn()

    render(
        <ConfirmationModal
            open
            onOpenChange={onOpenChange}
            onConfirm={onConfirm}
            title="Delete upload?"
            {...props}
        />
    )

    return { onOpenChange, onConfirm }
}

describe('ConfirmationModal', () => {
    it('shows the title, description and default labels', () => {
        renderModal({ description: 'The analysis will be lost.' })

        expect(
            screen.getByRole('dialog', { name: 'Delete upload?' })
        ).toHaveAccessibleDescription('The analysis will be lost.')
        expect(screen.getByRole('button', { name: 'Confirm' })).toBeEnabled()
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeEnabled()
    })

    it('renders nothing when closed', () => {
        renderModal({ open: false })

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    it('uses custom labels and the destructive variant', () => {
        renderModal({
            confirmLabel: 'Delete',
            cancelLabel: 'Keep',
            confirmVariant: 'destructive',
        })

        expect(screen.getByRole('button', { name: 'Delete' })).toHaveAttribute(
            'data-variant',
            'destructive'
        )
        expect(screen.getByRole('button', { name: 'Keep' })).toBeInTheDocument()
    })

    it('calls onConfirm when confirmed', async () => {
        const { onConfirm, onOpenChange } = renderModal()

        await userEvent.click(screen.getByRole('button', { name: 'Confirm' }))

        expect(onConfirm).toHaveBeenCalledOnce()
        expect(onOpenChange).not.toHaveBeenCalled()
    })

    it('closes without confirming when cancelled', async () => {
        const { onConfirm, onOpenChange } = renderModal()

        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))

        expect(onOpenChange).toHaveBeenCalledWith(false)
        expect(onConfirm).not.toHaveBeenCalled()
    })

    it('disables both actions while confirming', () => {
        renderModal({ isConfirming: true })

        expect(screen.getByRole('button', { name: 'Confirm' })).toBeDisabled()
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    })

    it('cannot be dismissed with Escape or a close button', async () => {
        const { onOpenChange } = renderModal()

        await userEvent.keyboard('{Escape}')

        expect(onOpenChange).not.toHaveBeenCalled()
        expect(
            screen.queryByRole('button', { name: 'Close' })
        ).not.toBeInTheDocument()
    })
})
