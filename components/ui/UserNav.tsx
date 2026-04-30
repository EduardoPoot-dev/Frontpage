'use client'

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react'
import LogoutBtn from '../auth/LogoutBtn'
import { formatUsername } from '@/src/utils';
import { User } from '@/src/schemas';


interface Props {
    user?: User
}

export default function UserNav({ user } : Props) {
    const [showUserNav, setShowUserNav] = useState(false)

    const modalRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                setShowUserNav(!showUserNav) 
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [showUserNav, setShowUserNav]);

    if(user) return (
        <>
            <button 
            onClick={() => setShowUserNav(!showUserNav)}
            className='block w-7 h-7 text-sm text-white uppercase rounded-full bg-indigo-600'>
                {formatUsername(user.name ?? '')}
            </button>

            {showUserNav && (
                <ul
                    role="menu"
                    ref={modalRef}
                    className="modal-content absolute border-gray-200 right-4 top-28 md:top-12 z-10 flex min-w-45 flex-col gap-0 overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 font-sans text-sm font-normal text-blue-gray-500 shadow-lg shadow-blue-gray-500/10 focus:outline-none"
                >
                    <button
                        role="menuitem"
                        className="flex w-full cursor-pointer select-none items-center gap-2 rounded-md px-3 pt-2.25 pb-2 text-start leading-tight outline-none transition-all hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="h-4 w-4"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"
                            ></path>
                        </svg>
                        <Link href="/profile" className="block font-sans text-sm font-normal leading-normal text-inherit antialiased">
                            My Profile
                        </Link>
                    </button>
                    
                    <hr className="my-2 border-gray-200" role="menuitem" />
                    
                    <LogoutBtn />

                </ul>
            )}
        </>
    )
}
