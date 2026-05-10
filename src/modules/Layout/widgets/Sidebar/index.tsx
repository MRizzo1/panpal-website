'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import {
    Sidebar as ShadcnSidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/widgets/Sidebar'
import { navItems } from '../../utils/menu'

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
                                            className={cn(
                                                'transition-transform duration-150 ease-out',
                                                isActive
                                                    ? 'bg-primary text-primary-foreground border-foreground shadow-stamp-sm hover:bg-primary border-2 font-semibold'
                                                    : 'hover:translate-x-0.5'
                                            )}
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
