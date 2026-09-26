'use client'

import { Header } from '../Header'
import { Sidebar } from '../Sidebar'
import { SidebarProvider, SidebarInset } from '@/widgets/Sidebar'

interface AppLayoutProps {
    children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
    return (
        <SidebarProvider>
            <Sidebar />
            <SidebarInset>
                <Header />
                <main className="flex-1 p-6 lg:p-10">{children}</main>
            </SidebarInset>
        </SidebarProvider>
    )
}
