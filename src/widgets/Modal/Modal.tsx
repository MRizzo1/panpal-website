'use client'

import * as React from 'react'
import { XIcon } from 'lucide-react'
import { Dialog } from 'radix-ui'

import { cn } from '@/lib/utils'

function Modal({ ...props }: React.ComponentProps<typeof Dialog.Root>) {
    return <Dialog.Root data-slot="modal" {...props} />
}

function ModalTrigger({
    ...props
}: React.ComponentProps<typeof Dialog.Trigger>) {
    return <Dialog.Trigger data-slot="modal-trigger" {...props} />
}

function ModalClose({ ...props }: React.ComponentProps<typeof Dialog.Close>) {
    return <Dialog.Close data-slot="modal-close" {...props} />
}

function ModalPortal({ ...props }: React.ComponentProps<typeof Dialog.Portal>) {
    return <Dialog.Portal data-slot="modal-portal" {...props} />
}

function ModalOverlay({
    className,
    ...props
}: React.ComponentProps<typeof Dialog.Overlay>) {
    return (
        <Dialog.Overlay
            data-slot="modal-overlay"
            className={cn(
                'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
                className
            )}
            {...props}
        />
    )
}

function ModalContent({
    className,
    children,
    showCloseButton = true,
    dismissible = true,
    onPointerDownOutside,
    onEscapeKeyDown,
    ...props
}: React.ComponentProps<typeof Dialog.Content> & {
    showCloseButton?: boolean
    dismissible?: boolean
}) {
    return (
        <ModalPortal>
            <ModalOverlay />
            <Dialog.Content
                data-slot="modal-content"
                className={cn(
                    'bg-background data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 border-border fixed top-1/2 left-1/2 z-50 flex w-full max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border shadow-lg',
                    className
                )}
                onPointerDownOutside={(event) => {
                    if (!dismissible) event.preventDefault()
                    onPointerDownOutside?.(event)
                }}
                onEscapeKeyDown={(event) => {
                    if (!dismissible) event.preventDefault()
                    onEscapeKeyDown?.(event)
                }}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <Dialog.Close className="ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none">
                        <XIcon className="size-4" />
                        <span className="sr-only">Close</span>
                    </Dialog.Close>
                )}
            </Dialog.Content>
        </ModalPortal>
    )
}

function ModalHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="modal-header"
            className={cn('flex flex-col gap-1.5 p-4', className)}
            {...props}
        />
    )
}

function ModalFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="modal-footer"
            className={cn('mt-auto flex flex-col gap-2 p-4', className)}
            {...props}
        />
    )
}

function ModalTitle({
    className,
    ...props
}: React.ComponentProps<typeof Dialog.Title>) {
    return (
        <Dialog.Title
            data-slot="modal-title"
            className={cn('text-foreground font-semibold', className)}
            {...props}
        />
    )
}

function ModalDescription({
    className,
    ...props
}: React.ComponentProps<typeof Dialog.Description>) {
    return (
        <Dialog.Description
            data-slot="modal-description"
            className={cn('text-muted-foreground text-sm', className)}
            {...props}
        />
    )
}

export {
    Modal,
    ModalTrigger,
    ModalClose,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalTitle,
    ModalDescription,
}
