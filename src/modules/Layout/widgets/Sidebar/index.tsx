'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Images, Upload } from 'lucide-react'
import {
    Sidebar as ShadcnSidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/widgets/sidebar'

interface NavItem {
    href: string
    label: string
    icon: React.ReactNode
}

const navItems: NavItem[] = [
    {
        href: '/gallery',
        label: 'Gallery',
        icon: <Images className="h-4 w-4" />,
    },
    {
        href: '/dashboard',
        label: 'Upload',
        icon: <Upload className="h-4 w-4" />,
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <ShadcnSidebar>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {navItems.map((item) => {
                                const isActive =
                                    pathname === item.href ||
                                    (item.href === '/gallery' &&
                                        pathname.startsWith('/analysis'))

                                return (
                                    <SidebarMenuItem key={item.href}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive}
                                        >
                                            <Link href={item.href}>
                                                {item.icon}
                                                <span>{item.label}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </ShadcnSidebar>
    )
}
