import { Category } from "@/src/schemas"
import BlogCategoryBadge from "./BlogCategoryBadge"
import Link from "next/link"

interface Props {
    name: string
    blogId: string
    blogCategory: Category
}

export default function BlogCard({name, blogCategory, blogId} : Props) {
  return (
    <div className='rounded border border-gray-300 p-3'>
        <Link 
          href={`/profile/blog/${blogId}`}
          className='block mb-4 font-bold text-xl hover:underline cursor-pointer'
        >
        {name}
        </Link>
        <BlogCategoryBadge category={blogCategory} />
    </div>
  )
}
