'use client'

import { Loader2 } from 'lucide-react'

import { Button } from '@/widgets/Button'
import {
    Modal,
    ModalContent,
    ModalDescription,
    ModalFooter,
    ModalHeader,
    ModalTitle,
} from '@/widgets/Modal'

export interface ConfirmationModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    title: string
    description?: string
    confirmLabel?: string
    cancelLabel?: string
    confirmVariant?: 'default' | 'destructive'
    isConfirming?: boolean
    onConfirm: () => void
}

function ConfirmationModal({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    confirmVariant = 'default',
    isConfirming = false,
    onConfirm,
}: ConfirmationModalProps) {
    return (
        <Modal open={open} onOpenChange={onOpenChange}>
            <ModalContent showCloseButton={false} dismissible={false}>
                <ModalHeader>
                    <ModalTitle>{title}</ModalTitle>
                    {description ? (
                        <ModalDescription>{description}</ModalDescription>
                    ) : null}
                </ModalHeader>
                <ModalFooter className="flex-row justify-end">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isConfirming}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        variant={confirmVariant}
                        onClick={onConfirm}
                        disabled={isConfirming}
                    >
                        {isConfirming ? (
                            <Loader2 className="animate-spin" />
                        ) : null}
                        {confirmLabel}
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

export { ConfirmationModal }
