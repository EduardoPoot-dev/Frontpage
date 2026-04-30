'use client'

import Link from 'next/link'
import { BookmarkIcon, NewspaperIcon } from '@heroicons/react/24/outline'
import { usePathname } from 'next/navigation'


const urls = [
    {name: 'All items', path: '/', icon: <NewspaperIcon width={20} />},
    {name: 'Saved', path: '/saved', icon: <BookmarkIcon width={20} />}
]

const isSamePath = (arg1: string, arg2: string) => arg1 === arg2

export default function PostsFilters() {
    
    const pathname = usePathname()


    return (
        <nav className='flex flex-col pb-6 border-b border-gray-300'>
            {urls.map(url => (
                <Link
                    key={url.path}
                    className={`${isSamePath(url.path, pathname) ? 'text-blue-800 rounded bg-blue-100' : 'text-gray-600'} w-full flex gap-2 font-semibold p-2 `}
                    href={url.path}
                >
                    {url.icon}
                    {url.name}
                </Link>
            ))}
        </nav>
    )
}
