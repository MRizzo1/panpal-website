'use client'

import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Input, InputProps } from '../Input'
import { Button } from '../Button'

const PasswordInput = ({
    className: _className,
    type: _type,
    ...props
}: InputProps) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className="w-full">
            <div className="relative">
                <Input
                    {...props}
                    id="password-toggle"
                    placeholder="Enter your password"
                    type={showPassword ? 'text' : 'password'}
                />
                <Button
                    className="absolute top-0 right-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    size="icon"
                    type="button"
                    variant="ghost"
                >
                    {showPassword ? (
                        <EyeOff className="text-muted-foreground h-4 w-4" />
                    ) : (
                        <Eye className="text-muted-foreground h-4 w-4" />
                    )}
                </Button>
            </div>
        </div>
    )
}

export { PasswordInput }
