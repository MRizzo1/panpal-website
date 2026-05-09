import { Images, Upload } from 'lucide-react'
import NavItem from '@/types/Layout/NavItem.type'

export const navItems: NavItem[] = [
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
