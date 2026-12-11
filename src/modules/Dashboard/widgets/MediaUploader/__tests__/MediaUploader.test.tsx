import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { MediaUploader } from '..'

vi.mock('@/hooks/queriesMutations/media/use-media-mutations', () => ({
    useUploadMedia: () => ({
        mutate: vi.fn(),
        isPending: false,
        isError: false,
        error: null,
    }),
}))

function getFileInput(container: HTMLElement): HTMLInputElement {
    const input = container.querySelector('input[type="file"]')
    if (!(input instanceof HTMLInputElement)) {
        throw new Error('File input not found')
    }
    return input
}

describe('MediaUploader', () => {
    let clickSpy: ReturnType<typeof vi.spyOn>

    beforeEach(() => {
        clickSpy = vi
            .spyOn(HTMLInputElement.prototype, 'click')
            .mockImplementation(() => {})
    })

    afterEach(() => {
        clickSpy.mockRestore()
    })

    it('opens the file dialog exactly once when "Browse files" is clicked', async () => {
        const user = userEvent.setup()
        render(<MediaUploader />)

        await user.click(screen.getByRole('button', { name: 'Browse files' }))

        expect(clickSpy).toHaveBeenCalledTimes(1)
    })

    it('does not open the file dialog when the drop area background is clicked', async () => {
        const user = userEvent.setup()
        render(<MediaUploader />)

        await user.click(screen.getByText('Drop your dish here'))

        expect(clickSpy).not.toHaveBeenCalled()
    })

    it('shows the preview after a valid file is selected', async () => {
        const user = userEvent.setup()
        const { container } = render(<MediaUploader />)
        const file = new File(['image'], 'pasta.png', { type: 'image/png' })

        await user.upload(getFileInput(container), file)

        expect(await screen.findByText('pasta.png')).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Remove selected image' })
        ).toBeInTheDocument()
    })
})
