import { validateUser } from "@/actions/auth.action"
import { prisma } from "@/lib/prisma"

const getUserBlogs = async () => {
    const user = await validateUser()

    const blogs = await prisma.blog.findMany({
        where: {
            userId: user?.id
        }
    })
    return blogs
}

interface Props {
    name?: string
    blogId?: string
    content?: string
}

export default async function PostForm({name, blogId, content} : Props) {
    const blogs = await getUserBlogs()
    
    return (
        <>
            <div className='grid grid-cols-2 gap-4'>
                <div className="my-5 text-sm">
                    <label htmlFor="postname" className="block text-black">Post name</label>
                    <input defaultValue={name} name="name" type="text" id="postname" className="rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 w-full" placeholder="Postname" />
                </div>

                <div className="my-5 text-sm">
                    <label htmlFor="category" className="block text-black">Blog name</label>
                    <select defaultValue={blogId} name="blogId" id="category" className="rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 w-full" >
                        {blogs.map(blog => (
                            <option key={blog.id} value={blog.id}>{blog.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className=" text-sm">
                <label htmlFor="content" className="block text-black">Content</label>
                <textarea defaultValue={content} name="content" id="content" rows={10} className="rounded-sm px-4 py-3 mt-3 focus:outline-none bg-gray-100 w-full" placeholder="Write an article" />
            </div>
        </>
    )
}
