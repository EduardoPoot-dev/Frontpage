import { prisma } from "@/lib/prisma";
import Link from "next/link";

// TODO:
const getBlogsCategories = async () => {
    const blogsCategories = await prisma.categoy.findMany({
        include: {
            _count: {
                select: { blogs: true },
            },
            blogs: {
                take: 5,
                include: {
                    _count: {
                        select: { posts: true }
                    }
                }
            }
        },
        orderBy: { id: 'asc' }
    })
    return blogsCategories
}

const greaterThanZero = (value: number) => value > 0



export default async function BlogsCategoryList() {
    const blogsCategories = await getBlogsCategories()

    return (
        <nav>
            {blogsCategories.map(category => {
                const dynamicStyles = {
                    '--categoryColor': `${category.primaryColor}`,
                } as React.CSSProperties;
                return (
                    <details key={category.id}>
                        <summary
                            className="list-none py-2 cursor-pointer flex items-center justify-between"
                        >
                            <div className="flex gap-3 items-center ">
                                <div style={dynamicStyles} className={`bg-(--categoryColor)  w-3 h-3 rounded-full`} />
                                <span className="text-gray-700 font-semibold capitalize">{category.name}</span>
                            </div>

                            <span className="text-sm text-gray-500 amber">
                                {greaterThanZero(category._count.blogs) && category._count.blogs}
                            </span>
                        </summary>

                        {category.blogs.map(blog => {
                            const dynamicCategoryStyles = {
                                '--categoryColor': blog.color,
                            } as React.CSSProperties;
                            return (
                                <div key={blog.id} className="flex justify-between items-center">
                                    <div className="flex gap-3 items-center">
                                        <div style={dynamicCategoryStyles} className={`bg-(--categoryColor) w-5 h-5 lowercase flex items-center justify-center text-sm rounded text-center  text-white`}>
                                            {blog.name.at(0)}
                                        </div>
                                        <Link
                                            className="text-gray-500 capitalize hover:underline"
                                            href={`/blog/${blog.id}`}
                                        >{blog.name}</Link>
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        {greaterThanZero(blog._count.posts) && blog._count.posts}
                                    </span>
                                </div>
                            )
                        })}

                    </details>
                )
            })}
        </nav>
    )
}
