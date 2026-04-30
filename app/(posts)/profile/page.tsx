import { validateUser } from '@/actions/auth.action'
import BlogCard from '@/components/blog/BlogCard'
import { prisma } from '@/lib/prisma'
import { EnvelopeIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { redirect } from 'next/navigation'

const getBlogsUser = async (userId: string) => {
    const blogs = await prisma.blog.findMany({
        where: { userId },
        include: { category: true }
    })

    return blogs
}

export default async function page() {
    const user = await validateUser()

     if(!user) {
        redirect('/')
    }

    const userBlogs = await getBlogsUser(user.id)

    return (
        <div>
            <div className='p-5'>
                <h2 className='text-4xl text-center font-bold uppercase'>{user.name}</h2>

                <div className='border-b border-gray-200 pb-4 flex justify-center items-center gap-3 mt-3 '>
                    <EnvelopeIcon width={20} height={20} />
                    Email: {user.email}
                </div>
            </div>

            <div className='px-6 py-3'>
                <h2 className='text-3xl font-bold'>Blogs</h2>

                <Link
                    href={'/blogs'}
                    className='w-fit px-4 py-2 block mt-6 bg-blue-900 text-white rounded text-sm'
                >New blog</Link>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6 capitalize gap-5'>
                    {userBlogs.map(blog => (
                        <BlogCard
                            key={blog.id}
                            name={blog.name}
                            blogId={blog.id}
                            blogCategory={blog.category}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
