import Image from 'next/image'

export function LoginHeader() {
    return (
        <div className="flex flex-col items-center text-center">
            <Image
                src="/images/logo.png"
                alt="PanPal"
                width={160}
                height={160}
                priority
            />
        </div>
    )
}
