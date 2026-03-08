import type { Metadata } from 'next'
import { Geist, Geist_Mono, Nunito } from 'next/font/google'
import './globals.css'
import { Auth0Provider } from '@auth0/nextjs-auth0/client'
import { Providers } from '@/components/Providers'

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

const nunito = Nunito({
    variable: '--font-nunito',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'PanPal',
    description: 'Your AI cooking companion',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <Auth0Provider>
            <html lang="en">
                <body
                    className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} antialiased`}
                >
                    <Providers>{children}</Providers>
                </body>
            </html>
        </Auth0Provider>
    )
}
