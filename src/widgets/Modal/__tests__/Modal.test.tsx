import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import {
    Modal,
    ModalContent,
    ModalDescription,
    ModalTitle,
    ModalTrigger,
} from '../Modal'

interface TestModalProps {
    open?: boolean
    onOpenChange?: (open: boolean) => void
    showCloseButton?: boolean
    dismissible?: boolean
}

function TestModal({
    open,
    onOpenChange,
    showCloseButton,
    dismissible,
}: TestModalProps) {
    return (
        <Modal open={open} onOpenChange={onOpenChange}>
            <ModalTrigger>Open</ModalTrigger>
            <ModalContent
                showCloseButton={showCloseButton}
                dismissible={dismissible}
            >
                <ModalTitle>Delete upload</ModalTitle>
                <ModalDescription>This cannot be undone.</ModalDescription>
            </ModalContent>
        </Modal>
    )
}

describe('Modal', () => {
    it('is closed until the trigger is clicked', async () => {
        render(<TestModal />)
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

        await userEvent.click(screen.getByRole('button', { name: 'Open' }))

        const dialog = screen.getByRole('dialog', { name: 'Delete upload' })
        expect(dialog).toHaveAccessibleDescription('This cannot be undone.')
    })

    it('closes with the close button', async () => {
        const onOpenChange = vi.fn()
        render(<TestModal open onOpenChange={onOpenChange} />)

        await userEvent.click(screen.getByRole('button', { name: 'Close' }))

        expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    it('hides the close button when showCloseButton is false', () => {
        render(<TestModal open showCloseButton={false} />)

        expect(
            screen.queryByRole('button', { name: 'Close' })
        ).not.toBeInTheDocument()
    })

    it('closes on Escape when dismissible', async () => {
        const onOpenChange = vi.fn()
        render(<TestModal open onOpenChange={onOpenChange} />)

        await userEvent.keyboard('{Escape}')

        expect(onOpenChange).toHaveBeenCalledWith(false)
    })

    it('stays open on Escape when not dismissible', async () => {
        const onOpenChange = vi.fn()
        render(
            <TestModal open onOpenChange={onOpenChange} dismissible={false} />
        )

        await userEvent.keyboard('{Escape}')

        expect(onOpenChange).not.toHaveBeenCalled()
        expect(screen.getByRole('dialog')).toBeInTheDocument()
    })
})
