import type { ReactNode } from 'react'

export default interface NavItem {
    href: string
    label: string
    icon: ReactNode
}
