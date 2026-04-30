import { PlusIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import SearchPost from '../post/SearchPost'
import UserNav from './UserNav'
import { validateUser } from '@/actions/auth.action'

export default async function NavBar() {
    const user = await validateUser()

    return (
        <header className='border-b border-gray-300 p-4'>
            <div className='flex flex-col md:flex-row md:justify-between items-center gap-5 md:gap-0'>
                <div className='flex gap-5'>
                    <span className='text-2xl font-bold'>Frontpage</span>

                    <nav className='hidden md:flex items-center gap-3'>
                        <Link className='block px-2 text-gray-600 hover:text-black py-1 rounded hover:bg-gray-200 ' href='/' >Feed</Link>
                        <Link className='block px-2 text-gray-600 hover:text-black py-1 rounded hover:bg-gray-200 ' href='/?filterBy=newest' >Discover</Link>
                    </nav>
                </div>

                <div className='flex gap-3'>
                    <SearchPost />

                    {user ? (
                        <>
                            <Link href={'/posts'} className='block p-1 rounded-lg border border-gray-300'>
                                <PlusIcon width={20} className='text-gray-600' />
                            </Link>

                            <UserNav user={user} />
                        </>
                    ) : (
                        <Link
                            href={'/auth/login'}
                            className="w-fit px-4 py-2 bg-blue-900 text-white rounded text-sm"
                        >
                            Login
                        </Link>
                    )}

                    
                </div>
            </div>
        </header>
    )
}
