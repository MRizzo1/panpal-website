import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Auth0Provider } from '@auth0/nextjs-auth0/client'
import { Providers } from '@/components/Providers'

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: '--font-plus-jakarta-sans',
    subsets: ['latin'],
})

const playfairDisplay = Playfair_Display({
    variable: '--font-playfair-display',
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
                    className={`${plusJakartaSans.variable} ${playfairDisplay.variable} antialiased`}
                >
                    <Providers>{children}</Providers>
                </body>
            </html>
        </Auth0Provider>
    )
}
