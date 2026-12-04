import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '../Button'

describe('Button', () => {
    it('renders a button with its children', () => {
        render(<Button>Upload</Button>)

        expect(
            screen.getByRole('button', { name: 'Upload' })
        ).toBeInTheDocument()
    })

    it('uses the default variant and size', () => {
        render(<Button>Upload</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveAttribute('data-variant', 'default')
        expect(button).toHaveAttribute('data-size', 'default')
        expect(button).toHaveClass('bg-primary')
    })

    it('applies the requested variant and size', () => {
        render(
            <Button variant="destructive" size="sm">
                Delete
            </Button>
        )

        const button = screen.getByRole('button')
        expect(button).toHaveAttribute('data-variant', 'destructive')
        expect(button).toHaveAttribute('data-size', 'sm')
        expect(button).toHaveClass('bg-destructive', 'h-8')
    })

    it('merges a custom className', () => {
        render(<Button className="w-full">Upload</Button>)

        expect(screen.getByRole('button')).toHaveClass('w-full', 'bg-primary')
    })

    it('calls onClick when clicked', async () => {
        const onClick = vi.fn()
        render(<Button onClick={onClick}>Upload</Button>)

        await userEvent.click(screen.getByRole('button'))

        expect(onClick).toHaveBeenCalledOnce()
    })

    it('does not call onClick when disabled', async () => {
        const onClick = vi.fn()
        render(
            <Button onClick={onClick} disabled>
                Upload
            </Button>
        )

        await userEvent.click(screen.getByRole('button'))

        expect(onClick).not.toHaveBeenCalled()
    })

    it('renders its child element when asChild is set', () => {
        render(
            <Button asChild variant="link">
                <a href="/gallery">Gallery</a>
            </Button>
        )

        const link = screen.getByRole('link', { name: 'Gallery' })
        expect(link).toHaveAttribute('href', '/gallery')
        expect(link).toHaveAttribute('data-variant', 'link')
        expect(screen.queryByRole('button')).not.toBeInTheDocument()
    })
})
